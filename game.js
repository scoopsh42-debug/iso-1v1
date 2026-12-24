(()=>{var If=0,mh=1,Lf=2;var Fs=1,Df=2,wr=3,Ai=0,rn=1,tn=2,Os=0,Er=1,ls=2,gh=3,xh=4,Nf=5;var Bs=100,Uf=101,Ff=102,Of=103,Bf=104,kf=200,zf=201,Hf=202,Vf=203,vh=204,yh=205,Gf=206,Wf=207,qf=208,Xf=209,$f=210,Yf=211,Zf=212,Kf=213,Jf=214,So=0,wo=1,Eo=2,cr=3,To=4,Ao=5,Ro=6,Co=7,_h=0,jf=1,Qf=2,Qn=0,bh=1,Mh=2,Sh=3,wh=4,Eh=5,Th=6,Ah=7,ah="attached",td="detached",Rh=300,Hi=301,cs=302,va=303,ya=304,Ps=1e3,Si=1001,Po=1002,Te=1003,sl=1004;var Ch=1005;var $e=1006,ed=1007;var Vi=1008;var Pn=1009,Ph=1010,Ih=1011,Tr=1012,rl=1013,Vn=1014,xn=1015,In=1016,al=1017,ol=1018,ks=1020,Lh=35902,Dh=35899,Nh=1021,Uh=1022,ti=1023,Ei=1026,Ri=1027,ll=1028,cl=1029,Ci=1030,hl=1031;var ul=1033,_a=33776,ba=33777,Ma=33778,Sa=33779,fl=35840,dl=35841,pl=35842,ml=35843,gl=36196,xl=37492,vl=37496,yl=37488,_l=37489,wa=37490,bl=37491,Ml=37808,Sl=37809,wl=37810,El=37811,Tl=37812,Al=37813,Rl=37814,Cl=37815,Pl=37816,Il=37817,Ll=37818,Dl=37819,Nl=37820,Ul=37821,Fl=36492,Ol=36494,Bl=36495,kl=36283,zl=36284,Ea=36285,Hl=36286;var ea=2300,Io=2301,_o=2302,oh=2303,lh=2400,ch=2401,hh=2402;var nd=3200;var Vl=0,id=1,Gi="",Ee="srgb",Qi="srgb-linear",na="linear",ce="srgb";var bo=7680;var sd=519,rd=512,ad=513,od=514,Fh=515,ld=516,cd=517,Oh=518,Bh=519,hd=35044;var kh="300 es",Yn=2e3,hr=2001;function jp(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}var Qp={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Qp.Float16Array=Float16Array);function tm(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function ur(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function ud(){let s=ur("canvas");return s.style.display="block",s}var $u={},fr=null;function zh(...s){let t="THREE."+s.shift();fr?fr("log",t,...s):console.log(t,...s)}function fd(s){let t=s[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=s[1];e&&e.isStackTrace?s[0]+=" "+e.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function Ft(...s){s=fd(s);let t="THREE."+s.shift();if(fr)fr("warn",t,...s);else{let e=s[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...s)}}function zt(...s){s=fd(s);let t="THREE."+s.shift();if(fr)fr("error",t,...s);else{let e=s[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...s)}}function wi(...s){let t=s.join(" ");t in $u||($u[t]=!0,Ft(...s))}function dd(s,t,e){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var pd={[So]:So,[Eo]:Ro,[To]:To,[cr]:Ao,[wo]:wo,[Ro]:Eo,[Co]:Co,[Ao]:cr},Ti=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let i=n[t];if(i!==void 0){let r=i.indexOf(e);r!==-1&&i.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let i=n.slice(0);for(let r=0,a=i.length;r<a;r++)i[r].call(this,t);t.target=null}}},fn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Ic=Math.PI/180,Lo=180/Math.PI;function Ar(){let s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(fn[s&255]+fn[s>>8&255]+fn[s>>16&255]+fn[s>>24&255]+"-"+fn[t&255]+fn[t>>8&255]+"-"+fn[t>>16&15|64]+fn[t>>24&255]+"-"+fn[e&63|128]+fn[e>>8&255]+"-"+fn[e>>16&255]+fn[e>>24&255]+fn[n&255]+fn[n>>8&255]+fn[n>>16&255]+fn[n>>24&255]).toLowerCase()}function jt(s,t,e){return Math.max(t,Math.min(e,s))}function em(s,t){return(s%t+t)%t}function Lc(s,t,e){return(1-e)*s+e*t}function Gl(s){return Math.pow(2,Math.floor(Math.log2(s)))}function Hh(s){switch(s.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function nm(s,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return s;let e=Hh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(s/e,-1)}function im(s,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return s;let e=Hh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(s*e)}var St=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=jt(this.x,t.x,e.x),this.y=jt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=jt(this.x,t,e),this.y=jt(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(jt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(jt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),i=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*i+t.x,this.y=r*i+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ge=class{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,r,a,o){let l=n[i+0],c=n[i+1],h=n[i+2],u=n[i+3],f=r[a+0],d=r[a+1],m=r[a+2],y=r[a+3];if(u!==y||l!==f||c!==d||h!==m){let g=l*f+c*d+h*m+u*y;g<0&&(f=-f,d=-d,m=-m,y=-y,g=-g);let x=1-o;if(g<.9995){let S=Math.acos(g),w=Math.sin(S);x=Math.sin(x*S)/w,o=Math.sin(o*S)/w,l=l*x+f*o,c=c*x+d*o,h=h*x+m*o,u=u*x+y*o}else{l=l*x+f*o,c=c*x+d*o,h=h*x+m*o,u=u*x+y*o;let S=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=S,c*=S,h*=S,u*=S}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,i,r,a){let o=n[i],l=n[i+1],c=n[i+2],h=n[i+3],u=r[a],f=r[a+1],d=r[a+2],m=r[a+3];return t[e]=o*m+h*u+l*d-c*f,t[e+1]=l*m+h*f+c*u-o*d,t[e+2]=c*m+h*d+o*f-l*u,t[e+3]=h*m-o*u-l*f-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,i=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(i/2),u=o(r/2),f=l(n/2),d=l(i/2),m=l(r/2);switch(a){case"XYZ":this._x=f*h*u+c*d*m,this._y=c*d*u-f*h*m,this._z=c*h*m+f*d*u,this._w=c*h*u-f*d*m;break;case"YXZ":this._x=f*h*u+c*d*m,this._y=c*d*u-f*h*m,this._z=c*h*m-f*d*u,this._w=c*h*u+f*d*m;break;case"ZXY":this._x=f*h*u-c*d*m,this._y=c*d*u+f*h*m,this._z=c*h*m+f*d*u,this._w=c*h*u-f*d*m;break;case"ZYX":this._x=f*h*u-c*d*m,this._y=c*d*u+f*h*m,this._z=c*h*m-f*d*u,this._w=c*h*u+f*d*m;break;case"YZX":this._x=f*h*u+c*d*m,this._y=c*d*u+f*h*m,this._z=c*h*m-f*d*u,this._w=c*h*u-f*d*m;break;case"XZY":this._x=f*h*u-c*d*m,this._y=c*d*u-f*h*m,this._z=c*h*m+f*d*u,this._w=c*h*u+f*d*m;break;default:Ft("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],i=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],u=e[10],f=n+o+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(a-i)*d}else if(n>o&&n>u){let d=2*Math.sqrt(1+n-o-u);this._w=(h-l)/d,this._x=.25*d,this._y=(i+a)/d,this._z=(r+c)/d}else if(o>u){let d=2*Math.sqrt(1+o-n-u);this._w=(r-c)/d,this._x=(i+a)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+u-n-o);this._w=(a-i)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(jt(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,i=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+i*c-r*l,this._y=i*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-i*o,this._w=a*h-n*o-i*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,i=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,i=-i,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+i*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+i*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},D=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Yu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Yu.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*i,this.y=r[1]*e+r[4]*n+r[7]*i,this.z=r[2]*e+r[5]*n+r[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*i+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*i+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*i+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,i=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*i-o*n),h=2*(o*e-r*i),u=2*(r*n-a*e);return this.x=e+l*c+a*u-o*h,this.y=n+l*h+o*c-r*u,this.z=i+l*u+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i,this.y=r[1]*e+r[5]*n+r[9]*i,this.z=r[2]*e+r[6]*n+r[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=jt(this.x,t.x,e.x),this.y=jt(this.y,t.y,e.y),this.z=jt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=jt(this.x,t,e),this.y=jt(this.y,t,e),this.z=jt(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(jt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,i=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=i*l-r*o,this.y=r*a-n*l,this.z=n*o-i*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Dc.copy(this).projectOnVector(t),this.sub(Dc)}reflect(t){return this.sub(Dc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(jt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Dc=new D,Yu=new Ge,Vt=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,i,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,a,o,l,c)}set(t,e,n,i,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=i,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],f=n[2],d=n[5],m=n[8],y=i[0],g=i[3],x=i[6],S=i[1],w=i[4],b=i[7],_=i[2],v=i[5],p=i[8];return r[0]=a*y+o*S+l*_,r[3]=a*g+o*w+l*v,r[6]=a*x+o*b+l*p,r[1]=c*y+h*S+u*_,r[4]=c*g+h*w+u*v,r[7]=c*x+h*b+u*p,r[2]=f*y+d*S+m*_,r[5]=f*g+d*w+m*v,r[8]=f*x+d*b+m*p,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+i*r*c-i*a*l}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=h*a-o*c,f=o*l-h*r,d=c*r-a*l,m=e*u+n*f+i*d;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/m;return t[0]=u*y,t[1]=(i*c-h*n)*y,t[2]=(o*n-i*a)*y,t[3]=f*y,t[4]=(h*e-i*l)*y,t[5]=(i*r-o*e)*y,t[6]=d*y,t[7]=(n*l-c*e)*y,t[8]=(a*e-n*r)*y,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-i*c,i*l,-i*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return wi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Nc.makeScale(t,e)),this}rotate(t){return wi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Nc.makeRotation(-t)),this}translate(t,e){return wi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Nc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Nc=new Vt,Zu=new Vt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ku=new Vt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function sm(){let s={enabled:!0,workingColorSpace:Qi,spaces:{},convert:function(i,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===ce&&(i.r=ki(i.r),i.g=ki(i.g),i.b=ki(i.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ce&&(i.r=lr(i.r),i.g=lr(i.g),i.b=lr(i.b))),i},workingToColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},colorSpaceToWorking:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Gi?na:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,a){return i.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[Qi]:{primaries:t,whitePoint:n,transfer:na,toXYZ:Zu,fromXYZ:Ku,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Ee},outputColorSpaceConfig:{drawingBufferColorSpace:Ee}},[Ee]:{primaries:t,whitePoint:n,transfer:ce,toXYZ:Zu,fromXYZ:Ku,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Ee}}}),s}var ne=sm();function ki(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function lr(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var $s,Do=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{$s===void 0&&($s=ur("canvas")),$s.width=t.width,$s.height=t.height;let i=$s.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),n=$s}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=ur("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let i=n.getImageData(0,0,t.width,t.height),r=i.data;for(let a=0;a<r.length;a++)r[a]=ki(r[a]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(ki(e[n]/255)*255):e[n]=ki(e[n]);return{data:e,width:t.width,height:t.height}}else return Ft("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},rm=0,dr=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:rm++}),this.uuid=Ar(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let a=0,o=i.length;a<o;a++)i[a].isDataTexture?r.push(Uc(i[a].image)):r.push(Uc(i[a]))}else r=Uc(i);n.url=r}return e||(t.images[this.uuid]=n),n}};function Uc(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Do.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(Ft("Texture: Unable to serialize Texture."),{})}var am=0,Fc=new D,mn=class s extends Ti{constructor(t=s.DEFAULT_IMAGE,e=s.DEFAULT_MAPPING,n=Si,i=Si,r=$e,a=Vi,o=ti,l=Pn,c=s.DEFAULT_ANISOTROPY,h=Gi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:am++}),this.uuid=Ar(),this.name="",this.source=new dr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new St(0,0),this.repeat=new St(1,1),this.center=new St(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Vt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Fc).x}get height(){return this.source.getSize(Fc).y}get depth(){return this.source.getSize(Fc).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Ft(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){Ft(`Texture.setValues(): property '${e}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Rh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ps:t.x=t.x-Math.floor(t.x);break;case Si:t.x=t.x<0?0:1;break;case Po:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ps:t.y=t.y-Math.floor(t.y);break;case Si:t.y=t.y<0?0:1;break;case Po:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};mn.DEFAULT_IMAGE=null;mn.DEFAULT_MAPPING=Rh;mn.DEFAULT_ANISOTROPY=1;var Xt=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,i=1){this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*i+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*i+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*i+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*i+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=jt(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,i,r,l=t.elements,c=l[0],h=l[4],u=l[8],f=l[1],d=l[5],m=l[9],y=l[2],g=l[6],x=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-y)<.01&&Math.abs(m-g)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+y)<.1&&Math.abs(m+g)<.1&&Math.abs(c+d+x-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let w=(c+1)/2,b=(d+1)/2,_=(x+1)/2,v=(h+f)/4,p=(u+y)/4,M=(m+g)/4;return w>b&&w>_?w<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(w),i=v/n,r=p/n):b>_?b<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(b),n=v/i,r=M/i):_<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(_),n=p/r,i=M/r),this.set(n,i,r,e),this}let S=Math.sqrt((g-m)*(g-m)+(u-y)*(u-y)+(f-h)*(f-h));return Math.abs(S)<.001&&(S=1),this.x=(g-m)/S,this.y=(u-y)/S,this.z=(f-h)/S,this.w=Math.acos((c+d+x-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=jt(this.x,t.x,e.x),this.y=jt(this.y,t.y,e.y),this.z=jt(this.z,t.z,e.z),this.w=jt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=jt(this.x,t,e),this.y=jt(this.y,t,e),this.z=jt(this.z,t,e),this.w=jt(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(jt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},No=class extends Ti{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:$e,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Xt(0,0,t,e),this.scissorTest=!1,this.viewport=new Xt(0,0,t,e),this.textures=[];let i=n.count;for(let r=0;r<i;r++)this.textures[r]=new mn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:$e,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let i=this._depthTexture;this.textures.length===0&&i!==null&&i.renderTarget===this&&(i.image.width=t,i.image.height=e,i.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let i=Object.assign({},t.textures[e].image);this.textures[e].source=new dr(i)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ie=class extends No{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},ia=class extends mn{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=Te,this.minFilter=Te,this.wrapR=Si,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Uo=class extends mn{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=Te,this.minFilter=Te,this.wrapR=Si,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Ut=class s{static{this.prototype.isMatrix4=!0}constructor(t,e,n,i,r,a,o,l,c,h,u,f,d,m,y,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,a,o,l,c,h,u,f,d,m,y,g)}set(t,e,n,i,r,a,o,l,c,h,u,f,d,m,y,g){let x=this.elements;return x[0]=t,x[4]=e,x[8]=n,x[12]=i,x[1]=r,x[5]=a,x[9]=o,x[13]=l,x[2]=c,x[6]=h,x[10]=u,x[14]=f,x[3]=d,x[7]=m,x[11]=y,x[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,i=1/Ys.setFromMatrixColumn(t,0).length(),r=1/Ys.setFromMatrixColumn(t,1).length(),a=1/Ys.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,i=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let f=a*h,d=a*u,m=o*h,y=o*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=d+m*c,e[5]=f-y*c,e[9]=-o*l,e[2]=y-f*c,e[6]=m+d*c,e[10]=a*l}else if(t.order==="YXZ"){let f=l*h,d=l*u,m=c*h,y=c*u;e[0]=f+y*o,e[4]=m*o-d,e[8]=a*c,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=d*o-m,e[6]=y+f*o,e[10]=a*l}else if(t.order==="ZXY"){let f=l*h,d=l*u,m=c*h,y=c*u;e[0]=f-y*o,e[4]=-a*u,e[8]=m+d*o,e[1]=d+m*o,e[5]=a*h,e[9]=y-f*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let f=a*h,d=a*u,m=o*h,y=o*u;e[0]=l*h,e[4]=m*c-d,e[8]=f*c+y,e[1]=l*u,e[5]=y*c+f,e[9]=d*c-m,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let f=a*l,d=a*c,m=o*l,y=o*c;e[0]=l*h,e[4]=y-f*u,e[8]=m*u+d,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=d*u+m,e[10]=f-y*u}else if(t.order==="XZY"){let f=a*l,d=a*c,m=o*l,y=o*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=f*u+y,e[5]=a*h,e[9]=d*u-m,e[2]=m*u-d,e[6]=o*h,e[10]=y*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(om,t,lm)}lookAt(t,e,n){let i=this.elements;return Un.subVectors(t,e),Un.lengthSq()===0&&(Un.z=1),Un.normalize(),Zi.crossVectors(n,Un),Zi.lengthSq()===0&&(Math.abs(n.z)===1?Un.x+=1e-4:Un.z+=1e-4,Un.normalize(),Zi.crossVectors(n,Un)),Zi.normalize(),Xa.crossVectors(Un,Zi),i[0]=Zi.x,i[4]=Xa.x,i[8]=Un.x,i[1]=Zi.y,i[5]=Xa.y,i[9]=Un.y,i[2]=Zi.z,i[6]=Xa.z,i[10]=Un.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],f=n[9],d=n[13],m=n[2],y=n[6],g=n[10],x=n[14],S=n[3],w=n[7],b=n[11],_=n[15],v=i[0],p=i[4],M=i[8],A=i[12],R=i[1],C=i[5],I=i[9],L=i[13],U=i[2],B=i[6],q=i[10],V=i[14],Y=i[3],G=i[7],j=i[11],rt=i[15];return r[0]=a*v+o*R+l*U+c*Y,r[4]=a*p+o*C+l*B+c*G,r[8]=a*M+o*I+l*q+c*j,r[12]=a*A+o*L+l*V+c*rt,r[1]=h*v+u*R+f*U+d*Y,r[5]=h*p+u*C+f*B+d*G,r[9]=h*M+u*I+f*q+d*j,r[13]=h*A+u*L+f*V+d*rt,r[2]=m*v+y*R+g*U+x*Y,r[6]=m*p+y*C+g*B+x*G,r[10]=m*M+y*I+g*q+x*j,r[14]=m*A+y*L+g*V+x*rt,r[3]=S*v+w*R+b*U+_*Y,r[7]=S*p+w*C+b*B+_*G,r[11]=S*M+w*I+b*q+_*j,r[15]=S*A+w*L+b*V+_*rt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],i=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],u=t[6],f=t[10],d=t[14],m=t[3],y=t[7],g=t[11],x=t[15],S=l*d-c*f,w=o*d-c*u,b=o*f-l*u,_=a*d-c*h,v=a*f-l*h,p=a*u-o*h;return e*(y*S-g*w+x*b)-n*(m*S-g*_+x*v)+i*(m*w-y*_+x*p)-r*(m*b-y*v+g*p)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],i=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-n*(r*h-o*l)+i*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=t[9],f=t[10],d=t[11],m=t[12],y=t[13],g=t[14],x=t[15],S=e*o-n*a,w=e*l-i*a,b=e*c-r*a,_=n*l-i*o,v=n*c-r*o,p=i*c-r*l,M=h*y-u*m,A=h*g-f*m,R=h*x-d*m,C=u*g-f*y,I=u*x-d*y,L=f*x-d*g,U=S*L-w*I+b*C+_*R-v*A+p*M;if(U===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let B=1/U;return t[0]=(o*L-l*I+c*C)*B,t[1]=(i*I-n*L-r*C)*B,t[2]=(y*p-g*v+x*_)*B,t[3]=(f*v-u*p-d*_)*B,t[4]=(l*R-a*L-c*A)*B,t[5]=(e*L-i*R+r*A)*B,t[6]=(g*b-m*p-x*w)*B,t[7]=(h*p-f*b+d*w)*B,t[8]=(a*I-o*R+c*M)*B,t[9]=(n*R-e*I-r*M)*B,t[10]=(m*v-y*b+x*S)*B,t[11]=(u*b-h*v-d*S)*B,t[12]=(o*A-a*C-l*M)*B,t[13]=(e*C-n*A+i*M)*B,t[14]=(y*w-m*_-g*S)*B,t[15]=(h*_-u*w+f*S)*B,this}scale(t){let e=this.elements,n=t.x,i=t.y,r=t.z;return e[0]*=n,e[4]*=i,e[8]*=r,e[1]*=n,e[5]*=i,e[9]*=r,e[2]*=n,e[6]*=i,e[10]*=r,e[3]*=n,e[7]*=i,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),i=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-i*l,c*l+i*o,0,c*o+i*l,h*o+n,h*l-i*a,0,c*l-i*o,h*l+i*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,r,a){return this.set(1,n,r,0,t,1,a,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){let i=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,u=o+o,f=r*c,d=r*h,m=r*u,y=a*h,g=a*u,x=o*u,S=l*c,w=l*h,b=l*u,_=n.x,v=n.y,p=n.z;return i[0]=(1-(y+x))*_,i[1]=(d+b)*_,i[2]=(m-w)*_,i[3]=0,i[4]=(d-b)*v,i[5]=(1-(f+x))*v,i[6]=(g+S)*v,i[7]=0,i[8]=(m+w)*p,i[9]=(g-S)*p,i[10]=(1-(f+y))*p,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){let i=this.elements;t.x=i[12],t.y=i[13],t.z=i[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=Ys.set(i[0],i[1],i[2]).length(),o=Ys.set(i[4],i[5],i[6]).length(),l=Ys.set(i[8],i[9],i[10]).length();r<0&&(a=-a),ci.copy(this);let c=1/a,h=1/o,u=1/l;return ci.elements[0]*=c,ci.elements[1]*=c,ci.elements[2]*=c,ci.elements[4]*=h,ci.elements[5]*=h,ci.elements[6]*=h,ci.elements[8]*=u,ci.elements[9]*=u,ci.elements[10]*=u,e.setFromRotationMatrix(ci),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,i,r,a,o=Yn,l=!1){let c=this.elements,h=2*r/(e-t),u=2*r/(n-i),f=(e+t)/(e-t),d=(n+i)/(n-i),m,y;if(l)m=r/(a-r),y=a*r/(a-r);else if(o===Yn)m=-(a+r)/(a-r),y=-2*a*r/(a-r);else if(o===hr)m=-a/(a-r),y=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=y,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,i,r,a,o=Yn,l=!1){let c=this.elements,h=2/(e-t),u=2/(n-i),f=-(e+t)/(e-t),d=-(n+i)/(n-i),m,y;if(l)m=1/(a-r),y=a/(a-r);else if(o===Yn)m=-2/(a-r),y=-(a+r)/(a-r);else if(o===hr)m=-1/(a-r),y=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=u,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=m,c[14]=y,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Ys=new D,ci=new Ut,om=new D(0,0,0),lm=new D(1,1,1),Zi=new D,Xa=new D,Un=new D,Ju=new Ut,ju=new Ge,Bn=class s{constructor(t=0,e=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let i=t.elements,r=i[0],a=i[4],o=i[8],l=i[1],c=i[5],h=i[9],u=i[2],f=i[6],d=i[10];switch(e){case"XYZ":this._y=Math.asin(jt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-jt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(jt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-jt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(jt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-jt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:Ft("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Ju.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Ju,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return ju.setFromEuler(this),this.setFromQuaternion(ju,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Bn.DEFAULT_ORDER="XYZ";var sa=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},cm=0,Qu=new D,Zs=new Ge,Ni=new Ut,$a=new D,qr=new D,hm=new D,um=new Ge,tf=new D(1,0,0),ef=new D(0,1,0),nf=new D(0,0,1),sf={type:"added"},fm={type:"removed"},Ks={type:"childadded",child:null},Oc={type:"childremoved",child:null},Bc=!0,kc=!0,An=class s extends Ti{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:cm++}),this.uuid=Ar(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let t=new D,e=new Bn,n=new Ge,i=new D(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Ut},normalMatrix:{value:new Vt}}),this.matrix=new Ut,this.matrixWorld=new Ut,this.matrixAutoUpdate=Bc,this.matrixWorldAutoUpdate=kc,this.matrixWorldNeedsUpdate=!1,this.layers=new sa,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Zs.setFromAxisAngle(t,e),this.quaternion.multiply(Zs),this}rotateOnWorldAxis(t,e){return Zs.setFromAxisAngle(t,e),this.quaternion.premultiply(Zs),this}rotateX(t){return this.rotateOnAxis(tf,t)}rotateY(t){return this.rotateOnAxis(ef,t)}rotateZ(t){return this.rotateOnAxis(nf,t)}translateOnAxis(t,e){return Qu.copy(t).applyQuaternion(this.quaternion),this.position.add(Qu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(tf,t)}translateY(t){return this.translateOnAxis(ef,t)}translateZ(t){return this.translateOnAxis(nf,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ni.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?$a.copy(t):$a.set(t,e,n);let i=this.parent;this.updateWorldMatrix(!0,!1),qr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ni.lookAt(qr,$a,this.up):Ni.lookAt($a,qr,this.up),this.quaternion.setFromRotationMatrix(Ni),i&&(Ni.extractRotation(i.matrixWorld),Zs.setFromRotationMatrix(Ni),this.quaternion.premultiply(Zs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(zt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(sf),Ks.child=t,this.dispatchEvent(Ks),Ks.child=null):zt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(fm),Oc.child=t,this.dispatchEvent(Oc),Oc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ni.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ni.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ni),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(sf),Ks.child=t,this.dispatchEvent(Ks),Ks.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(qr,t,hm),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(qr,um,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,i=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*i,r[13]+=n-r[1]*e-r[5]*n-r[9]*i,r[14]+=i-r[2]*e-r[6]*n-r[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,i.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null&&(i.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(i.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(i.count=this.count),this.isInstancedMesh&&(i.type="InstancedMesh",i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(i.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(o=>({...o})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(t),i.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));i.material=o}else i.material=r(t.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];i.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),u=a(t.shapes),f=a(t.skeletons),d=a(t.animations),m=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),m.length>0&&(n.nodes=m)}return n.object=i,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let i=t.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return wi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Bc}static set DEFAULT_MATRIX_AUTO_UPDATE(t){wi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Bc=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return wi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),kc}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){wi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),kc=t}};An.DEFAULT_UP=new D(0,1,0);var pn=class extends An{constructor(){super(),this.isGroup=!0,this.type="Group"}},dm={type:"move"},pr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new pn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new pn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new pn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let y of t.hand.values()){let g=e.getJointPose(y,n),x=this._getHandJoint(c,y);g!==null&&(x.matrix.fromArray(g.transform.matrix),x.matrix.decompose(x.position,x.quaternion,x.scale),x.matrixWorldNeedsUpdate=!0,x.jointRadius=g.radius),x.visible=g!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,m=.005;c.inputState.pinching&&f>d+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=d-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(dm)))}return o!==null&&(o.visible=i!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new pn;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},md={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},hi={h:0,s:0,l:0},Es={h:0,s:0,l:0};function zc(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}var bt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ee){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ne.colorSpaceToWorking(this,e),this}setRGB(t,e,n,i=ne.workingColorSpace){return this.r=t,this.g=e,this.b=n,ne.colorSpaceToWorking(this,i),this}setHSL(t,e,n,i=ne.workingColorSpace){if(t=em(t,1),e=jt(e,0,1),n=jt(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=zc(a,r,t+1/3),this.g=zc(a,r,t),this.b=zc(a,r,t-1/3)}return ne.colorSpaceToWorking(this,i),this}setStyle(t,e=Ee){function n(r){r!==void 0&&parseFloat(r)<1&&Ft("Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=i[1],o=i[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Ft("Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=i[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Ft("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ee){let n=md[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Ft("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ki(t.r),this.g=ki(t.g),this.b=ki(t.b),this}copyLinearToSRGB(t){return this.r=lr(t.r),this.g=lr(t.g),this.b=lr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ee){return ne.workingToColorSpace(dn.copy(this),t),Math.round(jt(dn.r*255,0,255))*65536+Math.round(jt(dn.g*255,0,255))*256+Math.round(jt(dn.b*255,0,255))}getHexString(t=Ee){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ne.workingColorSpace){ne.workingToColorSpace(dn.copy(this),e);let n=dn.r,i=dn.g,r=dn.b,a=Math.max(n,i,r),o=Math.min(n,i,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case n:l=(i-r)/u+(i<r?6:0);break;case i:l=(r-n)/u+2;break;case r:l=(n-i)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=ne.workingColorSpace){return ne.workingToColorSpace(dn.copy(this),e),t.r=dn.r,t.g=dn.g,t.b=dn.b,t}getStyle(t=Ee){ne.workingToColorSpace(dn.copy(this),t);let e=dn.r,n=dn.g,i=dn.b;return t!==Ee?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(hi),this.setHSL(hi.h+t,hi.s+e,hi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(hi),t.getHSL(Es),hi.s===0&&(hi.h=Es.h),Es.s===0&&(Es.h=hi.h);let n=Lc(hi.h,Es.h,e),i=Lc(hi.s,Es.s,e),r=Lc(hi.l,Es.l,e);return this.setHSL(n,i,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,i=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*i,this.g=r[1]*e+r[4]*n+r[7]*i,this.b=r[2]*e+r[5]*n+r[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},dn=new bt;bt.NAMES=md;var zi=class s{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new bt(t),this.near=e,this.far=n}clone(){return new s(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},kn=class extends An{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Bn,this.environmentIntensity=1,this.environmentRotation=new Bn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},ui=new D,Ui=new D,Hc=new D,Fi=new D,Js=new D,js=new D,rf=new D,Vc=new D,Gc=new D,Wc=new D,qc=new Xt,Xc=new Xt,$c=new Xt,ra=class s{constructor(t=new D,e=new D,n=new D){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),ui.subVectors(t,e),i.cross(ui);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(t,e,n,i,r){ui.subVectors(i,e),Ui.subVectors(n,e),Hc.subVectors(t,e);let a=ui.dot(ui),o=ui.dot(Ui),l=ui.dot(Hc),c=Ui.dot(Ui),h=Ui.dot(Hc),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(c*l-o*h)*f,m=(a*h-o*l)*f;return r.set(1-d-m,m,d)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,Fi)===null?!1:Fi.x>=0&&Fi.y>=0&&Fi.x+Fi.y<=1}static getInterpolation(t,e,n,i,r,a,o,l){return this.getBarycoord(t,e,n,i,Fi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Fi.x),l.addScaledVector(a,Fi.y),l.addScaledVector(o,Fi.z),l)}static getInterpolatedAttribute(t,e,n,i,r,a){return qc.setScalar(0),Xc.setScalar(0),$c.setScalar(0),qc.fromBufferAttribute(t,e),Xc.fromBufferAttribute(t,n),$c.fromBufferAttribute(t,i),a.setScalar(0),a.addScaledVector(qc,r.x),a.addScaledVector(Xc,r.y),a.addScaledVector($c,r.z),a}static isFrontFacing(t,e,n,i){return ui.subVectors(n,e),Ui.subVectors(t,e),ui.cross(Ui).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return ui.subVectors(this.c,this.b),Ui.subVectors(this.a,this.b),ui.cross(Ui).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return s.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return s.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,r){return s.getInterpolation(t,this.a,this.b,this.c,e,n,i,r)}containsPoint(t){return s.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return s.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,i=this.b,r=this.c,a,o;Js.subVectors(i,n),js.subVectors(r,n),Vc.subVectors(t,n);let l=Js.dot(Vc),c=js.dot(Vc);if(l<=0&&c<=0)return e.copy(n);Gc.subVectors(t,i);let h=Js.dot(Gc),u=js.dot(Gc);if(h>=0&&u<=h)return e.copy(i);let f=l*u-h*c;if(f<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),e.copy(n).addScaledVector(Js,a);Wc.subVectors(t,r);let d=Js.dot(Wc),m=js.dot(Wc);if(m>=0&&d<=m)return e.copy(r);let y=d*c-l*m;if(y<=0&&c>=0&&m<=0)return o=c/(c-m),e.copy(n).addScaledVector(js,o);let g=h*m-d*u;if(g<=0&&u-h>=0&&d-m>=0)return rf.subVectors(r,i),o=(u-h)/(u-h+(d-m)),e.copy(i).addScaledVector(rf,o);let x=1/(g+y+f);return a=y*x,o=f*x,e.copy(n).addScaledVector(Js,a).addScaledVector(js,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},di=class{constructor(t=new D(1/0,1/0,1/0),e=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(fi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(fi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=fi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,fi):fi.fromBufferAttribute(r,a),fi.applyMatrix4(t.matrixWorld),this.expandByPoint(fi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ya.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ya.copy(n.boundingBox)),Ya.applyMatrix4(t.matrixWorld),this.union(Ya)}let i=t.children;for(let r=0,a=i.length;r<a;r++)this.expandByObject(i[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,fi),fi.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Xr),Za.subVectors(this.max,Xr),Qs.subVectors(t.a,Xr),tr.subVectors(t.b,Xr),er.subVectors(t.c,Xr),!Yc(pm,Qs,tr,er,Za)))return!1;Ki.subVectors(tr,Qs),Ji.subVectors(er,tr),Ts.subVectors(Qs,er);let e=[0,-Ki.z,Ki.y,0,-Ji.z,Ji.y,0,-Ts.z,Ts.y,Ki.z,0,-Ki.x,Ji.z,0,-Ji.x,Ts.z,0,-Ts.x,-Ki.y,Ki.x,0,-Ji.y,Ji.x,0,-Ts.y,Ts.x,0];return Yc(e,Qs,tr,er,Za)?(Ka.crossVectors(Ki,Ji),e=[Ka.x,Ka.y,Ka.z],Yc(e,Qs,tr,er,Za)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,fi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(fi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Oi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Oi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Oi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Oi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Oi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Oi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Oi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Oi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Oi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Oi=[new D,new D,new D,new D,new D,new D,new D,new D],fi=new D,Ya=new di,Qs=new D,tr=new D,er=new D,Ki=new D,Ji=new D,Ts=new D,Xr=new D,Za=new D,Ka=new D,As=new D,pm=[1,0,0,0,1,0,0,0,1];function Yc(s,t,e,n,i){for(let r=0,a=s.length-3;r<=a;r+=3){As.fromArray(s,r);let o=i.x*Math.abs(As.x)+i.y*Math.abs(As.y)+i.z*Math.abs(As.z),l=t.dot(As),c=e.dot(As),h=n.dot(As);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Ve=new D,Ja=new St,mm=0,ve=class extends Ti{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:mm++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=hd,this.updateRanges=[],this.gpuType=xn,this.version=0,this._normalizationScale=t!==void 0?Hh(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Ja.fromBufferAttribute(this,e),Ja.applyMatrix3(t),this.setXY(e,Ja.x,Ja.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ve.fromBufferAttribute(this,e),Ve.applyMatrix3(t),this.setXYZ(e,Ve.x,Ve.y,Ve.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ve.fromBufferAttribute(this,e),Ve.applyMatrix4(t),this.setXYZ(e,Ve.x,Ve.y,Ve.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ve.fromBufferAttribute(this,e),Ve.applyNormalMatrix(t),this.setXYZ(e,Ve.x,Ve.y,Ve.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ve.fromBufferAttribute(this,e),Ve.transformDirection(t),this.setXYZ(e,Ve.x,Ve.y,Ve.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):nm(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):im(t,this.array)}};var mr=class extends ve{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var gr=class extends ve{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var ie=class extends ve{constructor(t,e,n){super(new Float32Array(t),e,n)}},gm=new di,$r=new D,Zc=new D,Zn=class{constructor(t=new D,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):gm.setFromPoints(t).getCenter(n);let i=0;for(let r=0,a=t.length;r<a;r++)i=Math.max(i,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;$r.subVectors(t,this.center);let e=$r.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector($r,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Zc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint($r.copy(t.center).add(Zc)),this.expandByPoint($r.copy(t.center).sub(Zc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},xm=0,$n=new Ut,Kc=new An,nr=new D,Fn=new di,Yr=new di,bi=new D,ja=new D,Qa=new D,Se=class s extends Ti{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:xm++}),this.uuid=Ar(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(jp(t)?gr:mr)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Vt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return $n.makeRotationFromQuaternion(t),this.applyMatrix4($n),this}rotateX(t){return $n.makeRotationX(t),this.applyMatrix4($n),this}rotateY(t){return $n.makeRotationY(t),this.applyMatrix4($n),this}rotateZ(t){return $n.makeRotationZ(t),this.applyMatrix4($n),this}translate(t,e,n){return $n.makeTranslation(t,e,n),this.applyMatrix4($n),this}scale(t,e,n){return $n.makeScale(t,e,n),this.applyMatrix4($n),this}lookAt(t){return Kc.lookAt(t),Kc.updateMatrix(),this.applyMatrix4(Kc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(nr).negate(),this.translate(nr.x,nr.y,nr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let i=0,r=t.length;i<r;i++){let a=t[i];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ie(n,3))}else{let n=Math.min(t.length,e.count);for(let i=0;i<n;i++){let r=t[i];e.setXYZ(i,r.x,r.y,r.z||0)}t.length>e.count&&Ft("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new di);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){zt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){let r=e[n];Fn.setFromBufferAttribute(r),this.morphTargetsRelative?(ja.addVectors(this.boundingBox.min,Fn.min),Qa.addVectors(this.boundingBox.max,Fn.max),this.boundingBox.expandByPoint(ja),this.boundingBox.expandByPoint(Qa)):(this.boundingBox.expandByPoint(Fn.min),this.boundingBox.expandByPoint(Fn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&zt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Zn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){zt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(t){let n=this.boundingSphere.center;if(Fn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Yr.setFromBufferAttribute(o),this.morphTargetsRelative?(ja.addVectors(Fn.min,Yr.min),Qa.addVectors(Fn.max,Yr.max),Fn.expandByPoint(ja),Fn.expandByPoint(Qa)):(Fn.expandByPoint(Yr.min),Fn.expandByPoint(Yr.max))}Fn.getCenter(n);let i=0;for(let r=0,a=t.count;r<a;r++)bi.fromBufferAttribute(t,r),i=Math.max(i,n.distanceToSquared(bi));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)bi.fromBufferAttribute(o,c),l&&(nr.fromBufferAttribute(t,c),bi.add(nr)),i=Math.max(i,n.distanceToSquared(bi))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&zt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){zt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,i=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new ve(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let A=0;A<n.count;A++)o[A]=new D,l[A]=new D;let h=new D,u=new D,f=new D,d=new St,m=new St,y=new St,g=new D,x=new D;function S(A,R,C){c[A]=c[R]=c[C]=1,h.fromBufferAttribute(n,A),u.fromBufferAttribute(n,R),f.fromBufferAttribute(n,C),d.fromBufferAttribute(r,A),m.fromBufferAttribute(r,R),y.fromBufferAttribute(r,C),u.sub(h),f.sub(h),m.sub(d),y.sub(d);let I=1/(m.x*y.y-y.x*m.y);isFinite(I)&&(g.copy(u).multiplyScalar(y.y).addScaledVector(f,-m.y).multiplyScalar(I),x.copy(f).multiplyScalar(m.x).addScaledVector(u,-y.x).multiplyScalar(I),o[A].add(g),o[R].add(g),o[C].add(g),l[A].add(x),l[R].add(x),l[C].add(x))}let w=this.groups;w.length===0&&(w=[{start:0,count:t.count}]);for(let A=0,R=w.length;A<R;++A){let C=w[A],I=C.start,L=C.count;for(let U=I,B=Math.min(t.count,I+L);U<B;U+=3)S(t.getX(U+0),t.getX(U+1),t.getX(U+2))}let b=new D,_=new D,v=new D,p=new D;function M(A){v.fromBufferAttribute(i,A),p.copy(v);let R=o[A];b.copy(R),b.sub(v.multiplyScalar(v.dot(R))).normalize(),b.lengthSq()===0&&(Math.abs(p.x)<.9?b.set(1,0,0):b.set(0,1,0),b.crossVectors(p,b).normalize()),_.crossVectors(p,R);let I=_.dot(l[A])<0?-1:1;a.setXYZW(A,b.x,b.y,b.z,I)}for(let A=0,R=n.count;A<R;++A)c[A]&&M(A);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new ve(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let i=new D,r=new D,a=new D,o=new D,l=new D,c=new D,h=new D,u=new D;if(t)for(let f=0,d=t.count;f<d;f+=3){let m=t.getX(f+0),y=t.getX(f+1),g=t.getX(f+2);i.fromBufferAttribute(e,m),r.fromBufferAttribute(e,y),a.fromBufferAttribute(e,g),h.subVectors(a,r),u.subVectors(i,r),h.cross(u),o.fromBufferAttribute(n,m),l.fromBufferAttribute(n,y),c.fromBufferAttribute(n,g),o.add(h),l.add(h),c.add(h),n.setXYZ(m,o.x,o.y,o.z),n.setXYZ(y,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let f=0,d=e.count;f<d;f+=3)i.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),a.fromBufferAttribute(e,f+2),h.subVectors(a,r),u.subVectors(i,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)bi.fromBufferAttribute(t,e),bi.normalize(),t.setXYZ(e,bi.x,bi.y,bi.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,u=o.normalized,f=new c.constructor(l.length*h),d=0,m=0;for(let y=0,g=l.length;y<g;y++){o.isInterleavedBufferAttribute?d=l[y]*o.data.stride+o.offset:d=l[y]*h;for(let x=0;x<h;x++)f[m++]=c[d++]}return new ve(f,h,u)}if(this.index===null)return Ft("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new s,n=this.index.array,i=this.attributes;for(let o in i){let l=i[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){let f=c[h],d=t(f,n);l.push(d)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let i={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){let d=c[u];h.push(d.toJSON(t.data))}h.length>0&&(i[l]=h,r=!0)}r&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let i=t.attributes;for(let c in i){let h=i[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Jc=new D,vm=new D,ym=new Vt,On=class{constructor(t=new D(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let i=Jc.subVectors(n,e).cross(vm.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let i=t.delta(Jc),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(i,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||ym.getNormalMatrix(t),i=this.coplanarPoint(Jc).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},_m=0,ts=class extends Ti{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:_m++}),this.uuid=Ar(),this.name="",this.type="Material",this.blending=Er,this.side=Ai,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=vh,this.blendDst=yh,this.blendEquation=Bs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new bt(0,0,0),this.blendAlpha=0,this.depthFunc=cr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=sd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=bo,this.stencilZFail=bo,this.stencilZPass=bo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Ft(`Material: parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){Ft(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector2&&n&&n.isVector2||i&&i.isEuler&&n&&n.isEuler||i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=i(t.textures),a=i(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new bt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new On().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new St().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new St().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let i=e.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var Bi=new D,jc=new D,to=new D,eo=new D,aa=class{constructor(t=new D,e=new D(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Bi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Bi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Bi.copy(this.origin).addScaledVector(this.direction,e),Bi.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){jc.copy(t).add(e).multiplyScalar(.5),to.copy(e).sub(t).normalize(),eo.copy(this.origin).sub(jc);let r=t.distanceTo(e)*.5,a=-this.direction.dot(to),o=eo.dot(this.direction),l=-eo.dot(to),c=eo.lengthSq(),h=Math.abs(1-a*a),u,f,d,m;if(h>0)if(u=a*l-o,f=a*o-l,m=r*h,u>=0)if(f>=-m)if(f<=m){let y=1/h;u*=y,f*=y,d=u*(u+a*f+2*o)+f*(a*u+f+2*l)+c}else f=r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;else f<=-m?(u=Math.max(0,-(-a*r+o)),f=u>0?-r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c):f<=m?(u=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(u=Math.max(0,-(a*r+o)),f=u>0?r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c);else f=a>0?-r:r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(jc).addScaledVector(to,f),d}intersectSphere(t,e){if(t.radius<0)return null;Bi.subVectors(t.center,this.origin);let n=Bi.dot(this.direction),i=Bi.dot(Bi)-n*n,r=t.radius*t.radius;if(i>r)return null;let a=Math.sqrt(r-i),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(n=(t.min.x-f.x)*c,i=(t.max.x-f.x)*c):(n=(t.max.x-f.x)*c,i=(t.min.x-f.x)*c),h>=0?(r=(t.min.y-f.y)*h,a=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,a=(t.min.y-f.y)*h),n>a||r>i||((r>n||isNaN(n))&&(n=r),(a<i||isNaN(i))&&(i=a),u>=0?(o=(t.min.z-f.z)*u,l=(t.max.z-f.z)*u):(o=(t.max.z-f.z)*u,l=(t.min.z-f.z)*u),n>l||o>i)||((o>n||n!==n)&&(n=o),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,Bi)!==null}intersectTriangle(t,e,n,i,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,u=t.x-a.x,f=t.y-a.y,d=t.z-a.z,m=e.x-a.x,y=e.y-a.y,g=e.z-a.z,x=n.x-a.x,S=n.y-a.y,w=n.z-a.z,b=Math.abs(l),_=Math.abs(c),v=Math.abs(h),p,M,A,R,C,I,L,U,B,q,V,Y;if(b>=_&&b>=v?(A=l,I=u,B=m,Y=x,l>=0?(p=c,M=h,R=f,C=d,L=y,U=g,q=S,V=w):(p=h,M=c,R=d,C=f,L=g,U=y,q=w,V=S)):_>=v?(A=c,I=f,B=y,Y=S,c>=0?(p=h,M=l,R=d,C=u,L=g,U=m,q=w,V=x):(p=l,M=h,R=u,C=d,L=m,U=g,q=x,V=w)):(A=h,I=d,B=g,Y=w,h>=0?(p=l,M=c,R=u,C=f,L=m,U=y,q=x,V=S):(p=c,M=l,R=f,C=u,L=y,U=m,q=S,V=x)),A===0)return null;let G=p/A,j=M/A,rt=1/A,yt=R-G*I,qt=C-j*I,J=L-G*B,dt=U-j*B,wt=q-G*Y,Dt=V-j*Y,xt=wt*dt-Dt*J,Wt=yt*Dt-qt*wt,ze=J*qt-dt*yt;if(i){if(xt<0||Wt<0||ze<0)return null}else if((xt<0||Wt<0||ze<0)&&(xt>0||Wt>0||ze>0))return null;let Ot=xt+Wt+ze;if(Ot===0)return null;let ue=rt*(xt*I+Wt*B+ze*Y);return(Ot>0?ue<0:ue>0)?null:this.at(ue/Ot,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Kn=class extends ts{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new bt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Bn,this.combine=_h,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},af=new Ut,Rs=new aa,no=new Zn,of=new D,io=new D,so=new D,ro=new D,lf=new D,cf=new D,hf=new D,ao=new St,oo=new St,lo=new St,Qc=new Xt,co=new Xt,uf=new D,ho=new D,Qt=class extends An{constructor(t=new Se,e=new Kn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let i=this.geometry,r=i.attributes[t],a=i.morphAttributes[t],o=i.morphTargetsRelative;n.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(a&&l){co.setScalar(0);for(let c=0,h=a.length;c<h;c++){let u=l[c];u!==0&&(Qc.fromBufferAttribute(a[c],e),o?co.addScaledVector(Qc,u):co.addScaledVector(Qc.sub(n),u))}n.add(co)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),no.copy(n.boundingSphere),no.applyMatrix4(r),Rs.copy(t.ray).recast(t.near),!(no.containsPoint(Rs.origin)===!1&&(Rs.intersectSphere(no,of)===null||Rs.origin.distanceToSquared(of)>(t.far-t.near)**2))&&(af.copy(r).invert(),Rs.copy(t.ray).applyMatrix4(af),!(n.boundingBox!==null&&Rs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Rs)))}_computeIntersections(t,e,n){let i,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,y=f.length;m<y;m++){let g=f[m],x=a[g.materialIndex],S=Math.max(g.start,d.start),w=Math.min(o.count,Math.min(g.start+g.count,d.start+d.count));for(let b=S,_=w;b<_;b+=3){let v=o.getX(b),p=o.getX(b+1),M=o.getX(b+2);i=uo(this,x,t,n,c,h,u,v,p,M),i&&(i.faceIndex=Math.floor(b/3),i.face.materialIndex=g.materialIndex,e.push(i))}}else{let m=Math.max(0,d.start),y=Math.min(o.count,d.start+d.count);for(let g=m,x=y;g<x;g+=3){let S=o.getX(g),w=o.getX(g+1),b=o.getX(g+2);i=uo(this,a,t,n,c,h,u,S,w,b),i&&(i.faceIndex=Math.floor(g/3),e.push(i))}}else if(l!==void 0)if(Array.isArray(a))for(let m=0,y=f.length;m<y;m++){let g=f[m],x=a[g.materialIndex],S=Math.max(g.start,d.start),w=Math.min(l.count,Math.min(g.start+g.count,d.start+d.count));for(let b=S,_=w;b<_;b+=3){let v=b,p=b+1,M=b+2;i=uo(this,x,t,n,c,h,u,v,p,M),i&&(i.faceIndex=Math.floor(b/3),i.face.materialIndex=g.materialIndex,e.push(i))}}else{let m=Math.max(0,d.start),y=Math.min(l.count,d.start+d.count);for(let g=m,x=y;g<x;g+=3){let S=g,w=g+1,b=g+2;i=uo(this,a,t,n,c,h,u,S,w,b),i&&(i.faceIndex=Math.floor(g/3),e.push(i))}}}};function bm(s,t,e,n,i,r,a,o){let l;if(t.side===rn?l=n.intersectTriangle(a,r,i,!0,o):l=n.intersectTriangle(i,r,a,t.side===Ai,o),l===null)return null;ho.copy(o),ho.applyMatrix4(s.matrixWorld);let c=e.ray.origin.distanceTo(ho);return c<e.near||c>e.far?null:{distance:c,point:ho.clone(),object:s}}function uo(s,t,e,n,i,r,a,o,l,c){s.getVertexAttribute("position",o,io),s.getVertexAttribute("position",l,so),s.getVertexAttribute("position",c,ro);let h=bm(s,t,e,n,io,so,ro,uf);if(h){let u=new D;ra.getBarycoord(uf,io,so,ro,u),i&&(s.getVertexAttribute("uv",o,ao),s.getVertexAttribute("uv",l,oo),s.getVertexAttribute("uv",c,lo),h.uv=new St().addScaledVector(ao,u.x).addScaledVector(oo,u.y).addScaledVector(lo,u.z)),r&&(s.getVertexAttribute("uv1",o,ao),s.getVertexAttribute("uv1",l,oo),s.getVertexAttribute("uv1",c,lo),h.uv1=new St().addScaledVector(ao,u.x).addScaledVector(oo,u.y).addScaledVector(lo,u.z)),a&&(s.getVertexAttribute("normal",o,lf),s.getVertexAttribute("normal",l,cf),s.getVertexAttribute("normal",c,hf),h.normal=new D().addScaledVector(lf,u.x).addScaledVector(cf,u.y).addScaledVector(hf,u.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a:o,b:l,c,normal:new D,materialIndex:0};ra.getNormal(io,so,ro,f.normal),h.face=f,h.barycoord=u}return h}var Zr=new Xt,ff=new Xt,df=new Xt,pf=new Xt,Kr=new Xt,fo=new D,th=new Zn,mf=new Ut,eh=new aa,Is=class extends Qt{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=ah,this.bindMatrix=new Ut,this.bindMatrixInverse=new Ut,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new di),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,fo),this.boundingBox.expandByPoint(fo)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Zn),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,fo),this.boundingSphere.expandByPoint(fo)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}raycast(t,e){let n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),th.copy(this.boundingSphere),th.applyMatrix4(i),t.ray.intersectsSphere(th)!==!1&&(mf.copy(i).invert(),eh.copy(t.ray).applyMatrix4(mf),!(this.boundingBox!==null&&eh.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,eh)))}getVertexAttribute(t,e,n){return super.getVertexAttribute(t,e,n),t==="position"?this.applyBoneTransform(e,n):(t==="normal"||t==="tangent")&&(Kr.set(n.x,n.y,n.z,0),this.applyBoneTransform(e,Kr),n.x=Kr.x,n.y=Kr.y,n.z=Kr.z),n}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new Xt,e=this.geometry.attributes.skinWeight;for(let n=0,i=e.count;n<i;n++){t.fromBufferAttribute(e,n);let r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(n,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===ah?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===td?this.bindMatrixInverse.copy(this.bindMatrix).invert():Ft("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let n=this.skeleton,i=this.geometry;ff.fromBufferAttribute(i.attributes.skinIndex,t),df.fromBufferAttribute(i.attributes.skinWeight,t),e.isVector4?(Zr.copy(e),e.set(0,0,0,0)):(Zr.set(e.x,e.y,e.z,1),e.set(0,0,0)),Zr.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let a=df.getComponent(r);if(a!==0){let o=ff.getComponent(r);pf.copy(Zr).applyMatrix4(n.boneInverses[o]).applyMatrix4(n.bones[o].matrixWorld),e.addScaledVector(pf,a)}}return e.isVector4&&(e.w=Zr.w),e.applyMatrix4(this.bindMatrixInverse)}},xr=class extends An{constructor(){super(),this.isBone=!0,this.type="Bone"}},vr=class extends mn{constructor(t=null,e=1,n=1,i,r,a,o,l,c=Te,h=Te,u,f){super(null,a,o,l,c,h,i,r,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},gf=new Ut,Mm=new Ut,oa=class s{constructor(t=[],e=[]){this.uuid=Ar(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){Ft("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new Ut)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){let n=new Ut;this.bones[t]&&n.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&n.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let t=this.bones,e=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let r=0,a=t.length;r<a;r++){let o=t[r]?t[r].matrixWorld:Mm;gf.multiplyMatrices(o,e[r]),gf.toArray(n,r*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new s(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4);e.set(this.boneMatrices);let n=new vr(e,t,t,ti,xn);return n.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=n,this}getBoneByName(t){for(let e=0,n=this.bones.length;e<n;e++){let i=this.bones[e];if(i.name===t)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let n=0,i=t.bones.length;n<i;n++){let r=t.bones[n],a=e[r];a===void 0&&(Ft("Skeleton: No bone found with UUID:",r),a=new xr),this.bones.push(a),this.boneInverses.push(new Ut().fromArray(t.boneInverses[n]))}return this.init(),this}toJSON(){let t={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let e=this.bones,n=this.boneInverses;for(let i=0,r=e.length;i<r;i++){let a=e[i];t.bones.push(a.uuid);let o=n[i];t.boneInverses.push(o.toArray())}return t}},es=class extends ve{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},ir=new Ut,xf=new Ut,po=[],vf=new di,Sm=new Ut,Jr=new Qt,jr=new Zn,ns=class extends Qt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new es(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,Sm)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new di),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ir),vf.copy(t.boundingBox).applyMatrix4(ir),this.boundingBox.union(vf)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Zn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ir),jr.copy(t.boundingSphere).applyMatrix4(ir),this.boundingSphere.union(jr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=i[a+o]}raycast(t,e){let n=this.matrixWorld,i=this.count;if(Jr.geometry=this.geometry,Jr.material=this.material,Jr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),jr.copy(this.boundingSphere),jr.applyMatrix4(n),t.ray.intersectsSphere(jr)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,ir),xf.multiplyMatrices(n,ir),Jr.matrixWorld=xf,Jr.raycast(t,po);for(let a=0,o=po.length;a<o;a++){let l=po[a];l.instanceId=r,l.object=this,e.push(l)}po.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new es(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new vr(new Float32Array(i*this.count),i,this.count,ll,xn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=i*t;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Cs=new Zn,wm=new St(.5,.5),mo=new D,is=class{constructor(t=new On,e=new On,n=new On,i=new On,r=new On,a=new On){this.planes=[t,e,n,i,r,a]}set(t,e,n,i,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(i),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Yn,n=!1){let i=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],u=r[5],f=r[6],d=r[7],m=r[8],y=r[9],g=r[10],x=r[11],S=r[12],w=r[13],b=r[14],_=r[15];if(i[0].setComponents(c-a,d-h,x-m,_-S).normalize(),i[1].setComponents(c+a,d+h,x+m,_+S).normalize(),i[2].setComponents(c+o,d+u,x+y,_+w).normalize(),i[3].setComponents(c-o,d-u,x-y,_-w).normalize(),n)i[4].setComponents(l,f,g,b).normalize(),i[5].setComponents(c-l,d-f,x-g,_-b).normalize();else if(i[4].setComponents(c-l,d-f,x-g,_-b).normalize(),e===Yn)i[5].setComponents(c+l,d+f,x+g,_+b).normalize();else if(e===hr)i[5].setComponents(l,f,g,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Cs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Cs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Cs)}intersectsSprite(t){Cs.center.set(0,0,0);let e=wm.distanceTo(t.center);return Cs.radius=.7071067811865476+e,Cs.applyMatrix4(t.matrixWorld),this.intersectsSphere(Cs)}intersectsSphere(t){let e=this.planes,n=t.center,i=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let i=e[n];if(mo.x=i.normal.x>0?t.max.x:t.min.x,mo.y=i.normal.y>0?t.max.y:t.min.y,mo.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(mo)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},yf=new Ut,Fo=class s{constructor(){this.coordinateSystem=Yn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let i=0;i<e.length;i++){let r=e[i];yf.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[i]===void 0&&(n[i]=new is),n[i].setFromProjectionMatrix(yf,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let i=0;i<t._count;i++)e[i]===void 0&&(e[i]=new is),e[i].copy(n[i]);return this._count=t._count,this}clone(){return new s().copy(this)}};var la=class extends mn{constructor(t=[],e=Hi,n,i,r,a,o,l,c,h){super(t,e,n,i,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},gn=class extends mn{constructor(t,e,n,i,r,a,o,l,c){super(t,e,n,i,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var pi=class extends mn{constructor(t,e,n=Vn,i,r,a,o=Te,l=Te,c,h=Ei,u=1){if(h!==Ei&&h!==Ri)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:u};super(f,i,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new dr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},ca=class extends pi{constructor(t,e=Vn,n=Hi,i,r,a=Te,o=Te,l,c=Ei){let h={width:t,height:t,depth:1},u=[h,h,h,h,h,h];super(t,t,e,n,i,r,a,o,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},ha=class extends mn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},zn=class s extends Se{constructor(t=1,e=1,n=1,i=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:r,depthSegments:a};let o=this;i=Math.floor(i),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],u=[],f=0,d=0;m("z","y","x",-1,-1,n,e,t,a,r,0),m("z","y","x",1,-1,n,e,-t,a,r,1),m("x","z","y",1,1,t,n,e,i,a,2),m("x","z","y",1,-1,t,n,-e,i,a,3),m("x","y","z",1,-1,t,e,n,i,r,4),m("x","y","z",-1,-1,t,e,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new ie(c,3)),this.setAttribute("normal",new ie(h,3)),this.setAttribute("uv",new ie(u,2));function m(y,g,x,S,w,b,_,v,p,M,A){let R=b/p,C=_/M,I=b/2,L=_/2,U=v/2,B=p+1,q=M+1,V=0,Y=0,G=new D;for(let j=0;j<q;j++){let rt=j*C-L;for(let yt=0;yt<B;yt++){let qt=yt*R-I;G[y]=qt*S,G[g]=rt*w,G[x]=U,c.push(G.x,G.y,G.z),G[y]=0,G[g]=0,G[x]=v>0?1:-1,h.push(G.x,G.y,G.z),u.push(yt/p),u.push(1-j/M),V+=1}}for(let j=0;j<M;j++)for(let rt=0;rt<p;rt++){let yt=f+rt+B*j,qt=f+rt+B*(j+1),J=f+(rt+1)+B*(j+1),dt=f+(rt+1)+B*j;l.push(yt,qt,dt),l.push(qt,J,dt),Y+=6}o.addGroup(d,Y,A),d+=Y,f+=V}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Ls=class s extends Se{constructor(t=1,e=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:i},e=Math.max(3,e);let r=[],a=[],o=[],l=[],c=new D,h=new St;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,f=3;u<=e;u++,f+=3){let d=n+u/e*i;c.x=t*Math.cos(d),c.y=t*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[f]/t+1)/2,h.y=(a[f+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new ie(a,3)),this.setAttribute("normal",new ie(o,3)),this.setAttribute("uv",new ie(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.segments,t.thetaStart,t.thetaLength)}},mi=class s extends Se{constructor(t=1,e=1,n=1,i=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;i=Math.floor(i),r=Math.floor(r);let h=[],u=[],f=[],d=[],m=0,y=[],g=n/2,x=0;S(),a===!1&&(t>0&&w(!0),e>0&&w(!1)),this.setIndex(h),this.setAttribute("position",new ie(u,3)),this.setAttribute("normal",new ie(f,3)),this.setAttribute("uv",new ie(d,2));function S(){let b=new D,_=new D,v=0,p=(e-t)/n;for(let M=0;M<=r;M++){let A=[],R=M/r,C=R*(e-t)+t;for(let I=0;I<=i;I++){let L=I/i,U=L*l+o,B=Math.sin(U),q=Math.cos(U);_.x=C*B,_.y=-R*n+g,_.z=C*q,u.push(_.x,_.y,_.z),b.set(B,p,q).normalize(),f.push(b.x,b.y,b.z),d.push(L,1-R),A.push(m++)}y.push(A)}for(let M=0;M<i;M++)for(let A=0;A<r;A++){let R=y[A][M],C=y[A+1][M],I=y[A+1][M+1],L=y[A][M+1];(t>0||A!==0)&&(h.push(R,C,L),v+=3),(e>0||A!==r-1)&&(h.push(C,I,L),v+=3)}c.addGroup(x,v,0),x+=v}function w(b){let _=m,v=new St,p=new D,M=0,A=b===!0?t:e,R=b===!0?1:-1;for(let I=1;I<=i;I++)u.push(0,g*R,0),f.push(0,R,0),d.push(.5,.5),m++;let C=m;for(let I=0;I<=i;I++){let U=I/i*l+o,B=Math.cos(U),q=Math.sin(U);p.x=A*q,p.y=g*R,p.z=A*B,u.push(p.x,p.y,p.z),f.push(0,R,0),v.x=B*.5+.5,v.y=q*.5*R+.5,d.push(v.x,v.y),m++}for(let I=0;I<i;I++){let L=_+I,U=C+I;b===!0?h.push(U,U+1,L):h.push(U+1,U,L),M+=3}c.addGroup(x,M,b===!0?1:2),x+=M}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},yr=class s extends mi{constructor(t=1,e=1,n=32,i=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,i,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new s(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Jn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Ft("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,i=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(i),e.push(r),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),i=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(i=Math.floor(o+(l-o)/2),c=n[i]-a,c<0)o=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===a)return i/(r-1);let h=n[i],f=n[i+1]-h,d=(a-h)/f;return(i+d)/(r-1)}getTangent(t,e){let i=t-1e-4,r=t+1e-4;i<0&&(i=0),r>1&&(r=1);let a=this.getPoint(i),o=this.getPoint(r),l=e||(a.isVector2?new St:new D);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new D,i=[],r=[],a=[],o=new D,l=new Ut;for(let d=0;d<=t;d++){let m=d/t;i[d]=this.getTangentAt(m,new D)}r[0]=new D,a[0]=new D;let c=Number.MAX_VALUE,h=Math.abs(i[0].x),u=Math.abs(i[0].y),f=Math.abs(i[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),f<=c&&n.set(0,0,1),o.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],o),a[0].crossVectors(i[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(i[d-1],i[d]),o.length()>Number.EPSILON){o.normalize();let m=Math.acos(jt(i[d-1].dot(i[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(o,m))}a[d].crossVectors(i[d],r[d])}if(e===!0){let d=Math.acos(jt(r[0].dot(r[t]),-1,1));d/=t,i[0].dot(o.crossVectors(r[0],r[t]))>0&&(d=-d);for(let m=1;m<=t;m++)r[m].applyMatrix4(l.makeRotationAxis(i[m],d*m)),a[m].crossVectors(i[m],r[m])}return{tangents:i,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},ua=class extends Jn{constructor(t=0,e=0,n=1,i=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new St){let n=e,i=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(a?r=0:r=i),this.aClockwise===!0&&!a&&(r===i?r=-i:r=r-i);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=l-this.aX,d=c-this.aY;l=f*h-d*u+this.aX,c=f*u+d*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Oo=class extends ua{constructor(t,e,n,i,r,a){super(t,e,n,n,i,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Vh(){let s=0,t=0,e=0,n=0;function i(r,a,o,l){s=r,t=o,e=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){i(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,u){let f=(a-r)/c-(o-r)/(c+h)+(o-a)/h,d=(o-a)/h-(l-a)/(h+u)+(l-o)/u;f*=h,d*=h,i(a,o,f,d)},calc:function(r){let a=r*r,o=a*r;return s+t*r+e*a+n*o}}}var _f=new D,bf=new D,nh=new Vh,ih=new Vh,sh=new Vh,_r=class extends Jn{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new D){let n=e,i=this.points,r=i.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=i[(o-1)%r]:(bf.subVectors(i[0],i[1]).add(i[0]),c=bf);let u=i[o%r],f=i[(o+1)%r];if(this.closed||o+2<r?h=i[(o+2)%r]:(_f.subVectors(i[r-1],i[r-2]).add(i[r-1]),h=_f),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,m=Math.pow(c.distanceToSquared(u),d),y=Math.pow(u.distanceToSquared(f),d),g=Math.pow(f.distanceToSquared(h),d);y<1e-4&&(y=1),m<1e-4&&(m=y),g<1e-4&&(g=y),nh.initNonuniformCatmullRom(c.x,u.x,f.x,h.x,m,y,g),ih.initNonuniformCatmullRom(c.y,u.y,f.y,h.y,m,y,g),sh.initNonuniformCatmullRom(c.z,u.z,f.z,h.z,m,y,g)}else this.curveType==="catmullrom"&&(nh.initCatmullRom(c.x,u.x,f.x,h.x,this.tension),ih.initCatmullRom(c.y,u.y,f.y,h.y,this.tension),sh.initCatmullRom(c.z,u.z,f.z,h.z,this.tension));return n.set(nh.calc(l),ih.calc(l),sh.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new D().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Mf(s,t,e,n,i){let r=(n-t)*.5,a=(i-e)*.5,o=s*s,l=s*o;return(2*e-2*n+r+a)*l+(-3*e+3*n-2*r-a)*o+r*s+e}function Em(s,t){let e=1-s;return e*e*t}function Tm(s,t){return 2*(1-s)*s*t}function Am(s,t){return s*s*t}function Qr(s,t,e,n){return Em(s,t)+Tm(s,e)+Am(s,n)}function Rm(s,t){let e=1-s;return e*e*e*t}function Cm(s,t){let e=1-s;return 3*e*e*s*t}function Pm(s,t){return 3*(1-s)*s*s*t}function Im(s,t){return s*s*s*t}function ta(s,t,e,n,i){return Rm(s,t)+Cm(s,e)+Pm(s,n)+Im(s,i)}var Bo=class extends Jn{constructor(t=new St,e=new St,n=new St,i=new St){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new St){let n=e,i=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(ta(t,i.x,r.x,a.x,o.x),ta(t,i.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},ko=class extends Jn{constructor(t=new D,e=new D,n=new D,i=new D){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new D){let n=e,i=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(ta(t,i.x,r.x,a.x,o.x),ta(t,i.y,r.y,a.y,o.y),ta(t,i.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},zo=class extends Jn{constructor(t=new St,e=new St){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new St){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new St){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ho=class extends Jn{constructor(t=new D,e=new D){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new D){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new D){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Vo=class extends Jn{constructor(t=new St,e=new St,n=new St){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new St){let n=e,i=this.v0,r=this.v1,a=this.v2;return n.set(Qr(t,i.x,r.x,a.x),Qr(t,i.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},fa=class extends Jn{constructor(t=new D,e=new D,n=new D){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new D){let n=e,i=this.v0,r=this.v1,a=this.v2;return n.set(Qr(t,i.x,r.x,a.x),Qr(t,i.y,r.y,a.y),Qr(t,i.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Go=class extends Jn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new St){let n=e,i=this.points,r=(i.length-1)*t,a=Math.floor(r),o=r-a,l=i[a===0?a:a-1],c=i[a],h=i[a>i.length-2?i.length-1:a+1],u=i[a>i.length-3?i.length-1:a+2];return n.set(Mf(o,l.x,c.x,h.x,u.x),Mf(o,l.y,c.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new St().fromArray(i))}return this}},Lm=Object.freeze({__proto__:null,ArcCurve:Oo,CatmullRomCurve3:_r,CubicBezierCurve:Bo,CubicBezierCurve3:ko,EllipseCurve:ua,LineCurve:zo,LineCurve3:Ho,QuadraticBezierCurve:Vo,QuadraticBezierCurve3:fa,SplineCurve:Go});var Ae=class s extends Se{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(i),c=o+1,h=l+1,u=t/o,f=e/l,d=[],m=[],y=[],g=[];for(let x=0;x<h;x++){let S=x*f-a;for(let w=0;w<c;w++){let b=w*u-r;m.push(b,-S,0),y.push(0,0,1),g.push(w/o),g.push(1-x/l)}}for(let x=0;x<l;x++)for(let S=0;S<o;S++){let w=S+c*x,b=S+c*(x+1),_=S+1+c*(x+1),v=S+1+c*x;d.push(w,b,v),d.push(b,_,v)}this.setIndex(d),this.setAttribute("position",new ie(m,3)),this.setAttribute("normal",new ie(y,3)),this.setAttribute("uv",new ie(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.widthSegments,t.heightSegments)}};var jn=class s extends Se{constructor(t=1,e=32,n=16,i=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new D,f=new D,d=[],m=[],y=[],g=[];for(let x=0;x<=n;x++){let S=[],w=x/n,b=a+w*o,_=t*Math.cos(b),v=Math.sqrt(t*t-_*_),p=0;x===0&&a===0?p=.5/e:x===n&&l===Math.PI&&(p=-.5/e);for(let M=0;M<=e;M++){let A=M/e,R=i+A*r;u.x=-v*Math.cos(R),u.y=_,u.z=v*Math.sin(R),m.push(u.x,u.y,u.z),f.copy(u).normalize(),y.push(f.x,f.y,f.z),g.push(A+p,1-w),S.push(c++)}h.push(S)}for(let x=0;x<n;x++)for(let S=0;S<e;S++){let w=h[x][S+1],b=h[x][S],_=h[x+1][S],v=h[x+1][S+1];(x!==0||a>0)&&d.push(w,b,v),(x!==n-1||l<Math.PI)&&d.push(b,_,v)}this.setIndex(d),this.setAttribute("position",new ie(m,3)),this.setAttribute("normal",new ie(y,3)),this.setAttribute("uv",new ie(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Ds=class s extends Se{constructor(t=1,e=.4,n=12,i=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:i,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),i=Math.floor(i);let l=[],c=[],h=[],u=[],f=new D,d=new D,m=new D;for(let y=0;y<=n;y++){let g=a+y/n*o;for(let x=0;x<=i;x++){let S=x/i*r;d.x=(t+e*Math.cos(g))*Math.cos(S),d.y=(t+e*Math.cos(g))*Math.sin(S),d.z=e*Math.sin(g),c.push(d.x,d.y,d.z),f.x=t*Math.cos(S),f.y=t*Math.sin(S),m.subVectors(d,f).normalize(),h.push(m.x,m.y,m.z),u.push(x/i),u.push(y/n)}}for(let y=1;y<=n;y++)for(let g=1;g<=i;g++){let x=(i+1)*y+g-1,S=(i+1)*(y-1)+g-1,w=(i+1)*(y-1)+g,b=(i+1)*y+g;l.push(x,S,b),l.push(S,w,b)}this.setIndex(l),this.setAttribute("position",new ie(c,3)),this.setAttribute("normal",new ie(h,3)),this.setAttribute("uv",new ie(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};var da=class s extends Se{constructor(t=new fa(new D(-1,-1,0),new D(-1,1,0),new D(1,1,0)),e=64,n=1,i=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:i,closed:r};let a=t.computeFrenetFrames(e,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new D,l=new D,c=new St,h=new D,u=[],f=[],d=[],m=[];y(),this.setIndex(m),this.setAttribute("position",new ie(u,3)),this.setAttribute("normal",new ie(f,3)),this.setAttribute("uv",new ie(d,2));function y(){for(let w=0;w<e;w++)g(w);g(r===!1?e:0),S(),x()}function g(w){h=t.getPointAt(w/e,h);let b=a.normals[w],_=a.binormals[w];for(let v=0;v<=i;v++){let p=v/i*Math.PI*2,M=Math.sin(p),A=-Math.cos(p);l.x=A*b.x+M*_.x,l.y=A*b.y+M*_.y,l.z=A*b.z+M*_.z,l.normalize(),f.push(l.x,l.y,l.z),o.x=h.x+n*l.x,o.y=h.y+n*l.y,o.z=h.z+n*l.z,u.push(o.x,o.y,o.z)}}function x(){for(let w=1;w<=e;w++)for(let b=1;b<=i;b++){let _=(i+1)*(w-1)+(b-1),v=(i+1)*w+(b-1),p=(i+1)*w+b,M=(i+1)*(w-1)+b;m.push(_,v,M),m.push(v,p,M)}}function S(){for(let w=0;w<=e;w++)for(let b=0;b<=i;b++)c.x=w/e,c.y=b/i,d.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this.tangents=t.tangents,this.normals=t.normals,this.binormals=t.binormals,this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new s(new Lm[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function zs(s){let t={};for(let e in s){t[e]={};for(let n in s[e]){let i=s[e][n];if(Sf(i))i.isRenderTargetTexture?(Ft("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone();else if(Array.isArray(i))if(Sf(i[0])){let r=[];for(let a=0,o=i.length;a<o;a++)r[a]=i[a].clone();t[e][n]=r}else t[e][n]=i.slice();else t[e][n]=i}}return t}function vn(s){let t={};for(let e=0;e<s.length;e++){let n=zs(s[e]);for(let i in n)t[i]=n[i]}return t}function Sf(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}function Dm(s){let t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function Gh(s){let t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ne.workingColorSpace}var gd={clone:zs,merge:vn},Nm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Um=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Le=class extends ts{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Nm,this.fragmentShader=Um,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=zs(t.uniforms),this.uniformsGroups=Dm(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let i in this.uniforms){let a=this.uniforms[i].value;a&&a.isTexture?e.uniforms[i]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[i]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[i]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[i]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[i]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[i]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[i]={type:"m4",value:a.toArray()}:e.uniforms[i]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let i=t.uniforms[n];switch(this.uniforms[n]={},i.type){case"t":this.uniforms[n].value=e[i.value]||null;break;case"c":this.uniforms[n].value=new bt().setHex(i.value);break;case"v2":this.uniforms[n].value=new St().fromArray(i.value);break;case"v3":this.uniforms[n].value=new D().fromArray(i.value);break;case"v4":this.uniforms[n].value=new Xt().fromArray(i.value);break;case"m3":this.uniforms[n].value=new Vt().fromArray(i.value);break;case"m4":this.uniforms[n].value=new Ut().fromArray(i.value);break;default:this.uniforms[n].value=i.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Wo=class extends Le{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},De=class extends ts{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new bt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new bt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Vl,this.normalScale=new St(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Bn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var qo=class extends ts{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=nd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Xo=class extends ts{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function sr(s,t){return!s||s.constructor===t?s:typeof t.BYTES_PER_ELEMENT=="number"?new t(s):Array.prototype.slice.call(s)}function go(s){return s!==void 0&&s.inTangents!==void 0&&s.outTangents!==void 0}var ss=class{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,i=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<i)){for(let o=n+2;;){if(i===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=i,i=e[++n],t<i)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(i=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=t*i;for(let a=0;a!==i;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},$o=class extends ss{constructor(t,e,n,i){super(t,e,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:lh,endingEnd:lh}}intervalChanged_(t,e,n){let i=this.parameterPositions,r=t-2,a=t+1,o=i[r],l=i[a];if(o===void 0)switch(this.getSettings_().endingStart){case ch:r=t,o=2*e-n;break;case hh:r=i.length-2,o=e+i[r]-i[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case ch:a=t,l=2*n-e;break;case hh:a=1,l=n+i[1]-i[0];break;default:a=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,m=(n-e)/(i-e),y=m*m,g=y*m,x=-f*g+2*f*y-f*m,S=(1+f)*g+(-1.5-2*f)*y+(-.5+f)*m+1,w=(-1-d)*g+(1.5+d)*y+.5*m,b=d*g-d*y;for(let _=0;_!==o;++_)r[_]=x*a[h+_]+S*a[c+_]+w*a[l+_]+b*a[u+_];return r}},Yo=class extends ss{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(n-e)/(i-e),u=1-h;for(let f=0;f!==o;++f)r[f]=a[c+f]*u+a[l+f]*h;return r}},Zo=class extends ss{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}},Ko=class extends ss{interpolate_(t,e,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.inTangents,u=this.outTangents;if(!h||!u){let m=(n-e)/(i-e),y=1-m;for(let g=0;g!==o;++g)r[g]=a[c+g]*y+a[l+g]*m;return r}let f=o*2,d=t-1;for(let m=0;m!==o;++m){let y=a[c+m],g=a[l+m],x=d*f+m*2,S=u[x],w=u[x+1],b=t*f+m*2,_=h[b],v=h[b+1],p=Om(n,e,S,_,i);r[m]=xd(p,y,w,v,g)}return r}};function xd(s,t,e,n,i){let r=1-s;return r*r*r*t+3*r*r*s*e+3*r*s*s*n+s*s*s*i}function Fm(s,t,e,n,i){let r=1-s;return 3*r*r*(e-t)+6*r*s*(n-e)+3*s*s*(i-n)}function Om(s,t,e,n,i){let r=(s-t)/(i-t);for(let a=0;a<8;a++){let o=xd(r,t,e,n,i)-s;if(Math.abs(o)<1e-10)break;let l=Fm(r,t,e,n,i);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var Hn=class{constructor(t,e,n,i){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=sr(e,this.TimeBufferType),this.values=sr(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:sr(t.times,Array),values:sr(t.values,Array)};let i=t.getInterpolation();i!==t.DefaultInterpolation&&(n.interpolation=i),go(t.settings)&&(n.settings={inTangents:sr(t.settings.inTangents,Array),outTangents:sr(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Zo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Yo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new $o(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Ko(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case ea:e=this.InterpolantFactoryMethodDiscrete;break;case Io:e=this.InterpolantFactoryMethodLinear;break;case _o:e=this.InterpolantFactoryMethodSmooth;break;case oh:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Ft("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ea;case this.InterpolantFactoryMethodLinear:return Io;case this.InterpolantFactoryMethodSmooth:return _o;case this.InterpolantFactoryMethodBezier:return oh}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t;go(this.settings)&&(wf(this.settings.inTangents,t),wf(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t;go(this.settings)&&(Ef(this.settings.inTangents,t),Ef(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,i=n.length,r=0,a=i-1;for(;r!==i&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==i){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(zt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,i=this.values,r=n.length;r===0&&(zt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){zt("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){zt("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(i!==void 0&&tm(i))for(let o=0,l=i.length;o!==l;++o){let c=i[o];if(isNaN(c)){zt("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===_o,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(i)l=!0;else{let u=o*n,f=u-n,d=u+n;for(let m=0;m!==n;++m){let y=e[u+m];if(y!==e[f+m]||y!==e[d+m]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let u=o*n,f=a*n;for(let d=0;d!==n;++d)e[f+d]=e[u+d]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,i=new n(this.name,t,e);return i.createInterpolant=this.createInterpolant,go(this.settings)&&(i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),i}};function wf(s,t){for(let e=0,n=s.length;e!==n;e+=2)s[e]+=t}function Ef(s,t){for(let e=0,n=s.length;e!==n;e+=2)s[e]*=t}Hn.prototype.ValueTypeName="";Hn.prototype.TimeBufferType=Float32Array;Hn.prototype.ValueBufferType=Float32Array;Hn.prototype.DefaultInterpolation=Io;var rs=class extends Hn{constructor(t,e,n){super(t,e,n)}};rs.prototype.ValueTypeName="bool";rs.prototype.ValueBufferType=Array;rs.prototype.DefaultInterpolation=ea;rs.prototype.InterpolantFactoryMethodLinear=void 0;rs.prototype.InterpolantFactoryMethodSmooth=void 0;var Jo=class extends Hn{constructor(t,e,n,i){super(t,e,n,i)}};Jo.prototype.ValueTypeName="color";var jo=class extends Hn{constructor(t,e,n,i){super(t,e,n,i)}};jo.prototype.ValueTypeName="number";var Qo=class extends ss{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(i-e),c=t*o;for(let h=c+o;c!==h;c+=4)Ge.slerpFlat(r,0,a,c-o,a,c,l);return r}},pa=class extends Hn{constructor(t,e,n,i){super(t,e,n,i)}InterpolantFactoryMethodLinear(t){return new Qo(this.times,this.values,this.getValueSize(),t)}};pa.prototype.ValueTypeName="quaternion";pa.prototype.InterpolantFactoryMethodSmooth=void 0;var as=class extends Hn{constructor(t,e,n){super(t,e,n)}};as.prototype.ValueTypeName="string";as.prototype.ValueBufferType=Array;as.prototype.DefaultInterpolation=ea;as.prototype.InterpolantFactoryMethodLinear=void 0;as.prototype.InterpolantFactoryMethodSmooth=void 0;var tl=class extends Hn{constructor(t,e,n,i){super(t,e,n,i)}};tl.prototype.ValueTypeName="vector";var Mo={enabled:!1,files:{},add:function(s,t){this.enabled!==!1&&(Tf(s)||(this.files[s]=t))},get:function(s){if(this.enabled!==!1&&!Tf(s))return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}};function Tf(s){try{let t=s.slice(s.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}var el=class{constructor(t,e,n){let i=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&i.onStart!==void 0&&i.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,i.onProgress!==void 0&&i.onProgress(h,a,o),a===o&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){let d=c[u],m=c[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},vd=new el,br=class{constructor(t){this.manager=t!==void 0?t:vd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(i,r){n.load(t,i,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};br.DEFAULT_MATERIAL_NAME="__DEFAULT";var rr=new WeakMap,nl=class extends br{constructor(t){super(t)}load(t,e,n,i){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,a=Mo.get(`image:${t}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(a),r.manager.itemEnd(t)},0);else{let u=rr.get(a);u===void 0&&(u=[],rr.set(a,u)),u.push({onLoad:e,onError:i})}return a}let o=ur("img");function l(){h(),e&&e(this);let u=rr.get(this)||[];for(let f=0;f<u.length;f++){let d=u[f];d.onLoad&&d.onLoad(this)}rr.delete(this),r.manager.itemEnd(t)}function c(u){h(),i&&i(u),Mo.remove(`image:${t}`);let f=rr.get(this)||[];for(let d=0;d<f.length;d++){let m=f[d];m.onError&&m.onError(u)}rr.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Mo.add(`image:${t}`,o),r.manager.itemStart(t),o.fetchPriority=this.priority,o.src=t,o}};var ma=class extends br{constructor(t){super(t)}load(t,e,n,i){let r=new mn,a=new nl(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(t,function(o){r.image=o,r.needsUpdate=!0,e!==void 0&&e(r)},n,i),r}},Mr=class extends An{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new bt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},os=class extends Mr{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(An.DEFAULT_UP),this.updateMatrix(),this.groundColor=new bt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},rh=new Ut,Af=new D,Rf=new D,ga=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new St(512,512),this.mapType=Pn,this.map=null,this.mapPass=null,this.matrix=new Ut,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new is,this._frameExtents=new St(1,1),this._viewportCount=1,this._viewports=[new Xt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Af.setFromMatrixPosition(t.matrixWorld),e.position.copy(Af),Rf.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Rf),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,i){rh.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(rh,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=i?i.z/r.x:1,o=i?i.w/r.y:1,l=i?i.x/r.x:0,c=i?i.y/r.y:0;t.coordinateSystem===hr||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(rh)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},xo=new D,vo=new Ge,Mi=new D,Ns=class extends An{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ut,this.projectionMatrix=new Ut,this.projectionMatrixInverse=new Ut,this.coordinateSystem=Yn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(xo,vo,Mi),Mi.x===1&&Mi.y===1&&Mi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(xo,vo,Mi.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let i=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(xo,vo,Mi),Mi.x===1&&Mi.y===1&&Mi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(xo,vo,Mi.set(1,1,1)).invert(),i}clone(){return new this.constructor().copy(this)}},ji=new D,Cf=new St,Pf=new St,Xe=class extends Ns{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Lo*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Ic*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Lo*2*Math.atan(Math.tan(Ic*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){ji.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ji.x,ji.y).multiplyScalar(-t/ji.z),ji.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ji.x,ji.y).multiplyScalar(-t/ji.z)}getViewSize(t,e){return this.getViewBounds(t,Cf,Pf),e.subVectors(Pf,Cf)}setViewOffset(t,e,n,i,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Ic*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,r=-.5*i,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*i/l,e-=a.offsetY*n/c,i*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var uh=class extends ga{constructor(){super(new Xe(90,1,.5,500)),this.isPointLightShadow=!0}},Us=class extends Mr{constructor(t,e,n=0,i=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new uh}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},xa=class extends Ns{constructor(t=-1,e=1,n=1,i=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-t,a=n+t,o=i+e,l=i-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},fh=class extends ga{constructor(){super(new xa(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Cn=class extends Mr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(An.DEFAULT_UP),this.updateMatrix(),this.target=new An,this.shadow=new fh}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var ar=-90,or=1,Sr=class extends An{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new Xe(ar,or,t,e);i.layers=this.layers,this.add(i);let r=new Xe(ar,or,t,e);r.layers=this.layers,this.add(r);let a=new Xe(ar,or,t,e);a.layers=this.layers,this.add(a);let o=new Xe(ar,or,t,e);o.layers=this.layers,this.add(o);let l=new Xe(ar,or,t,e);l.layers=this.layers,this.add(l);let c=new Xe(ar,or,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,i,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===Yn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===hr)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let y=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let g=!1;t.isWebGLRenderer===!0?g=t.state.buffers.depth.getReversed():g=t.reversedDepthBuffer,t.setRenderTarget(n,0,i),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,i),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,i),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,i),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,i),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=y,t.setRenderTarget(n,5,i),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(u,f,d),t.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},il=class extends Xe{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Wh="\\[\\]\\.:\\/",Bm=new RegExp("["+Wh+"]","g"),qh="[^"+Wh+"]",km="[^"+Wh.replace("\\.","")+"]",zm=/((?:WC+[\/:])*)/.source.replace("WC",qh),Hm=/(WCOD+)?/.source.replace("WCOD",km),Vm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",qh),Gm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",qh),Wm=new RegExp("^"+zm+Hm+Vm+Gm+"$"),qm=["material","materials","bones","map"],yo=["__proto__","constructor","prototype"],dh=class{constructor(t,e,n){let i=n||xe.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},xe=class s{constructor(t,e,n){this.path=e,this.parsedPath=n||s.parseTrackName(e),this.node=s.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new s.Composite(t,e,n):new s(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Bm,"")}static parseTrackName(t){let e=Wm.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);qm.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,i=e.propertyName,r=e.propertyIndex;if(t||(t=s.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Ft("PropertyBinding: No target node found for track: "+this.path+".");return}if(yo.includes(n)||yo.includes(e.objectIndex)||yo.includes(i)||yo.includes(r)){zt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){zt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){zt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){zt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){zt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){zt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){zt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){zt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[i];if(a===void 0){let c=e.nodeName;zt("PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){zt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){zt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){zt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};xe.Composite=dh;xe.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};xe.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};xe.prototype.GetterByBindingType=[xe.prototype._getValue_direct,xe.prototype._getValue_array,xe.prototype._getValue_arrayElement,xe.prototype._getValue_toArray];xe.prototype.SetterByBindingTypeAndVersioning=[[xe.prototype._setValue_direct,xe.prototype._setValue_direct_setNeedsUpdate,xe.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[xe.prototype._setValue_array,xe.prototype._setValue_array_setNeedsUpdate,xe.prototype._setValue_array_setMatrixWorldNeedsUpdate],[xe.prototype._setValue_arrayElement,xe.prototype._setValue_arrayElement_setNeedsUpdate,xe.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[xe.prototype._setValue_fromArray,xe.prototype._setValue_fromArray_setNeedsUpdate,xe.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Ey=new Float32Array(1);var ph=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,i){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,i){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=i,this}};function Xh(s,t,e,n){let i=Xm(n);switch(e){case Nh:return s*t;case ll:return s*t/i.components*i.byteLength;case cl:return s*t/i.components*i.byteLength;case Ci:return s*t*2/i.components*i.byteLength;case hl:return s*t*2/i.components*i.byteLength;case Uh:return s*t*3/i.components*i.byteLength;case ti:return s*t*4/i.components*i.byteLength;case ul:return s*t*4/i.components*i.byteLength;case _a:case ba:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Ma:case Sa:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case dl:case ml:return Math.max(s,16)*Math.max(t,8)/4;case fl:case pl:return Math.max(s,8)*Math.max(t,8)/2;case gl:case xl:case yl:case _l:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case vl:case wa:case bl:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Ml:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Sl:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case wl:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case El:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case Tl:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case Al:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case Rl:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case Cl:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case Pl:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case Il:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case Ll:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case Dl:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case Nl:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case Ul:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case Fl:case Ol:case Bl:return Math.ceil(s/4)*Math.ceil(t/4)*16;case kl:case zl:return Math.ceil(s/4)*Math.ceil(t/4)*8;case Ea:case Hl:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Xm(s){switch(s){case Pn:case Ph:return{byteLength:1,components:1};case Tr:case Ih:case In:return{byteLength:2,components:1};case al:case ol:return{byteLength:2,components:4};case Vn:case rl:case xn:return{byteLength:4,components:1};case Lh:case Dh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Ft("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function zd(){let s=null,t=!1,e=null,n=null;function i(r,a){n=s.requestAnimationFrame(i),e(r,a)}return{start:function(){t!==!0&&e!==null&&s!==null&&(n=s.requestAnimationFrame(i),t=!0)},stop:function(){s!==null&&s.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function t0(s){let t=new WeakMap;function e(l,c){let h=l.array,u=l.usage,f=h.byteLength,d=s.createBuffer();s.bindBuffer(c,d),s.bufferData(c,h,u),l.onUploadCallback();let m;if(h instanceof Float32Array)m=s.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)m=s.HALF_FLOAT;else if(h instanceof Uint16Array)m=s.UNSIGNED_SHORT;else if(h instanceof Int16Array)m=s.SHORT;else if(h instanceof Uint32Array)m=s.UNSIGNED_INT;else if(h instanceof Int32Array)m=s.INT;else if(h instanceof Int8Array)m=s.BYTE;else if(h instanceof Uint8Array)m=s.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)m=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:d,type:m,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:f}}function n(l,c,h){let u=c.array,f=c.updateRanges;if(s.bindBuffer(h,l),f.length===0)s.bufferSubData(h,0,u);else{f.sort(i);let d=0;for(let m=1;m<f.length;m++){let y=f[d],g=f[m];g.start<=y.start+y.count+1?y.count=Math.max(y.count,g.start+g.count-y.start):(++d,f[d]=g)}f.length=d+1;for(let m=0,y=f.length;m<y;m++){let g=f[m];s.bufferSubData(h,g.start*u.BYTES_PER_ELEMENT,u,g.start,g.count)}c.clearUpdateRanges()}c.onUploadCallback()}function i(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(s.deleteBuffer(c.buffer),t.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let u=t.get(l);(!u||u.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}var e0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,n0=`#ifdef USE_ALPHAHASH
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
#endif`,i0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,s0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,r0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,a0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,o0=`#ifdef USE_AOMAP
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
#endif`,l0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,c0=`#ifdef USE_BATCHING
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
#endif`,h0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,u0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,f0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,d0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,p0=`#ifdef USE_IRIDESCENCE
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
#endif`,m0=`#ifdef USE_BUMPMAP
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
#endif`,g0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,x0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,v0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,y0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,_0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,b0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,M0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,S0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,w0=`#define PI 3.141592653589793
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
} // validated`,E0=`vec3 transformedNormal = objectNormal;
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
#endif`,T0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,A0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,R0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,C0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,P0="gl_FragColor = linearToOutputTexel( gl_FragColor );",I0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,L0=`#ifdef USE_ENVMAP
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
#endif`,D0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,N0=`#ifdef USE_ENVMAP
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
#endif`,U0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,F0=`#ifdef USE_ENVMAP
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
#endif`,O0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,B0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,k0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,z0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,H0=`#ifdef USE_GRADIENTMAP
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
}`,V0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,G0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,W0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,q0=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,X0=`#ifdef USE_ANISOTROPY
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
#endif`,$0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Y0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Z0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,K0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,J0=`PhysicalMaterial material;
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
#endif`,j0=`uniform sampler2D dfgLUT;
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
}`,Q0=`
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
#endif`,tg=`#if defined( RE_IndirectDiffuse )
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
#endif`,eg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,ng=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,ig=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,sg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,rg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ag=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,og=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,lg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,cg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,hg=`#if defined( USE_POINTS_UV )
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
#endif`,ug=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,fg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,dg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,pg=`#if defined( USE_MORPHCOLORS )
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
#endif`,mg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,gg=`#ifdef USE_MORPHTARGETS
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
#endif`,xg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,vg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,yg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,_g=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,bg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Mg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Sg=`#ifdef USE_NORMALMAP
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
#endif`,wg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Eg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Tg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Ag=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Rg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Cg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Pg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Ig=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Lg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Dg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Ng=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Ug=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Fg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Og=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Bg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,kg=`float getShadowMask() {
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
}`,zg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Hg=`#ifdef USE_SKINNING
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
#endif`,Vg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Gg=`#ifdef USE_SKINNING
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
#endif`,Wg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,qg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Xg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,$g=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Yg=`#ifdef USE_TRANSMISSION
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
#endif`,Zg=`#ifdef USE_TRANSMISSION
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
#endif`,Kg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Jg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,jg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Qg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,t1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,e1=`uniform sampler2D t2D;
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
}`,n1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,i1=`uniform float backgroundBlurriness;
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
}`,s1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,r1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,a1=`#include <common>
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
}`,o1=`#if DEPTH_PACKING == 3200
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
}`,l1=`#define DISTANCE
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
}`,c1=`#define DISTANCE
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
}`,h1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,u1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,f1=`uniform float scale;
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
}`,d1=`uniform vec3 diffuse;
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
}`,p1=`#include <common>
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
}`,m1=`uniform vec3 diffuse;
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
}`,g1=`#define LAMBERT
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
}`,x1=`#define LAMBERT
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
}`,v1=`#define MATCAP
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
}`,y1=`#define MATCAP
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
}`,_1=`#define NORMAL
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
}`,b1=`#define NORMAL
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
}`,M1=`#define PHONG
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
}`,S1=`#define PHONG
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
}`,w1=`#define STANDARD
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
}`,E1=`#define STANDARD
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
}`,T1=`#define TOON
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
}`,A1=`#define TOON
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
}`,R1=`uniform float size;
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
}`,C1=`uniform vec3 diffuse;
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
}`,P1=`#include <common>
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
}`,I1=`uniform vec3 color;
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
}`,L1=`uniform float rotation;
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
}`,D1=`uniform vec3 diffuse;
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
}`,Zt={alphahash_fragment:e0,alphahash_pars_fragment:n0,alphamap_fragment:i0,alphamap_pars_fragment:s0,alphatest_fragment:r0,alphatest_pars_fragment:a0,aomap_fragment:o0,aomap_pars_fragment:l0,batching_pars_vertex:c0,batching_vertex:h0,begin_vertex:u0,beginnormal_vertex:f0,bsdfs:d0,iridescence_fragment:p0,bumpmap_pars_fragment:m0,clipping_planes_fragment:g0,clipping_planes_pars_fragment:x0,clipping_planes_pars_vertex:v0,clipping_planes_vertex:y0,color_fragment:_0,color_pars_fragment:b0,color_pars_vertex:M0,color_vertex:S0,common:w0,defaultnormal_vertex:E0,displacementmap_pars_vertex:T0,displacementmap_vertex:A0,emissivemap_fragment:R0,emissivemap_pars_fragment:C0,colorspace_fragment:P0,colorspace_pars_fragment:I0,envmap_fragment:L0,envmap_common_pars_fragment:D0,envmap_pars_fragment:N0,envmap_pars_vertex:U0,envmap_physical_pars_fragment:X0,envmap_vertex:F0,fog_vertex:O0,fog_pars_vertex:B0,fog_fragment:k0,fog_pars_fragment:z0,gradientmap_pars_fragment:H0,lightmap_pars_fragment:V0,lights_lambert_fragment:G0,lights_lambert_pars_fragment:W0,lights_pars_begin:q0,lights_toon_fragment:$0,lights_toon_pars_fragment:Y0,lights_phong_fragment:Z0,lights_phong_pars_fragment:K0,lights_physical_fragment:J0,lights_physical_pars_fragment:j0,lights_fragment_begin:Q0,lights_fragment_maps:tg,lights_fragment_end:eg,lightprobes_pars_fragment:ng,logdepthbuf_fragment:ig,logdepthbuf_pars_fragment:sg,logdepthbuf_pars_vertex:rg,logdepthbuf_vertex:ag,map_fragment:og,map_pars_fragment:lg,map_particle_fragment:cg,map_particle_pars_fragment:hg,metalnessmap_fragment:ug,metalnessmap_pars_fragment:fg,morphinstance_vertex:dg,morphcolor_vertex:pg,morphnormal_vertex:mg,morphtarget_pars_vertex:gg,morphtarget_vertex:xg,normal_fragment_begin:vg,normal_fragment_maps:yg,normal_pars_fragment:_g,normal_pars_vertex:bg,normal_vertex:Mg,normalmap_pars_fragment:Sg,clearcoat_normal_fragment_begin:wg,clearcoat_normal_fragment_maps:Eg,clearcoat_pars_fragment:Tg,iridescence_pars_fragment:Ag,opaque_fragment:Rg,packing:Cg,premultiplied_alpha_fragment:Pg,project_vertex:Ig,dithering_fragment:Lg,dithering_pars_fragment:Dg,roughnessmap_fragment:Ng,roughnessmap_pars_fragment:Ug,shadowmap_pars_fragment:Fg,shadowmap_pars_vertex:Og,shadowmap_vertex:Bg,shadowmask_pars_fragment:kg,skinbase_vertex:zg,skinning_pars_vertex:Hg,skinning_vertex:Vg,skinnormal_vertex:Gg,specularmap_fragment:Wg,specularmap_pars_fragment:qg,tonemapping_fragment:Xg,tonemapping_pars_fragment:$g,transmission_fragment:Yg,transmission_pars_fragment:Zg,uv_pars_fragment:Kg,uv_pars_vertex:Jg,uv_vertex:jg,worldpos_vertex:Qg,background_vert:t1,background_frag:e1,backgroundCube_vert:n1,backgroundCube_frag:i1,cube_vert:s1,cube_frag:r1,depth_vert:a1,depth_frag:o1,distance_vert:l1,distance_frag:c1,equirect_vert:h1,equirect_frag:u1,linedashed_vert:f1,linedashed_frag:d1,meshbasic_vert:p1,meshbasic_frag:m1,meshlambert_vert:g1,meshlambert_frag:x1,meshmatcap_vert:v1,meshmatcap_frag:y1,meshnormal_vert:_1,meshnormal_frag:b1,meshphong_vert:M1,meshphong_frag:S1,meshphysical_vert:w1,meshphysical_frag:E1,meshtoon_vert:T1,meshtoon_frag:A1,points_vert:R1,points_frag:C1,shadow_vert:P1,shadow_frag:I1,sprite_vert:L1,sprite_frag:D1},Ra=class extends Ie{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new la(i),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new zn(5,5,5),r=new Le({name:"CubemapFromEquirect",uniforms:zs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:rn,blending:Os});r.uniforms.tEquirect.value=e;let a=new Qt(i,r),o=e.minFilter;return e.minFilter===Vi&&(e.minFilter=$e),new Sr(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,i=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,i);t.setRenderTarget(r)}},Xl=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Sr(1,10,null),this._boxMesh=new Qt(new zn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===Hi||t.mapping===cs?(this._cubemapMaterial===null&&(this._cubemapMaterial=_d(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=yd(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let i=this._boxMesh,r=this._cubeCamera;i.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,i),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=_d(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=yd(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function $l(s,t,e){return new Ra(s,{minFilter:Vi,generateMipmaps:t,type:In,colorSpace:Qi,depthBuffer:e})}function Pr(s,t,e){return new Le({name:s,uniforms:t,vertexShader:Zt.cube_vert,fragmentShader:e,side:rn,blending:Os,depthTest:!1,depthWrite:!1})}function yd(s){return Pr(s+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function _d(s){return Pr(s+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var N1=256,bd=256,U1=512,Zh=class{constructor(t){this._cubeMapGenerator=new Xl(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let i=e*9-1,r=(i<0?Math.max(i+1,0):Math.pow(2,i))/64,a=Math.min(Math.max(Gl(6/r),16),N1),o=Math.min(2*a,bd),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=$l(a,!1,!1),n.texture.minFilter=$e);let u=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=F1());let f=this._blurMaterial.uniforms;return f.envMap.value=u.texture,f.falloff.value=-.5/(h*h),f.level.value=Math.log2(u.width/o),f.sourceSize.value=o,f.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,i=t.mapping===Hi||t.mapping===cs?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(Gl(i),bd),U1);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=$l(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function F1(){return Pr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var gt={common:{diffuse:{value:new bt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Vt},alphaMap:{value:null},alphaMapTransform:{value:new Vt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Vt}},envmap:{envMap:{value:null},envMapRotation:{value:new Vt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Vt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Vt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Vt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Vt},normalScale:{value:new St(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Vt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Vt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Vt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Vt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new bt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new bt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Vt},alphaTest:{value:0},uvTransform:{value:new Vt}},sprite:{diffuse:{value:new bt(16777215)},opacity:{value:1},center:{value:new St(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Vt},alphaMap:{value:null},alphaMapTransform:{value:new Vt},alphaTest:{value:0}}},Ii={basic:{uniforms:vn([gt.common,gt.specularmap,gt.envmap,gt.aomap,gt.lightmap,gt.fog]),vertexShader:Zt.meshbasic_vert,fragmentShader:Zt.meshbasic_frag},lambert:{uniforms:vn([gt.common,gt.specularmap,gt.envmap,gt.aomap,gt.lightmap,gt.emissivemap,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.fog,gt.lights,{emissive:{value:new bt(0)},envMapIntensity:{value:1}}]),vertexShader:Zt.meshlambert_vert,fragmentShader:Zt.meshlambert_frag},phong:{uniforms:vn([gt.common,gt.specularmap,gt.envmap,gt.aomap,gt.lightmap,gt.emissivemap,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.fog,gt.lights,{emissive:{value:new bt(0)},specular:{value:new bt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Zt.meshphong_vert,fragmentShader:Zt.meshphong_frag},standard:{uniforms:vn([gt.common,gt.envmap,gt.aomap,gt.lightmap,gt.emissivemap,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.roughnessmap,gt.metalnessmap,gt.fog,gt.lights,{emissive:{value:new bt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Zt.meshphysical_vert,fragmentShader:Zt.meshphysical_frag},toon:{uniforms:vn([gt.common,gt.aomap,gt.lightmap,gt.emissivemap,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.gradientmap,gt.fog,gt.lights,{emissive:{value:new bt(0)}}]),vertexShader:Zt.meshtoon_vert,fragmentShader:Zt.meshtoon_frag},matcap:{uniforms:vn([gt.common,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.fog,{matcap:{value:null}}]),vertexShader:Zt.meshmatcap_vert,fragmentShader:Zt.meshmatcap_frag},points:{uniforms:vn([gt.points,gt.fog]),vertexShader:Zt.points_vert,fragmentShader:Zt.points_frag},dashed:{uniforms:vn([gt.common,gt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Zt.linedashed_vert,fragmentShader:Zt.linedashed_frag},depth:{uniforms:vn([gt.common,gt.displacementmap]),vertexShader:Zt.depth_vert,fragmentShader:Zt.depth_frag},normal:{uniforms:vn([gt.common,gt.bumpmap,gt.normalmap,gt.displacementmap,{opacity:{value:1}}]),vertexShader:Zt.meshnormal_vert,fragmentShader:Zt.meshnormal_frag},sprite:{uniforms:vn([gt.sprite,gt.fog]),vertexShader:Zt.sprite_vert,fragmentShader:Zt.sprite_frag},background:{uniforms:{uvTransform:{value:new Vt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Zt.background_vert,fragmentShader:Zt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Vt}},vertexShader:Zt.backgroundCube_vert,fragmentShader:Zt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Zt.cube_vert,fragmentShader:Zt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Zt.equirect_vert,fragmentShader:Zt.equirect_frag},distance:{uniforms:vn([gt.common,gt.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Zt.distance_vert,fragmentShader:Zt.distance_frag},shadow:{uniforms:vn([gt.lights,gt.fog,{color:{value:new bt(0)},opacity:{value:1}}]),vertexShader:Zt.shadow_vert,fragmentShader:Zt.shadow_frag}};Ii.physical={uniforms:vn([Ii.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Vt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Vt},clearcoatNormalScale:{value:new St(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Vt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Vt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Vt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Vt},sheen:{value:0},sheenColor:{value:new bt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Vt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Vt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Vt},transmissionSamplerSize:{value:new St},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Vt},attenuationDistance:{value:0},attenuationColor:{value:new bt(0)},specularColor:{value:new bt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Vt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Vt},anisotropyVector:{value:new St},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Vt}}]),vertexShader:Zt.meshphysical_vert,fragmentShader:Zt.meshphysical_frag};var Wl={r:0,b:0,g:0},O1=new Ut,Hd=new Vt;Hd.set(-1,0,0,0,1,0,0,0,1);function B1(s,t,e,n,i,r){let a=new bt(0),o=i===!0?0:1,l,c,h=null,u=0,f=null,d=new WeakMap,m=null;function y(_){let v=_.isScene===!0?_.background:null;if(v&&v.isTexture){let p=v.mapping;(p===Hi||p===cs||p===va||p===ya)&&_.backgroundBlurriness>0&&v.isPMREMTexture===!1?v=g(_):v=t.get(v)}return v}function g(_){let v=_.background,p=d.get(_);p===void 0&&(p={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){p.texture.removeEventListener("dispose",p.onTextureDispose),p.texture=null,p.renderTarget.dispose(),p.renderTarget=null}},d.set(_,p));let M=_.backgroundBlurriness;if(p.texture!==v||p.version!==v.pmremVersion||p.blurriness!==M){let A=v.image;if(!(A&&(v.isCubeTexture===!0?A.length===6&&A.includes(void 0)===!1:A.height>0)))return null;m===null&&(m=new Zh(s)),p.renderTarget=m.fromTexture(v,M,p.renderTarget),p.texture!==v&&(p.texture!==null&&p.texture.removeEventListener("dispose",p.onTextureDispose),v.addEventListener("dispose",p.onTextureDispose),p.texture=v),p.version=v.pmremVersion,p.blurriness=M}return p.renderTarget.texture}function x(_){let v=!1,p=y(_);p===null?w(a,o):p&&p.isColor&&(w(p,1),v=!0);let M=s.xr.getEnvironmentBlendMode();M==="additive"?e.buffers.color.setClear(0,0,0,1,r):M==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(s.autoClear||v)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function S(_,v){let p=y(v);p&&p.isCubeTexture?(c===void 0&&(c=new Qt(new zn(1,1,1),new Le({name:"BackgroundCubeMaterial",uniforms:zs(Ii.backgroundCube.uniforms),vertexShader:Ii.backgroundCube.vertexShader,fragmentShader:Ii.backgroundCube.fragmentShader,side:rn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(M,A,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=p,c.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(O1.makeRotationFromEuler(v.backgroundRotation)).transpose(),p.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Hd),c.material.toneMapped=ne.getTransfer(p.colorSpace)!==ce,(h!==p||u!==p.version||f!==s.toneMapping)&&(c.material.needsUpdate=!0,h=p,u=p.version,f=s.toneMapping),c.layers.enableAll(),_.unshift(c,c.geometry,c.material,0,0,null)):p&&p.isTexture&&(l===void 0&&(l=new Qt(new Ae(2,2),new Le({name:"BackgroundMaterial",uniforms:zs(Ii.background.uniforms),vertexShader:Ii.background.vertexShader,fragmentShader:Ii.background.fragmentShader,side:Ai,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=p,l.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,l.material.toneMapped=ne.getTransfer(p.colorSpace)!==ce,p.matrixAutoUpdate===!0&&p.updateMatrix(),l.material.uniforms.uvTransform.value.copy(p.matrix),(h!==p||u!==p.version||f!==s.toneMapping)&&(l.material.needsUpdate=!0,h=p,u=p.version,f=s.toneMapping),l.layers.enableAll(),_.unshift(l,l.geometry,l.material,0,0,null))}function w(_,v){_.getRGB(Wl,Gh(s)),e.buffers.color.setClear(Wl.r,Wl.g,Wl.b,v,r)}function b(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),d=new WeakMap,m!==null&&(m.dispose(),m=null)}return{getClearColor:function(){return a},setClearColor:function(_,v=1){a.set(_),o=v,w(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(_){o=_,w(a,o)},render:x,addToRenderList:S,dispose:b}}function k1(s,t){let e=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=f(null),r=i,a=!1;function o(C,I,L,U,B){let q=!1,V=u(C,U,L,I);r!==V&&(r=V,c(r.object)),q=d(C,U,L,B),q&&m(C,U,L,B),B!==null&&t.update(B,s.ELEMENT_ARRAY_BUFFER),(q||a)&&(a=!1,b(C,I,L,U),B!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(B).buffer))}function l(){return s.createVertexArray()}function c(C){return s.bindVertexArray(C)}function h(C){return s.deleteVertexArray(C)}function u(C,I,L,U){let B=U.wireframe===!0,q=n[I.id];q===void 0&&(q={},n[I.id]=q);let V=C.isInstancedMesh===!0?C.id:0,Y=q[V];Y===void 0&&(Y={},q[V]=Y);let G=Y[L.id];G===void 0&&(G={},Y[L.id]=G);let j=G[B];return j===void 0&&(j=f(l()),G[B]=j),j}function f(C){let I=[],L=[],U=[];for(let B=0;B<e;B++)I[B]=0,L[B]=0,U[B]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:L,attributeDivisors:U,object:C,attributes:{},index:null}}function d(C,I,L,U){let B=r.attributes,q=I.attributes,V=0,Y=L.getAttributes();for(let G in Y)if(Y[G].location>=0){let rt=B[G],yt=q[G];if(yt===void 0&&(G==="instanceMatrix"&&C.instanceMatrix&&(yt=C.instanceMatrix),G==="instanceColor"&&C.instanceColor&&(yt=C.instanceColor)),rt===void 0||rt.attribute!==yt||yt&&rt.data!==yt.data)return!0;V++}return r.attributesNum!==V||r.index!==U}function m(C,I,L,U){let B={},q=I.attributes,V=0,Y=L.getAttributes();for(let G in Y)if(Y[G].location>=0){let rt=q[G];rt===void 0&&(G==="instanceMatrix"&&C.instanceMatrix&&(rt=C.instanceMatrix),G==="instanceColor"&&C.instanceColor&&(rt=C.instanceColor));let yt={};yt.attribute=rt,rt&&rt.data&&(yt.data=rt.data),B[G]=yt,V++}r.attributes=B,r.attributesNum=V,r.index=U}function y(){let C=r.newAttributes;for(let I=0,L=C.length;I<L;I++)C[I]=0}function g(C){x(C,0)}function x(C,I){let L=r.newAttributes,U=r.enabledAttributes,B=r.attributeDivisors;L[C]=1,U[C]===0&&(s.enableVertexAttribArray(C),U[C]=1),B[C]!==I&&(s.vertexAttribDivisor(C,I),B[C]=I)}function S(){let C=r.newAttributes,I=r.enabledAttributes;for(let L=0,U=I.length;L<U;L++)I[L]!==C[L]&&(s.disableVertexAttribArray(L),I[L]=0)}function w(C,I,L,U,B,q,V){V===!0?s.vertexAttribIPointer(C,I,L,B,q):s.vertexAttribPointer(C,I,L,U,B,q)}function b(C,I,L,U){y();let B=U.attributes,q=L.getAttributes(),V=I.defaultAttributeValues;for(let Y in q){let G=q[Y];if(G.location>=0){let j=B[Y];if(j===void 0&&(Y==="instanceMatrix"&&C.instanceMatrix&&(j=C.instanceMatrix),Y==="instanceColor"&&C.instanceColor&&(j=C.instanceColor)),j!==void 0){let rt=j.normalized,yt=j.itemSize,qt=t.get(j);if(qt===void 0)continue;let J=qt.buffer,dt=qt.type,wt=qt.bytesPerElement,Dt=dt===s.INT||dt===s.UNSIGNED_INT||j.gpuType===rl;if(j.isInterleavedBufferAttribute){let xt=j.data,Wt=xt.isInterleavedBuffer===!0?xt.stride:xt.itemSize,ze=j.offset;if(xt.isInstancedInterleavedBuffer||xt.isInstancedBufferAttribute){for(let Ot=0;Ot<G.locationSize;Ot++)x(G.location+Ot,xt.meshPerAttribute);C.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=xt.meshPerAttribute*xt.count)}else for(let Ot=0;Ot<G.locationSize;Ot++)g(G.location+Ot);s.bindBuffer(s.ARRAY_BUFFER,J);for(let Ot=0;Ot<G.locationSize;Ot++)w(G.location+Ot,yt/G.locationSize,dt,rt,Wt*wt,(ze+yt/G.locationSize*Ot)*wt,Dt)}else{if(j.isInstancedBufferAttribute){for(let xt=0;xt<G.locationSize;xt++)x(G.location+xt,j.meshPerAttribute);C.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let xt=0;xt<G.locationSize;xt++)g(G.location+xt);s.bindBuffer(s.ARRAY_BUFFER,J);for(let xt=0;xt<G.locationSize;xt++)w(G.location+xt,yt/G.locationSize,dt,rt,yt*wt,yt/G.locationSize*xt*wt,Dt)}}else if(V!==void 0){let rt=V[Y];if(rt!==void 0)switch(rt.length){case 2:s.vertexAttrib2fv(G.location,rt);break;case 3:s.vertexAttrib3fv(G.location,rt);break;case 4:s.vertexAttrib4fv(G.location,rt);break;default:s.vertexAttrib1fv(G.location,rt)}}}}S()}function _(){A();for(let C in n){let I=n[C];for(let L in I){let U=I[L];for(let B in U){let q=U[B];for(let V in q)h(q[V].object),delete q[V];delete U[B]}}delete n[C]}}function v(C){if(n[C.id]===void 0)return;let I=n[C.id];for(let L in I){let U=I[L];for(let B in U){let q=U[B];for(let V in q)h(q[V].object),delete q[V];delete U[B]}}delete n[C.id]}function p(C){for(let I in n){let L=n[I];for(let U in L){let B=L[U];if(B[C.id]===void 0)continue;let q=B[C.id];for(let V in q)h(q[V].object),delete q[V];delete B[C.id]}}}function M(C){for(let I in n){let L=n[I],U=C.isInstancedMesh===!0?C.id:0,B=L[U];if(B!==void 0){for(let q in B){let V=B[q];for(let Y in V)h(V[Y].object),delete V[Y];delete B[q]}delete L[U],Object.keys(L).length===0&&delete n[I]}}}function A(){R(),a=!0,r!==i&&(r=i,c(r.object))}function R(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:o,reset:A,resetDefaultState:R,dispose:_,releaseStatesOfGeometry:v,releaseStatesOfObject:M,releaseStatesOfProgram:p,initAttributes:y,enableAttribute:g,disableUnusedAttributes:S}}function z1(s,t,e){let n;function i(l){n=l}function r(l,c){s.drawArrays(n,l,c),e.update(c,n,1)}function a(l,c,h){h!==0&&(s.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let f=0;for(let d=0;d<h;d++)f+=c[d];e.update(f,n,1)}this.setMode=i,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function H1(s,t,e,n){let i;function r(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){let p=t.get("EXT_texture_filter_anisotropic");i=s.getParameter(p.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function a(p){return!(p!==ti&&n.convert(p)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(p){let M=p===In&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(p!==Pn&&p!==xn&&!M&&n.convert(p)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE))}function l(p){if(p==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";p="mediump"}return p==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(Ft("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&Ft("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&Ft("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),m=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=s.getParameter(s.MAX_TEXTURE_SIZE),g=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),x=s.getParameter(s.MAX_VERTEX_ATTRIBS),S=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),w=s.getParameter(s.MAX_VARYING_VECTORS),b=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),_=s.getParameter(s.MAX_SAMPLES),v=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:u,maxTextures:d,maxVertexTextures:m,maxTextureSize:y,maxCubemapSize:g,maxAttributes:x,maxVertexUniforms:S,maxVaryings:w,maxFragmentUniforms:b,maxSamples:_,samples:v}}function V1(s){let t=this,e=null,n=0,i=!1,r=!1,a=new On,o=new Vt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||n!==0||i;return i=f,n=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,d){let m=u.clippingPlanes,y=u.clipIntersection,g=u.clipShadows,x=s.get(u);if(!i||m===null||m.length===0||r&&!g)r?h(null):c();else{let S=r?0:n,w=S*4,b=x.clippingState||null;l.value=b,b=h(m,f,w,d);for(let _=0;_!==w;++_)b[_]=e[_];x.clippingState=b,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=S}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,f,d,m){let y=u!==null?u.length:0,g=null;if(y!==0){if(g=l.value,m!==!0||g===null){let x=d+y*4,S=f.matrixWorldInverse;o.getNormalMatrix(S),(g===null||g.length<x)&&(g=new Float32Array(x));for(let w=0,b=d;w!==y;++w,b+=4)a.copy(u[w]).applyMatrix4(S,o),a.normal.toArray(g,b),g[b+3]=a.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=y,t.numIntersection=0,g}}var Md=256,G1=3,W1=20,Vd=256,Gd=16,q1=3,X1=new D,$1=new bt,Cr=class s{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Xl(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,i=100,r={}){let{size:a=256,position:o=X1}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,f=l.autoClearColor,d=l.autoClearDepth,m=l.autoClearStencil,y=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,y===null&&(t.background=l.getClearColor($1));let g=new Sr(n,i,h);return g.position.copy(o),g.update(l,t),l.autoClear=u,l.autoClearColor=f,l.autoClearDepth=d,l.autoClearStencil=m,t.background=y,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Md,Gl(t))}_fromTexture(t,e){t.mapping===Hi||t.mapping===cs?this._setSize(t.image.length===0?Md:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=$l(t,!1,!1),n=Math.log2(t)-G1;for(let i=0;i<=n;i++)e.texture.mipmaps.push({width:t>>i,height:t>>i});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=$l(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Y1(),this._integrationMaterial=Z1());let e=this._cubeSize,n=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Gd);for(let a=0;a<=n;a++){let o=s.lodToRoughness(a,n);if(a>n-q1)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(Vd*Math.pow(o,4)))+.5:0;i.roughness.value=o,i.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=K1());let n=this._blurMaterial,i=n.uniforms,r=this._sourceTarget;i.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,i.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),i.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function Y1(){return Pr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Vd}u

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
	`)}function Z1(){return Pr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Gd}},`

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
	`)}function K1(){return Pr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${W1}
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
	`)}function J1(s){let t=new WeakMap,e=new WeakMap,n=null;function i(f,d=!1){return f==null?null:d?a(f):r(f)}function r(f){if(f&&f.isTexture){let d=f.mapping;if(d===va||d===ya)if(t.has(f)){let m=t.get(f).texture;return o(m,f.mapping)}else{let m=f.image;if(m&&m.height>0){let y=new Ra(m.height);return y.fromEquirectangularTexture(s,f),t.set(f,y),f.addEventListener("dispose",c),o(y.texture,f.mapping)}else return null}}return f}function a(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let d=f.mapping,m=d===va||d===ya,y=d===Hi||d===cs;if(m||y){let g=e.get(f),x=g!==void 0?g.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==x)return n===null&&(n=new Cr(s)),g=m?n.fromEquirectangular(f,g):n.fromCubemap(f,g),g.texture.pmremVersion=f.pmremVersion,e.set(f,g),g.texture;if(g!==void 0)return g.texture;{let S=f.image;return m&&S&&S.height>0||y&&S&&l(S)?(n===null&&(n=new Cr(s)),g=m?n.fromEquirectangular(f):n.fromCubemap(f),g.texture.pmremVersion=f.pmremVersion,e.set(f,g),f.addEventListener("dispose",h),g.texture):null}}}return f}function o(f,d){return d===va?f.mapping=Hi:d===ya&&(f.mapping=cs),f}function l(f){let d=0,m=6;for(let y=0;y<m;y++)f[y]!==void 0&&d++;return d===m}function c(f){let d=f.target;d.removeEventListener("dispose",c);let m=t.get(d);m!==void 0&&(t.delete(d),m.dispose())}function h(f){let d=f.target;d.removeEventListener("dispose",h);let m=e.get(d);m!==void 0&&(e.delete(d),m.dispose())}function u(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:u}}function j1(s){let t={};function e(n){if(t[n]!==void 0)return t[n];let i=s.getExtension(n);return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let i=e(n);return i===null&&wi("WebGLRenderer: "+n+" extension not supported."),i}}}function Q1(s,t,e,n){let i={},r=new WeakMap,a=new FinalizationRegistry(m=>delete i[m]);function o(m){l(m.target)}function l(m){m.index!==null&&t.remove(m.index);for(let g in m.attributes)t.remove(m.attributes[g]);m.removeEventListener("dispose",o),delete i[m.id],a.unregister(m);let y=r.get(m);y&&(t.remove(y),r.delete(m)),n.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,e.memory.geometries--}function c(m,y){return i[y.id]!==void 0||(y.addEventListener("dispose",o),i[y.id]=new WeakRef(y),a.register(y,y.id,y),e.memory.geometries++),y}function h(m){let y=m.attributes;for(let g in y)t.update(y[g],s.ARRAY_BUFFER)}function u(m){let y=m.index,g=m.attributes.position,x=0;if(g===void 0)return;let S=y!==null?y.count:g.count-1,w=g.count>=65535?gr:mr,b=new w(Math.ceil(S/3)*6,1),_=b.array;if(y!==null){let p=y.array;x=y.version;for(let M=0,A=0;M<S;M+=3){let R=p[M+0],C=p[M+1],I=p[M+2];_[A++]=R,_[A++]=C,_[A++]=C,_[A++]=I,_[A++]=I,_[A++]=R}}else{x=g.version;for(let p=0,M=0;p<S;p+=3){let A=p+0,R=p+1,C=p+2;_[M++]=A,_[M++]=R,_[M++]=R,_[M++]=C,_[M++]=C,_[M++]=A}}b.version=x;let v=r.get(m);v&&t.remove(v),r.set(m,b)}function f(m){let y=r.get(m);if(y){let g=m.index;g!==null&&y.version<g.version&&u(m)}else u(m);return r.get(m)}function d(){for(let m in i){let y=i[m].deref();y!==void 0&&l(y)}}return{get:c,update:h,getWireframeAttribute:f,dispose:d}}function tx(s,t,e){let n;function i(u){n=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function l(u,f){s.drawElements(n,f,r,u*a),e.update(f,n,1)}function c(u,f,d){d!==0&&(s.drawElementsInstanced(n,f,r,u*a,d),e.update(f,n,d))}function h(u,f,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,u,0,d);let y=0;for(let g=0;g<d;g++)y+=f[g];e.update(y,n,1)}this.setMode=i,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function ex(s){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case s.TRIANGLES:e.triangles+=o*(r/3);break;case s.LINES:e.lines+=o*(r/2);break;case s.LINE_STRIP:e.lines+=o*(r-1);break;case s.LINE_LOOP:e.lines+=o*r;break;case s.POINTS:e.points+=o*r;break;default:zt("WebGLInfo: Unknown draw mode:",a);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function nx(s,t,e){let n=new WeakMap,i=new Xt;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,f=n.get(o);if(f===void 0||f.count!==u){let A=function(){p.dispose(),n.delete(o),o.removeEventListener("dispose",A)};f!==void 0&&f.texture.dispose();let d=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,y=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],x=o.morphAttributes.normal||[],S=o.morphAttributes.color||[],w=0;d===!0&&(w=1),m===!0&&(w=2),y===!0&&(w=3);let b=o.attributes.position.count*w,_=1;b>t.maxTextureSize&&(_=Math.ceil(b/t.maxTextureSize),b=t.maxTextureSize);let v=new Float32Array(b*_*4*u),p=new ia(v,b,_,u);p.type=xn,p.needsUpdate=!0;let M=w*4;for(let R=0;R<u;R++){let C=g[R],I=x[R],L=S[R],U=b*_*4*R;for(let B=0;B<C.count;B++){let q=B*M;d===!0&&(i.fromBufferAttribute(C,B),v[U+q+0]=i.x,v[U+q+1]=i.y,v[U+q+2]=i.z,v[U+q+3]=0),m===!0&&(i.fromBufferAttribute(I,B),v[U+q+4]=i.x,v[U+q+5]=i.y,v[U+q+6]=i.z,v[U+q+7]=0),y===!0&&(i.fromBufferAttribute(L,B),v[U+q+8]=i.x,v[U+q+9]=i.y,v[U+q+10]=i.z,v[U+q+11]=L.itemSize===4?i.w:1)}}f={count:u,texture:p,size:new St(b,_)},n.set(o,f),o.addEventListener("dispose",A)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",a.morphTexture,e);else{let d=0;for(let y=0;y<c.length;y++)d+=c[y];let m=o.morphTargetsRelative?1:1-d;l.getUniforms().setValue(s,"morphTargetBaseInfluence",m),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(s,"morphTargetsTextureSize",f.size)}return{update:r}}function ix(s,t,e,n,i){let r=new WeakMap;function a(c){let h=i.render.frame,u=c.geometry,f=t.get(c,u);if(r.get(f)!==h&&(t.update(f),r.set(f,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,s.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==h&&(d.update(),r.set(d,h))}return f}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var sx={[bh]:"LINEAR_TONE_MAPPING",[Mh]:"REINHARD_TONE_MAPPING",[Sh]:"CINEON_TONE_MAPPING",[wh]:"ACES_FILMIC_TONE_MAPPING",[Th]:"AGX_TONE_MAPPING",[Ah]:"NEUTRAL_TONE_MAPPING",[Eh]:"CUSTOM_TONE_MAPPING"};function rx(s,t,e,n,i,r){let a=new Ie(t,e,{type:s,depthBuffer:i,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new Se;h.setAttribute("position",new ie([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new ie([0,2,0,0,2,0],2));let u=new Wo({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new Qt(h,u),d=new xa(-1,1,1,-1,0,1),m=null,y=null,g=!1,x,S=null,w=[],b=!1,_=performance.now();this.setSize=function(v,p){a.setSize(v,p),o!==null&&o.setSize(v,p),l!==null&&l.setSize(v,p);for(let M=0;M<w.length;M++){let A=w[M];A.setSize&&A.setSize(v,p)}},this.setEffects=function(v){w=v,b=w.length>0&&w[0].isRenderPass===!0;let p=a.width,M=a.height;w.length>0&&o===null&&(o=new Ie(p,M,{type:In,depthBuffer:!1,stencilBuffer:!1}),l=new Ie(p,M,{type:In,depthBuffer:!1,stencilBuffer:!1}));let A=i===!0&&w.some(R=>R.needsDepthTexture===!0);A!==(a.depthTexture!==null)&&(A===!0&&c===null&&(c=new pi(p,M),r===!0&&(c.format=Ri,c.type=ks)),a.dispose(),a.depthTexture=A?c:null,a.resolveDepthBuffer=A,a.storeMultisampledDepthBuffer=A);for(let R=0;R<w.length;R++){let C=w[R];C.setSize&&C.setSize(p,M),A&&C.needsDepthTexture===!0&&C.setDepthTexture&&C.setDepthTexture(c)}},this.begin=function(v,p){if(g||v.toneMapping===Qn&&w.length===0)return!1;if(S=p,p!==null){let M=p.width,A=p.height;(a.width!==M||a.height!==A)&&this.setSize(M,A)}return b===!1&&v.setRenderTarget(a),x=v.toneMapping,v.toneMapping=Qn,!0},this.hasRenderPass=function(){return b},this.end=function(v){v.toneMapping=x,g=!0;let p=performance.now(),M=(p-_)/1e3;_=p;let A=a,R=o;for(let C=0;C<w.length;C++){let I=w[C];I.enabled!==!1&&(I.render(v,R,A,M),I.needsSwap!==!1&&(A=R,R=R===o?l:o))}if(m!==v.outputColorSpace||y!==v.toneMapping){m=v.outputColorSpace,y=v.toneMapping,u.defines={},ne.getTransfer(m)===ce&&(u.defines.SRGB_TRANSFER="");let C=sx[y];C&&(u.defines[C]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=A.texture,v.setRenderTarget(S),v.render(f,d),S=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),u.dispose()}}var Wd=new mn,qd=new pi(1,1),Xd=new ca(1),$d=new ia,Yd=new Uo,Zd=new la,Sd=[],wd=[],Ed=new Float32Array(16),Td=new Float32Array(9),Ad=new Float32Array(4);function Ir(s,t,e){let n=s[0];if(n<=0||n>0)return s;let i=t*e,r=Sd[i];if(r===void 0&&(r=new Float32Array(i),Sd[i]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,s[a].toArray(r,o)}return r}function Ye(s,t){if(s.length!==t.length)return!1;for(let e=0,n=s.length;e<n;e++)if(s[e]!==t[e])return!1;return!0}function Ze(s,t){for(let e=0,n=t.length;e<n;e++)s[e]=t[e]}function Zl(s,t){let e=wd[t];e===void 0&&(e=new Int32Array(t),wd[t]=e);for(let n=0;n!==t;++n)e[n]=s.allocateTextureUnit();return e}function ax(s,t){let e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function ox(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ye(e,t))return;s.uniform2fv(this.addr,t),Ze(e,t)}}function lx(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ye(e,t))return;s.uniform3fv(this.addr,t),Ze(e,t)}}function cx(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ye(e,t))return;s.uniform4fv(this.addr,t),Ze(e,t)}}function hx(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ye(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),Ze(e,t)}else{if(Ye(e,n))return;Ad.set(n),s.uniformMatrix2fv(this.addr,!1,Ad),Ze(e,n)}}function ux(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ye(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),Ze(e,t)}else{if(Ye(e,n))return;Td.set(n),s.uniformMatrix3fv(this.addr,!1,Td),Ze(e,n)}}function fx(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ye(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),Ze(e,t)}else{if(Ye(e,n))return;Ed.set(n),s.uniformMatrix4fv(this.addr,!1,Ed),Ze(e,n)}}function dx(s,t){let e=this.cache;t=Number(t),e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function px(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ye(e,t))return;s.uniform2iv(this.addr,t),Ze(e,t)}}function mx(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ye(e,t))return;s.uniform3iv(this.addr,t),Ze(e,t)}}function gx(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ye(e,t))return;s.uniform4iv(this.addr,t),Ze(e,t)}}function xx(s,t){let e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function vx(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ye(e,t))return;s.uniform2uiv(this.addr,t),Ze(e,t)}}function yx(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ye(e,t))return;s.uniform3uiv(this.addr,t),Ze(e,t)}}function _x(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ye(e,t))return;s.uniform4uiv(this.addr,t),Ze(e,t)}}function Kl(s){return s.version===0&&(s.compareFunction=Bh,s.needsUpdate=!0),s}function bx(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?r=Kl(qd):r=Wd,e.setTexture2D(t||r,i)}function Mx(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||Yd,i)}function Sx(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_CUBE_SHADOW?r=Kl(Xd):r=Zd,e.setTextureCube(t||r,i)}function wx(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||$d,i)}function Ex(s){switch(s){case 5126:return ax;case 35664:return ox;case 35665:return lx;case 35666:return cx;case 35674:return hx;case 35675:return ux;case 35676:return fx;case 5124:case 35670:return dx;case 35667:case 35671:return px;case 35668:case 35672:return mx;case 35669:case 35673:return gx;case 5125:return xx;case 36294:return vx;case 36295:return yx;case 36296:return _x;case 35678:case 36198:case 36298:case 36306:case 35682:return bx;case 35679:case 36299:case 36307:return Mx;case 35680:case 36300:case 36308:case 36293:return Sx;case 36289:case 36303:case 36311:case 36292:return wx}}function Tx(s,t){s.uniform1fv(this.addr,t)}function Ax(s,t){let e=Ir(t,this.size,2);s.uniform2fv(this.addr,e)}function Rx(s,t){let e=Ir(t,this.size,3);s.uniform3fv(this.addr,e)}function Cx(s,t){let e=Ir(t,this.size,4);s.uniform4fv(this.addr,e)}function Px(s,t){let e=Ir(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function Ix(s,t){let e=Ir(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function Lx(s,t){let e=Ir(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function Dx(s,t){s.uniform1iv(this.addr,t)}function Nx(s,t){s.uniform2iv(this.addr,t)}function Ux(s,t){s.uniform3iv(this.addr,t)}function Fx(s,t){s.uniform4iv(this.addr,t)}function Ox(s,t){s.uniform1uiv(this.addr,t)}function Bx(s,t){s.uniform2uiv(this.addr,t)}function kx(s,t){s.uniform3uiv(this.addr,t)}function zx(s,t){s.uniform4uiv(this.addr,t)}function Hx(s,t,e){let n=this.cache,i=t.length,r=Zl(e,i);Ye(n,r)||(s.uniform1iv(this.addr,r),Ze(n,r));let a;this.type===s.SAMPLER_2D_SHADOW?a=Kl(qd):a=Wd;for(let o=0;o!==i;++o)e.setTexture2D(t[o]||a,r[o])}function Vx(s,t,e){let n=this.cache,i=t.length,r=Zl(e,i);Ye(n,r)||(s.uniform1iv(this.addr,r),Ze(n,r));for(let a=0;a!==i;++a)e.setTexture3D(t[a]||Yd,r[a])}function Gx(s,t,e){let n=this.cache,i=t.length,r=Zl(e,i);Ye(n,r)||(s.uniform1iv(this.addr,r),Ze(n,r));let a;this.type===s.SAMPLER_CUBE_SHADOW?a=Kl(Xd):a=Zd;for(let o=0;o!==i;++o)e.setTextureCube(t[o]||a,r[o])}function Wx(s,t,e){let n=this.cache,i=t.length,r=Zl(e,i);Ye(n,r)||(s.uniform1iv(this.addr,r),Ze(n,r));for(let a=0;a!==i;++a)e.setTexture2DArray(t[a]||$d,r[a])}function qx(s){switch(s){case 5126:return Tx;case 35664:return Ax;case 35665:return Rx;case 35666:return Cx;case 35674:return Px;case 35675:return Ix;case 35676:return Lx;case 5124:case 35670:return Dx;case 35667:case 35671:return Nx;case 35668:case 35672:return Ux;case 35669:case 35673:return Fx;case 5125:return Ox;case 36294:return Bx;case 36295:return kx;case 36296:return zx;case 35678:case 36198:case 36298:case 36306:case 35682:return Hx;case 35679:case 36299:case 36307:return Vx;case 35680:case 36300:case 36308:case 36293:return Gx;case 36289:case 36303:case 36311:case 36292:return Wx}}var Kh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Ex(e.type)}},Jh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=qx(e.type)}},jh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let i=this.seq;for(let r=0,a=i.length;r!==a;++r){let o=i[r];o.setValue(t,e[o.id],n)}}},$h=/(\w+)(\])?(\[|\.)?/g;function Rd(s,t){s.seq.push(t),s.map[t.id]=t}function Xx(s,t,e){let n=s.name,i=n.length;for($h.lastIndex=0;;){let r=$h.exec(n),a=$h.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===i){Rd(e,c===void 0?new Kh(o,s,t):new Jh(o,s,t));break}else{let u=e.map[o];u===void 0&&(u=new jh(o),Rd(e,u)),e=u}}}var Rr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);Xx(o,l,this)}let i=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?i.push(a):r.push(a);i.length>0&&(this.seq=i.concat(r))}setValue(t,e,n,i){let r=this.map[e];r!==void 0&&r.setValue(t,n,i)}setOptional(t,e,n){let i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,i)}}static seqWithValue(t,e){let n=[];for(let i=0,r=t.length;i!==r;++i){let a=t[i];a.id in e&&n.push(a)}return n}};function Cd(s,t,e){let n=s.createShader(t);return s.shaderSource(n,e),s.compileShader(n),n}var $x=37297,Yx=0;function Zx(s,t){let e=s.split(`
`),n=[],i=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=i;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var Pd=new Vt;function Kx(s){ne._getMatrix(Pd,ne.workingColorSpace,s);let t=`mat3( ${Pd.elements.map(e=>e.toFixed(4))} )`;switch(ne.getTransfer(s)){case na:return[t,"LinearTransferOETF"];case ce:return[t,"sRGBTransferOETF"];default:return Ft("WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function Id(s,t,e){let n=s.getShaderParameter(t,s.COMPILE_STATUS),r=(s.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+Zx(s.getShaderSource(t),o)}else return r}function Jx(s,t){let e=Kx(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var jx={[bh]:"Linear",[Mh]:"Reinhard",[Sh]:"Cineon",[wh]:"ACESFilmic",[Th]:"AgX",[Ah]:"Neutral",[Eh]:"Custom"};function Qx(s,t){let e=jx[t];return e===void 0?(Ft("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var ql=new D;function tv(){ne.getLuminanceCoefficients(ql);let s=ql.x.toFixed(4),t=ql.y.toFixed(4),e=ql.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function ev(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Aa).join(`
`)}function nv(s){let t=[];for(let e in s){let n=s[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function iv(s,t){let e={},n=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(t,i),a=r.name,o=1;r.type===s.FLOAT_MAT2&&(o=2),r.type===s.FLOAT_MAT3&&(o=3),r.type===s.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:s.getAttribLocation(t,a),locationSize:o}}return e}function Aa(s){return s!==""}function Ld(s,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Dd(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var sv=/^[ \t]*#include +<([\w\d./]+)>/gm;function Qh(s){return s.replace(sv,rv)}function rv(s,t){let e=Zt[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Qh(e)}var av=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Nd(s){return s.replace(av,ov)}function ov(s,t,e,n){let i="";for(let r=parseInt(t);r<parseInt(e);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function Ud(s){let t=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;return s.precision==="highp"?t+=`
#define HIGH_PRECISION`:s.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var lv={[Fs]:"SHADOWMAP_TYPE_PCF",[wr]:"SHADOWMAP_TYPE_VSM"};function cv(s){return lv[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var hv={[cs]:"ENVMAP_MODE_REFRACTION"};function uv(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":hv[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}var fv={[_h]:"ENVMAP_BLENDING_MULTIPLY",[jf]:"ENVMAP_BLENDING_MIX",[Qf]:"ENVMAP_BLENDING_ADD"};function dv(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":fv[s.combine]||"ENVMAP_BLENDING_NONE"}function pv(s,t,e,n){let i=s.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=cv(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=uv(e),u=dv(e),f=ev(e),d=nv(r),m=i.createProgram(),y,g,x=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(y=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(Aa).join(`
`),y.length>0&&(y+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(Aa).join(`
`),g.length>0&&(g+=`
`)):(y=[Ud(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Aa).join(`
`),g=[Ud(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Qn?"#define TONE_MAPPING":"",e.toneMapping!==Qn?Zt.tonemapping_pars_fragment:"",e.toneMapping!==Qn?Qx("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Zt.colorspace_pars_fragment,Jx("linearToOutputTexel",e.outputColorSpace),tv(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Aa).join(`
`)),a=Qh(a),a=Ld(a,e),a=Dd(a,e),o=Qh(o),o=Ld(o,e),o=Dd(o,e),a=Nd(a),o=Nd(o),e.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,y=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,g=["#define varying in",e.glslVersion===kh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===kh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let S=x+y+a,w=x+g+o,b=Cd(i,i.VERTEX_SHADER,S),_=Cd(i,i.FRAGMENT_SHADER,w);i.attachShader(m,b),i.attachShader(m,_),e.index0AttributeName!==void 0?i.bindAttribLocation(m,0,e.index0AttributeName):e.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,"position"),i.linkProgram(m);function v(R){if(s.debug.checkShaderErrors){let C=i.getProgramInfoLog(m)||"",I=i.getShaderInfoLog(b)||"",L=i.getShaderInfoLog(_)||"",U=C.trim(),B=I.trim(),q=L.trim(),V=!0,Y=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1)if(V=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,m,b,_);else{let G=Id(i,b,"vertex"),j=Id(i,_,"fragment");zt("WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+U+`
`+G+`
`+j)}else U!==""?Ft("WebGLProgram: Program Info Log:",U):(B===""||q==="")&&(Y=!1);Y&&(R.diagnostics={runnable:V,programLog:U,vertexShader:{log:B,prefix:y},fragmentShader:{log:q,prefix:g}})}i.deleteShader(b),i.deleteShader(_),p=new Rr(i,m),M=iv(i,m)}let p;this.getUniforms=function(){return p===void 0&&v(this),p};let M;this.getAttributes=function(){return M===void 0&&v(this),M};let A=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return A===!1&&(A=i.getProgramParameter(m,$x)),A},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Yx++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=_,this}var mv=0,tu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let i=this._getShaderCacheForMaterial(t);return i.has(e)===!1&&(i.add(e),e.usedTimes++),i.has(n)===!1&&(i.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new eu(t),e.set(t,n)),n}},eu=class{constructor(t){this.id=mv++,this.code=t,this.usedTimes=0}};function gv(s){return s===Ci||s===wa||s===Ea}function xv(s,t,e,n,i,r){let a=new sa,o=new tu,l=new Set,c=[],h=new Map,u=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(p){return l.add(p),p===0?"uv":`uv${p}`}function m(p,M,A,R,C,I){let L=R.fog,U=C.geometry,B=p.isMeshStandardMaterial||p.isMeshLambertMaterial||p.isMeshPhongMaterial?R.environment:null,q=p.isMeshStandardMaterial||p.isMeshLambertMaterial&&!p.envMap||p.isMeshPhongMaterial&&!p.envMap,V=t.get(p.envMap||B,q),Y=f[p.type],G=n.precision;p.precision!==null&&(G=n.getMaxPrecision(p.precision),G!==p.precision&&Ft("WebGLProgram.getParameters:",p.precision,"not supported, using",G,"instead."));let j=U.morphAttributes.position||U.morphAttributes.normal||U.morphAttributes.color,rt=j!==void 0?j.length:0,yt=0;U.morphAttributes.position!==void 0&&(yt=1),U.morphAttributes.normal!==void 0&&(yt=2),U.morphAttributes.color!==void 0&&(yt=3);let qt,J,dt,wt;if(Y){let mt=Ii[Y];qt=mt.vertexShader,J=mt.fragmentShader}else{qt=p.vertexShader,J=p.fragmentShader;let mt=o.getVertexShaderStage(p),Yt=o.getFragmentShaderStage(p);o.update(p,mt,Yt),dt=mt.id,wt=Yt.id}let Dt=s.getRenderTarget(),xt=s.state.buffers.depth.getReversed(),Wt=C.isInstancedMesh===!0,ze=C.isBatchedMesh===!0,Ot=!!p.map,ue=!!p.matcap,ye=!!V,te=ye&&V.isPMREMTexture===!0,nn=!!p.aoMap,Ce=!!p.lightMap,Gn=!!p.bumpMap&&p.wireframe===!1,_e=!!p.normalMap,ai=!!p.displacementMap,sn=!!p.emissiveMap,Nn=!!p.metalnessMap,Wn=!!p.roughnessMap,qn=p.anisotropy>0,O=p.clearcoat>0,Xn=p.diffuseRoughness>0,be=p.dispersion>0,Me=p.retroreflectivity>0,ot=p.iridescence>0,We=p.sheen>0,Bt=p.transmission>0,Gt=qn&&!!p.anisotropyMap,P=O&&!!p.clearcoatMap,E=O&&!!p.clearcoatNormalMap,k=O&&!!p.clearcoatRoughnessMap,tt=Xn&&!!p.diffuseRoughnessMap,Q=ot&&!!p.iridescenceMap,st=ot&&!!p.iridescenceThicknessMap,lt=We&&!!p.sheenColorMap,Z=We&&!!p.sheenRoughnessMap,K=!!p.specularMap,at=!!p.specularColorMap,Et=!!p.specularIntensityMap,N=Bt&&!!p.transmissionMap,$=Bt&&!!p.thicknessMap,et=!!p.gradientMap,it=!!p.alphaMap,ft=p.alphaTest>0,pt=!!p.alphaHash,kt=!!p.extensions,nt=Qn;p.toneMapped&&(Dt===null||Dt.isXRRenderTarget===!0)&&(nt=s.toneMapping);let $t=te?V.isCompressedCubeTexture?V.image[0].mipmaps:V.mipmaps:null,Pt={shaderID:Y,shaderType:p.type,shaderName:p.name,vertexShader:qt,fragmentShader:J,defines:p.defines,customVertexShaderID:dt,customFragmentShaderID:wt,isRawShaderMaterial:p.isRawShaderMaterial===!0,glslVersion:p.glslVersion,precision:G,batching:ze,batchingColor:ze&&C._colorsTexture!==null,instancing:Wt,instancingColor:Wt&&C.instanceColor!==null,instancingMorph:Wt&&C.morphTexture!==null,outputColorSpace:Dt===null?s.outputColorSpace:Dt.isXRRenderTarget===!0?Dt.texture.colorSpace:ne.workingColorSpace,alphaToCoverage:!!p.alphaToCoverage,map:Ot,matcap:ue,envMap:ye,envMapMode:ye&&V.mapping,envMapPMREM:te,envMapMaxLod:te?$t.length-1:null,envMapSize:te?$t[0].width:null,aoMap:nn,lightMap:Ce,bumpMap:Gn,normalMap:_e,displacementMap:ai,emissiveMap:sn,normalMapObjectSpace:_e&&p.normalMapType===id,normalMapTangentSpace:_e&&p.normalMapType===Vl,packedNormalMap:_e&&p.normalMapType===Vl&&gv(p.normalMap.format),metalnessMap:Nn,roughnessMap:Wn,anisotropy:qn,anisotropyMap:Gt,clearcoat:O,clearcoatMap:P,clearcoatNormalMap:E,clearcoatRoughnessMap:k,diffuseRoughness:Xn,diffuseRoughnessMap:tt,dispersion:be,retroreflection:Me,iridescence:ot,iridescenceMap:Q,iridescenceThicknessMap:st,sheen:We,sheenColorMap:lt,sheenRoughnessMap:Z,specularMap:K,specularColorMap:at,specularIntensityMap:Et,transmission:Bt,transmissionMap:N,thicknessMap:$,gradientMap:et,opaque:p.transparent===!1&&p.blending===Er&&p.alphaToCoverage===!1,alphaMap:it,alphaTest:ft,alphaHash:pt,combine:p.combine,mapUv:Ot&&d(p.map.channel),aoMapUv:nn&&d(p.aoMap.channel),lightMapUv:Ce&&d(p.lightMap.channel),bumpMapUv:Gn&&d(p.bumpMap.channel),normalMapUv:_e&&d(p.normalMap.channel),displacementMapUv:ai&&d(p.displacementMap.channel),emissiveMapUv:sn&&d(p.emissiveMap.channel),metalnessMapUv:Nn&&d(p.metalnessMap.channel),roughnessMapUv:Wn&&d(p.roughnessMap.channel),anisotropyMapUv:Gt&&d(p.anisotropyMap.channel),clearcoatMapUv:P&&d(p.clearcoatMap.channel),clearcoatNormalMapUv:E&&d(p.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:k&&d(p.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:tt&&d(p.diffuseRoughnessMap.channel),iridescenceMapUv:Q&&d(p.iridescenceMap.channel),iridescenceThicknessMapUv:st&&d(p.iridescenceThicknessMap.channel),sheenColorMapUv:lt&&d(p.sheenColorMap.channel),sheenRoughnessMapUv:Z&&d(p.sheenRoughnessMap.channel),specularMapUv:K&&d(p.specularMap.channel),specularColorMapUv:at&&d(p.specularColorMap.channel),specularIntensityMapUv:Et&&d(p.specularIntensityMap.channel),transmissionMapUv:N&&d(p.transmissionMap.channel),thicknessMapUv:$&&d(p.thicknessMap.channel),alphaMapUv:it&&d(p.alphaMap.channel),vertexTangents:!!U.attributes.tangent&&(_e||qn),vertexNormals:!!U.attributes.normal,vertexColors:p.vertexColors,vertexAlphas:p.vertexColors===!0&&!!U.attributes.color&&U.attributes.color.itemSize===4,pointsUvs:C.isPoints===!0&&!!U.attributes.uv&&(Ot||it),fog:!!L,useFog:p.fog===!0,fogExp2:!!L&&L.isFogExp2,flatShading:p.wireframe===!1&&(p.flatShading===!0||U.attributes.normal===void 0&&_e===!1&&(p.isMeshLambertMaterial||p.isMeshPhongMaterial||p.isMeshStandardMaterial||p.isMeshPhysicalMaterial)),sizeAttenuation:p.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:xt,skinning:C.isSkinnedMesh===!0,hasPositionAttribute:U.attributes.position!==void 0,morphTargets:U.morphAttributes.position!==void 0,morphNormals:U.morphAttributes.normal!==void 0,morphColors:U.morphAttributes.color!==void 0,morphTargetsCount:rt,morphTextureStride:yt,numSunLights:M.sun.length,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numSunLightShadows:M.sunShadowMap.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbeGrids:I.filter(mt=>mt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:p.dithering,shadowMapEnabled:s.shadowMap.enabled&&A.length>0,shadowMapType:s.shadowMap.type,toneMapping:nt,decodeVideoTexture:Ot&&p.map.isVideoTexture===!0&&ne.getTransfer(p.map.colorSpace)===ce,decodeVideoTextureEmissive:sn&&p.emissiveMap.isVideoTexture===!0&&ne.getTransfer(p.emissiveMap.colorSpace)===ce,premultipliedAlpha:p.premultipliedAlpha,doubleSided:p.side===tn,flipSided:p.side===rn,useDepthPacking:p.depthPacking>=0,depthPacking:p.depthPacking||0,index0AttributeName:p.index0AttributeName,extensionClipCullDistance:kt&&p.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(kt&&p.extensions.multiDraw===!0||ze)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:p.customProgramCacheKey()};return Pt.vertexUv1s=l.has(1),Pt.vertexUv2s=l.has(2),Pt.vertexUv3s=l.has(3),l.clear(),Pt}function y(p){let M=[];if(p.shaderID?M.push(p.shaderID):(M.push(p.customVertexShaderID),M.push(p.customFragmentShaderID)),p.defines!==void 0)for(let A in p.defines)M.push(A),M.push(p.defines[A]);return p.isRawShaderMaterial===!1&&(g(M,p),x(M,p)),M.push(p.customProgramCacheKey),M.join()}function g(p,M){p.push(M.precision),p.push(M.outputColorSpace),p.push(M.envMapMode),p.push(M.envMapPMREM),p.push(M.envMapMaxLod),p.push(M.envMapSize),p.push(M.mapUv),p.push(M.alphaMapUv),p.push(M.lightMapUv),p.push(M.aoMapUv),p.push(M.bumpMapUv),p.push(M.normalMapUv),p.push(M.displacementMapUv),p.push(M.emissiveMapUv),p.push(M.metalnessMapUv),p.push(M.roughnessMapUv),p.push(M.anisotropyMapUv),p.push(M.clearcoatMapUv),p.push(M.clearcoatNormalMapUv),p.push(M.clearcoatRoughnessMapUv),p.push(M.diffuseRoughnessMapUv),p.push(M.iridescenceMapUv),p.push(M.iridescenceThicknessMapUv),p.push(M.sheenColorMapUv),p.push(M.sheenRoughnessMapUv),p.push(M.specularMapUv),p.push(M.specularColorMapUv),p.push(M.specularIntensityMapUv),p.push(M.transmissionMapUv),p.push(M.thicknessMapUv),p.push(M.combine),p.push(M.fogExp2),p.push(M.sizeAttenuation),p.push(M.morphTargetsCount),p.push(M.numSunLights),p.push(M.numDirLights),p.push(M.numPointLights),p.push(M.numSpotLights),p.push(M.numSpotLightMaps),p.push(M.numHemiLights),p.push(M.numRectAreaLights),p.push(M.numSunLightShadows),p.push(M.numDirLightShadows),p.push(M.numPointLightShadows),p.push(M.numSpotLightShadows),p.push(M.numSpotLightShadowsWithMaps),p.push(M.numLightProbeGrids),p.push(M.shadowMapType),p.push(M.toneMapping),p.push(M.numClippingPlanes),p.push(M.numClipIntersection),p.push(M.depthPacking)}function x(p,M){a.disableAll(),M.instancing&&a.enable(0),M.instancingColor&&a.enable(1),M.instancingMorph&&a.enable(2),M.matcap&&a.enable(3),M.envMap&&a.enable(4),M.normalMapObjectSpace&&a.enable(5),M.normalMapTangentSpace&&a.enable(6),M.clearcoat&&a.enable(7),M.iridescence&&a.enable(8),M.alphaTest&&a.enable(9),M.vertexColors&&a.enable(10),M.vertexAlphas&&a.enable(11),M.vertexUv1s&&a.enable(12),M.vertexUv2s&&a.enable(13),M.vertexUv3s&&a.enable(14),M.vertexTangents&&a.enable(15),M.anisotropy&&a.enable(16),M.alphaHash&&a.enable(17),M.batching&&a.enable(18),M.dispersion&&a.enable(19),M.retroreflection&&a.enable(24),M.diffuseRoughness&&a.enable(25),M.batchingColor&&a.enable(20),M.gradientMap&&a.enable(21),M.packedNormalMap&&a.enable(22),M.vertexNormals&&a.enable(23),p.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reversedDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),M.numLightProbeGrids>0&&a.enable(22),M.hasPositionAttribute&&a.enable(23),p.push(a.mask)}function S(p){let M=f[p.type],A;if(M){let R=Ii[M];A=gd.clone(R.uniforms)}else A=p.uniforms;return A}function w(p,M){let A=h.get(M);return A!==void 0?++A.usedTimes:(A=new pv(s,M,p,i),c.push(A),h.set(M,A)),A}function b(p){if(--p.usedTimes===0){let M=c.indexOf(p);c[M]=c[c.length-1],c.pop(),h.delete(p.cacheKey),p.destroy()}}function _(p){o.remove(p)}function v(){o.dispose()}return{getParameters:m,getProgramCacheKey:y,getUniforms:S,acquireProgram:w,releaseProgram:b,releaseShaderCache:_,programs:c,dispose:v}}function vv(){let s=new WeakMap;function t(a){return s.has(a)}function e(a){let o=s.get(a);return o===void 0&&(o={},s.set(a,o)),o}function n(a){s.delete(a)}function i(a,o,l){s.get(a)[o]=l}function r(){s=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:r}}function yv(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.materialVariant!==t.materialVariant?s.materialVariant-t.materialVariant:s.z!==t.z?s.z-t.z:s.id-t.id}function Fd(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function Od(){let s=[],t=0,e=[],n=[],i=[];function r(){t=0,e.length=0,n.length=0,i.length=0}function a(f){let d=0;return f.isInstancedMesh&&(d+=2),f.isSkinnedMesh&&(d+=1),d}function o(f,d,m,y,g,x){let S=s[t];return S===void 0?(S={id:f.id,object:f,geometry:d,material:m,materialVariant:a(f),groupOrder:y,renderOrder:f.renderOrder,z:g,group:x},s[t]=S):(S.id=f.id,S.object=f,S.geometry=d,S.material=m,S.materialVariant=a(f),S.groupOrder=y,S.renderOrder=f.renderOrder,S.z=g,S.group=x),t++,S}function l(f,d,m,y,g,x,S){S.reversedDepth===!0&&(g=-g);let w=o(f,d,m,y,g,x);m.transmission>0?n.push(w):m.transparent===!0?i.push(w):e.push(w)}function c(f,d,m,y,g,x){let S=o(f,d,m,y,g,x);m.transmission>0?n.unshift(S):m.transparent===!0?i.unshift(S):e.unshift(S)}function h(f,d){e.length>1&&e.sort(f||yv),n.length>1&&n.sort(d||Fd),i.length>1&&i.sort(d||Fd)}function u(){for(let f=t,d=s.length;f<d;f++){let m=s[f];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:n,transparent:i,init:r,push:l,unshift:c,finish:u,sort:h}}function _v(){let s=new WeakMap;function t(n,i){let r=s.get(n),a;return r===void 0?(a=new Od,s.set(n,[a])):i>=r.length?(a=new Od,r.push(a)):a=r[i],a}function e(){s=new WeakMap}return{get:t,dispose:e}}function bv(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new D,color:new bt};break;case"SpotLight":e={position:new D,direction:new D,color:new bt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new D,color:new bt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new D,skyColor:new bt,groundColor:new bt};break;case"RectAreaLight":e={color:new bt,position:new D,halfWidth:new D,halfHeight:new D};break}return s[t.id]=e,e}}}function Mv(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new St};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new St};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new St,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}var Sv=0;function wv(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function Ev(s){let t=new bv,e=Mv(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new D,r=new Ut,a=new Ut;function o(c){let h=0,u=0,f=0,d=0,m=0,y=0,g=0,x=0,S=0,w=0,b=0,_=0,v=0,p=0,M=0,A=0;c.sort(wv);for(let C=0,I=c.length;C<I;C++){let L=c[C],U=L.color,B=L.intensity,q=L.distance,V=null;if(L.shadow&&L.shadow.map&&(L.shadow.map.texture.format===Ci?V=L.shadow.map.texture:V=L.shadow.map.depthTexture||L.shadow.map.texture),L.isAmbientLight)h+=U.r*B,u+=U.g*B,f+=U.b*B;else if(L.isSunLight){let Y=t.get(L);if(Y.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let G=L.shadow,j=e.get(L);j.shadowIntensity=G.intensity,j.shadowBias=G.bias,j.shadowNormalBias=G.normalBias,j.shadowRadius=G.radius,j.shadowMapSize.copy(G.mapSize).multiply(G.getFrameExtents()),n.sunShadow[m]=j,n.sunShadowMap[m]=V;let rt=G.getViewportCount();for(let yt=0;yt<rt;yt++)n.sunShadowMatrix[y+yt]=G.getMatrix(yt),n.sunShadowCascade[y+yt]=G._cascadeData[yt];y+=rt,m++}n.sun[d]=Y,d++}else if(L.isDirectionalLight){let Y=t.get(L);if(Y.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let G=L.shadow,j=e.get(L);j.shadowIntensity=G.intensity,j.shadowBias=G.bias,j.shadowNormalBias=G.normalBias,j.shadowRadius=G.radius,j.shadowMapSize=G.mapSize,n.directionalShadow[g]=j,n.directionalShadowMap[g]=V,n.directionalShadowMatrix[g]=L.shadow.matrix,_++}n.directional[g]=Y,g++}else if(L.isSpotLight){let Y=t.get(L);Y.position.setFromMatrixPosition(L.matrixWorld),Y.color.copy(U).multiplyScalar(B),Y.distance=q,Y.coneCos=Math.cos(L.angle),Y.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),Y.decay=L.decay,n.spot[S]=Y;let G=L.shadow;if(L.map&&(n.spotLightMap[M]=L.map,M++,G.updateMatrices(L),L.castShadow&&A++),n.spotLightMatrix[S]=G.matrix,L.castShadow){let j=e.get(L);j.shadowIntensity=G.intensity,j.shadowBias=G.bias,j.shadowNormalBias=G.normalBias,j.shadowRadius=G.radius,j.shadowMapSize=G.mapSize,n.spotShadow[S]=j,n.spotShadowMap[S]=V,p++}S++}else if(L.isRectAreaLight){let Y=t.get(L);Y.color.copy(U).multiplyScalar(B),Y.halfWidth.set(L.width*.5,0,0),Y.halfHeight.set(0,L.height*.5,0),n.rectArea[w]=Y,w++}else if(L.isPointLight){let Y=t.get(L);if(Y.color.copy(L.color).multiplyScalar(L.intensity),Y.distance=L.distance,Y.decay=L.decay,L.castShadow){let G=L.shadow,j=e.get(L);j.shadowIntensity=G.intensity,j.shadowBias=G.bias,j.shadowNormalBias=G.normalBias,j.shadowRadius=G.radius,j.shadowMapSize=G.mapSize,j.shadowCameraNear=G.camera.near,j.shadowCameraFar=G.camera.far,n.pointShadow[x]=j,n.pointShadowMap[x]=V,n.pointShadowMatrix[x]=L.shadow.matrix,v++}n.point[x]=Y,x++}else if(L.isHemisphereLight){let Y=t.get(L);Y.skyColor.copy(L.color).multiplyScalar(B),Y.groundColor.copy(L.groundColor).multiplyScalar(B),n.hemi[b]=Y,b++}}w>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=gt.LTC_FLOAT_1,n.rectAreaLTC2=gt.LTC_FLOAT_2):(n.rectAreaLTC1=gt.LTC_HALF_1,n.rectAreaLTC2=gt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;let R=n.hash;(R.sunLength!==d||R.directionalLength!==g||R.pointLength!==x||R.spotLength!==S||R.rectAreaLength!==w||R.hemiLength!==b||R.numSunShadows!==m||R.numDirectionalShadows!==_||R.numPointShadows!==v||R.numSpotShadows!==p||R.numSpotMaps!==M)&&(n.sun.length=d,n.directional.length=g,n.spot.length=S,n.rectArea.length=w,n.point.length=x,n.hemi.length=b,n.sunShadow.length=m,n.sunShadowMap.length=m,n.sunShadowMatrix.length=y,n.sunShadowCascade.length=y,n.directionalShadow.length=_,n.directionalShadowMap.length=_,n.directionalShadowMatrix.length=_,n.pointShadow.length=v,n.pointShadowMap.length=v,n.pointShadowMatrix.length=v,n.spotShadow.length=p,n.spotShadowMap.length=p,n.spotLightMatrix.length=p+M-A,n.spotLightMap.length=M,n.numSpotLightShadowsWithMaps=A,R.sunLength=d,R.directionalLength=g,R.pointLength=x,R.spotLength=S,R.rectAreaLength=w,R.hemiLength=b,R.numSunShadows=m,R.numDirectionalShadows=_,R.numPointShadows=v,R.numSpotShadows=p,R.numSpotMaps=M,n.version=Sv++)}function l(c,h){let u=0,f=0,d=0,m=0,y=0,g=0,x=h.matrixWorldInverse;for(let S=0,w=c.length;S<w;S++){let b=c[S];if(b.isSunLight){let _=n.sun[u];_.direction.setFromMatrixPosition(b.matrixWorld),_.direction.transformDirection(x),u++}else if(b.isDirectionalLight){let _=n.directional[f];_.direction.setFromMatrixPosition(b.matrixWorld),i.setFromMatrixPosition(b.target.matrixWorld),_.direction.sub(i),_.direction.transformDirection(x),f++}else if(b.isSpotLight){let _=n.spot[m];_.position.setFromMatrixPosition(b.matrixWorld),_.position.applyMatrix4(x),_.direction.setFromMatrixPosition(b.matrixWorld),i.setFromMatrixPosition(b.target.matrixWorld),_.direction.sub(i),_.direction.transformDirection(x),m++}else if(b.isRectAreaLight){let _=n.rectArea[y];_.position.setFromMatrixPosition(b.matrixWorld),_.position.applyMatrix4(x),a.identity(),r.copy(b.matrixWorld),r.premultiply(x),a.extractRotation(r),_.halfWidth.set(b.width*.5,0,0),_.halfHeight.set(0,b.height*.5,0),_.halfWidth.applyMatrix4(a),_.halfHeight.applyMatrix4(a),y++}else if(b.isPointLight){let _=n.point[d];_.position.setFromMatrixPosition(b.matrixWorld),_.position.applyMatrix4(x),d++}else if(b.isHemisphereLight){let _=n.hemi[g];_.direction.setFromMatrixPosition(b.matrixWorld),_.direction.transformDirection(x),g++}}}return{setup:o,setupView:l,state:n}}function Bd(s){let t=new Ev(s),e=[],n=[],i=[];function r(u){h.camera=u,e.length=0,n.length=0,i.length=0}function a(u){u.isLightProbeGrid?i.push(u):e.push(u)}function o(u){n.push(u)}function l(){t.setup(e),i.sort((u,f)=>u.priority-f.priority||u.id-f.id)}function c(u){t.setupView(e,u)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function Tv(s){let t=new WeakMap;function e(i,r=0){let a=t.get(i),o;return a===void 0?(o=new Bd(s),t.set(i,[o])):r>=a.length?(o=new Bd(s),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var Av=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Rv=`uniform sampler2D shadow_pass;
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
}`,Cv=[new D(1,0,0),new D(-1,0,0),new D(0,1,0),new D(0,-1,0),new D(0,0,1),new D(0,0,-1)],Pv=[new D(0,-1,0),new D(0,-1,0),new D(0,0,1),new D(0,0,-1),new D(0,-1,0),new D(0,-1,0)],kd=new Ut,Ta=new D,Yh=new D;function Iv(s,t,e){let n=new is,i=new St,r=new St,a=new Xt,o=new qo,l=new Xo,c={},h=e.maxTextureSize,u={[Ai]:rn,[rn]:Ai,[tn]:tn},f=new Le({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new St},radius:{value:4}},vertexShader:Av,fragmentShader:Rv}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let m=new Se;m.setAttribute("position",new ve(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new Qt(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Fs;let x=this.type;this.render=function(v,p,M){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||v.length===0)return;this.type===Df&&(Ft("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Fs);let A=s.getRenderTarget(),R=s.getActiveCubeFace(),C=s.getActiveMipmapLevel(),I=s.state;I.setBlending(Os),I.buffers.depth.getReversed()===!0?I.buffers.color.setClear(0,0,0,0):I.buffers.color.setClear(1,1,1,1),I.buffers.depth.setTest(!0),I.setScissorTest(!1);let L=x!==this.type;L&&p.traverse(function(U){U.material&&(Array.isArray(U.material)?U.material.forEach(B=>B.needsUpdate=!0):U.material.needsUpdate=!0)});for(let U=0,B=v.length;U<B;U++){let q=v[U],V=q.shadow;if(V===void 0){Ft("WebGLShadowMap:",q,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;i.copy(V.mapSize);let Y=V.getFrameExtents();i.multiply(Y),r.copy(V.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/Y.x),i.x=r.x*Y.x,V.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/Y.y),i.y=r.y*Y.y,V.mapSize.y=r.y));let G=s.state.buffers.depth.getReversed();if(V.camera._reversedDepth=G,V.map===null||L===!0){if(V.map!==null&&(V.map.depthTexture!==null&&(V.map.depthTexture.dispose(),V.map.depthTexture=null),V.map.dispose()),this.type===wr){if(q.isPointLight){Ft("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}V.map=new Ie(i.x,i.y,{format:Ci,type:In,minFilter:$e,magFilter:$e,generateMipmaps:!1}),V.map.texture.name=q.name+".shadowMap",V.map.depthTexture=new pi(i.x,i.y,xn),V.map.depthTexture.name=q.name+".shadowMapDepth",V.map.depthTexture.format=Ei,V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=Te,V.map.depthTexture.magFilter=Te}else q.isPointLight?(V.map=new Ra(i.x),V.map.depthTexture=new ca(i.x,Vn)):(V.map=new Ie(i.x,i.y),V.map.depthTexture=new pi(i.x,i.y,Vn)),V.map.depthTexture.name=q.name+".shadowMap",V.map.depthTexture.format=Ei,this.type===Fs?(V.map.depthTexture.compareFunction=G?Oh:Fh,V.map.depthTexture.minFilter=$e,V.map.depthTexture.magFilter=$e):(V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=Te,V.map.depthTexture.magFilter=Te);V.camera.updateProjectionMatrix()}V.map.isWebGLCubeRenderTarget!==!0&&(V.map.width!==i.x||V.map.height!==i.y)&&V.map.setSize(i.x,i.y);let j=V.map.isWebGLCubeRenderTarget?6:V.getViewportCount();q.isPointLight!==!0&&V.updateMatrices(q,M);let rt=(V.camera.layers.mask&4294967294)!==0?V.camera.layers:M.layers;for(let yt=0;yt<j;yt++){let qt=V.getCamera(yt);if(q.isPointLight){let J=V.camera,dt=V.matrix,wt=q.distance||J.far;wt!==J.far&&(J.far=wt,J.updateProjectionMatrix()),Ta.setFromMatrixPosition(q.matrixWorld),J.position.copy(Ta),Yh.copy(J.position),Yh.add(Cv[yt]),J.up.copy(Pv[yt]),J.lookAt(Yh),J.updateMatrixWorld(),dt.makeTranslation(-Ta.x,-Ta.y,-Ta.z),kd.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse),V._frustum.setFromProjectionMatrix(kd,J.coordinateSystem,J.reversedDepth)}if(V.map.isWebGLCubeRenderTarget)s.setRenderTarget(V.map,yt),s.clear();else{yt===0&&(s.setRenderTarget(V.map),s.clear());let J=V.getViewport(yt);a.set(r.x*J.x,r.y*J.y,r.x*J.z,r.y*J.w),I.viewport(a)}n=V.getFrustum(yt),b(p,M,qt,q,rt,this.type)}V.isPointLightShadow!==!0&&this.type===wr&&S(V,M),V.needsUpdate=!1}x=this.type,g.needsUpdate=!1,s.setRenderTarget(A,R,C)};function S(v,p){let M=t.update(y);f.defines.VSM_SAMPLES!==v.blurSamples&&(f.defines.VSM_SAMPLES=v.blurSamples,d.defines.VSM_SAMPLES=v.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),v.mapPass===null?v.mapPass=new Ie(i.x,i.y,{format:Ci,type:In}):(v.mapPass.width!==v.map.width||v.mapPass.height!==v.map.height)&&v.mapPass.setSize(v.map.width,v.map.height),f.uniforms.shadow_pass.value=v.map.depthTexture,f.uniforms.resolution.value.set(v.map.width,v.map.height),f.uniforms.radius.value=v.radius,s.setRenderTarget(v.mapPass),s.clear(),s.renderBufferDirect(p,null,M,f,y,null),d.uniforms.shadow_pass.value=v.mapPass.texture,d.uniforms.resolution.value.set(v.map.width,v.map.height),d.uniforms.radius.value=v.radius,s.setRenderTarget(v.map),s.clear(),s.renderBufferDirect(p,null,M,d,y,null)}function w(v,p,M,A){let R=null,C=M.isPointLight===!0?v.customDistanceMaterial:v.customDepthMaterial;if(C!==void 0)R=C;else if(R=M.isPointLight===!0?l:o,s.localClippingEnabled&&p.clipShadows===!0&&Array.isArray(p.clippingPlanes)&&p.clippingPlanes.length!==0||p.displacementMap&&p.displacementScale!==0||p.alphaMap&&p.alphaTest>0||p.map&&p.alphaTest>0||p.alphaToCoverage===!0){let I=R.uuid,L=p.uuid,U=c[I];U===void 0&&(U={},c[I]=U);let B=U[L];B===void 0&&(B=R.clone(),U[L]=B,p.addEventListener("dispose",_)),R=B}if(R.visible=p.visible,R.wireframe=p.wireframe,A===wr?R.side=p.shadowSide!==null?p.shadowSide:p.side:R.side=p.shadowSide!==null?p.shadowSide:u[p.side],R.alphaMap=p.alphaMap,R.alphaTest=p.alphaToCoverage===!0?.5:p.alphaTest,R.map=p.map,R.clipShadows=p.clipShadows,R.clippingPlanes=p.clippingPlanes,R.clipIntersection=p.clipIntersection,R.displacementMap=p.displacementMap,R.displacementScale=p.displacementScale,R.displacementBias=p.displacementBias,R.wireframeLinewidth=p.wireframeLinewidth,R.linewidth=p.linewidth,M.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let I=s.properties.get(R);I.light=M}return R}function b(v,p,M,A,R,C){if(v.visible===!1)return;if(v.layers.test(R)&&(v.isMesh||v.isLine||v.isPoints)&&(v.castShadow||v.receiveShadow&&C===wr)&&(!v.frustumCulled||v.intersectsFrustum(n))){v.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,v.matrixWorld);let U=t.update(v),B=v.material;if(Array.isArray(B)){let q=U.groups;for(let V=0,Y=q.length;V<Y;V++){let G=q[V],j=B[G.materialIndex];if(j&&j.visible){let rt=w(v,j,A,C);v.onBeforeShadow(s,v,p,M,U,rt,G),s.renderBufferDirect(M,null,U,rt,v,G),v.onAfterShadow(s,v,p,M,U,rt,G)}}}else if(B.visible){let q=w(v,B,A,C);v.onBeforeShadow(s,v,p,M,U,q,null),s.renderBufferDirect(M,null,U,q,v,null),v.onAfterShadow(s,v,p,M,U,q,null)}}let L=v.children;for(let U=0,B=L.length;U<B;U++)b(L[U],p,M,A,R,C)}function _(v){v.target.removeEventListener("dispose",_);for(let M in c){let A=c[M],R=v.target.uuid;R in A&&(A[R].dispose(),delete A[R])}}}function Lv(s,t){function e(){let N=!1,$=new Xt,et=null,it=new Xt(0,0,0,0);return{setMask:function(ft){et!==ft&&!N&&(s.colorMask(ft,ft,ft,ft),et=ft)},setLocked:function(ft){N=ft},setClear:function(ft,pt,kt,nt,$t){$t===!0&&(ft*=nt,pt*=nt,kt*=nt),$.set(ft,pt,kt,nt),it.equals($)===!1&&(s.clearColor(ft,pt,kt,nt),it.copy($))},reset:function(){N=!1,et=null,it.set(-1,0,0,0)}}}function n(){let N=!1,$=!1,et=null,it=null,ft=null;return{setReversed:function(pt){if($!==pt){let kt=t.get("EXT_clip_control");pt?kt.clipControlEXT(kt.LOWER_LEFT_EXT,kt.ZERO_TO_ONE_EXT):kt.clipControlEXT(kt.LOWER_LEFT_EXT,kt.NEGATIVE_ONE_TO_ONE_EXT),$=pt;let nt=ft;ft=null,this.setClear(nt)}},getReversed:function(){return $},setTest:function(pt){pt?xt(s.DEPTH_TEST):Wt(s.DEPTH_TEST)},setMask:function(pt){et!==pt&&!N&&(s.depthMask(pt),et=pt)},setFunc:function(pt){if($&&(pt=pd[pt]),it!==pt){switch(pt){case So:s.depthFunc(s.NEVER);break;case wo:s.depthFunc(s.ALWAYS);break;case Eo:s.depthFunc(s.LESS);break;case cr:s.depthFunc(s.LEQUAL);break;case To:s.depthFunc(s.EQUAL);break;case Ao:s.depthFunc(s.GEQUAL);break;case Ro:s.depthFunc(s.GREATER);break;case Co:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}it=pt}},setLocked:function(pt){N=pt},setClear:function(pt){ft!==pt&&(ft=pt,$&&(pt=1-pt),s.clearDepth(pt))},reset:function(){N=!1,et=null,it=null,ft=null,$=!1}}}function i(){let N=!1,$=null,et=null,it=null,ft=null,pt=null,kt=null,nt=null,$t=null;return{setTest:function(Pt){N||(Pt?xt(s.STENCIL_TEST):Wt(s.STENCIL_TEST))},setMask:function(Pt){$!==Pt&&!N&&(s.stencilMask(Pt),$=Pt)},setFunc:function(Pt,mt,Yt){(et!==Pt||it!==mt||ft!==Yt)&&(s.stencilFunc(Pt,mt,Yt),et=Pt,it=mt,ft=Yt)},setOp:function(Pt,mt,Yt){(pt!==Pt||kt!==mt||nt!==Yt)&&(s.stencilOp(Pt,mt,Yt),pt=Pt,kt=mt,nt=Yt)},setLocked:function(Pt){N=Pt},setClear:function(Pt){$t!==Pt&&(s.clearStencil(Pt),$t=Pt)},reset:function(){N=!1,$=null,et=null,it=null,ft=null,pt=null,kt=null,nt=null,$t=null}}}let r=new e,a=new n,o=new i,l={},c=new WeakMap,h={},u={},f={},d=new WeakMap,m=[],y=null,g=!1,x=null,S=null,w=null,b=null,_=null,v=null,p=null,M=new bt(0,0,0),A=0,R=!1,C=null,I=null,L=null,U=null,B=null,q=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),V=!1,Y=0,G=s.getParameter(s.VERSION);G.indexOf("WebGL")!==-1?(Y=parseFloat(/^WebGL (\d)/.exec(G)[1]),V=Y>=1):G.indexOf("OpenGL ES")!==-1&&(Y=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),V=Y>=2);let j=null,rt={},yt=s.getParameter(s.SCISSOR_BOX),qt=s.getParameter(s.VIEWPORT),J=new Xt().fromArray(yt),dt=new Xt().fromArray(qt);function wt(N,$,et,it){let ft=new Uint8Array(4),pt=s.createTexture();s.bindTexture(N,pt),s.texParameteri(N,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(N,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let kt=0;kt<et;kt++)N===s.TEXTURE_3D||N===s.TEXTURE_2D_ARRAY?s.texImage3D($,0,s.RGBA,1,1,it,0,s.RGBA,s.UNSIGNED_BYTE,ft):s.texImage2D($+kt,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,ft);return pt}let Dt={};Dt[s.TEXTURE_2D]=wt(s.TEXTURE_2D,s.TEXTURE_2D,1),Dt[s.TEXTURE_CUBE_MAP]=wt(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),Dt[s.TEXTURE_2D_ARRAY]=wt(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),Dt[s.TEXTURE_3D]=wt(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),xt(s.DEPTH_TEST),a.setFunc(cr),_e(!1),ai(mh),xt(s.CULL_FACE),Ce(Os);function xt(N){h[N]!==!0&&(s.enable(N),h[N]=!0)}function Wt(N){h[N]!==!1&&(s.disable(N),h[N]=!1)}function ze(N,$){return N===s.FRAMEBUFFER?f[s.DRAW_FRAMEBUFFER]===$&&f[s.READ_FRAMEBUFFER]===$?!1:(s.bindFramebuffer(s.FRAMEBUFFER,$),f[s.DRAW_FRAMEBUFFER]=$,f[s.READ_FRAMEBUFFER]=$,!0):f[N]===$?!1:(s.bindFramebuffer(N,$),f[N]=$,!0)}function Ot(N){return N===s.FRAMEBUFFER&&(N=s.DRAW_FRAMEBUFFER),f[N]||null}function ue(N,$){let et=m,it=!1;if(N){et=d.get($),et===void 0&&(et=[],d.set($,et));let ft=N.textures;if(et.length!==ft.length||et[0]!==s.COLOR_ATTACHMENT0){for(let pt=0,kt=ft.length;pt<kt;pt++)et[pt]=s.COLOR_ATTACHMENT0+pt;et.length=ft.length,it=!0}}else et[0]!==s.BACK&&(et[0]=s.BACK,it=!0);it&&s.drawBuffers(et)}function ye(N){return y!==N?(s.useProgram(N),y=N,!0):!1}let te={[Bs]:s.FUNC_ADD,[Uf]:s.FUNC_SUBTRACT,[Ff]:s.FUNC_REVERSE_SUBTRACT};te[Of]=s.MIN,te[Bf]=s.MAX;let nn={[kf]:s.ZERO,[zf]:s.ONE,[Hf]:s.SRC_COLOR,[vh]:s.SRC_ALPHA,[$f]:s.SRC_ALPHA_SATURATE,[qf]:s.DST_COLOR,[Gf]:s.DST_ALPHA,[Vf]:s.ONE_MINUS_SRC_COLOR,[yh]:s.ONE_MINUS_SRC_ALPHA,[Xf]:s.ONE_MINUS_DST_COLOR,[Wf]:s.ONE_MINUS_DST_ALPHA,[Yf]:s.CONSTANT_COLOR,[Zf]:s.ONE_MINUS_CONSTANT_COLOR,[Kf]:s.CONSTANT_ALPHA,[Jf]:s.ONE_MINUS_CONSTANT_ALPHA};function Ce(N,$,et,it,ft,pt,kt,nt,$t,Pt){if(N===Os){g===!0&&(Wt(s.BLEND),g=!1);return}if(g===!1&&(xt(s.BLEND),g=!0),N!==Nf){if(N!==x||Pt!==R){if((S!==Bs||_!==Bs)&&(s.blendEquation(s.FUNC_ADD),S=Bs,_=Bs),Pt)switch(N){case Er:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case ls:s.blendFunc(s.ONE,s.ONE);break;case gh:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case xh:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:zt("WebGLState: Invalid blending: ",N);break}else switch(N){case Er:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case ls:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case gh:zt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case xh:zt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:zt("WebGLState: Invalid blending: ",N);break}w=null,b=null,v=null,p=null,M.set(0,0,0),A=0,x=N,R=Pt}return}ft=ft||$,pt=pt||et,kt=kt||it,($!==S||ft!==_)&&(s.blendEquationSeparate(te[$],te[ft]),S=$,_=ft),(et!==w||it!==b||pt!==v||kt!==p)&&(s.blendFuncSeparate(nn[et],nn[it],nn[pt],nn[kt]),w=et,b=it,v=pt,p=kt),(nt.equals(M)===!1||$t!==A)&&(s.blendColor(nt.r,nt.g,nt.b,$t),M.copy(nt),A=$t),x=N,R=!1}function Gn(N,$){N.side===tn?Wt(s.CULL_FACE):xt(s.CULL_FACE);let et=N.side===rn;$&&(et=!et),_e(et),N.blending===Er&&N.transparent===!1?Ce(Os):Ce(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),a.setFunc(N.depthFunc),a.setTest(N.depthTest),a.setMask(N.depthWrite),r.setMask(N.colorWrite);let it=N.stencilWrite;o.setTest(it),it&&(o.setMask(N.stencilWriteMask),o.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),o.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),Nn(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?xt(s.SAMPLE_ALPHA_TO_COVERAGE):Wt(s.SAMPLE_ALPHA_TO_COVERAGE)}function _e(N){C!==N&&(N?s.frontFace(s.CW):s.frontFace(s.CCW),C=N)}function ai(N){N!==If?(xt(s.CULL_FACE),N!==I&&(N===mh?s.cullFace(s.BACK):N===Lf?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):Wt(s.CULL_FACE),I=N}function sn(N){N!==L&&(V&&s.lineWidth(N),L=N)}function Nn(N,$,et){N?(xt(s.POLYGON_OFFSET_FILL),(U!==$||B!==et)&&(U=$,B=et,a.getReversed()&&($=-$,et=-et),s.polygonOffset($,et))):Wt(s.POLYGON_OFFSET_FILL)}function Wn(N){N?xt(s.SCISSOR_TEST):Wt(s.SCISSOR_TEST)}function qn(N){N===void 0&&(N=s.TEXTURE0+q-1),j!==N&&(s.activeTexture(N),j=N)}function O(N,$,et){et===void 0&&(j===null?et=s.TEXTURE0+q-1:et=j);let it=rt[et];it===void 0&&(it={type:void 0,texture:void 0},rt[et]=it),(it.type!==N||it.texture!==$)&&(j!==et&&(s.activeTexture(et),j=et),s.bindTexture(N,$||Dt[N]),it.type=N,it.texture=$)}function Xn(){let N=rt[j];N!==void 0&&N.type!==void 0&&(s.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function be(){try{s.compressedTexImage2D(...arguments)}catch(N){zt("WebGLState:",N)}}function Me(){try{s.compressedTexImage3D(...arguments)}catch(N){zt("WebGLState:",N)}}function ot(){try{s.texSubImage2D(...arguments)}catch(N){zt("WebGLState:",N)}}function We(){try{s.texSubImage3D(...arguments)}catch(N){zt("WebGLState:",N)}}function Bt(){try{s.compressedTexSubImage2D(...arguments)}catch(N){zt("WebGLState:",N)}}function Gt(){try{s.compressedTexSubImage3D(...arguments)}catch(N){zt("WebGLState:",N)}}function P(){try{s.texStorage2D(...arguments)}catch(N){zt("WebGLState:",N)}}function E(){try{s.texStorage3D(...arguments)}catch(N){zt("WebGLState:",N)}}function k(){try{s.texImage2D(...arguments)}catch(N){zt("WebGLState:",N)}}function tt(){try{s.texImage3D(...arguments)}catch(N){zt("WebGLState:",N)}}function Q(N){return u[N]!==void 0?u[N]:s.getParameter(N)}function st(N,$){u[N]!==$&&(s.pixelStorei(N,$),u[N]=$)}function lt(N){J.equals(N)===!1&&(s.scissor(N.x,N.y,N.z,N.w),J.copy(N))}function Z(N){dt.equals(N)===!1&&(s.viewport(N.x,N.y,N.z,N.w),dt.copy(N))}function K(N,$){let et=c.get($);et===void 0&&(et=new WeakMap,c.set($,et));let it=et.get(N);it===void 0&&(it=s.getUniformBlockIndex($,N.name),s.uniformBlockBinding($,it,it),et.set(N,it))}function at(N,$,et){let ft=c.get($).get(N);l[ft]!==et&&(s.bindBufferBase(s.UNIFORM_BUFFER,ft,et),l[ft]=et)}function Et(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),a.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),s.pixelStorei(s.PACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,s.BROWSER_DEFAULT_WEBGL),s.pixelStorei(s.PACK_ROW_LENGTH,0),s.pixelStorei(s.PACK_SKIP_PIXELS,0),s.pixelStorei(s.PACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_ROW_LENGTH,0),s.pixelStorei(s.UNPACK_IMAGE_HEIGHT,0),s.pixelStorei(s.UNPACK_SKIP_PIXELS,0),s.pixelStorei(s.UNPACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_SKIP_IMAGES,0),h={},u={},j=null,rt={},f={},l={},d=new WeakMap,m=[],y=null,g=!1,x=null,S=null,w=null,b=null,_=null,v=null,p=null,M=new bt(0,0,0),A=0,R=!1,C=null,I=null,L=null,U=null,B=null,J.set(0,0,s.canvas.width,s.canvas.height),dt.set(0,0,s.canvas.width,s.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:xt,disable:Wt,bindFramebuffer:ze,getBoundFramebuffer:Ot,drawBuffers:ue,useProgram:ye,setBlending:Ce,setMaterial:Gn,setFlipSided:_e,setCullFace:ai,setLineWidth:sn,setPolygonOffset:Nn,setScissorTest:Wn,activeTexture:qn,bindTexture:O,unbindTexture:Xn,compressedTexImage2D:be,compressedTexImage3D:Me,texImage2D:k,texImage3D:tt,pixelStorei:st,getParameter:Q,updateUBOMapping:K,uniformBlockBinding:at,texStorage2D:P,texStorage3D:E,texSubImage2D:ot,texSubImage3D:We,compressedTexSubImage2D:Bt,compressedTexSubImage3D:Gt,scissor:lt,viewport:Z,reset:Et}}function Dv(s,t,e,n,i,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new St,h=new WeakMap,u=new Set,f,d=new WeakMap,m=new Set,y=new FinalizationRegistry(P=>m.delete(P)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(P,E){return g?new OffscreenCanvas(P,E):ur("canvas")}function S(P,E,k){let tt=1,Q=Gt(P);if((Q.width>k||Q.height>k)&&(tt=k/Math.max(Q.width,Q.height)),tt<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){let st=Math.floor(tt*Q.width),lt=Math.floor(tt*Q.height);f===void 0&&(f=x(st,lt));let Z=E?x(st,lt):f;return Z.width=st,Z.height=lt,Z.getContext("2d").drawImage(P,0,0,st,lt),Ft("WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+st+"x"+lt+")."),Z}else return"data"in P&&Ft("WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),P;return P}function w(P){return P.type===xn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:P.generateMipmaps}function b(P){s.generateMipmap(P)}function _(P){return P.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?s.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function v(P,E,k,tt,Q,st=!1){if(P!==null){if(s[P]!==void 0)return s[P];Ft("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let lt;tt&&(lt=t.get("EXT_texture_norm16"),lt||Ft("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Z=E;if(E===s.RED&&(k===s.FLOAT&&(Z=s.R32F),k===s.HALF_FLOAT&&(Z=s.R16F),k===s.UNSIGNED_BYTE&&(Z=s.R8),k===s.UNSIGNED_SHORT&&lt&&(Z=lt.R16_EXT),k===s.SHORT&&lt&&(Z=lt.R16_SNORM_EXT)),E===s.RED_INTEGER&&(k===s.UNSIGNED_BYTE&&(Z=s.R8UI),k===s.UNSIGNED_SHORT&&(Z=s.R16UI),k===s.UNSIGNED_INT&&(Z=s.R32UI),k===s.BYTE&&(Z=s.R8I),k===s.SHORT&&(Z=s.R16I),k===s.INT&&(Z=s.R32I)),E===s.RG&&(k===s.FLOAT&&(Z=s.RG32F),k===s.HALF_FLOAT&&(Z=s.RG16F),k===s.UNSIGNED_BYTE&&(Z=s.RG8),k===s.UNSIGNED_SHORT&&lt&&(Z=lt.RG16_EXT),k===s.SHORT&&lt&&(Z=lt.RG16_SNORM_EXT)),E===s.RG_INTEGER&&(k===s.UNSIGNED_BYTE&&(Z=s.RG8UI),k===s.UNSIGNED_SHORT&&(Z=s.RG16UI),k===s.UNSIGNED_INT&&(Z=s.RG32UI),k===s.BYTE&&(Z=s.RG8I),k===s.SHORT&&(Z=s.RG16I),k===s.INT&&(Z=s.RG32I)),E===s.RGB_INTEGER&&(k===s.UNSIGNED_BYTE&&(Z=s.RGB8UI),k===s.UNSIGNED_SHORT&&(Z=s.RGB16UI),k===s.UNSIGNED_INT&&(Z=s.RGB32UI),k===s.BYTE&&(Z=s.RGB8I),k===s.SHORT&&(Z=s.RGB16I),k===s.INT&&(Z=s.RGB32I)),E===s.RGBA_INTEGER&&(k===s.UNSIGNED_BYTE&&(Z=s.RGBA8UI),k===s.UNSIGNED_SHORT&&(Z=s.RGBA16UI),k===s.UNSIGNED_INT&&(Z=s.RGBA32UI),k===s.BYTE&&(Z=s.RGBA8I),k===s.SHORT&&(Z=s.RGBA16I),k===s.INT&&(Z=s.RGBA32I)),E===s.RGB&&(k===s.UNSIGNED_SHORT&&lt&&(Z=lt.RGB16_EXT),k===s.SHORT&&lt&&(Z=lt.RGB16_SNORM_EXT),k===s.UNSIGNED_INT_5_9_9_9_REV&&(Z=s.RGB9_E5),k===s.UNSIGNED_INT_10F_11F_11F_REV&&(Z=s.R11F_G11F_B10F)),E===s.RGBA){let K=st?na:ne.getTransfer(Q);k===s.FLOAT&&(Z=s.RGBA32F),k===s.HALF_FLOAT&&(Z=s.RGBA16F),k===s.UNSIGNED_BYTE&&(Z=K===ce?s.SRGB8_ALPHA8:s.RGBA8),k===s.UNSIGNED_SHORT&&lt&&(Z=lt.RGBA16_EXT),k===s.SHORT&&lt&&(Z=lt.RGBA16_SNORM_EXT),k===s.UNSIGNED_SHORT_4_4_4_4&&(Z=s.RGBA4),k===s.UNSIGNED_SHORT_5_5_5_1&&(Z=s.RGB5_A1)}return(Z===s.R16F||Z===s.R32F||Z===s.RG16F||Z===s.RG32F||Z===s.RGBA16F||Z===s.RGBA32F)&&t.get("EXT_color_buffer_float"),Z}function p(P,E){let k;return P?E===null||E===Vn||E===ks?k=s.DEPTH24_STENCIL8:E===xn?k=s.DEPTH32F_STENCIL8:E===Tr&&(k=s.DEPTH24_STENCIL8,Ft("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===Vn||E===ks?k=s.DEPTH_COMPONENT24:E===xn?k=s.DEPTH_COMPONENT32F:E===Tr&&(k=s.DEPTH_COMPONENT16),k}function M(P,E){return w(P)===!0||P.isFramebufferTexture&&P.minFilter!==Te&&P.minFilter!==$e?Math.log2(Math.max(E.width,E.height))+1:P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?E.mipmaps.length:1}function A(P){let E=new WeakRef(P);n.get(P).__ref=E,m.add(E),y.register(P,E,E)}function R(P){let E=n.get(P).__ref;E!==void 0&&(m.delete(E),y.unregister(E))}function C(P){L(P.target)}function I(P){U(P.target)}function L(P){P.removeEventListener("dispose",C),R(P),q(P),P.isVideoTexture&&h.delete(P),P.isHTMLTexture&&u.delete(P)}function U(P){P.removeEventListener("dispose",I),R(P),Y(P)}function B(){for(let P of m){let E=P.deref();E!==void 0&&(E.isRenderTarget===!0?U(E):L(E))}m.clear(),u.clear()}function q(P){let E=n.get(P);if(E.__webglInit===void 0)return;let k=P.source,tt=d.get(k);if(tt){let Q=tt[E.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&V(P),Object.keys(tt).length===0&&d.delete(k)}n.remove(P)}function V(P){let E=n.get(P);s.deleteTexture(E.__webglTexture);let k=P.source,tt=d.get(k);delete tt[E.__cacheKey],a.memory.textures--}function Y(P){let E=n.get(P);E.__depthDisposeCallback&&E.__depthDisposeCallback();let k=P.depthTexture;if(k&&k.renderTarget===P&&L(k),P.isWebGLCubeRenderTarget)for(let Q=0;Q<6;Q++){if(Array.isArray(E.__webglFramebuffer[Q]))for(let st=0;st<E.__webglFramebuffer[Q].length;st++)s.deleteFramebuffer(E.__webglFramebuffer[Q][st]);else s.deleteFramebuffer(E.__webglFramebuffer[Q]);E.__webglDepthbuffer&&s.deleteRenderbuffer(E.__webglDepthbuffer[Q])}else{if(Array.isArray(E.__webglFramebuffer))for(let Q=0;Q<E.__webglFramebuffer.length;Q++)s.deleteFramebuffer(E.__webglFramebuffer[Q]);else s.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&s.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&s.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let Q=0;Q<E.__webglColorRenderbuffer.length;Q++)E.__webglColorRenderbuffer[Q]&&s.deleteRenderbuffer(E.__webglColorRenderbuffer[Q]);E.__webglDepthRenderbuffer&&s.deleteRenderbuffer(E.__webglDepthRenderbuffer)}let tt=P.textures;for(let Q=0,st=tt.length;Q<st;Q++){let lt=n.get(tt[Q]);lt.__webglTexture&&(s.deleteTexture(lt.__webglTexture),a.memory.textures--),n.remove(tt[Q])}n.remove(P)}let G=0;function j(){G=0}function rt(){return G}function yt(P){G=P}function qt(){let P=G;return P>=i.maxTextures&&Ft("WebGLTextures: Trying to use "+(P+1)+" texture units while this GPU supports only "+i.maxTextures),G+=1,P}function J(P){let E=[];return E.push(P.wrapS),E.push(P.wrapT),E.push(P.wrapR||0),E.push(P.magFilter),E.push(P.minFilter),E.push(P.anisotropy),E.push(P.internalFormat),E.push(P.format),E.push(P.type),E.push(P.generateMipmaps),E.push(P.mipmapsAutoUpdate),E.push(P.premultiplyAlpha),E.push(P.flipY),E.push(P.unpackAlignment),E.push(P.colorSpace),E.join()}function dt(P,E){let k=n.get(P);if(P.isVideoTexture&&We(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&k.__version!==P.version){let tt=P.image;if(tt===null)Ft("WebGLRenderer: Texture marked for update but no image data found.");else if(tt.complete===!1)Ft("WebGLRenderer: Texture marked for update but image is incomplete");else{Ce(k,P,E);return}}else P.isExternalTexture&&(k.__webglTexture=P.sourceTexture?P.sourceTexture:null);e.bindTexture(s.TEXTURE_2D,k.__webglTexture,s.TEXTURE0+E)}function wt(P,E){let k=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&k.__version!==P.version){Ce(k,P,E);return}else P.isExternalTexture&&(k.__webglTexture=P.sourceTexture?P.sourceTexture:null);e.bindTexture(s.TEXTURE_2D_ARRAY,k.__webglTexture,s.TEXTURE0+E)}function Dt(P,E){let k=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&k.__version!==P.version){Ce(k,P,E);return}e.bindTexture(s.TEXTURE_3D,k.__webglTexture,s.TEXTURE0+E)}function xt(P,E){let k=n.get(P);if(P.version>0&&k.__version!==P.version){Gn(k,P,E);return}e.bindTexture(s.TEXTURE_CUBE_MAP,k.__webglTexture,s.TEXTURE0+E)}let Wt={[Ps]:s.REPEAT,[Si]:s.CLAMP_TO_EDGE,[Po]:s.MIRRORED_REPEAT},ze={[Te]:s.NEAREST,[sl]:s.NEAREST_MIPMAP_NEAREST,[Ch]:s.NEAREST_MIPMAP_LINEAR,[$e]:s.LINEAR,[ed]:s.LINEAR_MIPMAP_NEAREST,[Vi]:s.LINEAR_MIPMAP_LINEAR},Ot={[rd]:s.NEVER,[Bh]:s.ALWAYS,[ad]:s.LESS,[Fh]:s.LEQUAL,[od]:s.EQUAL,[Oh]:s.GEQUAL,[ld]:s.GREATER,[cd]:s.NOTEQUAL};function ue(P,E){let k=E.magFilter,tt=E.minFilter;if(E.type===xn&&E.format!==Ei&&E.format!==Ri&&t.has("OES_texture_float_linear")===!1&&((k!==Te||tt!==Te&&tt!==sl)&&wi("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),k=Te,tt=tt!==Te&&tt!==$e&&E.mipmaps.length>0?sl:Te),s.texParameteri(P,s.TEXTURE_WRAP_S,Wt[E.wrapS]),s.texParameteri(P,s.TEXTURE_WRAP_T,Wt[E.wrapT]),(P===s.TEXTURE_3D||P===s.TEXTURE_2D_ARRAY)&&s.texParameteri(P,s.TEXTURE_WRAP_R,Wt[E.wrapR]),s.texParameteri(P,s.TEXTURE_MAG_FILTER,ze[k]),s.texParameteri(P,s.TEXTURE_MIN_FILTER,ze[tt]),E.compareFunction&&(s.texParameteri(P,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(P,s.TEXTURE_COMPARE_FUNC,Ot[E.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===Te||E.minFilter!==Ch&&E.minFilter!==Vi||E.type===xn&&t.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||n.get(E).__currentAnisotropy){let Q=t.get("EXT_texture_filter_anisotropic");s.texParameterf(P,Q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,i.getMaxAnisotropy())),n.get(E).__currentAnisotropy=E.anisotropy}}}function ye(P,E){let k=!1;P.__webglInit===void 0&&(P.__webglInit=!0,E.addEventListener("dispose",C),A(E));let tt=E.source,Q=d.get(tt);Q===void 0&&(Q={},d.set(tt,Q));let st=J(E);if(st!==P.__cacheKey){Q[st]===void 0&&(Q[st]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,k=!0),Q[st].usedTimes++;let lt=Q[P.__cacheKey];lt!==void 0&&(Q[P.__cacheKey].usedTimes--,lt.usedTimes===0&&V(E)),P.__cacheKey=st,P.__webglTexture=Q[st].texture}return k}function te(P,E,k){return Math.floor(Math.floor(P/k)/E)}function nn(P,E,k,tt){let st=P.updateRanges;if(st.length===0)e.texSubImage2D(s.TEXTURE_2D,0,0,0,E.width,E.height,k,tt,E.data);else{st.sort((Et,N)=>Et.start-N.start);let lt=0;for(let Et=1;Et<st.length;Et++){let N=st[lt],$=st[Et],et=N.start+N.count,it=te($.start,E.width,4),ft=te(N.start,E.width,4);$.start<=et+1&&it===ft&&te($.start+$.count-1,E.width,4)===it?N.count=Math.max(N.count,$.start+$.count-N.start):(++lt,st[lt]=$)}st.length=lt+1;let Z=e.getParameter(s.UNPACK_ROW_LENGTH),K=e.getParameter(s.UNPACK_SKIP_PIXELS),at=e.getParameter(s.UNPACK_SKIP_ROWS);e.pixelStorei(s.UNPACK_ROW_LENGTH,E.width);for(let Et=0,N=st.length;Et<N;Et++){let $=st[Et],et=Math.floor($.start/4),it=Math.ceil($.count/4),ft=et%E.width,pt=Math.floor(et/E.width),kt=it,nt=1;e.pixelStorei(s.UNPACK_SKIP_PIXELS,ft),e.pixelStorei(s.UNPACK_SKIP_ROWS,pt),e.texSubImage2D(s.TEXTURE_2D,0,ft,pt,kt,nt,k,tt,E.data)}P.clearUpdateRanges(),e.pixelStorei(s.UNPACK_ROW_LENGTH,Z),e.pixelStorei(s.UNPACK_SKIP_PIXELS,K),e.pixelStorei(s.UNPACK_SKIP_ROWS,at)}}function Ce(P,E,k){let tt=s.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(tt=s.TEXTURE_2D_ARRAY),E.isData3DTexture&&(tt=s.TEXTURE_3D);let Q=ye(P,E),st=E.source;e.bindTexture(tt,P.__webglTexture,s.TEXTURE0+k);let lt=n.get(st);if(st.version!==lt.__version||Q===!0){if(e.activeTexture(s.TEXTURE0+k),(typeof ImageBitmap<"u"&&E.image instanceof ImageBitmap)===!1){let nt=ne.getPrimaries(ne.workingColorSpace),$t=E.colorSpace===Gi?null:ne.getPrimaries(E.colorSpace),Pt=E.colorSpace===Gi||nt===$t?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,E.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Pt)}e.pixelStorei(s.UNPACK_ALIGNMENT,E.unpackAlignment);let K=S(E.image,!1,i.maxTextureSize);K=Bt(E,K);let at=r.convert(E.format,E.colorSpace),Et=r.convert(E.type),N=v(E.internalFormat,at,Et,E.normalized,E.colorSpace,E.isVideoTexture);ue(tt,E);let $,et=E.mipmaps,it=E.isVideoTexture!==!0,ft=lt.__version===void 0||Q===!0,pt=st.dataReady,kt=M(E,K);if(E.isDepthTexture)N=p(E.format===Ri,E.type),ft&&(it?e.texStorage2D(s.TEXTURE_2D,1,N,K.width,K.height):e.texImage2D(s.TEXTURE_2D,0,N,K.width,K.height,0,at,Et,null));else if(E.isDataTexture)if(et.length>0){it&&ft&&e.texStorage2D(s.TEXTURE_2D,kt,N,et[0].width,et[0].height);for(let nt=0,$t=et.length;nt<$t;nt++)$=et[nt],it?pt&&e.texSubImage2D(s.TEXTURE_2D,nt,0,0,$.width,$.height,at,Et,$.data):e.texImage2D(s.TEXTURE_2D,nt,N,$.width,$.height,0,at,Et,$.data);E.generateMipmaps=!1}else it?(ft&&e.texStorage2D(s.TEXTURE_2D,kt,N,K.width,K.height),pt&&nn(E,K,at,Et)):e.texImage2D(s.TEXTURE_2D,0,N,K.width,K.height,0,at,Et,K.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){it&&ft&&e.texStorage3D(s.TEXTURE_2D_ARRAY,kt,N,et[0].width,et[0].height,K.depth);for(let nt=0,$t=et.length;nt<$t;nt++)if($=et[nt],E.format!==ti)if(at!==null)if(it){if(pt)if(E.layerUpdates.size>0){let Pt=Xh($.width,$.height,E.format,E.type);for(let mt of E.layerUpdates){let Yt=$.data.subarray(mt*Pt/$.data.BYTES_PER_ELEMENT,(mt+1)*Pt/$.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,nt,0,0,mt,$.width,$.height,1,at,Yt)}}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,nt,0,0,0,$.width,$.height,K.depth,at,$.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,nt,N,$.width,$.height,K.depth,0,$.data,0,0);else Ft("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else it?pt&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,nt,0,0,0,$.width,$.height,K.depth,at,Et,$.data):e.texImage3D(s.TEXTURE_2D_ARRAY,nt,N,$.width,$.height,K.depth,0,at,Et,$.data);E.layerUpdates.size>0&&E.clearLayerUpdates()}else{it&&ft&&e.texStorage2D(s.TEXTURE_2D,kt,N,et[0].width,et[0].height);for(let nt=0,$t=et.length;nt<$t;nt++)$=et[nt],E.format!==ti?at!==null?it?pt&&e.compressedTexSubImage2D(s.TEXTURE_2D,nt,0,0,$.width,$.height,at,$.data):e.compressedTexImage2D(s.TEXTURE_2D,nt,N,$.width,$.height,0,$.data):Ft("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):it?pt&&e.texSubImage2D(s.TEXTURE_2D,nt,0,0,$.width,$.height,at,Et,$.data):e.texImage2D(s.TEXTURE_2D,nt,N,$.width,$.height,0,at,Et,$.data)}else if(E.isDataArrayTexture)if(it){if(ft&&e.texStorage3D(s.TEXTURE_2D_ARRAY,kt,N,K.width,K.height,K.depth),pt)if(E.layerUpdates.size>0){let nt=Xh(K.width,K.height,E.format,E.type);for(let $t of E.layerUpdates){let Pt=K.data.subarray($t*nt/K.data.BYTES_PER_ELEMENT,($t+1)*nt/K.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,$t,K.width,K.height,1,at,Et,Pt)}E.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,K.width,K.height,K.depth,at,Et,K.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,N,K.width,K.height,K.depth,0,at,Et,K.data);else if(E.isData3DTexture)it?(ft&&e.texStorage3D(s.TEXTURE_3D,kt,N,K.width,K.height,K.depth),pt&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,K.width,K.height,K.depth,at,Et,K.data)):e.texImage3D(s.TEXTURE_3D,0,N,K.width,K.height,K.depth,0,at,Et,K.data);else if(E.isFramebufferTexture){if(ft)if(it)e.texStorage2D(s.TEXTURE_2D,kt,N,K.width,K.height);else{let nt=K.width,$t=K.height;for(let Pt=0;Pt<kt;Pt++)e.texImage2D(s.TEXTURE_2D,Pt,N,nt,$t,0,at,Et,null),nt>>=1,$t>>=1}}else if(E.isHTMLTexture){if(typeof s.texElementSubImage2D=="function"){let nt=s.canvas;if(nt.getAttribute("content")!=="drawable"&&nt.setAttribute("content","drawable"),K.hasAttribute("drawable")||K.setAttribute("drawable",""),K.parentNode!==nt){nt.appendChild(K),u.add(E),nt.onpaint=Yt=>{let He=Yt.changedElements;for(let oi of u)He.includes(oi.image)&&(oi.needsUpdate=!0)},nt.requestPaint();return}let $t;try{$t=nt.getElementImageDefaultSize(K)}catch(Yt){if(Yt.name!=="InvalidStateError")throw Yt;nt.requestPaint();return}let Pt=Math.ceil($t.width),mt=Math.ceil($t.height);if(Pt===0||mt===0)return;(ft||P.__width!==Pt||P.__height!==mt)&&(e.texImage2D(s.TEXTURE_2D,0,s.RGBA8,Pt,mt,0,s.RGBA,s.UNSIGNED_BYTE,null),P.__width=Pt,P.__height=mt),s.texElementSubImage2D(s.TEXTURE_2D,0,0,0,K,{width:Pt,height:mt}),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(et.length>0){if(it&&ft){let nt=Gt(et[0]);e.texStorage2D(s.TEXTURE_2D,kt,N,nt.width,nt.height)}for(let nt=0,$t=et.length;nt<$t;nt++)$=et[nt],it?pt&&e.texSubImage2D(s.TEXTURE_2D,nt,0,0,at,Et,$):e.texImage2D(s.TEXTURE_2D,nt,N,at,Et,$);E.generateMipmaps=!1}else if(it){if(ft){let nt=Gt(K);e.texStorage2D(s.TEXTURE_2D,kt,N,nt.width,nt.height)}pt&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,at,Et,K)}else e.texImage2D(s.TEXTURE_2D,0,N,at,Et,K);w(E)&&E.mipmapsAutoUpdate===!0&&b(tt),lt.__version=st.version,E.onUpdate&&E.onUpdate(E)}P.__version=E.version}function Gn(P,E,k){if(E.image.length!==6)return;let tt=ye(P,E),Q=E.source;e.bindTexture(s.TEXTURE_CUBE_MAP,P.__webglTexture,s.TEXTURE0+k);let st=n.get(Q);if(Q.version!==st.__version||tt===!0){e.activeTexture(s.TEXTURE0+k);let lt=ne.getPrimaries(ne.workingColorSpace),Z=E.colorSpace===Gi?null:ne.getPrimaries(E.colorSpace),K=E.colorSpace===Gi||lt===Z?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,E.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),e.pixelStorei(s.UNPACK_ALIGNMENT,E.unpackAlignment),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,K);let at=E.isCompressedTexture||E.image[0].isCompressedTexture,Et=E.image[0]&&E.image[0].isDataTexture,N=[];for(let mt=0;mt<6;mt++)!at&&!Et?N[mt]=S(E.image[mt],!0,i.maxCubemapSize):N[mt]=Et?E.image[mt].image:E.image[mt],N[mt]=Bt(E,N[mt]);let $=N[0],et=r.convert(E.format,E.colorSpace),it=r.convert(E.type),ft=v(E.internalFormat,et,it,E.normalized,E.colorSpace),pt=E.isVideoTexture!==!0,kt=st.__version===void 0||tt===!0,nt=Q.dataReady,$t=M(E,$);ue(s.TEXTURE_CUBE_MAP,E);let Pt;if(E.isDepthTexture){if(ft=p(E.format===Ri,E.type),kt)if(pt)e.texStorage2D(s.TEXTURE_CUBE_MAP,1,ft,$.width,$.height);else for(let mt=0;mt<6;mt++)e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+mt,0,ft,$.width,$.height,0,et,it,null)}else if(at){pt&&kt&&e.texStorage2D(s.TEXTURE_CUBE_MAP,$t,ft,$.width,$.height);for(let mt=0;mt<6;mt++){Pt=N[mt].mipmaps;for(let Yt=0;Yt<Pt.length;Yt++){let He=Pt[Yt];E.format!==ti?et!==null?pt?nt&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+mt,Yt,0,0,He.width,He.height,et,He.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+mt,Yt,ft,He.width,He.height,0,He.data):Ft("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):pt?nt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+mt,Yt,0,0,He.width,He.height,et,it,He.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+mt,Yt,ft,He.width,He.height,0,et,it,He.data)}}}else{if(Pt=E.mipmaps,pt&&kt){Pt.length>0&&$t++;let mt=Gt(N[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,$t,ft,mt.width,mt.height)}for(let mt=0;mt<6;mt++)if(Et){pt?nt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+mt,0,0,0,N[mt].width,N[mt].height,et,it,N[mt].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+mt,0,ft,N[mt].width,N[mt].height,0,et,it,N[mt].data);for(let Yt=0;Yt<Pt.length;Yt++){let oi=Pt[Yt].image[mt].image;pt?nt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+mt,Yt+1,0,0,oi.width,oi.height,et,it,oi.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+mt,Yt+1,ft,oi.width,oi.height,0,et,it,oi.data)}}else{pt?nt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+mt,0,0,0,et,it,N[mt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+mt,0,ft,et,it,N[mt]);for(let Yt=0;Yt<Pt.length;Yt++){let He=Pt[Yt];pt?nt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+mt,Yt+1,0,0,et,it,He.image[mt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+mt,Yt+1,ft,et,it,He.image[mt])}}}w(E)&&E.mipmapsAutoUpdate===!0&&b(s.TEXTURE_CUBE_MAP),st.__version=Q.version,E.onUpdate&&E.onUpdate(E)}P.__version=E.version}function _e(P,E,k,tt,Q,st){let lt=r.convert(k.format,k.colorSpace),Z=r.convert(k.type),K=v(k.internalFormat,lt,Z,k.normalized,k.colorSpace),at=n.get(E),Et=n.get(k);if(Et.__renderTarget=E,!at.__hasExternalTextures){let N=Math.max(1,E.width>>st),$=Math.max(1,E.height>>st);Q===s.TEXTURE_3D||Q===s.TEXTURE_2D_ARRAY?e.texImage3D(Q,st,K,N,$,E.depth,0,lt,Z,null):e.texImage2D(Q,st,K,N,$,0,lt,Z,null)}e.bindFramebuffer(s.FRAMEBUFFER,P),ot(E)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,tt,Q,Et.__webglTexture,0,Me(E)):(Q===s.TEXTURE_2D||Q>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,tt,Q,Et.__webglTexture,st),e.bindFramebuffer(s.FRAMEBUFFER,null)}function ai(P,E,k){if(s.bindRenderbuffer(s.RENDERBUFFER,P),E.depthBuffer){let tt=E.depthTexture,Q=tt&&tt.isDepthTexture?tt.type:null,st=p(E.stencilBuffer,Q),lt=E.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;ot(E)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Me(E),st,E.width,E.height):k?s.renderbufferStorageMultisample(s.RENDERBUFFER,Me(E),st,E.width,E.height):s.renderbufferStorage(s.RENDERBUFFER,st,E.width,E.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,lt,s.RENDERBUFFER,P)}else{let tt=E.textures;for(let Q=0;Q<tt.length;Q++){let st=tt[Q],lt=r.convert(st.format,st.colorSpace),Z=r.convert(st.type),K=v(st.internalFormat,lt,Z,st.normalized,st.colorSpace);ot(E)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Me(E),K,E.width,E.height):k?s.renderbufferStorageMultisample(s.RENDERBUFFER,Me(E),K,E.width,E.height):s.renderbufferStorage(s.RENDERBUFFER,K,E.width,E.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function sn(P,E,k){let tt=E.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(s.FRAMEBUFFER,P),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let Q=n.get(E.depthTexture);Q.__renderTarget=E;let st=tt?E.depthTexture.image[0]:E.depthTexture.image;(!Q.__webglTexture||st.width!==E.width||st.height!==E.height)&&(st.width=E.width,st.height=E.height,E.depthTexture.needsUpdate=!0),tt?xt(E.depthTexture,0):dt(E.depthTexture,0);let lt=Q.__webglTexture,Z=Me(E),K=tt?s.TEXTURE_CUBE_MAP_POSITIVE_X+k:s.TEXTURE_2D,at=E.depthTexture.format===Ri?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(E.depthTexture.format===Ei)ot(E)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,at,K,lt,0,Z):s.framebufferTexture2D(s.FRAMEBUFFER,at,K,lt,0);else if(E.depthTexture.format===Ri)ot(E)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,at,K,lt,0,Z):s.framebufferTexture2D(s.FRAMEBUFFER,at,K,lt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Nn(P){let E=n.get(P),k=P.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==P.depthTexture){let tt=P.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),tt){let Q=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,tt.removeEventListener("dispose",Q)};tt.addEventListener("dispose",Q),E.__depthDisposeCallback=Q}E.__boundDepthTexture=tt}if(P.depthTexture&&!E.__autoAllocateDepthBuffer)if(k)for(let tt=0;tt<6;tt++)sn(E.__webglFramebuffer[tt],P,tt);else P.texture.mipmaps.length>0?sn(E.__webglFramebuffer[0],P,0):sn(E.__webglFramebuffer,P,0);else if(k){E.__webglDepthbuffer=[];for(let tt=0;tt<6;tt++)if(e.bindFramebuffer(s.FRAMEBUFFER,E.__webglFramebuffer[tt]),E.__webglDepthbuffer[tt]===void 0)E.__webglDepthbuffer[tt]=s.createRenderbuffer(),ai(E.__webglDepthbuffer[tt],P,!1);else{let Q=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,st=E.__webglDepthbuffer[tt];s.bindRenderbuffer(s.RENDERBUFFER,st),s.framebufferRenderbuffer(s.FRAMEBUFFER,Q,s.RENDERBUFFER,st)}}else if(P.texture.mipmaps.length>0?e.bindFramebuffer(s.FRAMEBUFFER,E.__webglFramebuffer[0]):e.bindFramebuffer(s.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=s.createRenderbuffer(),ai(E.__webglDepthbuffer,P,!1);else{let Q=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,st=E.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,st),s.framebufferRenderbuffer(s.FRAMEBUFFER,Q,s.RENDERBUFFER,st)}e.bindFramebuffer(s.FRAMEBUFFER,null)}function Wn(P,E,k){let tt=n.get(P);E!==void 0&&_e(tt.__webglFramebuffer,P,P.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),k!==void 0&&Nn(P)}function qn(P){let E=P.texture,k=n.get(P),tt=n.get(E);P.addEventListener("dispose",I),A(P);let Q=P.textures,st=P.isWebGLCubeRenderTarget===!0,lt=Q.length>1;if(lt||(tt.__webglTexture===void 0&&(tt.__webglTexture=s.createTexture()),tt.__version=E.version,a.memory.textures++),st){k.__webglFramebuffer=[];for(let Z=0;Z<6;Z++)if(E.mipmaps.length>0){k.__webglFramebuffer[Z]=[];for(let K=0;K<E.mipmaps.length;K++)k.__webglFramebuffer[Z][K]=s.createFramebuffer()}else k.__webglFramebuffer[Z]=s.createFramebuffer()}else{if(E.mipmaps.length>0){k.__webglFramebuffer=[];for(let Z=0;Z<E.mipmaps.length;Z++)k.__webglFramebuffer[Z]=s.createFramebuffer()}else k.__webglFramebuffer=s.createFramebuffer();if(lt)for(let Z=0,K=Q.length;Z<K;Z++){let at=n.get(Q[Z]);at.__webglTexture===void 0&&(at.__webglTexture=s.createTexture(),a.memory.textures++)}if(P.samples>0&&ot(P)===!1){k.__webglMultisampledFramebuffer=s.createFramebuffer(),k.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,k.__webglMultisampledFramebuffer);for(let Z=0;Z<Q.length;Z++){let K=Q[Z];k.__webglColorRenderbuffer[Z]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,k.__webglColorRenderbuffer[Z]);let at=r.convert(K.format,K.colorSpace),Et=r.convert(K.type),N=v(K.internalFormat,at,Et,K.normalized,K.colorSpace,P.isXRRenderTarget===!0),$=Me(P);s.renderbufferStorageMultisample(s.RENDERBUFFER,$,N,P.width,P.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Z,s.RENDERBUFFER,k.__webglColorRenderbuffer[Z])}s.bindRenderbuffer(s.RENDERBUFFER,null),P.depthBuffer&&(k.__webglDepthRenderbuffer=s.createRenderbuffer(),ai(k.__webglDepthRenderbuffer,P,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(st){e.bindTexture(s.TEXTURE_CUBE_MAP,tt.__webglTexture),ue(s.TEXTURE_CUBE_MAP,E);for(let Z=0;Z<6;Z++)if(E.mipmaps.length>0)for(let K=0;K<E.mipmaps.length;K++)_e(k.__webglFramebuffer[Z][K],P,E,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+Z,K);else _e(k.__webglFramebuffer[Z],P,E,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0);w(E)?b(s.TEXTURE_CUBE_MAP):E.mipmaps.length>0&&s.texParameteri(s.TEXTURE_CUBE_MAP,s.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),e.unbindTexture()}else if(lt){for(let Z=0,K=Q.length;Z<K;Z++){let at=Q[Z],Et=n.get(at),N=s.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(N=P.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(N,Et.__webglTexture),ue(N,at),_e(k.__webglFramebuffer,P,at,s.COLOR_ATTACHMENT0+Z,N,0),w(at)&&b(N)}e.unbindTexture()}else{let Z=s.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(Z=P.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(Z,tt.__webglTexture),ue(Z,E),E.mipmaps.length>0)for(let K=0;K<E.mipmaps.length;K++)_e(k.__webglFramebuffer[K],P,E,s.COLOR_ATTACHMENT0,Z,K);else _e(k.__webglFramebuffer,P,E,s.COLOR_ATTACHMENT0,Z,0);w(E)?b(Z):E.mipmaps.length>0&&s.texParameteri(Z,s.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),e.unbindTexture()}P.depthBuffer&&Nn(P)}function O(P){let E=P.textures;for(let k=0,tt=E.length;k<tt;k++){let Q=E[k];if(w(Q)&&Q.mipmapsAutoUpdate===!0){let st=_(P),lt=n.get(Q).__webglTexture;e.bindTexture(st,lt),b(st),e.unbindTexture()}}}let Xn=[];function be(P){if(P.samples>0){if(ot(P)===!1){let E=P.textures,k=P.width,tt=P.height,Q=s.COLOR_BUFFER_BIT,st=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,lt=n.get(P),Z=E.length>1;if(Z)for(let at=0;at<E.length;at++)e.bindFramebuffer(s.FRAMEBUFFER,lt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+at,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,lt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+at,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,lt.__webglMultisampledFramebuffer),P.texture.mipmaps.length>0?e.bindFramebuffer(s.DRAW_FRAMEBUFFER,lt.__webglFramebuffer[0]):e.bindFramebuffer(s.DRAW_FRAMEBUFFER,lt.__webglFramebuffer);for(let at=0;at<E.length;at++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(Q|=s.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(Q|=s.STENCIL_BUFFER_BIT)),Z){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,lt.__webglColorRenderbuffer[at]);let Et=n.get(E[at]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,Et,0)}s.blitFramebuffer(0,0,k,tt,0,0,k,tt,Q,s.NEAREST),l===!0&&(Xn.length=0,Xn.push(s.COLOR_ATTACHMENT0+at),P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&Xn.push(st),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,Xn))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),Z)for(let at=0;at<E.length;at++){e.bindFramebuffer(s.FRAMEBUFFER,lt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+at,s.RENDERBUFFER,lt.__webglColorRenderbuffer[at]);let Et=n.get(E[at]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,lt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+at,s.TEXTURE_2D,Et,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,lt.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&l){let E=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[E])}}}function Me(P){return Math.min(i.maxSamples,P.samples)}function ot(P){let E=n.get(P);return P.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function We(P){let E=a.render.frame;h.get(P)!==E&&(h.set(P,E),P.update())}function Bt(P,E){let k=P.colorSpace,tt=P.format,Q=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||k!==Qi&&k!==Gi&&(ne.getTransfer(k)===ce?(tt!==ti||Q!==Pn)&&Ft("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):zt("WebGLTextures: Unsupported texture color space:",k)),E}function Gt(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(c.width=P.naturalWidth||P.width,c.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(c.width=P.displayWidth,c.height=P.displayHeight):(c.width=P.width,c.height=P.height),c}this.allocateTextureUnit=qt,this.resetTextureUnits=j,this.getTextureUnits=rt,this.setTextureUnits=yt,this.setTexture2D=dt,this.setTexture2DArray=wt,this.setTexture3D=Dt,this.setTextureCube=xt,this.rebindTextures=Wn,this.setupRenderTarget=qn,this.updateRenderTargetMipmap=O,this.updateMultisampleRenderTarget=be,this.setupDepthRenderbuffer=Nn,this.setupFrameBufferTexture=_e,this.useMultisampledRTT=ot,this.dispose=B}function Nv(s,t){function e(n,i=Gi){let r,a=ne.getTransfer(i);if(n===Pn)return s.UNSIGNED_BYTE;if(n===al)return s.UNSIGNED_SHORT_4_4_4_4;if(n===ol)return s.UNSIGNED_SHORT_5_5_5_1;if(n===Lh)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===Dh)return s.UNSIGNED_INT_10F_11F_11F_REV;if(n===Ph)return s.BYTE;if(n===Ih)return s.SHORT;if(n===Tr)return s.UNSIGNED_SHORT;if(n===rl)return s.INT;if(n===Vn)return s.UNSIGNED_INT;if(n===xn)return s.FLOAT;if(n===In)return s.HALF_FLOAT;if(n===Nh)return s.ALPHA;if(n===Uh)return s.RGB;if(n===ti)return s.RGBA;if(n===Ei)return s.DEPTH_COMPONENT;if(n===Ri)return s.DEPTH_STENCIL;if(n===ll)return s.RED;if(n===cl)return s.RED_INTEGER;if(n===Ci)return s.RG;if(n===hl)return s.RG_INTEGER;if(n===ul)return s.RGBA_INTEGER;if(n===_a||n===ba||n===Ma||n===Sa)if(a===ce)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===_a)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ba)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ma)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Sa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===_a)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ba)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ma)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Sa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===fl||n===dl||n===pl||n===ml)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===fl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===dl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===pl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===ml)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===gl||n===xl||n===vl||n===yl||n===_l||n===wa||n===bl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===gl||n===xl)return a===ce?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===vl)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===yl)return r.COMPRESSED_R11_EAC;if(n===_l)return r.COMPRESSED_SIGNED_R11_EAC;if(n===wa)return r.COMPRESSED_RG11_EAC;if(n===bl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Ml||n===Sl||n===wl||n===El||n===Tl||n===Al||n===Rl||n===Cl||n===Pl||n===Il||n===Ll||n===Dl||n===Nl||n===Ul)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Ml)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Sl)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===wl)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===El)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Tl)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Al)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Rl)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Cl)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Pl)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Il)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ll)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Dl)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Nl)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Ul)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Fl||n===Ol||n===Bl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Fl)return a===ce?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ol)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Bl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===kl||n===zl||n===Ea||n===Hl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===kl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===zl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ea)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Hl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ks?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:e}}var Uv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Fv=`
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

}`,nu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new ha(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Le({vertexShader:Uv,fragmentShader:Fv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Qt(new Ae(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},iu=class extends Ti{constructor(t,e){super();let n=this,i=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,f=null,d=null,m=null,y=typeof XRWebGLBinding<"u",g=new nu,x={},S=e.getContextAttributes(),w=null,b=null,_=[],v=[],p=new St,M=null,A=null,R=new Xe;R.viewport=new Xt;let C=new Xe;C.viewport=new Xt;let I=[R,C],L=new il,U=null,B=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let dt=_[J];return dt===void 0&&(dt=new pr,_[J]=dt),dt.getTargetRaySpace()},this.getControllerGrip=function(J){let dt=_[J];return dt===void 0&&(dt=new pr,_[J]=dt),dt.getGripSpace()},this.getHand=function(J){let dt=_[J];return dt===void 0&&(dt=new pr,_[J]=dt),dt.getHandSpace()};function q(J){let dt=v.indexOf(J.inputSource);if(dt===-1)return;let wt=_[dt];wt!==void 0&&(wt.update(J.inputSource,J.frame,c||a),wt.dispatchEvent({type:J.type,data:J.inputSource}))}function V(){i.removeEventListener("select",q),i.removeEventListener("selectstart",q),i.removeEventListener("selectend",q),i.removeEventListener("squeeze",q),i.removeEventListener("squeezestart",q),i.removeEventListener("squeezeend",q),i.removeEventListener("end",V),i.removeEventListener("inputsourceschange",Y);for(let J=0;J<_.length;J++){let dt=v[J];dt!==null&&(v[J]=null,_[J].disconnect(dt))}U=null,B=null,g.reset();for(let J in x)delete x[J];if(t.setRenderTarget(w),d=null,f=null,u=null,i=null,b=null,qt.stop(),n.isPresenting=!1,t.setPixelRatio(M),t.setSize(p.width,p.height,!1),A!==null){let J=A.camera;J.fov=A.fov,J.zoom=A.zoom,J.updateProjectionMatrix(),A=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){r=J,n.isPresenting===!0&&Ft("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){o=J,n.isPresenting===!0&&Ft("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(J){c=J},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&y&&(u=new XRWebGLBinding(i,e)),u},this.getFrame=function(){return m},this.getSession=function(){return i},this.setSession=async function(J){if(i=J,i!==null){if(w=t.getRenderTarget(),i.addEventListener("select",q),i.addEventListener("selectstart",q),i.addEventListener("selectend",q),i.addEventListener("squeeze",q),i.addEventListener("squeezestart",q),i.addEventListener("squeezeend",q),i.addEventListener("end",V),i.addEventListener("inputsourceschange",Y),S.xrCompatible!==!0&&await e.makeXRCompatible(),M=t.getPixelRatio(),t.getSize(p),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let wt=null,Dt=null,xt=null;S.depth&&(xt=S.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,wt=S.stencil?Ri:Ei,Dt=S.stencil?ks:Vn);let Wt={colorFormat:e.RGBA8,depthFormat:xt,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(Wt),i.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),b=new Ie(f.textureWidth,f.textureHeight,{format:ti,type:Pn,depthTexture:new pi(f.textureWidth,f.textureHeight,Dt,void 0,void 0,void 0,void 0,void 0,void 0,wt),stencilBuffer:S.stencil,colorSpace:t.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let wt={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(i,e,wt),i.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),b=new Ie(d.framebufferWidth,d.framebufferHeight,{format:ti,type:Pn,colorSpace:t.outputColorSpace,stencilBuffer:S.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await i.requestReferenceSpace(o),qt.setContext(i),qt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function Y(J){for(let dt=0;dt<J.removed.length;dt++){let wt=J.removed[dt],Dt=v.indexOf(wt);Dt>=0&&(v[Dt]=null,_[Dt].disconnect(wt))}for(let dt=0;dt<J.added.length;dt++){let wt=J.added[dt],Dt=v.indexOf(wt);if(Dt===-1){for(let Wt=0;Wt<_.length;Wt++)if(Wt>=v.length){v.push(wt),Dt=Wt;break}else if(v[Wt]===null){v[Wt]=wt,Dt=Wt;break}if(Dt===-1)break}let xt=_[Dt];xt&&xt.connect(wt)}}function G(J,dt){dt===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(dt.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(i===null)return;let dt=J.near,wt=J.far;g.texture!==null&&(g.depthNear>0&&(dt=g.depthNear),g.depthFar>0&&(wt=g.depthFar)),L.near=C.near=R.near=dt,L.far=C.far=R.far=wt,(U!==L.near||B!==L.far)&&(i.updateRenderState({depthNear:L.near,depthFar:L.far}),U=L.near,B=L.far),L.layers.mask=J.layers.mask|6,R.layers.mask=L.layers.mask&-5,C.layers.mask=L.layers.mask&-3;let Dt=J.parent,xt=L.cameras;G(L,Dt);for(let Wt=0;Wt<xt.length;Wt++)G(xt[Wt],Dt);L.projectionMatrix.copy(R.projectionMatrix),L.projectionMatrixInverse.copy(R.projectionMatrixInverse),A===null&&J.isPerspectiveCamera&&(A={camera:J,fov:J.fov,zoom:J.zoom}),j(J,L,Dt)};function j(J,dt,wt){wt===null?J.matrix.copy(dt.matrixWorld):(J.matrix.copy(wt.matrixWorld),J.matrix.invert(),J.matrix.multiply(dt.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(dt.projectionMatrix),J.projectionMatrixInverse.copy(dt.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=Lo*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return L},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(J){l=J,f!==null&&(f.fixedFoveation=J),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=J)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(L)},this.getCameraTexture=function(J){return x[J]};let rt=null;function yt(J,dt){if(h=dt.getViewerPose(c||a),m=dt,h!==null){let wt=h.views;d!==null&&(t.setRenderTargetFramebuffer(b,d.framebuffer),t.setRenderTarget(b));let Dt=!1;wt.length!==L.cameras.length&&(L.cameras.length=0,Dt=!0);for(let Ot=0;Ot<wt.length;Ot++){let ue=wt[Ot],ye=null;if(d!==null)ye=d.getViewport(ue);else{let nn=u.getViewSubImage(f,ue);ye=nn.viewport,Ot===0&&(t.setRenderTargetTextures(b,nn.colorTexture,nn.depthStencilTexture),t.setRenderTarget(b))}let te=I[Ot];te===void 0&&(te=new Xe,te.layers.enable(Ot),te.viewport=new Xt,I[Ot]=te),te.matrix.fromArray(ue.transform.matrix),te.matrix.decompose(te.position,te.quaternion,te.scale),te.projectionMatrix.fromArray(ue.projectionMatrix),te.projectionMatrixInverse.copy(te.projectionMatrix).invert(),te.viewport.set(ye.x,ye.y,ye.width,ye.height),Ot===0&&(L.matrix.copy(te.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale)),Dt===!0&&L.cameras.push(te)}let xt=i.enabledFeatures;if(xt&&xt.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&y){u=n.getBinding();let Ot=u.getDepthInformation(wt[0]);Ot&&Ot.isValid&&Ot.texture&&g.init(Ot,i.renderState)}if(xt&&xt.includes("camera-access")&&y){t.state.unbindTexture(),u=n.getBinding();for(let Ot=0;Ot<wt.length;Ot++){let ue=wt[Ot].camera;if(ue){let ye=x[ue];ye||(ye=new ha,x[ue]=ye);let te=u.getCameraImage(ue);ye.sourceTexture=te}}}}for(let wt=0;wt<_.length;wt++){let Dt=v[wt],xt=_[wt];Dt!==null&&xt!==void 0&&xt.update(Dt,dt,c||a)}rt&&rt(J,dt),dt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:dt}),m=null}let qt=new zd;qt.setAnimationLoop(yt),this.setAnimationLoop=function(J){rt=J},this.dispose=function(){}}},Ov=new Ut,Kd=new Vt;Kd.set(-1,0,0,0,1,0,0,0,1);function Bv(s,t){function e(g,x){g.matrixAutoUpdate===!0&&g.updateMatrix(),x.value.copy(g.matrix)}function n(g,x){x.color.getRGB(g.fogColor.value,Gh(s)),x.isFog?(g.fogNear.value=x.near,g.fogFar.value=x.far):x.isFogExp2&&(g.fogDensity.value=x.density)}function i(g,x,S,w,b){x.isNodeMaterial?x.uniformsNeedUpdate=!1:x.isMeshBasicMaterial?r(g,x):x.isMeshLambertMaterial?(r(g,x),x.envMap&&(g.envMapIntensity.value=x.envMapIntensity)):x.isMeshToonMaterial?(r(g,x),u(g,x)):x.isMeshPhongMaterial?(r(g,x),h(g,x),x.envMap&&(g.envMapIntensity.value=x.envMapIntensity)):x.isMeshStandardMaterial?(r(g,x),f(g,x),x.isMeshPhysicalMaterial&&d(g,x,b)):x.isMeshMatcapMaterial?(r(g,x),m(g,x)):x.isMeshDepthMaterial?r(g,x):x.isMeshDistanceMaterial?(r(g,x),y(g,x)):x.isMeshNormalMaterial?r(g,x):x.isLineBasicMaterial?(a(g,x),x.isLineDashedMaterial&&o(g,x)):x.isPointsMaterial?l(g,x,S,w):x.isSpriteMaterial?c(g,x):x.isShadowMaterial?(g.color.value.copy(x.color),g.opacity.value=x.opacity):x.isShaderMaterial&&(x.uniformsNeedUpdate=!1)}function r(g,x){g.opacity.value=x.opacity,x.color&&g.diffuse.value.copy(x.color),x.emissive&&g.emissive.value.copy(x.emissive).multiplyScalar(x.emissiveIntensity),x.map&&(g.map.value=x.map,e(x.map,g.mapTransform)),x.alphaMap&&(g.alphaMap.value=x.alphaMap,e(x.alphaMap,g.alphaMapTransform)),x.bumpMap&&(g.bumpMap.value=x.bumpMap,e(x.bumpMap,g.bumpMapTransform),g.bumpScale.value=x.bumpScale,x.side===rn&&(g.bumpScale.value*=-1)),x.normalMap&&(g.normalMap.value=x.normalMap,e(x.normalMap,g.normalMapTransform),g.normalScale.value.copy(x.normalScale),x.side===rn&&g.normalScale.value.negate()),x.displacementMap&&(g.displacementMap.value=x.displacementMap,e(x.displacementMap,g.displacementMapTransform),g.displacementScale.value=x.displacementScale,g.displacementBias.value=x.displacementBias),x.emissiveMap&&(g.emissiveMap.value=x.emissiveMap,e(x.emissiveMap,g.emissiveMapTransform)),x.specularMap&&(g.specularMap.value=x.specularMap,e(x.specularMap,g.specularMapTransform)),x.alphaTest>0&&(g.alphaTest.value=x.alphaTest);let S=t.get(x),w=S.envMap,b=S.envMapRotation;w&&(g.envMap.value=w,g.envMapRotation.value.setFromMatrix4(Ov.makeRotationFromEuler(b)).transpose(),w.isCubeTexture&&w.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(Kd),g.reflectivity.value=x.reflectivity,g.ior.value=x.ior,g.refractionRatio.value=x.refractionRatio),x.lightMap&&(g.lightMap.value=x.lightMap,g.lightMapIntensity.value=x.lightMapIntensity,e(x.lightMap,g.lightMapTransform)),x.aoMap&&(g.aoMap.value=x.aoMap,g.aoMapIntensity.value=x.aoMapIntensity,e(x.aoMap,g.aoMapTransform))}function a(g,x){g.diffuse.value.copy(x.color),g.opacity.value=x.opacity,x.map&&(g.map.value=x.map,e(x.map,g.mapTransform))}function o(g,x){g.dashSize.value=x.dashSize,g.totalSize.value=x.dashSize+x.gapSize,g.scale.value=x.scale}function l(g,x,S,w){g.diffuse.value.copy(x.color),g.opacity.value=x.opacity,g.size.value=x.size*S,g.scale.value=w*.5,x.map&&(g.map.value=x.map,e(x.map,g.uvTransform)),x.alphaMap&&(g.alphaMap.value=x.alphaMap,e(x.alphaMap,g.alphaMapTransform)),x.alphaTest>0&&(g.alphaTest.value=x.alphaTest)}function c(g,x){g.diffuse.value.copy(x.color),g.opacity.value=x.opacity,g.rotation.value=x.rotation,x.map&&(g.map.value=x.map,e(x.map,g.mapTransform)),x.alphaMap&&(g.alphaMap.value=x.alphaMap,e(x.alphaMap,g.alphaMapTransform)),x.alphaTest>0&&(g.alphaTest.value=x.alphaTest)}function h(g,x){g.specular.value.copy(x.specular),g.shininess.value=Math.max(x.shininess,1e-4)}function u(g,x){x.gradientMap&&(g.gradientMap.value=x.gradientMap)}function f(g,x){g.metalness.value=x.metalness,x.metalnessMap&&(g.metalnessMap.value=x.metalnessMap,e(x.metalnessMap,g.metalnessMapTransform)),g.roughness.value=x.roughness,x.roughnessMap&&(g.roughnessMap.value=x.roughnessMap,e(x.roughnessMap,g.roughnessMapTransform)),x.envMap&&(g.envMapIntensity.value=x.envMapIntensity)}function d(g,x,S){g.ior.value=x.ior,x.diffuseRoughness>0&&(g.diffuseRoughness.value=x.diffuseRoughness,x.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=x.diffuseRoughnessMap,e(x.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),x.sheen>0&&(g.sheenColor.value.copy(x.sheenColor).multiplyScalar(x.sheen),g.sheenRoughness.value=x.sheenRoughness,x.sheenColorMap&&(g.sheenColorMap.value=x.sheenColorMap,e(x.sheenColorMap,g.sheenColorMapTransform)),x.sheenRoughnessMap&&(g.sheenRoughnessMap.value=x.sheenRoughnessMap,e(x.sheenRoughnessMap,g.sheenRoughnessMapTransform))),x.clearcoat>0&&(g.clearcoat.value=x.clearcoat,g.clearcoatRoughness.value=x.clearcoatRoughness,x.clearcoatMap&&(g.clearcoatMap.value=x.clearcoatMap,e(x.clearcoatMap,g.clearcoatMapTransform)),x.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=x.clearcoatRoughnessMap,e(x.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),x.clearcoatNormalMap&&(g.clearcoatNormalMap.value=x.clearcoatNormalMap,e(x.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(x.clearcoatNormalScale),x.side===rn&&g.clearcoatNormalScale.value.negate())),x.dispersion>0&&(g.dispersion.value=x.dispersion),x.retroreflectivity>0&&(g.retroreflectivity.value=x.retroreflectivity),x.iridescence>0&&(g.iridescence.value=x.iridescence,g.iridescenceIOR.value=x.iridescenceIOR,g.iridescenceThicknessMinimum.value=x.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=x.iridescenceThicknessMaximum,x.iridescenceMap&&(g.iridescenceMap.value=x.iridescenceMap,e(x.iridescenceMap,g.iridescenceMapTransform)),x.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=x.iridescenceThicknessMap,e(x.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),x.transmission>0&&(g.transmission.value=x.transmission,g.transmissionSamplerMap.value=S.texture,g.transmissionSamplerSize.value.set(S.width,S.height),x.transmissionMap&&(g.transmissionMap.value=x.transmissionMap,e(x.transmissionMap,g.transmissionMapTransform)),g.thickness.value=x.thickness,x.thicknessMap&&(g.thicknessMap.value=x.thicknessMap,e(x.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=x.attenuationDistance,g.attenuationColor.value.copy(x.attenuationColor)),x.anisotropy>0&&(g.anisotropyVector.value.set(x.anisotropy*Math.cos(x.anisotropyRotation),x.anisotropy*Math.sin(x.anisotropyRotation)),x.anisotropyMap&&(g.anisotropyMap.value=x.anisotropyMap,e(x.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=x.specularIntensity,g.specularColor.value.copy(x.specularColor),x.specularColorMap&&(g.specularColorMap.value=x.specularColorMap,e(x.specularColorMap,g.specularColorMapTransform)),x.specularIntensityMap&&(g.specularIntensityMap.value=x.specularIntensityMap,e(x.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,x){x.matcap&&(g.matcap.value=x.matcap)}function y(g,x){let S=t.get(x).light;g.referencePosition.value.setFromMatrixPosition(S.matrixWorld),g.nearDistance.value=S.shadow.camera.near,g.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function kv(s,t,e,n){let i={},r={};function a(S,w){let b=w.program;n.uniformBlockBinding(S,b,i[S.id])}function o(S,w){let b=i[S.id];b===void 0&&(m(S),b=l(S),i[S.id]=b,S.addEventListener("dispose",g));let _=w.program;n.updateUBOMapping(S,_);let v=t.render.frame;r[S.id]!==v&&(c(S),r[S.id]=v)}function l(S){let w=s.createBuffer(),b=S.__size,_=S.usage;return s.bindBuffer(s.UNIFORM_BUFFER,w),s.bufferData(s.UNIFORM_BUFFER,b,_),s.bindBuffer(s.UNIFORM_BUFFER,null),w}function c(S){let w=i[S.id],b=S.uniforms,_=S.__cache;s.bindBuffer(s.UNIFORM_BUFFER,w);for(let v=0,p=b.length;v<p;v++){let M=b[v];if(Array.isArray(M))for(let A=0,R=M.length;A<R;A++)h(M[A],v,A,_);else h(M,v,0,_)}s.bindBuffer(s.UNIFORM_BUFFER,null)}function h(S,w,b,_){if(f(S,w,b,_)===!0){let v=S.__offset,p=S.value;if(Array.isArray(p)){let M=0;for(let A=0;A<p.length;A++){let R=p[A],C=y(R,!0);u(R,S.__data,M),M+=C.storage/Float32Array.BYTES_PER_ELEMENT}}else u(p,S.__data,0);s.bufferSubData(s.UNIFORM_BUFFER,v,S.__data)}}function u(S,w,b){typeof S=="number"||typeof S=="boolean"?w[b]=S:S.isMatrix3?(w[b]=S.elements[0],w[b+1]=S.elements[1],w[b+2]=S.elements[2],w[b+3]=0,w[b+4]=S.elements[3],w[b+5]=S.elements[4],w[b+6]=S.elements[5],w[b+7]=0,w[b+8]=S.elements[6],w[b+9]=S.elements[7],w[b+10]=S.elements[8],w[b+11]=0):ArrayBuffer.isView(S)?w.set(S.subarray(0,w.length-b),b):S.toArray(w,b)}function f(S,w,b,_){let v=S.value,p=w+"_"+b;if(Array.isArray(v)){_[p]===void 0&&(_[p]=[]);let M=_[p],A=!1;for(let R=0;R<v.length;R++)d(v[R],M,R)===!0&&(A=!0);return A}return d(v,_,p)}function d(S,w,b){if(w[b]===void 0)return typeof S=="number"||typeof S=="boolean"?w[b]=S:ArrayBuffer.isView(S)?w[b]=S.slice():w[b]=S.clone(),!0;{let _=w[b];if(typeof S=="number"||typeof S=="boolean"){if(_!==S)return w[b]=S,!0}else{if(ArrayBuffer.isView(S))return!0;if(_.equals(S)===!1)return _.copy(S),!0}}return!1}function m(S){let w=S.uniforms,b=0,_=16;for(let p=0,M=w.length;p<M;p++){let A=Array.isArray(w[p])?w[p]:[w[p]];for(let R=0,C=A.length;R<C;R++){let I=A[R],L=Array.isArray(I.value)?I.value:[I.value],U=Array.isArray(w[p])||Array.isArray(I.value),B=b;for(let V=0,Y=L.length;V<Y;V++){let G=L[V],j=y(G,U),rt=b%_,yt=rt%j.boundary,qt=rt+yt;b+=yt,qt!==0&&_-qt<j.storage&&(b+=_-qt),V===0&&(B=b),b+=j.storage}let q=I.type==="int"?Int32Array:I.type==="uint"?Uint32Array:Float32Array;I.__data=new q((b-B)/Float32Array.BYTES_PER_ELEMENT),I.__offset=B}}let v=b%_;return v>0&&(b+=_-v),S.__size=b,S.__cache={},this}function y(S,w){let b={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(b.boundary=4,b.storage=4):S.isVector2?(b.boundary=8,b.storage=8):S.isVector3||S.isColor?(b.boundary=16,b.storage=12):S.isVector4?(b.boundary=16,b.storage=16):S.isMatrix3?(b.boundary=16,b.storage=48):S.isMatrix4?(b.boundary=16,b.storage=64):S.isTexture?Ft("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(S)?(b.boundary=16,b.storage=S.byteLength):Ft("WebGLRenderer: Unsupported uniform value type.",S),w===!0&&(b.boundary=16,b.storage=Math.ceil(b.storage/16)*16),b}function g(S){let w=S.target;w.removeEventListener("dispose",g),s.deleteBuffer(i[w.id]),delete i[w.id],delete r[w.id]}function x(){for(let S in i)s.deleteBuffer(i[S]);i={},r={}}return{bind:a,update:o,dispose:x}}var zv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Pi=null;function Hv(){return Pi===null&&(Pi=new vr(zv,16,16,Ci,In),Pi.name="DFG_LUT",Pi.minFilter=$e,Pi.magFilter=$e,Pi.wrapS=Si,Pi.wrapT=Si,Pi.generateMipmaps=!1,Pi.needsUpdate=!0),Pi}var Yl=class{constructor(t={}){let{canvas:e=ud(),context:n=null,depth:i=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1,outputBufferType:d=Pn}=t;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=a;let y=d,g=new Set([ul,hl,cl]),x=new Set([Pn,Vn,Tr,ks,al,ol]),S=new Uint32Array(4),w=new Int32Array(4),b={textures:[],min:[],max:[],resolution:[],intensity:[]},_=null,v=null,p=[],M=[],A=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Qn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,C=!1,I=null,L=null,U=null,B=null;this._outputColorSpace=Ee;let q=0,V=0,Y=null,G=-1,j=null,rt=new Xt,yt=new Xt,qt=null,J=new bt(0),dt=0,wt=e.width,Dt=e.height,xt=1,Wt=null,ze=null,Ot=new Xt(0,0,wt,Dt),ue=new Xt(0,0,wt,Dt),ye=!1,te=new is,nn=new Fo,Ce=!1,Gn=!1,_e=new Ut,ai=new D,sn=new Xt,Nn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Wn=!1;function qn(){return Y===null?xt:1}let O=n;function Xn(T,F){return e.getContext(T,F)}let be,Me,ot,We,Bt,Gt,P,E,k,tt,Q,st,lt,Z,K,at,Et,N,$,et,it,ft,pt;try{let T={alpha:!0,depth:i,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",$t,!1),e.addEventListener("webglcontextrestored",Pt,!1),e.addEventListener("webglcontextcreationerror",mt,!1),O===null){let F="webgl2";if(O=Xn(F,T),O===null)throw Xn(F)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}kt()}catch(T){throw e.removeEventListener("webglcontextlost",$t,!1),e.removeEventListener("webglcontextrestored",Pt,!1),e.removeEventListener("webglcontextcreationerror",mt,!1),zt("WebGLRenderer: "+T.message),T}function kt(){be=new j1(O),be.init(),it=new Nv(O,be),Me=new H1(O,be,t,it),ot=new Lv(O,be),Me.reversedDepthBuffer&&f&&ot.buffers.depth.setReversed(!0),L=O.createFramebuffer(),U=O.createFramebuffer(),B=O.createFramebuffer(),We=new ex(O),Bt=new vv,Gt=new Dv(O,be,ot,Bt,Me,it,We),P=new J1(R),E=new t0(O),ft=new k1(O,E),k=new Q1(O,E,We,ft),tt=new ix(O,k,E,ft,We),N=new nx(O,Me,Gt),K=new V1(Bt),Q=new xv(R,P,be,Me,ft,K),st=new Bv(R,Bt),lt=new _v,Z=new Tv(be),Et=new B1(R,P,ot,tt,m,l),at=new Iv(R,tt,Me),pt=new kv(O,We,Me,ot),$=new z1(O,be,We),et=new tx(O,be,We),We.programs=Q.programs,R.capabilities=Me,R.extensions=be,R.properties=Bt,R.renderLists=lt,R.shadowMap=at,R.state=ot,R.info=We}y!==Pn&&(A=new rx(y,e.width,e.height,o,i,r));let nt=new iu(R,O);this.xr=nt,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){let T=be.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=be.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return xt},this.setPixelRatio=function(T){T===void 0||T===xt||(xt=T,this.setSize(wt,Dt,!1))},this.getSize=function(T){return T.set(wt,Dt)},this.setSize=function(T,F,W=!0){if(nt.isPresenting){Ft("WebGLRenderer: Can't change size while VR device is presenting.");return}wt=T,Dt=F,e.width=Math.floor(T*xt),e.height=Math.floor(F*xt),W===!0&&(e.style.width=T+"px",e.style.height=F+"px"),A!==null&&A.setSize(e.width,e.height),this.setViewport(0,0,T,F)},this.getDrawingBufferSize=function(T){return T.set(wt*xt,Dt*xt).floor()},this.setDrawingBufferSize=function(T,F,W){wt=T,Dt=F,xt=W,e.width=Math.floor(T*W),e.height=Math.floor(F*W),A!==null&&A.setSize(e.width,e.height),this.setViewport(0,0,T,F)},this.setEffects=function(T){if(y===Pn){zt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(T){for(let F=0;F<T.length;F++)if(T[F].isOutputPass===!0){Ft("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}A.setEffects(T||[])},this.getCurrentViewport=function(T){return T.copy(rt)},this.getViewport=function(T){return T.copy(Ot)},this.setViewport=function(T,F,W,z){T.isVector4?Ot.set(T.x,T.y,T.z,T.w):Ot.set(T,F,W,z),ot.viewport(rt.copy(Ot).multiplyScalar(qn()).round())},this.getScissor=function(T){return T.copy(ue)},this.setScissor=function(T,F,W,z){T.isVector4?ue.set(T.x,T.y,T.z,T.w):ue.set(T,F,W,z),ot.scissor(yt.copy(ue).multiplyScalar(qn()).round())},this.getScissorTest=function(){return ye},this.setScissorTest=function(T){ot.setScissorTest(ye=T)},this.setOpaqueSort=function(T){Wt=T},this.setTransparentSort=function(T){ze=T},this.getClearColor=function(T){return T.copy(Et.getClearColor())},this.setClearColor=function(){Et.setClearColor(...arguments)},this.getClearAlpha=function(){return Et.getClearAlpha()},this.setClearAlpha=function(){Et.setClearAlpha(...arguments)},this.clear=function(T=!0,F=!0,W=!0){let z=0;if(T){let H=!1;if(Y!==null){let ct=Y.texture.format;H=g.has(ct)}if(H){let ct=Y.texture.type,At=x.has(ct),ht=Et.getClearColor(),_t=Et.getClearAlpha(),Nt=ht.r,Ht=ht.g,ee=ht.b;At?(S[0]=Nt,S[1]=Ht,S[2]=ee,S[3]=_t,O.clearBufferuiv(O.COLOR,0,S)):(w[0]=Nt,w[1]=Ht,w[2]=ee,w[3]=_t,O.clearBufferiv(O.COLOR,0,w))}else z|=O.COLOR_BUFFER_BIT}F&&(z|=O.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),W&&(z|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),z!==0&&O.clear(z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(T){T.setRenderer(this),I=T},this.dispose=function(){e.removeEventListener("webglcontextlost",$t,!1),e.removeEventListener("webglcontextrestored",Pt,!1),e.removeEventListener("webglcontextcreationerror",mt,!1),A!==null&&A.dispose(),Et.dispose(),lt.dispose(),Z.dispose(),Gt.dispose(),Bt.dispose(),P.dispose(),tt.dispose(),k.dispose(),ft.dispose(),pt.dispose(),Q.dispose(),nt.dispose(),nt.removeEventListener("sessionstart",Ou),nt.removeEventListener("sessionend",Bu),Ms.stop()};function $t(T){T.preventDefault(),zh("WebGLRenderer: Context Lost."),C=!0}function Pt(){zh("WebGLRenderer: Context Restored."),C=!1;let T=We.autoReset,F=at.enabled,W=at.autoUpdate,z=at.needsUpdate,H=at.type;kt(),We.autoReset=T,at.enabled=F,at.autoUpdate=W,at.needsUpdate=z,at.type=H}function mt(T){zt("WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function Yt(T){let F=T.target;F.removeEventListener("dispose",Yt),He(F)}function He(T){oi(T),Bt.remove(T)}function oi(T){let F=Bt.get(T).programs;F!==void 0&&(F.forEach(function(W){Q.releaseProgram(W)}),(T.isShaderMaterial||T.isNodeMaterial)&&Q.releaseShaderCache(T))}this.renderBufferDirect=function(T,F,W,z,H,ct){F===null&&(F=Nn);let At=H.isMesh&&H.matrixWorld.determinantAffine()<0,ht=Zp(T,F,W,z,H);ot.setMaterial(z,At);let _t=W.index,Nt=1;if(z.wireframe===!0){if(_t=k.getWireframeAttribute(W),_t===void 0)return;Nt=2}let Ht=W.drawRange,ee=W.attributes.position,Ct=Ht.start*Nt,Jt=(Ht.start+Ht.count)*Nt;ct!==null&&(Ct=Math.max(Ct,ct.start*Nt),Jt=Math.min(Jt,(ct.start+ct.count)*Nt)),_t!==null?(Ct=Math.max(Ct,0),Jt=Math.min(Jt,_t.count)):ee!=null&&(Ct=Math.max(Ct,0),Jt=Math.min(Jt,ee.count));let Pe=Jt-Ct;if(Pe<0||Pe===1/0)return;ft.setup(H,z,ht,W,_t);let me,pe=$;if(_t!==null&&(me=E.get(_t),pe=et,pe.setIndex(me)),H.isMesh)z.wireframe===!0?(ot.setLineWidth(z.wireframeLinewidth*qn()),pe.setMode(O.LINES)):pe.setMode(O.TRIANGLES);else if(H.isLine){let hn=z.linewidth;hn===void 0&&(hn=1),ot.setLineWidth(hn*qn()),H.isLineSegments?pe.setMode(O.LINES):H.isLineLoop?pe.setMode(O.LINE_LOOP):pe.setMode(O.LINE_STRIP)}else H.isPoints?pe.setMode(O.POINTS):H.isSprite&&pe.setMode(O.TRIANGLES);if(H.isBatchedMesh)if(be.get("WEBGL_multi_draw"))pe.renderMultiDraw(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount);else{let hn=H._multiDrawStarts,Rt=H._multiDrawCounts,Tn=H._multiDrawCount,le=_t?E.get(_t).bytesPerElement:1,Ss=Bt.get(z).currentProgram.getUniforms();for(let un=0;un<Tn;un++)Ss.setValue(O,"_gl_DrawID",un),pe.render(hn[un]/le,Rt[un])}else if(H.isInstancedMesh)pe.renderInstances(Ct,Pe,H.count);else if(W.isInstancedBufferGeometry){let hn=W._maxInstanceCount!==void 0?W._maxInstanceCount:1/0,Rt=Math.min(W.instanceCount,hn);pe.renderInstances(Ct,Pe,Rt)}else pe.render(Ct,Pe)};function Fu(T,F,W,z){I!==null&&T.isNodeMaterial&&I.setObject(z,T),Ce===!0&&K.setState(T,W,!1),T.transparent===!0&&T.side===tn&&T.forceSinglePass===!1?(T.side=rn,T.needsUpdate=!0,Wr(T,F,z),T.side=Ai,T.needsUpdate=!0,Wr(T,F,z),T.side=tn):Wr(T,F,z)}this.compile=function(T,F,W=null){W===null&&(W=T),I!==null&&I.renderStart(T,F,W),v=Z.get(W),v.init(F),M.push(v),W.traverseVisible(function(H){H.isLight&&H.layers.test(F.layers)&&(v.pushLight(H),H.castShadow&&v.pushShadow(H))}),T!==W&&T.traverseVisible(function(H){H.isLight&&H.layers.test(F.layers)&&(v.pushLight(H),H.castShadow&&v.pushShadow(H))}),v.setupLights(),I!==null&&I.updateLights(v.state.lightsArray),Gn=this.localClippingEnabled,Ce=K.init(this.clippingPlanes,Gn),Ce===!0&&K.setGlobalState(this.clippingPlanes,F),I!==null&&at.render(v.state.shadowsArray,W,F);let z=new Set;return T.traverse(function(H){if(!(H.isMesh||H.isPoints||H.isLine||H.isSprite))return;let ct=H.material;if(ct)if(Array.isArray(ct))for(let At=0;At<ct.length;At++){let ht=ct[At];Fu(ht,W,F,H),z.add(ht)}else Fu(ct,W,F,H),z.add(ct)}),v=M.pop(),I!==null&&I.renderEnd(),z},this.compileAsync=function(T,F,W=null){let z=this.compile(T,F,W);return new Promise(H=>{function ct(){if(z.forEach(function(At){let _t=Bt.get(At).currentProgram;(_t===void 0||_t.isReady())&&z.delete(At)}),z.size===0){H(T);return}setTimeout(ct,10)}be.get("KHR_parallel_shader_compile")!==null?ct():setTimeout(ct,10)})};let Cc=null;function $p(T){Cc&&Cc(T)}function Ou(){Ms.stop()}function Bu(){Ms.start()}let Ms=new zd;Ms.setAnimationLoop($p),typeof self<"u"&&Ms.setContext(self),this.setAnimationLoop=function(T){Cc=T,nt.setAnimationLoop(T),T===null?Ms.stop():Ms.start()},nt.addEventListener("sessionstart",Ou),nt.addEventListener("sessionend",Bu),this.render=function(T,F){if(F!==void 0&&F.isCamera!==!0){zt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;I!==null&&I.renderStart(T,F);let W=nt.enabled===!0&&nt.isPresenting===!0,z=A!==null&&(Y===null||W)&&A.begin(R,Y);if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),nt.enabled===!0&&nt.isPresenting===!0&&(A===null||A.isCompositing()===!1)&&(nt.cameraAutoUpdate===!0&&nt.updateCamera(F),F=nt.getCamera()),T.isScene===!0&&T.onBeforeRender(R,T,F,Y),v=Z.get(T,M.length),v.init(F),v.state.textureUnits=Gt.getTextureUnits(),M.push(v),_e.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),F.isArrayCamera?nn.setFromArrayCamera(F):te.setFromProjectionMatrix(_e,Yn,F.reversedDepth),Gn=this.localClippingEnabled,Ce=K.init(this.clippingPlanes,Gn),_=lt.get(T,p.length),_.init(),p.push(_),this.info.render.frame++,nt.enabled===!0&&nt.isPresenting===!0){let At=R.xr.getDepthSensingMesh();At!==null&&Pc(At,F,-1/0,R.sortObjects)}Pc(T,F,0,R.sortObjects),_.finish(),I!==null&&I.updateLights(v.state.lightsArray),R.sortObjects===!0&&_.sort(Wt,ze),Wn=nt.enabled===!1||nt.isPresenting===!1||nt.hasDepthSensing()===!1,Wn&&Et.addToRenderList(_,T),this.info.autoReset===!0&&this.info.reset(),Ce===!0&&K.beginShadows();let H=v.state.shadowsArray;if(at.render(H,T,F),Ce===!0&&K.endShadows(),(z&&A.hasRenderPass())===!1){let At=_.opaque,ht=_.transmissive;if(v.setupLights(),F.isArrayCamera){let _t=F.cameras;if(ht.length>0)for(let Nt=0,Ht=_t.length;Nt<Ht;Nt++){let ee=_t[Nt];zu(At,ht,T,ee)}Wn&&Et.render(T);for(let Nt=0,Ht=_t.length;Nt<Ht;Nt++){let ee=_t[Nt];ku(_,T,ee,ee.viewport)}}else ht.length>0&&zu(At,ht,T,F),Wn&&Et.render(T),ku(_,T,F)}Y!==null&&V===0&&(Gt.updateMultisampleRenderTarget(Y),Gt.updateRenderTargetMipmap(Y)),z&&A.end(R),T.isScene===!0&&T.onAfterRender(R,T,F),ft.resetDefaultState(),G=-1,j=null,M.pop(),M.length>0?(v=M[M.length-1],Gt.setTextureUnits(v.state.textureUnits),Ce===!0&&K.setGlobalState(R.clippingPlanes,v.state.camera)):v=null,p.pop(),p.length>0?_=p[p.length-1]:_=null,I!==null&&I.renderEnd()};function Pc(T,F,W,z){if(T.visible===!1)return;if(T.layers.test(F.layers)){if(T.isGroup)W=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(F);else if(T.isLight)v.pushLight(T),T.castShadow&&v.pushShadow(T);else if(T.isSprite){let At=F.isArrayCamera?nn:te;if(!T.frustumCulled||T.intersectsFrustum(At)){z&&sn.setFromMatrixPosition(T.matrixWorld).applyMatrix4(_e);let ht=tt.update(T),_t=T.material;_t.visible&&_.push(T,ht,_t,W,sn.z,null,F)}}else if(T.isMesh||T.isLine||T.isPoints){let At=F.isArrayCamera?nn:te;if(!T.frustumCulled||T.intersectsFrustum(At)){let ht=tt.update(T),_t=T.material;if(z&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),sn.copy(T.boundingSphere.center)):(ht.boundingSphere===null&&ht.computeBoundingSphere(),sn.copy(ht.boundingSphere.center)),sn.applyMatrix4(T.matrixWorld).applyMatrix4(_e)),Array.isArray(_t)){let Nt=ht.groups;for(let Ht=0,ee=Nt.length;Ht<ee;Ht++){let Ct=Nt[Ht],Jt=_t[Ct.materialIndex];Jt&&Jt.visible&&_.push(T,ht,Jt,W,sn.z,Ct,F)}}else _t.visible&&_.push(T,ht,_t,W,sn.z,null,F)}}}let ct=T.children;for(let At=0,ht=ct.length;At<ht;At++)Pc(ct[At],F,W,z)}function ku(T,F,W,z){let{opaque:H,transmissive:ct,transparent:At}=T;v.setupLightsView(W),Ce===!0&&K.setGlobalState(R.clippingPlanes,W),z&&ot.viewport(rt.copy(z)),H.length>0&&Wa(H,F,W),ct.length>0&&Wa(ct,F,W),At.length>0&&Wa(At,F,W),ot.buffers.depth.setTest(!0),ot.buffers.depth.setMask(!0),ot.buffers.color.setMask(!0),ot.setPolygonOffset(!1)}function zu(T,F,W,z){if((W.isScene===!0?W.overrideMaterial:null)!==null)return;if(v.state.transmissionRenderTarget[z.id]===void 0){let Ct=be.has("EXT_color_buffer_half_float")||be.has("EXT_color_buffer_float");v.state.transmissionRenderTarget[z.id]=new Ie(1,1,{generateMipmaps:!0,type:Ct?In:Pn,minFilter:Vi,samples:Math.max(4,Me.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ne.workingColorSpace})}let ct=v.state.transmissionRenderTarget[z.id],At=z.viewport||rt;ct.setSize(At.z*R.transmissionResolutionScale,At.w*R.transmissionResolutionScale);let ht=R.getRenderTarget(),_t=R.getActiveCubeFace(),Nt=R.getActiveMipmapLevel();R.setRenderTarget(ct),R.getClearColor(J),dt=R.getClearAlpha(),dt<1&&R.setClearColor(16777215,.5),R.clear(),Wn&&Et.render(W);let Ht=R.toneMapping;R.toneMapping=Qn;let ee=z.viewport;if(z.viewport!==void 0&&(z.viewport=void 0),v.setupLightsView(z),Ce===!0&&K.setGlobalState(R.clippingPlanes,z),Wa(T,W,z),Gt.updateMultisampleRenderTarget(ct),Gt.updateRenderTargetMipmap(ct),be.has("WEBGL_multisampled_render_to_texture")===!1){let Ct=!1;for(let Jt=0,Pe=F.length;Jt<Pe;Jt++){let me=F[Jt],{object:pe,geometry:hn,material:Rt,group:Tn}=me;if(Rt.side===tn&&pe.layers.test(z.layers)){let le=Rt.side;Rt.side=rn,Rt.needsUpdate=!0,Hu(pe,W,z,hn,Rt,Tn),Rt.side=le,Rt.needsUpdate=!0,Ct=!0}}Ct===!0&&(Gt.updateMultisampleRenderTarget(ct),Gt.updateRenderTargetMipmap(ct))}R.setRenderTarget(ht,_t,Nt),R.setClearColor(J,dt),ee!==void 0&&(z.viewport=ee),R.toneMapping=Ht}function Wa(T,F,W){let z=F.isScene===!0?F.overrideMaterial:null;for(let H=0,ct=T.length;H<ct;H++){let At=T[H],{object:ht,geometry:_t,group:Nt}=At,Ht=At.material;Ht.allowOverride===!0&&z!==null&&(Ht=z),ht.layers.test(W.layers)&&Hu(ht,F,W,_t,Ht,Nt)}}function Hu(T,F,W,z,H,ct){I!==null&&H.isNodeMaterial&&I.setObject(T,H),T.onBeforeRender(R,F,W,z,H,ct),T.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),H.onBeforeRender(R,F,W,z,T,ct),H.transparent===!0&&H.side===tn&&H.forceSinglePass===!1?(H.side=rn,H.needsUpdate=!0,R.renderBufferDirect(W,F,z,H,T,ct),H.side=Ai,H.needsUpdate=!0,R.renderBufferDirect(W,F,z,H,T,ct),H.side=tn):R.renderBufferDirect(W,F,z,H,T,ct),T.onAfterRender(R,F,W,z,H,ct)}function Vu(T){let F=0;for(let W of T)W.texture!==null&&F++;return F}function Wr(T,F,W){F.isScene!==!0&&(F=Nn);let z=Bt.get(T),H=v.state.lights,ct=v.state.shadowsArray,At=H.state.version,ht=Q.getParameters(T,H.state,ct,F,W,v.state.lightProbeGridArray),_t=Q.getProgramCacheKey(ht),Nt=z.programs;z.environment=T.isMeshStandardMaterial||T.isMeshLambertMaterial||T.isMeshPhongMaterial?F.environment:null,z.fog=F.fog;let Ht=T.isMeshStandardMaterial||T.isMeshLambertMaterial&&!T.envMap||T.isMeshPhongMaterial&&!T.envMap;z.envMap=P.get(T.envMap||z.environment,Ht),z.envMapRotation=z.environment!==null&&T.envMap===null?F.environmentRotation:T.envMapRotation,Nt===void 0&&(T.addEventListener("dispose",Yt),Nt=new Map,z.programs=Nt,z.programVariants=new Map);let ee=Nt.get(_t);if(ee!==void 0){if(z.currentProgram===ee&&z.lightsStateVersion===At)return Wu(T,ht),ee}else ht.uniforms=Q.getUniforms(T),I!==null&&T.isNodeMaterial&&I.build(T,W,ht),T.onBeforeCompile(ht,R),ee=Q.acquireProgram(ht,_t),Nt.set(_t,ee),z.uniforms=ht.uniforms;let Ct=z.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Ct.clippingPlanes=K.uniform),Wu(T,ht),z.needsLights=Jp(T),z.lightsStateVersion=At,z.needsLights&&(Ct.ambientLightColor.value=H.state.ambient,Ct.sunLights.value=H.state.sun,Ct.sunLightShadows.value=H.state.sunShadow,Ct.directionalLights.value=H.state.directional,Ct.directionalLightShadows.value=H.state.directionalShadow,Ct.spotLights.value=H.state.spot,Ct.spotLightShadows.value=H.state.spotShadow,Ct.rectAreaLights.value=H.state.rectArea,Ct.ltc_1.value=H.state.rectAreaLTC1,Ct.ltc_2.value=H.state.rectAreaLTC2,Ct.pointLights.value=H.state.point,Ct.pointLightShadows.value=H.state.pointShadow,Ct.hemisphereLights.value=H.state.hemi,Ct.sunShadowMatrix.value=H.state.sunShadowMatrix,Ct.sunShadowCascade.value=H.state.sunShadowCascade,Ct.directionalShadowMatrix.value=H.state.directionalShadowMatrix,Ct.spotLightMatrix.value=H.state.spotLightMatrix,Ct.spotLightMap.value=H.state.spotLightMap,Ct.pointShadowMatrix.value=H.state.pointShadowMatrix),z.numLightProbeGrids=Vu(v.state.lightProbeGridArray),z.currentProgram=ee,z.uniformsList=null,ee}function Yp(T,F,W,z,H){let ct=Bt.get(T),At=ct.currentProgram.id+","+z+","+H,ht=ct.programVariants.get(At);return ht===void 0?(ht=Wr(T,F,W),ct.programVariants.set(At,ht)):(ct.currentProgram=ht,ct.uniformsList=null,ct.outputColorSpace=z,ct.toneMapping=H),ht}function Gu(T){if(T.uniformsList===null){let F=T.currentProgram.getUniforms();T.uniformsList=Rr.seqWithValue(F.seq,T.uniforms)}return T.uniformsList}function Wu(T,F){let W=Bt.get(T);W.outputColorSpace=F.outputColorSpace,W.batching=F.batching,W.batchingColor=F.batchingColor,W.instancing=F.instancing,W.instancingColor=F.instancingColor,W.instancingMorph=F.instancingMorph,W.skinning=F.skinning,W.morphTargets=F.morphTargets,W.morphNormals=F.morphNormals,W.morphColors=F.morphColors,W.morphTargetsCount=F.morphTargetsCount,W.numClippingPlanes=F.numClippingPlanes,W.numIntersection=F.numClipIntersection,W.vertexAlphas=F.vertexAlphas,W.vertexTangents=F.vertexTangents,W.toneMapping=F.toneMapping}function Zp(T,F,W,z,H){F.isScene!==!0&&(F=Nn),Gt.resetTextureUnits();let ct=F.fog,At=z.isMeshStandardMaterial||z.isMeshLambertMaterial||z.isMeshPhongMaterial?F.environment:null,ht=Y===null?R.outputColorSpace:Y.isXRRenderTarget===!0?Y.texture.colorSpace:ne.workingColorSpace,_t=z.isMeshStandardMaterial||z.isMeshLambertMaterial&&!z.envMap||z.isMeshPhongMaterial&&!z.envMap,Nt=P.get(z.envMap||At,_t),Ht=z.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,ee=!!W.attributes.tangent&&(!!z.normalMap||z.anisotropy>0),Ct=!!W.morphAttributes.position,Jt=!!W.morphAttributes.normal,Pe=!!W.morphAttributes.color,me=Qn;z.toneMapped&&(Y===null||Y.isXRRenderTarget===!0)&&(me=R.toneMapping);let pe=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,hn=pe!==void 0?pe.length:0,Rt=Bt.get(z),Tn=v.state.lights;if(Ce===!0&&(Gn===!0||T!==j)){let ge=T===j&&z.id===G;K.setState(z,T,ge)}let le=!1,Ss=!1;z.version===Rt.__version?Rt.needsLights&&Rt.lightsStateVersion!==Tn.state.version||H.isBatchedMesh&&Rt.batching===!1||!H.isBatchedMesh&&Rt.batching===!0||H.isBatchedMesh&&Rt.batchingColor===!0&&H._colorsTexture===null||H.isBatchedMesh&&Rt.batchingColor===!1&&H._colorsTexture!==null||H.isInstancedMesh&&Rt.instancing===!1||!H.isInstancedMesh&&Rt.instancing===!0||H.isSkinnedMesh&&Rt.skinning===!1||!H.isSkinnedMesh&&Rt.skinning===!0||H.isInstancedMesh&&Rt.instancingColor===!0&&H.instanceColor===null||H.isInstancedMesh&&Rt.instancingColor===!1&&H.instanceColor!==null||H.isInstancedMesh&&Rt.instancingMorph===!0&&H.morphTexture===null||H.isInstancedMesh&&Rt.instancingMorph===!1&&H.morphTexture!==null||Rt.envMap!==Nt||z.fog===!0&&Rt.fog!==ct||Rt.numClippingPlanes!==void 0&&(Rt.numClippingPlanes!==K.numPlanes||Rt.numIntersection!==K.numIntersection)||Rt.vertexAlphas!==Ht||Rt.vertexTangents!==ee||Rt.morphTargets!==Ct||Rt.morphNormals!==Jt||Rt.morphColors!==Pe||Rt.morphTargetsCount!==hn||Rt.numLightProbeGrids!==Vu(v.state.lightProbeGridArray)?le=!0:(Rt.outputColorSpace!==ht||Rt.toneMapping!==me)&&(Ss=!0):(le=!0,Rt.__version=z.version);let un=Rt.currentProgram;(le===!0||Ss===!0)&&(un=Ss===!0?Yp(z,F,H,ht,me):Wr(z,F,H),I&&z.isNodeMaterial&&I.onUpdateProgram(z,un,Rt));let qa=!1,Yi=!1,ws=!1,re=un.getUniforms(),Qe=Rt.uniforms;if(ot.useProgram(un.program)&&(qa=!0,Yi=!0,ws=!0),z.id!==G&&(G=z.id,Yi=!0),qa||j!==T){ot.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),re.setValue(O,"projectionMatrix",T.projectionMatrix),re.setValue(O,"viewMatrix",T.matrixWorldInverse);let qe=re.map.cameraPosition;qe!==void 0&&qe.setValue(O,ai.setFromMatrixPosition(T.matrixWorld)),Me.logarithmicDepthBuffer&&re.setValue(O,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(z.isMeshPhongMaterial||z.isMeshToonMaterial||z.isMeshLambertMaterial||z.isMeshBasicMaterial||z.isMeshStandardMaterial||z.isShaderMaterial)&&re.setValue(O,"isOrthographic",T.isOrthographicCamera===!0),j!==T&&(j=T,Yi=!0,ws=!0)}if(Rt.needsLights&&(Tn.state.sunShadowMap.length>0&&re.setValue(O,"sunShadowMap",Tn.state.sunShadowMap,Gt),Tn.state.directionalShadowMap.length>0&&re.setValue(O,"directionalShadowMap",Tn.state.directionalShadowMap,Gt),Tn.state.spotShadowMap.length>0&&re.setValue(O,"spotShadowMap",Tn.state.spotShadowMap,Gt),Tn.state.pointShadowMap.length>0&&re.setValue(O,"pointShadowMap",Tn.state.pointShadowMap,Gt)),H.isSkinnedMesh){re.setOptional(O,H,"bindMatrix"),re.setOptional(O,H,"bindMatrixInverse");let ge=H.skeleton;ge&&(ge.boneTexture===null&&ge.computeBoneTexture(),re.setValue(O,"boneTexture",ge.boneTexture,Gt))}H.isBatchedMesh&&(re.setOptional(O,H,"batchingTexture"),re.setValue(O,"batchingTexture",H._matricesTexture,Gt),re.setOptional(O,H,"batchingIdTexture"),re.setValue(O,"batchingIdTexture",H._indirectTexture,Gt),re.setOptional(O,H,"batchingColorTexture"),H._colorsTexture!==null&&re.setValue(O,"batchingColorTexture",H._colorsTexture,Gt));let li=W.morphAttributes;if((li.position!==void 0||li.normal!==void 0||li.color!==void 0)&&N.update(H,W,un),(Yi||Rt.receiveShadow!==H.receiveShadow)&&(Rt.receiveShadow=H.receiveShadow,re.setValue(O,"receiveShadow",H.receiveShadow)),(z.isMeshStandardMaterial||z.isMeshLambertMaterial||z.isMeshPhongMaterial)&&z.envMap===null&&F.environment!==null&&(Qe.envMapIntensity.value=F.environmentIntensity),Qe.dfgLUT!==void 0&&(Qe.dfgLUT.value=Hv()),Yi){if(re.setValue(O,"toneMappingExposure",R.toneMappingExposure),Rt.needsLights&&Kp(Qe,ws),ct&&z.fog===!0&&st.refreshFogUniforms(Qe,ct),st.refreshMaterialUniforms(Qe,z,xt,Dt,v.state.transmissionRenderTarget[T.id]),Rt.needsLights&&Rt.numLightProbeGrids>0){let ge=b,qe=0;for(let _i of v.state.lightProbeGridArray)_i.texture!==null&&(ge.textures[qe]=_i.texture,ge.min[qe]=_i.boundingBox.min,ge.max[qe]=_i.boundingBox.max,ge.resolution[qe]=_i.resolution,ge.intensity[qe]=_i.intensity,qe++);for(let _i in ge)ge[_i].length=qe;Qe.probesSH.value=ge.textures,Qe.probesMin.value=ge.min,Qe.probesMax.value=ge.max,Qe.probesResolution.value=ge.resolution,Qe.probesIntensity.value=ge.intensity}Rr.upload(O,Gu(Rt),Qe,Gt)}if(z.isShaderMaterial&&z.uniformsNeedUpdate===!0&&(Rr.upload(O,Gu(Rt),Qe,Gt),z.uniformsNeedUpdate=!1),z.isSpriteMaterial&&re.setValue(O,"center",H.center),re.setValue(O,"modelViewMatrix",H.modelViewMatrix),re.setValue(O,"normalMatrix",H.normalMatrix),re.setValue(O,"modelMatrix",H.matrixWorld),z.uniformsGroups!==void 0){let ge=z.uniformsGroups;for(let qe=0,_i=ge.length;qe<_i;qe++){let Xu=ge[qe];pt.update(Xu,un),pt.bind(Xu,un)}}return un}function Kp(T,F){T.ambientLightColor.needsUpdate=F,T.sunLights.needsUpdate=F,T.sunLightShadows.needsUpdate=F,T.directionalLights.needsUpdate=F,T.directionalLightShadows.needsUpdate=F,T.pointLights.needsUpdate=F,T.pointLightShadows.needsUpdate=F,T.spotLights.needsUpdate=F,T.spotLightShadows.needsUpdate=F,T.rectAreaLights.needsUpdate=F,T.hemisphereLights.needsUpdate=F}function Jp(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return q},this.getActiveMipmapLevel=function(){return V},this.getRenderTarget=function(){return Y},this.setRenderTargetTextures=function(T,F,W){let z=Bt.get(T);z.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,z.__autoAllocateDepthBuffer===!1&&(z.__useRenderToTexture=!1),Bt.get(T.texture).__webglTexture=F,Bt.get(T.depthTexture).__webglTexture=z.__autoAllocateDepthBuffer?void 0:W,z.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,F){let W=Bt.get(T);W.__webglFramebuffer=F,W.__useDefaultFramebuffer=F===void 0},this.setRenderTarget=function(T,F=0,W=0){Y=T,q=F,V=W;let z=null,H=!1,ct=!1;if(T){let ht=Bt.get(T);if(ht.__useDefaultFramebuffer!==void 0){ot.bindFramebuffer(O.FRAMEBUFFER,ht.__webglFramebuffer),rt.copy(T.viewport),yt.copy(T.scissor),qt=T.scissorTest,ot.viewport(rt),ot.scissor(yt),ot.setScissorTest(qt),G=-1;return}else if(ht.__webglFramebuffer===void 0)Gt.setupRenderTarget(T);else if(ht.__hasExternalTextures)Gt.rebindTextures(T,Bt.get(T.texture).__webglTexture,Bt.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let Ht=T.depthTexture;if(ht.__boundDepthTexture!==Ht){if(Ht!==null&&Bt.has(Ht)&&(T.width!==Ht.image.width||T.height!==Ht.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Gt.setupDepthRenderbuffer(T)}}let _t=T.texture;(_t.isData3DTexture||_t.isDataArrayTexture||_t.isCompressedArrayTexture)&&(ct=!0);let Nt=Bt.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(Nt[F])?z=Nt[F][W]:z=Nt[F],H=!0):T.samples>0&&Gt.useMultisampledRTT(T)===!1?z=Bt.get(T).__webglMultisampledFramebuffer:Array.isArray(Nt)?z=Nt[W]:z=Nt,rt.copy(T.viewport),yt.copy(T.scissor),qt=T.scissorTest}else rt.copy(Ot).multiplyScalar(xt).round(),yt.copy(ue).multiplyScalar(xt).round(),qt=ye;if(W!==0&&(z=L),ot.bindFramebuffer(O.FRAMEBUFFER,z)&&ot.drawBuffers(T,z),ot.viewport(rt),ot.scissor(yt),ot.setScissorTest(qt),H){let ht=Bt.get(T.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+F,ht.__webglTexture,W)}else if(ct){let ht=F;for(let _t=0;_t<T.textures.length;_t++){let Nt=Bt.get(T.textures[_t]);O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0+_t,Nt.__webglTexture,W,ht)}}else if(T!==null&&W!==0){let ht=Bt.get(T.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,ht.__webglTexture,W)}G=-1};function qu(T){let F=Bt.get(T);return(F.__readFormat!==T.format||F.__readType!==T.type)&&(F.__readFormat=T.format,F.__readType=T.type,F.__formatReadable=Me.textureFormatReadable(T.format),F.__typeReadable=Me.textureTypeReadable(T.type)),F}this.readRenderTargetPixels=function(T,F,W,z,H,ct,At,ht=0){if(!(T&&T.isWebGLRenderTarget)){zt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let _t=Bt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&At!==void 0&&(_t=_t[At]),Array.isArray(_t)&&(_t=_t[0]),_t){let Nt=ot.getBoundFramebuffer(O.READ_FRAMEBUFFER);ot.bindFramebuffer(O.READ_FRAMEBUFFER,_t);try{let Ht=T.textures[ht],ee=Ht.format,Ct=Ht.type;T.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+ht);let Jt=qu(Ht);if(Jt.__formatReadable===!1){zt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Jt.__typeReadable===!1){zt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=T.width-z&&W>=0&&W<=T.height-H&&O.readPixels(F,W,z,H,it.convert(ee),it.convert(Ct),ct)}finally{ot.bindFramebuffer(O.READ_FRAMEBUFFER,Nt)}}},this.readRenderTargetPixelsAsync=async function(T,F,W,z,H,ct,At,ht=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let _t=Bt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&At!==void 0&&(_t=_t[At]),Array.isArray(_t)&&(_t=_t[0]),_t)if(F>=0&&F<=T.width-z&&W>=0&&W<=T.height-H){let Nt=ot.getBoundFramebuffer(O.READ_FRAMEBUFFER);ot.bindFramebuffer(O.READ_FRAMEBUFFER,_t);let Ht=T.textures[ht],ee=Ht.format,Ct=Ht.type;T.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+ht);let Jt=qu(Ht);if(Jt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Jt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Pe=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,Pe),O.bufferData(O.PIXEL_PACK_BUFFER,ct.byteLength,O.STREAM_READ),O.readPixels(F,W,z,H,it.convert(ee),it.convert(Ct),0),O.bindBuffer(O.PIXEL_PACK_BUFFER,null),ot.bindFramebuffer(O.READ_FRAMEBUFFER,Nt);let me=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await dd(O,me,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,Pe),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,ct),O.bindBuffer(O.PIXEL_PACK_BUFFER,null),O.deleteBuffer(Pe),O.deleteSync(me),ct}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,F=null,W=0){let z=Math.pow(2,-W),H=Math.floor(T.image.width*z),ct=Math.floor(T.image.height*z),At=F!==null?F.x:0,ht=F!==null?F.y:0;Gt.setTexture2D(T,0),ot.activeTexture(O.TEXTURE0),O.copyTexSubImage2D(O.TEXTURE_2D,W,0,0,At,ht,H,ct),ot.unbindTexture()},this.copyTextureToTexture=function(T,F,W=null,z=null,H=0,ct=0){let At,ht,_t,Nt,Ht,ee,Ct,Jt,Pe,me=T.isCompressedTexture?T.mipmaps[ct]:T.image;if(W!==null)At=W.max.x-W.min.x,ht=W.max.y-W.min.y,_t=W.isBox3?W.max.z-W.min.z:1,Nt=W.min.x,Ht=W.min.y,ee=W.isBox3?W.min.z:0;else{let re=Math.pow(2,-H);At=Math.floor(T.width*re),ht=Math.floor(T.height*re),T.isDataArrayTexture?_t=me.depth:T.isData3DTexture?_t=Math.floor(me.depth*re):_t=1,Nt=0,Ht=0,ee=0}z!==null?(Ct=z.x,Jt=z.y,Pe=z.z):(Ct=0,Jt=0,Pe=0);let pe=it.convert(F.format),hn=it.convert(F.type),Rt;F.isData3DTexture?(Gt.setTexture3D(F,0),Rt=O.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(Gt.setTexture2DArray(F,0),Rt=O.TEXTURE_2D_ARRAY):(Gt.setTexture2D(F,0),Rt=O.TEXTURE_2D),ot.activeTexture(O.TEXTURE0),ot.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,F.flipY),ot.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),ot.pixelStorei(O.UNPACK_ALIGNMENT,F.unpackAlignment);let Tn=ot.getParameter(O.UNPACK_ROW_LENGTH),le=ot.getParameter(O.UNPACK_IMAGE_HEIGHT),Ss=ot.getParameter(O.UNPACK_SKIP_PIXELS),un=ot.getParameter(O.UNPACK_SKIP_ROWS),qa=ot.getParameter(O.UNPACK_SKIP_IMAGES);ot.pixelStorei(O.UNPACK_ROW_LENGTH,me.width),ot.pixelStorei(O.UNPACK_IMAGE_HEIGHT,me.height),ot.pixelStorei(O.UNPACK_SKIP_PIXELS,Nt),ot.pixelStorei(O.UNPACK_SKIP_ROWS,Ht),ot.pixelStorei(O.UNPACK_SKIP_IMAGES,ee);let Yi=T.isDataArrayTexture||T.isData3DTexture,ws=F.isDataArrayTexture||F.isData3DTexture;if(T.isDepthTexture){let re=Bt.get(T),Qe=Bt.get(F),li=Bt.get(re.__renderTarget),ge=Bt.get(Qe.__renderTarget);ot.bindFramebuffer(O.READ_FRAMEBUFFER,li.__webglFramebuffer),ot.bindFramebuffer(O.DRAW_FRAMEBUFFER,ge.__webglFramebuffer);for(let qe=0;qe<_t;qe++)Yi&&(O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Bt.get(T).__webglTexture,H,ee+qe),O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Bt.get(F).__webglTexture,ct,Pe+qe)),O.blitFramebuffer(Nt,Ht,Nt+At,Ht+ht,Ct,Jt,Ct+At,Jt+ht,O.DEPTH_BUFFER_BIT,O.NEAREST);ot.bindFramebuffer(O.READ_FRAMEBUFFER,null),ot.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else if(H!==0||T.isRenderTargetTexture||Bt.has(T)){let re=Bt.get(T),Qe=Bt.get(F);ot.bindFramebuffer(O.READ_FRAMEBUFFER,U),ot.bindFramebuffer(O.DRAW_FRAMEBUFFER,B);for(let li=0;li<_t;li++)Yi?O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,re.__webglTexture,H,ee+li):O.framebufferTexture2D(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,re.__webglTexture,H),ws?O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Qe.__webglTexture,ct,Pe+li):O.framebufferTexture2D(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,Qe.__webglTexture,ct),H!==0?O.blitFramebuffer(Nt,Ht,Nt+At,Ht+ht,Ct,Jt,Ct+At,Jt+ht,O.COLOR_BUFFER_BIT,O.NEAREST):ws?O.copyTexSubImage3D(Rt,ct,Ct,Jt,Pe+li,Nt,Ht,At,ht):O.copyTexSubImage2D(Rt,ct,Ct,Jt,Nt,Ht,At,ht);ot.bindFramebuffer(O.READ_FRAMEBUFFER,null),ot.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else ws?T.isDataTexture||T.isData3DTexture?O.texSubImage3D(Rt,ct,Ct,Jt,Pe,At,ht,_t,pe,hn,me.data):F.isCompressedArrayTexture?O.compressedTexSubImage3D(Rt,ct,Ct,Jt,Pe,me.width,me.height,_t,pe,me.data):O.texSubImage3D(Rt,ct,Ct,Jt,Pe,At,ht,_t,pe,hn,me):T.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,ct,Ct,Jt,At,ht,pe,hn,me.data):T.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,ct,Ct,Jt,me.width,me.height,pe,me.data):O.texSubImage2D(O.TEXTURE_2D,ct,Ct,Jt,At,ht,pe,hn,me);ot.pixelStorei(O.UNPACK_ROW_LENGTH,Tn),ot.pixelStorei(O.UNPACK_IMAGE_HEIGHT,le),ot.pixelStorei(O.UNPACK_SKIP_PIXELS,Ss),ot.pixelStorei(O.UNPACK_SKIP_ROWS,un),ot.pixelStorei(O.UNPACK_SKIP_IMAGES,qa),ct===0&&F.generateMipmaps===!0&&F.mipmapsAutoUpdate===!0&&O.generateMipmap(Rt),ot.unbindTexture()},this.initRenderTarget=function(T){Bt.get(T).__webglFramebuffer===void 0&&Gt.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?Gt.setTextureCube(T,0):T.isData3DTexture?Gt.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?Gt.setTexture2DArray(T,0):Gt.setTexture2D(T,0),ot.unbindTexture()},this.resetState=function(){q=0,V=0,Y=null,ot.reset(),ft.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Yn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ne._getDrawingBufferColorSpace(t),e.unpackColorSpace=ne._getUnpackColorSpace()}};var Vv="varying vec2 vUv; void main(){ vUv=uv; gl_Position=vec4(position.xy,0.,1.); }",su=new Se;su.setAttribute("position",new ie([-1,-1,0,3,-1,0,-1,3,0],3));su.setAttribute("uv",new ie([0,0,2,0,0,2],2));var Lr=(s,t)=>new Le({vertexShader:Vv,fragmentShader:s,uniforms:t,depthTest:!1,depthWrite:!1,toneMapped:!1}),Ca={low:{px:1280*720,msaa:0,shadow:1024,refl:.3,bloom:4,ao:0},medium:{px:1600*900,msaa:2,shadow:1536,refl:.4,bloom:5,ao:1},high:{px:1920*1080,msaa:4,shadow:2048,refl:.5,bloom:6,ao:1},ultra:{px:2880*1620,msaa:4,shadow:3072,refl:.5,bloom:6,ao:1}},Jl=class{constructor(t){let e=this.r=new Yl({canvas:t,antialias:!1,powerPreference:"high-performance",stencil:!1,depth:!1,alpha:!1});e.toneMapping=Qn,e.outputColorSpace=Qi,e.shadowMap.enabled=!0,e.shadowMap.type=Fs,e.shadowMap.autoUpdate=!1,e.info.autoReset=!1,this.cam=new Xe(50,16/9,.08,900),this.cam.layers.enable(1),this.q="high",this.scale=1,this.dyn=!0,this.targetFps=60,this.scene=new kn,this.fs=new Qt(su,null),this.fs.frustumCulled=!1,this.fsScene=new kn,this.fsScene.add(this.fs),this.fsCam=new Ns,this.grade={exposure:1,bloom:.55,tint:new bt(1,1,1),contrast:1.06,sat:1.06,vig:.28,lift:new bt(0,0,0),flash:0,fade:0},this.refl={cam:new Xe,matrix:new Ut,on:!0,tex:{value:null},size:{value:new St},mat:{value:null}},this.refl.mat.value=this.refl.matrix,this.bright=Lr("varying vec2 vUv; uniform sampler2D t; uniform vec2 px; void main(){ vec3 c=vec3(0.); c+=min(texture2D(t,vUv+px*vec2(-.5,-.5)).rgb,vec3(14.)); c+=min(texture2D(t,vUv+px*vec2(.5,-.5)).rgb,vec3(14.)); c+=min(texture2D(t,vUv+px*vec2(-.5,.5)).rgb,vec3(14.)); c+=min(texture2D(t,vUv+px*vec2(.5,.5)).rgb,vec3(14.)); c*=.25; float l=max(c.r,max(c.g,c.b)); float s=clamp(l-.95+.35,0.,.7); s=s*s/1.4; gl_FragColor=vec4(c*max(s,l-.95)/max(l,1e-4),1.); }",{t:{value:null},px:{value:new St}}),this.down=Lr("varying vec2 vUv; uniform sampler2D t; uniform vec2 px; void main(){ vec3 c=texture2D(t,vUv).rgb*4.; c+=texture2D(t,vUv+px).rgb+texture2D(t,vUv-px).rgb+texture2D(t,vUv+vec2(px.x,-px.y)).rgb+texture2D(t,vUv+vec2(-px.x,px.y)).rgb; gl_FragColor=vec4(c/8.,1.); }",{t:{value:null},px:{value:new St}}),this.up=Lr("varying vec2 vUv; uniform sampler2D t,b; uniform vec2 px; uniform float k; void main(){ vec3 c=vec3(0.); c+=texture2D(t,vUv+vec2(-px.x*2.,0.)).rgb+texture2D(t,vUv+vec2(px.x*2.,0.)).rgb+texture2D(t,vUv+vec2(0.,px.y*2.)).rgb+texture2D(t,vUv+vec2(0.,-px.y*2.)).rgb; c+=2.*(texture2D(t,vUv+px).rgb+texture2D(t,vUv-px).rgb+texture2D(t,vUv+vec2(px.x,-px.y)).rgb+texture2D(t,vUv+vec2(-px.x,px.y)).rgb); gl_FragColor=vec4(texture2D(b,vUv).rgb+c/12.*k,1.); }",{t:{value:null},b:{value:null},px:{value:new St},k:{value:.85}});let n="uniform highp sampler2D d; uniform vec4 pr; uniform vec2 nf; float vz(vec2 u){ float z=textureLod(d,u,0.).r*2.-1.; return 2.*nf.x*nf.y/(nf.y+nf.x-z*(nf.y-nf.x)); } vec3 vp(vec2 u){ float z=vz(u); return vec3((u*2.-1.)*pr.xy*z,-z); }";this.ao=Lr(`varying vec2 vUv; ${n} uniform vec2 px; uniform float ph;
      void main(){ vec3 P=vp(vUv); float z=-P.z; if(z>42.){ gl_FragColor=vec4(1.,z,0.,1.); return; }
        vec3 r=vp(vUv+vec2(px.x,0.))-P,l=P-vp(vUv-vec2(px.x,0.)),u=vp(vUv+vec2(0.,px.y))-P,b=P-vp(vUv-vec2(0.,px.y)); vec3 dx=abs(r.z)<abs(l.z)?r:l, dy=abs(u.z)<abs(b.z)?u:b; vec3 N=normalize(cross(dx,dy));
        float ign=fract(52.9829189*fract(dot(floor(gl_FragCoord.xy),vec2(.06711056,.00583715)))), o=0.;
        for(int k=0;k<2;k++){ float R=k==0?.16:.62; vec2 sr=min(vec2(R/z)/pr.xy*.5,vec2(.16)); float s=0.; for(int i=0;i<7;i++){ float f=(float(i)+.5+ign*.5)/7.5, a=(float(i)*2.39996+ign*6.2831+float(k)*1.3); vec3 v=vp(vUv+vec2(cos(a),sin(a))*f*sr)-P; float vv=dot(v,v), vn=dot(v,N)-.0028*z; float fa=max(1.-vv/(R*R),0.); s+=max(vn,0.)*inversesqrt(vv+1e-5)*fa; } o+=s/7.*(k==0?1.05:1.25); }
        gl_FragColor=vec4(clamp(1.-o,0.,1.),z,0.,1.); }`,{d:{value:null},pr:{value:new Xt},nf:{value:new St(.08,900)},px:{value:new St},ph:{value:0}}),this.aoBlur=Lr("varying vec2 vUv; uniform sampler2D t; uniform vec2 px; void main(){ vec2 c=texture2D(t,vUv).rg; float s=c.r*1.2,w=1.2; for(int i=-3;i<=3;i++){ if(i==0) continue; vec2 q=textureLod(t,vUv+px*float(i),0.).rg; float k=exp(-abs(q.g-c.g)*18./max(c.g*.25,1.))*(1.-abs(float(i))*.17); s+=q.r*k; w+=k; } gl_FragColor=vec4(s/w,c.g,0.,1.); }",{t:{value:null},px:{value:new St}}),this.final=Lr(`varying vec2 vUv; uniform sampler2D t,b,ao; uniform vec2 px; uniform float aoK,exposure,bloom,contrast,sat,vig,sharp,time,flash,fade; uniform vec3 tint,lift;
      vec3 aces(vec3 v){ mat3 a=mat3(.59719,.07600,.02840,.35458,.90834,.13383,.04823,.01566,.83777); mat3 o=mat3(1.60475,-.10208,-.00327,-.53108,1.10813,-.07276,-.07367,-.00605,1.07602); v=a*v; v=(v*(v+.0245786)-.000090537)/(v*(.983729*v+.4329510)+.238081); return clamp(o*v,0.,1.); }
      vec3 neu(vec3 c){ float x=min(c.r,min(c.g,c.b)), o=x<.08?x-6.25*x*x:.04; c-=o; float p=max(c.r,max(c.g,c.b)); const float s=.70; if(p<s) return c; float d=1.-s, n=1.-d*d/(p+d-s); c*=n/p; float g=1.-1./(.16*(p-n)+1.); return mix(c,vec3(n),g); }
      float h(vec2 p){ return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453); }
      vec3 tm(vec3 c){ return c/(1.+max(c.r,max(c.g,c.b))); }
      void main(){ vec3 c=texture2D(t,vUv).rgb; vec3 n=tm(texture2D(t,vUv+vec2(0.,px.y)).rgb),s=tm(texture2D(t,vUv-vec2(0.,px.y)).rgb),e=tm(texture2D(t,vUv+vec2(px.x,0.)).rgb),w=tm(texture2D(t,vUv-vec2(px.x,0.)).rgb); vec3 m=tm(c); vec3 lo=min(m,min(min(n,s),min(e,w))),hi=max(m,max(max(n,s),max(e,w))); vec3 q=clamp(m+(m*4.-n-s-e-w)*sharp,lo,hi); q=clamp(q,0.,.995); c=q/(1.-max(q.r,max(q.g,q.b))); float A=mix(1.,texture2D(ao,vUv).r,aoK); A=mix(A,1.,smoothstep(1.2,3.2,max(c.r,max(c.g,c.b)))); c*=mix(vec3(A),vec3(1.),(1.-A)*.35*clamp(c,0.,1.));
        c+=texture2D(b,vUv).rgb*bloom; vec2 d=vUv-.5; c*=mix(1.,smoothstep(.95,.25,length(d*vec2(1.,.82))),vig); c=c*exposure*tint; c=mix(neu(c),aces(c*1.12),.28); c=pow(c,vec3(1./2.2)); c=(c-.5)*contrast+.5+lift*(1.-c); float l=dot(c,vec3(.2126,.7152,.0722)); c=mix(vec3(l),c,sat); c=mix(c,vec3(1.),flash); c*=1.-fade; c+=(h(vUv*913.+time)-.5)/200.; gl_FragColor=vec4(c,1.); }`,{t:{value:null},b:{value:null},ao:{value:null},aoK:{value:1},px:{value:new St},exposure:{value:1},bloom:{value:.6},contrast:{value:1},sat:{value:1},vig:{value:.3},sharp:{value:.16},time:{value:0},tint:{value:null},lift:{value:null},flash:{value:0},fade:{value:0}}),this.gl=e.getContext(),this.ext=this.gl.getExtension("EXT_disjoint_timer_query_webgl2"),this.queries=[],this.gpuMs=0,this.ft=[],this.hold=0,this.good=0,this.cap=1,this.resize(),addEventListener("resize",()=>this.resize())}setQuality(t){this.q=Ca[t]?t:"high",this.scale=1,this.cap=1,this.resize(),this.onQuality&&this.onQuality(Ca[this.q])}resize(){let t=Ca[this.q],e=innerWidth*devicePixelRatio,n=innerHeight*devicePixelRatio;if(e<2||n<2){if(this.rt)return;e=1280,n=720}this.r.setPixelRatio(1);let i=Math.min(1,Math.sqrt(2560*1440/(e*n)))*1;this.r.setSize(Math.round(e*i),Math.round(n*i),!1),this.W=Math.round(e*i),this.H=Math.round(n*i);let r=Math.min(1,Math.sqrt(t.px/(e*n))/i)*this.scale,a=this.rw=Math.max(320,Math.round(this.W*r)),o=this.rh=Math.max(180,Math.round(this.H*r)),l=[this.rt,this.rrt,this.ao1,this.ao2,...this.mips||[]];this.rt&&this.rt.depthTexture&&this.rt.depthTexture.dispose();for(let f of l)f&&f.dispose();let c={type:In,colorSpace:Qi};if(this.rt=new Ie(a,o,{...c,samples:t.msaa,stencilBuffer:!1,depthTexture:t.ao?new pi(a,o,Vn):null}),this.ao1=this.ao2=null,t.ao){let f={type:In,format:Ci,depthBuffer:!1,minFilter:$e,magFilter:$e};this.ao1=new Ie(a>>1,o>>1,f),this.ao2=new Ie(a>>1,o>>1,f)}this.rrt=new Ie(Math.round(a*t.refl),Math.round(o*t.refl),{...c,generateMipmaps:!0,minFilter:Vi,magFilter:$e}),this.refl.tex.value=this.rrt.texture,this.refl.size.value.set(this.rrt.width,this.rrt.height),this.mips=[];let h=a>>1,u=o>>1;for(let f=0;f<t.bloom;f++)this.mips.push(new Ie(Math.max(2,h),Math.max(2,u),{...c,depthBuffer:!1})),this.mips.push(new Ie(Math.max(2,h),Math.max(2,u),{...c,depthBuffer:!1})),h>>=1,u>>=1;this.cam.aspect=e/n,this.cam.updateProjectionMatrix()}pass(t,e){this.fs.material=t,this.r.setRenderTarget(e),this.r.render(this.fsScene,this.fsCam)}reflect(t){let e=this.cam,n=this.refl.cam;e.updateMatrixWorld();let i=e.matrixWorld.elements;n.position.set(i[12],-i[13],i[14]);let r=new D(-i[8],i[9],-i[10]),a=new D(i[4],-i[5],i[6]);n.up.copy(a).negate(),n.lookAt(n.position.clone().add(r)),n.near=e.near,n.far=e.far,n.updateMatrixWorld(),n.projectionMatrix.copy(e.projectionMatrix),this.refl.matrix.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1).multiply(n.projectionMatrix).multiply(n.matrixWorldInverse);let o=new On(new D(0,1,0),-.004).applyMatrix4(n.matrixWorldInverse),l=new Xt(o.normal.x,o.normal.y,o.normal.z,o.constant),c=n.projectionMatrix.elements,h=new Xt((Math.sign(l.x)+c[8])/c[0],(Math.sign(l.y)+c[9])/c[5],-1,(1+c[10])/c[14]);l.multiplyScalar(2/l.dot(h)),c[2]=l.x,c[6]=l.y,c[10]=l.z+1,c[14]=l.w,n.projectionMatrixInverse.copy(n.projectionMatrix).invert(),this.r.setRenderTarget(this.rrt),this.r.clear(),this.r.render(t,n)}render(t,e,n=.016){let i=this.r,r=this.grade;i.info.reset(),this._poll();let a=null;if(this.ext&&this.queries.length<4&&(a=this.gl.createQuery(),this.gl.beginQuery(this.ext.TIME_ELAPSED_EXT,a)),i.shadowMap.needsUpdate=!0,e&&this.refl.on&&(e.visible=!1,this.reflect(t),e.visible=!0),i.setRenderTarget(this.rt),i.clear(),i.render(t,this.cam),this.ao1){let u=this.ao.uniforms,f=this.aoBlur.uniforms,d=this.cam,m=Math.tan(d.fov*Math.PI/360)/d.zoom,y=1/this.ao1.width,g=1/this.ao1.height;u.d.value=this.rt.depthTexture,u.pr.value.set(m*d.aspect,m,0,0),u.nf.value.set(d.near,d.far),u.px.value.set(y,g),this.pass(this.ao,this.ao1),f.t.value=this.ao1.texture,f.px.value.set(y,0),this.pass(this.aoBlur,this.ao2),f.t.value=this.ao2.texture,f.px.value.set(0,g),this.pass(this.aoBlur,this.ao1)}let o=this.mips,l=o.length/2;this.bright.uniforms.t.value=this.rt.texture,this.bright.uniforms.px.value.set(1/this.rw,1/this.rh),this.pass(this.bright,o[0]);for(let u=1;u<l;u++){let f=o[(u-1)*2];this.down.uniforms.t.value=f.texture,this.down.uniforms.px.value.set(1/f.width,1/f.height),this.pass(this.down,o[u*2])}let c=o[(l-1)*2];for(let u=l-2;u>=0;u--)this.up.uniforms.t.value=c.texture,this.up.uniforms.b.value=o[u*2].texture,this.up.uniforms.px.value.set(.5/c.width,.5/c.height),this.pass(this.up,o[u*2+1]),c=o[u*2+1];let h=this.final.uniforms;h.t.value=this.rt.texture,h.b.value=c.texture,h.ao.value=this.ao1?this.ao1.texture:null,h.aoK.value=this.ao1?r.ao??1:0,h.px.value.set(1/this.rw,1/this.rh),h.exposure.value=r.exposure,h.bloom.value=r.bloom*.3,h.contrast.value=r.contrast,h.sat.value=r.sat,h.vig.value=r.vig,h.tint.value=r.tint,h.lift.value=r.lift,h.flash.value=r.flash,h.fade.value=r.fade,h.time.value=(h.time.value+n)%7,this.pass(this.final,null),a&&(this.gl.endQuery(this.ext.TIME_ELAPSED_EXT),this.queries.push(a))}_poll(){let t=this.gl;for(;this.queries.length&&t.getQueryParameter(this.queries[0],t.QUERY_RESULT_AVAILABLE);){let e=this.queries.shift();t.getParameter(this.ext.GPU_DISJOINT_EXT)||(this.gpuMs+=(t.getQueryParameter(e,t.QUERY_RESULT)/1e6-this.gpuMs)*.1),t.deleteQuery(e)}}adapt(t){if(!this.dyn||document.hidden||t>120||(this.ft.push(t),this.ft.length<45))return;let e=this.ft.slice().sort((i,r)=>i-r)[33];this.ft.length=0;let n=1e3/this.targetFps;if(e>n*1.13&&this.scale>.55)this.cap=this.scale,this.scale=Math.max(.55,this.scale*(e>n*1.5?.8:.9)),this.good=0,this.resize();else if(this.scale<1&&e<n*1.04&&(this.gpuMs===0||this.gpuMs<n*.62)&&++this.good>6){this.good=0;let i=Math.min(1,this.scale*1.1);(i<this.cap||this.gpuMs&&this.gpuMs<n*.5)&&(this.scale=i,this.resize())}}};function jd(s,t=!1){let e=s[0].index!==null,n=new Set(Object.keys(s[0].attributes)),i=new Set(Object.keys(s[0].morphAttributes)),r={},a={},o=s[0].morphTargetsRelative,l=new Se;l.morphTargetsRelative=o;let c=0;for(let h=0;h<s.length;++h){let u=s[h],f=0,d=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let m in u.attributes){if(!n.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+m+'" attribute exists among all geometries, or in none of them.'),null;r[m]===void 0&&(r[m]=[]),r[m].push(u.attributes[m]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let m in u.morphAttributes){if(!i.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(u.morphAttributes[m].length!==s[0].morphAttributes[m].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+m+'" morph attribute.'),null;a[m]===void 0&&(a[m]=[]),a[m].push(u.morphAttributes[m]),d++}if(d!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(t){let m;if(e)m=u.index.count;else if(u.attributes.position!==void 0)m=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,m,h),c+=m}}if(e){let h=0,u=[];for(let f=0;f<s.length;++f){let d=s[f].index;for(let m=0;m<d.count;++m)u.push(d.getX(m)+h);h+=s[f].attributes.position.count}l.setIndex(u)}for(let h in r){let u=Jd(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in a){let u=a[h][0].length;if(u!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let f=0;f<u;++f){let d=[];for(let y=0;y<a[h].length;++y)d.push(a[h][y][f]);let m=Jd(d);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(m)}}}return l}function Jd(s){let t,e,n,i=-1,r=0;for(let c=0;c<s.length;++c){let h=s[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let u=h.isInterleavedBufferAttribute?xn:h.gpuType;if(i===-1&&(i=u),i!==u)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let a=new t(r),o=new ve(a,e,n),l=0;for(let c=0;c<s.length;++c){let h=s[c];if(h.isInterleavedBufferAttribute){let u=l/e;for(let f=0,d=h.count;f<d;f++)for(let m=0;m<e;m++){let y=h.getComponent(f,m);o.setComponent(f+u,m,y)}}else a.set(h.array,l);l+=h.count*e}return i!==void 0&&(o.gpuType=i),o}var Gv=new Float64Array(1),PM=new Int32Array(Gv.buffer);var Pa=new D;function ei(s,t,e,n,i,r){let a=2*Math.PI*i/4,o=Math.max(r-2*i,0),l=Math.PI/4;Pa.copy(t),Pa[n]=0,Pa.normalize();let c=.5*a/(a+o),h=1-Pa.angleTo(s)/l;return Math.sign(Pa[e])===1?h*c:o/(a+o)+c+c*(1-h)}var Dr=class s extends zn{constructor(t=1,e=1,n=1,i=2,r=.1){let a=i*2+1;if(r=Math.min(t/2,e/2,n/2,r),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:n,segments:i,radius:r},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let l=new D,c=new D,h=new D(t,e,n).divideScalar(2).subScalar(r),u=this.attributes.position.array,f=this.attributes.normal.array,d=this.attributes.uv.array,m=u.length/6,y=new D,g=.5/a;for(let x=0,S=0;x<u.length;x+=3,S+=2)switch(l.fromArray(u,x),c.copy(l),c.x-=Math.sign(c.x)*g,c.y-=Math.sign(c.y)*g,c.z-=Math.sign(c.z)*g,c.normalize(),u[x+0]=h.x*Math.sign(l.x)+c.x*r,u[x+1]=h.y*Math.sign(l.y)+c.y*r,u[x+2]=h.z*Math.sign(l.z)+c.z*r,f[x+0]=c.x,f[x+1]=c.y,f[x+2]=c.z,Math.floor(x/m)){case 0:y.set(1,0,0),d[S+0]=ei(y,c,"z","y",r,n),d[S+1]=1-ei(y,c,"y","z",r,e);break;case 1:y.set(-1,0,0),d[S+0]=1-ei(y,c,"z","y",r,n),d[S+1]=1-ei(y,c,"y","z",r,e);break;case 2:y.set(0,1,0),d[S+0]=1-ei(y,c,"x","z",r,t),d[S+1]=ei(y,c,"z","x",r,n);break;case 3:y.set(0,-1,0),d[S+0]=1-ei(y,c,"x","z",r,t),d[S+1]=1-ei(y,c,"z","x",r,n);break;case 4:y.set(0,0,1),d[S+0]=1-ei(y,c,"x","y",r,t),d[S+1]=1-ei(y,c,"y","x",r,e);break;case 5:y.set(0,0,-1),d[S+0]=ei(y,c,"x","y",r,t),d[S+1]=1-ei(y,c,"y","x",r,e);break}}static fromJSON(t){return new s(t.width,t.height,t.depth,t.segments,t.radius)}};var gi={lab:{name:"The Lab",sub:"Private gym",floor:"blackout",hoop:"wall"},roof:{name:"Rooftop 88",sub:"Downtown, midnight",floor:"midnight",hoop:"stand"},beach:{name:"Sunset Strip",sub:"Beachfront blacktop",floor:"venice",hoop:"stand"},arena:{name:"The Main Event",sub:"Sold out arena",floor:"maple",hoop:"stand"}},ru=s=>()=>(s=s*16807%2147483647)/2147483647;function Wv(s,t){return s.onBeforeCompile=e=>{e.uniforms.uRoom={value:new Xt(...t||[999,-999,999,999])},e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vWp; varying vec3 vWn;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vec4 wpq=vec4(position,1.);
#ifdef USE_INSTANCING
wpq=instanceMatrix*wpq;
#endif
vWp=(modelMatrix*wpq).xyz; vWn=mat3(modelMatrix)*normal;`),e.fragmentShader=e.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vWp; varying vec3 vWn; uniform vec4 uRoom;`).replace("#include <aomap_fragment>","{ vec3 an=abs(normalize(vWn)); float a=1.; a*=mix(1.,.45+.55*smoothstep(0.,1.5,vWp.y),1.-an.y); a*=mix(1.,.6+.4*smoothstep(0.,2.,uRoom.x-abs(vWp.x)),1.-an.x); a*=mix(1.,.6+.4*smoothstep(0.,2.,vWp.z-uRoom.y),1.-an.z); a*=mix(1.,.62+.38*smoothstep(0.,2.2,uRoom.w-vWp.y),1.-an.y); reflectedLight.indirectDiffuse*=a; reflectedLight.indirectSpecular*=a; reflectedLight.directDiffuse*=mix(1.,a,.35); }")},s.customProgramCacheKey=()=>"static",s}var Nr=class{constructor(t,e){this.g=t,this.m=new Map,this.room=e}mat(t,e=.8,n=0,i={}){let r=JSON.stringify([t,e,n,i]);return this.m.has(r)||this.m.set(r,{mat:Wv(new De({color:t,roughness:e,metalness:n,...i}),this.room),list:[],cast:!0}),this.m.get(r)}glow(t,e=3){let n="g"+t+e;if(!this.m.has(n)){let i=new bt(t).multiplyScalar(e);this.m.set(n,{mat:new Kn({color:i}),list:[],cast:!1})}return this.m.get(n)}put(t,e,n=0,i=0,r=0,a=0,o=0,l=0,c=1){let h=t.index?t.toNonIndexed():t.clone();for(let u of Object.keys(h.attributes))["position","normal","uv"].includes(u)||h.deleteAttribute(u);h.applyMatrix4(new Ut().compose(new D(n,i,r),new Ge().setFromEuler(new Bn(a,o,l)),typeof c=="number"?new D(c,c,c):new D(...c))),e.list.push(h)}box(t,e,n,i,r,a,o,l,c,h){this.put(new zn(e,n,i),t,r,a,o,l,c,h)}rbox(t,e,n,i,r,a,o,l,c,h,u){this.put(new Dr(e,n,i,2,r),t,a,o,l,c,h,u)}cyl(t,e,n,i,r,a,o,l,c,h,u=20){this.put(new mi(e,n,i,u),t,r,a,o,l,c,h)}tube(t,e,n,i=40){this.put(new da(new _r(e.map(r=>new D(...r)),!1,"centripetal"),i,n,8),t)}done(t=!1){for(let{mat:e,list:n,cast:i}of this.m.values()){if(!n.length)continue;let r=new Qt(jd(n),e);r.receiveShadow=i,r.castShadow=t&&i,r.matrixAutoUpdate=!1,this.g.add(r);for(let a of n)a.dispose()}}};function au(s,t,e,n,i,r=900,a=.72,o){let l=document.createElement("canvas");l.width=512,l.height=Math.round(512*e/t);let c=l.getContext("2d");c.fillStyle=i,c.fillRect(0,0,l.width,l.height),c.fillStyle=n,c.textAlign="center",c.textBaseline="middle";let h=s.split(`
`);h.forEach((f,d)=>{c.font=`italic ${r} ${l.height*a/h.length}px "Barlow Condensed", Bahnschrift, Impact`,c.fillText(f,256,l.height*((d+.54)/h.length),470)}),o&&o(c,l);let u=new gn(l);return u.colorSpace=Ee,u.anisotropy=8,u}function jl(s,t,e,n,i,r,a,o=0,l=0,c=0,h=0){let u=new Qt(new Ae(e,n),l?new Kn({map:t,color:new bt(l,l,l)}):new De({map:t,roughness:.75}));return u.position.set(i,r,a),u.rotation.set(c,o,h,"YXZ"),u.receiveShadow=!0,s.add(u),u}function Qd(s,t,e,n,i,r={}){let a=c=>({value:new bt(c)}),o=new Le({side:rn,depthWrite:!1,fog:!1,uniforms:{a:a(s),b:a(t),c:a(e),s:a(n),d:{value:new D(...i).normalize()},st:{value:r.stars||0},cl:{value:r.clouds||0},disc:{value:r.disc||0},hz:{value:r.hz??0}},vertexShader:"varying vec3 v; void main(){ v=position; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:`varying vec3 v; uniform vec3 a,b,c,s,d; uniform float st,cl,disc,hz; float h(vec2 p){ return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453); } float n(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+1.),f.x),f.y); } float fb(vec2 p){ float r=0.,k=.5; for(int i=0;i<5;i++){ r+=k*n(p); p=p*2.03+1.7; k*=.5; } return r; }
      void main(){ vec3 q=normalize(v); float y=q.y-hz; vec3 col=mix(b,a,smoothstep(.02,.55,y)); col=mix(c,col,smoothstep(-.06,.16,y)); float sd=max(dot(q,d),0.); col+=s*(pow(sd,6.)*.35+pow(sd,60.)*.8); col+=s*disc*smoothstep(.9991,.9995,sd)*14.; if(cl>0.&&y>0.){ vec2 p=q.xz/(y+.12); float f=fb(p*.9+vec2(3.,0.)); float m=smoothstep(.48,.78,f)*smoothstep(.0,.12,y); float l=smoothstep(.45,.9,fb(p*.9+d.xz*.25+vec2(3.,0.))); vec3 cc=mix(s*1.25+b*.5,a*.7+b*.3,l); col=mix(col,cc,m*cl); } if(st>0.){ vec2 p=vec2(atan(q.x,q.z)*120.,q.y*150.); vec2 g=floor(p); float r=h(g); col+=st*step(.985,r)*smoothstep(.35,.0,length(fract(p)-.5))*vec3(.8,.9,1.)*smoothstep(.1,.5,y)*(r-.985)*80.; } gl_FragColor=vec4(col,1.); }`}),l=new Qt(new jn(400,48,32),o);return l.frustumCulled=!1,l.renderOrder=-1,l}function tp(s){let r=new Nr(s,[12,-4.6,21,9.2]),a=r.mat("#a6a6ab",.95,0,{emissive:"#d9dce6",emissiveIntensity:.06}),o=r.mat("#23252a",.6,.1),l=r.mat("#7f8289",.55),c=r.mat("#8f9299",.45,.05),h=r.mat("#dba50a",.6),u=r.mat("#b6b6bb",.75),f=r.mat("#adb0b6",.85),d=r.mat("#6d7077",.6,.3),m=r.mat("#15171c",.95),y=r.mat("#94949a",.8);r.box(a,24,9.2,.3,0,9.2/2,-4.6-.15),r.box(a,24,9.2,.3,0,9.2/2,21+.15),r.box(a,.3,9.2,21- -4.6,12+.15,9.2/2,(-4.6+21)/2),r.box(a,.3,9.2,21- -4.6,-12-.15,9.2/2,(-4.6+21)/2),r.box(r.mat("#9a9ca2",.95),24,.3,21- -4.6,0,9.2+.15,(-4.6+21)/2);let g=(v,p,M=.62,A=2.75)=>{r.box(u,p+.16,M-.08,.34,v,(M-.08)/2,-4.6+.17),r.box(o,p+.2,.035,.36,v,M-.07,-4.6+.18),r.box(l,p,A,.06,v,M+A/2,-4.6+.05);let C=3;for(let I=0;I<C;I++)for(let[L,U]of[[0,.36],[.36,.78],[.78,1]])r.box(c,p/C-.07,A*(U-L)-.06,.02,v-p/2+(I+.5)*p/C,M+A*(L+U)/2,-4.6+.085);for(let I=0;I<=C;I++)r.box(o,I%C?.032:.075,A,.07,v-p/2+I*p/C,M+A/2,-4.6+.11);for(let I of[0,.36,.78,1])r.box(o,p+(I%1?0:.08),I%1?.022:.05,.07,v,M+I*A,-4.6+.11);r.box(u,p+.22,.34,.3,v,M+A+.22,-4.6+.15),r.box(o,p+.3,.04,.34,v,M+A+.41,-4.6+.17)};g(0,3.15),g(-3.62,3.15);let x=(v,p,M)=>{for(let A of[0,.3]){let R=p-A,C=[[v-R,0,-4.6+.02],[v-R,M*.5,-4.6+.02],[v-R,M,-4.6+.02]];for(let I=1;I<14;I++){let L=Math.PI-I/14*Math.PI;C.push([v+Math.cos(L)*R,M+Math.sin(L)*R*1.05,-4.6+.02])}C.push([v+R,M,-4.6+.02],[v+R,M*.5,-4.6+.02],[v+R,0,-4.6+.02]),r.tube(o,C,.024,110)}};x(4.15,1.75,3.7),x(-7.75,1.75,3.7),r.box(h,1.12,2.02,.07,7.35,1.01,-4.6+.04),r.box(o,.02,2.02,.075,7.35,1.01,-4.6+.045);let S=au("ISO",.8,.34,"#f4f1e6","#dba50a",900,.95);jl(s,S,.74,.31,7.35,1.42,-4.6+.084).layers.set(1);let w=4.12;r.box(h,24,.05,.02,0,w,-4.6+.012);for(let v of[-1,1])r.box(h,.02,.05,21- -4.6,v*(12-.012),w,8);{let v=document.createElement("canvas");v.width=1024,v.height=64;let p=v.getContext("2d");p.fillStyle="#a6a6ab",p.fillRect(0,0,1024,64),p.fillStyle="#b98a08",p.font='italic 800 58px "Barlow Condensed", Bahnschrift, Impact',p.textAlign="center",p.textBaseline="middle",p.fillText("I S O   B A S K E T B A L L",512,35,1e3);let M=new gn(v);M.colorSpace=Ee,M.anisotropy=8;for(let A of[3.6,-8.2])jl(s,M,2.3,.144,A,w,-4.6+.026)}r.box(d,.34,9.2,.34,9.15,9.2/2,-4.6+1),r.box(d,.5,.22,.5,9.15,5.6,-4.6+1),r.box(d,2.9,.16,.2,10.6,3.45,-4.6+1),r.box(d,2.9,.05,.06,10.6,3.95,-4.6+1);for(let v=0;v<15;v++)r.cyl(m,.11,.12,4.4,9.45+v*.185,6.4,-4.6+.8+v%2*.07,0,0,0,10);for(let v of[-1,1]){for(let p=-1;p<20;p+=5.2)r.box(u,.5,9.2,.7,v*(12-.2),9.2/2,p),r.box(y,.54,.22,.74,v*(12-.2),.11,p);for(let p=1.6;p<19;p+=5.2){r.box(u,.34,.56,3.7,v*(12-.17),.28,p),r.box(l,.06,2.75,3.5,v*(12-.05),1.98,p);for(let M=0;M<=3;M++)r.box(o,.07,2.75,M%3?.032:.07,v*(12-.11),1.98,p-1.75+M*1.166);for(let M of[.61,1.6,2.75,3.36])r.box(o,.07,.03,3.5,v*(12-.11),M,p);r.box(u,.3,.34,3.72,v*(12-.15),3.55,p),r.box(o,.34,.04,3.8,v*(12-.17),3.74,p)}r.box(y,.06,.16,21- -4.6,v*(12-.03),.08,8)}r.box(y,24,.16,.06,0,.08,-4.6+.03);for(let v=-9;v<=9;v+=4.5)r.box(u,.02,9.2-4.3,.02,v,4.3+(9.2-4.3)/2,-4.6+.005);for(let v=-2;v<20;v+=4.4)r.box(f,24,.42,.28,0,9.2-.35,v),r.box(f,24,.07,.5,0,9.2-.56,v);r.cyl(r.mat("#8d9097",.5,.5),.34,.34,25,-8.6,9.2-1.05,8,Math.PI/2,0,0,24),r.cyl(r.mat("#8d9097",.5,.5),.24,.24,25,8.9,9.2-1,8,Math.PI/2,0,0,24);let b=r.mat("#2c4476",.4,.3),_=r.glow("#fff6e6",5);for(let v=0;v<=16;v+=4)for(let p of[-7.2,-2.4,2.4,7.2])r.cyl(o,.012,.012,1.6,p,9.2-1.5,v,0,0,0,6),r.cyl(b,.06,.1,.16,p,9.2-2.22,v,0,0,0,20),r.cyl(b,.1,.46,.2,p,9.2-2.4,v,0,0,0,32),r.cyl(_,.33,.33,.03,p,9.2-2.505,v,0,0,0,28);for(let v of[-1,1])for(let p of[4.2,9.4]){r.rbox(o,.45,.06,2.6,.02,v*10.7,.46,p);for(let M of[-1,1])r.box(d,.38,.44,.06,v*10.7,.22,p+M)}return r.done(),{key:["#fff7ee",4.1,[4.2,10,7.8]],hemi:["#f4f6ff","#8f9199",2.3],env:1,grade:{exposure:1.18,contrast:1.03,sat:1.04,tint:[1,1,1.012],bloom:.55,vig:.22},rim:["#ffffff",.35],capture:[0,2.6,6],bg:"#8c8e94"}}function qv(s){let t=new Nr(s),e=t.mat("#33353b",.95),n=t.mat("#14161b",.7,.2),i=t.mat("#4c525c",.45,.7),r=t.mat("#3b2320",.95),a=ru(12);s.add(Qd("#04060f","#0d1a3c","#5a3350","#ff9a5a",[-.6,.02,-1],{stars:1}));let o=13,l=-6.5,c=19;for(let _ of[-1,1])t.box(e,.4,1,c-l,_*o,.5,(l+c)/2),t.box(n,.5,.08,c-l,_*o,1.03,(l+c)/2);t.box(e,o*2,1,.4,0,.5,l),t.box(n,o*2,.08,.5,0,1.03,l),t.box(e,o*2,1,.4,0,.5,c);let h=document.createElement("canvas");h.width=h.height=128;let u=h.getContext("2d");u.strokeStyle="#fff",u.lineWidth=7;for(let _ of[-128,0,128])u.beginPath(),u.moveTo(_,0),u.lineTo(_+128,128),u.moveTo(_+128,0),u.lineTo(_,128),u.stroke();let f=new gn(h);f.wrapS=f.wrapT=Ps,f.anisotropy=16;let d=(_,v,p,M)=>{let A=f.clone();A.repeat.set(_/.16,3.4/.16);let R=new Qt(new Ae(_,3.4),new De({color:"#aeb6c2",alphaMap:A,transparent:!0,side:tn,roughness:.5,metalness:.6,depthWrite:!1}));R.position.set(v,2.75,p),R.rotation.y=M,s.add(R)};d(o*2,0,l,0),d(c-l,o,6.25,Math.PI/2),d(c-l,-o,6.25,Math.PI/2);for(let _=-o;_<=o;_+=3.25)t.cyl(i,.04,.04,3.6,_,2.8,l,0,0,0,10);for(let _ of[-1,1])for(let v=l;v<=c;v+=3.2)t.cyl(i,.04,.04,3.6,_*o,2.8,v,0,0,0,10);for(let _ of[1.15,4.5]){t.cyl(i,.03,.03,o*2,0,_,l,0,0,Math.PI/2,8);for(let v of[-1,1])t.cyl(i,.03,.03,c-l,v*o,_,6.25,Math.PI/2,0,0,8)}t.box(r,5,3.6,3.4,-9.6,1.8,-9.2),t.box(n,5.3,.2,3.7,-9.6,3.7,-9.2);for(let[_,v]of[[9.6,-9],[6.4,-9.4]]){t.rbox(i,2.4,1.7,1.8,.06,_,.95,v),t.cyl(n,.62,.62,.1,_,1.85,v,0,0,0,28);for(let p=0;p<6;p++)t.box(n,2,.05,.04,_,.5+p*.2,v+.92)}let m=t.mat("#4a3425",.95);t.cyl(m,1.9,1.9,3.4,-17,9.2,-16,0,0,0,26),t.put(new yr(2.1,1.3,26),n,-17,11.55,-16);for(let[_,v]of[[-1.3,-1.3],[1.3,-1.3],[-1.3,1.3],[1.3,1.3]])t.box(n,.16,8,.16,-17+_,3.6,-16+v);for(let _ of[8,9.2,10.4])t.cyl(n,1.93,1.93,.07,-17,_,-16,0,0,0,26);let y=t.glow("#ffb25a",9),g=t.mat("#050505",.9);for(let _=0;_<6;_++){let v=l+1+_*4.4,p=[];for(let M=0;M<=16;M++){let A=M/16;p.push([-o+A*o*2,6.2-Math.sin(A*Math.PI)*1.05,v+(_%2?1:-1)*A*1.6])}t.tube(g,p,.012,32);for(let M=1;M<16;M++){let A=p[M];t.put(new jn(.055,10,8),y,A[0],A[1]-.1,A[2])}for(let M of[0,16])t.cyl(i,.05,.05,6.3,p[M][0],3.15,p[M][2],0,0,0,10)}for(let _ of[-1,1])t.cyl(i,.09,.11,7.6,_*11.4,3.8,-4.6,0,0,0,14),t.rbox(n,1.5,.6,.22,.04,_*11.2,7.6,-4.5,.5,_*-.7,0),t.box(t.glow("#dfeaff",10),1.36,.46,.02,_*11.2-_*.07,7.54,-4.38,.5,_*-.7,0);jl(s,au("ROOFTOP 88",6,1.3,"#ff3b2f","#07080c",800,.86),6,1.3,0,7.35,l-.1,0,1.9),t.box(n,6.2,1.5,.1,0,7.35,l-.2);for(let _ of[-2.6,2.6])t.box(i,.1,6.8,.1,_,3.4,l-.25);t.done();let x=420,S=new De({color:"#0b0e16",roughness:.6});S.onBeforeCompile=_=>{_.vertexShader=_.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vP; varying vec3 vS; varying float vR; varying vec3 vN2;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vS=vec3(length(instanceMatrix[0].xyz),length(instanceMatrix[1].xyz),length(instanceMatrix[2].xyz)); vP=position*vS; vN2=normal; vR=fract(sin(instanceMatrix[3].x*12.98+instanceMatrix[3].z*78.2)*43758.5);`),_.fragmentShader=_.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vP; varying vec3 vS; varying float vR; varying vec3 vN2; float hh(vec2 p){ return fract(sin(dot(p,vec2(12.98,78.23)))*43758.54); }`).replace("#include <emissivemap_fragment>","if(abs(vN2.y)<.5){ float u=abs(vN2.x)>.5?vP.z:vP.x; vec2 q=vec2(u/1.25,vP.y/2.1)+vR*10.; vec2 id=floor(q),f=fract(q); float w=step(.24,f.x)*step(f.x,.76)*step(.3,f.y)*step(f.y,.78); float r=hh(id+floor(vR*90.)); float on=step(.70-.18*vR,r); vec3 c=mix(vec3(1.,.72,.38),vec3(.55,.75,1.),step(.8,fract(r*17.3))); totalEmissiveRadiance+=c*w*on*(.2+.8*fract(r*7.7))*.62; totalEmissiveRadiance+=mix(vec3(.034,.022,.040),vec3(.010,.013,.030),smoothstep(0.,70.,vP.y)); }")};let w=new ns(new zn(1,1,1),S,x),b=new Ut;for(let _=0;_<x;_++){let v=a()*6.283,p=48+Math.pow(a(),.7)*230,M=9+a()*16,A=26+a()*40+(a()>.86?60:0)+p*.1;b.makeScale(M,A,9+a()*16),b.setPosition(Math.cos(v)*p,A/2-42,6+Math.sin(v)*p),w.setMatrixAt(_,b)}return w.frustumCulled=!1,s.add(w),{key:["#eef1ff",5.2,[-7,10,5]],hemi:["#8fa4e6","#4a3430",1.35],env:1.1,border:"#2b2d33",fill:["#ffb27a",1.3,[9,6,9]],grade:{exposure:1.3,contrast:1.06,sat:1.08,tint:[1,.985,1.03],bloom:.85,vig:.32},rim:["#a9c0ff",.9],capture:[0,2.4,6],fog:["#1b1f38",60,420],bg:"#0d1a3c"}}function Xv(s,t,e,n,i,r){let a=ru(r),o=s.mat("#6b4a33",.95),l=s.mat("#2c5b2b",.75,0,{side:2}),c=[];for(let m=0;m<=8;m++){let y=m/8;c.push([t+i*y*y,n*y,e+i*.3*y*y])}s.tube(o,c,.15,24);let h=c[8][0],u=c[8][2];for(let m=0;m<9;m++){let y=m/9;s.cyl(o,.19-y*.04,.16-y*.04,.1,t+i*y*y,n*y+.1,e+i*.3*y*y,0,0,0,10)}let f=[];for(let m=0;m<17;m++){let y=m/17*6.283+a()*.3,g=2.7+a()*.8,x=.25+a()*.8,S=Math.cos(y),w=Math.sin(y),b=_=>{let v=g*_*(1-.12*_),p=x*_*1.7-2.5*_*_;return[h+S*v,n+.05+p,u+w*v]};for(let _=1;_<24;_++){let v=_/24,p=b(v),M=b(v+.035),A=.62*Math.sin(Math.PI*Math.min(1,v*.86+.13))+.05;for(let R of[-1,1]){let C=p[0]-w*A*R+S*A*.55,I=p[2]+S*A*R+w*A*.55,L=p[1]-A*.45;f.push(...p,...M,C,L,I)}}}let d=new Se;d.setAttribute("position",new ie(f,3)),d.setAttribute("uv",new ie(new Float32Array(f.length/3*2),2)),d.computeVertexNormals(),s.put(d,l)}function $v(s){let t=new Nr(s),e=t.mat("#c9b196",.95),n=t.mat("#cfa878",1),i=t.mat("#3b4148",.4,.7),r=t.mat("#7b5638",.9),a=t.mat("#f1e8da",.8),o=[-.42,.115,-1];s.add(Qd("#274f9c","#ff9d6a","#ffcf8a","#ffb066",o,{clouds:.85,disc:1}));let l={value:0},c=new Qt(new Ae(900,420,1,1).rotateX(-Math.PI/2),new Le({uniforms:{t:l,d:{value:new D(...o).normalize()}},vertexShader:"varying vec3 w; void main(){ w=(modelMatrix*vec4(position,1.)).xyz; gl_Position=projectionMatrix*viewMatrix*vec4(w,1.); }",fragmentShader:"varying vec3 w; uniform float t; uniform vec3 d; float h(vec2 p){ return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453); } float n(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+1.),f.x),f.y); } float H(vec2 p){ return n(p*.35+t*.25)*.6+n(p*vec2(.9,1.6)-t*.4)*.3+n(p*vec2(2.3,3.6)+t*.7)*.14; } void main(){ vec3 v=normalize(cameraPosition-w); float ds=length(cameraPosition-w), k=clamp(26./ds,.05,1.); float e=.12; float a=H(w.xz); vec3 nn=normalize(vec3((a-H(w.xz+vec2(e,0.)))*k*2.6,e*3.2,(a-H(w.xz+vec2(0.,e)))*k*2.6)); vec3 r=reflect(-v,nn); r.y=abs(r.y); float f=.03+.97*pow(1.-max(dot(v,nn),0.),5.); vec3 sky=mix(vec3(1.,.70,.42),mix(vec3(1.,.42,.22),vec3(.05,.12,.42),smoothstep(.05,.6,r.y)),smoothstep(.0,.16,r.y)); vec3 c=mix(vec3(.01,.07,.11),sky*.9,f); float s=max(dot(r,d),0.); c+=vec3(1.,.55,.22)*(pow(s,420.)*22.+pow(s,30.)*.55); c=mix(c,vec3(1.,.66,.40),smoothstep(90.,400.,ds)*.65); gl_FragColor=vec4(c,1.); }"}));c.position.set(0,-1.5,-245),s.add(c),t.box(n,220,1,26,0,-1.62,-30,.05),t.box(e,90,.5,7,0,-.35,-12.6),t.box(e,90,.5,40,0,-.35,6);for(let d=-40;d<=40;d+=2.6)t.cyl(i,.035,.035,1.05,d,.6,-15.6,0,0,0,8);for(let d of[.65,1.12])t.cyl(i,.028,.028,82,0,d,-15.6,0,0,Math.PI/2,8);[[-10.5,-6.8,8.4,1.1,3],[10.8,-7.2,9.2,-.9,7],[-15.5,1,10,1.4,11],[15.8,2.5,9,-1.2,19],[-5.2,-13.8,7.8,-.7,23],[6.2,-14,10.2,.8,29],[-21,-11,9.2,.5,31],[22,-12,9.8,-.8,37],[14.5,12,8.6,.9,41],[-14.2,13,9.4,-.6,43]].forEach(d=>Xv(t,...d));for(let d of[-1,1]){for(let m of[2.2,6.6]){t.rbox(r,.5,.08,2.6,.02,d*10.6,.47,m),t.rbox(r,.08,.4,2.6,.02,d*10.9,.82,m,0,0,d*-.15);for(let y of[-1,1])t.box(i,.5,.45,.06,d*10.6,.23,m+y)}t.cyl(i,.07,.1,7,d*9.8,3.5,-4.4,0,0,0,12),t.rbox(i,.9,.14,.4,.03,d*9.45,7,-4.4),t.box(t.glow("#ffdca8",4),.78,.02,.3,d*9.45,6.92,-4.4)}let h=t.mat("#3f9aa6",.8),u=t.mat("#e2583b",.8);t.box(h,3,2.2,2.6,-14,1.9,-24),t.put(new yr(2.8,1.1,4),u,-14,3.55,-24,0,Math.PI/4);for(let[d,m]of[[-1.3,-1.1],[1.3,-1.1],[-1.3,1.1],[1.3,1.1]])t.box(r,.15,2,.15,-14+d,-.1,-24+m);t.box(r,4.2,.12,3.8,-14,.78,-24),t.box(a,1,.9,.05,-14,2.1,-22.68);let f=(d,m,y,g,x)=>{let S=new jn(1,28,14,0,6.283,0,1.57);t.put(S,t.mat(x,1),d,-2,m,0,0,0,[y,g,y*.3])};return f(150,-330,120,34,"#8a5a63"),f(235,-320,120,52,"#7c4f5e"),f(-210,-340,130,26,"#97626a"),t.done(),s.userData.tick=d=>{l.value+=d},{key:["#ffb476",4.2,[-5.4,4.6,-8.5]],hemi:["#a9b8ff","#c08050",.95],env:.85,grade:{exposure:.92,contrast:1.06,sat:1.12,tint:[1.03,.99,.97],bloom:.7,vig:.3},rim:["#ffc48a",.8],border:"#b99a80",capture:[0,2.2,6],fog:["#f2a57c",90,520],bg:"#ff9d6a",fill:["#ffe0c4",1.5,[3,5,12]]}}function Yv(s){let t=new Nr(s),e=t.mat("#0c0d12",.85),n=t.mat("#1a1c23",.9),i=t.mat("#2a2d35",.45,.7),r=ru(5),a={value:0},o={value:0},l=9,c=[],h=(b,_,v,p,M,A)=>{for(let R=0;R<v;R++){let C=b+R*p,I=_+R*M,L=72,U=Y=>{let G=Math.cos(Y),j=Math.sin(Y),rt=.62;return[Math.sign(G)*Math.pow(Math.abs(G),rt)*(C+1.5),Math.sign(j)*Math.pow(Math.abs(j),rt)*(C+A)+l]},B=[];for(let Y=0;Y<L;Y++){let[G,j]=U(Y/L*6.2832),[rt,yt]=U((Y+1)/L*6.2832),qt=(C+p)/C,J=G*qt,dt=rt*qt,wt=(j-l)*qt+l,Dt=(yt-l)*qt+l;B.push(G,I-M,j,G,I,j,rt,I,yt,G,I-M,j,rt,I,yt,rt,I-M,yt,G,I,j,J,I,wt,dt,I,Dt,G,I,j,dt,I,Dt,rt,I,yt)}let q=new Se;q.setAttribute("position",new ie(B,3)),q.setAttribute("uv",new ie(new Float32Array(B.length/3*2),2)),q.computeVertexNormals(),t.put(q,t.mat("#14161d",.9,0,{side:2}));let V=Math.round(C*9.6);for(let Y=0;Y<V;Y++){if(r()<.07)continue;let G=(Y+r()*.3)/V*6.2832,[j,rt]=U(G),yt=(C+p*.5)/C;c.push([j*yt,I,(rt-l)*yt+l])}}};h(11.2,.55,11,.92,.42,4.2),h(23.6,6.6,12,.92,.62,4.2);let u=new Le({side:tn,alphaToCoverage:!0,uniforms:{t:a,hy:o},vertexShader:"attribute vec4 aS; varying vec2 u; flat varying vec4 s; varying float dl; uniform float t,hy; void main(){ u=uv; s=aS; vec3 c=(instanceMatrix*vec4(0.,0.,0.,1.)).xyz; float j=abs(sin(t*(3.+aS.x*3.)+aS.y*20.))*(.035+hy*.3*step(.35,aS.z)); vec3 f=normalize(vec3(-c.x,0.,9.-c.z)); vec3 r=vec3(f.z,0.,-f.x); vec3 p=c+r*position.x*(.92+aS.w*.2)+vec3(0.,(position.y+.5)*(.94+aS.w*.16)+j,0.); dl=smoothstep(34.,10.,length(c-vec3(0.,0.,6.))); gl_Position=projectionMatrix*viewMatrix*vec4(p,1.); }",fragmentShader:`varying vec2 u; flat varying vec4 s; varying float dl; uniform float t,hy; float h(float x){ return fract(sin(x*91.7)*4375.5); }
      void main(){ vec2 p=vec2((u.x-.5)*.66,u.y*1.18); float hx=(h(s.w)-.5)*.07, ax=abs(p.x), hy1=.985+.03*(s.y-.5);
        vec2 q=(p-vec2(hx,hy1))/vec2(.082,.108); float hd=(length(q)-1.)*.085; float nk=max(abs(p.x-hx*.6)-.040,abs(p.y-.875)-.05);
        float w=mix(.150,.212+.02*s.w,smoothstep(.22,.74,p.y)); float bd=max(ax-w,p.y-(.862-.105*pow(min(ax/.22,1.),2.4))); float lg=max(max(ax-.225,p.y-.30),.05-ax*.2-p.y);
        float up=step(.62,s.z)*step(.25,hy); float ar=up>.5?length(vec2(ax-.235-.05*(p.y-.8),max(abs(p.y-.95)-.17,0.)))-.036:1.; float d=min(min(min(hd,nk),min(bd,lg)),ar); float al=clamp(.5-d/max(fwidth(d),1e-4),0.,1.); if(al<=.01) discard;
        float k=h(s.x*3.1); vec3 cl=k<.20?vec3(.030,.032,.040):k<.36?vec3(.13,.13,.14):k<.50?vec3(.30,.29,.28):k<.62?vec3(.045,.065,.13):k<.74?vec3(.24,.035,.040):k<.82?vec3(.10,.085,.065):k<.90?vec3(.055,.085,.075):vec3(.17,.12,.075);
        vec3 sk=mix(vec3(.085,.045,.028),vec3(.40,.25,.17),h(s.y*1.7)); vec3 hr=mix(vec3(.010),vec3(.075,.045,.025),step(.6,h(s.z*2.3))); bool head=hd<bd&&hd<ar&&hd<nk+.02;
        vec3 c=head?(q.y>.30-.55*q.x*q.x*0.+.25*(h(s.w*5.)-.5)||abs(q.x)>.86?hr:sk*(.75+.25*q.y)):(nk<bd&&p.y>.84)?sk*.55:ar<min(bd,lg)?sk:p.y<.27?mix(vec3(.020,.022,.030),vec3(.05,.065,.10),step(.5,h(s.z*7.7)))*(.5+p.y*2.):cl;
        if(!head&&p.y>.27){ c*=1.-.45*smoothstep(.018,.0,abs(ax-w*.70))*step(p.y,.70); c*=.55+.45*smoothstep(.25,.85,p.y); c*=1.-.45*pow(clamp(ax/.23,0.,1.),3.); }
        c*=.05+.52*dl; float fl=step(.9990,h(s.y+floor(t*3.)*.37)); c+=fl*vec3(2.4)*smoothstep(.07,.0,length(p-vec2(.1,.9))); gl_FragColor=vec4(c,al); }`}),f=new ns(new Ae(.66,1),u,c.length),d=new Float32Array(c.length*4),m=new Ut;c.forEach((b,_)=>{m.makeTranslation(b[0],b[1],b[2]),f.setMatrixAt(_,m);for(let v=0;v<4;v++)d[_*4+v]=r()}),f.geometry.setAttribute("aS",new es(d,4)),f.frustumCulled=!1,s.add(f);let y=(b,_,v,p,M=.5,A=.9)=>{let R=document.createElement("canvas");R.width=2048,R.height=96;let C=R.getContext("2d");C.fillStyle="#150306",C.fillRect(0,0,2048,96),C.font='italic 900 88px "Barlow Condensed", Bahnschrift, Impact',C.textBaseline="middle",C.fillStyle="#ff2b33";for(let U=0;U<4;U++)C.fillStyle=U%2?"#fff":"#ff2b33",C.fillText(["ISO ONE ON ONE","NO HELP DEFENSE","MAIN EVENT","WIN BY BUCKETS"][U],20+U*512,52,470);let I=new gn(R);I.colorSpace=Ee,I.wrapS=Ps,I.repeat.x=v/18;let L=new Qt(new Ae(v,A),new Kn({map:I,color:new bt(1.8,1.8,1.8)}));L.position.set(b,M,_),L.rotation.y=p,s.add(L),g.push(I),t.box(e,v+.1,A+.12,.2,b+(p?Math.sign(b)*.13:0),M,_+(p?0:-.13),0,p)},g=[];y(0,-4.4,15,0);for(let b of[-1,1])y(b*10.6,7,17,-b*Math.PI/2);t.box(t.glow("#ff2b33",2.2),.1,.1,.1,0,-5,0);for(let b of[-1,1])for(let _=0;_<9;_++){let v=1+_*1.35;t.rbox(t.mat("#7a1016",.7),.52,.1,.52,.03,b*9.6,.5,v),t.rbox(t.mat("#7a1016",.7),.08,.52,.52,.03,b*9.85,.82,v),t.box(i,.4,.45,.05,b*9.6,.23,v)}let x=au(`ISO
MAIN EVENT`,5,2.8,"#ffffff","#b20d16",900,.82);for(let b=0;b<4;b++){let _=b*Math.PI/2;jl(s,x,5,2.8,Math.sin(_)*2.6,11.6,9+Math.cos(_)*2.6,_,1.5)}t.box(e,5.15,3.1,5.15,0,11.6,9),t.box(t.glow("#ff2b33",3),5.3,.1,5.3,0,9.98,9),t.box(i,5.4,.16,5.4,0,13.3,9);for(let b of[-3,4,14,21]){t.box(i,34,.12,.12,0,14,b),t.box(i,34,.12,.12,0,14.7,b);for(let _=-16;_<=16;_+=1)t.box(i,.06,.95,.06,_,14.35,b,0,0,_%2?.7:-.7)}let S=t.glow("#fff4e2",16);for(let b of[-3,4,14,21])for(let _=-14;_<=14;_+=4)t.cyl(e,.24,.3,.5,_,13.6,b,0,0,0,16),t.cyl(S,.22,.22,.02,_,13.34,b,0,0,0,16);t.put(new jn(60,32,16),t.mat("#050609",1,0,{side:1}),0,0,9),t.done();let w=new Le({transparent:!0,depthWrite:!1,blending:ls,side:tn,uniforms:{},vertexShader:"varying vec2 u; varying vec3 n,v; void main(){ u=uv; vec4 m=modelViewMatrix*vec4(position,1.); n=normalize(normalMatrix*normal); v=normalize(-m.xyz); gl_Position=projectionMatrix*m; }",fragmentShader:"varying vec2 u; varying vec3 n,v; void main(){ float f=pow(clamp(abs(dot(n,v)),0.,1.),2.4); gl_FragColor=vec4(vec3(1.,.95,.86)*f*pow(clamp(u.y,0.,1.),2.2)*.075,1.); }"});for(let b of[-10,-6,6,10]){let _=new Qt(new mi(.2,2.6,13.4,36,1,!0),w);_.position.set(b*.8,6.7,3.6),_.rotation.z=b*-.022,_.renderOrder=5,s.add(_)}return s.userData.tick=(b,_)=>{a.value+=b,o.value+=((_||0)-o.value)*Math.min(1,b*4);for(let v of g)v.offset.x+=b*.045},{key:["#fff6ea",3.5,[2.5,13,6.5]],hemi:["#ccd4ee","#5a3a28",.95],env:.75,grade:{exposure:1.16,contrast:1.07,sat:1.03,tint:[1.01,1,.99],bloom:.9,vig:.45},rim:["#fff1dc",.6],capture:[0,3,6],bg:"#050609"}}var Zv={lab:tp,roof:qv,beach:$v,arena:Yv};function ep(s){let t=new pn;t.name=s;let e=(Zv[s]||tp)(t);return{group:t,cfg:e,id:s}}var Li={hw:7.5,base:-1.575,half:12.425,three:6.75,corner:6.6,key:2.45,ft:4.225},ni={blackout:{name:"Blackout",kind:0,a:"#0d0d0f",b:"#0d0d0f",key:"#080809",line:"#8c1422",border:"#36373b",vary:.34,gloss:.22,rough:.56,glow:.03,logo:"#b5182a",logoK:0},midnight:{name:"Midnight",kind:0,a:"#050f20",b:"#050f20",key:"#040a16",line:"#8f1626",border:"#2c303a",vary:.62,gloss:.24,rough:.54,glow:.03,logo:"#b81c30",logoK:0},maple:{name:"Pro Maple",kind:0,a:"#c39462",b:"#b38452",key:"#7d1218",line:"#f6f2ea",border:"#7d1218",vary:.35,gloss:.42,rough:.4,glow:0,logo:"#7d1218"},walnut:{name:"Walnut",kind:0,a:"#4a2a17",b:"#38200f",key:"#0f2a22",line:"#e9d9b0",border:"#0f2a22",vary:.5,gloss:.44,rough:.4,glow:0,logo:"#e9d9b0"},blacktop:{name:"Blacktop",kind:1,a:"#3a3b3f",b:"#3a3b3f",key:"#1d5f94",line:"#dcdcd6",border:"#232426",vary:.55,gloss:.1,rough:.9,glow:0,logo:"#e7a514"},venice:{name:"Venice",kind:1,a:"#2a7076",b:"#a85a42",key:"#c99a3c",line:"#fbf6ea",border:"#23454f",vary:.35,gloss:.13,rough:.82,glow:0,logo:"#fbf6ea"},studio:{name:"White Studio",kind:2,a:"#c4c5c6",b:"#b4b5b7",key:"#f0b90b",line:"#111113",border:"#8b8d90",vary:.35,gloss:.55,rough:.3,glow:0,logo:"#111113"},volt:{name:"Volt Glass",kind:3,a:"#05070b",b:"#05070b",key:"#071018",line:"#39e6ff",border:"#07090c",vary:1,gloss:.9,rough:.14,glow:1.5,logo:"#ff3d6e"}};function Kv(){let s=document.createElement("canvas");s.width=1024,s.height=512;let t=s.getContext("2d");t.fillStyle="#fff",t.textAlign="center",t.textBaseline="middle",t.font='italic 900 430px "Barlow Condensed", Bahnschrift, Impact',t.fillText("ISO",505,236,760),t.fillRect(170,424,640,16),t.font='italic 700 62px "Barlow Condensed", Bahnschrift, Impact',t.fillText("O N E   O N   O N E",490,478);let e=new gn(s);return e.anisotropy=16,e.generateMipmaps=!0,e}var Jv=`
varying vec3 vW; uniform vec3 fA,fB,fKey,fLine,fBorder,fLogo; uniform float fLogoK,fKind,fVary,fGloss,fRough,fGlow,fTime,fOuter; uniform sampler2D fTex; uniform sampler2D tRefl; uniform mat4 mRefl; uniform vec2 sRefl; uniform vec4 fBlob[6]; uniform vec4 fRip[5];
float h1(vec2 p){ vec3 q=fract(vec3(p.xyx)*.1031); q+=dot(q,q.yzx+33.33); return fract((q.x+q.y)*q.z); }
float n2(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+vec2(1,1)),f.x),f.y); }
float fb(vec2 p){ return n2(p)*.5+n2(p*2.1+7.)*.25+n2(p*4.3+3.)*.125+n2(p*8.7)*.0625; }
float ln(float d,float w,float a){ return 1.-smoothstep(w-a,w+a,abs(d)); }
float courtLines(vec2 p,float a){
  float w=.027, L=0.; float inX=step(abs(p.x),7.5+w), inZ=step(-1.575-w,p.y)*step(p.y,12.425+w);
  L=max(L,ln(abs(p.x)-7.5,w,a)*inZ); L=max(L,ln(p.y+1.575,w,a)*inX); L=max(L,ln(p.y-12.425,w,a)*inX);
  float r=length(p); L=max(L,ln(r-6.75,w,a)*step(1.415,p.y)); L=max(L,ln(abs(p.x)-6.6,w,a)*step(-1.575,p.y)*step(p.y,1.415));
  L=max(L,ln(abs(p.x)-2.45,w,a)*step(-1.575,p.y)*step(p.y,4.225+w)); L=max(L,ln(p.y-4.225,w,a)*step(abs(p.x),2.45+w));
  L=max(L,ln(length(p-vec2(0.,4.225))-1.8,w,a)*step(4.225,p.y)); L=max(L,ln(r-1.25,w,a)*step(0.,p.y)); L=max(L,ln(length(p-vec2(0.,12.425))-1.8,w,a)*step(p.y,12.46));
  for(int i=0;i<4;i++){ float z=.2+float(i)*.95; L=max(L,ln(p.y-z,w,a)*step(2.45,abs(p.x))*step(abs(p.x),2.62)); } return L;
}
vec3 gBase; float gRough,gRefl,gHgt; vec3 gEmis; vec2 gTilt;
void floorPaint(){
  vec2 p=vW.xz; vec2 fw=fwidth(p); float px=max(fw.x,fw.y); float a=max(px*.75,.0015);
  float inC=step(abs(p.x),fOuter)*step(-2.75,p.y)*step(p.y,13.6); float inCourt=step(abs(p.x),7.5)*step(-1.575,p.y)*step(p.y,12.425);
  float r=length(p); float in3=max(step(r,6.75)*step(1.415,p.y),step(abs(p.x),6.6)*step(p.y,1.415)); float key=max(step(abs(p.x),2.45)*step(p.y,4.225),0.);
  vec3 c=mix(fB,fA,in3); c=mix(c,fKey,key); c=mix(fBorder,c,inCourt); float L=courtLines(p,a)*inC;
  gRough=fRough; gRefl=fGloss; gEmis=vec3(0.); gTilt=vec2(0.); gHgt=0.; float det=1.-smoothstep(.002,.03,px);
  if(fKind<.5){
    float w=.136, x=p.x/w, ix=floor(x), off=h1(vec2(ix,3.))*7.; float zl=1.15+h1(vec2(ix,9.))*.7; float zz=(p.y+off)/zl, iz=floor(zz); vec2 id=vec2(ix,iz); float t=h1(id), t2=h1(id+31.);
    float gr=fb(vec2(p.x*46.+t*40.,p.y*2.1+t2*30.)); float gr2=n2(vec2(p.x*240.,p.y*7.+t*9.)); float gx=min(fract(x),1.-fract(x))*w, gz=min(fract(zz),1.-fract(zz))*zl; float gap=min(gx,gz); float gl=1.-smoothstep(.0008,.0024+px*.7,gap); gl*=mix(.35,1.,det);
    float lum=mix(1.,.62+.62*t,fVary)*mix(1.,.72+.56*gr,.8*fVary+.25)*mix(1.,.9+.2*gr2,det); c*=lum; c+=(t2-.5)*.012*fVary*vec3(.8,.9,1.)*(1.-key);
    float dk=1.-smoothstep(.02,.09,dot(fA,vec3(.33))); float wr=smoothstep(.30,.62,fb(vec2(p.x*1.1,p.y*.42)+4.)*.8+gr*.45)*(1.-key)*inCourt; c=mix(c,c*vec3(2.1,2.4,2.5)+.004,wr*fVary*dk*.62);
    float fd=1.-smoothstep(4.6,10.5,length(cameraPosition-vW)); float sv=(.35+.9*n2(vec2(ix*3.7,p.y*1.3)))*mix(1.,mix(.10,1.,fd),dk); c=mix(c*(1.-.72*gl),mix(c,vec3(.105,.112,.128),clamp(gl*sv*.75,0.,1.)),dk);
    gRough=fRough*(.92+.16*t)+.16*gr*fVary+gl*.3; gRefl*=(.80+.34*t2)*(.55+.9*gr)*(1.-.7*gl); gTilt=(vec2(h1(id+5.),h1(id+8.))-.5)*.0036+vec2(gr2-.5,0.)*.003*det;
    float edge=(1.-smoothstep(.002,.0055,gz))*det; c+=vec3(.05)*edge*step(.72,t)*fVary*dk*.6*fd; if(dk>.5&&inCourt<.5){ c=fBorder*(.90+.20*fb(p*.8)); gRough=.85; gRefl=min(fGloss,.06); gTilt=vec2(0.); }
  } else if(fKind<1.5){
    float n=n2(p*190.)*.6+n2(p*90.)*.4; float big=fb(p*.7); float cr=abs(fb(p*.42+3.)-.47); float ck=(1.-smoothstep(.0,.0016+px*.25,cr))*step(.5,fVary); c*=mix(1.,.62+.76*n,det*.75+.1)*(.90+.20*big); c*=1.-.30*ck; float worn=smoothstep(.28,.62,n*.55+big*.6+(1.-fVary)*.4); L*=mix(1.,worn,.75*fVary); gRough=fRough+.1*n-.25*smoothstep(.55,.75,big)*fVary; gRefl*=.4+1.6*smoothstep(.45,.7,big); gHgt=n*.0011*det; gTilt=(vec2(n2(p*60.),n2(p*60.+9.))-.5)*.03;
  } else if(fKind<2.5){
    float big=fb(p*.55), m=fb(p*3.); c*=.84+.3*big+.12*(m-.5); float s=min(abs(fract(p.x/3.)-.5)*3.,abs(fract((p.y+1.575)/3.5)-.5)*3.5); c*=1.-.35*(1.-smoothstep(.003,.006+px,abs(s-1.497)))*0.; gRough=fRough+.25*(m-.4); gRefl*=.7+.5*big; gTilt=(vec2(n2(p*9.),n2(p*9.+4.))-.5)*.008;
  } else {
    vec2 q=p*2.2; const vec2 s=vec2(1.,1.7320508); vec4 hC=floor(vec4(q,q-vec2(.5,1.))/s.xyxy)+.5; vec4 hh=vec4(q-hC.xy*s,q-(hC.zw+.5)*s); vec4 hx=dot(hh.xy,hh.xy)<dot(hh.zw,hh.zw)?vec4(hh.xy,hC.xy):vec4(hh.zw,hC.zw+.5); vec2 ah=abs(hx.xy); float hd=.5-max(dot(ah,s*.5),ah.x); float e=1.-smoothstep(.006,.016+px*1.6,hd); float hs=h1(hx.zw); float pulse=.5+.5*sin(fTime*(.5+hs)+hs*40.);
    vec3 gc=mix(fLine,fLogo,smoothstep(-2.,12.,p.y+sin(p.x*.4+fTime*.3)*2.)); gEmis+=gc*e*(.10+.05*pulse)*inC; float rp=0.; for(int i=0;i<5;i++){ float d=length(hx.zw*0.+p-fRip[i].xy), ag=fRip[i].z; rp+=exp(-pow((d-ag*4.2)*2.1,2.))*exp(-ag*2.1)*fRip[i].w; } gEmis+=gc*rp*(.35+.9*smoothstep(.5,.0,hd))*inC; gEmis+=gc*step(.93,hs)*pulse*.05*inC; gRough=fRough; gTilt=(hx.zw-floor(hx.zw)-.5)*0.;
  }
  vec2 lp=vec2(p.x/4.6+.5,.5-(p.y-9.55)/2.3); if(lp.x>0.&&lp.x<1.&&lp.y>0.&&lp.y<1.){ float lg=texture2D(fTex,lp).r*(fKind<.5?.82:.9); lg*=fLogoK; c=mix(c,fLogo*(fKind<.5?.9:.85),lg*(fGlow>0.?.55:.9)); gEmis+=fLogo*lg*fGlow*.12; }
  if(inC<.5){ float n=n2(p*160.); c=mix(fBorder*.8,fBorder*1.1,n*det+.5*(1.-det)); float jx=abs(fract(p.x+.5)-.5),jz=abs(fract(p.y+.5)-.5); c*=1.-.3*(1.-smoothstep(.0,.004+px,min(jx,jz)))*(1.-smoothstep(.01,.05,px)); c*=.88+.24*fb(p*.8); gRough=.9; gRefl=min(fGloss,.05); gEmis*=0.; gTilt=vec2(0.); }
  L*=mix(1.,.80+.32*n2(vec2(p.x*38.,p.y*38.)),det*step(fKind,.5));
  c=mix(c,fLine*mix(1.,.86,step(.5,fKind)*step(fKind,1.5)),L); gEmis+=fLine*L*fGlow*.62; gRough=mix(gRough,.46,L*step(fKind,.5));
  gBase=c;
}
`,Ql=class{constructor(t){let e=i=>({value:new bt(i)});this.u={fA:e("#000"),fB:e("#000"),fKey:e("#000"),fLine:e("#000"),fBorder:e("#000"),fLogo:e("#000"),fKind:{value:0},fVary:{value:0},fGloss:{value:0},fRough:{value:.3},fGlow:{value:0},fLogoK:{value:1},fTime:{value:0},fOuter:{value:8.7},fTex:{value:Kv()},tRefl:t.refl.tex,mRefl:t.refl.mat,sRefl:t.refl.size,fBlob:{value:Array.from({length:6},()=>new Xt(0,0,1,0))},fRip:{value:Array.from({length:5},()=>new Xt(0,0,9,0))}};let n=new De({roughness:1,metalness:0});n.onBeforeCompile=i=>{Object.assign(i.uniforms,this.u),i.vertexShader=i.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vW;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vW=(modelMatrix*vec4(position,1.)).xyz;`),i.fragmentShader=i.fragmentShader.replace("void main() {",Jv+`
void main() {`).replace("#include <color_fragment>","floorPaint(); diffuseColor.rgb=gBase;").replace("#include <roughnessmap_fragment>","float roughnessFactor=clamp(gRough,.08,1.);").replace("#include <normal_fragment_maps>","normal=normalize(normal+(viewMatrix*vec4(gTilt.x+dFdx(gHgt)*2.,0.,gTilt.y+dFdy(gHgt)*2.,0.)).xyz);").replace("#include <emissivemap_fragment>","totalEmissiveRadiance+=gEmis;").replace("#include <aomap_fragment>","float occ=1.; for(int i=0;i<6;i++){ vec2 d=vW.xz-fBlob[i].xy; occ*=1.-fBlob[i].w*exp(-dot(d,d)/(fBlob[i].z*fBlob[i].z)); } reflectedLight.indirectDiffuse*=occ; reflectedLight.directDiffuse*=mix(1.,occ,.45); reflectedLight.indirectSpecular*=0.; reflectedLight.directSpecular=min(reflectedLight.directSpecular*.6,vec3(.10));").replace("#include <opaque_fragment>",`{ vec4 rc=mRefl*vec4(vW,1.); vec2 uv=rc.xy/rc.w; vec3 vd=normalize(cameraPosition-vW); float nv=saturate(vd.y); uv+=gTilt*vec2(1.6,2.2)*(1.-nv*.5); float rr=clamp(gRough,.05,1.); float lod=1.+rr*4.6; vec2 px=exp2(lod)*.62/sRefl*vec2(1.,1.7);
          vec3 rf=textureLod(tRefl,uv+px*vec2(.7,.9),lod).rgb+textureLod(tRefl,uv+px*vec2(-.9,.6),lod).rgb+textureLod(tRefl,uv+px*vec2(-.6,-.95),lod).rgb+textureLod(tRefl,uv+px*vec2(.95,-.6),lod).rgb; rf+=textureLod(tRefl,uv+px*vec2(.1,1.9),lod).rgb+textureLod(tRefl,uv+px*vec2(-.1,-1.9),lod).rgb+textureLod(tRefl,uv+px*vec2(1.5,.1),lod).rgb+textureLod(tRefl,uv+px*vec2(-1.5,-.1),lod).rgb; rf*=.125; float fr=.045+.955*pow(1.-nv,4.2); outgoingLight+=(rf/(1.+max(rf.r,max(rf.g,rf.b))*.55))*fr*gRefl*(1.-rr*.45)*mix(.55,1.,occ); }
          #include <opaque_fragment>`)},this.mesh=new Qt(new Ae(90,90).rotateX(-Math.PI/2).translate(0,0,6),n),this.mesh.receiveShadow=!0,this.rip=0}set(t){let e=ni[t]||ni.blackout,n=this.u;this.id=t,n.fA.value.set(e.a),n.fB.value.set(e.b),n.fKey.value.set(e.key),n.fLine.value.set(e.line),n.fBorder.value.set(e.border),n.fLogo.value.set(e.logo),n.fKind.value=e.kind,n.fVary.value=e.vary,n.fGloss.value=e.gloss,n.fRough.value=e.rough,n.fGlow.value=e.glow,n.fLogoK.value=e.logoK??.5}ripple(t,e,n=1){this.u.fRip.value[this.rip=(this.rip+1)%5].set(t,e,0,n)}update(t){this.u.fTime.value+=t;for(let e of this.u.fRip.value)e.z+=t}blob(t,e,n,i,r){this.u.fBlob.value[t].set(e,n,i,r)}};var np=new D(0,3.05,0),hs=.2286,Hs=-.375,Ke={hw:.915,y0:2.9,y1:3.97},_n=14,tc=7,ec=class{constructor(t="wall"){let e=this.group=new pn,n=(C,I=.5,L=0,U={})=>new De({color:C,roughness:I,metalness:L,...U}),i=n("#101114",.45,.1),r=n("#33363b",.38,.75),a=n("#15161a",.75),o=t==="wall",l=o?n("#1b1c20",.42,.5):n("#c9401a",.42,.3),c=(C,I,L=0,U=0,B=0,q=0,V=0,Y=0)=>{let G=new Qt(C,I);return G.position.set(L,U,B),G.rotation.set(q,V,Y),G.castShadow=G.receiveShadow=!0,e.add(G),G},h=(C,I,L,U=.02)=>new Dr(C,I,L,3,U),u=(C,I,L=20)=>new mi(C,C,I,L),f=Hs-.02,d=(Ke.y0+Ke.y1)/2,m=Ke.y1-Ke.y0,y=c(new zn(1.83,m,.02),new De({color:o?"#565b63":"#cfe0e8",roughness:.08,metalness:0,transparent:!0,opacity:o?.5:.2,envMapIntensity:o?.7:1.3,depthWrite:!1}),0,d,f);y.castShadow=!1,y.renderOrder=3;let g=document.createElement("canvas");g.width=1024,g.height=600;let x=g.getContext("2d");x.strokeStyle="#fff",x.lineWidth=o?12:24,o&&(x.strokeStyle="rgba(225,228,232,.8)"),x.strokeRect(13,13,998,574),x.lineWidth=o?13:22,x.strokeRect(347,262,330,252);let S=new gn(g);S.colorSpace=Ee,S.anisotropy=8;let w=c(new Ae(1.83,m),new De({map:S,transparent:!0,roughness:.5,side:tn,depthWrite:!1}),0,d,f+.012);w.castShadow=!1,w.renderOrder=4;for(let C of[-1,1])c(h(.05,m+.06,.06),r,C*.935,d,f-.01),c(h(.105,.52,.11,.035),a,C*.955,Ke.y0+.19,f),o&&(c(h(.085,1.3,.06,.015),a,C*.37,d+.1,f-.075),c(u(.014,1.55,10),n("#b9bcc2",.25,.9),C*.5,d+.22,f-.07));c(h(1.92,.05,.06),r,0,Ke.y1+.02,f-.01),c(h(1.98,.115,.11,.04),a,0,Ke.y0-.035,f),this.rim=new pn,this.rim.position.copy(np),e.add(this.rim);let b=(C,I,L=0,U=0,B=0,q=0,V=0,Y=0)=>{let G=c(C,I,L,U,B,q,V,Y);return this.rim.add(G),G};b(new Ds(hs+.009,.0095,14,64),l,0,0,0,Math.PI/2),b(h(.2,.075,.02,.008),l,0,-.03,-.352),b(h(.13,.03,.13,.008),l,0,-.012,-.295);for(let C of[-1,1])b(u(.007,.2,10),l,C*.055,-.03,-.27,1.25,0,0);for(let C=0;C<12;C++){let I=C/12*6.283+.13;b(new Ds(.011,.0028,6,12),l,Math.cos(I)*(hs+.009),-.014,Math.sin(I)*(hs+.009),0,-I,0)}this.clock=document.createElement("canvas"),this.clock.width=this.clock.height=256,this.ctex=new gn(this.clock),this.ctex.colorSpace=Ee;let _=5.04;c(new mi(.68,.68,.09,64),i,0,_,f-.05,Math.PI/2),c(new Ds(.68,.04,12,72),a,0,_,f+.002),this.face=c(new Ls(.655,64),new Kn({map:this.ctex,color:new bt(1.15,1.15,1.15)}),0,_,f+.0045),this.face.castShadow=!1;let v=document.createElement("canvas");v.width=512,v.height=128;let p=v.getContext("2d");p.fillStyle="#17181b",p.fillRect(0,0,512,128),p.fillStyle="#c3c6cc",p.font='italic 900 112px "Barlow Condensed", Bahnschrift, Impact',p.textAlign="center",p.textBaseline="middle",p.fillText("ISO",256,68);let M=new gn(v);if(M.colorSpace=Ee,c(h(1.02,.52,.08,.03),i,0,4.27,f-.01),c(new Ae(.94,.235),n("#ffffff",.6,0,{map:M}),0,4.375,f+.0315),c(h(.88,.15,.02,.008),n("#26282c",.5),0,4.12,f+.028),t==="wall"){for(let C of[-1,1])c(h(.07,.07,4),i,C*.55,3.72,f-2.05),c(h(.07,.07,4),i,C*.55,3.22,f-2.05);c(h(1.2,.08,.08),i,0,3.72,f-.1),c(h(1.2,.08,.08),i,0,3.22,f-.1),c(h(1.2,.07,.07),i,0,3.72,f-2.1)}else{c(h(.24,.24,2.5,.04),i,0,3.3-.12,f-1.2,.12),c(h(.14,.14,2.3,.03),i,0,3.3-.75,f-1.25,.36),c(h(.34,3.2,.34,.05),a,0,1.6,f-2.35),c(h(.5,1.9,.5,.09),n("#a8141b",.7),0,1,f-2.35),c(h(1.25,.55,1.9,.08),i,0,.28,f-3);for(let I of[-1,1])c(h(.05,.05,.5),r,I*.5,d-.2,f-.22,0,I*-.6,0)}this.p=[];for(let C=0;C<tc;C++)for(let I=0;I<_n;I++){let L=this.home(C,I);this.p.push({x:L.x,y:L.y,z:L.z,ox:L.x,oy:L.y,oz:L.z})}this.seg=[];let A=(C,I)=>C*_n+(I+_n)%_n;for(let C=0;C<tc-1;C++)for(let I=0;I<_n;I++){let L=C%2;this.seg.push([A(C,I),A(C+1,I)],[A(C,I),A(C+1,I+(L?1:-1))])}this.ring=[];for(let C=1;C<tc;C++)for(let I=0;I<_n;I++)this.ring.push([A(C,I),A(C,I+1)]);let R=([C,I])=>Math.hypot(this.p[C].x-this.p[I].x,this.p[C].y-this.p[I].y,this.p[C].z-this.p[I].z);this.len=this.seg.map(R),this.rlen=this.ring.map(R),this.net=new ns(new mi(.0042,.0042,1,5,1,!0).rotateX(Math.PI/2),n(o?"#c9cacd":"#f1f1ee",.85),this.seg.length),this.net.castShadow=!0,this.net.frustumCulled=!1,e.add(this.net),this.awake=2,this.flex=0,this.flexV=0,this.last=null,this.setClock(24),this.stepNet(1/60,null)}home(t,e){let n=t/(tc-1),i=(hs+.006)*(1-.46*Math.pow(n,.75)),r=(e+t%2*.5)/_n*Math.PI*2;return{x:Math.cos(r)*i,y:np.y-.015-n*.43,z:Math.sin(r)*i}}setClock(t,e="#ff4550"){let n=String(t);if(n+e===this.last)return;this.last=n+e;let i=this.clock.getContext("2d");{let f=i.createLinearGradient(0,0,256,256);f.addColorStop(0,"#3a3c41"),f.addColorStop(.5,"#2a2c30"),f.addColorStop(1,"#222327"),i.fillStyle=f,i.fillRect(0,0,256,256)}let r={0:"abcdef",1:"bc",2:"abged",3:"abgcd",4:"fgbc",5:"afgcd",6:"afgedc",7:"abc",8:"abcdefg",9:"abcdfg"},a=56,o=104,l=11,c=62,h=(f,d,m)=>{i.fillStyle=d?e:"rgba(120,110,114,.22)";let y={a:[l,0,a-2*l,l],g:[l,o/2-l/2,a-2*l,l],d:[l,o-l,a-2*l,l],f:[0,l*.6,l,o/2-l],b:[a-l,l*.6,l,o/2-l],e:[0,o/2+l*.4,l,o/2-l],c:[a-l,o/2+l*.4,l,o/2-l]}[m];i.fillRect(f+y[0],c+y[1],y[2],y[3])};(n.length===1?[" ",n]:n.split("")).forEach((f,d)=>{for(let m of"abcdefg")h(62+d*76,(r[f]||"").includes(m),m)}),this.ctex.needsUpdate=!0}shake(t){this.flexV-=t,this.awake=3}stepNet(t,e){this.flexV+=(-this.flex*420-this.flexV*11)*t,this.flex+=this.flexV*t,this.rim.rotation.x=this.flex*.5;let n=e&&Math.hypot(e.x,e.z)<.6&&e.y>2.4&&e.y<3.4;if(n&&(this.awake=2.2),this.awake<=0)return;this.awake-=t;let i=this.p,r=i.length,a=.121+.006;for(let d=_n;d<r;d++){let m=i[d],y=this.home(Math.floor(d/_n),d%_n),g=(m.x-m.ox)*.965,x=(m.y-m.oy)*.965,S=(m.z-m.oz)*.965;m.ox=m.x,m.oy=m.y,m.oz=m.z,m.x+=g+(y.x-m.x)*.02,m.y+=x-5*t*t,m.z+=S+(y.z-m.z)*.02}for(let d=0;d<_n;d++){let m=this.home(0,d);i[d].x=m.x,i[d].z=m.z,i[d].y=m.y+this.flex*.5*-m.z}let o=(d,m,y)=>{for(let g=0;g<d.length;g++){let x=i[d[g][0]],S=i[d[g][1]],w=S.x-x.x,b=S.y-x.y,_=S.z-x.z,v=Math.hypot(w,b,_)||1e-5,p=(v-m[g])/v*y,M=d[g][0]<_n?0:d[g][1]<_n?1:.5,A=d[g][1]<_n?0:d[g][0]<_n?1:.5;x.x+=w*p*M,x.y+=b*p*M,x.z+=_*p*M,S.x-=w*p*A,S.y-=b*p*A,S.z-=_*p*A}};for(let d=0;d<3;d++)if(o(this.seg,this.len,.9),o(this.ring,this.rlen,.16),n)for(let m=_n;m<r;m++){let y=i[m],g=y.x-e.x,x=y.y-e.y,S=y.z-e.z,w=Math.hypot(g,x,S);if(w<a){let b=a/(w||1e-4);y.x=e.x+g*b,y.y=e.y+x*b,y.z=e.z+S*b}}let l=new Ut,c=new D,h=new D,u=new D(0,1,.01),f=new D(1,1,1);for(let d=0;d<this.seg.length;d++){let m=i[this.seg[d][0]],y=i[this.seg[d][1]];c.set(m.x,m.y,m.z),h.set(y.x,y.y,y.z),l.lookAt(c,h,u),f.z=c.distanceTo(h),l.scale(f),l.setPosition((m.x+y.x)/2,(m.y+y.y)/2,(m.z+y.z)/2),this.net.setMatrixAt(d,l)}this.net.instanceMatrix.needsUpdate=!0}};var nc={ember:{name:"Ember",base:"#d9303c",seam:"#8c0f1c",glow:"#ff2438",g:.92,light:.9,trail:.16,halo:.8},leather:{name:"Classic",base:"#b4501f",seam:"#140b08",glow:"#ff9b52",g:0,light:0,trail:.08},ice:{name:"Ice",base:"#9fe4ff",seam:"#0c3a57",glow:"#1fb0ff",g:.5,light:1.1,trail:.2,halo:.8},toxic:{name:"Toxic",base:"#a4ff3c",seam:"#17330a",glow:"#6dff12",g:.5,light:1.1,trail:.2,halo:.8},gold:{name:"Gold",base:"#e2a63a",seam:"#3a2305",glow:"#ffbf4a",g:.08,light:.4,trail:.15,metal:1},void:{name:"Void",base:"#17121f",seam:"#b14cff",glow:"#a03cff",g:0,light:1.1,trail:.25,seamGlow:3,halo:.8},street:{name:"Street",base:"#d9d4c8",seam:"#c8161d",glow:"#ffffff",g:0,light:0,trail:.08,split:"#14161c"}},ii=22,Ur=class{constructor(t){let e=o=>({value:new bt(o)});this.u={bA:e("#fff"),bS:e("#000"),bG:e("#f00"),bB:e("#fff"),bGl:{value:0},bSg:{value:0},bSp:{value:0},bM:{value:0}};let n=new De({roughness:.55});n.onBeforeCompile=o=>{Object.assign(o.uniforms,this.u),o.vertexShader=o.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vO;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vO=normalize(position);`),o.fragmentShader=o.fragmentShader.replace("#include <common>",`#include <common>
        varying vec3 vO; uniform vec3 bA,bS,bG,bB; uniform float bGl,bSg,bSp,bM; float gSeam; float hs(vec3 p){ return fract(sin(dot(p,vec3(12.98,78.2,37.7)))*43758.5); }
        float pebble(vec3 n){ vec3 q=n*46.; vec3 i=floor(q); float d=1.; for(int x=-1;x<=1;x++)for(int y=-1;y<=1;y++)for(int z=-1;z<=1;z++){ vec3 g=i+vec3(x,y,z); vec3 o=vec3(hs(g),hs(g+3.1),hs(g+7.7)); d=min(d,length(q-g-o)); } return 1.-smoothstep(.15,.6,d); }`).replace("#include <color_fragment>","vec3 n0=normalize(vO); float sd=min(min(abs(n0.x),abs(n0.y)),abs(length(vec2(abs(n0.x)-1.18,n0.y*.0+n0.z))-.80)*.8); float sw=max(fwidth(sd),.001); gSeam=1.-smoothstep(.022-sw,.022+sw,sd); vec3 bc=mix(bA,bB,bSp*step(0.,n0.x*n0.y)); diffuseColor.rgb=mix(bc,bS,gSeam);").replace("#include <roughnessmap_fragment>","float roughnessFactor=mix(.52,.8,gSeam)-bM*.28;").replace("#include <metalnessmap_fragment>","float metalnessFactor=bM*(1.-gSeam);").replace("#include <normal_fragment_maps>","float pf=1.-smoothstep(.004,.02,fwidth(n0.x)+fwidth(n0.y)); if(pf>.01){ float hh=pebble(n0)*.0011*pf*(1.-gSeam)-gSeam*.0016; vec3 sx=dFdx(-vViewPosition),sy=dFdy(-vViewPosition); vec3 r1=cross(sy,normal),r2=cross(normal,sx); float dt=dot(sx,r1); normal=normalize(abs(dt)*normal-sign(dt)*(dFdx(hh)*r1+dFdy(hh)*r2)); }").replace("#include <emissivemap_fragment>","float fz=pow(1.-saturate(dot(normal,normalize(vViewPosition))),1.6); totalEmissiveRadiance+=bG*bGl*(1.-gSeam*.55)*(.80+fz*.45)+bS*bSg*gSeam;")},this.mesh=new Qt(new jn(.121,48,32),n),this.mesh.castShadow=!0,t.add(this.mesh),this.hu={c:{value:new bt},k:{value:0}},this.halo=new Qt(new Ae(1,1),new Le({uniforms:this.hu,transparent:!0,depthWrite:!1,blending:ls,vertexShader:"varying vec2 v; void main(){ v=uv*2.-1.; vec4 p=modelViewMatrix*vec4(0.,0.,0.,1.); p.xy+=position.xy*.8; p.z+=.02; gl_Position=projectionMatrix*p; }",fragmentShader:"varying vec2 v; uniform vec3 c; uniform float k; void main(){ float r=length(v); float a=pow(max(0.,1.-r),2.6)*smoothstep(.25,.32,r); gl_FragColor=vec4(c*k*a,1.); }"})),this.halo.renderOrder=7,this.halo.frustumCulled=!1,this.mesh.add(this.halo),this.light=new Us("#f00",0,3.2,1.6),t.add(this.light);let i=new Se;this.tp=new Float32Array(ii*6),this.ta=new Float32Array(ii*2);let r=new Float32Array(ii*2);for(let o=0;o<ii;o++)r[o*2]=-1,r[o*2+1]=1;let a=[];for(let o=0;o<ii;o++)this.ta[o*2]=this.ta[o*2+1]=1-o/(ii-1),o<ii-1&&a.push(o*2,o*2+1,o*2+2,o*2+1,o*2+3,o*2+2);i.setAttribute("position",new ve(this.tp,3)),i.setAttribute("a",new ve(this.ta,1)),i.setAttribute("b",new ve(r,1)),i.setIndex(a),this.tu={c:{value:new bt},k:{value:0}},this.trail=new Qt(i,new Le({uniforms:this.tu,transparent:!0,depthWrite:!1,blending:ls,side:tn,vertexShader:"attribute float a,b; varying float v,w; void main(){ v=a; w=b; gl_Position=projectionMatrix*viewMatrix*vec4(position,1.); }",fragmentShader:"varying float v,w; uniform vec3 c; uniform float k; void main(){ float e=1.-w*w; gl_FragColor=vec4(c*k*v*v*e*e,1.); }"})),this.trail.frustumCulled=!1,this.trail.renderOrder=6,t.add(this.trail),this.hist=Array.from({length:ii},()=>new D),this.acc=0,this.axis=new D(1,0,0),this.pow=.2,this.set("ember")}set(t){let e=nc[t]||nc.ember;this.b=e;let n=this.u;n.bA.value.set(e.base),n.bS.value.set(e.seam),n.bG.value.set(e.glow),n.bB.value.set(e.split||e.base),n.bSp.value=e.split?1:0,n.bGl.value=e.g,n.bSg.value=e.seamGlow||0,n.bM.value=e.metal?1:0,this.light.color.set(e.glow),this.light.intensity=this.off?0:e.light,this.tu.c.value.set(e.glow),this.hu.c.value.set(e.glow),this.hu.k.value=(e.halo||0)*.85,this.halo.visible=!!e.halo}show(t){this.off=!t,this.mesh.visible=this.trail.visible=t,this.light.intensity=t?this.b.light:0}reset(t){for(let e of this.hist)e.copy(t);this.mesh.position.copy(t)}update(t,e,n,i,r=.3){let a=this.mesh;a.position.copy(t);let o=e.length();if(o>.01&&(ip.setFromAxisAngle(Ia.copy(e).divideScalar(o),o*n),a.quaternion.premultiply(ip)),this.light.position.copy(t),this.pow+=(r-this.pow)*Math.min(1,n*7),this.acc+=n,this.acc>.0125){this.acc=Math.min(this.acc-.0125,.0125);for(let l=ii-1;l>0;l--)this.hist[l].copy(this.hist[l-1])}this.hist[0].copy(t),this.tu.k.value=this.b.trail*this.pow;for(let l=0;l<ii;l++){let c=this.hist[l],h=this.hist[Math.min(ii-1,l+1)],u=this.hist[Math.max(0,l-1)];Ia.subVectors(u,h),sp.subVectors(i.position,c),Ia.cross(sp);let f=Ia.length(),d=f>1e-6?.1*(1-l/ii*.75)/f:0;for(let m=0;m<3;m++){let y=Ia.getComponent(m)*d,g=c.getComponent(m);this.tp[l*6+m]=g+y,this.tp[l*6+3+m]=g-y}}this.trail.geometry.attributes.position.needsUpdate=!0}},ip=new Ge,Ia=new D,sp=new D;var Kt={HIPS:0,SPINE:1,CHEST:2,NECK:3,HEAD:4,CLAV:5,UARM:6,FARM:7,TWIST:8,HAND:9,F1:10,F2:11,THIGH:19,SHIN:20,FOOT:21,TOE:22},rc=7,lu=4,hu=27,si=.9,oe=.31,bn=.285,La=.44,ou=.44,we=[.77,-.638],vt={hips:[0,1.02,0],spine:[0,1.13,0],chest:[0,1.3,0],neck:[0,1.545,-.012],head:[0,1.635,0],clav:[.045,1.49,0],sh:[.178,1.475,0],el:[.178+we[0]*oe,1.475+we[1]*oe,0],wr:[.178+we[0]*(oe+bn),1.475+we[1]*(oe+bn),0],hip:[.088,.97,0],kn:[.113,.53,.012],an:[.122,.092,-.012],ball:[.128,0,.125]},Ne=(s,t,e)=>(e=(e-s)/(t-s),e=e<0?0:e>1?1:e,e*e*(3-2*e)),Ue=new Float32Array(hu);function lp(s,t,e,n,i,r,a){Ue.fill(0);let o=s>=0?0:1,l=Math.abs(s);if(n.head){let h=Ne(1.575,1.655,t+e*.25);Ue[Kt.HEAD]=h;let u=(1-h)*Ne(1.49,1.55,t);Ue[Kt.NECK]=u,Ue[Kt.CHEST]=1-h-u}else{let h=1,u=l-vt.sh[0],f=t-vt.sh[1],d=u*we[0]+f*we[1],m=Math.hypot(l-(vt.sh[0]+we[0]*d),t-(vt.sh[1]+we[1]*d),e),y=1-Ne(-.05,0,u*-we[1]+f*we[0]),g=Math.max(0,d),x=Math.min(.075+.5*g,.13)+(n.loose||0),S=Math.min(.055+.32*g,.125)+(n.loose||0)*.3,w=n.hand?9:x+(S-x)*y,b=n.noArm?0:Ne(-.05,.06,d)*(1-Ne(w-.025,w+.03,m));if(n.hand&&(b=1),b>0){let _=o*rc,v=Ne(oe-.05,oe+.05,d),p=Ne(oe+bn-.025,oe+bn+.02,d);Ue[Kt.UARM+_]=b*(1-v);let M=Ne(oe+.06,oe+bn-.03,d);Ue[Kt.FARM+_]=b*v*(1-p)*(1-M),Ue[Kt.TWIST+_]=b*v*(1-p)*M;let A=0,R=0;e<.052*si&&(A=Ne(oe+bn+.085*si,oe+bn+.105*si,d),R=Ne(oe+bn+.13*si,oe+bn+.15*si,d)),Ue[Kt.HAND+_]=b*p*(1-A),Ue[Kt.F1+_]=b*p*A*(1-R),Ue[Kt.F2+_]=b*p*A*R,h-=b}if(h>0){let _=Ne(.05,.17,l)*Ne(1.36,1.47,t)*h*.9;Ue[Kt.CLAV+o*rc]+=_,h-=_;let p=(n.noLeg?Ne(1,.86,t)*.42:Ne(1.04,.89,t))*h;if(p>0){let C=Ne(-.045,.045,s),I=n.noShin?0:Ne(vt.kn[1]+.065,vt.kn[1]-.065,t);for(let L=0;L<2;L++){let U=p*(L?1-C:C);if(!U)continue;let B=L*lu,q=n.noShin||n.noFoot?0:Math.max(Ne(.125,.075,t),n.shoe?Ne(.17,.11,t):0),V=q*Ne(.1,.15,e);Ue[Kt.THIGH+B]+=U*(1-I),Ue[Kt.SHIN+B]+=U*I*(1-q),Ue[Kt.FOOT+B]+=U*I*(q-V),Ue[Kt.TOE+B]+=U*I*V}h-=p}let M=Ne(1.05,1.17,t),A=Ne(1.19,1.33,t),R=Ne(1.51,1.575,t);Ue[Kt.HIPS]+=h*(1-M),Ue[Kt.SPINE]+=h*M*(1-A),Ue[Kt.CHEST]+=h*A*(1-R),Ue[Kt.NECK]+=h*R}}let c=0;for(let h=0;h<4;h++){let u=0,f=-1;for(let d=0;d<hu;d++)Ue[d]>f&&(f=Ue[d],u=d);f<0&&(f=0),i[a+h]=u,r[a+h]=f,c+=f,Ue[u]=-1}for(let h=0;h<4;h++)r[a+h]/=c||1}var Je=()=>new D,ds=()=>new Ge,Vs=Je(),cu=Je(),fs=Je(),ic=Je(),Da=Je(),Gs=Je(),Ln=Je(),Dn=Je(),Wi=Je(),sc=Je(),Ws=ds(),Fr=ds(),HM=new Ut,jv=new D(1,1,1);var Qv=new D(0,1,0),rp=new D(1,0,0);function us(s,t,e,n){return Vs.copy(t).normalize(),fs.copy(e).addScaledVector(Vs,-e.dot(Vs)),fs.lengthSq()<1e-8&&fs.set(0,0,1).addScaledVector(Vs,-Vs.z),fs.normalize(),cu.crossVectors(fs,Vs),s.makeBasis(Vs,cu,fs).setPosition(n)}var ac=class{constructor(){this.bones=[];for(let i=0;i<hu;i++){let r=new xr;r.matrixAutoUpdate=!1,r.matrixWorldAutoUpdate=!1,this.bones.push(r)}let t=this.restInverse=[],e=i=>new Ut().makeTranslation(-i[0],-i[1],-i[2]);t[0]=e(vt.hips),t[1]=e(vt.spine),t[2]=e(vt.chest),t[3]=e(vt.neck),t[4]=e(vt.head);let n=new D(0,0,1);for(let i=0;i<2;i++){let r=i?-1:1,a=u=>new D(u[0]*r,u[1],u[2]),o=new D(we[0]*r,we[1],0),l=i*rc,c=i*lu;t[Kt.CLAV+l]=e([vt.clav[0]*r,vt.clav[1],vt.clav[2]]);let h=(u,f,d)=>{t[u]=us(new Ut,f,n,d).invert()};h(Kt.UARM+l,o,a(vt.sh)),h(Kt.FARM+l,o,a(vt.el)),h(Kt.TWIST+l,o,a(vt.el)),h(Kt.HAND+l,o,a(vt.wr)),h(Kt.F1+l,o,a(vt.wr).addScaledVector(o,.095*si)),h(Kt.F2+l,o,a(vt.wr).addScaledVector(o,.14*si)),h(Kt.THIGH+c,a(vt.kn).sub(a(vt.hip)),a(vt.hip)),h(Kt.SHIN+c,a(vt.an).sub(a(vt.kn)),a(vt.kn)),t[Kt.FOOT+c]=e([vt.an[0]*r,vt.an[1],vt.an[2]]),t[Kt.TOE+c]=e([vt.ball[0]*r,.03,vt.ball[2]])}this.skeleton=new oa(this.bones,t),this.hips=new D(0,1.02,0),this.qHips=ds(),this.qSpine=ds(),this.qChest=ds(),this.qHead=ds(),this.hand=[0,1].map(()=>({w:Je(),f:new D(0,-1,0),n:new D(0,0,1),pole:new D(0,0,-1),curl:.3,wrist:Je(),palm:Je()})),this.foot=[0,1].map(()=>({p:Je(),yaw:0,pitch:0,kneeOut:.1})),this.shrug=[0,0],this.shoulder=[Je(),Je()],this.headPos=Je(),this.chestPos=Je()}_set(t,e,n,i=jv){this.bones[t].matrixWorld.compose(e,n,i)}solve(){let t=this,e=(o,l,c,h,u)=>u.set(o[0]-l[0],o[1]-l[1],o[2]-l[2]).applyQuaternion(c).add(h);t._set(0,t.hips,t.qHips);let n=e(vt.spine,vt.hips,t.qHips,t.hips,ic);t._set(1,n,t.qSpine);let i=e(vt.chest,vt.spine,t.qSpine,n,t.chestPos);t._set(2,i,t.qChest);let r=e(vt.neck,vt.chest,t.qChest,i,Da);Ws.copy(t.qChest).slerp(t.qHead,.45),t._set(3,r,Ws);let a=e(vt.head,vt.neck,Ws,r,t.headPos);t._set(4,a,t.qHead,ty);for(let o=0;o<2;o++){let l=o?-1:1,c=o*rc,h=t.hand[o];sc.set((vt.clav[0]-vt.chest[0])*l,vt.clav[1]-vt.chest[1],0).applyQuaternion(t.qChest).add(i),Fr.setFromAxisAngle(fs.set(0,0,1),t.shrug[o]*l),Ws.copy(t.qChest).multiply(Fr),t._set(Kt.CLAV+c,sc,Ws);let u=t.shoulder[o].set((vt.sh[0]-vt.clav[0])*l,vt.sh[1]-vt.clav[1],0).applyQuaternion(Ws).add(sc);Ln.subVectors(h.w,u);let f=Ln.length();Ln.divideScalar(f||1),f=Math.min(oe+bn-.004,Math.max(.12,f)),Dn.copy(h.pole).addScaledVector(Ln,-h.pole.dot(Ln)),Dn.lengthSq()<1e-6&&Dn.set(0,-1,0),Dn.normalize();let d=(f*f+oe*oe-bn*bn)/(2*f),m=Math.sqrt(Math.max(0,oe*oe-d*d));Wi.copy(u).addScaledVector(Ln,d).addScaledVector(Dn,m);let y=h.wrist.copy(u).addScaledVector(Ln,f);Gs.copy(h.pole).negate().addScaledVector(Ln,.001),us(t.bones[Kt.UARM+c].matrixWorld,Dn.subVectors(Wi,u),Gs,u),Dn.subVectors(y,Wi),us(t.bones[Kt.FARM+c].matrixWorld,Dn,Gs,Wi);let g=fs.clone(),x=ic.copy(h.f).normalize();Da.copy(h.n).addScaledVector(x,-h.n.dot(x)).normalize(),o||Da.negate();let S=Je().crossVectors(x,Da),w=x.clone();us(t.bones[Kt.TWIST+c].matrixWorld,Dn,g.lerp(S,.55),Wi);let b=t.bones[Kt.HAND+c].matrixWorld;us(b,w,S,y);let _=cu.clone(),v=o?_:_.clone().negate();h.palm.copy(y).addScaledVector(w,.075*si).addScaledVector(v,.015);let p=(A,R,C,I)=>{let L=w.clone().multiplyScalar(Math.cos(A)).addScaledVector(v,Math.sin(A));return us(t.bones[I].matrixWorld,L,S,R),R.clone().addScaledVector(L,C)},M=p(h.curl*.8,y.clone().addScaledVector(w,.095*si),.045*si,Kt.F1+c);p(h.curl*1.9,M,0,Kt.F2+c)}for(let o=0;o<2;o++){let l=o?-1:1,c=o*lu,h=t.foot[o],u=sc.set(vt.hip[0]*l,vt.hip[1]-vt.hips[1],0).applyQuaternion(t.qHips).add(t.hips),f=h.pitch,d=0,m=Ws.setFromAxisAngle(Qv,h.yaw),y=La+ou-.006;for(let v=0;v<9&&(Fr.copy(m).multiply(ap.setFromAxisAngle(rp,f)),ic.set((vt.an[0]-vt.ball[0])*l,vt.an[1],vt.an[2]-vt.ball[2]).applyQuaternion(Fr).add(h.p),d=Ln.subVectors(ic,u).length(),!(d<y||f>1.15));v++)f+=.13;Ln.divideScalar(d),d=Math.min(y,Math.max(.3,d));let g=Math.sin(h.yaw),x=Math.cos(h.yaw);Dn.set(g+x*l*h.kneeOut,.15,x-g*l*h.kneeOut),Dn.addScaledVector(Ln,-Dn.dot(Ln)).normalize();let S=(d*d+La*La-ou*ou)/(2*d),w=Math.sqrt(Math.max(0,La*La-S*S));Wi.copy(u).addScaledVector(Ln,S).addScaledVector(Dn,w);let b=Da.copy(u).addScaledVector(Ln,d),_=Dn.clone();us(t.bones[Kt.THIGH+c].matrixWorld,Gs.subVectors(Wi,u),_,u),us(t.bones[Kt.SHIN+c].matrixWorld,Gs.subVectors(b,Wi),_,Wi),t._set(Kt.FOOT+c,b,Fr),Gs.set(0,.03-vt.an[1],vt.ball[2]-vt.an[2]).applyQuaternion(Fr).add(b),op.copy(m).multiply(ap.setFromAxisAngle(rp,f*(h.lift>.02?.75:.12))),t._set(Kt.TOE+c,Gs,op)}}},ty=new D(.895,.945,.94),ap=ds(),op=ds();var qi=s=>s.toFixed(4),oc=oe+bn,Na=qi(vt.sh[0]),Ua=qi(vt.sh[1]),ey=`
varying vec3 vRest; varying vec3 vRestN; varying float vAO;
uniform vec3 uC1, uC2, uC3, uHair, uRim; uniform float uPat, uBuzz, uSock, uStyle, uRimAmt, uHasDecal; uniform sampler2D uDecal; uniform vec3 uLag, uTint; float gFold=0.;
float h21(vec2 p){ p=fract(p*vec2(123.34,456.21)); p+=dot(p,p+45.32); return fract(p.x*p.y); }
float vn(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y); }
float aas(float e,float v){ float w=max(fwidth(v),1e-5); return smoothstep(e-w,e+w,v); }
float band(float a,float b,float v){ return aas(a,v)*(1.-aas(b,v)); }
float seg(vec2 p,vec2 a,vec2 b){ vec2 d=b-a; float t=clamp(dot(p-a,d)/dot(d,d),0.,1.); return length(p-a-d*t); }
float armT(vec3 p){ return (abs(p.x)-${Na})*${qi(we[0])}+(p.y-${Ua})*${qi(we[1])}; }
float h31(vec3 p){ p=fract(p*.1031); p+=dot(p,p.zyx+31.32); return fract((p.x+p.y)*p.z); }
float vn3(vec3 p){ vec3 i=floor(p), f=fract(p); f=f*f*(3.-2.*f); return mix(mix(mix(h31(i),h31(i+vec3(1,0,0)),f.x),mix(h31(i+vec3(0,1,0)),h31(i+vec3(1,1,0)),f.x),f.y),mix(mix(h31(i+vec3(0,0,1)),h31(i+vec3(1,0,1)),f.x),mix(h31(i+vec3(0,1,1)),h31(i+vec3(1,1,1)),f.x),f.y),f.z); }
float rdg(float n,float k){ return pow(max(0.,1.-abs(2.*n-1.)),k); }
vec3 bumpN(vec3 N,float h){ vec3 sx=dFdx(-vViewPosition), sy=dFdy(-vViewPosition); vec3 r1=cross(sy,N), r2=cross(N,sx); float det=dot(sx,r1)*(gl_FrontFacing?1.:-1.); vec3 g=sign(det)*(dFdx(h)*r1+dFdy(h)*r2); return normalize(abs(det)*N-g); }
vec3 bumpD(vec3 N,float dx,float dy){ vec3 sx=dFdx(-vViewPosition), sy=dFdy(-vViewPosition); vec3 r1=cross(sy,N), r2=cross(N,sx); float det=dot(sx,r1)*(gl_FrontFacing?1.:-1.); return normalize(abs(det)*N-sign(det)*(dx*r1+dy*r2)); }
vec3 pattern(vec3 P, vec3 a, vec3 b){
  if(uPat<.5) return a;
  if(uPat<1.5) return mix(a,b,aas(0.,P.x+ (P.y-1.)*.12));
  if(uPat<2.5) return mix(a,b,aas(.42,abs(fract(P.y*9.)-.5)));
  if(uPat<3.5){ vec2 q=vec2(P.x*3.+P.z*4.,P.y*4.); float n=vn(q*3.)+.5*vn(q*7.+3.); float m=vn(q*3.5+20.)+.5*vn(q*8.); vec3 c=mix(a,b,aas(.82,n)); return mix(c,a*.35,aas(.95,m)); }
  if(uPat<4.5) return mix(b,a,smoothstep(.85,1.5,P.y+vn(P.xy*9.)*.08));
  vec2 q=vec2(P.x+P.z,P.y)*16.; float d=1.; for(int i=-1;i<=1;i++)for(int j=-1;j<=1;j++){ vec2 g=floor(q)+vec2(i,j); vec2 o=vec2(h21(g),h21(g+7.)); float r=h21(g+3.); d=min(d,length(q-g-o)-r*r*.55); } return mix(b,a,aas(0.,d));
}
`,uu={top:`float foldH(vec3 P){ float t=armT(P), ax=abs(P.x), s=sign(P.x), low=smoothstep(1.30,.95,P.y); vec3 q=P+uLag*vec3(.9,.3,.9)*low; float w=vn3(q*vec3(4.2,3.,4.2)+s*3.), arm=smoothstep(.0,.07,t)*smoothstep(.15,.19,ax);
    float d1=rdg(vn3(vec3((ax+(P.y-1.40)*.62)*15.+w*3.2,(P.y-ax)*3.6,P.z*5.5+s*7.)),2.1)*smoothstep(.96,1.16,P.y);
    float d2=rdg(vn3(vec3(q.x*13.+w*3.,q.y*3.0,q.z*13.)),2.0)*low;
    float d3=rdg(vn3(vec3(q.x*5.,q.y*18.+w*5.,q.z*5.)),2.2)*smoothstep(1.0,1.10,P.y)*smoothstep(1.29,1.16,P.y);
    float body=.0078*d1+.0100*d2+.0064*d3, el=exp(-pow((t-${qi(oe)})*12.,2.));
    float r=rdg(vn3(vec3(t*(uStyle<.5?15.:26.)+w*4.,P.z*11.,(P.y+ax)*5.)),2.2); float sl=uStyle<.5?.0062*r:(.0022+.0045*el)*r;
    return mix(body,sl,arm)*(uStyle>.5&&uStyle<1.5?.62:uStyle<2.5&&uStyle>1.5?1.15:1.); }`,bottom:`float foldH(vec3 P){ float ax=abs(P.x), s=sign(P.x), up=smoothstep(.70,.98,P.y); vec3 q=P+uLag*vec3(.8,.2,.8)*smoothstep(.95,.5,P.y); float w=vn3(q*5.+s*9.);
    float a=rdg(vn3(vec3(q.x*12.+w*3.,q.y*3.+s,q.z*12.)),2.0), b=rdg(vn3(vec3((q.y-.9+ax*.9)*17.+w*3.,(ax-q.y)*4.,q.z*6.)),2.3)*up;
    if(uStyle<.5) return .0108*a*(1.-up*.45)+.0078*b; float cp=uStyle>1.5&&(uStyle<2.5||P.x<0.)?1.:0.;
    float c=rdg(vn3(vec3(q.x*7.,q.y*30.+w*6.,q.z*7.)),2.)*mix(smoothstep(.44,.18,P.y)+.75*exp(-pow((P.y-.53)*10.,2.)),.55*exp(-pow((P.y-.60)*9.,2.)),cp);
    return .0086*a*smoothstep(.25,.6,P.y)+.0092*c+.0074*b; }`},hp={skin:`
  c=uC1; rough=.47+.12*vn(P.xy*240.+P.z*170.);
  c*=mix(.93,1.05,vn(P.xy*55.+P.z*31.));
  c=mix(c,c*vec3(.86,.72,.68),.45*smoothstep(.09,.0,length(P-vec3(sign(P.x)*.113,.528,.06))));
  if(P.y>1.6&&ax<.13){
    vec2 q=vec2(ax,P.y);
    float lip=length(vec2(P.x/.029,(P.y-1.6915)/(P.y>1.6915?.0125:.0145)));
    c=mix(c,c*vec3(.84,.52,.52),.75*(1.-smoothstep(.75,1.05,lip))*step(.085,P.z));
    c=mix(c,c*vec3(.55,.35,.33),(1.-smoothstep(.0006,.0022,abs(P.y-1.6925+P.x*P.x*2.)))*step(.095,P.z)*step(ax,.025));
    c=mix(c,c*vec3(1.04,.86,.82),.35*smoothstep(.03,.0,length(P-vec3(sign(P.x)*.045,1.728,.09))));
    float br=seg(q,vec2(.0165,1.7905),vec2(.045,1.797)); br=min(br,seg(q,vec2(.045,1.797),vec2(.062,1.789))); br+=vn(P.xy*vec2(900.,500.))*.0014;
    c=mix(c,uHair*.55,(1.-smoothstep(.0036,.0062,br))*step(.03,P.z)*.92);
    float ex=q.x-.0345, lid=1.7670-ex*ex*13.; c=mix(c,vec3(.02,.012,.01),(1.-smoothstep(.0006,.0022,abs(P.y-lid-.0006)))*step(abs(ex),.0165)*step(.07,P.z)*.9); c=mix(c,c*vec3(.62,.48,.44),(1.-smoothstep(.004,.012,abs(P.y-lid-.006)))*step(abs(ex),.02)*step(.06,P.z)*.35);
    float ear=length((P-vec3(sign(P.x)*.0985,1.752,-.006))/vec3(.014,.036,.026));
    float low=mix(1.772,1.70,smoothstep(.02,-.05,P.z)); float line=max(1.853-ax*ax*1.4-P.y, 0.);
    float front=smoothstep(.0035,-.0035,line+ -.0005)+smoothstep(.0,-.007,P.z-.047+(1.853-P.y)*.12);
    float m=clamp(front,0.,1.)*smoothstep(low-.004,low+.012,P.y)*step(1.05,ear); float fade=mix(1.,smoothstep(low,low+.075,P.y),.75);
    float gr=mix(.91,.82+.18*vn(P.xz*900.+P.y*700.),smoothstep(.0016,.0004,fwidth(P.y)+fwidth(P.x))); c=mix(c,uHair*.5*gr,m*uBuzz*fade*.95); rough=mix(rough,.8,m*uBuzz);
    rough-=.12*smoothstep(.02,.0,abs(P.x))*step(.08,P.z);
  }
  if(uSock>.01&&ax<.24){ float s=1.-aas(uSock,P.y); float rib=sin(atan(P.z+.02,ax-.122)*46.); c=mix(c,uC2*(.9+.1*rib*step(uSock-.05,P.y)),s); rough=mix(rough,.9,s); hgt+=s*(.0016+.0005*rib); c=mix(c,uC3,s*band(uSock-.028,uSock-.016,P.y)); }
  `,eye:`
  vec2 q=vec2(ax-.0345,P.y-1.7625); float r=length(q); c=vec3(.60,.575,.55)*(1.-.45*smoothstep(.006,.016,abs(q.x)));
  vec3 ir=mix(uC2*.45,uC2*1.2,smoothstep(.0030,.0072,r))*(.75+.5*vn(vec2(atan(q.y,q.x)*9.,r*200.)));
  c=mix(ir,c,smoothstep(.0072,.0084,r)); c=mix(vec3(.008),c,smoothstep(.0030,.0037,r)); c*=mix(.34,1.,smoothstep(.0052,-.002,q.y)); rough=.10; c+=vec3(.75)*smoothstep(.0015,.0007,length(vec2(P.x-sign(P.x)*.0345,q.y)-vec2(-.0024,.0022)));
  `,hair:"float hf=smoothstep(.0032,.0007,fwidth(P.y)+fwidth(P.x)); c=uC1*mix(1.,.7+.6*vn(vec2(P.x+P.z,P.y*.6)*vec2(420.,300.)),hf); rough=mix(.8,.62,hf); hgt+=vn(vec2(atan(P.x,P.z)*60.,P.y*260.))*.0009*hf; if(uStyle>1.5){ float sk=band(.012,.028,P.x+.002*sin(P.z*50.))*step(1.80,P.y)*step(-.105,P.z); c=mix(c,uC2*mix(1.,.8+.4*vn(vec2(P.x*900.,P.z*40.)),hf),sk); } ",top:`
  float t=armT(P); bool arm=t>.02&&ax>.155&&(ax-${Na})*.638+(P.y-${Ua})*.77>-(.085+.25*t); float nk=length((P-vec3(0.,1.605,.012))/vec3(.074,.060,.077)); rough=.90; float inn=arm?step(uStyle,.5)*step(.13,t)*step(dot(vRestN,vec3(sign(P.x)*-(P.y-${Ua}-(ax-${Na})*-.8286)*.0,0.,P.z))+(vRestN.y*.77+vRestN.x*sign(P.x)*.638)*((P.y-${Ua})*.77+(ax-${Na})*.638),0.):step(P.y,1.055)*step(dot(vRestN.xz,P.xz),0.);
  c=pattern(P,uC1,uC2);
  if(uStyle<.5){ c=mix(c,uC2,1.-aas(1.27,nk)); if(arm) c=mix(c,uC2,aas(.206,t)); hgt+=.0009*(1.-aas(1.27,nk)); float st=max(arm?band(.1935,.1950,t):0.,arm?0.:band(.9760,.9775,P.y)); c*=1.-.4*st; hgt-=.0006*st; }
  else if(uStyle<1.5){ c=mix(c,uC2,1.-aas(1.24,nk)); if(arm) c=mix(c,uC2,aas(${qi(oc-.028)},t)); rough=.78; }
  else if(uStyle<2.5){ float rb=max(arm?aas(${qi(oc-.045)},t):0.,1.-aas(.965,P.y)); hgt+=rb*.0012*sin((arm?atan(P.z,P.x*.638+P.y*.77-1.2):atan(P.x,P.z))*(arm?26.:90.)); c*=1.-.12*rb; float str=step(ax,.052)*step(.115,P.z)*band(1.345,1.495,P.y)*step(abs(ax-.0395),.0075); c=mix(c,uC2,str); rough=.93; hgt+=.0004*vn(P.xy*400.); }
  else { float ah=length((P-vec3(sign(P.x)*.245,1.472,0.))/vec3(.088,.130,.2)); float nj=length((P-vec3(0.,1.615,.02))/vec3(.080,.115,.094)); c=mix(c,uC2,1.-aas(1.16,ah)); c=mix(c,uC2,1.-aas(1.13,nj)); c=mix(c,uC2,aas(.90,ax/.172)*step(P.y,1.34)); c=mix(c,uC2,band(.963,.980,P.y)); rough=.70; c*=1.-.16*smoothstep(.2,.9,sin(P.x*1100.)*sin(P.y*1100.))*smoothstep(.0011,.0004,fwidth(P.y)); }
  if(uHasDecal>.5){ vec4 d=vec4(0.);
    if(arm){ float o=(ax-${Na})*-.638-(P.y-${Ua})*.77; vec2 uv=vec2((t-.045)/.48,.5-sign(P.x)*P.z/.062); if(uStyle>.5&&uStyle<2.5&&o<-.006&&uv.x>0.&&uv.x<1.&&uv.y>0.&&uv.y<1.) d=texture2D(uDecal,vec2(uv.x,uv.y*.2)); }
    else if(abs(vRestN.z)>.25){ bool bk=P.z<0.; vec2 uv=vec2((bk?-P.x:P.x)/.315+.5,(P.y-1.09)/.35); if(uv.x>0.&&uv.x<1.&&uv.y>0.&&uv.y<1.) d=texture2D(uDecal,vec2((bk?.5:0.)+uv.x*.5,.2+uv.y*.8)); }
    c=mix(c,d.rgb*uTint,d.a); rough=mix(rough,.55,d.a); }
  c*=1.-.78*inn; c*=.93+.14*vn(P.xy*vec2(700.,900.)+P.z*600.)*smoothstep(.0014,.0003,fwidth(P.y));
  `,bottom:`
  rough=.86; c=pattern(P+vec3(0.,.35,0.),uC1,uC2); float ox=ax-.115; float out1=step(.04,ox)*step(P.y,1.02);
  if(uStyle<.5){ c=mix(c,uC2,out1*max(band(-.026,-.010,P.z),band(.004,.020,P.z))); c=mix(c,uC2,1.-aas(.520,P.y)); float st=band(.5325,.534,P.y); c*=1.-.4*st; hgt-=.0006*st; }
  else { float cp=uStyle>1.5&&(uStyle<2.5||P.x<0.)?1.:0., cy=mix(.168,.500,cp); if(uStyle<1.5) c=mix(c,uC2,out1*band(-.018,.008,P.z)*aas(.18,P.y)); else if(uStyle<2.5) c=mix(c,uC2,step(.03,ox)*band(-.050-.10*(P.y-.5),.052-.24*(P.y-.5),P.z)*band(.503,.690,P.y+P.z*.35)); else c=mix(c,uC2,out1*max(band(-.030,-.014,P.z),band(.002,.018,P.z))*aas(cy,P.y)); float cf=1.-aas(cy,P.y); hgt+=cf*.001*sin(atan(P.z+.012,ax-.125)*40.); c*=1.-.15*cf; }
  if(uStyle<.5&&P.y<.68&&P.y>.50){ vec2 q=vec2(ax-.132,(P.z-.012)*.9); c*=1.-.85*step(dot(vec2(vRestN.x*sign(P.x),vRestN.z),q),0.); } float wb=aas(1.022,P.y); hgt+=wb*.0014*sin(atan(P.x,P.z)*80.); c*=1.-.18*wb; float ds=step(.1,P.z)*step(abs(ax-.012),.0035)*band(.93,1.02,P.y); c=mix(c,vec3(.85),ds);
  c*=.93+.14*vn(P.xy*vec2(700.,900.)+P.z*600.)*smoothstep(.0014,.0003,fwidth(P.y));
  `,shoe:`
  float lx=(ax-.128); rough=.42; c=uC1; float sl=.036+.010*smoothstep(-.02,-.1,P.z)+.012*smoothstep(.17,.22,P.z);
  float n=vn(P.zy*vec2(500.,500.)); hgt+=n*.0002; rough=.5+.1*n;
  float q=P.z*.92+(P.y-.05)*.75; float bars=max(band(-.012,.006,q),band(.016,.034,q))*band(sl+.004,.112,P.y)*step(.02,abs(lx));
  c=mix(c,uC2,aas(.147,P.z-(P.y-.05)*.3)*.0+aas(.168,P.z+ (P.y-.04)*.9)); c=mix(c,uC2,aas(.068,-P.z)*aas(.06,P.y)); c=mix(c,uC2,bars);
  c=mix(c,uC2*.55,step(abs(lx),.021)*step(.01,P.z)*aas(.098,P.y-(P.z)*-.45)*step(.35,vRestN.z+vRestN.y));
  float lz=(P.z-.028)/.021; float lace=step(abs(lx),.026)*step(-.4,lz)*step(lz,4.5)*step(.45,vRestN.y+vRestN.z)*(1.-aas(.24,abs(fract(lz+.5)-.5))); c=mix(c,uC3,lace);
  float so=1.-aas(sl,P.y); c=mix(c,uC3,so); rough=mix(rough,.6,so); c=mix(c,uC3*.55,so*band(sl-.0042,sl-.0026,P.y)); c=mix(c,uC2,1.-aas(.0075,P.y)); float pn=max(1.-smoothstep(.0006,.0018,abs(P.z-(.128-.9*(P.y-.05)))),(1.-smoothstep(.0006,.0018,abs(P.y-(.074+.25*P.z))))*step(P.z,.10)*step(.03,abs(lx)))*(1.-so); hgt-=.0009*pn; c*=1.-.35*pn; float ms=step(.5,fract(P.z*170.))*step(.5,fract((P.y+lx)*170.))*(1.-smoothstep(.0012,.0030,length(fwidth(P))))*band(.02,.118,P.z)*(1.-so); c*=1.-.30*ms; c+=.022*smoothstep(.55,1.,vRestN.y)*(1.-so);
  hgt-=.0012*(1.-smoothstep(.0,.0016,abs(P.y-sl)));
  `,hat:`
  rough=.9; c=uC1; float an=atan(P.x,P.z);
  if(uStyle<.5){ hgt+=.0016*abs(sin(an*42.)); c*=.86+.14*abs(sin(an*42.)); float pz=P.z*.32; float pa=step(abs(P.x),.021)*step(.08,P.z)*band(1.812+pz,1.838+pz,P.y); c=mix(c,uC2,pa); }
  else if(uStyle<1.5){ float brim=step(.004,abs(P.z)-.118)*step(P.y,1.835); c=mix(c,uC2,brim); hgt-=.0012*(1.-smoothstep(0.,.05,abs(fract(an/1.0472+.5)-.5)))*(1.-brim); float mk=max(abs(P.x)*.8+abs(P.y-1.873),0.); c=mix(c,uC2,(1.-aas(.026,mk))*step(.03,abs(P.z))*(1.-brim)); c=mix(c,uC1,(1.-aas(.014,mk))*(1.-brim)); rough=.8; }
  else if(uStyle<2.5){ hgt+=.0006*vn(vec2(an*200.,P.y*2600.)); c=mix(c,uC2,(1.-aas(.012,abs(P.x)*.55+abs(P.y-1.834)))*step(.05,P.z)); }
  else if(uStyle<3.5){ rough=.38; hgt-=.0012*(1.-smoothstep(0.,.0022,abs(P.x)))*step(1.8,P.y); }
  else if(uStyle>4.5){ rough=.29+.05*vn(P.xy*60.); float rim=1.-smoothstep(.010,.0165,abs(P.y-(1.774+P.z*.36))); hgt-=.0012*(1.-smoothstep(0.,.0065,abs(P.x)))*smoothstep(1.80,1.83,P.y); hgt+=.0011*vn3(vec3(P.x*16.,P.y*34.,P.z*16.)); c*=1.-.30*rim*smoothstep(.0125,.0165,abs(P.y-(1.774+P.z*.36))); }
  else { hgt+=.0004*sin(P.y*2400.)*smoothstep(.0012,.0003,fwidth(P.y)); rough=.85; vec2 q=vec2(P.x,P.y-1.764); float rim2=length(q/vec2(.072,.028)); c=mix(c,uC2,(1.-aas(1.0,rim2))*step(.05,P.z)); }
  `,gloss:"c=uC1; rough=.06; metal=uStyle<1.?uStyle:0.; if(uStyle>1.5){ vec2 q=abs(vec2(ax-.043,P.y-1.764))-vec2(.0245,.0125); float d=length(max(q,0.))+min(max(q.x,q.y),0.)-.0075, ln=(1.-aas(0.,d))*step(.02,P.z); c=mix(uC1,vec3(.012,.013,.017),ln); rough=mix(.42,.05,ln); } ",metal:"c=uC1; rough=.2; metal=1.; ",plain:`c=uC1; rough=.72; hgt+=.0003*sin(P.y*2200.)*smoothstep(.0012,.0003,fwidth(P.y)); float tt=armT(P); c=mix(c,uC2,uStyle*max(band(.235,.242,tt),band(${qi(oc-.042)},${qi(oc-.035)},tt))); `},cp={top:1,bottom:1,hat:1,plain:1},up=Object.keys(hp),WM={uLag:{value:new D}};function lc(s,t={}){let e=r=>({value:new bt(r??"#888")}),n={uC1:e(t.c1),uC2:e(t.c2),uC3:e(t.c3),uHair:e(t.hair??"#120c08"),uRim:{value:new bt("#ffffff")},uRimAmt:{value:1},uPat:{value:t.pat||0},uBuzz:{value:t.buzz||0},uSock:{value:t.sock||0},uStyle:{value:t.style||0},uTint:{value:new bt("#fff")},uHasDecal:{value:t.decal?1:0},uDecal:{value:t.decal||null},uLag:{value:new D},uBulk:{value:t.bulk||0}},i=new De({roughness:.7,metalness:0,side:Ai});return i.userData.u=n,i.customProgramCacheKey=()=>"char-"+s,i.onBeforeCompile=r=>{Object.assign(r.uniforms,n),r.vertexShader=r.vertexShader.replace("#include <common>",`#include <common>
      attribute float aAO, aSway; varying vec3 vRest; varying vec3 vRestN; varying float vAO; uniform vec3 uLag; uniform float uBulk;`).replace("#include <begin_vertex>",`#include <begin_vertex>
      vRest=position; vRestN=normal; vAO=aAO; transformed+=normal*uBulk*smoothstep(1.62,1.5,position.y)*smoothstep(.12,.3,position.y);`).replace("#include <skinning_vertex>",`#include <skinning_vertex>
      transformed+=uLag*aSway;`),r.fragmentShader=r.fragmentShader.replace("#include <common>","#include <common>").replace("void main() {",`${ey}
      ${uu[s]||""}
      float pRough=.7,pMetal=0.,pHgt=0.;
      void paint(out vec3 c){ vec3 P=vRest; float ax=abs(P.x); float rough=.7,metal=0.,hgt=0.; ${hp[s]} pRough=rough; pMetal=metal; pHgt=hgt; }
      void main() {`).replace("#include <color_fragment>",`vec3 pc; paint(pc); ${cp[s]?"pc=pc*.94+.020;":""} ${uu[s]?"gFold=foldH(vRest); pc*=mix(.74,1.06,smoothstep(0.,.0075,gFold));":""} diffuseColor.rgb=pc*mix(.62,1.,vAO);`).replace("#include <roughnessmap_fragment>","float roughnessFactor=pRough;").replace("#include <metalnessmap_fragment>","float metalnessFactor=pMetal;").replace("#include <normal_fragment_maps>",s==="eye"||s==="gloss"?"":uu[s]?"{ float fk=1.-smoothstep(.010,.030,length(fwidth(vRest))); normal=bumpD(normal,(foldH(vRest+dFdx(vRest))-gFold)*fk+dFdx(pHgt),(foldH(vRest+dFdy(vRest))-gFold)*fk+dFdy(pHgt)); }":"normal=bumpN(normal,pHgt);").replace("#include <aomap_fragment>",`reflectedLight.indirectDiffuse*=vAO; reflectedLight.indirectSpecular*=vAO*vAO;
        ${s==="skin"?"float nlk=dot(normal,directionalLights[0].direction); float tw=smoothstep(-.42,.10,nlk)*(1.-smoothstep(.05,.62,nlk)); reflectedLight.directDiffuse+=directionalLights[0].color*diffuseColor.rgb*vec3(.115,.030,.014)*tw*vAO; reflectedLight.indirectDiffuse*=vec3(1.06,.985,.96);":""}
        ${cp[s]?"float sh=pow(1.-saturate(dot(normal,normalize(vViewPosition))),2.2); reflectedLight.indirectDiffuse*=1.+sh*.9; "+(s==="hat"?"float gl=uStyle>4.5?1.:0.; reflectedLight.directSpecular*=mix(.35,.95,gl); reflectedLight.indirectSpecular*=mix(.45,.55,gl);":"reflectedLight.directSpecular*=.35; reflectedLight.indirectSpecular*=.45;"):""}`).replace("#include <opaque_fragment>",`{ float fr=pow(1.-saturate(dot(normal,normalize(vViewPosition))),3.2); vec3 upV=normalize((viewMatrix*vec4(0.,1.,0.,0.)).xyz); outgoingLight+=uRim*uRimAmt*fr*(.35+.65*saturate(dot(normal,upV)*.7+.4))*vAO*(diffuseColor.rgb*.9+.018); }
      #include <opaque_fragment>`)},i}var cc=class{constructor(t){this.view=t;let e=this.scene=new kn;this.floor=new Ql(t),e.add(this.floor.mesh),this.pmrem=new Cr(t.r),this.key=new Cn("#fff",3),this.key.castShadow=!0;let n=this.key.shadow.camera;n.left=n.bottom=-6.2,n.right=n.top=6.2,n.near=1,n.far=46,this.key.shadow.bias=-.0012,this.key.shadow.normalBias=.03,this.key.shadow.radius=3.2,e.add(this.key,this.key.target),this.hemi=new os("#fff","#333",.5),this.fill=new Cn("#fff",0),e.add(this.hemi,this.fill,new Cn("#fff",0)),this.blank=this.pmrem.fromScene(new kn,0,.1,10,{size:256}).texture,this.fp=new Qt(new Ae(26,28).rotateX(-Math.PI/2).translate(0,0,7),new De({roughness:.7})),this.ball=new Ur(e),this.setShadow(Ca[t.q].shadow),this.cache=new Map}setShadow(t){let e=this.key.shadow;e.mapSize.x!==t&&(e.mapSize.set(t,t),e.map&&(e.map.dispose(),e.map=null))}compile(t,e=this.scene){let n=this.view.r;n.setRenderTarget(this.view.rt);let i=n.compileAsync(t||e,this.view.cam,e);return n.setRenderTarget(null),i}warmOutfits(t,e){let n=this.outfits=new pn;for(let i of up){let r=new Is(t,lc(i));r.bind(e,new Ut),r.castShadow=r.receiveShadow=!0,n.add(r)}return this.compile(n)}async prepare(t,e){this._place(t,e)&&(this.scene.add(this.fp),await this.compile(),this._capture())}load(t,e){this._place(t,e)&&this._capture()}_place(t,e){gi[t]||(t="lab");let n=this.scene,i=e&&ni[e]?e:gi[t].floor;this.floor.set(i);let r=t;if(this.cur&&this.cur.key===r&&this.cur.fid===i)return!1;this.cur&&this.cur.key!==r&&(n.remove(this.cur.group),n.remove(this.cur.hoop.group));let a=this.cache.get(r);a||(a={...ep(t),hoop:new ec(gi[t].hoop),key:r},this.cache.set(r,a)),a.env&&(a.env.dispose(),a.env=null),this.cur=a,a.fid=i,n.add(a.group,a.hoop.group),this.hoop=a.hoop;let o=a.cfg;return this.key.color.set(o.key[0]),this.key.intensity=o.key[1],this.kd=new D(...o.key[2]).normalize().multiplyScalar(22),this.floor.u.fBorder.value.set(o.border||ni[i].border),this.hemi.color.set(o.hemi[0]),this.hemi.groundColor.set(o.hemi[1]),this.hemi.intensity=o.hemi[2],o.fill?(this.fill.color.set(o.fill[0]),this.fill.intensity=o.fill[1],this.fill.position.set(...o.fill[2])):this.fill.intensity=0,n.background=new bt(o.bg),n.fog=o.fog?new zi(o.fog[0],o.fog[1],o.fog[2]):new zi("#000",1e6,2e6),n.environment=this.blank,n.environmentIntensity=1,!0}_capture(){let t=this.scene,e=this.cur,n=e.cfg,i=e.fid,r=[];t.traverse(c=>{c.isSkinnedMesh&&c.visible&&(c.visible=!1,r.push(c))}),this.floor.mesh.visible=!1,this.ball.mesh.visible=!1,this.ball.trail.visible=!1;let a=this.fp;a.material.color.set(ni[i].a),t.add(a);let o=this.ball.light.intensity;this.ball.light.intensity=0,this.view.r.shadowMap.needsUpdate=!0;let l=this.pmrem.fromScene(t,0,.1,600,{position:new D(...n.capture),size:256});t.remove(a);for(let c of r)c.visible=!0;this.floor.mesh.visible=!0,this.ball.show(!this.ball.off),this.ball.light.intensity=o,e.env=l,t.environment=l.texture,t.environmentIntensity=n.env,this.applyGrade()}draw(){this.view.render(this.scene,this.floor.mesh,.001)}applyGrade(){let t=this.cur.cfg,e=this.view.grade;e.exposure=t.grade.exposure,e.contrast=t.grade.contrast,e.sat=t.grade.sat,e.bloom=t.grade.bloom,e.vig=t.grade.vig,e.tint.setRGB(...t.grade.tint),this.rim=t.rim}update(t,e,n,i){let r=this.key,a=12.4/r.shadow.mapSize.x;e=Math.round(e/a)*a,n=Math.round(n/a)*a,r.target.position.set(e,0,n),r.position.copy(this.kd).add(r.target.position),this.floor.update(t);let o=this.cur.group.userData.tick;o&&o(t,i)}};var Mn=Math.random,hc=class{constructor(){this.v={master:.8,sfx:.9,music:.35},this.ctx=null,this.amb=null,this.song=!1}start(){if(this.ctx){this.ctx.state==="suspended"&&this.ctx.resume();return}let t=this.ctx=new(window.AudioContext||window.webkitAudioContext)({latencyHint:"interactive"});this.master=t.createGain();let e=t.createDynamicsCompressor();e.threshold.value=-14,e.ratio.value=4,this.master.connect(e).connect(t.destination),this.sfx=t.createGain(),this.mus=t.createGain(),this.sfx.connect(this.master),this.mus.connect(this.master),this.rev=t.createConvolver();let n=t.sampleRate*1.3,i=t.createBuffer(2,n,t.sampleRate);for(let o=0;o<2;o++){let l=i.getChannelData(o),c=0;for(let h=0;h<n;h++){let u=h/n;c+=(Mn()*2-1-c)*(.75-.55*u),l[h]=c*Math.pow(1-u,3.2)*(h<300?h/300:1)}}this.rev.buffer=i,this.wet=t.createGain(),this.wet.gain.value=.32,this.rev.connect(this.wet).connect(this.sfx);let r=this.nb=t.createBuffer(1,t.sampleRate*2,t.sampleRate),a=r.getChannelData(0);for(let o=0;o<a.length;o++)a[o]=Mn()*2-1;this.setVol(this.v),this.wantAmb&&this.ambience(this.wantAmb),this.wantSong&&this.music(!0)}setVol(t){if(Object.assign(this.v,t),!this.ctx)return;let e=this.ctx.currentTime;this.master.gain.setTargetAtTime(this.v.master,e,.03),this.sfx.gain.setTargetAtTime(this.v.sfx,e,.03),this.mus.gain.setTargetAtTime(this.v.music,e,.05)}env(t,e,n,i=this.ctx.currentTime){let r=this.ctx.createGain();return r.gain.setValueAtTime(1e-4,i),r.gain.linearRampToValueAtTime(n,i+t),r.gain.exponentialRampToValueAtTime(1e-4,i+t+e),r}osc(t,e,n,i,r,a={}){if(!this.ctx)return;let o=this.ctx,l=a.t||o.currentTime,c=o.createOscillator(),h=this.env(a.a||.002,i,r,l);c.type=t,c.frequency.setValueAtTime(e,l),c.frequency.exponentialRampToValueAtTime(Math.max(20,n),l+(a.gl||i)),c.connect(h),this.out(h,a),c.start(l),c.stop(l+i+.1)}noise(t,e,n,i,r,a,o={}){if(!this.ctx)return;let l=this.ctx,c=o.t||l.currentTime,h=l.createBufferSource(),u=l.createBiquadFilter(),f=this.env(o.a||.002,r,a,c);h.buffer=this.nb,h.loop=!0,u.type=t,u.Q.value=i,u.frequency.setValueAtTime(e,c),u.frequency.exponentialRampToValueAtTime(n,c+r),h.connect(u).connect(f),this.out(f,o),h.start(c,Mn()*1.5),h.stop(c+r+.1)}out(t,e){let n=this.ctx,i=t;if(e.pan){let r=n.createStereoPanner();r.pan.value=Math.max(-.8,Math.min(.8,e.pan)),t.connect(r),i=r}i.connect(e.bus||this.sfx),e.w!==0&&!e.bus&&i.connect(this.rev)}bounce(t=1,e=0){let n=.55*t;this.osc("sine",165+Mn()*14,62,.13,n,{pan:e}),this.osc("triangle",390+Mn()*20,250,.05,n*.32,{pan:e}),this.noise("lowpass",1500,260,.6,.055,n*.5,{pan:e})}step(t,e){this.noise("lowpass",520,150,.8,.06,.07*t,{pan:e}),Mn()<.1*t&&this.squeak(.5*t,e)}squeak(t=1,e=0){let n=1700+Mn()*1200;this.osc("sawtooth",n,n*(1.12+Mn()*.25),.07+Mn()*.06,.014*t,{a:.012,pan:e}),this.noise("bandpass",n*1.3,n*1.7,9,.1,.07*t,{a:.01,pan:e})}swish(t){this.noise("bandpass",5200,1500,.9,.3,t?.55:.3,{a:.02}),this.noise("highpass",6e3,3e3,.5,.12,.16,{a:.03})}rim(t){for(let[e,n,i]of[[418,.5,.2],[633,.4,.13],[1127,.3,.1],[1764,.2,.06]])this.osc("sine",e*(1+Mn()*.01),e*.995,n,i*t);this.noise("bandpass",1800,900,2,.05,.3*t)}board(t){this.osc("sine",210,120,.16,.4*t),this.noise("lowpass",1600,300,.7,.08,.4*t)}dunk(){this.osc("sine",95,34,.5,.9),this.noise("lowpass",2200,200,.7,.3,.6),this.rim(1),this.swish(!0)}block(){this.osc("sine",230,70,.16,.7),this.noise("bandpass",1400,500,1,.09,.7)}swipe(){this.noise("bandpass",900,2600,1.4,.16,.13,{a:.03})}whoosh(t=1){this.noise("bandpass",420,1900,1.1,.22,.12*t,{a:.06})}perfect(){for(let[t,e]of[[784,0],[1175,.055],[1568,.11]])this.osc("triangle",t,t,.32,.13,{t:this.ctx?this.ctx.currentTime+e:0})}ankles(){this.osc("sine",62,30,1.1,.9),this.noise("lowpass",200,3200,.8,.35,.25,{a:.2}),this.osc("sawtooth",110,55,.5,.1)}buzzer(){for(let t of[233,236,349])this.osc("sawtooth",t,t,.7,.1,{a:.01,gl:.7})}tick(){this.osc("square",1040,1040,.06,.045)}ui(t){if(t==="hover")this.osc("triangle",720,760,.035,.03,{w:0});else if(t==="back")this.osc("triangle",430,270,.09,.09,{w:0});else if(t==="play"){this.osc("sine",82,42,.5,.6),this.noise("bandpass",500,4200,.9,.45,.2,{a:.22});for(let e of[392,587,784])this.osc("triangle",e,e,.4,.07)}else this.osc("triangle",620,880,.06,.08,{w:0}),this.noise("highpass",4e3,2600,.5,.02,.05,{w:0})}cheer(t=1){this.noise("bandpass",700,1100,.5,1.8*t+.4,.24*t*(this.crowd||.25),{a:.16}),this.noise("bandpass",1500,1900,.7,1.5*t,.13*t*(this.crowd||.25),{a:.22})}ambience(t){if(this.wantAmb=t,!this.ctx)return;let e=this.ctx;if(this.amb){let a=this.amb;a.g.gain.setTargetAtTime(0,e.currentTime,.4),setTimeout(()=>a.n.forEach(o=>{try{o.stop()}catch{}}),2200),this.amb=null}if(!t)return;this.crowd={arena:1,roof:.3,beach:.3,lab:.2}[t]||.2;let n=e.createGain();n.gain.value=0,n.connect(this.sfx);let i=[],r=(a,o,l,c,h,u)=>{let f=e.createBufferSource(),d=e.createBiquadFilter(),m=e.createGain();if(f.buffer=this.nb,f.loop=!0,f.playbackRate.value=.7+Mn()*.3,d.type=a,d.frequency.value=o,d.Q.value=l,m.gain.value=c,f.connect(d).connect(m).connect(n),f.start(0,Mn()),i.push(f),h){let y=e.createOscillator(),g=e.createGain();y.frequency.value=h,g.gain.value=c*u,y.connect(g).connect(m.gain),y.start(),i.push(y)}};t==="arena"?(r("bandpass",520,.7,.16,.17,.3),r("bandpass",1150,.9,.06,.31,.5),r("lowpass",180,.5,.1)):t==="beach"?(r("lowpass",520,.4,.12,.11,.75),r("bandpass",2400,.5,.018,.11,.9)):t==="roof"?(r("lowpass",190,.6,.16,.05,.4),r("bandpass",620,.6,.016,.07,.7)):(r("lowpass",130,.7,.09),r("bandpass",2900,3,.0025)),n.gain.setTargetAtTime(1,e.currentTime,.8),this.amb={g:n,n:i}}music(t){if(this.wantSong=t,!this.ctx)return;if(!t){clearInterval(this.tm),this.tm=null,this.sg&&(this.sg.gain.setTargetAtTime(0,this.ctx.currentTime,.25),this.sg=null);return}if(this.tm)return;let e=this.ctx,n=this.sg=e.createGain();n.gain.value=0,n.gain.setTargetAtTime(1,e.currentTime,.8),n.connect(this.mus);let i=e.createBiquadFilter();i.type="lowpass",i.frequency.value=2100,i.connect(n);let r=[[50,[62,65,69,72,76]],[55,[59,65,69,76]],[48,[60,64,67,71,74]],[57,[60,64,67,71]]],a=d=>440*Math.pow(2,(d-69)/12),o=[1,0,0,0,0,0,0,1,0,0,1,0,0,0,0,0],l=[1,0,0,1,0,0,0,0,0,0,1,0,0,1,0,0],c=[1,0,0,0,0,0,1,0,0,0,1,0,0,1,0,0],h=0,u=e.currentTime+.1,f=60/86/4;this.tm=setInterval(()=>{for(;u<e.currentTime+.25;){let d=h%16,m=Math.floor(h/16),[y,g]=r[m%4],x=u+(d%2?f*.22:0),S={t:x,bus:n};(m%2?l:o)[d]&&(this.osc("sine",118,42,.24,.85,S),this.noise("lowpass",1200,200,.7,.02,.25,S)),(d===4||d===12)&&(this.noise("bandpass",1900,1100,.7,.16,.42,S),this.osc("triangle",215,150,.09,.26,S)),(d%2===0||Mn()<.16)&&this.noise("highpass",8200,7e3,.7,d%4===2?.07:.03,.06+Mn()*.035,S),c[d]&&this.osc("sine",a(y-12+(d===13?7:0)),a(y-12+(d===13?7:0)),.34,.42,{...S,a:.008}),(d===0||d===7&&m%2||d===10)&&g.forEach((w,b)=>{let _=d===0?1.5:.45,v={t:x+b*.008,bus:i,a:.006};this.osc("triangle",a(w),a(w),_,.058,v),this.osc("sine",a(w)*2.005,a(w)*2.005,_*.4,.02,v)}),m%4===3&&d>9&&Mn()<.45&&this.osc("triangle",a(g[Math.floor(Mn()*g.length)]+12),a(g[0]+12),.3,.035,{t:x,bus:i,gl:3}),h++,u+=f}},70)}};var fu={up:"KeyW",down:"KeyS",left:"KeyA",right:"KeyD",sprint:"ShiftLeft",shoot:"Space",cross:"KeyQ",between:"KeyE",behind:"KeyR",hesi:"KeyF",spin:"KeyC",stepback:"KeyX",steal:"KeyE",block:"Space",emote:"KeyB",pause:"Escape"},fp=[["up","Move up"],["down","Move down"],["left","Move left"],["right","Move right"],["sprint","Sprint"],["shoot","Shoot (hold, release on green)"],["cross","Crossover"],["between","Between the legs"],["behind","Behind the back"],["hesi","Hesitation"],["spin","Spin move"],["stepback","Step back"],["steal","Steal (defense)"],["block","Jump / block (defense)"],["emote","Celebrate"]],fc=s=>({Mouse0:"LMB",Mouse1:"MMB",Mouse2:"RMB",Space:"SPACE",ShiftLeft:"L SHIFT",ShiftRight:"R SHIFT",ControlLeft:"L CTRL",ControlRight:"R CTRL",AltLeft:"L ALT",AltRight:"R ALT",ArrowUp:"UP",ArrowDown:"DOWN",ArrowLeft:"LEFT",ArrowRight:"RIGHT",Escape:"ESC",Enter:"ENTER",Tab:"TAB",CapsLock:"CAPS"})[s]||(s||"").replace(/^Key|^Digit/,"").toUpperCase(),uc=class{constructor(t){this.b={...fu,...t},this.d=new Set,this.pressed=[],this.enabled=!1,this.capture=null,this.pad=null,this.pb=[],this.rs=!1,this.lastDev="key",this.onPause=null;let e=(n,i)=>{if(this.capture){i.preventDefault(),i.stopPropagation();let r=this.capture;this.capture=null,r(n==="Escape"?null:n);return}if(n===this.b.pause||n==="Escape"){this.onPause&&!i.repeat&&this.onPause();return}this.enabled&&(["Space","Tab","ArrowUp","ArrowDown","ArrowLeft","ArrowRight","AltLeft","F1"].includes(n)&&i.preventDefault(),this.d.has(n)||this.pressed.push(n),this.d.add(n),this.lastDev="key")};addEventListener("keydown",n=>e(n.code,n)),addEventListener("keyup",n=>this.d.delete(n.code)),addEventListener("mousedown",n=>{(this.capture||this.enabled&&n.target.id==="gl")&&e("Mouse"+n.button,n)}),addEventListener("mouseup",n=>this.d.delete("Mouse"+n.button)),addEventListener("blur",()=>{this.d.clear()}),addEventListener("contextmenu",n=>n.preventDefault())}clear(){this.d.clear(),this.pressed.length=0}read(t,e,n,i,r){let a=this.b,o=this.d,l=(o.has(a.right)||o.has("ArrowRight")?1:0)-(o.has(a.left)||o.has("ArrowLeft")?1:0),c=(o.has(a.up)||o.has("ArrowUp")?1:0)-(o.has(a.down)||o.has("ArrowDown")?1:0),h=o.has(a.sprint),u=o.has(a.shoot),f=null,d=null,m=!1;for(let x of this.pressed){if(i){for(let S of["cross","between","behind","hesi","spin","stepback"])a[S]===x&&(f=S);x==="Mouse0"&&!f&&(f="cross"),x==="Mouse2"&&!f&&(f="stepback")}else(x===a.steal||x==="Mouse0")&&(d="steal"),(x===a.block||x==="Mouse2")&&(d="block");x===a.emote&&(m=!0)}this.pressed.length=0;let y=navigator.getGamepads?[...navigator.getGamepads()].find(x=>x&&x.connected&&x.mapping==="standard"):null;if(y){let x=v=>Math.abs(v)<.18?0:(v-Math.sign(v)*.18)/.82,S=x(y.axes[0]),w=x(y.axes[1]);(S||w)&&(l=S,c=-w,this.lastDev="pad");let b=y.buttons.map(v=>v.value>.4),_=v=>b[v]&&!this.pb[v];if(b[7]&&(h=!0),b[2]&&(u=!0,this.lastDev="pad"),i){let v=x(y.axes[2]),p=x(y.axes[3]),M=Math.hypot(v,p);M>.55&&!this.rs&&(this.rs=!0,Math.abs(v)>Math.abs(p)?f=Math.sign(v)===-r*1?"hesi":"cross":f=p>0?b[6]?"stepback":"behind":"between"),M<.3&&(this.rs=!1),_(1)&&(f="spin"),_(0)&&(f="cross"),_(3)&&(f="stepback"),_(4)&&(f="behind"),_(5)&&(f="between")}else _(2)&&(d="steal"),(_(3)||_(0))&&(d="block");_(9)&&this.onPause&&this.onPause(),_(12)&&(m=!0),this.pb=b}let g=Math.hypot(l,c);g>1&&(l/=g,c/=g),t.x=e*c-n*l,t.z=n*c+e*l,t.sprint=h,t.shoot=u&&i,f&&(t.move=f),d&&(t.act=d),t.emote=m}};var dp=100,ny=s=>Math.min(s[0],s[1],s[2]),iy=s=>Math.max(s[0],s[1],s[2]);function Mt(s,t,e,n=e,i=[1,1,1]){let r=s[0]/i[0],a=s[1]/i[1],o=s[2]/i[2],l=t[0]/i[0]-r,c=t[1]/i[1]-a,h=t[2]/i[2]-o,u=l*l+c*c+h*h||1e-9,f=ny(i),d=Math.max(e,n)*iy(i);return{bb:[0,1,2].map(m=>Math.min(s[m],t[m])-d).concat([0,1,2].map(m=>Math.max(s[m],t[m])+d)),f(m,y,g){let x=m/i[0]-r,S=y/i[1]-a,w=g/i[2]-o,b=(x*l+S*c+w*h)/u;b=b<0?0:b>1?1:b;let _=x-l*b,v=S-c*b,p=w-h*b;return(Math.sqrt(_*_+v*v+p*p)-(e+(n-e)*b))*f}}}function pp(s){return s?new Ut().makeRotationFromEuler(new Bn(s[0],s[1],s[2])).transpose().elements:null}function ut(s,t,e){let n=pp(e),i=e?Math.max(...t):0,r=e?[i,i,i]:t;return{bb:[s[0]-r[0],s[1]-r[1],s[2]-r[2],s[0]+r[0],s[1]+r[1],s[2]+r[2]],f(a,o,l){let c=a-s[0],h=o-s[1],u=l-s[2];if(n){let b=n[0]*c+n[4]*h+n[8]*u,_=n[1]*c+n[5]*h+n[9]*u,v=n[2]*c+n[6]*h+n[10]*u;c=b,h=_,u=v}let f=c/t[0],d=h/t[1],m=u/t[2],y=Math.sqrt(f*f+d*d+m*m),g=f/t[0],x=d/t[1],S=m/t[2],w=Math.sqrt(g*g+x*x+S*S);return w<1e-6?-Math.min(t[0],t[1],t[2]):y*(y-1)/w}}}function Or(s,t,e,n){let i=pp(n),r=n?Math.hypot(...t):0,a=n?[r,r,r]:t,o=t[0]-e,l=t[1]-e,c=t[2]-e;return{bb:[s[0]-a[0],s[1]-a[1],s[2]-a[2],s[0]+a[0],s[1]+a[1],s[2]+a[2]],f(h,u,f){let d=h-s[0],m=u-s[1],y=f-s[2];if(i){let w=i[0]*d+i[4]*m+i[8]*y,b=i[1]*d+i[5]*m+i[9]*y,_=i[2]*d+i[6]*m+i[10]*y;d=w,m=b,y=_}d=Math.abs(d)-o,m=Math.abs(m)-l,y=Math.abs(y)-c;let g=d>0?d:0,x=m>0?m:0,S=y>0?y:0;return Math.sqrt(g*g+x*x+S*S)+Math.min(0,Math.max(d,m,y))-e}}}var du=s=>({bb:[-s.bb[3],s.bb[1],s.bb[2],-s.bb[0],s.bb[4],s.bb[5]],f:(t,e,n)=>s.f(-t,e,n)}),dc=class{constructor(t,e,n){this.o=t,this.c=n,this.nx=Math.ceil((e[0]-t[0])/n)+1,this.ny=Math.ceil((e[1]-t[1])/n)+1,this.nz=Math.ceil((e[2]-t[2])/n)+1,this.g=new Float32Array(this.nx*this.ny*this.nz).fill(dp)}_range(t,e){let{o:n,c:i}=this,r=o=>Math.floor((t[o]-e-n[o])/i),a=o=>Math.ceil((t[o+3]+e-n[o])/i);return[Math.max(0,r(0)),Math.max(0,r(1)),Math.max(0,r(2)),Math.min(this.nx-1,a(0)),Math.min(this.ny-1,a(1)),Math.min(this.nz-1,a(2))]}add(t,e=0){let{g:n,nx:i,ny:r,o:a,c:o}=this,[l,c,h,u,f,d]=this._range(t.bb,e+3*o),m=t.f;for(let y=h;y<=d;y++)for(let g=c;g<=f;g++){let x=(y*r+g)*i+l,S=a[1]+g*o,w=a[2]+y*o;for(let b=l;b<=u;b++,x++){let _=m(a[0]+b*o,S,w),v=n[x];if(e>0){let p=v-_,M=e-(p<0?-p:p);n[x]=(v<_?v:_)-(M>0?M*M*.25/e:0)}else _<v&&(n[x]=_)}}return this}sym(t,e){return this.add(t,e).add(du(t),e)}sub(t,e=0){let{g:n,nx:i,ny:r,o:a,c:o}=this,[l,c,h,u,f,d]=this._range(t.bb,e+3*o),m=t.f;for(let y=h;y<=d;y++)for(let g=c;g<=f;g++){let x=(y*r+g)*i+l,S=a[1]+g*o,w=a[2]+y*o;for(let b=l;b<=u;b++,x++){let _=-m(a[0]+b*o,S,w),v=n[x];if(e>0){let p=v-_,M=e-(p<0?-p:p);n[x]=(v>_?v:_)+(M>0?M*M*.25/e:0)}else _>v&&(n[x]=_)}}return this}subSym(t,e){return this.sub(t,e).sub(du(t),e)}clip(t,e=0){let{g:n,nx:i,ny:r,nz:a,o,c:l}=this,c=0;for(let h=0;h<a;h++)for(let u=0;u<r;u++)for(let f=0;f<i;f++,c++){let d=n[c];if(d>.2)continue;let m=t(o[0]+f*l,o[1]+u*l,o[2]+h*l);if(e>0){let y=Math.max(e-Math.abs(d-m),0);n[c]=Math.max(d,m)+y*y*.25/e}else m>d&&(n[c]=m)}return this}warp(t,e=.05){let{g:n,nx:i,ny:r,nz:a,o,c:l}=this,c=0;for(let h=0;h<a;h++)for(let u=0;u<r;u++)for(let f=0;f<i;f++,c++)n[c]<e&&n[c]>-e&&(n[c]+=t(o[0]+f*l,o[1]+u*l,o[2]+h*l));return this}at(t,e,n){let{g:i,nx:r,ny:a,nz:o,o:l,c}=this,h=(t-l[0])/c,u=(e-l[1])/c,f=(n-l[2])/c,d=Math.floor(h),m=Math.floor(u),y=Math.floor(f);if(d<0||m<0||y<0||d>=r-1||m>=a-1||y>=o-1)return dp;h-=d,u-=m,f-=y;let g=(y*a+m)*r+d,x=r*a,S=(w,b,_)=>w+(b-w)*_;return S(S(S(i[g],i[g+1],h),S(i[g+r],i[g+r+1],h),u),S(S(i[g+x],i[g+x+1],h),S(i[g+x+r],i[g+x+r+1],h),u),f)}mesh(t=1){let{g:e,nx:n,ny:i,nz:r,o:a,c:o}=this,l=n*i,c=[],h=[],u=new Int32Array(e.length).fill(-1),f=[0,1,n,n+1,l,l+1,l+n,l+n+1],d=new Float32Array(8),m=[0,1,0,2,0,4,1,3,1,5,2,3,2,6,3,7,4,5,4,6,5,7,6,7];for(let b=0;b<r-1;b++)for(let _=0;_<i-1;_++)for(let v=0;v<n-1;v++){let p=(b*i+_)*n+v,M=0;for(let L=0;L<8;L++)d[L]=e[p+f[L]],d[L]<0&&(M|=1<<L);if(M===0||M===255)continue;let A=0,R=0,C=0,I=0;for(let L=0;L<24;L+=2){let U=m[L],B=m[L+1],q=d[U],V=d[B];if(q<0==V<0)continue;let Y=q/(q-V);I++,A+=(U&1)+((B&1)-(U&1))*Y,R+=(U>>1&1)+((B>>1&1)-(U>>1&1))*Y,C+=(U>>2)+((B>>2)-(U>>2))*Y}u[p]=c.length/3,c.push(a[0]+(v+A/I)*o,a[1]+(_+R/I)*o,a[2]+(b+C/I)*o)}let y=(b,_,v,p,M)=>{b<0||_<0||v<0||p<0||(M?h.push(b,_,v,_,p,v):h.push(b,v,_,_,v,p))};for(let b=1;b<r-1;b++)for(let _=1;_<i-1;_++)for(let v=1;v<n-1;v++){let p=(b*i+_)*n+v,M=e[p]<0;M!==e[p+1]<0&&y(u[p-n-l],u[p-l],u[p-n],u[p],M),M!==e[p+n]<0&&y(u[p-1-l],u[p-1],u[p-l],u[p],M),M!==e[p+l]<0&&y(u[p-1-n],u[p-n],u[p-1],u[p],M)}let g=c.length/3,x=new Float32Array(g*3),S=new Float32Array(g),w=o*.75;for(let b=0;b<g;b++){let _=c[b*3],v=c[b*3+1],p=c[b*3+2],M=this.at(_+w,v,p)-this.at(_-w,v,p),A=this.at(_,v+w,p)-this.at(_,v-w,p),R=this.at(_,v,p+w)-this.at(_,v,p-w),C=Math.hypot(M,A,R)||1;M/=C,A/=C,R/=C,x[b*3]=M,x[b*3+1]=A,x[b*3+2]=R;let I=0;for(let[L,U]of[[.012,.3],[.03,.35],[.06,.35]]){let B=L*t;I+=U*Math.min(1,Math.max(0,1-this.at(_+M*B,v+A*B,p+R*B)/B))}S[b]=1-I*.85}return{pos:new Float32Array(c),nor:x,ao:S,idx:h}}},ps=(s,t,e)=>{let n=Math.imul(s,374761393)^Math.imul(t,668265263)^Math.imul(e,873357470);return n=Math.imul(n^n>>>13,1274126177),((n^n>>>16)>>>0)/4294967295};function ms(s,t,e){let n=Math.floor(s),i=Math.floor(t),r=Math.floor(e),a=s-n,o=t-i,l=e-r;a=a*a*(3-2*a),o=o*o*(3-2*o),l=l*l*(3-2*l);let c=(h,u,f)=>h+(u-h)*f;return c(c(c(ps(n,i,r),ps(n+1,i,r),a),c(ps(n,i+1,r),ps(n+1,i+1,r),a),o),c(c(ps(n,i,r+1),ps(n+1,i,r+1),a),c(ps(n,i+1,r+1),ps(n+1,i+1,r+1),a),o),l)*2-1}var pu=new Map,bu=1,bp=s=>{bu=s},se=(s,t,e)=>new dc(s,t,e*bu),an=oe+bn,fe=(s,t=0,e=0)=>[vt.sh[0]+we[0]*s+we[1]*t,vt.sh[1]+we[1]*s-we[0]*t,e],gs=(s,t)=>(Math.abs(s)-vt.sh[0])*we[0]+(t-vt.sh[1])*we[1],Mu=(s,t)=>{let e=gs(s,t);return Math.abs(s)>.17&&(Math.abs(s)-vt.sh[0])*-we[1]+(t-vt.sh[1])*we[0]>-(.085+.25*Math.max(0,e))},ke=(s,t,e)=>(e=(e-s)/(t-s),e=e<0?0:e>1?1:e,e*e*(3-2*e));function Sn(s,t={},e,n){let i=s.pos.length/3,r=new Uint16Array(i*4),a=new Float32Array(i*4),o=new Float32Array(i);for(let h=0;h<i;h++){let u=s.pos[h*3],f=s.pos[h*3+1],d=s.pos[h*3+2];lp(u,f,d,t,r,a,h*4),e&&(o[h]=e(u,f,d))}let l=s.idx;if(n){l=[];let h=new Uint8Array(i);for(let u=0;u<i;u++)h[u]=n(s.pos[u*3],s.pos[u*3+1],s.pos[u*3+2])?1:0;for(let u=0;u<s.idx.length;u+=3)(h[s.idx[u]]||h[s.idx[u+1]]||h[s.idx[u+2]])&&l.push(s.idx[u],s.idx[u+1],s.idx[u+2])}let c=new Se;return c.setAttribute("position",new ve(s.pos,3)),c.setAttribute("normal",new ve(s.nor,3)),c.setAttribute("aAO",new ve(s.ao,1)),c.setAttribute("aSway",new ve(o,1)),c.setAttribute("skinIndex",new ve(r,4)),c.setAttribute("skinWeight",new ve(a,4)),c.setIndex(new ve(new Uint32Array(l),1)),c.boundingSphere=new Zn(new D(0,1,0),3),c}var Rn=(s,t)=>{let e=bu+"|"+s;return pu.has(e)||pu.set(e,t()),pu.get(e)},Mp=()=>[[Mt(fe(0),fe(oe),.044,.0345),.03],[ut(fe(.145,-.012,.014),[.034,.082,.036],[0,0,.88]),.022],[ut(fe(.14,.012,-.016),[.031,.088,.034],[0,0,.88]),.022],[ut(fe(oe,-.004,-.02),[.021,.024,.018],[0,0,.88]),.016],[Mt(fe(oe),fe(an),.0345,.0235,[1,1,1]),.018],[ut(fe(oe+.07,-.004,.008),[.034,.078,.038],[0,0,.88]),.025],[Mt(fe(an-.06),fe(an+.01),.0245,.0255,[1,1,1.12]),.015]],Sp=()=>[[Mt(vt.hip,vt.kn,.074,.045),0],[ut([.108,.76,.026],[.057,.17,.056]),.035],[ut([.085,.8,-.012],[.05,.13,.06]),.035],[ut([.113,.532,.028],[.037,.046,.032]),.02],[Mt(vt.kn,vt.an,.04,.029),.018],[ut([.127,.405,-.026],[.032,.1,.04]),.025],[ut([.106,.395,-.024],[.03,.092,.038]),.02],[Mt([.114,.5,.034],[.122,.19,0],.017,.01),.014]];function sy(s,t){for(let e of Mp())s.sym(...e)}var ry=()=>Rn("bodyM",()=>{let s=se([-.72,.05,-.2],[.72,1.64,.22],.0095);s.add(ut([0,1,-.005],[.138,.11,.094]),0).add(ut([0,1.12,0],[.113,.14,.08]),.06).add(ut([0,1.33,0],[.148,.175,.102]),.06),s.sym(ut([.07,1.392,.058],[.078,.056,.042]),.028).sym(ut([.105,1.335,-.028],[.064,.15,.068]),.045).sym(ut([.062,1.42,-.075],[.06,.1,.026]),.03),s.sym(Mt([.02,1.56,-.024],[.146,1.49,-.012],.042,.042),.045).sym(ut([.187,1.466,0],[.052,.064,.054]),.03).sym(Mt([.018,1.492,.062],[.135,1.512,.026],.011,.01),.018),s.add(Mt([0,1.49,-.014],[0,1.6,-.006],.05,.045),.03);for(let t of[1.155,1.21,1.265])s.sym(ut([.029,t,.074],[.027,.026,.018]),.014);s.sym(ut([.098,1.16,.03],[.03,.09,.05]),.03),sy(s);for(let t of Sp())s.sym(t[0],t[1]||.04);return s.sym(ut([.07,.955,-.055],[.074,.088,.062]),.04),s.mesh()});function wp(s,t,e){return Rn("body"+s+t+(e==="highs"),()=>{let n=e==="highs"?.168:.098,i={shirtless:-9,jersey:-.03,tee:.15,longsleeve:9,hoodie:9}[s],r={shorts:.72,joggers:-9,cinched:.5,oneup:.5}[t],a=t==="oneup"?-9:r;return Sn(ry(),{},null,(o,l,c)=>{let h=gs(o,l);return h>-.03&&Mu(o,l)&&l>1?h>i:l>1?s==="shirtless"||s==="jersey"&&(Math.hypot(o/.08,(l-1.615)/.115,(c-.02)/.094)<1.19||Math.hypot((Math.abs(o)-.245)/.088,(l-1.472)/.13,c/.2)<1.12)||l>1.6||l>1.5&&Math.hypot(o/.074,(l-1.605)/.06,(c-.012)/.077)<1.3:l<(o<0?r:a)&&l>n||s==="shirtless"&&l>.98})})}var Ep=()=>Rn("hands",()=>{let s=se([.55,.86,-.09],[.86,1.2,.12],.0042),t=(h,u,f)=>fe(an+h,u,f),e=(h,u)=>s.add(h,u);e(Mt(fe(an-.09),fe(an+.012),.0255,.0265,[1,1,1.12]),0),e(Or(t(.052,.002,0),[.049,.015,.0405],.0145,[0,0,-.692]),.022),e(ut(t(.045,.012,.026),[.034,.016,.022],[0,0,-.692]),.015);let n=[[.0325,.068,.01],[.011,.077,.0104],[-.011,.071,.01],[-.0315,.054,.0089]];for(let[h,u,f]of n)e(Mt(t(.088,0,h),t(.092+u*.5,.002,h*1.12),f*1.06,f),.01),e(Mt(t(.092+u*.5,.002,h*1.12),t(.094+u,.011,h*1.14),f,f*.84),.004);e(Mt(t(.02,.008,.03),t(.058,.014,.066),.0165,.0142),.018),e(Mt(t(.058,.014,.066),t(.097,.018,.078),.0138,.0112),.006);let i=s.mesh(.5),r=i.pos.length/3;for(let h=0;h<r*3;h++)i.pos[h]=vt.wr[h%3]+(i.pos[h]-vt.wr[h%3])*si;let a=new Float32Array(r*6),o=new Float32Array(r*6),l=new Float32Array(r*2),c=i.idx.slice();a.set(i.pos),o.set(i.nor),l.set(i.ao),l.set(i.ao,r);for(let h=0;h<r;h++)a[(r+h)*3]=-i.pos[h*3],a[(r+h)*3+1]=i.pos[h*3+1],a[(r+h)*3+2]=i.pos[h*3+2],o[(r+h)*3]=-i.nor[h*3],o[(r+h)*3+1]=i.nor[h*3+1],o[(r+h)*3+2]=i.nor[h*3+2];for(let h=0;h<i.idx.length;h+=3)c.push(i.idx[h]+r,i.idx[h+2]+r,i.idx[h+1]+r);return Sn({pos:a,nor:o,ao:l,idx:c},{hand:1})}),gc=[.0345,1.762,.0805];function Su(s){s.add(ut([0,1.806,-.012],[.094,.108,.113]),0).add(ut([0,1.735,.03],[.077,.09,.078]),.04),s.sym(Mt([.062,1.712,.002],[.024,1.664,.066],.03,.024),.035).add(ut([0,1.658,.078],[.027,.021,.022]),.025),s.sym(ut([.052,1.727,.064],[.028,.022,.026]),.025),s.add(Mt([-.04,1.789,.083],[.04,1.789,.083],.017),.02),s.subSym(ut([.036,1.764,.114],[.024,.0155,.022]),.016),s.add(Mt([0,1.782,.094],[0,1.735,.117],.0095,.0125),.018).add(ut([0,1.7285,.1195],[.0155,.0125,.013]),.01).sym(ut([.0145,1.7255,.108],[.0105,.0095,.0115]),.009),s.sub(ut([.0075,1.7175,.1125],[.005,.004,.005]),.003).sub(ut([-.0075,1.7175,.1125],[.005,.004,.005]),.003),s.add(ut([0,1.699,.097],[.028,.0095,.0135]),.01).add(ut([0,1.6845,.096],[.0235,.0098,.0135]),.009),s.sub(Mt([-.025,1.6925,.1125],[.025,1.6925,.1125],.0026),.004)}var ay=()=>Rn("headM",()=>{let s=se([-.13,1.535,-.15],[.13,1.94,.15],.003);s.add(Mt([0,1.5,-.014],[0,1.68,-.004],.052,.052),0).sym(Mt([.03,1.505,.03],[.058,1.7,-.03],.012,.014),.02).add(ut([0,1.598,.046],[.012,.016,.012]),.014),Su(s);for(let t of[1,-1]){let e=[gc[0]*t,gc[1],gc[2]],n=ut(e,[.0262,.0262,.0262]);s.add({bb:n.bb,f:(i,r,a)=>Math.max(n.f(i,r,a),Math.min(e[1]+.005-r-(i-e[0])**2*13,r-(e[1]-.0062)-(i-e[0])**2*11))},.003)}return s.sym(ut([.0955,1.752,-.008],[.011,.031,.02],[0,-.35,.12]),.008).subSym(ut([.105,1.755,0],[.007,.02,.012],[0,-.35,.12]),.006),s.mesh(.45)}),Tp=()=>Rn("head",()=>Sn(ay(),{head:1})),Ap=()=>Rn("eyes",()=>{let s=new jn(.0243,24,18),t=s.attributes.position.count,e=new Float32Array(t*6),n=new Float32Array(t*6),i=[];for(let r=0;r<2;r++){for(let a=0;a<t;a++){let o=(r*t+a)*3;for(let l=0;l<3;l++)e[o+l]=s.attributes.position.array[a*3+l]+gc[l]*(l===0&&r?-1:1),n[o+l]=s.attributes.normal.array[a*3+l]}for(let a of s.index.array)i.push(a+r*t)}return Sn({pos:e,nor:n,ao:new Float32Array(t*2).fill(1),idx:i},{head:1})}),pc=s=>()=>(s=s*16807%2147483647)/2147483647,mp=(s,t,e=0)=>{let n=[.094+e,.108+e,.113+e];return[n[0]*Math.sin(s)*Math.sin(t),1.806+n[1]*Math.cos(s),-.012+n[2]*Math.sin(s)*Math.cos(t)]},wu=(s,t,e)=>ke(.02,.22,Math.hypot(s,(t-1.8)*1.05,e+.012)-.11)+ke(1.72,1.55,t)*.8;function gp(s,t,e,n,i,r=4,a=1,o=.006,l=0,c=0){let h=t.slice(),u=e.slice(),f=n/r;for(let d=0;d<r;d++){u[1]-=.42*a,u[2]-=l;let m=Math.hypot(...u);u=u.map(w=>w/m);let y=h.map((w,b)=>w+u[b]*f),g=Math.hypot(y[0]/.108,(y[1]-1.79)/.128,(y[2]+.012)/.126);if(g<1&&y[1]>1.66&&(y[0]/=g,y[2]=(y[2]+.012)/g-.012),y[1]<1.66){let w=Math.hypot(y[0],y[2]);w<.085&&(y[0]*=.085/w,y[2]*=.085/w)}let x=c?1+(d%2?c:-c):1,S=c?1+(d%2?-c:c):1;s.add(Mt(h,y,i*(1-d/r*.15)*x,i*(1-(d+1)/r*.15)*S),o),h=y}}var vu={none:null,buzz:null,afro:()=>{let s=se([-.24,1.62,-.26],[.24,2.06,.2],.0065);return s.add(ut([0,1.862,-.03],[.166,.152,.165]),0).warp((t,e,n)=>ms(t*42,e*42,n*42)*.009+ms(t*90,e*90,n*90)*.004),s.clip((t,e,n)=>(n-.078+(e-1.83)*-.28)*.9,.02),s},curls:()=>{let s=se([-.17,1.7,-.18],[.17,2.04,.18],.0052),t=pc(77);for(let e=0;e<210;e++){let n=Math.acos(1-t()*1.02),i=t()*6.283,r=mp(n,i,.012+t()*.03);r[2]>.055&&r[1]<1.865||r[1]<1.8||s.add(ut(r,[.02+t()*.008,.02+t()*.008,.02+t()*.008]),.004)}return s},dreads:()=>{let s=se([-.22,1.5,-.24],[.22,2,.2],.0052),t=pc(31);s.add(ut([0,1.812,-.016],[.1,.11,.115]),0).clip((e,n,i)=>Math.max(1.8+i*.5-n,i-.075+(1.85-n)*.9),.01);for(let e=0;e<84;e++){let n=.22+Math.sqrt(t())*1.14,i=e*2.39996,r=mp(n,i,.004);if(r[2]>.06&&r[1]<1.86)continue;let a=r[2]>.02;gp(s,r,[r[0]*12,.4-n*.3,(r[2]+.012)*10.5],a?(Math.abs(r[0])<.062?.05:.095)+t()*.025:.15+t()*.06,.0122+t()*.0022,7,.8,.003,a?-.02:.02,.15)}return s},braids:()=>{let s=se([-.17,1.4,-.26],[.17,1.98,.16],.005);for(let t=-4;t<=4;t++){let e=t/4*1.2,n=null;for(let r=0;r<=26;r++){let a=r/26,o=-.86+a*2.65,l=Math.sin(o),c=Math.cos(o),h=[Math.sin(e)*.1*Math.cos((o-.3)*.55),1.806+c*.113*Math.cos(e*.62),-.012-l*-1*0+-Math.sin(o-0)*-0+-l*.117*Math.cos(e*.3)];h[2]=-.012-l*.118*Math.cos(e*.25),n&&s.add(Mt(n,h,.0105+r%2*.0025),.002),n=h}let i=pc(9+t);gp(s,n,[e*.18,-.8,-.45],.17+i()*.05,.0105,7,.7,.002)}return s},ponytail:()=>{let s=se([-.16,1.36,-.36],[.16,1.98,.16],.0052);s.add(ut([0,1.814,-.018],[.1015,.1105,.1175]),0).clip((n,i,r)=>Math.max(1.795+r*.62-i+Math.max(0,.02-r)*-.55,r-.07+(1.86-i)*.9),.008).warp((n,i,r)=>Math.sin(Math.atan2(n,i-1.75)*34)*.0011),s.add(ut([0,1.86,-.142],[.032,.032,.03]),.012);let t=[[0,1.862,-.155],[0,1.862,-.205],[0,1.8,-.235],[.004,1.7,-.232],[.008,1.6,-.21],[.004,1.5,-.185],[0,1.42,-.17]],e=[.022,.035,.041,.039,.033,.024,.008];for(let n=0;n<6;n++)s.add(Mt(t[n],t[n+1],e[n],e[n+1]),.015);return s.warp((n,i,r)=>r<-.17||i<1.7?Math.sin(Math.atan2(n,r+.2)*9+i*26)*.003:0),s},longbraid:()=>{let s=se([-.15,1.3,-.3],[.15,1.97,.15],.0052);s.add(ut([0,1.814,-.018],[.1015,.1105,.1175]),0).clip((n,i,r)=>Math.max(1.795+r*.62-i+Math.max(0,.02-r)*-.55,r-.07+(1.86-i)*.9),.008).warp((n,i,r)=>Math.sin(Math.atan2(n,i-1.75)*30)*.0014),s.add(ut([0,1.862,-.135],[.034,.03,.03]),.012);let t=n=>[Math.sin(n*5)*.006,1.862-.5*Math.pow(n,1.25),-.165-.055*Math.sin(Math.min(1,n*1.6)*1.57)+.045*n];for(let n=0;n<21;n++){let i=n/20,r=t(i),a=1-i*.45,o=n%2?1:-1,l=t(Math.min(1,i+.05));s.add(Mt(r,l,.017*a,.017*a),.004).add(ut([r[0]+o*.012*a,r[1],r[2]],[.029*a,.0205*a,.025*a],[0,0,o*-.62]),.004)}let e=t(1);return s.add(Mt(e,[e[0],e[1]-.045,e[2]+.004],.012,.004),.006),s},frohawk:()=>{let s=se([-.12,1.72,-.24],[.12,2.05,.16],.0055),t=pc(5);for(let e=0;e<95;e++){let n=t(),i=-.75+n*2.3,r=.02+.035*Math.sin(Math.min(1,n*1.25)*3.1),a=[(t()-.5)*.068,1.806+Math.cos(i)*(.108+r*t()),-.012-Math.sin(i)*(.113+r*t())];s.add(ut(a,[.021,.021,.021]),.004)}return s},hightop:()=>{let s=se([-.14,1.74,-.16],[.14,2.06,.14],.006);return s.add(Or([0,1.9,-.018],[.099,.108,.1],.036),0).warp((t,e,n)=>ms(t*60,e*60,n*60)*.005),s.clip((t,e,n)=>1.845-e-n*.15,.01),s}},Rp=(s,t,e)=>e<-.12?ke(1.86,1.36,t)*2.1:0,Cp=s=>vu[s]?Rn("hair"+s,()=>Sn(vu[s]().mesh(.7),{head:1},s==="longbraid"?Rp:wu)):null,Pp=s=>s==="dreads"||s==="braids"||s==="ponytail"||s==="longbraid"?Rn("hairU"+s,()=>{let t=vu[s]();return t.clip((e,n,i)=>n-1.79+Math.max(0,i)*.4-Math.max(0,-.15-i)*3,.01),Sn(t.mesh(.7),{head:1},s==="longbraid"?Rp:wu)}):null,Ip=()=>Rn("beard",()=>{let s=se([-.12,1.6,-.1],[.12,1.8,.15],.0042);return Su(s),s.warp((t,e,n)=>-.0055-Math.max(0,ms(t*130,e*130,n*130))*.003-ke(1.68,1.65,e)*.006),s.sub(ut([0,1.692,.115],[.031,.0125,.04]),.008),s.clip((t,e,n)=>Math.max(e-1.72-Math.max(0,Math.abs(t)-.062)*2.4*ke(.052,.03,n),.012-n-(1.72-e)*.5),.006),Sn(s.mesh(.4),{head:1})}),yu={beanie:()=>{let s=se([-.16,1.72,-.18],[.16,2.02,.16],.0055);s.add(ut([0,1.822,-.016],[.111,.134,.13]),0).clip((e,n,i)=>1.803+i*.32-n,.01),s.warp((e,n,i)=>ms(e*14,n*9,i*14)*.005*ke(1.86,1.92,n));let t=ut([0,1.822,-.016],[.1175,.138,.137]);return s.add({bb:t.bb,f:(e,n,i)=>Math.max(t.f(e,n,i),1.798+i*.32-n,n-1.846-i*.32)},.004),s},cap:()=>{let s=se([-.16,1.76,-.17],[.16,1.99,.27],.0052);s.add(ut([0,1.822,-.014],[.108,.125,.126]),0).clip((n,i,r)=>1.812+r*.16-i,.006);let t=ut([0,1.826,.1],[.098,.02,.148],[.14,0,0]),e=ut([0,1.822,-.014],[.1,.12,.118]);return s.add({bb:[-.12,1.76,.02,.12,1.88,.27],f:(n,i,r)=>Math.max(t.f(n,i+n*n*2.2,r),.004-r*.01-(i+n*n*2.2-1.8205+(r-.1)*.16),i+n*n*2.2-1.8275+(r-.1)*.16,-e.f(n,i,r))},.004),s.add(ut([0,1.947,-.014],[.009,.006,.009]),.002),s},snapback:()=>{let s=yu.cap(),t=s.nz,e=s.nx*s.ny,n=se([-.16,1.76,-.27],[.16,1.99,.17],.0052);for(let r=0;r<Math.min(t,n.nz);r++)for(let a=0;a<e;a++)n.g[(n.nz-1-r)*e+a]=s.g[r*e+a];let i=se([-.16,1.76,-.29],[.16,1.99,.15],.0052);return i.g.set(n.g),i},headband:()=>{let s=se([-.14,1.74,-.16],[.14,1.9,.14],.0042),t=ut([0,1.81,-.013],[.1035,.1175,.1215]);return s.add({bb:t.bb,f:(e,n,i)=>{let r=Math.abs(n-1.822-i*.1)-.0165;return Math.max(t.f(e,n,i),r)}},0).warp((e,n,i)=>(1-ke(0,.0165,Math.abs(n-1.822-i*.1)))*-.003),s},durag:()=>{let s=se([-.15,1.5,-.25],[.15,1.97,.15],.005);return s.add(ut([0,1.814,-.016],[.1035,.1125,.1195]),0).clip((t,e,n)=>1.79+n*.42-e-Math.max(0,-n)*.3,.006).warp((t,e,n)=>-Math.abs(Math.sin(n*60+Math.abs(t)*25))*.0014),s.add(ut([0,1.775,-.127],[.03,.02,.016]),.012),s.sym(Mt([.008,1.77,-.135],[.03,1.66,-.155],.013,.02,[1,1,.5]),.008).sym(Mt([.03,1.66,-.155],[.036,1.56,-.15],.02,.024,[1,1,.35]),.008),s},wrap:()=>{let s=se([-.17,1.5,-.27],[.17,1.97,.17],.005),t=ut([0,1.8,-.016],[.1215,.135,.1405]);return s.add(ut([0,1.82,-.016],[.1085,.1185,.1255]),0).clip((e,n,i)=>1.772+i*.36-n,.006),s.add({bb:t.bb,f:(e,n,i)=>Math.max(t.f(e,n,i),Math.abs(n-(1.774+i*.36))-.0125)},.01),s.add(ut([0,1.738,-.15],[.026,.018,.02]),.01).sym(Mt([.012,1.735,-.158],[.046,1.655,-.19],.012,.021,[1,1,.42]),.006).sym(Mt([.046,1.655,-.19],[.06,1.575,-.192],.021,.024,[1,1,.34]),.006),s},skimask:()=>{let s=se([-.13,1.5,-.15],[.13,1.94,.16],.0042);return s.add(Mt([0,1.5,-.014],[0,1.68,-.004],.0555,.0555),0),Su(s),s.warp(()=>-.0062),s.sub(ut([0,1.764,.12],[.066,.021,.06]),.01),s.sub(ut([0,1.692,.13],[.03,.011,.03]),.006),s.clip((t,e)=>1.545-e,.006),s}},Lp=s=>yu[s]?Rn("hat"+s,()=>Sn(yu[s]().mesh(.7),{head:1},s==="durag"||s==="wrap"?wu:null)):null,xp={shades:()=>{let s=se([-.12,1.72,-.03],[.12,1.81,.15],.0032),t=ut([0,1.762,.02],[.098,.055,.1]),e=ut([0,1.762,.02],[.0955,.053,.0965]);return s.add({bb:[-.1,1.73,-.02,.1,1.8,.13],f:(n,i,r)=>{let a=Math.abs(n),o=.0185-ke(0,.016,.016-a)*.012-ke(.05,.1,a)*.011;return Math.max(t.f(n,i,r),-e.f(n,i,r),Math.abs(i-1.7665+ke(0,.016,.016-a)*-.008)-o,0-r)}},0),s.sym(Mt([.0965,1.768,.03],[.101,1.77,-.02],.0035),.002),s},goggles:()=>{let s=se([-.125,1.7,-.17],[.125,1.84,.16],.0032),t=ut([0,1.762,.012],[.1055,.075,.1205]),e=ut([0,1.762,.012],[.097,.067,.1105]),n=ut([0,1.806,-.013],[.105,.1185,.123]);return s.add({bb:[-.12,1.715,-.01,.12,1.815,.14],f:(i,r,a)=>{let o=Math.abs(i),l=Math.abs(o-.043)-.0315,c=Math.abs(r-1.764)-.0195,h=Math.hypot(Math.max(l,0),Math.max(c,0))+Math.min(Math.max(l,c),0)-.0085,u=Math.max(o-.03,Math.abs(r-1.772)-.0085);return Math.max(t.f(i,r,a),-e.f(i,r,a),Math.min(h,u),.012-a)}},0),s.add({bb:n.bb,f:(i,r,a)=>Math.max(n.f(i,r,a),Math.abs(r-1.77-Math.max(0,-a)*.1)-.0095,a-.045)},.002),s},glasses:()=>{let s=se([-.12,1.72,-.03],[.12,1.81,.15],.003);for(let t of[1,-1]){let e=null;for(let n=0;n<=20;n++){let i=n/20*6.283,r=[t*.036+Math.sign(Math.cos(i))*Math.pow(Math.abs(Math.cos(i)),.7)*.0275,1.762+Math.sign(Math.sin(i))*Math.pow(Math.abs(Math.sin(i)),.7)*.0205,.118-Math.pow(Math.abs(t*.036+Math.cos(i)*.0275),2)*4];e&&s.add(Mt(e,r,.003),.001),e=r}s.add(Mt([t*.064,1.768,.1],[t*.099,1.77,-.015],.003),.001)}return s.add(Mt([-.0095,1.767,.1185],[.0095,1.767,.1185],.0028),.001),s}},Dp=s=>xp[s]?Rn("eyew"+s,()=>Sn(xp[s]().mesh(.3),{head:1})):null,xs=(s,t,e,n,i=0)=>(r,a,o)=>{if(i){let c=ke(i,i+.13,a);if(c<.02)return 0;if(c<1)return c*xs(s,t,e,n)(r,a,o)}let l=ms(r*5,a*4,o*5)*1.6;return-s*(1-Math.abs(ms(r*t+l,a*e+l*.7,o*n)))*.9+s*.45};function mc(s,t,e,n,i,r,a=.05){s.add(Mt([0,r-.03,.002],[0,1.15,0],t,e,[1,1,i]),0).add(Mt([0,1.15,0],[0,1.355,0],e,n,[1,1,i]),a),s.sym(Mt([.03,1.548,-.02],[.158,1.486,-.008],.05,.054),a)}var mu=(s,t,e,n,i=.07)=>s.sub(Mt([0,t-.06,.002],[0,t+i,0],e,e*.97,[1,1,n]),.004),gu=(s,t=1)=>s.sub(ut([0,1.605,.012],[.074*t,.06,.077*t]),.012),xu=(s,t)=>(e,n,i)=>{let r=gs(e,n);return r>-.02&&Mu(e,n)?r-s:-1},vp={tee:()=>{let s=se([-.5,.86,-.23],[.5,1.6,.23],.0066);return mc(s,.181,.163,.162,.76,.965),s.sym(Mt(fe(-.02),fe(.23,.01),.058,.084),.04),s.warp(xs(.012,5,6.5,5,.97)),s.clip(xu(.215),.004),s.clip((t,e)=>.955-e,.004),mu(s,.955,.16,.74),s.subSym(Mt(fe(.15,.008),fe(.28,.013),.055,.07),.004),gu(s),s},longsleeve:()=>{let s=se([-.72,.86,-.22],[.72,1.6,.22],.007);return mc(s,.158,.137,.153,.77,1),s.sym(Mt(fe(-.02),fe(oe),.053,.0425),.04).sym(Mt(fe(oe),fe(an+.005),.0445,.031),.025),s.warp(xs(.006,6,9,6,1)),s.clip(xu(an-.002),.005),s.clip((t,e)=>.982-e,.004),mu(s,.982,.139,.75,.03),gu(s),s},hoodie:()=>{let s=se([-.74,.86,-.27],[.74,1.7,.26],.0082);return mc(s,.192,.182,.18,.8,.93,.07),s.sym(Mt(fe(-.02),fe(oe),.076,.064),.055).sym(Mt(fe(oe),fe(an-.05),.066,.056),.04).sym(Mt(fe(an-.05),fe(an+.008),.038,.036),.012),s.warp(xs(.012,5.5,9,5.5)),s.clip(xu(an+.006),.008),s.clip((t,e)=>.91-e,.012),s.add(Mt([0,.925,0],[0,.955,0],.176,.176,[1,1,.77]),.012),gu(s,1.12),s.add(ut([0,1.525,-.115],[.12,.085,.066],[.35,0,0]),.03).sym(Mt([.07,1.565,-.075],[.075,1.545,.045],.035,.024),.02).sym(Mt([.075,1.545,.045],[.022,1.49,.118],.024,.02),.018),s.add(Or([0,1.055,.158],[.115,.062,.014],.012),.01),s.sym(Mt([.038,1.49,.128],[.041,1.35,.165],.0052),.002),s},jersey:()=>{let s=se([-.28,.86,-.22],[.28,1.6,.22],.007);return mc(s,.18,.167,.168,.78,.965),s.warp(xs(.008,5,6.5,5,.97)),s.clip((t,e)=>.955-e,.004),mu(s,.955,.159,.74),s.sub(ut([0,1.615,.02],[.08,.115,.094]),.01),s.subSym(ut([.245,1.472,0],[.088,.13,.2]),.01),s}},oy=(s,t)=>ke(1.12,.92,t)*.55+(gs(s,t)>.1&&Mu(s,t)?.25:0),Np=s=>vp[s]?Rn("top"+s,()=>Sn(vp[s]().mesh(),{loose:.03,noLeg:1},oy)):null,_u=(s,t)=>ke(.87,.97,t)*.02,yp=s=>{let t=se([-.3,.06,-.22],[.3,1.1,.22],.0078),e=n=>s[n>0?0:1];t.add(Mt([0,.97,0],[0,1.05,0],.146,.136,[1,1,.76]),0);for(let[n,i]of[[0,1],[1,-1]])s[n]?t.add(Mt([.082*i,.93,0],[.121*i,.58,.01],.089,.084,[1,1,1.06]),.03).add(ut([.122*i,.55,.01],[.09,.062,.092]),.03):t.add(Mt([.082*i,.93,0],[.116*i,.55,.012],.088,.074,[1,1,1.05]),.03).add(Mt([.116*i,.55,.012],[.125*i,.22,-.01],.074,.066),.05),t.add(ut([.068*i,.95,-.045],[.084,.1,.076]),.04);t.warp(xs(.01,5,4,5)),t.warp(_u),t.warp((n,i,r)=>{let a=Math.abs(n);return e(n)?-ke(.62,.5,i)*.0075*Math.sin(Math.atan2(r-.008,a-.121)*9+i*12):-ke(.4,.2,i)*.008*Math.sin(i*105+Math.sin(Math.atan2(r,a-.125)*2)*1.6+a*20)}),t.clip((n,i)=>(e(n)?.488:.175)-i,.012);for(let[n,i]of[[0,1],[1,-1]])t.add(s[n]?Mt([.1205*i,.47,0],[.1205*i,.5,.002],.06,.0615):Mt([.125*i,.135,-.012],[.125*i,.175,-.012],.052,.052),.012);return t.clip((n,i)=>(e(n)?.455:.12)-i,.006),t.clip((n,i)=>i-1.055,.008),t},ly={shorts:()=>{let s=se([-.33,.46,-.24],[.33,1.1,.24],.007);return s.add(Mt([0,.97,0],[0,1.05,0],.146,.136,[1,1,.76]),0),s.sym(Mt([.08,.93,0],[.133,.53,.012],.084,.116,[1,1,1.1]),.02).sym(ut([.068,.95,-.045],[.084,.1,.076]),.04),s.warp(xs(.013,9,3.2,9)),s.warp(_u),s.clip((t,e)=>.508-e,.004),s.subSym(Mt([.128,.64,.012],[.136,.44,.012],.084,.103,[1,1,1.1]),.004),s.clip((t,e)=>e-1.055,.008),s},cinched:()=>yp([1,1]),oneup:()=>yp([0,1]),joggers:()=>{let s=se([-.3,.06,-.22],[.3,1.1,.22],.0082);return s.add(Mt([0,.97,0],[0,1.05,0],.146,.136,[1,1,.76]),0),s.sym(Mt([.082,.93,0],[.116,.55,.012],.088,.074,[1,1,1.05]),.03).sym(Mt([.116,.55,.012],[.125,.22,-.01],.074,.066),.05).sym(ut([.068,.95,-.045],[.084,.1,.076]),.04),s.warp(xs(.013,7,5,7)),s.warp(_u),s.warp((t,e,n)=>-ke(.4,.2,e)*.008*Math.sin(e*105+Math.sin(Math.atan2(n,Math.abs(t)-.125)*2)*1.6+Math.abs(t)*20)),s.clip((t,e)=>.175-e,.01),s.sym(Mt([.125,.135,-.012],[.125,.175,-.012],.052,.052),.012),s.clip((t,e)=>.12-e,.006),s.clip((t,e)=>e-1.055,.008),s}},Up=s=>Rn("bot"+s,()=>Sn(ly[s]().mesh(),s==="shorts"?{noArm:1,noShin:1}:{noArm:1,noFoot:1},(t,e)=>s==="shorts"?ke(.85,.56,e)*.8:ke(.9,.7,e)*.25));function cy(s){let t=s==="highs",e=se([.04,-.005,-.13],[.215,.24,.24],.0046),n=.128;e.add(Or([n,.02,.045],[.046,.021,.135],.02),0).add(ut([n+.001,.02,.15],[.05,.021,.062]),.02).add(ut([n,.021,-.062],[.045,.022,.045]),.01),s==="runner"&&e.add(ut([n,.034,-.06],[.052,.03,.055]),.012),e.warp((r,a,o)=>-ke(.13,.215,o)*.009,.05),e.add(ut([n-.002,.062,-.045],[.041,.062,.05]),.012).add(Mt([n-.002,.062,-.02],[n+.001,.042,.11],.045,.032,[.94,1,1]),.02).add(ut([n+.001,.036,.142],[.043,.028,.052]),.014),e.add(ut([n-.003,.098,-.082],[.02,.03,.012]),.008);let i=t?.172:.118;e.add(Mt([n-.005,.06,-.022],[n-.006,i,-.03],.046,t?.049:.044,[.92,1,1.02]),.016),e.add(ut([n-.004,i-.012,.026],[.028,t?.058:.04,.014],[-.42,0,0]),.012),e.sub(ut([n-.006,i+.035,-.022],[.038,.05,.042]),.008),e.clip((r,a,o)=>a-i-.012-ke(-.02,.035,o)*.035-ke(-.05,-.09,o)*.012,.008);for(let r=0;r<5;r++){let a=.028+r*.021,o=.118-r*.0125+(t?.004:0);e.add(Mt([n-.021,o-.006,a],[n+.02,o-.006,a+.003],.0042),.002)}return e.clip((r,a)=>-a,.003),e.mesh(.7)}var Fp=s=>Rn("shoes"+s,()=>{let t=cy(s),e=t.pos.length/3,n=new Float32Array(e*6),i=new Float32Array(e*6),r=new Float32Array(e*2),a=t.idx.slice();n.set(t.pos),i.set(t.nor),r.set(t.ao),r.set(t.ao,e);for(let o=0;o<e*3;o++){let l=o%3?1:-1;n[e*3+o]=t.pos[o]*l,i[e*3+o]=t.nor[o]*l}for(let o=0;o<t.idx.length;o+=3)a.push(t.idx[o]+e,t.idx[o+2]+e,t.idx[o+1]+e);return Sn({pos:n,nor:i,ao:r,idx:a},{noArm:1,shoe:1})}),_p={sleeve:()=>{let s=se([.2,1.05,-.1],[.68,1.45,.1],.0062);for(let t of Mp())s.add(...t);return s.warp(()=>-.004),s.clip((t,e)=>Math.max(.155-gs(t,e),gs(t,e)-an+.012),.003),Sn(s.mesh(),{})},wristbands:()=>{let s=se([.55,1.06,-.08],[.68,1.22,.08],.0045);s.add(Mt(fe(an-.058),fe(an-.02),.0315,.0305),0),s.clip((e,n)=>Math.max(an-.062-gs(e,n),gs(e,n)-an+.014),.006),s.warp((e,n,i)=>0);let t=s.mesh(.5);return Sn(hy(t),{})},chain:()=>{let s=se([-.14,1.28,-.11],[.14,1.6,.22],.0042),t=null;for(let e=0;e<=56;e++){let n=e/56*6.283,i=Math.cos(n),r=(i+1)/2,a=[Math.sin(n)*(.082-r*r*.03),1.572-r*r*.15,-.082+r*.226+r*r*.026];t&&s.add(Mt(t,a,.0048+e%2*.0016),0),t=a}return s.add(Or([0,1.4,.176],[.0165,.0205,.0055],.004),.002),Sn(s.mesh(.4),{noArm:1})},legsleeve:()=>{let s=se([.02,.14,-.12],[.22,.72,.12],.0062);for(let t of Sp())s.add(...t);return s.warp(()=>-.004),s.clip((t,e)=>Math.max(.2-e,e-.7),.003),Sn(s.mesh(),{noArm:1})}};function hy(s){let t=s.pos.length/3,e=new Float32Array(t*6),n=new Float32Array(t*6),i=new Float32Array(t*2),r=Array.from(s.idx);e.set(s.pos),n.set(s.nor),i.set(s.ao),i.set(s.ao,t);for(let a=0;a<t*3;a++){let o=a%3?1:-1;e[t*3+a]=s.pos[a]*o,n[t*3+a]=s.nor[a]*o}for(let a=0;a<s.idx.length;a+=3)r.push(s.idx[a]+t,s.idx[a+2]+t,s.idx[a+1]+t);return{pos:e,nor:n,ao:i,idx:r}}var Fa=s=>_p[s]?Rn("acc"+s,_p[s]):null;var ri=["#f1c9a5","#dba77c","#c08457","#9c6238","#74452a","#523020","#38211a"],Oa=["#15100d","#3a2114","#6b3d1d","#b98a48","#e6d5a8","#9a1c1c","#1f4fb8","#3f8f3f","#8e44c9","#e9e9ee"],wn={hair:["none","buzz","afro","curls","dreads","braids","longbraid","ponytail","frohawk","hightop"],hat:["none","beanie","cap","snapback","headband","durag","wrap","skimask"],eyew:["none","goggles","shades","glasses"],top:["tee","jersey","longsleeve","hoodie","shirtless"],pat:["solid","split","stripes","camo","fade","splatter"],print:["none","stack","bones","iso","number","block","bolt","crown"],bottom:["shorts","cinched","oneup","joggers"],shoes:["highs","lows","runner"],ball:["ember","leather","ice","toxic","gold","void","street"]},Fe={me:{name:"PLAYER 1",skin:"#b9763f",hair:"none",hairC:"#15100d",hairC2:"#d7a45a",streak:0,beard:0,hat:"wrap",hatC:"#b00a14",hatC2:"#b00a14",eyew:"none",eyewC:"#0a0a0c",eyeC:"#5a3416",top:"longsleeve",topC:"#1b1c20",topC2:"#1b1c20",topPat:0,print:"stack",printC:"#f4f4f4",num:7,bottom:"cinched",botC:"#222327",botC2:"#d5d6da",botPat:0,shoes:"runner",shoeC:"#141518",shoeC2:"#3d4047",soleC:"#4b4e56",sockC:"#17181b",sleeve:0,bands:0,chain:0,legsleeve:0,accC:"#101114",accC2:"#ffffff",bulk:0,ball:"ember"},easy:{name:"ROOK",skin:"#e3bd98",hair:"none",hairC:"#15100d",hairC2:"#d7a45a",streak:0,beard:0,hat:"durag",hatC:"#131418",hatC2:"#fff",eyew:"goggles",eyewC:"#26282e",eyeC:"#5a3416",top:"jersey",topC:"#1d1e22",topC2:"#34363c",topPat:0,print:"none",printC:"#ffffff",num:3,bottom:"shorts",botC:"#1d1e22",botC2:"#34363c",botPat:0,shoes:"runner",shoeC:"#e9eaec",shoeC2:"#b9bcc2",soleC:"#ffffff",sockC:"#f2f2f2",sleeve:0,bands:1,chain:0,legsleeve:0,accC:"#f2f2f2",accC2:"#f2f2f2",bulk:-.003,ball:"ember"},medium:{name:"D-LOC",skin:"#8a5736",hair:"dreads",hairC:"#1a1a1d",hairC2:"#d7a45a",streak:0,beard:0,hat:"none",hatC:"#16181d",hatC2:"#fff",eyew:"goggles",eyewC:"#f4f4f4",eyeC:"#4a2a12",top:"tee",topC:"#26272b",topC2:"#26272b",topPat:0,print:"bones",printC:"#ffffff",num:24,bottom:"shorts",botC:"#44464b",botC2:"#44464b",botPat:0,shoes:"runner",shoeC:"#17181b",shoeC2:"#3d4047",soleC:"#4b4e56",sockC:"#17181b",sleeve:0,bands:0,chain:0,legsleeve:0,accC:"#111",accC2:"#fff",bulk:0,ball:"ember"},hard:{name:"KING CERO",skin:"#b87a4a",hair:"longbraid",hairC:"#121113",hairC2:"#d7a45a",streak:1,beard:0,hat:"none",hatC:"#0c0c0f",hatC2:"#e9b425",eyew:"none",eyewC:"#111",eyeC:"#5a3416",top:"longsleeve",topC:"#202126",topC2:"#202126",topPat:0,print:"none",printC:"#ffffff",num:0,bottom:"oneup",botC:"#35b52c",botC2:"#f2f4f2",botPat:0,shoes:"runner",shoeC:"#141518",shoeC2:"#3d4047",soleC:"#4b4e56",sockC:"#17181b",sleeve:0,bands:0,chain:0,legsleeve:0,accC:"#0e0e12",accC2:"#e9b425",bulk:-.001,ball:"ember"}},vs={me:{name:"PLAYER 1",skin:ri[3],hair:"dreads",hairC:"#15100d",beard:0,hat:"headband",hatC:"#c8161d",hatC2:"#ffffff",eyew:"none",eyewC:"#0a0a0c",eyeC:"#5a3416",top:"tee",topC:"#1a1b1f",topC2:"#1a1b1f",topPat:0,print:"iso",printC:"#ffffff",num:7,bottom:"shorts",botC:"#2a2c31",botC2:"#d9dade",botPat:0,shoes:"highs",shoeC:"#1b1c20",shoeC2:"#3b3d44",soleC:"#26272b",sockC:"#f4f4f4",sleeve:1,bands:0,chain:0,legsleeve:0,accC:"#101114",accC2:"#ffffff",bulk:0,ball:"ember",hairC2:"#d7a45a",streak:0},easy:{name:"ROOK",skin:ri[1],hair:"curls",hairC:"#3a2114",beard:0,hat:"none",hatC:"#444",hatC2:"#fff",eyew:"glasses",eyewC:"#111114",eyeC:"#3d6a3a",top:"tee",topC:"#e9e6dc",topC2:"#2a7f56",topPat:0,print:"number",printC:"#2a7f56",num:3,bottom:"shorts",botC:"#2a7f56",botC2:"#e9e6dc",botPat:0,shoes:"lows",shoeC:"#e9e6dc",shoeC2:"#2a7f56",soleC:"#ffffff",sockC:"#ffffff",sleeve:0,bands:1,chain:0,legsleeve:0,accC:"#ffffff",accC2:"#2a7f56",bulk:-.002,ball:"ember",hairC2:"#d7a45a",streak:0},medium:{name:"D-LOC",skin:ri[5],hair:"ponytail",hairC:"#15100d",beard:1,hat:"none",hatC:"#16181d",hatC2:"#fff",eyew:"none",eyewC:"#111",eyeC:"#4a2a12",top:"longsleeve",topC:"#191b20",topC2:"#2b2e36",topPat:0,print:"none",printC:"#59e03a",num:24,bottom:"joggers",botC:"#4fd43a",botC2:"#ffffff",botPat:0,shoes:"runner",shoeC:"#15161a",shoeC2:"#4fd43a",soleC:"#e8e8e8",sockC:"#111111",sleeve:0,bands:0,chain:0,legsleeve:0,accC:"#111",accC2:"#fff",bulk:.001,ball:"ember",hairC2:"#d7a45a",streak:0},hard:{name:"KING CERO",skin:ri[4],hair:"none",hairC:"#15100d",beard:0,hat:"skimask",hatC:"#0c0c0f",hatC2:"#e9b425",eyew:"none",eyewC:"#111",eyeC:"#c9971c",top:"jersey",topC:"#0e0e12",topC2:"#e9b425",topPat:0,print:"number",printC:"#e9b425",num:0,bottom:"shorts",botC:"#0e0e12",botC2:"#e9b425",botPat:0,shoes:"highs",shoeC:"#0e0e12",shoeC2:"#e9b425",soleC:"#e9b425",sockC:"#0e0e12",sleeve:1,bands:0,chain:1,legsleeve:1,accC:"#0e0e12",accC2:"#e9b425",bulk:.005,ball:"ember",hairC2:"#d7a45a",streak:0}};function fy(s){let t=document.createElement("canvas");t.width=1024,t.height=640;let e=t.getContext("2d");e.textAlign="center",e.textBaseline="middle",e.fillStyle=s.printC;let n='"Barlow Condensed", Bahnschrift, Impact, sans-serif',i=(l,c,h,u,f=0,d=440)=>{e.save(),e.translate(h,u),e.transform(1,0,f,1,0,0),e.font=`italic 900 ${c}px ${n}`,e.fillText(l,0,0,d),e.restore()},r=(s.name||"").toUpperCase().slice(0,12),a=String(s.num??0);if(s.print==="iso"){i("ISO",210,250,200),e.fillRect(120,300,250,12),i("ONE ON ONE",60,246,346);for(let l=0;l<4;l++)i(["ONE","ON","ONE",r][l],l===3?74:118,768,96+l*100)}if(s.print==="stack"){let l=(c,h,u,f,d)=>{e.save(),e.translate(u,f),e.transform(d,0,-.22*d,1,0,0),e.font=`italic 900 ${h}px ${n}`,e.fillText(c,0,0),e.restore()};l("ISO",118,256,150,1.5);for(let c=0;c<4;c++)l("ISO",136,768,76+c*112,2);e.globalCompositeOperation="destination-out";for(let c=0;c<4;c++)for(let h of[-14,20])e.fillRect(560,76+c*112+h,420,3);e.globalCompositeOperation="source-over",e.save(),e.beginPath(),e.rect(0,520,1024,120),e.clip();for(let c=0;c<4;c++)l("ISO",122,130+c*254,584,1.35);e.restore()}if(s.print==="bones")for(let l of[256,768]){e.save(),e.translate(l,0),e.strokeStyle=s.printC,e.lineCap="round";let c=(h,...u)=>{e.lineWidth=h,e.beginPath(),e.moveTo(u[0],u[1]),e.bezierCurveTo(...u.slice(2)),e.stroke()};for(let h of[1,-1]){c(27,h*14,58,h*60,30,h*120,34,h*176,62);for(let u=0;u<6;u++){let f=150-Math.abs(u-2)*9-(u>3?(u-3)*16:0),d=96+u*46;c(26-u*1.5,h*16,d+8,h*f*.5,d-34,h*f*1.08,d-8,h*f,d+44-u*3)}c(20,h*14,398,h*60,420,h*104,410,h*118,456)}for(let h=0;h<9;h++)e.fillRect(-16,66+h*45,32,35);e.restore()}if(s.print==="number"&&(i(a,300,256,230),i(r,92,768,80),i(a,350,768,300)),s.print==="block"&&(e.fillRect(70,130,370,150),e.globalCompositeOperation="destination-out",i(r,130,256,212,0,330),e.globalCompositeOperation="source-over",e.fillRect(590,90,356,330),e.globalCompositeOperation="destination-out",i(a,330,768,265),e.globalCompositeOperation="source-over"),s.print==="bolt")for(let[l,c]of[[256,1],[768,1.5]]){e.save(),e.translate(l,230),e.scale(c,c),e.beginPath();for(let[h,u]of[[30,-140],[-70,20],[-10,20],[-40,140],[70,-30],[8,-30]])e.lineTo(h,u);e.fill(),e.restore()}if(s.print==="crown")for(let[l,c]of[[256,1],[768,1.45]]){e.save(),e.translate(l,230),e.scale(c,c),e.beginPath();for(let[h,u]of[[-110,70],[-125,-60],[-60,0],[0,-95],[60,0],[125,-60],[110,70]])e.lineTo(h,u);e.fill(),e.fillRect(-110,84,220,22),e.restore()}let o=new gn(t);return o.colorSpace=Ee,o.anisotropy=8,o}var Xi=class{constructor(t,e=1){this.lod=e,this.rig=new ac,this.group=new pn,this.meshes={},this.lag=new D,this.rim=new bt("#fff"),this.rimAmt=1,t&&this.setLook(t)}_put(t,e,n,i){let r=this.meshes[t];if(!e){r&&(r.visible=!1);return}(!r||r.userData.kind!==n)&&(r&&(this.group.remove(r),r.material.dispose()),r=new Is(e,lc(n,i)),r.bind(this.rig.skeleton,new Ut),r.frustumCulled=!1,r.castShadow=n!=="eye",r.receiveShadow=!0,r.userData.kind=n,r.material.userData.u.uLag.value=this.lag,r.material.userData.u.uRim.value=this.rim,this.meshes[t]=r,this.group.add(r)),r.visible=!0,r.geometry=e;let a=r.material.userData.u;for(let[o,l]of[["uC1",i.c1],["uC2",i.c2],["uC3",i.c3],["uHair",i.hair]])l&&a[o].value.set(l);a.uPat.value=i.pat||0,a.uBuzz.value=i.buzz||0,a.uSock.value=i.sock||0,a.uStyle.value=i.style||0,a.uBulk.value=i.bulk||0,a.uHasDecal.value=i.decal?1:0,a.uDecal.value=i.decal||null,a.uRimAmt.value=this.rimAmt}setLook(t){bp(this.lod),this.look={...Fe.me,...t},t=this.look;let e=t.bulk||0,n={none:0,buzz:1,frohawk:.85,hightop:.9,afro:.8,curls:.9,dreads:.9,braids:.75,ponytail:.9,longbraid:.9}[t.hair]??0,i={c1:t.skin,c2:t.sockC,c3:t.shoeC2,hair:t.hairC,sock:t.shoes==="highs"?.31:.2,buzz:n,bulk:e};this._put("body",wp(t.top,t.bottom,t.shoes),"skin",i),this._put("hands",Ep(),"skin",{...i,sock:0,bulk:0}),this._put("head",Tp(),"skin",{...i,sock:0,bulk:0}),this._put("eyes",Ap(),"eye",{c1:"#fff",c2:t.eyeC});let r=["beanie","cap","snapback","durag","wrap","skimask"].includes(t.hat);this._put("hair",r?Pp(t.hair):Cp(t.hair),"hair",{c1:t.hairC,c2:t.hairC2,style:t.streak?2:0}),this._put("beard",t.beard&&t.hat!=="skimask"?Ip():null,"hair",{c1:t.hairC,c2:t.hairC}),this._put("hat",Lp(t.hat),"hat",{c1:t.hatC,c2:t.hatC2,style:{beanie:0,cap:1,snapback:1,headband:2,durag:3,skimask:4,wrap:5}[t.hat]}),this._put("eyew",Dp(t.eyew),"gloss",{c1:t.eyewC,style:{shades:.6,goggles:2}[t.eyew]||0}),this.decal&&this.decal.dispose(),this.decal=t.print==="none"?null:fy(t),this._put("top",Np(t.top),"top",{c1:t.topC,c2:t.topC2,pat:t.topPat,style:{tee:0,longsleeve:1,hoodie:2,jersey:3}[t.top],decal:this.decal,bulk:e}),this._put("bottom",Up(t.bottom),"bottom",{c1:t.botC,c2:t.botC2,pat:t.botPat,style:{joggers:1,cinched:2,oneup:3}[t.bottom]||0,bulk:e}),this.cycle=t.print==="bones",this.meshes.top&&this.meshes.top.material.userData.u.uTint.value.set("#fff"),this.cycle&&this.tick(0),this._put("shoes",Fp(t.shoes),"shoe",{c1:t.shoeC,c2:t.shoeC2,c3:t.soleC}),this._put("sleeve",t.sleeve&&t.top!=="hoodie"&&t.top!=="longsleeve"?Fa("sleeve"):null,"plain",{c1:t.accC,c2:t.accC2,style:1,bulk:e}),this._put("bands",t.bands?Fa("wristbands"):null,"plain",{c1:t.accC,c2:t.accC2}),this._put("chain",t.chain?Fa("chain"):null,"metal",{c1:"#e8b64a"}),this._put("legsleeve",t.legsleeve&&t.bottom==="shorts"?Fa("legsleeve"):null,"plain",{c1:t.accC,c2:t.accC2,bulk:e})}tick(t){if(!this.cycle||!this.meshes.top)return;this.meshes.top.material.userData.u.uTint.value.setHSL((.22+t*.055)%1,1,.54).multiplyScalar(1.45)}setRim(t,e){this.rim.set(t),this.rimAmt=e;for(let n of Object.values(this.meshes))n.material.userData.u.uRimAmt.value=e}dispose(){for(let t of Object.values(this.meshes))t.material.dispose();this.decal&&this.decal.dispose(),this.rig.skeleton.dispose(),this.group.removeFromParent()}};var Op="iso1v1",Ba={look:{...Fe.me},xp:0,court:"lab",floor:"blackout",diff:"medium",set:{quality:"high",dyn:!0,fps:!1,shake:!0,fov:52,camDist:1,hints:!0,master:.8,sfx:.9,music:.35,target:11,clock:14,makeIt:!1,clear:!0,two:!0},bg:{style:"burst",a:"#1d7bff",b:"#071a66"},binds:{},stats:{games:0,wins:0,streak:0,best:0,pts:0,fgm:0,fga:0,tpm:0,tpa:0,perfect:0,ankles:0,blk:0,stl:0,dunk:0,w:{easy:0,medium:0,hard:0},l:{easy:0,medium:0,hard:0}},ch:null},$i;try{$i=JSON.parse(localStorage.getItem(Op))||{}}catch{$i={}}var X={...Ba,...$i,look:{...Ba.look,...$i.look},set:{...Ba.set,...$i.set},bg:{...Ba.bg,...$i.bg},stats:{...Ba.stats,...$i.stats}},Eu={topC:"#101114",topC2:"#c8161d",botC:"#131418",botC2:"#c8161d",shoeC:"#f2f2f2",shoeC2:"#c8161d",soleC:"#ffffff"};if($i.look&&Object.keys(Eu).every(s=>X.look[s]===Eu[s]))for(let s in Eu)X.look[s]=vs.me[s];$i.look&&Object.keys(vs.me).every(s=>["name","num","ball","hairC2","streak"].includes(s)||X.look[s]===vs.me[s])&&(X.look={...Fe.me,name:X.look.name,num:X.look.num,ball:X.look.ball});var on=()=>{try{localStorage.setItem(Op,JSON.stringify(X))}catch(s){return console.warn("save failed",s.name),!1}return!0},ka=()=>{let s=1,t=X.xp,e=200;for(;t>=e;)t-=e,s++,e=200+(s-1)*60;return{l:s,x:t,n:e}},dy=[["perfect",5,"Release 5 perfect shots",120],["perfect",12,"Release 12 perfect shots",220],["ankles",3,"Break 3 ankles",160],["blk",3,"Block 3 shots",160],["stl",4,"Get 4 steals",150],["dunk",4,"Throw down 4 dunks",160],["tpm",6,"Hit 6 shots from deep",170],["pts",30,"Score 30 points",140],["games",3,"Finish 3 games",120],["wins",2,"Win 2 games",180],["wHard",1,"Beat the Hard bot",300],["wMed",1,"Beat the Medium bot",180]],Bp=s=>{let t=dy.filter(n=>!s.some(i=>i[0]===n[0])),e=t[Math.floor(Math.random()*t.length)];return[e[0],e[1],e[2],e[3],0]};if(!Array.isArray(X.ch)||X.ch.length!==3)for(X.ch=[];X.ch.length<3;)X.ch.push(Bp(X.ch));function kp(s,t){let e=X.stats,n=s.me;e.games++;for(let l of["pts","fgm","fga","tpm","tpa","perfect","ankles","blk","stl","dunk"])e[l]+=n[l];s.win?(e.wins++,e.streak++,e.best=Math.max(e.best,e.streak),e.w[t]++):(e.streak=0,e.l[t]++);let i=40+n.pts*4+n.perfect*3+n.ankles*10+(s.win?{easy:60,medium:110,hard:200}[t]:0),r=[],a={...n,games:1,wins:s.win?1:0,wHard:s.win&&t==="hard"?1:0,wMed:s.win&&t==="medium"?1:0};for(X.ch.forEach((l,c)=>{l[4]=Math.min(l[1],l[4]+(a[l[0]]||0)),l[4]>=l[1]&&(i+=l[3],r.push(l[2]),X.ch[c]=null)}),X.ch=X.ch.filter(Boolean);X.ch.length<3;)X.ch.push(Bp(X.ch));let o=ka().l;return X.xp+=i,on(),{xp:i,done:r,up:ka().l>o}}var en=D,ln=(s,t,e)=>s<t?t:s>e?e:s,ae=(s,t,e)=>s+(t-s)*e,xi=(s,t,e)=>(e=ln((e-s)/(t-s),0,1),e*e*(3-2*e)),xc=s=>(s=(s+Math.PI)%(Math.PI*2),s<0?s+Math.PI:s-Math.PI),Br=9.81,je=.121,vi=3.05,kr=.585,qs=.8;var py={cross:{D:.44,cost:.05},between:{D:.5,cost:.055},behind:{D:.54,cost:.06},hesi:{D:.42,cost:.03},spin:{D:.6,cost:.1},stepback:{D:.5,cost:.1}},Oe=new en,Tu=new en,my=()=>({x:0,z:0,sprint:!1,shoot:!1,move:null,act:null}),za=class{constructor(t,e={}){this.i=t,this.pos=new en,this.vel=new en,this.yaw=Math.PI,this.state="free",this.t=0,this.hand=-1,this.role="free",this.hasBall=!1,this.stamina=1,this.ctl=my(),this.vy=0,this.airborne=!1,this.look=new en(0,1.6,0),this.ballPos=new en,this.reachPos=new en,this.rim=new en(0,vi,hs),this.dribH=.8,this.dph=0,this.bp=new en,this.blend=1,this.bf=new en,this.move=null,this.queue=null,this.combo=0,this.boost=0,this.slow=0,this.cool=0,this.oppDist=3,this.contest=0,this.released=!1,this.relT=0,this.jumpT=.26,this.hang=!1,this.speedK=e.speedK||1,this.ankleK=e.ankleK||1,this.stealK=e.stealK||1,this.name=e.name||"",this.bot=e.bot||null,this.stats={pts:0,fgm:0,fga:0,tpm:0,tpa:0,perfect:0,ankles:0,blk:0,stl:0,reb:0,dunk:0},this.shootHeld=!1}set(t){this.state=t,this.t=0}toWorld(t,e,n,i){let r=Math.sin(this.yaw),a=Math.cos(this.yaw);return i.set(this.pos.x+t*a+n*r,this.pos.y+e,this.pos.z-t*r+n*a)}toLocal(t,e){let n=Math.sin(this.yaw),i=Math.cos(this.yaw),r=t.x-this.pos.x,a=t.z-this.pos.z;return e.set(r*i-a*n,t.y-this.pos.y,r*n+a*i)}get rimDist(){return Math.hypot(this.pos.x,this.pos.z)}},vc=class{constructor(t){this.o={target:11,clock:14,makeIt:!1,clear:!0,practice:!1,two:!0,...t},this.on=t.on||(()=>{}),this.ball={pos:new en(0,1,8),vel:new en,spin:new en,mode:"dead",holder:null,shot:null,last:0,age:0,scored:!1,prevY:0,rimHit:!1,lastBounce:0},this.p=[new za(0,t.a),new za(1,t.b)],this.score=[0,0],this.phase="intro",this.pt=0,this.clock=this.o.clock,this.off=0,this.needClear=!1,this.time=0,this.acc=0,this.winner=-1,this.hype=0,this.o.practice&&(this.p[1].ghost=!0)}other(t){return this.p[1-t.i]}setup(t){this.off=t;let e=this.p[t],n=this.p[1-t];for(let i of this.p)i.vel.set(0,0,0),i.pos.y=0,i.vy=0,i.airborne=!1,i.set("free"),i.move=i.queue=null,i.combo=0,i.boost=i.slow=i.cool=0,i.hasBall=!1,i.released=!1,i.hang=!1,i.contest=0,i.stamina=Math.min(1,i.stamina+.4);e.pos.set(0,0,8.7),e.yaw=Math.PI,e.hand=-1,n.pos.set(0,0,7),n.yaw=0,this.o.practice&&n.pos.set(0,0,-40),this.give(e,!0),e.set("hold"),this.clock=this.o.clock,this.needClear=!1,this.phase="check",this.pt=0,this.on("setup",{off:t})}give(t,e){let n=this.ball,i=n.last;for(let r of this.p)r.hasBall=!1,r.role="def";t.hasBall=!0,t.role="off",n.mode="held",n.holder=t,n.shot=null,n.scored=!1,t.dph=.5,t.blend=0,t.bf.copy(n.pos),t.move=null,n.vel.set(0,0,0),n.touch=t.i,!e&&i!==t.i?(this.needClear=this.o.clear&&!this.o.practice,this.off=t.i,this.clock=this.o.clock,this.on("possession",{p:t,clear:this.needClear})):e||(this.clock=Math.max(this.clock,Math.min(this.o.clock,9))),n.last=t.i}loose(t,e,n){let i=this.ball;i.holder&&(i.holder.hasBall=!1),i.holder=null,i.mode="loose",i.vel.set(t,e,n),i.age=0,i.shot=null,i.rimHit=!1;for(let r of this.p)r.role="free",r.move&&(r.move=null),r.state==="move"&&r.set("free")}update(t){for(this.acc=Math.min(this.acc+t,.1);this.acc>=1/120;)this.step(1/120),this.acc-=1/120}step(t){this.onStep&&this.onStep(t),this.time+=t,this.pt+=t,this.hype=Math.max(0,this.hype-t*.35);let e=this.phase==="live";if(this.phase==="check"){let n=this.p[this.off];this.pt>.75&&(this.pt>1.5||n.ctl.x||n.ctl.z||n.ctl.shoot||n.ctl.move)&&(this.phase="live",n.state==="hold"&&n.set("free"),n.blend=0,n.bf.copy(this.ball.pos),n.dph=.5,this.on("live"))}if(e&&this.ball.mode==="held"&&!this.o.practice&&this.o.clock){let n=Math.ceil(this.clock);this.clock-=t;let i=Math.ceil(this.clock);i<n&&i<=3&&i>0&&this.on("tick",{n:i}),this.clock<=0&&!["shoot","layup","dunk"].includes(this.ball.holder.state)&&(this.clock=0,this.on("violation"),this.dead(1-this.off))}this.phase==="dead"&&this.pt>this.deadT&&(this.winner>=0?(this.phase="over",this.on("over",{winner:this.winner})):this.on("reset",{off:this.next}),this.phase=this.phase==="over"?"over":"wait");for(let n of this.p)n.ghost||this.stepPlayer(n,t);this.collide(),this.stepBall(t)}dead(t,e=1.25){this.phase==="live"&&(this.phase="dead",this.pt=0,this.deadT=e,this.next=t)}stepPlayer(t,e){let n=t.ctl,i=this.other(t),r=this.ball,a=this.phase==="live";t.t+=e,t.cool=Math.max(0,t.cool-e),t.boost=Math.max(0,t.boost-e),t.slow=Math.max(0,t.slow-e);let o=ln(n.x,-1,1),l=ln(n.z,-1,1),c=Math.hypot(o,l),h=c>1?o/c:o,u=c>1?l/c:l;t.oppDist=i.ghost?9:Math.hypot(i.pos.x-t.pos.x,i.pos.z-t.pos.z);let f=0,d=0,m=24,y=t.yaw,g=11,x=Math.atan2(-t.pos.x,-t.pos.z-.2),S=Math.atan2(i.pos.x-t.pos.x,i.pos.z-t.pos.z),w=n.sprint&&t.stamina>.04&&c>.3,b=w?.115:-.16;!a&&this.phase!=="dead"&&(b=-.3),t.stamina=ln(t.stamina-b*e,0,1),t.contest=0;let _=Math.hypot(t.vel.x,t.vel.z);if(t.state==="free"||t.state==="steal"){let A=t.hasBall?w?6.45:4.35:t.role==="def"?w?6.75:4.5:w?6.9:5;if(A*=t.speedK,t.boost>0&&(A*=1.16),t.slow>0&&(A*=.55),t.stamina<.06&&(A*=.9),t.state==="steal"&&(A*=.7),f=h*A,d=u*A,t.hasBall&&c<.1&&(m=28),t.hasBall){let R=Math.atan2(t.vel.x,t.vel.z),C=xi(3.2,6,_)*.85;y=x+xc(R-x)*C,g=9}else t.role==="def"?y=_>5.4?S+xc(Math.atan2(t.vel.x,t.vel.z)-S)*.75:S:y=_>2?Math.atan2(t.vel.x,t.vel.z):Math.atan2(r.pos.x-t.pos.x,r.pos.z-t.pos.z);!t.hasBall&&i.hasBall&&(i.state==="shoot"||i.state==="layup")&&t.oppDist<2.3&&(t.contest=1),a&&t.state==="free"&&(t.hasBall?n.move&&t.stamina>.03&&t.cool<=0?this.startMove(t,n.move,h,u):n.shoot&&!t.shootHeld&&this.startShot(t,w,h,u):n.act==="steal"&&t.cool<=0&&t.role==="def"?(t.set("steal"),t.reachPos.copy(r.pos),t.toLocal(r.pos,Oe),t.reach=Oe.x,t.tried=!1,this.on("swipe",{p:t})):n.act==="block"&&t.cool<=0&&(t.set("block"),t.jumped=!1)),t.state==="steal"&&(t.t<.16&&t.reachPos.lerp(r.pos,.35),!t.tried&&t.t>.13&&(t.tried=!0,this.trySteal(t,i)),t.t>.42&&(t.set("free"),t.cool=.28))}else if(t.state==="move"){let A=this.stepMove(t,e,h,u,x);f=A[0],d=A[1],m=A[2],y=A[3],g=A[4],n.move&&t.move&&t.move.u>.25&&(t.queue=n.move),a&&n.shoot&&!t.shootHeld&&t.move&&t.move.u>.5&&this.startShot(t,w,h,u)}else if(t.state==="hold")y=x,this.phase==="live"&&t.set("free");else if(t.state==="shoot")this.stepShoot(t,e),y=Math.atan2(-t.pos.x,-t.pos.z),g=13,m=t.pos.y>.01?1.2:13,f=t.drift?t.drift.x:0,d=t.drift?t.drift.z:0;else if(t.state==="layup"||t.state==="dunk")this.stepFinish(t,e),y=t.state==="dunk"&&t.released?t.yaw:Math.atan2(-t.pos.x,-t.pos.z),g=12,f=t.vel.x,d=t.vel.z;else if(t.state==="block")m=t.pos.y>.01?1.5:18,f=h*3.3,d=u*3.3,y=S,!t.jumped&&t.t>.06&&(t.jumped=!0,t.vy=3.75,t.airborne=!0,this.on("jump",{p:t})),t.t>.95&&!t.airborne&&(t.set("free"),t.cool=.2,t.slow=.22);else if(t.state==="stumble"){let A=t.fallV,R=1-t.t/t.dur;f=A.x*R,d=A.z*R,m=14,y=S,g=4,t.t>t.dur&&t.set("free")}else t.state==="fall"?(f=d=0,m=7,t.t>t.dur&&t.set("free")):t.state==="emote"&&(y=t.faceCam??t.yaw,g=6);if(t.state!=="layup"&&t.state!=="dunk"){let A=f-t.vel.x,R=d-t.vel.z,C=Math.hypot(A,R),I=m*e;C>I?(t.vel.x+=A/C*I,t.vel.z+=R/C*I):(t.vel.x=f,t.vel.z=d)}t.pos.x+=t.vel.x*e,t.pos.z+=t.vel.z*e,t.airborne&&!t.hang&&(t.vy-=9.6*e,t.pos.y+=t.vy*e,t.pos.y<=0&&(t.pos.y=0,t.vy=0,t.airborne=!1,this.on("land",{p:t})));let v=Li.hw-.1,p=-1.35,M=12.6;Math.abs(t.pos.x)>v&&(t.pos.x=Math.sign(t.pos.x)*v,t.vel.x=0),t.pos.z<p&&(t.pos.z=p,t.vel.z=0),t.pos.z>M&&(t.pos.z=M,t.vel.z=0),t.spinning||(t.yaw+=xc(y-t.yaw)*(1-Math.exp(-e*g))),t.shootHeld=n.shoot,n.move=null,n.act=null,t.hasBall&&this.needClear&&Math.hypot(t.pos.x,t.pos.z)>Li.three+.1&&(this.needClear=!1,this.clock=this.o.clock,this.on("cleared",{p:t})),t.hasBall&&(t.state==="free"||t.state==="move"||t.state==="hold")&&this.dribble(t,e),t.hasBall?["shoot","layup","dunk"].includes(t.state)||t.oppDist>3.2?t.look.set(0,vi,0):t.look.set(i.pos.x,1.2,i.pos.z):r.mode==="held"&&r.holder?t.look.lerpVectors(r.pos,Oe.set(r.holder.pos.x,1.3,r.holder.pos.z),.45):t.look.copy(r.pos),t.ballPos.copy(r.pos)}dribble(t,e){let n=this.ball,i=Math.hypot(t.vel.x,t.vel.z),r=xi(2.5,6,i);if(t.state==="hold")t.toWorld(0,1.08+Math.sin(this.time*1.4)*.01,.37,Oe);else if(t.state==="free"){let a=Math.floor(t.dph)%4===2?1-xi(1.6,3.4,i):0;t.dribH=ae(.72,.94,r)+a*.3;let o=ae(.45,.52,r)+a*.16,l=t.dph;t.dph+=e/o,Math.floor(t.dph)>Math.floor(l)&&this.on("dribble",{p:t,k:.6+r*.3});let c=t.dph%1,h=je+(t.dribH-je)*Math.pow(1-Math.pow(2*c-1,2),.82),u=Math.sin(this.time*2.3)*.03;t.toWorld(t.hand*(ae(.76,.38,r)+Math.sin(t.dph*Math.PI)**2*(.05+a*.09)*(1-r)),h,ae(.22,.44,r)+u,Oe),t.spinB=1}else{let a=t.move;this.moveBall(t,a,Oe)}if(t.blend<1){t.blend=Math.min(1,t.blend+e*7);let a=t.blend*t.blend*(3-2*t.blend);Oe.lerpVectors(t.bf,Oe,a)}n.vel.subVectors(Oe,n.pos).divideScalar(e),n.vel.length()>30&&n.vel.setLength(8),n.pos.copy(Oe),n.spin.set(Math.cos(t.yaw)*7,0,-Math.sin(t.yaw)*7)}startMove(t,e,n,i){let r=py[e];if(!r)return;let a=t.toLocal(this.ball.pos,Tu),o=t.hand,l=e==="cross"||e==="between"||e==="behind"||e==="spin";t.move={name:e,t:0,D:r.D*(t.boost>0?.92:1),u:0,from:o,to:l?-o:o,sx:a.x,sy:Math.max(a.y,.35),sz:a.z,hit:!1,bounced:!1,yaw0:t.yaw,nx:n,nz:i},t.set("move"),t.queue=null,t.stamina=Math.max(0,t.stamina-r.cost),t.combo=this.time-(t.lastMove||-9)<1.1?t.combo+1:1,t.lastMove=this.time,t.blend=1,t.spinning=e==="spin",this.on("move",{p:t,name:e})}moveBall(t,e,n){let i=ln(e.u,0,1),r=e.from,a=e.to,o,l,c,h=(d,m)=>d+(je-d)*Math.pow(m,1.5),u=(d,m)=>je+(d-je)*(1-Math.pow(1-m,1.7)),f=(d,m,y,g,x,S,w=.14)=>{if(i<w){let b=i/w;o=ae(e.sx,r*.88,b),l=ae(e.sy,.56,b),c=ae(e.sz,e.name==="behind"?.02:.26,b)}else if(i<d){let b=(i-w)/(d-w);o=ae(r*.88,m,b),c=ae(e.name==="behind"?.02:.26,y,b),l=h(.56,b)}else{e.bounced||(e.bounced=!0,this.on("dribble",{p:t,k:1}));let b=(i-d)/(1-d);o=ae(m,g,Math.pow(b,.85)),c=ae(y,S,b),l=u(x,b)}};if(e.name==="cross")f(.46,r*.02,.46,a*.84,.62,.26);else if(e.name==="between")f(.48,r*.04,-.02,a*.8,.62,.16);else if(e.name==="behind")f(.52,r*.08,-.34,a*.76,.62,.06);else if(e.name==="hesi"){let d=.72+.22*Math.sin(i*Math.PI);if(i<.5)o=ae(e.sx,r*.62,i*2),l=ae(e.sy,d,Math.min(1,i*3)),c=ae(e.sz,.26,i*2);else{let m=(i-.5)*2;o=r*.62,c=.28,l=m<.5?h(.93,m*2):u(.66,(m-.5)*2),m>.5&&!e.bounced&&(e.bounced=!0,this.on("dribble",{p:t,k:.9}))}}else if(e.name==="spin"){let d=i<.55?r:a,m=i<.55?i/.55:(i-.55)/.45;o=i<.55?ae(e.sx,r*.3,m):ae(r*.3,a*.46,m),c=.3,l=i<.55?ae(e.sy,.62,m):m<.45?h(.62,m/.45):u(.64,(m-.45)/.55),i>.75&&!e.bounced&&(e.bounced=!0,this.on("dribble",{p:t,k:.9}))}else if(i<.3){let m=i/.3;o=ae(e.sx,r*.34,m),c=ae(e.sz,.34,m),l=h(e.sy,m)}else{e.bounced||(e.bounced=!0,this.on("dribble",{p:t,k:1}));let m=(i-.3)/(1-.3);o=ae(r*.34,r*.3,m),c=ae(.34,.3,m),l=u(.86,m)}t.toWorld(o,l,c,n)}stepMove(t,e,n,i,r){let a=t.move;if(!a)return t.set("free"),[0,0,20,r,10];a.t+=e,a.u=a.t/a.D;let o=a.u,l=Math.sin(r),c=Math.cos(r),h=c,u=-l,f=0,d=0,m=20,y=r,g=11,x=this.other(t),S=t.speedK;if((n||i)&&(a.nx=n,a.nz=i),a.name==="cross"||a.name==="between"||a.name==="behind"){if(o<.24)f=h*a.from*1.6+a.nx*1.2,d=u*a.from*1.6+a.nz*1.2,m=26;else{let w=4.5*S;f=h*a.to*w+a.nx*2.7,d=u*a.to*w+a.nz*2.7,m=40;let b=Math.hypot(f,d),_=5.7*S;b>_&&(f*=_/b,d*=_/b)}y=r-a.to*.16}else if(a.name==="hesi"){let w=o<.6?.22:1.05;f=a.nx*4.4*w,d=a.nz*4.4*w,m=30}else if(a.name==="spin"){let w=xi(0,1,o);t.yaw=a.yaw0+a.from*-1*w*Math.PI*2+xc(r-a.yaw0)*w;let b=a.nx||a.nz?[a.nx,a.nz]:[l,c];f=(b[0]+h*a.to*.55)*4.4*S,d=(b[1]+u*a.to*.55)*4.4*S,m=26}else{let w=Math.abs(a.nx*h+a.nz*u)>.5?Math.sign(a.nx*h+a.nz*u):0;o<.16?(f=l*2,d=c*2,m=22):o<.62?(f=-l*5.4*(w?.55:1)+h*w*4.6,d=-c*5.4*(w?.55:1)+u*w*4.6,m=52):m=30}if(!a.hit&&o>.45&&(a.hit=!0,this.tryAnkles(t,x,a)),o>=1&&(t.hand=a.to,t.move=null,t.spinning=!1,t.set("free"),t.dph=.5,t.blend=.35,t.bf.copy(this.ball.pos),t.boost=a.name==="hesi"?.75:a.name==="stepback"?0:.5,t.cool=.02,t.queue&&t.stamina>.03&&this.phase==="live")){let w=t.queue;t.queue=null,this.startMove(t,w,n,i)}return[f,d,m,y,g]}tryAnkles(t,e,n){if(e.ghost||e.state!=="free"||t.oppDist>2.5||e.role!=="def"||e.airborne)return;let i=Math.sin(t.yaw),r=Math.cos(t.yaw),a=(e.vel.x*r-e.vel.z*i)*n.from;if(((e.pos.x-t.pos.x)*i+(e.pos.z-t.pos.z)*r)/(t.oppDist||1)<.1)return;let l=.015+ln(a/4.2,0,1)*.3+Math.min(t.combo-1,3)*.05+(t.oppDist<1.5?.04:0);if(n.name==="stepback"&&(l=.04+ln(-(e.vel.x*-i+e.vel.z*-r)/5,0,1)*.4),l*=e.ankleK,this.time-(e.lastBroke||-9)<9&&(l*=.12),Math.random()<l){e.lastBroke=this.time;let c=Math.random()<.34;e.fallDir=e.vel.x*Math.cos(e.yaw)-e.vel.z*Math.sin(e.yaw)>0?-1:1,e.fallV=new en(r*n.from*3.4,0,-i*n.from*3.4),e.set(c?"fall":"stumble"),e.dur=c?1.75:.85,t.stats.ankles++,this.hype=1,this.on("ankles",{p:t,o:e,fall:c})}}trySteal(t,e){let n=this.ball;if(!e.hasBall||e.state==="hold"||["dunk"].includes(e.state)){t.slow=.35;return}let i=Math.hypot(n.pos.x-t.pos.x,n.pos.z-t.pos.z);if(i>1.2){t.slow=.5,this.on("miss",{p:t});return}let r=.13,a=Math.hypot(e.pos.x-t.pos.x,e.pos.z-t.pos.z);if(i<a&&(r+=.12),e.state==="move"&&e.move&&e.move.u>.2&&e.move.u<.75&&["cross","hesi"].includes(e.move.name)&&(r+=.24),e.stamina<.2&&(r+=.1),e.state==="shoot"&&(r=e.t<.24?.16:0),r*=t.stealK,Math.random()<r){t.stats.stl++;let o=t.pos.x-e.pos.x,l=t.pos.z-e.pos.z,c=Math.hypot(o,l)||1;e.state==="shoot"&&e.set("free"),e.move=null,e.spinning=!1,this.loose(o/c*2.6+(Math.random()-.5)*1.6,1.4,l/c*2.6+(Math.random()-.5)*1.6),n.touch=t.i,n.noPick=e.i,n.noT=.55,this.on("steal",{p:t})}else t.slow=.55,this.on("miss",{p:t})}startShot(t,e,n,i){if(this.needClear||(this.shotSeq=(this.shotSeq||0)+1),t.relWant=null,this.needClear){this.on("needclear",{p:t});return}let r=t.rimDist,a=-(t.vel.x*t.pos.x+t.vel.z*t.pos.z)/(r||1),o=this.other(t);t.move=null,t.spinning=!1,t.queue=null,t.released=!1,t.bf.copy(this.ball.pos),t.blend=0,t.shotD=r;let l=t.pos.z<.15;if(r<3.9&&r>1.05&&e&&a>3&&t.stamina>.1&&!l&&!(t.oppDist<1.7&&this.front(t,o)>.1&&o.state!=="fall"&&o.state!=="stumble")){t.set("dunk"),t.jumpT=.24,t.dunkType=Math.random()<.4?1:0,t.hang=!1;let c=r||1;t.fin=new en(t.pos.x/c*.58,0,Math.max(.3,t.pos.z/c*.58)),t.finT=.66,t.vel.set((t.fin.x-t.pos.x)/t.finT,0,(t.fin.z-t.pos.z)/t.finT),t.jumped=!1,t.stats.fga++,this.on("gather",{p:t});return}if(r<3.3&&a>1.4||r<1.55){t.set("layup"),t.jumpT=.22;let c=r||1,h=t.pos.x/c*.98,u=t.pos.z/c*.98;u<.12&&(u=.12,h=Math.sign(t.pos.x||1)*.95),t.fin=new en(h,0,u),t.finT=.6,t.vel.set((h-t.pos.x)/t.finT,0,(u-t.pos.z)/t.finT),t.vel.length()>7&&t.vel.setLength(7),t.jumped=!1,t.stats.fga++,this.on("gather",{p:t});return}t.set("shoot"),t.jumped=!1,t.fake=!1,t.held=!0,t.drift={x:t.vel.x*.16,z:t.vel.z*.16},t.vel.multiplyScalar(.45),this.on("gather",{p:t})}front(t,e){let n=t.rimDist||1,i=e.pos.x-t.pos.x,r=e.pos.z-t.pos.z,a=Math.hypot(i,r)||1;return-(i*t.pos.x+r*t.pos.z)/(n*a)}contestOf(t){let e=this.other(t);if(e.ghost||e.state==="fall")return 0;let n=Math.hypot(e.pos.x-t.pos.x,e.pos.z-t.pos.z),i=xi(2.25,.75,n)*ln(this.front(t,e)*.8+.45,0,1);return i*=e.state==="block"&&e.pos.y>.12?1:e.state==="stumble"?.25:.62,e.bot&&(i*=.25+.72*e.bot.k.contest),ln(i,0,1)}stepShoot(t,e){let n=this.ball,i=t.t;if(t.released)!t.airborne&&i>t.relT+.42&&(t.released=!1,t.set("free"));else{if(!t.ctl.shoot&&t.held&&(t.held=!1,i<.17?t.fake=!0:t.relWant=i),t.fake&&i>.3){t.set("free"),t.cool=.08,t.dph=.5,t.blend=0,t.bf.copy(n.pos),this.on("fake",{p:t});return}!t.fake&&!t.jumped&&i>.25&&(t.jumped=!0,t.vy=3.4,t.airborne=!0,this.on("jump",{p:t}));let r=xi(0,.2,i),a=xi(.18,.4,i),o=xi(.4,.58,i),l=ae(ae(-.05,-.07,a),-.1,o),c=ae(ae(1.04,1.93,a),2.2,o),h=ae(ae(.36,.2,a),.3,o);if(t.fake&&(c=1.04+.35*Math.sin(ln(i/.3,0,1)*Math.PI)),t.toWorld(l,c,h,Oe),r<1&&Oe.lerpVectors(t.bf,Oe,r),n.vel.subVectors(Oe,n.pos).divideScalar(e),n.pos.copy(Oe),n.spin.set(0,0,0),!t.fake&&(t.relWant!==void 0&&t.relWant!==null&&i>=Math.max(t.relWant,.36)||i>=qs)){let u=t.relWant==null?qs:t.relWant;t.relWant=null,this.release(t,u)}}}release(t,e){let n=this.ball,i=Math.hypot(n.pos.x,n.pos.z),r=i>Li.three-.02||t.pos.z<1.415&&Math.abs(t.pos.x)>Li.corner,a=e-kr,o=this.contestOf(t),l=Math.abs(a),c=t.bot?1:this.o.assist||1.3,h=l<.026*c?"perfect":l<.062*c?"good":a<0?l>.13?"very early":"early":l>.13?"very late":"late",u=i<3?.8:i<5?.66:i<7.3?.56:ln(.5-(i-7.3)*.12,.05,.5);u*=h==="perfect"?1:h==="good"?.92:h.startsWith("very")?.22:.5,h==="perfect"&&(u=i<8.6?1:.75),u*=1-o*(h==="perfect"?.52:.82),this.o.practice&&h==="perfect"&&(u=1),t.stamina<.12&&(u*=.85),t.bot&&(u*=t.bot.touch);let f=h==="perfect"&&!t.bot,d=f||Math.random()<u;t.stats.fga++,r&&t.stats.tpa++,h==="perfect"&&t.stats.perfect++,this.launch(t,d,i,a,.52+i*.165,f),n.shot={p:t,sure:f,pts:r?this.o.two?2:3:this.o.two?1:2,three:r,grade:h,make:d,c:o,kind:"jumper",d:i},t.released=!0,t.relT=t.t,this.on("release",{p:t,grade:h,c:o,e:a,make:d,d:i})}launch(t,e,n,i,r,a){let o=this.ball,l=Math.atan2(o.pos.x,o.pos.z),c,h;if(e){let u=Math.random()*(a?.025:.05),f=Math.random()*6.283;c=Math.cos(f)*u,h=Math.sin(f)*u+0}else{let u=i<-.03?1:i>.03?-1:Math.random()<.5?1:-1,f=.215+Math.random()*.1,d=l+(Math.random()-.5)*1.5;c=Math.sin(d)*f*u,h=Math.cos(d)*f*u}for(;;r+=.15){let u=Math.max(o.pos.y,vi)+r,f=Math.sqrt(2*Br*(u-o.pos.y)),d=f/Br+Math.sqrt(2*(u-vi)/Br);if(o.vel.set((c-o.pos.x)/d,f,(h-o.pos.z)/d),!a||r>6||this.clearsGlass(d))break}a&&(o.vel.y+=Br/240),o.mode="shot",o.holder=null,o.age=0,o.scored=!1,o.rimHit=!1,o.last=o.touch=t.i,o.prevY=o.pos.y,o.spin.set(-Math.cos(l)*11,0,Math.sin(l)*11),t.hasBall=!1;for(let u of this.p)u.role="free"}clearsGlass(t){let{pos:e,vel:n}=this.ball;for(let i=0;i<t;i+=.012){let r=e.x+n.x*i,a=e.y+n.y*i-Br*i*i/2,o=e.z+n.z*i;if(Math.hypot(r-ln(r,-Ke.hw,Ke.hw),a-ln(a,Ke.y0,Ke.y1),o-ln(o,Hs-.04,Hs))<je+.02)return!1}return!0}stepFinish(t,e){let n=this.ball,i=t.t,r=t.state==="dunk";if(!t.jumped&&i>t.jumpT&&(t.jumped=!0,t.vy=r?4.62:4,t.airborne=!0,this.on("jump",{p:t})),t.released)r?t.hang?(t.pos.y+=(.93-t.pos.y)*Math.min(1,e*14),t.vel.set(0,0,0),i>t.relT+.42&&(t.hang=!1,t.vy=-.4)):t.airborne||(t.released=!1,t.set("free")):(t.vel.multiplyScalar(Math.exp(-e*2)),!t.airborne&&i>t.relT+.2&&(t.released=!1,t.set("free")));else{i>=t.finT&&t.vel.set(0,0,0);let a=xi(0,.16,i),o=xi(t.jumpT-.04,t.jumpT+.24,i);if(r){let c=xi(.52,.68,i);t.toWorld(ae(-.08,t.dunkType?0:-.2,o)*(1-c),ae(1.08,2.34,o),ae(.36,-.02,o)*(1-c)+.42*c,Oe),c>0&&(Tu.set(0,vi+.2,.04),Oe.lerp(Tu,c*c))}else t.toWorld(t.hand*ae(.04,.15,o),ae(1.08,2.32,o),ae(.36,.4,o),Oe);if(a<1&&Oe.lerpVectors(t.bf,Oe,a),n.vel.subVectors(Oe,n.pos).divideScalar(e),n.pos.copy(Oe),n.spin.set(0,0,0),i>=(r?.69:.56)){t.released=!0,t.relT=i;let c=this.contestOf(t);if(r){n.pos.set(0,vi+.17,.02),n.vel.set(0,-5.5,0),n.mode="shot",n.holder=null,n.age=0,n.scored=!1,n.prevY=n.pos.y,n.last=n.touch=t.i,t.hasBall=!1;for(let h of this.p)h.role="free";n.shot={p:t,pts:this.o.two?1:2,make:!0,kind:"dunk",c,d:1},t.hang=!0,t.vy=0,t.stats.dunk++,this.hype=1,this.on("dunk",{p:t})}else{let h=.95*(1-c*.72);t.bot&&(h*=.55+.45*t.bot.touch);let u=Math.random()<h;this.launch(t,u,1,0,.34),n.shot={p:t,pts:this.o.two?1:2,make:u,kind:"layup",c,d:1},this.on("release",{p:t,grade:null,c,make:u,d:1})}}}}collide(){let[t,e]=this.p;if(e.ghost||t.ghost)return;let n=e.pos.x-t.pos.x,i=e.pos.z-t.pos.z,r=Math.hypot(n,i),a=.7;if(r>=a||r<1e-5||Math.abs(t.pos.y-e.pos.y)>.75)return;let o=n/r,l=i/r,c=a-r,h=t.state==="fall"?1:e.state==="fall"?0:t.hasBall?.62:e.hasBall?.38:.5,u=y=>y==="layup"||y==="dunk",f=h,d=1-h;u(t.state)&&(f=.15,d=.85),u(e.state)&&(f=.85,d=.15),t.pos.x-=o*c*f,t.pos.z-=l*c*f,e.pos.x+=o*c*d,e.pos.z+=l*c*d;let m=(e.vel.x-t.vel.x)*o+(e.vel.z-t.vel.z)*l;m<0&&(t.vel.x+=o*m*f,t.vel.z+=l*m*f,e.vel.x-=o*m*d,e.vel.z-=l*m*d,m<-3&&this.time-(this.lastBump||0)>.6&&(this.lastBump=this.time,this.on("bump",{k:-m})))}handsAt(t,e,n){let i=this.p[t];(i.hw=i.hw||[new en,new en])[0].copy(e),i.hw[1].copy(n)}tryBlock(){let t=this.ball;for(let e of this.p){if(e.ghost||e.state!=="block"||e.pos.y<.1||!e.hw)continue;let n=this.other(e),i=t.mode==="held"&&t.holder===n&&(n.state==="shoot"&&n.t>.34||n.state==="layup"&&n.t>.3||n.state==="dunk"&&n.t>.4),r=t.mode==="shot"&&t.shot&&!t.shot.sure&&t.shot.p===n&&t.age<.24&&t.vel.y>0;if(!i&&!r)continue;if(Math.min(e.hw[1].distanceTo(t.pos),e.hw[0].distanceTo(t.pos)+.06)<.28){let o=t.pos.x,l=t.pos.z,c=Math.hypot(o,l)||1;i&&(n.state==="shoot"&&n.stats.fga++,n.released=!0,n.relT=n.t),this.loose(o/c*(2.5+Math.random()*2)+(Math.random()-.5)*3,1.6+Math.random()*1.5,l/c*(2.5+Math.random()*2)),t.touch=e.i,t.noPick=n.i,t.noT=.35,e.stats.blk++,this.hype=.8,this.on("block",{p:e,o:n})}}}stepBall(t){let e=this.ball;if(this.tryBlock(),e.noT>0&&(e.noT-=t),e.mode==="held"||e.mode==="dead")return;e.age+=t,e.prevY=e.pos.y,e.vel.y-=Br*t,e.pos.addScaledVector(e.vel,t);let n=e.pos,i=e.vel,r=Math.hypot(n.x,n.z),a=e.mode==="shot"&&e.shot&&e.shot.sure&&!e.scored;if(!a&&n.y>2.8&&n.y<3.35&&r<.6&&r>.001){let h=hs+.009,u=n.x/r*h,f=n.z/r*h,d=n.x-u,m=n.y-vi,y=n.z-f,g=Math.hypot(d,m,y),x=je+.0095;if(g<x&&!(e.shot&&e.shot.kind==="dunk"&&e.age<.2)){let S=d/g,w=m/g,b=y/g;n.x=u+S*x,n.y=vi+w*x,n.z=f+b*x;let _=i.x*S+i.y*w+i.z*b;if(_<0){let v=e.shot&&e.shot.make?.3:.5;i.x-=(1+v)*_*S,i.y-=(1+v)*_*w,i.z-=(1+v)*_*b,i.multiplyScalar(.965),e.shot&&e.shot.make&&!e.scored&&(i.x+=(-n.x*2.2-i.x)*.5,i.z+=(-n.z*2.2-i.z)*.5),_<-.5&&this.on("rim",{k:Math.min(1,-_/5)}),e.rimHit=!0,e.spin.multiplyScalar(.6)}}}if(!a&&n.z<Hs+je+.06&&n.z>-.9&&Math.abs(n.x)<Ke.hw+je&&n.y>Ke.y0-je&&n.y<Ke.y1+je){let h=ln(n.x,-Ke.hw,Ke.hw),u=ln(n.y,Ke.y0,Ke.y1),f=ln(n.z,Hs-.04,Hs),d=n.x-h,m=n.y-u,y=n.z-f,g=Math.hypot(d,m,y);if(g<je&&g>1e-6){let x=d/g,S=m/g,w=y/g,b=i.x*x+i.y*S+i.z*w;n.x=h+x*je,n.y=u+S*je,n.z=f+w*je,b<0&&(i.x-=1.62*b*x,i.y-=1.62*b*S,i.z-=1.62*b*w,b<-.5&&this.on("board",{k:Math.min(1,-b/6)}),e.rimHit=!0)}}if(r<.26&&n.y<vi&&n.y>2.55){let h=Math.exp(-t*5);i.x*=h,i.z*=h,i.y<-3.4&&(i.y+=(-3.4-i.y)*Math.min(1,t*14))}if(!e.scored&&e.prevY>=vi&&n.y<vi&&r<hs&&this.phase==="live"){e.scored=!0;let h=e.shot||{p:this.p[e.last],pts:this.o.two?1:2,kind:"tip"};this.basket(h)}if(n.y<je){if(n.y=je,i.y<0){let u=-i.y;i.y=u>.7?u*.72:0,i.x*=.86,i.z*=.86,u>.7&&this.on("bounce",{k:Math.min(1,u/6),x:n.x,z:n.z}),e.spin.set(i.z/je*.8,0,-i.x/je*.8)}let h=Math.exp(-t*.9);i.y===0&&(i.x*=h,i.z*=h),e.shot&&e.age>.5&&e.mode==="shot"&&(e.mode="loose")}if(Math.abs(n.x)>10.4&&(n.x=Math.sign(n.x)*10.4,i.x*=-.5),n.z<-4.2&&(n.z=-4.2,i.z*=-.5),n.z>15&&(n.z=15,i.z*=-.5),this.phase!=="live")return;if((Math.abs(n.x)>Li.hw+.3||n.z<Li.base-.5||n.z>Li.half+.5)&&n.y<.6&&!this.o.practice&&!e.scored){this.on("out"),this.dead(1-e.touch,.9);return}if(a||e.scored&&!this.o.practice||e.age<.22&&e.mode==="shot"||e.mode==="shot"&&!e.rimHit&&e.age<1.6&&e.shot&&e.shot.kind!=="dunk"||n.y>2.9&&Math.hypot(n.x,n.z)<.55)return;let l=null,c=9;for(let h of this.p){if(h.ghost||h.state==="fall"||h.state==="stumble"||e.noT>0&&e.noPick===h.i||["shoot","layup","dunk"].includes(h.state)&&h.released&&h.t<h.relT+.25)continue;let u=Math.hypot(n.x-h.pos.x,n.z-h.pos.z),f=h.pos.y+2.15;u<.66&&n.y<f&&u<c&&(c=u,l=h)}if(l){let h=e.rimHit;h&&l.stats.reb++;let u=l.pos.y;l.released=!1,l.move=null,l.state!=="free"&&l.set("free"),this.give(l),l.dph=.5,e.noPick=void 0,this.on("pickup",{p:l,reb:h,air:u>.2})}}basket(t){let e=t.p,n=e.i;e.stats.pts+=t.pts,e.stats.fgm++,t.three&&e.stats.tpm++,this.score[n]+=t.pts,this.hype=1;let i=!this.o.practice&&this.score[n]>=this.o.target;i&&(this.winner=n),this.on("score",{p:e,s:t,win:i,clean:!this.ball.rimHit}),!this.o.practice&&this.dead(this.o.makeIt?n:1-n,i?2.1:1.7)}};var Di={easy:{label:"Easy",react:.62,speedK:.74,gap:2.35,steal:.04,stealK:.35,contest:.15,block:.03,sigma:.125,moves:.35,iq:.15,ankleK:2.8,touch:.52,bite:.95,sprint:.22,assist:1.8},medium:{label:"Medium",react:.42,speedK:.84,gap:1.9,steal:.09,stealK:.5,contest:.4,block:.13,sigma:.088,moves:.7,iq:.4,ankleK:1.9,touch:.68,bite:.8,sprint:.48,assist:1.5},hard:{label:"Hard",react:.25,speedK:.92,gap:1.48,steal:.17,stealK:.75,contest:.66,block:.33,sigma:.056,moves:1.2,iq:.7,ankleK:1.2,touch:.84,bite:.5,sprint:.74,assist:1.25}},gy=(s,t,e)=>s<t?t:s>e?e:s,he=Math.random,Au=()=>he()+he()+he()+he()-2,Ha=class{constructor(t){this.k=Di[t]||Di.medium,this.touch=this.k.touch,this.hist=[],this.plan="size",this.pt=0,this.dec=0,this.side=1,this.shotT=0,this.jump=null,this.lastShot=null,this.nextMove=0,this.want=1}see(t,e){for(this.hist.push([t.time,e.pos.x,e.pos.z,e.vel.x,e.vel.z]);this.hist.length>2&&this.hist[1][0]<=t.time-this.k.react;)this.hist.shift();return this.hist[0]}think(t,e,n){let i=e.ctl,r=n.other(e),a=this.k,o=n.ball;this.pt+=t,i.x=i.z=0,i.sprint=!1;let l=(A,R,C=.15)=>{let I=A-e.pos.x,L=R-e.pos.z,U=Math.hypot(I,L);if(U>C){let B=gy(U/.7,.25,1);i.x=I/U*B,i.z=L/U*B}return U},c=this.see(n,r);if(n.phase!=="live"){i.shoot=!1,this.plan="size",this.pt=0,this.want=.5+(1-a.iq)*1.1+he()*1.4,n.phase==="dead"&&!e.hasBall&&l(e.pos.x*.9,e.pos.z+.3);return}if(e.hasBall)return this.offence(t,e,r,n,l);if(i.shoot=!1,o.mode==="loose"||o.mode==="shot")return this.chase(t,e,r,n,l);let[,h,u,f,d]=c,m=(.12+.05*Math.min(4,Math.max(0,Math.hypot(f,d)-2)))*a.iq,y=h+f*m,g=u+d*m,x=Math.hypot(y,g)||1,S=a.gap;x>8?S+=.7:x<3&&(S*=.72),n.needClear&&(S+=.6),e.stamina<.25&&(S+=.25),S=Math.min(S,x-.55);let w=y-y/x*S,b=g-g/x*S,_=l(w,b,.12),v=Math.hypot(e.pos.x,e.pos.z),p=v>Math.hypot(h,u)+.1;i.sprint=(p||_>1.5)&&he()<a.sprint+.4,p&&l(y*(1-.55),g*(1-.55),.1);let M=e.oppDist;if(r.state==="shoot"||r.state==="layup"||r.state==="dunk"){if(!this.jump||this.jump.id!==n.shotSeq+r.state){let A=he()<(M<1.7?a.block:a.block*.3),R=he()<a.bite;this.jump={id:n.shotSeq+r.state,will:A,at:(r.state==="shoot"?R?.08:.17:.08)+a.react*.5+Au()*.05}}l(r.pos.x*.93,r.pos.z*.93,.2),this.jump.will&&r.t>this.jump.at&&!r.released&&M<1.9&&(i.act="block",this.jump.will=!1)}else if(this.jump=null,M<1.35&&!n.needClear&&e.state==="free"){let A=a.steal;r.state==="move"&&(A*=1.9),r.combo>2&&(A*=1.4),he()<A*t&&(i.act="steal")}}chase(t,e,n,i,r){let a=i.ball,o=e.ctl;if(a.mode==="shot"&&!a.rimHit){let m=a.shot&&a.shot.p===e,y=Math.atan2(a.shot?a.shot.p.pos.x:0,(a.shot?a.shot.p.pos.z:1)+.01)+(m?0:.5);r(-Math.sin(y)*.2+Math.sin(y+2.6)*1.2,1.3+Math.abs(Math.cos(y))*.3,.3);return}let l=0,c=a.pos.x,h=a.pos.y,u=a.pos.z,f=a.vel.y;for(;l<1.2&&!(h<2.2&&Math.hypot(c-e.pos.x,u-e.pos.z)<.3+6*l);l+=.06)f-=9.81*.06,h+=f*.06,h<.12&&(h=.12,f=Math.abs(f)*.7),c+=a.vel.x*.06,u+=a.vel.z*.06;r(c,u,.05),o.sprint=!0,Math.hypot(a.pos.x-e.pos.x,a.pos.z-e.pos.z)<.9&&a.pos.y>2.25&&a.pos.y<3.1&&a.vel.y<1&&he()<this.k.iq*t*9&&(o.act="block")}offence(t,e,n,i,r){let a=e.ctl,o=this.k,l=e.rimDist,c=e.oppDist,h=i.front(e,n),u=h>.35&&c<1.75;this.nextMove-=t,this.dec-=t;let f=n.state==="fall"||n.state==="stumble";if(e.state==="shoot"){this.shotT||(this.shotT=kr+Au()*o.sigma*1.35+(c<1.2?Au()*.02:0)),a.shoot=e.t<this.shotT,this.fake&&(a.shoot=e.t<.1);return}if(this.shotT=0,this.fake=!1,e.state==="layup"||e.state==="dunk"){a.shoot=!1;return}a.shoot=!1;let d=(b,_)=>{this.plan=b,this.pt=0,this.want=_};if(i.needClear){let b=Math.atan2(e.pos.x,Math.max(1,e.pos.z));r(Math.sin(b)*7.7,Math.cos(b)*7.7,.1),a.sprint=!0,u&&this.nextMove<0&&(a.move="behind",this.nextMove=1),d("size",.4+he());return}let m=Math.cos(Math.atan2(e.pos.x,e.pos.z)),y=-Math.sin(Math.atan2(e.pos.x,e.pos.z)),g=(n.pos.x-e.pos.x)*m+(n.pos.z-e.pos.z)*y,x=n.vel.x*m+n.vel.z*y,S=i.clock<2.6&&i.o.clock,w=b=>{this.fake=!!b,a.shoot=!0,this.plan="shoot",this.pt=0};if(l<7.5&&(S||f&&c>1.2&&l>2.8&&he()<.06))return l<3.2&&(a.sprint=!0),w();if(this.plan==="size"||this.plan==="shoot"){this.dec<0&&(this.dec=.45+he()*.7,this.side=he()<.5?-1:1),r(e.pos.x+m*this.side*.8,Math.max(6.3,e.pos.z-.5)+y*this.side*.8,.1);let b=Math.hypot(a.x,a.z)||1;if(a.x*=.6/b,a.z*=.6/b,this.nextMove<0&&c<3&&e.stamina>.35){let _=["cross","between","behind","hesi"];he()<o.moves*t*1.6&&(a.move=_[Math.floor(he()*_.length)],this.nextMove=o.iq>.8&&he()<.55?.1:.55)}if(c>2&&l<7.35&&this.pt>.35&&he()<t*2.2*o.iq+t*.5)return w();(this.pt>this.want||f&&c<3)&&(this.side=Math.sign(-g-x*.35*o.iq+(he()-.5)*(1-o.iq))||1,d(he()<.78||f?"drive":"pull",0))}else if(this.plan==="drive"){let b=u?1.5:.45,_=m*this.side*b,v=Math.max(.5,y*this.side*b+(l>3?l*.35:.4));if(r(_+e.pos.x*(l>3.4?.35:0),v,.05),a.sprint=e.stamina>.12&&(he()<o.sprint||!u),l<3.35&&(!u||l<1.9||this.pt>2.4))return w();if(u&&this.nextMove<0&&e.stamina>.12){if(he()<o.iq*.85){let M=this.side===e.hand;a.move=l<4.6&&he()<.35?"spin":he()<.28?"stepback":he()<.5?"cross":he()<.5?"behind":"between",a.move==="stepback"?d("pull",0):this.side=-e.hand}this.nextMove=.55+(1-o.iq)*.9}if(this.pt>1.6&&u&&l<7&&he()<t*1.4){if(he()<.3*o.iq)return w(!0);d("pull",0)}this.pt>3.4&&d("size",.5+he())}else{if(u&&c<1.5&&this.nextMove<0&&e.stamina>.15&&he()<o.iq){a.move="stepback",this.nextMove=1.2;return}if(r(e.pos.x+m*this.side*.5,e.pos.z+.1,.1),l<7.4&&(this.pt>.28||c>1.7)&&e.state==="free")return w();l>=7.4&&r(0,5.5,.1)}l>Li.three+2.2&&r(e.pos.x*.8,7.4,.1)}};var cn=D,Re=(s,t,e)=>s<t?t:s>e?e:s,Tt=(s,t,e)=>s+(t-s)*e,de=(s,t,e)=>(e=Re((e-s)/(t-s),0,1),e*e*(3-2*e)),yc=s=>(s=(s+Math.PI)%(Math.PI*2),s<0?s+Math.PI:s-Math.PI),Ru=new cn(0,1,0),Cu=new cn(1,0,0),Pu=new cn(0,0,1),xy=.121,ys=class{constructor(t=0){this.x=t,this.v=0}to(t,e,n){let i=this.x-t,r=(this.v+e*i)*n,a=Math.exp(-e*n);return this.v=(this.v-e*r)*a,this.x=t+(i+r)*a,this.x}},Hr=class{constructor(t=0,e=0,n=0){this.a=[new ys(t),new ys(e),new ys(n)]}to(t,e,n,i,r){return this.a[0].to(t,i,r),this.a[1].to(e,i,r),this.a[2].to(n,i,r),this}get(t){return t.set(this.a[0].x,this.a[1].x,this.a[2].x)}set(t,e,n){this.a[0].x=t,this.a[1].x=e,this.a[2].x=n;for(let i of this.a)i.v=0}},yi=new cn,Lt=new cn,_c=new Ge,Iu=new Ge,Lu=new Ge,zr=new cn,_s=class{constructor(t){this.c=t,this.rig=t.rig,this.time=Math.random()*10,this.onStep=null,this.s={};for(let[e,n]of Object.entries({hipH:.98,hx:0,hz:0,lean:.05,roll:0,twist:0,pyaw:0,sw:.24,sf:0,knee:.1,headY:0,headP:0,shrugL:0,shrugR:0}))this.s[e]=new ys(n);this.h=[0,1].map(e=>({p:new Hr(e?-.3:.3,.85,.08),f:new Hr(0,-1,.1),n:new Hr(e?1:-1,0,0),pole:new Hr(e?-.3:.3,-.4,-1),curl:new ys(.4),grip:new ys(0),goal:{},gw:new cn,gf:new cn,gn:new cn})),this.feet=[0,1].map(e=>({p:new cn(e?-.12:.12,0,.06),yaw:0,sw:!1,t:0,T:.2,from:new cn,fy:0,to:new cn,ty:0,pitch:0,lift:0})),this.last=0,this.lag=new cn,this.prevHead=new cn,this.lagV=new cn,this.g={},this.accel=new cn,this.pv=new cn,this.air=!1}snap(t){for(let e=0;e<2;e++){let n=this.feet[e],i=e?-1:1;this.local(t,i*.19,0,.06,n.p),n.p.y=0,n.yaw=t.yaw,n.sw=!1,n.pitch=n.lift=0}this.pv.copy(t.vel),this.accel.set(0,0,0),this.prevHead.set(t.pos.x,1.7,t.pos.z),this.lagV.set(0,0,0),this.lag.set(0,0,0)}local(t,e,n,i,r){let a=Math.sin(t.yaw),o=Math.cos(t.yaw);return r.set(t.pos.x+e*o+i*a,t.pos.y+n,t.pos.z-e*a+i*o)}toLocalDir(t,e,n){let i=Math.sin(t.yaw),r=Math.cos(t.yaw);return n.set(e.x*r-e.z*i,e.y,e.x*i+e.z*r)}hand(t,e,n,i,r,a,o,l=.35,c=16){let h=t?-1:1,u=this.h[t].goal;u.x=e*h,u.y=n,u.z=i,u.f=r,u.n=a,u.pole=o,u.curl=l,u.w=c,u.m=h}grip(t,e,n,i,r=1){let a=this.h[t],o=t?-1:1;a.goal.grip=r,a.gw.copy(e),a.gn.set(n[0]*o,n[1],n[2]),a.gf.set(i[0]*o,i[1],i[2])}pose(t,e){this.c.tick&&this.c.tick(this.time);let n=this.g,i=this.time,r=t.t||0;Object.assign(n,{hipH:.985,hx:0,hz:0,lean:.06,roll:0,twist:0,pyaw:0,sw:.26,sf:0,knee:.12,w:11,shrugL:0,shrugR:0,armSwing:0});for(let _ of this.h)_.goal.grip=0;let a=this.toLocalDir(t,t.vel,yi),o=a.z,l=a.x,c=Math.hypot(o,l),h=de(2.6,5.6,c),u=Math.sin(i*1.7)*.006,f=_=>this.hand(_,.262,.8+u,.07,[.05,-1,.14],[-1,0,.1],[.12,-.2,-1],.5,9),d=_=>{let v=this.feet[_?0:1],p=this.toLocalDir(t,Lt.subVectors(v.p,t.pos),zr).z,M=Re(p*1.35,-.5,.55);this.hand(_,.25-Math.max(0,M)*.16,1.06+Math.abs(M)*.22+(M>0?M*.3:0),.14+M*.62,[0-.1,.35+M*.8,.9-Math.max(0,M)*.3],[-1,0,0],[.35,-.35,-1],.85,22)},m=t.state,y=t.ballPos,g=t.hand,x=g>0?0:1,S=1-x,w=de(3.9,6.3,c),b=()=>{n.lean+=Re(o*.038,-.05,.26),n.roll-=Re(l*.03,-.16,.16)};if(m==="free"||m==="move"||m==="steal")if(t.hasBall){let _=w,v=1-_,p=Re(1-(y.y-t.pos.y-.12)/(t.dribH*.85),0,1);n.hipH=Tt(.835,.88,_)-p*.035*v,n.lean=Tt(.5,.22,_)+p*.05*v,n.sw=Tt(.5,.22,_),n.sf=-g*Tt(.26,0,_),n.knee=Tt(.04,.1,_),b(),n.hx=(Math.sin(i*1.9)*.05+g*.05)*v,n.twist=-g*(.26+p*.08)*v,n.roll-=g*(.1+p*.06)*v,n.pyaw=-g*.1*v,n.w=13;let M=Re(1-(t.oppDist-1.1)/1.6,0,1);_>.6?d(S):this.hand(S,.52+M*.22+Math.sin(i*.9)*.06,.7+M*.28+Math.sin(i*1.3)*.09,.22+M*.14,[.72,.05,.62],[-.2,-.55,.8],[.7,-.35,-.8],.22,12);let A=Re((y.y-t.pos.y-t.dribH*.52)/(t.dribH*.3),0,1),R=t.move,C=Tt(.7,.42,_),I=Tt(.24,.27,_);this.hand(x,C,Math.max(t.dribH*.78+.14,.42),I,[.12,-.35,.95],[0,-1,-.1],[.75,.1,-1],.18,20),R?this.poseMove(t,R,n,x,S,y):(Lt.copy(y),this.gripBall(t,x,Lt,[0,-1,-.05],[.1,-.22,1],A))}else if(t.role==="def"){let _=w,v=Re(1-(t.oppDist-1.5)/3.6,0,1),p=1-_*.85;n.hipH=Tt(.9,Tt(.87,.825,v),p)+Math.sin(i*3.1)*.012*p,n.sw=Tt(.24,.58,p*(.7+.3*v)),n.lean=Tt(.2,.52,p),n.knee=Tt(.1,.06,p),n.hx=Math.sin(i*1.7)*.035*p,b(),n.w=13;let M=Math.sin(i*5.2)*.022+Math.sin(i*1.9)*.06,A=t.contest||0;if(_>.75)d(0),d(1);else for(let R=0;R<2;R++)A>.5&&R===1?this.hand(R,.16,2.02,.36,[0,.95,.3],[0,0,1],[.7,-.5,-.4],.08,18):this.hand(R,.76+M*(R?.3:-.3),1.04+(R?M:-M)*1.7,.24,[.94,.04,.34],[-.15,-.35,.95],[.35,-.55,-.9],.14,12);if(A>.5&&(n.hipH=.93,n.lean=.1,n.shrugR=.35),m==="steal"){let R=de(0,.12,r)*(1-de(.26,.42,r)),C=t.reach>0?0:1;n.lean+=.28*R,n.hipH-=.07*R,n.twist=(C?1:-1)*.5*R,Lt.copy(t.reachPos),this.gripBall(t,C,Lt,[-.35,-.2,.9],[.1,-.1,1],R)}}else n.hipH=Tt(.93,.92,h),n.lean=Tt(.16,.16,h),n.sw=Tt(.36,.2,h),b(),c>1.6?(d(0),d(1)):(this.hand(0,.36,1,.22,[.1,-.1,1],[-1,-.1,0],[.6,-.6,-.7],.3,10),this.hand(1,.36,1,.22,[.1,-.1,1],[-1,-.1,0],[.6,-.6,-.7],.3,10));else if(m==="shoot")this.poseShot(t,n,r,y);else if(m==="layup"){let _=t.jumpT,v=de(0,.3,r),p=de(_-.05,_+.22,r),M=x,A=t.released?de(0,.25,r-t.relT):0;n.hipH=Tt(.86,.98,p),n.lean=Tt(.28,.04,p),n.sw=.2,n.twist=g*.22*p,n.w=16,M?n.shrugR=.5*p:n.shrugL=.5*p,this.hand(S,.34,Tt(1.1,1.45,p),.3,[.3,.5,.8],[-.4,-.3,.8],[.8,-.4,-.4],.3,14),this.hand(M,.15,Tt(1.2,2.14,p),.34-A*.05,[0,.3,1],[0,1,-.2],[.7,-.5,-.3],.12,22),t.released||(Lt.copy(y),this.gripBall(t,M,Lt,[-.05,.9,.35],[0,-.1,1],1),r<_&&this.gripBall(t,S,Lt,[-1,.1,.1],[0,.4,.9],1-p))}else if(m==="dunk"){let _=t.jumpT,v=de(_-.06,_+.25,r),p=t.released?1:0,M=1,A=t.dunkType===1;if(n.hipH=Tt(.82,.99,v),n.lean=Tt(.3,p?.16:-.12,v),n.sw=.24,n.w=16,n.shrugR=.55*v,A&&(n.shrugL=.55*v),this.hand(0,.42,Tt(1.1,1.5,v),.25,[.6,.5,.6],[-.2,-.4,.8],[.8,-.4,-.4],.3,14),this.hand(1,.18,2.1,.2,[0,.9,.4],[0,-.4,.9],[.7,-.3,-.6],.1,20),!p)Lt.copy(y),this.gripBall(t,M,Lt,[-.1,.25,.95],[0,.97,-.2],1),(A||r<_)&&this.gripBall(t,0,Lt,A?[-.75,.2,.6]:[-1,.1,.1],[0,.97,0],A?1:1-v);else if(t.hang)for(let R of A?[0,1]:[1])Lt.copy(t.rim),Lt.y-=.05,this.grip(R,Lt.addScaledVector(this.dirW(t,R?-.09:.09,0,0),1),[0,-.5,.85],[0,.95,.5],1),this.h[R].goal.curl=1}else if(m==="block"){let _=de(.02,.2,r)*(1-de(.62,.85,r));n.hipH=Tt(.78,1,de(.04,.2,r)),n.lean=.05,n.w=18,n.sw=.3,n.shrugR=.55*_,this.hand(1,.14,Tt(1.2,2.13,_),.3,[0,.96,.28],[0,-.1,1],[.7,-.5,-.4],.04,26),this.hand(0,.4,Tt(1.1,1.6,_),.26,[.5,.7,.5],[0,-.2,1],[.8,-.5,-.4],.1,16);let v=Lt.copy(y).sub(t.pos);_>.3&&Math.hypot(v.x,v.z)<1&&(Lt.copy(y),this.gripBall(t,1,Lt,[0,-.2,1],[0,.96,.25],_*.85))}else if(m==="stumble"){let _=Math.sin(Re(r/t.dur,0,1)*Math.PI),v=t.fallDir||1;n.hipH=Tt(.86,.66,_),n.lean=.1-.5*_,n.roll=v*.34*_,n.sw=.56,n.knee=.4,n.w=10,this.hand(0,.62,1.25+.35*_+Math.sin(i*16)*.06*_,.1,[.8,.5,.2],[0,-.6,.6],[.4,-.8,-.6],.15,14),this.hand(1,.62,1.2+.3*_-Math.sin(i*16)*.06*_,.16,[.8,.4,.3],[0,-.6,.6],[.4,-.8,-.6],.15,14)}else if(m==="fall"){let _=de(0,.34,r),v=de(t.dur-.55,t.dur,r),p=_*(1-v);n.hipH=Tt(.86,.2,p),n.hz=-.34*p,n.lean=Tt(.3,-.62,p),n.sw=.62,n.sf=.22,n.knee=.28,n.w=12,this.hand(0,Tt(.55,.42,p),Tt(1.1,.06,p),Tt(.2,-.62,p),[.3,Tt(-.2,0,p),-1],[0,-1,0],[.5,.3,-1],.05,13),this.hand(1,Tt(.55,.42,p),Tt(1.1,.06,p),Tt(.2,-.58,p),[.3,Tt(-.2,0,p),-1],[0,-1,0],[.5,.3,-1],.05,13)}else m==="hold"?(n.hipH=.89,n.lean=.28,n.sw=.44,n.sf=.16,n.knee=.3,n.w=9,n.hx=Math.sin(i*1.4)*.02,b(),this.twoHand(t,y)):m==="emote"?this.poseEmote(t,n,r,f):m==="lobby"?this.poseLobby(t,n,f,u,y):(f(0),f(1),n.hx=Math.sin(i*.6)*.02,n.sw=.3)}dirW(t,e,n,i){let r=Math.sin(t.yaw),a=Math.cos(t.yaw);return zr.set(e*a+i*r,n,-e*r+i*a)}gripBall(t,e,n,i,r,a){let o=e?-1:1,l=Math.hypot(...i),c=Math.hypot(...r),h=this.dirW(t,i[0]*o/l,i[1]/l,i[2]/l).clone(),u=this.dirW(t,r[0]*o/c,r[1]/c,r[2]/c),f=n.clone().addScaledVector(h,-(xy+.014)).addScaledVector(u,-.074);this.grip(e,f,i,r,a)}twoHand(t,e,n=1){this.hand(0,.16,1.05,.32,[.1,.5,.85],[-1,0,.1],[.75,-.6,-.5],.22,16),this.hand(1,.16,1.05,.32,[.1,.5,.85],[-1,0,.1],[.75,-.6,-.5],.22,16),this.gripBall(t,0,e,[-1,.15,.15],[-.05,.45,.9],n),this.gripBall(t,1,e,[-1,.15,.15],[-.05,.45,.9],n)}poseMove(t,e,n,i,r,a){let o=Re(e.u,0,1),l=Math.sin(Math.min(1,o*1.7)*Math.PI),c=e.from,h=e.to,u=Tt(c,h,de(.2,.8,o));n.w=20;let f=c>0?0:1,d=h>0?0:1,m=a.y-t.pos.y;if(e.name==="cross"||e.name==="between"||e.name==="behind"){n.hipH=(e.name==="behind"?.82:.79)+.03*o,n.sw=.56,n.sf=e.name==="between"?-c*.55:0,n.lean=e.name==="behind"?.42:.6,n.knee=.1,n.hx=u*.22*(o<.85?1:.6),n.roll=-u*.25,n.twist=-u*.52+(e.name==="behind"?c*.25:0),n.pyaw=u*-.12,this.hand(f,.62,.74,e.name==="behind"?-.05:.3,[.3,-.4,.8],[-.3,-.8,.1],[.8,.1,-.9],.2,24),this.hand(d,.68,.7,e.name==="behind"?-.02:.3,[.3,-.45,.8],[-.5,-.7,.1],[.8,.1,-.9],.2,24);let y=1-de(.16,.32,o),g=de(.62,.8,o),x=e.name==="behind";y>.01&&this.gripBall(t,f,a,x?[-.5,-.45,-.6]:[-.75,-.6,.05],x?[-.3,-.9,-.2]:[.05,-.45,.9],y),g>.01&&this.gripBall(t,d,a,[-.6,-.75,0],[.1,-.4,.95],g)}else if(e.name==="hesi"){let y=Math.sin(Re(o*1.25,0,1)*Math.PI);n.hipH=Tt(.78,.93,y),n.lean=Tt(.44,.1,y),n.sw=.5,n.twist=-c*.2,n.hx=-c*.06*y,this.gripBall(t,i,a,[-.25,-.85,.1],[.1,.1,1],Re((m-.5)/.25,0,1)),this.hand(r,.42,1.2,.34,[.3,.5,.8],[-.1,-.3,1],[.8,-.5,-.6],.25,16)}else e.name==="spin"?(n.hipH=.78,n.lean=.36,n.sw=.5,n.roll=-c*.12,n.knee=.12,this.gripBall(t,o<.55?f:d,a,[-.4,-.8,.1],[0,-.3,1],Re((m-.42)/.2,0,1)),this.hand(o<.55?d:f,.4,1.15,.1,[.4,.3,.8],[-.2,-.3,1],[.8,-.4,-.5],.3,16)):e.name==="stepback"&&(n.hipH=Tt(.68,.9,de(.3,.7,o)),n.lean=Tt(.34,-.04,de(.05,.4,o)),n.sw=.52,n.sf=.3,n.twist=-c*.15,this.gripBall(t,i,a,[-.35,-.85,.1],[.05,-.2,1],Re((m-.46)/.2,0,1)),this.hand(r,.46,1.18,.3,[.5,.4,.7],[-.1,-.3,1],[.8,-.5,-.6],.25,16))}poseShot(t,e,n,i){let r=t.released,a=r?n-t.relT:0,o=de(.2,.46,n),l=de(.55,.95,a);if(e.hipH=Tt(Tt(.86,.77,de(0,.18,n)),1,o),e.lean=Tt(.3,-.05,o),e.sw=.34,e.sf=-.12,e.twist=Tt(0,.24,o),e.pyaw=.1,e.knee=.18,e.w=17,e.shrugR=.5*o*(1-l),e.shrugL=.25*o*(1-l),r){let c=1-l;e.lean=.02,this.hand(1,Tt(.28,.1,c),Tt(.95,2.09,c),Tt(.12,.33,c),[0,Tt(-1,-.62,c),.78],[0,-.78,-.62],[.7,-.5,-.3],.3,a<.15?30:12),this.hand(0,Tt(.28,.2,c),Tt(.95,1.86,c),.3,[.1,.85-1.4*l,.5],[-1,0,.1],[.8,-.5,-.2],.2,12)}else{let c=de(.24,.46,n);this.hand(1,.12,1.9,.2,[0,.5,-.6],[0,.7,.7],[.55,-.3,.5],.15,26),this.hand(0,.14,1.85,.25,[0,.8,.3],[-1,0,0],[.8,-.5,.2],.15,26),this.gripBall(t,1,i,[Tt(-1,-.02,c),Tt(.1,.74,c),Tt(.1,.66,c)],[0,Tt(.35,.62,c),Tt(.94,-.76,c)],1),this.gripBall(t,0,i,[-1,Tt(.1,.05,c),Tt(.15,.15,c)],[-.1,Tt(.4,.95,c),Tt(.9,.1,c)],1)}}poseLobby(t,e,n,i,r){let a=this.time,o=t.lobbyMode;if(e.sw=.34,e.sf=.08,e.hipH=.972+i*.8,e.hx=.03+Math.sin(a*.55)*.018,e.roll=Math.sin(a*.55)*.016-.02,e.lean=.035+Math.sin(a*1.7)*.008,e.twist=Math.sin(a*.4)*.05,e.w=5,e.knee=.22,o==="hip")n(0),this.hand(1,.44,1,.1,[.1,-.4,.7],[-1,.3,0],[.9,-.1,-.9],.4,9),this.gripBall(t,1,r,[-.82,.5,.1],[.18,-.42,.9],1);else if(o==="spin")n(0),this.hand(1,.32,1.32,.36,[0,1,.1],[0,.1,-1],[.7,-.8,-.4],.9,9),e.shrugR=.1;else if(o==="cross"){for(let l=0;l<2;l++)this.hand(l,-.06,1.24+(l?.03:-.02),.235+(l?.05:0),[-1,.16,-.1],[0,-.1,-1],[.9,-.75,.25],.25,9);e.lean=-.03}else n(0),n(1)}poseEmote(t,e,n,i){let r=n,a=t.emote;if(e.sw=.4,e.hipH=.95,e.w=13,a==="pump"){let o=Math.abs(Math.sin(r*5));this.hand(1,.2,Tt(1.2,1.55,o),.4,[0,1,.2],[-1,0,0],[.6,-1,-.3],1.2,20),i(0),e.lean=.16-.1*o,e.hipH=.9+.05*o,e.twist=.3}else if(a==="arms"){let o=de(0,.3,r);for(let l=0;l<2;l++)this.hand(l,Tt(.3,.66,o),Tt(.8,1.18,o),.22,[.85,.1,.4],[0,1,.1],[.3,-1,-.4],.12,12);e.lean=-.1,e.shrugL=e.shrugR=.25*o}else if(a==="shimmy"){let o=Math.sin(r*17);for(let l=0;l<2;l++)this.hand(l,.42,1.18,.3,[.3,.4,.8],[-.3,-.6,.5],[.8,-.6,-.6],.3,18);e.twist=o*.28,e.roll=o*.06,e.lean=.1,e.hipH=.9+Math.sin(r*6)*.02}else if(a==="small")this.hand(1,.34,.52+Math.abs(Math.sin(r*6))*.06,.45,[0,0,1],[0,-1,0],[.7,.3,-.8],.08,16),i(0),e.lean=.62,e.hipH=.78,e.sw=.6,e.roll=.1;else{let o=Math.sin(r*6.6),l=Math.cos(r*6.6);e.hx=o*.11,e.hipH=.88+Math.abs(l)*.05,e.roll=o*.1,e.twist=l*.3,e.lean=.14,e.sw=.44,this.hand(0,.34+o*.1,1.12+l*.14,.32+o*.1,[-.1,.7,.7],[-.8,0,.3],[.7,-.8,-.6],.9,18),this.hand(1,.34-o*.1,1.12-l*.14,.32-o*.1,[-.1,.7,.7],[-.8,0,.3],[.7,-.8,-.6],.9,18)}}stepFeet(t,e){let n=this.s,i=n.sw.x,r=n.sf.x,a=Math.hypot(e.vel.x,e.vel.z);if(!(e.pos.y<.03&&!e.airborne)){this.air=!0;for(let v=0;v<2;v++){let p=this.feet[v],M=v?-1:1,A=0,R=-.02+(v?-.06:.03),C=.75;e.state==="layup"&&v===(e.hand>0?0:1)&&(A=.42,R=.26,C=.35),e.state==="dunk"&&(A=v?.3:.06,R=v?.1:-.16,e.hang&&(A=.02+Math.sin(this.time*7)*.03,R=.12)),this.local(e,M*.13,A,R,Lt),p.p.lerp(Lt,1-Math.exp(-t*17)),p.pitch+=(C-p.pitch)*(1-Math.exp(-t*12)),p.yaw+=yc(e.yaw-p.yaw)*(1-Math.exp(-t*14)),p.lift=.1,p.sw=!1}return}if(this.air){this.air=!1;for(let v=0;v<2;v++){let p=this.feet[v];p.p.y=0,p.lift=0,this.onStep&&this.onStep(p.p,1.4)}this.landK=1}let l=de(1,3.6,Math.abs(e.vel.x*Math.cos(e.yaw)-e.vel.z*Math.sin(e.yaw))),c=1-de(2.6,5.6,a),h=Re(.27-.014*a,.165,.27)*(e.state==="move"?.6:e.state==="stumble"?.74:1)*(1-.16*l),u=a>4.2?.74:a>2?.9:1,f=h*(a>4.2?.8:1.05),d=(v,p,M)=>{let A=v?-1:1,R=.5*i*(1-.15*l),C=this.turn||0;return this.local(e,A*R*Math.cos(C)+n.hx.x*.3,0,A*r*.5*(1-l)-A*R*Math.sin(C)+.055,p),p.x+=e.vel.x*M,p.z+=e.vel.z*M,p.y=0,p},m=v=>e.yaw+(v?-1:1)*(.12+.22*c*Re((i-.3)*2,0,1))+n.pyaw.x*.5+(this.turn||0)*.5,y=this.feet[0],g=this.feet[1],x=v=>{let p=this.feet[v];p.sw=!0,p.t=0,p.T=h,p.from.copy(p.p),p.fy=p.yaw,this.last=v},S=v=>{let p=this.feet[1-v];return!this.feet[v].sw&&(!p.sw||p.t/p.T>u)},w=v=>{d(v,Lt,0);let p=this.feet[v];return Math.hypot(Lt.x-p.p.x,Lt.z-p.p.z)+Math.abs(yc(m(v)-p.yaw))*.16},b=e.vel.x*Math.cos(e.yaw)-e.vel.z*Math.sin(e.yaw);if(Math.abs(b)>.8*a&&a>.7&&(e.state==="move"?!(e.move&&e.move.name==="spin"):a<3)){let v=b>0?0:1,p=(y.p.x-g.p.x)*Math.cos(e.yaw)-(y.p.z-g.p.z)*Math.sin(e.yaw),M=p<.4?v:1-v;S(M)&&x(M)}else if(a>.9){let v=1-this.last;S(v)&&(w(v)>.07||a>2?x(v):S(1-v)&&w(1-v)>.2&&x(1-v))}else{let v=w(0),p=w(1),M=v>p?0:1;Math.max(v,p)>(e.state==="lobby"?.16:.07)&&!y.sw&&!g.sw&&x(M)}for(let v=0;v<2;v++){let p=this.feet[v];if(p.sw){p.t+=t;let M=Math.min(1,p.t/p.T),A=M*M*(3-2*M);d(v,p.to,Math.max(0,p.T-p.t)+f*.5),p.p.lerpVectors(p.from,p.to,A),p.yaw=p.fy+yc(m(v)-p.fy)*A;let R=de(3,6.5,a),C=(.045+.012*a)*Math.sin(Math.PI*Math.pow(M,.8))+R*.2*Math.sin(Math.PI*Math.pow(M,.55))*(1-M*.4);p.lift=C,p.p.y=C,p.pitch=(.25+R*.95)*Math.sin(Math.PI*Math.min(1,M*1.15))-(.1+.16*R)*de(.7,1,M),M>=1&&(p.sw=!1,p.p.y=0,p.lift=0,this.onStep&&this.onStep(p.p,a))}else{p.p.y=0;let M=this.toLocalDir(e,Lt.set(p.p.x-e.pos.x,0,p.p.z-e.pos.z),zr).z,A=this.toLocalDir(e,e.vel,zr).z,R=Re((-M-.06)*2.1,0,.85)*(A>.5?1:.35);p.pitch+=(R-p.pitch)*(1-Math.exp(-t*22))}}}update(t,e){if(t<=0)return;this.time+=t;let n=this.s,i=this.rig,r=this.g;yi.subVectors(e.vel,this.pv).divideScalar(t),this.accel.lerp(yi,1-Math.exp(-t*9)),this.pv.copy(e.vel),this.pose(e,t),this.stepFeet(t,e);let a=this.toLocalDir(e,this.accel,Lt),o=r.w;r.lean+=Re(a.z*.0085,-.2,.2),r.roll-=Re(a.x*.0085,-.2,.2),this.landK=Math.max(0,(this.landK||0)-t*4.2),e.pos.y<.03&&(r.hipH-=.13*Math.sin(this.landK*Math.PI)*(this.landK>0?1:0));let l=this.toLocalDir(e,Lt.subVectors(this.feet[0].p,e.pos),zr).z,c=this.toLocalDir(e,Lt.subVectors(this.feet[1].p,e.pos),zr).z,h=Re(l-c,-.9,.9),u=Math.hypot(e.vel.x,e.vel.z),f=de(2,6,u);{let M=e.vel.x*Math.cos(e.yaw)-e.vel.z*Math.sin(e.yaw),A=e.pos.y<.03&&["free","steal","move"].includes(e.state),R=A?Math.sign(M)*de(1.2,4,Math.abs(M))*(e.state==="move"?.42:.85):0;this.turn=(this.turn||0)+(R-(this.turn||0))*(1-Math.exp(-t*13)),r.pyaw+=this.turn,r.twist-=this.turn*.8}for(let M of["hipH","hx","hz","lean","roll","twist","pyaw","sw","sf","knee","shrugL","shrugR"])n[M].to(r[M],M==="hipH"?o*1.15:o,t);let d=f*(.028-Math.abs(h)*.075),m=n.pyaw.x-h*.3*(.3+.7*f),y=n.twist.x+h*.22*f,g=n.lean.x,x=n.roll.x,S=Math.cos(e.yaw),w=Math.sin(e.yaw),b=n.hx.x,_=n.hz.x-Math.sin(g)*.2*(1-f*.7)-(.985-n.hipH.x)*.12;i.hips.set(e.pos.x+b*S+_*w,e.pos.y+n.hipH.x+d,e.pos.z-b*w+_*S),_c.setFromAxisAngle(Ru,e.yaw+m),i.qHips.copy(_c).multiply(Iu.setFromAxisAngle(Cu,g*.42)).multiply(Lu.setFromAxisAngle(Pu,x*.5)),_c.setFromAxisAngle(Ru,e.yaw+y),i.qChest.copy(_c).multiply(Iu.setFromAxisAngle(Cu,g)).multiply(Lu.setFromAxisAngle(Pu,x)),i.qSpine.copy(i.qHips).slerp(i.qChest,.5);let v=e.look;if(v){Lt.subVectors(v,i.headPos);let M=Re(yc(Math.atan2(Lt.x,Lt.z)-e.yaw),-1.25,1.25),A=Re(-Math.atan2(Lt.y-.12,Math.hypot(Lt.x,Lt.z)),-.75,.7);n.headY.to(M,12,t),n.headP.to(A,12,t)}i.qHead.setFromAxisAngle(Ru,e.yaw+n.headY.x).multiply(Iu.setFromAxisAngle(Cu,n.headP.x+g*.12)).multiply(Lu.setFromAxisAngle(Pu,x*.3)),i.shrug[0]=n.shrugL.x,i.shrug[1]=n.shrugR.x;for(let M=0;M<2;M++){let A=this.h[M],R=A.goal,C=M?-1:1,I=R.w||14;if(!R.f)continue;A.p.to(R.x,R.y,R.z,I,t),A.f.to(R.f[0]*C,R.f[1],R.f[2],I,t),A.n.to(R.n[0]*C,R.n[1],R.n[2],I,t),A.pole.to(R.pole[0]*C,R.pole[1],R.pole[2],I*.8,t),A.curl.to(R.curl,I,t);let L=Re(A.grip.to(R.grip,34,t),0,1),U=i.hand[M];if(A.p.get(Lt),this.local(e,Lt.x,Lt.y,Lt.z,U.w),A.f.get(Lt),U.f.copy(this.dirW(e,Lt.x,Lt.y,Lt.z)),A.n.get(Lt),U.n.copy(this.dirW(e,Lt.x,Lt.y,Lt.z)),A.pole.get(Lt),U.pole.copy(this.dirW(e,Lt.x,Lt.y,Lt.z)),U.curl=A.curl.x,L>.001&&(U.w.lerp(A.gw,L),U.f.lerp(this.dirW(e,A.gf.x,A.gf.y,A.gf.z),L),U.n.lerp(this.dirW(e,A.gn.x,A.gn.y,A.gn.z),L),U.curl=Tt(U.curl,R.curl>.9?R.curl:.42,L),L>.5)){Lt.subVectors(U.w,e.pos);let B=Lt.x*S-Lt.z*w,q=Lt.x*w+Lt.z*S;A.p.a[0].x=B,A.p.a[1].x=Lt.y,A.p.a[2].x=q,A.p.a[0].v*=.8,A.p.a[1].v*=.8,A.p.a[2].v*=.8}}for(let M=0;M<2;M++){let A=this.feet[M],R=i.foot[M];R.p.copy(A.p),R.yaw=A.yaw,R.pitch=A.pitch,R.lift=A.lift,R.kneeOut=n.knee.x}i.solve(),yi.subVectors(i.headPos,this.prevHead),this.prevHead.copy(i.headPos),yi.length()>.5&&yi.set(0,0,0),yi.multiplyScalar(-.55/Math.max(t,.004)*.1),yi.y-=0,yi.length()>.16&&yi.setLength(.16),this.lagV.addScaledVector(Lt.subVectors(yi,this.lag),190*t).multiplyScalar(Math.exp(-t*13)),this.lag.addScaledVector(this.lagV,t),this.c.lag.copy(this.lag)}};var Vr=D,Ga=(s,t,e)=>s<t?t:s>e?e:s,Xs=(s,t,e)=>s+(t-s)*e,bc=(s,t,e)=>(e=Ga((e-s)/(t-s),0,1),e*e*(3-2*e)),bs=new Vr,Va=new Vr,vy=new Vr,zp=s=>s[Math.floor(Math.random()*s.length)],Mc=class{constructor(t,e,n,i,r){Object.assign(this,{view:t,stage:e,audio:n,hud:i,input:r}),this.on=!1,this.paused=!1,this.cam={p:new Vr(0,2.4,13),t:new Vr(0,1.5,5),ang:0,fov:50,shake:0},this.slow=0,this.slowK=1,this.onEnd=null,this.auto=null}start(t){this.o=t,this.stop();let{stage:e}=this;e.load(t.court,t.floor),this.audio.ambience(t.court),this.audio.music(!1);let n=Di[t.diff],i=t.botLook||Fe[t.diff];this.chars=[new Xi(t.look,1.25),t.practice?null:new Xi(i,1.25)];for(let a of this.chars)a&&(a.setRim(e.rim[0],e.rim[1]),e.scene.add(a.group));this.anims=this.chars.map(a=>a&&new _s(a)),e.ball.set(t.look.ball),e.ball.reset(new Vr(0,1,8)),this.bots=[this.auto?new Ha(this.auto):null,t.practice?null:new Ha(t.diff)];let r=(a,o)=>this.event(a,o||{});this.m=new vc({target:t.target,clock:t.practice?0:t.clock,makeIt:t.makeIt,clear:t.clear,two:t.two,practice:t.practice,assist:t.practice?1.5:n.assist,on:r,a:{name:t.look.name,bot:this.bots[0],...this.auto?Di[this.auto]:{}},b:{name:i.name,bot:this.bots[1],...n}}),this.m.onStep=a=>{for(let o=0;o<2;o++)this.bots[o]&&this.bots[o].think(a,this.m.p[o],this.m)},this.m.p.forEach((a,o)=>{a.ghost=!this.chars[o],this.anims[o]&&(this.anims[o].onStep=(l,c)=>this.audio.step(Ga(c/5,.25,1.2),l.x/9))}),this.on=!0,this.paused=!1,this.t=0,this.intro=t.practice?.6:3,this.fade=1,this.m.setup(t.practice||Math.random()<.5?0:1),this.m.phase="intro",this.m.pt=0,this.snap(),this.hud.begin(this,i),this.input.clear(),this.input.enabled=!0,this.greens=0,this.wipe=0,this.slow=0}stop(){if(this.chars)for(let t of this.chars)t&&t.dispose();this.chars=this.anims=null,this.on=!1,this.m=null,this.input.enabled=!1,this.hud.end()}snap(){this.m.p.forEach((e,n)=>{this.anims[n]&&(e.ballPos.copy(this.m.ball.pos),this.anims[n].snap(e))}),this.m.p[this.m.off].toWorld(0,1.08,.37,this.m.ball.pos),this.stage.ball.reset(this.m.ball.pos)}event(t,e){let n=this.audio,i=this.hud,r=this.m,a=e.p?e.p.i===0:!1,o=e.p?e.p.pos.x/9:0;switch(t){case"dribble":n.bounce(e.k*.8,o),this.stage.floor.ripple(r.ball.pos.x,r.ball.pos.z,e.k);break;case"bounce":n.bounce(e.k,e.x/9),this.stage.floor.ripple(e.x,e.z,e.k*1.4);break;case"move":n.whoosh(.8),Math.random()<.6&&n.squeak(.9,o);break;case"gather":n.squeak(.6,o);break;case"land":n.step(1.6,o);break;case"swipe":n.swipe();break;case"bump":n.step(2,0);break;case"rim":n.rim(e.k),this.stage.hoop.shake(e.k*.5);break;case"board":n.board(e.k),this.stage.hoop.shake(e.k*.25);break;case"release":e.grade&&(i.grade(e),a&&e.grade==="perfect"&&(this.greens++,n.perfect()));break;case"dunk":n.dunk(),n.cheer(1),this.stage.hoop.shake(3.2),this.cam.shake=1,this.slowmo(.45,.3),i.call(zp(["SLAM","POSTERIZED","BANG"]),a,"dunk");break;case"score":e.s.kind!=="dunk"&&(n.swish(e.clean),n.cheer(e.s.three?.9:.55)),i.score(r.score,e),e.s.kind!=="dunk"&&e.s.three&&i.call(e.clean?"SPLASH":"FROM DEEP",a),e.win?this.slowmo(.35,1):(Math.random()<.55||e.s.kind==="dunk")&&setTimeout(()=>{this.m&&this.m.phase==="dead"&&e.p.state==="free"&&this.emote(e.p)},420);break;case"ankles":n.ankles(),n.cheer(1),this.slowmo(.35,.55),this.cam.shake=.4,i.call(e.fall?"ANKLES BROKEN":"SHOOK",a,"hot");break;case"block":n.block(),n.cheer(.8),this.cam.shake=.6,this.slowmo(.4,.3),i.call("BLOCKED",a,"hot");break;case"steal":n.block(),n.cheer(.5),i.call("STRIPPED",a);break;case"pickup":n.bounce(.35,o),e.reb&&i.note(a?"Rebound":`${e.p.name} rebound`);break;case"possession":e.clear&&i.note(a?"Take it back behind the arc":`${e.p.name} has to clear it`,2.2);break;case"cleared":a&&i.note("Cleared");break;case"needclear":a&&i.note("Clear it behind the arc first",1.4);break;case"violation":n.buzzer(),i.call("SHOT CLOCK",!1,"bad");break;case"out":i.note("Out of bounds");break;case"tick":n.tick();break;case"reset":this.wipe=.001;break;case"live":i.live();break;case"setup":break;case"over":this.input.enabled=!1,this.finish(e.winner);break}}emote(t){t.set("emote"),t.emote=zp(["pump","arms","shimmy","small","dance"]),t.faceCam=Math.atan2(this.view.cam.position.x-t.pos.x,this.view.cam.position.z-t.pos.z),t.vel.set(0,0,0)}slowmo(t,e){this.slowK=t,this.slow=e}finish(t){let e=this.m.p[t];this.emote(e),this.audio.buzzer(),this.audio.cheer(1),this.endT=0,this.onEnd&&this.onEnd({win:t===0,score:this.m.score.slice(),me:this.m.p[0].stats,opp:this.m.p[1].stats,greens:this.greens})}update(t){if(!this.on)return;let{m:e,stage:n,view:i}=this,r=this.paused?0:t;if(this.slow>0&&!this.paused&&(this.slow-=t,r*=this.slowK),this.t+=t*(this.paused?0:1),!this.paused){e.phase==="intro"&&this.t>this.intro&&(e.phase="check",e.pt=0,this.hud.introDone(),this.snapCam=!1);let u=Math.sin(this.cam.ang),f=Math.cos(this.cam.ang),d=e.p[0];if(this.bots[0]||(this.input.read(d.ctl,-u,-f,d.hasBall,d.hand),d.ctl.emote&&(e.phase==="dead"||e.o.practice)&&d.state==="free"&&!d.hasBall&&this.emote(d)),r>0){e.update(r);for(let m=0;m<2;m++)if(this.anims[m]){let y=e.p[m];y.ballPos.copy(e.ball.pos),y.state==="dunk"&&y.rim.set((y.dunkType,0),3.05,.235),this.anims[m].update(r,y);let g=this.chars[m].rig.hand;e.handsAt(m,g[0].palm,g[1].palm)}}e.o.practice&&e.phase==="live"&&e.ball.scored&&e.ball.age>1.3&&e.ball.pos.y<1&&(e.ball.scored=!1),this.wipe>0&&(this.wipe+=t*3.4,this.wipe>=1&&!this.swapped&&(this.swapped=!0,e.setup(e.next),this.snap(),this.camSnap=!0),this.wipe>=2&&(this.wipe=0,this.swapped=!1))}this.fade=Math.max(0,this.fade-t*1.6),i.grade.fade=Math.max(this.fade,this.wipe>0?1-Math.abs(this.wipe-1):0);let a=e.ball.mode==="shot"?1.1:Ga(e.ball.vel.length()/11,.12,.8);n.ball.update(e.ball.pos,e.ball.spin,r,i.cam,a),n.hoop.stepNet(r||1e-4,e.ball.pos),this.camera(t,r);let o=e.phase==="intro"||e.o.practice?e.o.practice?0:e.o.clock:Math.max(0,Math.ceil(e.clock));n.hoop.setClock(e.o.practice?e.score[0]%100:o);let l=n.floor;e.p.forEach((u,f)=>{if(!this.chars[f]){l.blob(f*2,0,0,1,0),l.blob(f*2+1,0,0,1,0);return}let d=this.anims[f].feet,m=.62*(1-bc(0,.7,u.pos.y));l.blob(f*2,d[0].p.x,d[0].p.z,.24,m),l.blob(f*2+1,d[1].p.x,d[1].p.z,.24,m)}),l.blob(4,e.ball.pos.x,e.ball.pos.z,.17+e.ball.pos.y*.12,.7*(1-bc(.1,1.8,e.ball.pos.y)));let c=e.p[0].pos,h=e.p[1].ghost?c:e.p[1].pos;n.update(r,(c.x+h.x)/2,(c.z+h.z)/2-.4,e.hype),this.hud.update(t,this)}camera(t,e){let{m:n,view:i}=this,r=this.cam,a=i.cam,o=n.p[0],l=n.ball,c=n.p.find(A=>A.hasBall)||o,h=this.o.settings||{},u=o.hasBall||n.o.practice,f=o.pos.x,d=o.pos.z;if(!u&&!n.p[1].ghost&&(f=Xs(o.pos.x,c.pos.x,.5),d=Math.max(o.pos.z,c.pos.z)*.7+Math.min(o.pos.z,c.pos.z)*.3),l.mode==="loose"&&!n.o.practice&&(f=Xs(f,l.pos.x,.3),d=Xs(d,l.pos.z,.2)),n.phase==="intro"&&!n.o.practice){let A=this.t/this.intro,R=A<.5?0:1,C=n.p[R],I=A%.5*2,U=C.yaw+(R?-.55:.55)+I*.22*(R?1:-1);bs.set(C.pos.x+Math.sin(U)*(2.35-I*.25),1.28+I*.08,C.pos.z+Math.cos(U)*(2.35-I*.25)),a.position.copy(bs),a.fov=38,a.updateProjectionMatrix();let B=Math.cos(U),q=-Math.sin(U);a.lookAt(C.pos.x+B*(R?.62:-.62),1.28,C.pos.z+q*(R?.62:-.62)),i.grade.flash=Math.max(0,1-I*9)*.55,this.camSnap=!0;return}if(i.grade.flash=0,n.phase==="over"){let A=n.p[n.winner];this.endT=(this.endT||0)+t;let R=(A.faceCam||0)+.28*Math.sin(this.endT*.35),C=3.1;bs.set(A.pos.x+Math.sin(R)*C,1.35,A.pos.z+Math.cos(R)*C);let I=1-Math.exp(-t*3.2);r.p.lerp(bs,I),Va.set(A.pos.x+Math.cos(R)*.75,1.18,A.pos.z-Math.sin(R)*.75),r.t.lerp(Va,I),r.fov+=(40-r.fov)*I,a.position.copy(r.p),a.fov=r.fov,a.updateProjectionMatrix(),a.lookAt(r.t);return}let m=Ga(Math.atan2(f,Math.max(2.2,d+2.6))*.92,-1.05,1.05),y=this.camSnap?1:1-Math.exp(-e*3.4);r.ang+=(m-r.ang)*y;let g=Math.sin(r.ang),x=Math.cos(r.ang),S=(u?4.75:5.2)*(h.camDist||1),w=(u?2.86:3.05)*Xs(1,h.camDist||1,.6),b=Math.max(0,o.pos.y)*.25;bs.set(f+g*S,w+b,d+x*S),bs.z=Math.min(bs.z,19);let _=this.camSnap?1:1-Math.exp(-e*7.5);r.p.lerp(bs,_);let v=bc(7,1.5,Math.hypot(f,d));Va.set(Xs(f,0,.34),Xs(1.36,1.85,v),Xs(d,0,.34)),l.mode==="shot"&&l.shot&&(Va.y+=Ga(l.pos.y-2.6,0,2.6)*.16),r.t.lerp(Va,this.camSnap?1:1-Math.exp(-e*6));let p=Math.hypot(o.vel.x,o.vel.z);r.fov+=((h.fov||50)+bc(4.8,6.6,p)*4-(this.slow>0?5:0)-r.fov)*(this.camSnap?1:1-Math.exp(-t*5)),this.camSnap=!1,r.shake=Math.max(0,r.shake-t*2.2);let M=r.shake*r.shake*.07*(h.shake===!1?0:1);a.position.copy(r.p),a.position.x+=(Math.random()-.5)*M,a.position.y+=(Math.random()-.5)*M,a.fov=r.fov,a.updateProjectionMatrix(),a.lookAt(vy.copy(r.t))}};var Sc=new D,yy=(s,t="")=>{let e=document.createElement("div");return e.className=s,e.innerHTML=t,e},_y=s=>String(s).replace(/[&<>"]/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[t]),Du={ball:'<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9.2" fill="none" stroke="currentColor" stroke-width="2"/><path d="M12 3v18M3 12h18M5.6 5.6c3.6 3.4 3.6 9.4 0 12.8M18.4 5.6c-3.6 3.4-3.6 9.4 0 12.8" fill="none" stroke="currentColor" stroke-width="1.7"/></svg>',hoop:'<svg viewBox="0 0 24 24"><path d="M2.5 3.5h19v11h-4M2.5 3.5v11h4M8 8h8v5" fill="none" stroke="currentColor" stroke-width="2"/><path d="M6 14h12M7.2 14l1.6 7h6.4l1.6-7M10 14l1 7M14 14l-1 7" fill="none" stroke="currentColor" stroke-width="1.6"/></svg>'},wc=class{constructor(t){this.r=yy("hud"),this.r.style.display="none",t.appendChild(this.r),this.r.innerHTML=`<div class="bug"><div class="tm a"><i></i><b class="nm"></b><span class="sc">0</span></div><div class="mid"><span class="ck">14</span><small class="tg"></small></div><div class="tm b"><span class="sc">0</span><b class="nm"></b><i></i></div></div>
      <div class="plate"><div class="st"><u></u></div><div class="row"><em>${Du.hoop}</em><em>${Du.ball}</em><b></b></div></div><div class="oplate"><b></b></div>
      <div class="meter"><div class="mz"></div><div class="mf"></div></div><div class="gr"></div><div class="call"></div><div class="note"></div><div class="keys"></div>
      <div class="vs"><div class="vn"><small></small><b></b></div></div>`;let e=n=>this.r.querySelector(n);this.e={a:e(".tm.a"),b:e(".tm.b"),ck:e(".ck"),tg:e(".tg"),plate:e(".plate"),st:e(".st u"),pn:e(".plate b"),op:e(".oplate"),on:e(".oplate b"),me:e(".meter"),mf:e(".mf"),mz:e(".mz"),gr:e(".gr"),call:e(".call"),note:e(".note"),keys:e(".keys"),vs:e(".vs"),vsS:e(".vs small"),vsB:e(".vs b")},this.zone(1),this.last={},this.nt=0,this.gt=0}zone(t){this.e.mz.style.bottom=(kr-.026*t)/qs*100+"%",this.e.mz.style.height=.052*t/qs*100+"%"}begin(t,e){this.g=t;let n=t.o,i=this.e;this.zone(t.m.o.assist||1.3),this.r.style.display="",this.r.classList.toggle("practice",!!n.practice),i.a.querySelector(".nm").textContent=n.look.name,i.b.querySelector(".nm").textContent=e.name,i.a.querySelector("i").style.background=n.look.topC2,i.b.querySelector("i").style.background=e.topC2==="#2b2e36"?e.botC:e.topC2,i.pn.textContent=n.look.name,i.on.textContent=e.name,i.tg.textContent=n.practice?"FREE SHOOT":"FIRST TO "+n.target,this.score([0,0]),this.last={},this.r.classList.add("intro"),this.info=[[n.practice?"Practice":"Home",n.look.name],[`${n.diff} bot`,e.name]],this.vsi=-1,this.keysFor(null),this.nt=0,this.kt=0,i.note.classList.remove("on"),i.call.className="call",n.practice&&this.r.classList.remove("intro")}end(){this.r.style.display="none",this.g=null}introDone(){this.r.classList.remove("intro"),this.e.vs.classList.remove("on")}live(){}show(t){this.r.classList.toggle("dim",!t)}score(t,e){if(this.e.a.querySelector(".sc").textContent=t[0],this.e.b.querySelector(".sc").textContent=t[1],e){let n=e.p.i?this.e.b:this.e.a;n.classList.remove("pop"),n.offsetWidth,n.classList.add("pop")}}call(t,e,n=""){let i=this.e.call;i.className="call",i.offsetWidth,i.innerHTML=`<b>${t}</b>`,i.className="call on "+(e?"me ":"op ")+n}note(t,e=1.5){this.e.note.textContent=t,this.e.note.classList.add("on"),this.nt=e}grade(t){if(t.p.i!==0)return;let e=this.e.gr,n=t.c>.5?"contested":t.c>.2?"pressured":"open";e.innerHTML=`<b>${t.grade}</b><small>${n}</small>`,e.className="gr on "+(t.grade==="perfect"?"p":t.grade==="good"?"g":"x"),this.gt=1.1}keysFor(t){if(this.last.off===t)return;this.last.off=t;let e=this.g.input.b,n=this.e.keys;if(t===null||this.g.o.settings.hints===!1){n.innerHTML="";return}let i=t?[[e.shoot,"Shoot"],[e.cross,"Cross"],[e.between,"Legs"],[e.behind,"Behind"],[e.hesi,"Hesi"],[e.spin,"Spin"],[e.stepback,"Step back"],[e.sprint,"Sprint"]]:[[e.steal,"Steal"],[e.block,"Block"],[e.sprint,"Sprint"]];n.innerHTML=i.map(([r,a])=>`<span><kbd>${_y(fc(r))}</kbd>${a}</span>`).join("")}update(t,e){let n=e.m,i=this.e,r=n.p[0],a=n.p[1],o=this.last,l=e.view.cam,c=innerWidth,h=innerHeight,u=(_,v,p)=>(Sc.set(_,v,p).project(l),[(Sc.x*.5+.5)*c,(-Sc.y*.5+.5)*h,Sc.z<1]);if(n.phase==="intro"&&!n.o.practice){let _=e.t/e.intro<.5?0:1;_!==this.vsi&&(this.vsi=_,i.vsS.textContent=this.info[_][0],i.vsB.textContent=this.info[_][1],i.vs.className="vs",i.vs.offsetWidth,i.vs.className="vs on "+(_?"r":"l"));return}let f=Math.max(0,Math.ceil(n.clock));o.ck!==f&&(o.ck=f,i.ck.textContent=n.o.clock?f:n.o.practice?"":"--",i.ck.classList.toggle("low",!!n.o.clock&&f<=4));let d=r.hasBall?0:a.hasBall?1:-1;o.po!==d&&(o.po=d,i.a.classList.toggle("has",d===0),i.b.classList.toggle("has",d===1)),this.kt+=t,this.kt>40!==o.old&&(o.old=this.kt>40,i.keys.classList.toggle("old",o.old)),n.phase!=="over"&&this.keysFor(r.hasBall||!!n.o.practice);let m=e.anims[0].rig.hips,y=u(m.x,(r.pos.y>1,0),m.z),g=n.phase==="over";i.plate.style.transform=`translate3d(${y[0].toFixed(1)}px,${Math.min(h-60,y[1]+h*.035).toFixed(1)}px,0) translateX(-50%)`,i.plate.style.opacity=g?0:1;let x=Math.round(r.stamina*100);if(o.st!==x&&(o.st=x,i.st.style.transform=`scaleX(${x/100})`,i.st.classList.toggle("low",x<22)),a.ghost)i.op.style.opacity=0;else{let _=e.anims[1].rig.headPos,v=u(_.x,_.y+.46,_.z);i.op.style.transform=`translate3d(${v[0].toFixed(1)}px,${v[1].toFixed(1)}px,0) translate(-50%,-100%)`,i.op.style.opacity=g||!v[2]?0:.85}let S=r.state==="shoot"&&!r.released&&r.t>.06&&!r.fake;o.sh!==S&&(o.sh=S,i.me.classList.toggle("on",S));let w=e.anims[0].rig.headPos,b=u(w.x+0,w.y-.1,w.z);if(S&&(i.mf.style.transform=`scaleY(${Math.min(1,r.t/qs)})`),S||this.gt>0){let _=b[0]+h*.085,v=b[1];i.me.style.transform=`translate3d(${_.toFixed(1)}px,${v.toFixed(1)}px,0) translateY(-50%) skewX(-8deg)`,S&&(i.gr.style.transform=`translate3d(${(_+h*.022).toFixed(1)}px,${(v-h*.04).toFixed(1)}px,0)`)}this.gt>0&&(this.gt-=t,this.gt<=0&&i.gr.classList.remove("on")),this.nt>0&&(this.nt-=t,this.nt<=0&&i.note.classList.remove("on"))}};var Be=D,Nu=(s,t,e)=>s+(t-s)*e,Hp={burst:"Burst",halftone:"Halftone",stripes:"Speed",lines:"Hardwood",smoke:"Smoke",plain:"Clean",court:"Live court",image:"Your image"},Vp=[["#1d7bff","#071a66"],["#ff3b30","#3a0408"],["#ffb400","#7a1d00"],["#22d07a","#03301f"],["#a24bff","#1c0645"],["#ff4f9a","#3b0636"],["#e8ecf4","#6d7688"],["#3a3f4c","#090a0e"],["#19d3e6","#06264a"],["#ff7a3d","#1b1147"]],by={burst:0,halftone:1,stripes:2,lines:3,smoke:4,plain:5,image:6},Ec=class{constructor(t,e){this.view=t,this.stage=e;let n=this.scene=new kn;n.fog=new zi("#000",1e6,2e6),this.O=new Be,this.p=[0,1].map(c=>({pos:new Be,vel:new Be,yaw:0,state:"lobby",t:0,hand:-1,ballPos:new Be,look:new Be(0,1.6,6),dribH:.8,oppDist:9,lobbyMode:c?"cross":"hip",home:new Be(c?-1.24:0,0,c?-1.55:0)}));let i=c=>({value:new bt(c)});this.u={a:i("#1d7bff"),b:i("#071a66"),t:{value:0},k:{value:0},asp:{value:1.78},img:{value:null},ia:{value:1.78},dim:{value:0},cx:{value:.5}},this.back=new Qt(new Ae(2,2),new Le({uniforms:this.u,depthWrite:!1,depthTest:!1,vertexShader:"varying vec2 v; void main(){ v=uv; gl_Position=vec4(position.xy,1.,1.); }",fragmentShader:`varying vec2 v; uniform vec3 a,b; uniform float t,k,asp,ia,dim,cx; uniform sampler2D img;
      float h(vec2 p){ return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453); } float n(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+1.),f.x),f.y); } float fb(vec2 p){ float r=0.,q=.5; for(int i=0;i<5;i++){ r+=q*n(p); p=p*2.03+1.7; q*=.5; } return r; }
      void main(){ vec2 p=vec2((v.x-cx)*asp,v.y-.56); float r=length(p); vec3 c=mix(a*1.25,b,smoothstep(.02,.92,r));
        if(k<.5){ float an=atan(p.y,p.x)+t*.035; float w=.5+.5*sin(an*18.); float ry=smoothstep(.42,.58,w); c=mix(c,mix(a*1.5,b*1.3,smoothstep(.05,.95,r)),ry*.42*smoothstep(.02,.35,r)); vec2 g=(vec2(p.x,p.y)*mat2(.707,-.707,.707,.707))*46.; float d=length(fract(g)-.5); float s=smoothstep(.35,1.05,r)*.42; c=mix(c,b*.55,(1.-smoothstep(s-.05,s+.05,d))*.55); }
        else if(k<1.5){ vec2 g=(p*mat2(.819,-.574,.574,.819))*34.; g.y+=t*.25; vec2 id=floor(g); float d=length(fract(g)-.5); float f=smoothstep(-.45,.6,p.y+p.x*.25+.08*sin(id.x*.4+t)); c=mix(a*1.15,b,smoothstep(-.6,.55,-p.y)); float s=(1.-f)*.62; c=mix(c,b*.6,1.-smoothstep(s-.04,s+.04,d)); }
        else if(k<2.5){ float q=(p.x+p.y*.36)*7.+t*.35; float id=floor(q); float f=fract(q); float hh=h(vec2(id,3.)); float w=step(.5-.45*hh,f); c=mix(b,a,.18+.62*hh*w); float st=step(.965,h(vec2(floor((p.y+.5)*90.),floor(p.x*2.2-t*(1.2+2.*h(vec2(floor((p.y+.5)*90.),1.)))))));  c+=a*st*.35; c*=1.12-.5*r; }
        else if(k<3.5){ float hz=.02; if(p.y<hz){ float z=.34/(hz-p.y+.001); vec2 q=vec2(p.x*z*1.5,z*2.2-t*.25); float pl=floor(q.x*3.2); float tone=.7+.5*h(vec2(pl,floor(q.y*.5+h(vec2(pl,2.))*4.))); float aw=fwidth(q.x*3.2); float gp=smoothstep(0.,.05+aw,min(fract(q.x*3.2),1.-fract(q.x*3.2))); c=mix(b*1.3,a*.62,tone*.7)*mix(.7,1.,gp); float rr=abs(length(vec2(q.x,q.y-floor(0.)-9.+t*.25))-3.); c=mix(c,vec3(1.),(1.-smoothstep(.04,.08+fwidth(rr),rr))*.5); c=mix(c,a*1.2,smoothstep(3.,14.,z)); } else c=mix(a*1.2,b,smoothstep(0.,.62,p.y-hz)); }
        else if(k<4.5){ vec2 q=p*1.7; float f=fb(q+vec2(t*.05,-t*.035)+fb(q*1.4-t*.04)*1.3); c=mix(b,a*1.25,smoothstep(.28,.82,f)); c+=a*.5*pow(f,4.); c*=1.18-.6*r; }
        else if(k<5.5){ c=mix(a*1.2,b,smoothstep(0.,1.05,r)); }
        else { vec2 q=v-.5; if(asp>ia) q.y*=ia/asp; else q.x*=asp/ia; c=pow(texture2D(img,q+.5).rgb,vec3(2.2))*1.15; }
        c*=1.-dim; gl_FragColor=vec4(c,1.); }`})),this.back.frustumCulled=!1,this.back.renderOrder=-10,n.add(this.back);let r=new kn,a=(c,h,u,f,d,m,y="#fff")=>{let g=new Qt(new Ae(c,h),new Kn({color:new bt(y).multiplyScalar(m),side:2}));g.position.set(u,f,d),g.lookAt(0,1,0),r.add(g)};r.background=new bt("#30353f"),a(4,6,-6,4,4,5),a(3,5,6,3,3,3),a(8,3,0,8,0,3.5),a(2,7,-6,3,-5,4),a(2,7,6,3,-5,4),this.env=e.pmrem.fromScene(r,.03,.1,50).texture,n.environment=this.env,n.environmentIntensity=.62,this.key=new Cn("#fff3e4",3.1),this.key.position.set(-3.2,5.2,5),this.key.castShadow=!0;let o=this.key.shadow;o.mapSize.set(2048,2048),Object.assign(o.camera,{left:-2.6,right:2.6,top:2.8,bottom:-1.2,near:1,far:16}),o.bias=-.0012,o.normalBias=.02,o.radius=3,this.rimL=new Cn("#fff",3),this.rimL.position.set(-4,3,-4),this.rimR=new Cn("#fff",3.4),this.rimR.position.set(4,3.4,-4),n.add(this.key,this.rimL,this.rimR,new os("#fff","#223",.5));let l=new De({color:"#000",roughness:.35,transparent:!0,depthWrite:!1});this.du={a:this.u.a,b:this.u.b,tRefl:t.refl.tex,mRefl:t.refl.mat,sRefl:t.refl.size,on:{value:1}},l.onBeforeCompile=c=>{Object.assign(c.uniforms,this.du),c.vertexShader=c.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vW;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vW=(modelMatrix*vec4(position,1.)).xyz;`),c.fragmentShader=c.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vW; uniform vec3 a,b; uniform sampler2D tRefl; uniform mat4 mRefl; uniform vec2 sRefl;`).replace("#include <color_fragment>","float R=length(vW.xz*vec2(1.,1.06)); diffuseColor.rgb=mix(b*.75,a*.55,smoothstep(3.2,.4,R)); float fw=fwidth(R); diffuseColor.a=smoothstep(3.4,1.5,R);").replace("#include <opaque_fragment>",`{ vec4 rc=mRefl*vec4(vW,1.); vec2 uv=rc.xy/rc.w; vec3 vd=normalize(cameraPosition-vW); vec2 px=vec2(5.)/sRefl; vec3 rf=vec3(0.); for(int i=0;i<4;i++){ vec2 o=vec2(i<2?-.7:.8,(i==0||i==2)?-.8:.7); rf+=textureLod(tRefl,uv+px*o,2.2).rgb; } outgoingLight=outgoingLight*.8+rf*.25*(.10+.9*pow(1.-saturate(vd.y),3.))*.62; float ring=1.-smoothstep(.006,.006+fw*1.2,abs(R-1.18)); outgoingLight+=vec3(1.)*ring*.5; }
#include <opaque_fragment>`)},this.disc=new Qt(new Ls(3.5,64).rotateX(-Math.PI/2),l),this.disc.receiveShadow=!0,this.disc.renderOrder=-5,n.add(this.disc),this.ball=new Ur(n),this.spin=new Be,this.bpos=new Be(-.3,1,.1),this.mode="play",this.cat="hair",this.orb=0,this.orbV=0,this.cp=new Be(0,1.3,7),this.ct=new Be(0,1,0),this.fov=30,this.t=0,this.home=this.scene,this.chars=[]}setLooks(t,e,n){this.chars[0]?n!==1&&this.chars[0].setLook(t):(this.chars[0]=new Xi(t,1),this.an0=new _s(this.chars[0])),this.chars[1]?n!==0&&this.chars[1].setLook(Fe[e]):(this.chars[1]=new Xi(Fe[e],1.3),this.an1=new _s(this.chars[1])),this.ball.set(t.ball),this.stage.ball.set(t.ball),this.place()}place(){let t=this.home;for(let i of this.chars)i&&i.group.parent!==t&&t.add(i.group);this.p.forEach((i,r)=>{i.pos.copy(i.home).add(this.O)}),this.an0&&(this.an0.snap(this.p[0]),this.an1.snap(this.p[1]));let e=t!==this.scene,n=this.stage.rim;this.chars.forEach((i,r)=>i&&i.setRim(e?n[0]:r?"#"+this.u.a.value.getHexString():"#ffffff",e?n[1]:r?1.5:1.1))}setBg(t){this.bg=t;let e=t.style==="court";this.u.a.value.set(t.a),this.u.b.value.set(t.b),this.u.k.value=by[t.style]??0,this.rimL.color.set(t.a).lerp(new bt("#fff"),.45),this.rimR.color.copy(this.rimL.color),t.style==="image"&&(t.img&&this.imgSrc!==t.img&&(this.imgSrc=t.img,new ma().load(t.img,n=>{this.u.img.value&&this.u.img.value.dispose(),this.u.img.value=n,this.u.ia.value=n.image.width/n.image.height})),t.img||(this.u.k.value=0)),this.live=e,this.O.set(0,0,e?7.4:0),this.home=e?this.stage.scene:this.scene,this.chars[0]&&this.place()}enter(){this.place(),this.setGrade(),this.fadeIn=1}setGrade(){if(this.live||this.mode==="courts"){this.stage.applyGrade();return}let t=this.view.grade;t.exposure=1,t.contrast=1.05,t.sat=1.08,t.bloom=.55,t.vig=.16,t.tint.setRGB(1,1,1),t.flash=0}setMode(t,e){this.mode=t,e&&(this.cat=e),this.setGrade()}drag(t){this.orbV=0,this.orb-=t*.008,this.idle=0}emote(t){let e=this.p[0];e.state="emote",e.emote=t,e.t=0,this.emT=2.6}update(t){let e=this.t+=t,n=this.view,i=n.cam,r=this.mode==="courts";this.u.t.value=e,this.u.asp.value=i.aspect,n.grade.fade=this.fadeIn=Math.max(0,(this.fadeIn||0)-t*2.2);let a=this.p[0],o=this.p[1];a.t+=t,a.state==="emote"&&(this.emT-=t)<0&&(a.state="lobby");let l=e%17;a.lobbyMode=a.state==="lobby"&&this.mode==="play"&&l>10?"spin":"hip";let c=(b,_,v)=>new Be(b,_,v).add(a.pos),h;if(a.lobbyMode==="spin"){let b=this.chars[0].rig.hand[1];h=new Be().copy(b.wrist),h.y+=.335,h.z+=.01,this.spin.lerp(new Be(0,17,0),.06)}else h=c(-.345+this.an0.s.hx.x,1.015,.1),this.spin.lerp(new Be(0,0,0),.15);a.state==="emote"&&(h=c(-.75,.121,.35)),this.bk=this.bk===void 0?1:Nu(this.bk,1,1-Math.exp(-t*6)),this.lm!==a.lobbyMode+a.state&&(this.lm=a.lobbyMode+a.state,this.bk=0,this.b0=this.bpos.clone()),this.bpos.lerpVectors(this.b0,h,this.bk),this.bk<.98&&(this.bpos.y+=Math.sin(this.bk*Math.PI)*.12),a.ballPos.copy(this.bpos);let u=this.cp.clone();a.look.copy(u),a.look.y=1.6,a.lobbyMode==="spin"&&a.look.lerp(this.bpos,.55),o.look.copy(u),this.an0.update(t,a),this.mode==="play"&&this.an1.update(t,o),this.chars[1].group.visible=this.mode==="play",this.chars[0].group.visible=!r;let f=this.live?this.stage.ball:this.ball,d=!r;(this.live||r)&&this.stage.ball.show(d),f.update(this.bpos,this.spin,t,i,.1),r||(f.light.intensity=this.mode==="locker"&&["body","hair","hat","eyew"].includes(this.cat)?0:f.b.light*.45),this.idle=(this.idle||0)+t,this.mode!=="locker"&&this.idle>1.2&&(this.orb*=Math.exp(-t*3));let m,y,g=30,x=0,S=Math.min(1,i.aspect/1.78);if(r){let b=Math.sin(e*.12)*.6;m=new Be(Math.sin(b)*9.4,2.5+Math.sin(e*.17)*.5,2.4+Math.cos(b)*8.6),y=new Be(-Math.cos(b)*1.7,1.9,1.4+Math.sin(b)*1.7),g=52}else{let b={face:[1.7,1.45,27],head:[1.72,1.6,27],top:[1.32,3.1,27],legs:[.68,3,27],feet:[.2,2,27],full:[.98,5.1,27]},_=this.mode==="locker"?b[{name:"full",outfits:"full",body:"face",hair:"head",hat:"head",eyew:"face",top:"top",bottom:"legs",shoes:"feet",extras:"full",ball:"top"}[this.cat]||"full"]:this.mode==="play"?[1.03,5.7,27]:[1.05,5.4,27];x=this.mode==="locker"?.235:this.mode==="play"?0:.27;let v=this.orb+(this.mode==="locker"?-.12:0),p=_[1]/S;y=new Be(0,_[0],0),m=new Be(Math.sin(v)*p,_[0]+p*.055+(this.cat==="feet"?.3:0),Math.cos(v)*p),this.mode==="locker"&&this.cat==="shoes"&&(m.y+=.55),g=_[2];let M=2*p*Math.tan(g*Math.PI/360)*i.aspect*x,A=Math.cos(v),R=-Math.sin(v);y.x-=A*M,y.z-=R*M,m.x-=A*M,m.z-=R*M,y.add(this.O),m.add(this.O)}this.u.cx.value=Nu(this.u.cx.value,.5+x,1-Math.exp(-t*6));let w=this.lastCourt!==r||this.jump?1:1-Math.exp(-t*7);if(this.jump=!1,this.lastCourt=r,this.cp.lerp(m,w),this.ct.lerp(y,w),this.fov=Nu(this.fov,g,w),i.position.copy(this.cp),i.fov=this.fov,i.updateProjectionMatrix(),i.lookAt(this.ct),this.live||r){this.stage.update(t,this.O.x,this.O.z,.15);let b=this.stage.floor;for(let _=0;_<6;_++)b.blob(_,0,0,1,0);if(!r){let _=this.an0.feet,v=this.an1.feet;b.blob(0,_[0].p.x,_[0].p.z,.24,.6),b.blob(1,_[1].p.x,_[1].p.z,.24,.6),this.mode==="play"&&(b.blob(2,v[0].p.x,v[0].p.z,.24,.6),b.blob(3,v[1].p.x,v[1].p.z,.24,.6))}this.stage.hoop.setClock(0),this.stage.hoop.stepNet(t||.001,null)}this.screen=[0,1].map(b=>{let _=this.chars[b].rig.headPos,v=new Be(_.x,_.y+.42,_.z).project(i);return[(v.x*.5+.5)*innerWidth,(-v.y*.5+.5)*innerHeight]})}render(t){this.live||this.mode==="courts"?this.view.render(this.stage.scene,this.stage.floor.mesh,t):this.view.render(this.scene,this.disc,t)}},Tc=class s{constructor(t,e){this.view=t,this.n=176,this.rt=new Ie(this.n,this.n,{samples:4}),this.scene=new kn,this.scene.environment=e,this.scene.environmentIntensity=1.5;let n=new Cn("#fff",4.6);n.position.set(-2,3,4);let i=new Cn("#fff",7);i.position.set(3,2,-3),n.castShadow=!0,n.shadow.mapSize.set(512,512),Object.assign(n.shadow.camera,{left:-1.4,right:1.4,top:2.2,bottom:-1.2,near:.5,far:12}),n.shadow.bias=-.002,n.shadow.normalBias=.02,this.scene.fog=new zi("#000",1e6,2e6),this.scene.add(n,i,new os("#fff","#889",1.6),new Cn("#fff",0),new Us("#fff",0)),this.cam=new Xe(24,1,.05,20),this.q=[],this.buf=new Uint8Array(this.n*this.n*4),this.cache=new Map,this.cv=document.createElement("canvas"),this.cv.width=this.cv.height=this.n}ask(t,e,n,i){let r=this.cache.get(t);if(r){i.src=r;return}this.q.push({key:t,look:e,cat:n,img:i})}clear(){this.q.length=0}tick(){let t;for(;(t=this.q.shift())&&!t.img.isConnected;);if(!t)return;if(this.char)this.char.setLook(t.look);else{this.char=new Xi(t.look,1.45),this.an=new _s(this.char),this.scene.add(this.char.group),this.pp={pos:new Be,vel:new Be,yaw:0,state:"idle",t:0,hand:-1,ballPos:new Be,look:null,dribH:.8,oppDist:9},this.an.snap(this.pp);for(let y=0;y<80;y++)this.an.update(1/60,this.pp)}let e=this.char.meshes,n={hair:["head","eyes","hair","beard"],hat:["head","eyes","hair","hat"],eyew:["head","eyes","hair","eyew","beard"],top:["top","chain"],bottom:["bottom"],shoes:["shoes"],outfits:null}[t.cat],i={hair:[1.77,.98,.42],hat:[1.775,.98,.42],eyew:[1.76,.8,.3],top:[1.2,1.86,.35],bottom:[.62,1.85,.45],shoes:[.085,.86,.95],outfits:[1.24,3.05,.25]}[t.cat],r={};for(let y in e)r[y]=e[y].visible,n&&!n.includes(y)&&(e[y].visible=!1),t.cat==="shoes"&&y!=="shoes"&&(e[y].visible=!1);let a=i[2];this.cam.position.set(Math.sin(a)*i[1],i[0]+(t.cat==="shoes"?.42:.06*i[1]),Math.cos(a)*i[1]),this.cam.lookAt((t.cat==="shoes",0),i[0],t.cat==="shoes"?.06:0);let o=this.view.r,l=o.getClearColor(new bt),c=o.getClearAlpha();o.setRenderTarget(this.rt),o.setClearColor(0,0),o.clear(),o.shadowMap.needsUpdate=!0,o.render(this.scene,this.cam),o.readRenderTargetPixels(this.rt,0,0,this.n,this.n,this.buf),o.setRenderTarget(null),o.setClearColor(l,c);for(let y in e)e[y].visible=r[y];let h=this.cv.getContext("2d"),u=h.createImageData(this.n,this.n),f=this.n,d=s.G||(s.G=Uint8Array.from({length:256},(y,g)=>Math.min(255,255*Math.pow(g/255,1/2.2)*1.04)));for(let y=0;y<f;y++)for(let g=0;g<f;g++){let x=((f-1-y)*f+g)*4,S=(y*f+g)*4;u.data[S]=d[this.buf[x]],u.data[S+1]=d[this.buf[x+1]],u.data[S+2]=d[this.buf[x+2]],u.data[S+3]=this.buf[x+3]}h.putImageData(u,0,0);let m=this.cv.toDataURL();this.cache.set(t.key,m),this.cache.size>260&&this.cache.delete(this.cache.keys().next().value),t.img.src=m}};var Gr=s=>String(s).replace(/[&<>"]/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[t]),Ac=[["play","Play"],["locker","Locker"],["courts","Courts"],["career","Career"],["settings","Settings"]],My=[["outfits","Outfits"],["name","Identity"],["body","Body"],["hair","Hair"],["hat","Headwear"],["eyew","Eyewear"],["top","Top"],["bottom","Bottoms"],["shoes","Shoes"],["extras","Extras"],["ball","Ball"]],Gp={none:"None",buzz:"Buzz cut",afro:"Afro",curls:"Curls",dreads:"Dreads",braids:"Braids",ponytail:"Ponytail",frohawk:"Frohawk",hightop:"High top",beanie:"Beanie",cap:"Cap",snapback:"Snapback",headband:"Headband",durag:"Durag",skimask:"Ski mask",wrap:"Gloss wrap",goggles:"Goggles",longbraid:"Long braid",cinched:"Cinched",oneup:"One leg up",stack:"Stacked",bones:"Bones",shades:"Shades",glasses:"Glasses",tee:"Tee",jersey:"Jersey",longsleeve:"Long sleeve",hoodie:"Hoodie",shirtless:"Skins",shorts:"Shorts",joggers:"Joggers",highs:"High tops",lows:"Lows",runner:"Runners",solid:"Solid",split:"Split",stripes:"Stripes",camo:"Camo",fade:"Fade",splatter:"Splatter",iso:"ISO",number:"Number",block:"Block",bolt:"Bolt",crown:"Crown"},En=["#101114","#f2f2f2","#c8161d","#1f4fd6","#0f7a4a","#4fd43a","#e9b425","#ff6a1f","#7a35d8","#ff5fa2","#19c3d9","#6b7280","#5a3a22","#0b1b3f"],Wp=[["Red Wrap",{...Fe.me}],["Green Light",{...Fe.hard}],["Bones",{...Fe.medium}],["Night Shift",{...Fe.easy}],["Lab Issue",{...vs.me}],["Crown Heavy",{...vs.hard}],["Rook",{...vs.easy}],["Cold Front",{skin:ri[1],hair:"buzz",hat:"beanie",hatC:"#19c3d9",hatC2:"#ffffff",eyew:"none",top:"hoodie",topC:"#e9edf2",topC2:"#19c3d9",topPat:0,print:"bolt",printC:"#19c3d9",bottom:"joggers",botC:"#aab4c2",botC2:"#ffffff",botPat:0,shoes:"highs",shoeC:"#ffffff",shoeC2:"#19c3d9",soleC:"#e9f8ff",sleeve:0,chain:0,legsleeve:0,bands:0,ball:"ice"}],["Red Beanie",{skin:ri[1],hair:"none",hat:"beanie",hatC:"#d3151d",hatC2:"#ffffff",eyew:"none",top:"longsleeve",topC:"#101114",topC2:"#f2f2f2",topPat:0,print:"iso",printC:"#ffffff",bottom:"shorts",botC:"#101114",botC2:"#f2f2f2",botPat:0,shoes:"highs",shoeC:"#1a1b20",shoeC2:"#d3151d",soleC:"#f2f2f2",sockC:"#d98a2b",sleeve:0,chain:0,legsleeve:0,bands:0,ball:"ember"}],["Boardwalk",{skin:ri[2],hair:"afro",hat:"headband",hatC:"#ff6a1f",hatC2:"#ffffff",eyew:"shades",eyewC:"#111114",top:"jersey",topC:"#ff6a1f",topC2:"#7a35d8",topPat:4,print:"number",printC:"#ffffff",num:33,bottom:"shorts",botC:"#7a35d8",botC2:"#ff6a1f",botPat:0,shoes:"runner",shoeC:"#ffffff",shoeC2:"#ff5fa2",soleC:"#ffd9a0",sockC:"#ffffff",sleeve:0,chain:1,legsleeve:0,bands:1,accC:"#ffffff",accC2:"#ff6a1f",ball:"leather"}],["Ghost",{skin:ri[0],hair:"none",hat:"skimask",hatC:"#f2f2f2",hatC2:"#101114",eyew:"none",top:"tee",topC:"#f2f2f2",topC2:"#101114",topPat:5,print:"none",bottom:"shorts",botC:"#f2f2f2",botC2:"#101114",botPat:5,shoes:"highs",shoeC:"#f2f2f2",shoeC2:"#101114",soleC:"#f2f2f2",sockC:"#f2f2f2",sleeve:1,legsleeve:1,chain:0,bands:0,accC:"#f2f2f2",accC2:"#101114",ball:"void"}],["Woodland",{skin:ri[4],hair:"braids",hat:"none",eyew:"none",beard:1,top:"hoodie",topC:"#4b5a34",topC2:"#23291a",topPat:3,print:"none",bottom:"joggers",botC:"#17181b",botC2:"#4b5a34",botPat:0,shoes:"highs",shoeC:"#c9a86a",shoeC2:"#23291a",soleC:"#5a3a22",sleeve:0,chain:1,legsleeve:0,bands:0,ball:"toxic"}]],Rc=class{constructor(t,e){this.app=e,this.tab="play",this.cat="outfits",this.sub="lobby";let n=this.el=document.createElement("div");n.className="menu",t.appendChild(n),this.ov=document.createElement("div"),this.ov.className="ov",t.appendChild(this.ov),this.fps=document.createElement("div"),this.fps.className="fps",t.appendChild(this.fps),this.fps.style.display=X.set.fps?"":"none";let i=o=>{let l=o.target.closest("[data-a]");if(!l)return;let[c,...h]=l.dataset.a.split(":");this.act(c,h.join(":"),l)};t.addEventListener("click",i),t.addEventListener("pointerover",o=>{let l=o.target.closest("button,[data-a]");l&&l!==this.hv&&e.audio.ui("hover"),this.hv=l}),t.addEventListener("input",o=>{let l=o.target;l.dataset.s&&this.input(l.dataset.s,l)});let r=null,a=document.getElementById("gl");a.addEventListener("pointerdown",o=>{e.mode==="lobby"&&(r=o.clientX,this.mv=0,a.setPointerCapture(o.pointerId))}),a.addEventListener("pointermove",o=>{r!==null&&(e.lobby.drag(o.clientX-r),this.mv+=Math.abs(o.clientX-r),r=o.clientX)}),a.addEventListener("pointerup",()=>{r!==null&&this.mv<4&&this.tab==="play"&&e.lobby.emote(["pump","arms","shimmy","dance"][Math.floor(Math.random()*4)]),r=null}),addEventListener("keydown",o=>{if(o.target.tagName!=="INPUT"&&e.mode==="lobby"&&!this.ov.innerHTML){let l=Ac.findIndex(c=>c[0]===this.tab);o.code==="KeyQ"&&!e.input.capture&&this.go(Ac[(l+4)%5][0]),o.code==="KeyE"&&!e.input.capture&&this.go(Ac[(l+1)%5][0]),o.code==="Enter"&&this.tab==="play"&&this.act("start")}})}show(t){this.el.style.display=t?"":"none",t&&this.render()}go(t){t!==this.tab&&(this.tab=t,this.app.audio.ui(),this.app.lobby.setMode(t,this.cat),this.render(),t==="courts"&&this.app.loadCourt())}render(){let t=ka(),e=this.tab;this.el.className="menu t-"+e,this.el.innerHTML=`<header><div class="logo">ISO</div><nav>${Ac.map(([n,i])=>`<button data-a="tab:${n}" class="${n===e?"on":""}"><span>${i}</span></button>`).join("")}</nav><div class="who"><div class="xp"><b>${Gr(X.look.name)}</b><i><u style="width:${t.x/t.n*100}%"></u></i></div><div class="lv">${t.l}</div><button class="ico" data-a="full" title="Fullscreen"><svg viewBox="0 0 24 24"><path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5" fill="none" stroke="currentColor" stroke-width="2.4"/></svg></button><button class="ico" data-a="quit" title="Quit"><svg viewBox="0 0 24 24"><path d="M5 5l14 14M19 5L5 19" fill="none" stroke="currentColor" stroke-width="2.6"/></svg></button></div></header><main>${this[e]()}</main>`,this.app.thumbs.clear(),e==="locker"&&this.fill()}play(){let t=gi[X.court],e=X.set;return`<section class="ch"><h3>Challenges</h3>${X.ch.map(n=>`<div class="q"><span>${n[2]}</span><em>+${n[3]} XP</em><i><u style="width:${n[4]/n[1]*100}%"></u></i><small>${n[4]} / ${n[1]}</small></div>`).join("")}</section>
    <div class="tag me"><b>${Gr(X.look.name)}</b><small>Ready</small></div><div class="tag op"><b>${Fe[X.diff].name}</b><small class="d-${X.diff}">${Di[X.diff].label} bot</small></div>
    <section class="go"><button class="card" data-a="setup"><img src="img/${X.court}.jpg" alt=""><div><small>${t.name}, ${ni[X.floor].name}</small><b>1V1</b><span>First to ${e.target}${e.clock?`, ${e.clock}s clock`:", no clock"}</span></div><em>Change</em></button>
    <div class="seg diff">${Object.entries(Di).map(([n,i])=>`<button data-a="diff:${n}" class="${n===X.diff?"on":""} d-${n}"><span>${i.label}</span></button>`).join("")}</div><div class="pr"><button class="prac" data-a="practice"><span>Practice</span></button><button class="cta" data-a="start"><span>Play</span></button></div></section><p class="hint">Click your player to celebrate. Drag to rotate.</p>`}locker(){return`<section class="lk"><div class="cats">${My.map(([t,e])=>`<button data-a="cat:${t}" class="${t===this.cat?"on":""}"><span>${e}</span></button>`).join("")}<button class="rnd" data-a="random"><span>Randomize</span></button></div><div class="items">${this.items()}</div></section><p class="hint r">Drag to rotate</p>`}tile(t,e,n,i,r){this.want=this.want||[];let a=i+JSON.stringify(r);return this.want.push([a,r,i]),`<button class="tile ${e?"on":""}" data-a="${t}"><img alt="" data-k="${this.want.length-1}"><span>${n}</span></button>`}sw(t,e,n){return`<div class="row"><h4>${n}</h4><div class="sws">${e.map(i=>`<button class="sw ${X.look[t]===i?"on":""}" style="background:${i}" data-a="col:${t}:${i}"></button>`).join("")}<label class="sw any" title="Custom color"><input type="color" data-s="lookc:${t}" value="${X.look[t]}"></label></div></div>`}chips(t,e,n,i){return`<div class="row"><h4>${n}</h4><div class="chips">${e.map((r,a)=>{let o=i?a:r;return`<button data-a="opt:${t}:${o}" class="${String(X.look[t])===String(o)?"on":""}"><span>${Gp[r]||r}</span></button>`}).join("")}</div></div>`}items(){let t=X.look,e=this.cat,n={...t,print:"none"};this.want=[];let i=(r,a,o,l={})=>`<div class="grid">${a.map(c=>this.tile(`opt:${r}:${c}`,t[r]===c,Gp[c],o,{...n,...l,[r]:c})).join("")}</div>`;return e==="outfits"?`<h2>Outfits</h2><div class="grid big">${Wp.map(([r,a],o)=>this.tile(`preset:${o}`,!1,r,"outfits",{...Fe.me,...a,name:"ISO"})).join("")}</div>`:e==="name"?`<h2>Identity</h2><div class="row"><h4>Player name</h4><input class="txt" maxlength="12" data-s="name" value="${Gr(t.name)}" spellcheck="false"></div><div class="row"><h4>Number</h4><input class="txt sm" maxlength="2" inputmode="numeric" data-s="num" value="${Gr(t.num)}"></div>`:e==="body"?`<h2>Body</h2>${this.sw("skin",ri,"Skin")}${this.sw("eyeC",["#5a3416","#2f1a0c","#3d6a3a","#3a6ea8","#7f8894","#c9971c"],"Eyes")}${this.chips("beard",["Clean","Beard"],"Facial hair",1)}<div class="row"><h4>Build</h4><div class="chips">${[["Slim",-.004],["Regular",0],["Strong",.006]].map(([r,a])=>`<button data-a="opt:bulk:${a}" class="${t.bulk===a?"on":""}"><span>${r}</span></button>`).join("")}</div></div>`:e==="hair"?`<h2>Hair</h2>${i("hair",wn.hair,"hair",{hat:"none",eyew:"none"})}${this.sw("hairC",Oa,"Color")}${this.chips("streak",["Off","On"],"Streak",1)}${this.sw("hairC2",["#d7a45a",...Oa.slice(3)],"Streak color")}`:e==="hat"?`<h2>Headwear</h2>${i("hat",wn.hat,"hat")}${this.sw("hatC",En,"Main color")}${this.sw("hatC2",En,"Detail color")}`:e==="eyew"?`<h2>Eyewear</h2>${i("eyew",wn.eyew,"eyew",{hat:"none"})}${this.sw("eyewC",En,"Color")}`:e==="top"?`<h2>Top</h2>${i("top",wn.top.filter(r=>r!=="shirtless"),"top")}${this.chips("top",["shirtless"],"")}${this.chips("topPat",wn.pat,"Pattern",1)}${this.sw("topC",En,"Main color")}${this.sw("topC2",En,"Second color")}${this.chips("print",wn.print,"Print")}${this.sw("printC",En,"Print color")}`:e==="bottom"?`<h2>Bottoms</h2>${i("bottom",wn.bottom,"bottom")}${this.chips("botPat",wn.pat,"Pattern",1)}${this.sw("botC",En,"Main color")}${this.sw("botC2",En,"Second color")}`:e==="shoes"?`<h2>Shoes</h2>${i("shoes",wn.shoes,"shoes")}${this.sw("shoeC",En,"Upper")}${this.sw("shoeC2",En,"Accent")}${this.sw("soleC",En,"Sole and laces")}${this.sw("sockC",En,"Socks")}`:e==="extras"?`<h2>Extras</h2>${[["sleeve","Arm sleeve"],["bands","Wristbands"],["legsleeve","Leg sleeve"],["chain","Chain"]].map(([r,a])=>this.chips(r,["Off","On"],a,1)).join("")}${this.sw("accC",En,"Color")}${this.sw("accC2",En,"Trim")}`:`<h2>Ball</h2><div class="balls">${wn.ball.map(r=>{let a=nc[r];return`<button class="${t.ball===r?"on":""}" data-a="opt:ball:${r}"><i style="background:radial-gradient(circle at 34% 30%, #fff8, transparent 42%),${a.split?`linear-gradient(90deg,${a.base} 50%,${a.split} 50%)`:a.base};${a.g||a.seamGlow?`box-shadow:0 0 1.6rem ${a.glow}`:""}"><svg viewBox="0 0 24 24"><path d="M12 0v24M0 12h24M4 3.4c4.6 4.6 4.6 12.6 0 17.2M20 3.4c-4.6 4.6-4.6 12.6 0 17.2" fill="none" stroke="${a.seam}" stroke-width="1"/></svg></i><span>${a.name}</span></button>`}).join("")}</div>`}fill(){this.el.querySelectorAll("img[data-k]").forEach(t=>{let e=this.want[+t.dataset.k];this.app.thumbs.ask(e[0],e[1],e[2],t)})}refreshItems(){let t=this.el.querySelector(".items");if(!t)return;let e=t.scrollTop;this.app.thumbs.clear(),t.innerHTML=this.items(),t.scrollTop=e,this.fill()}courts(){return`<section class="ct"><h2>Venue</h2><div class="vens">${Object.entries(gi).map(([t,e])=>`<button data-a="court:${t}" class="${t===X.court?"on":""}"><img src="img/${t}.jpg" alt=""><div><b>${e.name}</b><small>${e.sub}</small></div></button>`).join("")}</div><h2>Floor</h2><div class="flrs">${Object.entries(ni).map(([t,e])=>`<button data-a="floor:${t}" class="${t===X.floor?"on":""}"><i style="--a:${e.a};--k:${e.key};--l:${e.line};--b:${e.b}"><svg viewBox="0 0 60 40" preserveAspectRatio="xMidYMid slice"><rect width="60" height="40" fill="${e.b}"/><path d="M6 0h48v10a24 24 0 0 1-48 0z" fill="${e.a}"/><rect x="21" width="18" height="21" fill="${e.key}"/><path d="M6 0v10a24 24 0 0 0 48 0V0M21 0v21h18V0M23.500 21a6.500 6.500 0 0 0 13 0" fill="none" stroke="${e.line}" stroke-width="1.1"/></svg></i><span>${e.name}</span></button>`).join("")}</div></section>`}career(){let t=X.stats,e=(i,r)=>r?Math.round(i/r*100)+"%":"0%",n=(i,r)=>`<div><b>${r}</b><span>${i}</span></div>`;return`<section class="car"><h2>Career</h2><div class="nums">${n("Games",t.games)}${n("Win rate",e(t.wins,t.games))}${n("Win streak",t.streak)}${n("Best streak",t.best)}${n("Points",t.pts)}${n("Field goals",e(t.fgm,t.fga))}${n("From deep",e(t.tpm,t.tpa))}${n("Perfect releases",t.perfect)}${n("Ankles broken",t.ankles)}${n("Dunks",t.dunk)}${n("Blocks",t.blk)}${n("Steals",t.stl)}</div><h2>Record by bot</h2><table>${Object.entries(Di).map(([i,r])=>`<tr><td class="d-${i}">${r.label}</td><td>${Fe[i].name}</td><td>${t.w[i]} W</td><td>${t.l[i]} L</td></tr>`).join("")}</table></section>`}settings(t){let e=X.set,n=t?this.sub==="lobby"?"video":this.sub:this.sub,i=[["lobby","Lobby"],["video","Video"],["audio","Audio"],["game","Game"],["controls","Controls"]].filter(h=>!t||h[0]!=="lobby"),r=(h,u,f=e[h])=>`<div class="seg">${u.map(([d,m])=>`<button data-a="set:${h}:${d}" class="${String(f)===String(d)?"on":""}"><span>${m}</span></button>`).join("")}</div>`,a=h=>r(h,[[!0,"On"],[!1,"Off"]]),o=(h,u,f="")=>`<div class="sr"><label>${h}${f?`<small>${f}</small>`:""}</label>${u}</div>`,l=(h,u,f,d,m)=>`<div class="sl"><input type="range" min="${u}" max="${f}" step="${d}" value="${e[h]}" data-s="set:${h}"><output>${m(e[h])}</output></div>`;this.fm={master:h=>Math.round(h*100)+"%",sfx:h=>Math.round(h*100)+"%",music:h=>Math.round(h*100)+"%",fov:h=>h+"\xB0",camDist:h=>Math.round(h*100)+"%"};let c="";return n==="lobby"&&(c=`<h4>Background</h4><div class="bgs">${Object.entries(Hp).map(([h,u])=>`<button data-a="bg:${h}" class="${X.bg.style===h?"on":""}"><i class="bg-${h}" style="--a:${X.bg.a};--b:${X.bg.b}${h==="image"&&X.bg.img?`;background-image:url(${X.bg.img})`:h==="court"?`;background-image:url(img/${X.court}.jpg)`:""}"></i><span>${u}</span></button>`).join("")}</div><h4>Color sets</h4><div class="sets">${Vp.map(([h,u])=>`<button data-a="bgset:${h}:${u}" class="${X.bg.a===h&&X.bg.b===u?"on":""}" style="background:linear-gradient(135deg,${h} 50%,${u} 50%)"></button>`).join("")}</div>${o("Center color",`<input type="color" data-s="bga" value="${X.bg.a}">`)}${o("Edge color",`<input type="color" data-s="bgb" value="${X.bg.b}">`)}${o("Your image",'<label class="btn"><span>Choose file</span><input type="file" accept="image/*" data-s="bgimg" hidden></label>',"Use any picture from your PC")}`),n==="video"&&(c=o("Quality",r("quality",[["low","Low"],["medium","Medium"],["high","High"],["ultra","Ultra"]]))+o("Hold 60 FPS",a("dyn"),"Lowers internal resolution before it ever drops frames")+o("FPS counter",a("fps"))+o("Field of view",l("fov",44,64,1,this.fm.fov))+o("Camera distance",l("camDist",.8,1.4,.05,this.fm.camDist))+o("Camera shake",a("shake"))),n==="audio"&&(c=o("Master",l("master",0,1,.05,this.fm.master))+o("Effects",l("sfx",0,1,.05,this.fm.sfx))+o("Lobby music",l("music",0,1,.05,this.fm.music))),n==="game"&&(c=(t?'<p class="nt">Rule changes apply from the next game.</p>':"")+o("Play to",r("target",[[7,"7"],[11,"11"],[15,"15"],[21,"21"]]))+o("Shot clock",r("clock",[[0,"Off"],[10,"10"],[14,"14"],[24,"24"]]))+o("Scoring",r("two",[[!0,"1 and 2"],[!1,"2 and 3"]]))+o("Make it, take it",a("makeIt"),"Keep the ball when you score")+o("Clear the ball",a("clear"),"Take rebounds back behind the arc")+o("Control hints",a("hints"))),n==="controls"&&(c=`<div class="binds">${fp.map(([h,u])=>`<div class="sr"><label>${u}</label><button class="kb" data-a="bind:${h}">${Gr(fc(this.app.input.b[h]))}</button></div>`).join("")}</div><p class="nt">Gamepad works too. Left stick moves, X shoots or steals, Y jumps, right stick dribbles, RT sprints.</p><button class="btn" data-a="binddef"><span>Reset controls</span></button>`),`<section class="set"><div class="stabs">${i.map(([h,u])=>`<button data-a="sub:${h}" class="${h===n?"on":""}"><span>${u}</span></button>`).join("")}</div><div class="sbody">${c}</div></section>`}setup(){let t=X.set,e=(n,i)=>`<div class="seg">${i.map(([r,a])=>`<button data-a="set:${n}:${r}" class="${String(t[n])===String(r)?"on":""}"><span>${a}</span></button>`).join("")}</div>`;this.ov.innerHTML=`<div class="box su"><h2>Match setup</h2><div class="vens sm">${Object.entries(gi).map(([n,i])=>`<button data-a="court:${n}" class="${n===X.court?"on":""}"><img src="img/${n}.jpg" alt=""><div><b>${i.name}</b></div></button>`).join("")}</div><div class="sr"><label>Floor</label><div class="fl2">${Object.entries(ni).map(([n,i])=>`<button title="${i.name}" data-a="floor:${n}" class="${n===X.floor?"on":""}" style="background:linear-gradient(135deg,${i.a} 0 46%,${i.line} 46% 54%,${i.key} 54%)"></button>`).join("")}</div></div><div class="sr"><label>Opponent</label><div class="seg">${Object.entries(Di).map(([n,i])=>`<button data-a="diff:${n}" class="${n===X.diff?"on":""}"><span>${i.label}</span></button>`).join("")}</div></div><div class="sr"><label>Play to</label>${e("target",[[7,"7"],[11,"11"],[15,"15"],[21,"21"]])}</div><div class="sr"><label>Shot clock</label>${e("clock",[[0,"Off"],[10,"10"],[14,"14"],[24,"24"]])}</div><div class="bt"><button class="btn" data-a="close"><span>Done</span></button><button class="cta s" data-a="start"><span>Play</span></button></div></div>`,this.ovk="setup"}pause(){this.ovk="pause",this.ov.innerHTML='<div class="box pz"><h2>Paused</h2><button class="btn w" data-a="resume"><span>Resume</span></button><button class="btn w" data-a="restart"><span>Restart</span></button><button class="btn w" data-a="gset"><span>Settings</span></button><button class="btn w" data-a="leave"><span>Leave game</span></button></div>'}gset(){this.ovk="gset",this.ov.innerHTML=`<div class="box gs"><h2>Settings</h2>${this.settings(!0)}<div class="bt"><button class="btn" data-a="pauseback"><span>Back</span></button></div></div>`}result(t,e){this.ovk="result";let n=t.me,i=t.opp,r=(l,c)=>c?Math.round(l/c*100)+"%":"0%",a=ka(),o=(l,c,h)=>`<tr><td>${c}</td><th>${l}</th><td>${h}</td></tr>`;this.ov.innerHTML=`<div class="res ${t.win?"w":"l"}"><h1>${t.win?"Victory":"Defeat"}</h1><div class="fs"><span>${Gr(X.look.name)}</span><b>${t.score[0]}</b><i></i><b>${t.score[1]}</b><span>${Fe[X.diff].name}</span></div><table>${o("Field goals",`${n.fgm}/${n.fga} (${r(n.fgm,n.fga)})`,`${i.fgm}/${i.fga} (${r(i.fgm,i.fga)})`)}${o("From deep",`${n.tpm}/${n.tpa}`,`${i.tpm}/${i.tpa}`)}${o("Perfect releases",n.perfect,i.perfect)}${o("Ankles broken",n.ankles,i.ankles)}${o("Dunks",n.dunk,i.dunk)}${o("Blocks",n.blk,i.blk)}${o("Steals",n.stl,i.stl)}${o("Rebounds",n.reb,i.reb)}</table><div class="xpb"><em>+${e.xp} XP</em><i><u style="width:${a.x/a.n*100}%"></u></i><small>Level ${a.l}</small></div>${e.done.map(l=>`<p class="dn">Challenge done: ${l}</p>`).join("")}<div class="bt"><button class="btn" data-a="leave"><span>Lobby</span></button><button class="cta s" data-a="restart"><span>Rematch</span></button></div></div>`}close(){this.ov.innerHTML="",this.ovk=null}re(){if(this.ovk==="setup"&&this.setup(),this.ovk==="gset"&&this.gset(),this.app.mode==="lobby"){let t=this.el.querySelector(".sbody,.ct,.items"),e=t?t.scrollTop:0;this.render();let n=this.el.querySelector(".sbody,.ct,.items");n&&(n.scrollTop=e)}}look(t){this.app.lobby.setLooks(X.look,X.diff,0),on(),this.refreshItems();let e=this.el.querySelector(".xp b");e&&(e.textContent=X.look.name)}act(t,e,n){let i=this.app;switch(["start","practice","restart"].includes(t)||i.audio.ui(["close","leave","pauseback","quit"].includes(t)?"back":"click"),t){case"tab":this.go(e);break;case"cat":this.cat=e,i.lobby.setMode("locker",e),this.render();break;case"sub":this.sub=e,this.re();break;case"diff":X.diff=e,on(),i.lobby.setLooks(X.look,e,1),this.re();break;case"setup":this.setup();break;case"close":this.close(),this.render();break;case"court":X.court=e,X.lastC!==e&&(X.floor=gi[e].floor,X.lastC=e),on(),i.loadCourt(),this.re();break;case"floor":X.floor=e,on(),i.loadCourt(),this.re();break;case"opt":{let r=e.indexOf(":"),a=e.slice(0,r),o=e.slice(r+1);["topPat","botPat","beard","sleeve","bands","legsleeve","chain","bulk","streak"].includes(a)&&(o=+o),X.look[a]=o,a==="top"&&n&&n.closest(".chips")&&this._was,this.look();break}case"col":{let r=e.indexOf(":");X.look[e.slice(0,r)]=e.slice(r+1),this.look();break}case"preset":{let r=X.look.name,a=X.look.num,o=Wp[+e][1];X.look={...Fe.me,...o,name:r,num:a},this.look();break}case"random":{let r=c=>c[Math.floor(Math.random()*c.length)],a=r(En),o=r(En.filter(c=>c!==a)),l=r(["#101114","#f2f2f2",a]);Object.assign(X.look,{skin:r(ri),hair:r(wn.hair),hairC:Math.random()<.7?Oa[0]:r(Oa),beard:Math.random()<.25?1:0,hat:Math.random()<.5?"none":r(wn.hat),hatC:o,hatC2:l,eyew:Math.random()<.75?"none":r(wn.eyew),top:r(["tee","tee","jersey","longsleeve","hoodie"]),topC:a,topC2:o,topPat:Math.random()<.55?0:1+Math.floor(Math.random()*5),print:r(wn.print),printC:o,streak:Math.random()<.2?1:0,bottom:r(["shorts","shorts","cinched","oneup","joggers"]),botC:r([a,l,o]),botC2:o,botPat:Math.random()<.8?0:3,shoes:r(wn.shoes),shoeC:l,shoeC2:o,soleC:r(["#ffffff","#f2f2f2",o]),sockC:r(["#f4f4f4","#101114"]),sleeve:Math.random()<.35?1:0,bands:Math.random()<.3?1:0,chain:Math.random()<.3?1:0,legsleeve:Math.random()<.2?1:0,accC:l,accC2:o}),this.look();break}case"set":{let r=e.indexOf(":"),a=e.slice(0,r),o=e.slice(r+1);o=o==="true"?!0:o==="false"?!1:isNaN(+o)?o:+o,X.set[a]=o,on(),i.apply(a),this.re();break}case"bg":X.bg.style=e,on(),i.lobby.setBg(X.bg),i.lobby.setGrade(),i.lobby.jump=!0,i.loadCourt(),this.re(),e==="image"&&!X.bg.img&&this.el.querySelector("[data-s=bgimg]").click();break;case"bgset":{let[r,a]=e.split(":");X.bg.a=r,X.bg.b=a,on(),i.lobby.setBg(X.bg),this.re();break}case"bind":n.textContent="Press a key",n.classList.add("cap"),i.input.capture=r=>{if(r){let a={shoot:"block",block:"shoot",between:"steal",steal:"between"};for(let o in i.input.b)i.input.b[o]===r&&o!==e&&o!==a[e]&&(i.input.b[o]=i.input.b[e]);i.input.b[e]=r,X.binds={...i.input.b},on()}this.re()};break;case"binddef":i.input.b={...fu},X.binds={},on(),this.re();break;case"start":i.audio.ui("play"),this.close(),i.play(!1);break;case"practice":i.audio.ui("play"),this.close(),i.play(!0);break;case"restart":i.audio.ui("play"),this.close(),i.play(i.game.o&&i.game.o.practice);break;case"resume":i.resume();break;case"gset":this.gset();break;case"pauseback":this.pause();break;case"leave":this.close(),i.toLobby();break;case"full":i.full();break;case"quit":this.ovk="quit",this.ov.innerHTML='<div class="box pz"><h2>Quit the game?</h2><button class="btn w" data-a="exit"><span>Quit</span></button><button class="btn w" data-a="close"><span>Stay</span></button></div>';break;case"exit":window.close();break}}input(t,e){let n=this.app,[i,r]=t.split(":");if(i==="set")X.set[r]=+e.value,e.nextElementSibling.textContent=this.fm[r](X.set[r]),on(),n.apply(r);else if(i==="lookc")X.look[r]=e.value,n.lobby.setLooks(X.look,X.diff,0),clearTimeout(this.ct),this.ct=setTimeout(on,300);else if(i==="bga"||i==="bgb")X.bg[i[2]]=e.value,n.lobby.setBg(X.bg),clearTimeout(this.ct),this.ct=setTimeout(on,300);else if(i==="name")X.look.name=e.value.toUpperCase().slice(0,12)||"PLAYER 1",clearTimeout(this.ct),this.ct=setTimeout(()=>{n.lobby.setLooks(X.look,X.diff,0),on(),this.el.querySelector(".xp b").textContent=X.look.name},250);else if(i==="num")X.look.num=e.value.replace(/\D/g,"").slice(0,2)||"0",clearTimeout(this.ct),this.ct=setTimeout(()=>{n.lobby.setLooks(X.look,X.diff,0),on()},250);else if(i==="bgimg"&&e.files[0]){let a=new Image,o=URL.createObjectURL(e.files[0]);a.onload=()=>{let l=Math.min(1,2560/a.width),c=document.createElement("canvas");c.width=a.width*l,c.height=a.height*l,c.getContext("2d").drawImage(a,0,0,c.width,c.height),URL.revokeObjectURL(o),X.bg.style="image";let h=.86;for(X.bg.img=c.toDataURL("image/jpeg",h);!on()&&h>.3;)h-=.15,X.bg.img=c.toDataURL("image/jpeg",h);n.lobby.setBg(X.bg),this.re()},a.src=o}}frame(){if(this.app.mode!=="lobby"||this.tab!=="play")return;let t=this.app.lobby.screen;if(!t)return;let e=this.el.querySelector(".tag.me"),n=this.el.querySelector(".tag.op");e&&(e.style.transform=`translate3d(${t[0][0].toFixed(1)}px,${t[0][1].toFixed(1)}px,0) translate(-50%,-100%)`),n&&(n.style.transform=`translate3d(${t[1][0].toFixed(1)}px,${t[1][1].toFixed(1)}px,0) translate(-50%,-100%)`)}};var qp=document.getElementById("ui"),Uu=document.getElementById("boot"),Sy=document.getElementById("bar"),Xp=()=>new Promise(s=>{let t=setTimeout(s,90);requestAnimationFrame(()=>{clearTimeout(t),setTimeout(s,0)})}),It={mode:"boot"};async function wy(){let s=async b=>{Sy.style.transform=`scaleX(${b})`,await Xp()};await s(.05),await Promise.all(["italic 900","italic 800","italic 600","600"].map(b=>document.fonts.load(b+' 40px "Barlow Condensed"',"A\u0416"))),await s(.12);let t=It.view=new Jl(document.getElementById("gl"));t.dyn=X.set.dyn,t.setQuality(X.set.quality),await s(.2);let e=It.stage=new cc(t);t.onQuality=b=>{e.setShadow(b.shadow)},await e.prepare(X.court,X.floor),await s(.4);let n=It.audio=new hc;n.setVol({master:X.set.master,sfx:X.set.sfx,music:X.set.music});let i=It.input=new uc(X.binds),r=It.lobby=new Ec(t,e);await s(.55),r.setBg(X.bg),r.setLooks(X.look,X.diff),await s(.62);{let b=r.chars[0].meshes.body;await e.warmOutfits(b.geometry,b.skeleton)}await s(.78),await e.compile(null,r.scene),await s(.84),It.thumbs=new Tc(t,r.env);let a=It.hud=new wc(qp),o=It.game=new Mc(t,e,n,a,i),l=It.ui=new Rc(qp,It),c=document.getElementById("veil"),h=b=>new Promise(_=>setTimeout(_,b)),u=b=>String(b).replace(/[<>&"]/g,""),f=async b=>{c.className=b?"m":"",c.innerHTML=b?`<img src="img/${X.court}.jpg" alt=""><div><small>${u(b)}</small><b>${gi[X.court].name}</b><span>${ni[X.floor].name} floor</span></div><i></i>`:"<i></i>",c.offsetWidth,c.classList.add("on"),await h(180)},d=()=>e.cur&&e.cur.key===X.court&&e.cur.fid===X.floor;It.loadCourt=async()=>{if(!(!(r.live||r.mode==="courts")||It.busy||It.mode!=="lobby")){if(!d()){It.busy=!0;let _=!e.cache.has(X.court);try{for(_&&await f(),It.hold=_;!d();)await e.prepare(X.court,X.floor);_&&e.draw()}finally{It.hold=It.busy=!1,c.classList.remove("on")}}r.live&&r.place(),e.applyGrade()}},It.apply=b=>{["master","sfx","music"].includes(b)&&n.setVol({[b]:X.set[b]}),b==="quality"&&t.setQuality(X.set.quality),b==="dyn"&&(t.dyn=X.set.dyn,t.scale=1,t.cap=1,t.resize()),b==="fps"&&(l.fps.style.display=X.set.fps?"":"none"),b==="hints"&&o.on&&(a.last.off=void 0)},It.play=async b=>{if(!It.busy){It.busy=!0,await f(b?"Practice":`${X.look.name} vs ${Fe[X.diff].name}`),It.hold=!0;try{await e.prepare(X.court,X.floor),It.start(b),await e.compile(),o.update(1/60),e.draw(),e.draw(),await h(120)}finally{It.hold=It.busy=!1}c.classList.remove("on"),document.hasFocus()||It.blur()}},It.start=b=>{It.mode="game",l.show(!1),r.chars.forEach(v=>v.group.removeFromParent());let _=X.set;e.ball.show(!0),o.start({court:X.court,floor:X.floor,diff:X.diff,look:X.look,target:_.target,clock:_.clock,makeIt:_.makeIt,clear:_.clear,two:_.two,practice:b,settings:_}),e.applyGrade(),document.body.classList.add("ingame")},It.toLobby=()=>{o.stop(),It.mode="lobby",document.body.classList.remove("ingame"),n.ambience(null),n.music(!0),r.setLooks(X.look,X.diff),r.setMode(l.tab,l.cat),r.enter(),r.jump=!0,l.show(!0)},It.blur=()=>{It.test||It.pause()},It.pause=()=>{!It.busy&&o.on&&!o.paused&&o.m.phase!=="over"&&(o.paused=!0,i.enabled=!1,i.clear(),a.show(!1),l.pause(),n.ui("back"))},It.resume=()=>{l.close(),o.paused=!1,i.enabled=!0,a.show(!0)},i.onPause=()=>{if(It.mode!=="game"){l.ovk&&(l.close(),l.render());return}o.paused?l.ovk==="gset"?l.pause():It.resume():It.pause()},It.full=()=>{document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen().catch(()=>{})},addEventListener("keydown",b=>{b.code==="F11"&&(b.preventDefault(),It.full())}),addEventListener("blur",()=>It.blur()),o.onEnd=b=>{let _=kp(b,o.o.diff);a.show(!0),setTimeout(()=>{It.mode==="game"&&o.m&&o.m.phase==="over"&&l.result(b,_)},1500)};let m=()=>{n.start(),It.mode==="lobby"&&n.music(!0)};addEventListener("pointerdown",m),addEventListener("keydown",m);try{n.start()}catch(b){console.warn(b)}It.toLobby(),r.update(.016),r.render(.016),await s(.92),r.live&&e.draw();for(let b=0;b<3;b++)r.update(.016),r.render(.016),await Xp();await s(1),Uu.classList.add("off"),setTimeout(()=>Uu.remove(),600);let y=performance.now(),g=0,x=0,S=0;It.fps=60,It.auto=!0,It.frame=(b,_)=>{It.hold||(It.mode==="game"?(o.update(b),t.render(e.scene,e.floor.mesh,b)):(r.update(b),r.render(b),l.frame(),It.thumbs.tick()),_&&t.adapt(_))};let w=b=>{if(requestAnimationFrame(w),!It.auto)return;let _=b-y;y=b;let v=Math.min(.05,Math.max(.001,_/1e3));It.frame(v,_),g+=_,x++,S=Math.max(S,_),g>500&&(It.fps=x/g*1e3,It.worst=S,X.set.fps&&(l.fps.innerHTML=`<b>${Math.round(It.fps)}</b> FPS <span>${t.rw}x${t.rh}</span>`),g=x=S=0)};requestAnimationFrame(w)}window.ISO={app:It,S:X,LOOKS:Fe};wy().catch(s=>{console.error(s),Uu.innerHTML=`<div class="err"><b>ISO could not start</b><p>${String(s.message||s)}</p><p>Check that your graphics driver is up to date and hardware acceleration is on.</p></div>`});})();
