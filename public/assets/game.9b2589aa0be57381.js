(()=>{/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var vp=0,Jf=1,_p=2;var Kf=1,cc=2,zn=3,ss=0,Ai=1,De=2,cs=0,or=1,zs=2,$f=3,tu=4,Ap=5,Rs=100,Mp=101,wp=102,bp=103,Sp=104,Tp=200,Ep=201,Cp=202,Dp=203,Nl=204,Ul=205,Rp=206,Ip=207,Lp=208,Pp=209,Np=210,Up=211,kp=212,Op=213,Fp=214,hc=0,fc=1,uc=2,rs=3,dc=4,pc=5,mc=6,gc=7,eu=0,zp=1,Bp=2,hs=0,Vp=1,Hp=2,Gp=3,xc=4,Wp=5,qp=6,Xp=7;var iu=300,hr=301,fr=302,fo=303,yc=304,ur=306,si=1e3,Cs=1001,kl=1002,ji=1003,Yp=1004;var ya=1005;var Qe=1006,vc=1007;var Zi=1008;var mi=1009,nu=1010,su=1011,uo=1012,_c=1013,fs=1014,cn=1015,Ii=1016,Ac=1017,Mc=1018,po=1020,ru=35902,ou=35899,au=1021,lu=1022,pi=1023,eo=1026,mo=1027,wc=1028,va=1029,us=1030,bc=1031;var Sc=1033,_a=33776,Aa=33777,Ma=33778,wa=33779,Tc=35840,Ec=35841,Cc=35842,Dc=35843,Rc=36196,Ic=37492,Lc=37496,Pc=37808,Nc=37809,Uc=37810,kc=37811,Oc=37812,Fc=37813,zc=37814,Bc=37815,Vc=37816,Hc=37817,Gc=37818,Wc=37819,qc=37820,Xc=37821,Yc=36492,Qc=36494,jc=36495,Zc=36283,Jc=36284,Kc=36285,$c=36286;var Qo=2300,Ol=2301,Pl=2302,Hf=2400,Gf=2401,Wf=2402;var Qp=3200,jp=3201;var cu=0,Zp=1,ds="",oi="srgb",os="srgb-linear",jo="linear",Le="srgb";var rr=7680;var qf=519,Jp=512,Kp=513,$p=514,hu=515,tm=516,em=517,im=518,nm=519,Fl=35044,In=35048;var fu="300 es",Qi=2e3,Zo=2001;var as=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let n=i[t];if(n!==void 0){let r=n.indexOf(e);r!==-1&&n.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let n=i.slice(0);for(let r=0,o=n.length;r<o;r++)n[r].call(this,t);t.target=null}}},Ti=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var hf=Math.PI/180,zl=180/Math.PI;function Ds(){let s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Ti[s&255]+Ti[s>>8&255]+Ti[s>>16&255]+Ti[s>>24&255]+"-"+Ti[t&255]+Ti[t>>8&255]+"-"+Ti[t>>16&15|64]+Ti[t>>24&255]+"-"+Ti[e&63|128]+Ti[e>>8&255]+"-"+Ti[e>>16&255]+Ti[e>>24&255]+Ti[i&255]+Ti[i>>8&255]+Ti[i>>16&255]+Ti[i>>24&255]).toLowerCase()}function ge(s,t,e){return Math.max(t,Math.min(e,s))}function Wg(s,t){return(s%t+t)%t}function ff(s,t,e){return(1-e)*s+e*t}function On(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function Ne(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}var ie=class s{constructor(t=0,e=0){s.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,n=t.elements;return this.x=n[0]*e+n[3]*i+n[6],this.y=n[1]*e+n[4]*i+n[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ge(this.x,t.x,e.x),this.y=ge(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ge(this.x,t,e),this.y=ge(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ge(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(ge(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),n=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*n+t.x,this.y=r*n+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Dn=class{constructor(t=0,e=0,i=0,n=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=n}static slerpFlat(t,e,i,n,r,o,a){let c=i[n+0],l=i[n+1],h=i[n+2],f=i[n+3],u=r[o+0],d=r[o+1],p=r[o+2],x=r[o+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=f;return}if(a===1){t[e+0]=u,t[e+1]=d,t[e+2]=p,t[e+3]=x;return}if(f!==x||c!==u||l!==d||h!==p){let m=1-a,g=c*u+l*d+h*p+f*x,y=g>=0?1:-1,A=1-g*g;if(A>Number.EPSILON){let M=Math.sqrt(A),b=Math.atan2(M,g*y);m=Math.sin(m*b)/M,a=Math.sin(a*b)/M}let _=a*y;if(c=c*m+u*_,l=l*m+d*_,h=h*m+p*_,f=f*m+x*_,m===1-a){let M=1/Math.sqrt(c*c+l*l+h*h+f*f);c*=M,l*=M,h*=M,f*=M}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,i,n,r,o){let a=i[n],c=i[n+1],l=i[n+2],h=i[n+3],f=r[o],u=r[o+1],d=r[o+2],p=r[o+3];return t[e]=a*p+h*f+c*d-l*u,t[e+1]=c*p+h*u+l*f-a*d,t[e+2]=l*p+h*d+a*u-c*f,t[e+3]=h*p-a*f-c*u-l*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,n){return this._x=t,this._y=e,this._z=i,this._w=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,n=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(i/2),h=a(n/2),f=a(r/2),u=c(i/2),d=c(n/2),p=c(r/2);switch(o){case"XYZ":this._x=u*h*f+l*d*p,this._y=l*d*f-u*h*p,this._z=l*h*p+u*d*f,this._w=l*h*f-u*d*p;break;case"YXZ":this._x=u*h*f+l*d*p,this._y=l*d*f-u*h*p,this._z=l*h*p-u*d*f,this._w=l*h*f+u*d*p;break;case"ZXY":this._x=u*h*f-l*d*p,this._y=l*d*f+u*h*p,this._z=l*h*p+u*d*f,this._w=l*h*f-u*d*p;break;case"ZYX":this._x=u*h*f-l*d*p,this._y=l*d*f+u*h*p,this._z=l*h*p-u*d*f,this._w=l*h*f+u*d*p;break;case"YZX":this._x=u*h*f+l*d*p,this._y=l*d*f+u*h*p,this._z=l*h*p-u*d*f,this._w=l*h*f-u*d*p;break;case"XZY":this._x=u*h*f-l*d*p,this._y=l*d*f-u*h*p,this._z=l*h*p+u*d*f,this._w=l*h*f+u*d*p;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,n=Math.sin(i);return this._x=t.x*n,this._y=t.y*n,this._z=t.z*n,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],n=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],h=e[6],f=e[10],u=i+a+f;if(u>0){let d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(h-c)*d,this._y=(r-l)*d,this._z=(o-n)*d}else if(i>a&&i>f){let d=2*Math.sqrt(1+i-a-f);this._w=(h-c)/d,this._x=.25*d,this._y=(n+o)/d,this._z=(r+l)/d}else if(a>f){let d=2*Math.sqrt(1+a-i-f);this._w=(r-l)/d,this._x=(n+o)/d,this._y=.25*d,this._z=(c+h)/d}else{let d=2*Math.sqrt(1+f-i-a);this._w=(o-n)/d,this._x=(r+l)/d,this._y=(c+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ge(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let n=Math.min(1,e/i);return this.slerp(t,n),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,n=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,h=e._w;return this._x=i*h+o*a+n*l-r*c,this._y=n*h+o*c+r*a-i*l,this._z=r*h+o*l+i*c-n*a,this._w=o*h-i*a-n*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let i=this._x,n=this._y,r=this._z,o=this._w,a=o*t._w+i*t._x+n*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=i,this._y=n,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let d=1-e;return this._w=d*o+e*this._w,this._x=d*i+e*this._x,this._y=d*n+e*this._y,this._z=d*r+e*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,a),f=Math.sin((1-e)*h)/l,u=Math.sin(e*h)/l;return this._w=o*f+this._w*u,this._x=i*f+this._x*u,this._y=n*f+this._y*u,this._z=r*f+this._z*u,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),n=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(n*Math.sin(t),n*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},B=class s{constructor(t=0,e=0,i=0){s.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Vd.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Vd.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,n=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*n,this.y=r[1]*e+r[4]*i+r[7]*n,this.z=r[2]*e+r[5]*i+r[8]*n,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,n=this.z,r=t.elements,o=1/(r[3]*e+r[7]*i+r[11]*n+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*n+r[12])*o,this.y=(r[1]*e+r[5]*i+r[9]*n+r[13])*o,this.z=(r[2]*e+r[6]*i+r[10]*n+r[14])*o,this}applyQuaternion(t){let e=this.x,i=this.y,n=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*n-a*i),h=2*(a*e-r*n),f=2*(r*i-o*e);return this.x=e+c*l+o*f-a*h,this.y=i+c*h+a*l-r*f,this.z=n+c*f+r*h-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,n=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*n,this.y=r[1]*e+r[5]*i+r[9]*n,this.z=r[2]*e+r[6]*i+r[10]*n,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ge(this.x,t.x,e.x),this.y=ge(this.y,t.y,e.y),this.z=ge(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ge(this.x,t,e),this.y=ge(this.y,t,e),this.z=ge(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ge(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,n=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=n*c-r*a,this.y=r*o-i*c,this.z=i*a-n*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return uf.copy(this).projectOnVector(t),this.sub(uf)}reflect(t){return this.sub(uf.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(ge(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,n=this.z-t.z;return e*e+i*i+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let n=Math.sin(e)*t;return this.x=n*Math.sin(i),this.y=Math.cos(e)*t,this.z=n*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),n=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=n,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},uf=new B,Vd=new Dn,de=class s{constructor(t,e,i,n,r,o,a,c,l){s.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,n,r,o,a,c,l)}set(t,e,i,n,r,o,a,c,l){let h=this.elements;return h[0]=t,h[1]=n,h[2]=a,h[3]=e,h[4]=r,h[5]=c,h[6]=i,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,n=e.elements,r=this.elements,o=i[0],a=i[3],c=i[6],l=i[1],h=i[4],f=i[7],u=i[2],d=i[5],p=i[8],x=n[0],m=n[3],g=n[6],y=n[1],A=n[4],_=n[7],M=n[2],b=n[5],S=n[8];return r[0]=o*x+a*y+c*M,r[3]=o*m+a*A+c*b,r[6]=o*g+a*_+c*S,r[1]=l*x+h*y+f*M,r[4]=l*m+h*A+f*b,r[7]=l*g+h*_+f*S,r[2]=u*x+d*y+p*M,r[5]=u*m+d*A+p*b,r[8]=u*g+d*_+p*S,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],n=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8];return e*o*h-e*a*l-i*r*h+i*a*c+n*r*l-n*o*c}invert(){let t=this.elements,e=t[0],i=t[1],n=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],f=h*o-a*l,u=a*c-h*r,d=l*r-o*c,p=e*f+i*u+n*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/p;return t[0]=f*x,t[1]=(n*l-h*i)*x,t[2]=(a*i-n*o)*x,t[3]=u*x,t[4]=(h*e-n*c)*x,t[5]=(n*r-a*e)*x,t[6]=d*x,t[7]=(i*c-l*e)*x,t[8]=(o*e-i*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,n,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(i*c,i*l,-i*(c*o+l*a)+o+t,-n*l,n*c,-n*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(df.makeScale(t,e)),this}rotate(t){return this.premultiply(df.makeRotation(-t)),this}translate(t,e){return this.premultiply(df.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let n=0;n<9;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},df=new de;function uu(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function Jo(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function sm(){let s=Jo("canvas");return s.style.display="block",s}var Hd={};function io(s){s in Hd||(Hd[s]=!0,console.warn(s))}function rm(s,t,e){return new Promise(function(i,n){function r(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:n();break;case s.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var Gd=new de().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Wd=new de().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function qg(){let s={enabled:!0,workingColorSpace:os,spaces:{},convert:function(n,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Le&&(n.r=ns(n.r),n.g=ns(n.g),n.b=ns(n.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(n.applyMatrix3(this.spaces[r].toXYZ),n.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Le&&(n.r=to(n.r),n.g=to(n.g),n.b=to(n.b))),n},workingToColorSpace:function(n,r){return this.convert(n,this.workingColorSpace,r)},colorSpaceToWorking:function(n,r){return this.convert(n,r,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===ds?jo:this.spaces[n].transfer},getToneMappingMode:function(n){return this.spaces[n].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(n,r=this.workingColorSpace){return n.fromArray(this.spaces[r].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,r,o){return n.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(n,r){return io("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),s.workingToColorSpace(n,r)},toWorkingColorSpace:function(n,r){return io("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),s.colorSpaceToWorking(n,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return s.define({[os]:{primaries:t,whitePoint:i,transfer:jo,toXYZ:Gd,fromXYZ:Wd,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:oi},outputColorSpaceConfig:{drawingBufferColorSpace:oi}},[oi]:{primaries:t,whitePoint:i,transfer:Le,toXYZ:Gd,fromXYZ:Wd,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:oi}}}),s}var Me=qg();function ns(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function to(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var Or,Bl=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{Or===void 0&&(Or=Jo("canvas")),Or.width=t.width,Or.height=t.height;let n=Or.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),i=Or}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Jo("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let n=i.getImageData(0,0,t.width,t.height),r=n.data;for(let o=0;o<r.length;o++)r[o]=ns(r[o]/255)*255;return i.putImageData(n,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(ns(e[i]/255)*255):e[i]=ns(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Xg=0,no=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Xg++}),this.uuid=Ds(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},n=this.data;if(n!==null){let r;if(Array.isArray(n)){r=[];for(let o=0,a=n.length;o<a;o++)n[o].isDataTexture?r.push(pf(n[o].image)):r.push(pf(n[o]))}else r=pf(n);i.url=r}return e||(t.images[this.uuid]=i),i}};function pf(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Bl.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Yg=0,mf=new B,_i=class s extends as{constructor(t=s.DEFAULT_IMAGE,e=s.DEFAULT_MAPPING,i=Cs,n=Cs,r=Qe,o=Zi,a=pi,c=mi,l=s.DEFAULT_ANISOTROPY,h=ds){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Yg++}),this.uuid=Ds(),this.name="",this.source=new no(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=n,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new ie(0,0),this.repeat=new ie(1,1),this.center=new ie(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new de,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(mf).x}get height(){return this.source.getSize(mf).y}get depth(){return this.source.getSize(mf).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let n=this[e];if(n===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}n&&i&&n.isVector2&&i.isVector2||n&&i&&n.isVector3&&i.isVector3||n&&i&&n.isMatrix3&&i.isMatrix3?n.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==iu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case si:t.x=t.x-Math.floor(t.x);break;case Cs:t.x=t.x<0?0:1;break;case kl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case si:t.y=t.y-Math.floor(t.y);break;case Cs:t.y=t.y<0?0:1;break;case kl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};_i.DEFAULT_IMAGE=null;_i.DEFAULT_MAPPING=iu;_i.DEFAULT_ANISOTROPY=1;var ue=class s{constructor(t=0,e=0,i=0,n=1){s.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=n}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,n){return this.x=t,this.y=e,this.z=i,this.w=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,n=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*n+o[12]*r,this.y=o[1]*e+o[5]*i+o[9]*n+o[13]*r,this.z=o[2]*e+o[6]*i+o[10]*n+o[14]*r,this.w=o[3]*e+o[7]*i+o[11]*n+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,n,r,c=t.elements,l=c[0],h=c[4],f=c[8],u=c[1],d=c[5],p=c[9],x=c[2],m=c[6],g=c[10];if(Math.abs(h-u)<.01&&Math.abs(f-x)<.01&&Math.abs(p-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(f+x)<.1&&Math.abs(p+m)<.1&&Math.abs(l+d+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let A=(l+1)/2,_=(d+1)/2,M=(g+1)/2,b=(h+u)/4,S=(f+x)/4,T=(p+m)/4;return A>_&&A>M?A<.01?(i=0,n=.707106781,r=.707106781):(i=Math.sqrt(A),n=b/i,r=S/i):_>M?_<.01?(i=.707106781,n=0,r=.707106781):(n=Math.sqrt(_),i=b/n,r=T/n):M<.01?(i=.707106781,n=.707106781,r=0):(r=Math.sqrt(M),i=S/r,n=T/r),this.set(i,n,r,e),this}let y=Math.sqrt((m-p)*(m-p)+(f-x)*(f-x)+(u-h)*(u-h));return Math.abs(y)<.001&&(y=1),this.x=(m-p)/y,this.y=(f-x)/y,this.z=(u-h)/y,this.w=Math.acos((l+d+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ge(this.x,t.x,e.x),this.y=ge(this.y,t.y,e.y),this.z=ge(this.z,t.z,e.z),this.w=ge(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ge(this.x,t,e),this.y=ge(this.y,t,e),this.z=ge(this.z,t,e),this.w=ge(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ge(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Vl=class extends as{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Qe,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new ue(0,0,t,e),this.scissorTest=!1,this.viewport=new ue(0,0,t,e);let n={width:t,height:e,depth:i.depth},r=new _i(n);this.textures=[];let o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(t={}){let e={minFilter:Qe,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let n=0,r=this.textures.length;n<r;n++)this.textures[n].image.width=t,this.textures[n].image.height=e,this.textures[n].image.depth=i,this.textures[n].isArrayTexture=this.textures[n].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let n=Object.assign({},t.textures[e].image);this.textures[e].source=new no(n)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ri=class extends Vl{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},Ko=class extends _i{constructor(t=null,e=1,i=1,n=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=ji,this.minFilter=ji,this.wrapR=Cs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Hl=class extends _i{constructor(t=null,e=1,i=1,n=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=ji,this.minFilter=ji,this.wrapR=Cs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Di=class{constructor(t=new B(1/0,1/0,1/0),e=new B(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Tn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Tn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=Tn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Tn):Tn.fromBufferAttribute(r,o),Tn.applyMatrix4(t.matrixWorld),this.expandByPoint(Tn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),sl.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),sl.copy(i.boundingBox)),sl.applyMatrix4(t.matrixWorld),this.union(sl)}let n=t.children;for(let r=0,o=n.length;r<o;r++)this.expandByObject(n[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Tn),Tn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(ko),rl.subVectors(this.max,ko),Fr.subVectors(t.a,ko),zr.subVectors(t.b,ko),Br.subVectors(t.c,ko),Ms.subVectors(zr,Fr),ws.subVectors(Br,zr),$s.subVectors(Fr,Br);let e=[0,-Ms.z,Ms.y,0,-ws.z,ws.y,0,-$s.z,$s.y,Ms.z,0,-Ms.x,ws.z,0,-ws.x,$s.z,0,-$s.x,-Ms.y,Ms.x,0,-ws.y,ws.x,0,-$s.y,$s.x,0];return!gf(e,Fr,zr,Br,rl)||(e=[1,0,0,0,1,0,0,0,1],!gf(e,Fr,zr,Br,rl))?!1:(ol.crossVectors(Ms,ws),e=[ol.x,ol.y,ol.z],gf(e,Fr,zr,Br,rl))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Tn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Tn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Zn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Zn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Zn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Zn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Zn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Zn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Zn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Zn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Zn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Zn=[new B,new B,new B,new B,new B,new B,new B,new B],Tn=new B,sl=new Di,Fr=new B,zr=new B,Br=new B,Ms=new B,ws=new B,$s=new B,ko=new B,rl=new B,ol=new B,tr=new B;function gf(s,t,e,i,n){for(let r=0,o=s.length-3;r<=o;r+=3){tr.fromArray(s,r);let a=n.x*Math.abs(tr.x)+n.y*Math.abs(tr.y)+n.z*Math.abs(tr.z),c=t.dot(tr),l=e.dot(tr),h=i.dot(tr);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var Qg=new Di,Oo=new B,xf=new B,Ke=class{constructor(t=new B,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):Qg.setFromPoints(t).getCenter(i);let n=0;for(let r=0,o=t.length;r<o;r++)n=Math.max(n,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(n),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Oo.subVectors(t,this.center);let e=Oo.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),n=(i-this.radius)*.5;this.center.addScaledVector(Oo,n/i),this.radius+=n}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(xf.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Oo.copy(t.center).add(xf)),this.expandByPoint(Oo.copy(t.center).sub(xf))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Jn=new B,yf=new B,al=new B,bs=new B,vf=new B,ll=new B,_f=new B,so=class{constructor(t=new B,e=new B(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Jn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Jn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Jn.copy(this.origin).addScaledVector(this.direction,e),Jn.distanceToSquared(t))}distanceSqToSegment(t,e,i,n){yf.copy(t).add(e).multiplyScalar(.5),al.copy(e).sub(t).normalize(),bs.copy(this.origin).sub(yf);let r=t.distanceTo(e)*.5,o=-this.direction.dot(al),a=bs.dot(this.direction),c=-bs.dot(al),l=bs.lengthSq(),h=Math.abs(1-o*o),f,u,d,p;if(h>0)if(f=o*c-a,u=o*a-c,p=r*h,f>=0)if(u>=-p)if(u<=p){let x=1/h;f*=x,u*=x,d=f*(f+o*u+2*a)+u*(o*f+u+2*c)+l}else u=r,f=Math.max(0,-(o*u+a)),d=-f*f+u*(u+2*c)+l;else u=-r,f=Math.max(0,-(o*u+a)),d=-f*f+u*(u+2*c)+l;else u<=-p?(f=Math.max(0,-(-o*r+a)),u=f>0?-r:Math.min(Math.max(-r,-c),r),d=-f*f+u*(u+2*c)+l):u<=p?(f=0,u=Math.min(Math.max(-r,-c),r),d=u*(u+2*c)+l):(f=Math.max(0,-(o*r+a)),u=f>0?r:Math.min(Math.max(-r,-c),r),d=-f*f+u*(u+2*c)+l);else u=o>0?-r:r,f=Math.max(0,-(o*u+a)),d=-f*f+u*(u+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,f),n&&n.copy(yf).addScaledVector(al,u),d}intersectSphere(t,e){Jn.subVectors(t.center,this.origin);let i=Jn.dot(this.direction),n=Jn.dot(Jn)-i*i,r=t.radius*t.radius;if(n>r)return null;let o=Math.sqrt(r-n),a=i-o,c=i+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,n,r,o,a,c,l=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,u=this.origin;return l>=0?(i=(t.min.x-u.x)*l,n=(t.max.x-u.x)*l):(i=(t.max.x-u.x)*l,n=(t.min.x-u.x)*l),h>=0?(r=(t.min.y-u.y)*h,o=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,o=(t.min.y-u.y)*h),i>o||r>n||((r>i||isNaN(i))&&(i=r),(o<n||isNaN(n))&&(n=o),f>=0?(a=(t.min.z-u.z)*f,c=(t.max.z-u.z)*f):(a=(t.max.z-u.z)*f,c=(t.min.z-u.z)*f),i>c||a>n)||((a>i||i!==i)&&(i=a),(c<n||n!==n)&&(n=c),n<0)?null:this.at(i>=0?i:n,e)}intersectsBox(t){return this.intersectBox(t,Jn)!==null}intersectTriangle(t,e,i,n,r){vf.subVectors(e,t),ll.subVectors(i,t),_f.crossVectors(vf,ll);let o=this.direction.dot(_f),a;if(o>0){if(n)return null;a=1}else if(o<0)a=-1,o=-o;else return null;bs.subVectors(this.origin,t);let c=a*this.direction.dot(ll.crossVectors(bs,ll));if(c<0)return null;let l=a*this.direction.dot(vf.cross(bs));if(l<0||c+l>o)return null;let h=-a*bs.dot(_f);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},me=class s{constructor(t,e,i,n,r,o,a,c,l,h,f,u,d,p,x,m){s.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,n,r,o,a,c,l,h,f,u,d,p,x,m)}set(t,e,i,n,r,o,a,c,l,h,f,u,d,p,x,m){let g=this.elements;return g[0]=t,g[4]=e,g[8]=i,g[12]=n,g[1]=r,g[5]=o,g[9]=a,g[13]=c,g[2]=l,g[6]=h,g[10]=f,g[14]=u,g[3]=d,g[7]=p,g[11]=x,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,i=t.elements,n=1/Vr.setFromMatrixColumn(t,0).length(),r=1/Vr.setFromMatrixColumn(t,1).length(),o=1/Vr.setFromMatrixColumn(t,2).length();return e[0]=i[0]*n,e[1]=i[1]*n,e[2]=i[2]*n,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,n=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),c=Math.cos(n),l=Math.sin(n),h=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let u=o*h,d=o*f,p=a*h,x=a*f;e[0]=c*h,e[4]=-c*f,e[8]=l,e[1]=d+p*l,e[5]=u-x*l,e[9]=-a*c,e[2]=x-u*l,e[6]=p+d*l,e[10]=o*c}else if(t.order==="YXZ"){let u=c*h,d=c*f,p=l*h,x=l*f;e[0]=u+x*a,e[4]=p*a-d,e[8]=o*l,e[1]=o*f,e[5]=o*h,e[9]=-a,e[2]=d*a-p,e[6]=x+u*a,e[10]=o*c}else if(t.order==="ZXY"){let u=c*h,d=c*f,p=l*h,x=l*f;e[0]=u-x*a,e[4]=-o*f,e[8]=p+d*a,e[1]=d+p*a,e[5]=o*h,e[9]=x-u*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){let u=o*h,d=o*f,p=a*h,x=a*f;e[0]=c*h,e[4]=p*l-d,e[8]=u*l+x,e[1]=c*f,e[5]=x*l+u,e[9]=d*l-p,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){let u=o*c,d=o*l,p=a*c,x=a*l;e[0]=c*h,e[4]=x-u*f,e[8]=p*f+d,e[1]=f,e[5]=o*h,e[9]=-a*h,e[2]=-l*h,e[6]=d*f+p,e[10]=u-x*f}else if(t.order==="XZY"){let u=o*c,d=o*l,p=a*c,x=a*l;e[0]=c*h,e[4]=-f,e[8]=l*h,e[1]=u*f+x,e[5]=o*h,e[9]=d*f-p,e[2]=p*f-d,e[6]=a*h,e[10]=x*f+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(jg,t,Zg)}lookAt(t,e,i){let n=this.elements;return an.subVectors(t,e),an.lengthSq()===0&&(an.z=1),an.normalize(),Ss.crossVectors(i,an),Ss.lengthSq()===0&&(Math.abs(i.z)===1?an.x+=1e-4:an.z+=1e-4,an.normalize(),Ss.crossVectors(i,an)),Ss.normalize(),cl.crossVectors(an,Ss),n[0]=Ss.x,n[4]=cl.x,n[8]=an.x,n[1]=Ss.y,n[5]=cl.y,n[9]=an.y,n[2]=Ss.z,n[6]=cl.z,n[10]=an.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,n=e.elements,r=this.elements,o=i[0],a=i[4],c=i[8],l=i[12],h=i[1],f=i[5],u=i[9],d=i[13],p=i[2],x=i[6],m=i[10],g=i[14],y=i[3],A=i[7],_=i[11],M=i[15],b=n[0],S=n[4],T=n[8],w=n[12],v=n[1],E=n[5],D=n[9],P=n[13],I=n[2],k=n[6],z=n[10],Z=n[14],V=n[3],O=n[7],G=n[11],ct=n[15];return r[0]=o*b+a*v+c*I+l*V,r[4]=o*S+a*E+c*k+l*O,r[8]=o*T+a*D+c*z+l*G,r[12]=o*w+a*P+c*Z+l*ct,r[1]=h*b+f*v+u*I+d*V,r[5]=h*S+f*E+u*k+d*O,r[9]=h*T+f*D+u*z+d*G,r[13]=h*w+f*P+u*Z+d*ct,r[2]=p*b+x*v+m*I+g*V,r[6]=p*S+x*E+m*k+g*O,r[10]=p*T+x*D+m*z+g*G,r[14]=p*w+x*P+m*Z+g*ct,r[3]=y*b+A*v+_*I+M*V,r[7]=y*S+A*E+_*k+M*O,r[11]=y*T+A*D+_*z+M*G,r[15]=y*w+A*P+_*Z+M*ct,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],n=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],h=t[2],f=t[6],u=t[10],d=t[14],p=t[3],x=t[7],m=t[11],g=t[15];return p*(+r*c*f-n*l*f-r*a*u+i*l*u+n*a*d-i*c*d)+x*(+e*c*d-e*l*u+r*o*u-n*o*d+n*l*h-r*c*h)+m*(+e*l*f-e*a*d-r*o*f+i*o*d+r*a*h-i*l*h)+g*(-n*a*h-e*c*f+e*a*u+n*o*f-i*o*u+i*c*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let n=this.elements;return t.isVector3?(n[12]=t.x,n[13]=t.y,n[14]=t.z):(n[12]=t,n[13]=e,n[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],n=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],f=t[9],u=t[10],d=t[11],p=t[12],x=t[13],m=t[14],g=t[15],y=f*m*l-x*u*l+x*c*d-a*m*d-f*c*g+a*u*g,A=p*u*l-h*m*l-p*c*d+o*m*d+h*c*g-o*u*g,_=h*x*l-p*f*l+p*a*d-o*x*d-h*a*g+o*f*g,M=p*f*c-h*x*c-p*a*u+o*x*u+h*a*m-o*f*m,b=e*y+i*A+n*_+r*M;if(b===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let S=1/b;return t[0]=y*S,t[1]=(x*u*r-f*m*r-x*n*d+i*m*d+f*n*g-i*u*g)*S,t[2]=(a*m*r-x*c*r+x*n*l-i*m*l-a*n*g+i*c*g)*S,t[3]=(f*c*r-a*u*r-f*n*l+i*u*l+a*n*d-i*c*d)*S,t[4]=A*S,t[5]=(h*m*r-p*u*r+p*n*d-e*m*d-h*n*g+e*u*g)*S,t[6]=(p*c*r-o*m*r-p*n*l+e*m*l+o*n*g-e*c*g)*S,t[7]=(o*u*r-h*c*r+h*n*l-e*u*l-o*n*d+e*c*d)*S,t[8]=_*S,t[9]=(p*f*r-h*x*r-p*i*d+e*x*d+h*i*g-e*f*g)*S,t[10]=(o*x*r-p*a*r+p*i*l-e*x*l-o*i*g+e*a*g)*S,t[11]=(h*a*r-o*f*r-h*i*l+e*f*l+o*i*d-e*a*d)*S,t[12]=M*S,t[13]=(h*x*n-p*f*n+p*i*u-e*x*u-h*i*m+e*f*m)*S,t[14]=(p*a*n-o*x*n-p*i*c+e*x*c+o*i*m-e*a*m)*S,t[15]=(o*f*n-h*a*n+h*i*c-e*f*c-o*i*u+e*a*u)*S,this}scale(t){let e=this.elements,i=t.x,n=t.y,r=t.z;return e[0]*=i,e[4]*=n,e[8]*=r,e[1]*=i,e[5]*=n,e[9]*=r,e[2]*=i,e[6]*=n,e[10]*=r,e[3]*=i,e[7]*=n,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],n=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,n))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),n=Math.sin(e),r=1-i,o=t.x,a=t.y,c=t.z,l=r*o,h=r*a;return this.set(l*o+i,l*a-n*c,l*c+n*a,0,l*a+n*c,h*a+i,h*c-n*o,0,l*c-n*a,h*c+n*o,r*c*c+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,n,r,o){return this.set(1,i,r,0,t,1,o,0,e,n,1,0,0,0,0,1),this}compose(t,e,i){let n=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,h=o+o,f=a+a,u=r*l,d=r*h,p=r*f,x=o*h,m=o*f,g=a*f,y=c*l,A=c*h,_=c*f,M=i.x,b=i.y,S=i.z;return n[0]=(1-(x+g))*M,n[1]=(d+_)*M,n[2]=(p-A)*M,n[3]=0,n[4]=(d-_)*b,n[5]=(1-(u+g))*b,n[6]=(m+y)*b,n[7]=0,n[8]=(p+A)*S,n[9]=(m-y)*S,n[10]=(1-(u+x))*S,n[11]=0,n[12]=t.x,n[13]=t.y,n[14]=t.z,n[15]=1,this}decompose(t,e,i){let n=this.elements,r=Vr.set(n[0],n[1],n[2]).length(),o=Vr.set(n[4],n[5],n[6]).length(),a=Vr.set(n[8],n[9],n[10]).length();this.determinant()<0&&(r=-r),t.x=n[12],t.y=n[13],t.z=n[14],En.copy(this);let l=1/r,h=1/o,f=1/a;return En.elements[0]*=l,En.elements[1]*=l,En.elements[2]*=l,En.elements[4]*=h,En.elements[5]*=h,En.elements[6]*=h,En.elements[8]*=f,En.elements[9]*=f,En.elements[10]*=f,e.setFromRotationMatrix(En),i.x=r,i.y=o,i.z=a,this}makePerspective(t,e,i,n,r,o,a=Qi,c=!1){let l=this.elements,h=2*r/(e-t),f=2*r/(i-n),u=(e+t)/(e-t),d=(i+n)/(i-n),p,x;if(c)p=r/(o-r),x=o*r/(o-r);else if(a===Qi)p=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===Zo)p=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=f,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,i,n,r,o,a=Qi,c=!1){let l=this.elements,h=2/(e-t),f=2/(i-n),u=-(e+t)/(e-t),d=-(i+n)/(i-n),p,x;if(c)p=1/(o-r),x=o/(o-r);else if(a===Qi)p=-2/(o-r),x=-(o+r)/(o-r);else if(a===Zo)p=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=0,l[12]=u,l[1]=0,l[5]=f,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=p,l[14]=x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let n=0;n<16;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},Vr=new B,En=new me,jg=new B(0,0,0),Zg=new B(1,1,1),Ss=new B,cl=new B,an=new B,qd=new me,Xd=new Dn,hn=class s{constructor(t=0,e=0,i=0,n=s.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=n}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,n=this._order){return this._x=t,this._y=e,this._z=i,this._order=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let n=t.elements,r=n[0],o=n[4],a=n[8],c=n[1],l=n[5],h=n[9],f=n[2],u=n[6],d=n[10];switch(e){case"XYZ":this._y=Math.asin(ge(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,l),this._z=0);break;case"YXZ":this._x=Math.asin(-ge(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(ge(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-ge(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(ge(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-ge(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return qd.makeRotationFromQuaternion(t),this.setFromRotationMatrix(qd,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Xd.setFromEuler(this),this.setFromQuaternion(Xd,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};hn.DEFAULT_ORDER="XYZ";var $o=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Jg=0,Yd=new B,Hr=new Dn,Kn=new me,hl=new B,Fo=new B,Kg=new B,$g=new Dn,Qd=new B(1,0,0),jd=new B(0,1,0),Zd=new B(0,0,1),Jd={type:"added"},t1={type:"removed"},Gr={type:"childadded",child:null},Af={type:"childremoved",child:null},ai=class s extends as{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Jg++}),this.uuid=Ds(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let t=new B,e=new hn,i=new Dn,n=new B(1,1,1);function r(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:n},modelViewMatrix:{value:new me},normalMatrix:{value:new de}}),this.matrix=new me,this.matrixWorld=new me,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new $o,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Hr.setFromAxisAngle(t,e),this.quaternion.multiply(Hr),this}rotateOnWorldAxis(t,e){return Hr.setFromAxisAngle(t,e),this.quaternion.premultiply(Hr),this}rotateX(t){return this.rotateOnAxis(Qd,t)}rotateY(t){return this.rotateOnAxis(jd,t)}rotateZ(t){return this.rotateOnAxis(Zd,t)}translateOnAxis(t,e){return Yd.copy(t).applyQuaternion(this.quaternion),this.position.add(Yd.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Qd,t)}translateY(t){return this.translateOnAxis(jd,t)}translateZ(t){return this.translateOnAxis(Zd,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Kn.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?hl.copy(t):hl.set(t,e,i);let n=this.parent;this.updateWorldMatrix(!0,!1),Fo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Kn.lookAt(Fo,hl,this.up):Kn.lookAt(hl,Fo,this.up),this.quaternion.setFromRotationMatrix(Kn),n&&(Kn.extractRotation(n.matrixWorld),Hr.setFromRotationMatrix(Kn),this.quaternion.premultiply(Hr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Jd),Gr.child=t,this.dispatchEvent(Gr),Gr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(t1),Af.child=t,this.dispatchEvent(Af),Af.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Kn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Kn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Kn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Jd),Gr.child=t,this.dispatchEvent(Gr),Gr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,n=this.children.length;i<n;i++){let o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let n=this.children;for(let r=0,o=n.length;r<o;r++)n[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Fo,t,Kg),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Fo,$g,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let n=this.children;for(let r=0,o=n.length;r<o;r++)n[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let n={};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.castShadow===!0&&(n.castShadow=!0),this.receiveShadow===!0&&(n.receiveShadow=!0),this.visible===!1&&(n.visible=!1),this.frustumCulled===!1&&(n.frustumCulled=!1),this.renderOrder!==0&&(n.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(n.userData=this.userData),n.layers=this.layers.mask,n.matrix=this.matrix.toArray(),n.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(n.matrixAutoUpdate=!1),this.isInstancedMesh&&(n.type="InstancedMesh",n.count=this.count,n.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(n.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(n.type="BatchedMesh",n.perObjectFrustumCulled=this.perObjectFrustumCulled,n.sortObjects=this.sortObjects,n.drawRanges=this._drawRanges,n.reservedRanges=this._reservedRanges,n.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),n.instanceInfo=this._instanceInfo.map(a=>({...a})),n.availableInstanceIds=this._availableInstanceIds.slice(),n.availableGeometryIds=this._availableGeometryIds.slice(),n.nextIndexStart=this._nextIndexStart,n.nextVertexStart=this._nextVertexStart,n.geometryCount=this._geometryCount,n.maxInstanceCount=this._maxInstanceCount,n.maxVertexCount=this._maxVertexCount,n.maxIndexCount=this._maxIndexCount,n.geometryInitialized=this._geometryInitialized,n.matricesTexture=this._matricesTexture.toJSON(t),n.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(n.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(n.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(n.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?n.background=this.background.toJSON():this.background.isTexture&&(n.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(n.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){n.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let f=c[l];r(t.shapes,f)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(n.bindMode=this.bindMode,n.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),n.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));n.material=a}else n.material=r(t.materials,this.material);if(this.children.length>0){n.children=[];for(let a=0;a<this.children.length;a++)n.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){n.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];n.animations.push(r(t.animations,c))}}if(e){let a=o(t.geometries),c=o(t.materials),l=o(t.textures),h=o(t.images),f=o(t.shapes),u=o(t.skeletons),d=o(t.animations),p=o(t.nodes);a.length>0&&(i.geometries=a),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),h.length>0&&(i.images=h),f.length>0&&(i.shapes=f),u.length>0&&(i.skeletons=u),d.length>0&&(i.animations=d),p.length>0&&(i.nodes=p)}return i.object=n,i;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let n=t.children[i];this.add(n.clone())}return this}};ai.DEFAULT_UP=new B(0,1,0);ai.DEFAULT_MATRIX_AUTO_UPDATE=!0;ai.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Cn=new B,$n=new B,Mf=new B,ts=new B,Wr=new B,qr=new B,Kd=new B,wf=new B,bf=new B,Sf=new B,Tf=new ue,Ef=new ue,Cf=new ue,es=class s{constructor(t=new B,e=new B,i=new B){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,n){n.subVectors(i,e),Cn.subVectors(t,e),n.cross(Cn);let r=n.lengthSq();return r>0?n.multiplyScalar(1/Math.sqrt(r)):n.set(0,0,0)}static getBarycoord(t,e,i,n,r){Cn.subVectors(n,e),$n.subVectors(i,e),Mf.subVectors(t,e);let o=Cn.dot(Cn),a=Cn.dot($n),c=Cn.dot(Mf),l=$n.dot($n),h=$n.dot(Mf),f=o*l-a*a;if(f===0)return r.set(0,0,0),null;let u=1/f,d=(l*c-a*h)*u,p=(o*h-a*c)*u;return r.set(1-d-p,p,d)}static containsPoint(t,e,i,n){return this.getBarycoord(t,e,i,n,ts)===null?!1:ts.x>=0&&ts.y>=0&&ts.x+ts.y<=1}static getInterpolation(t,e,i,n,r,o,a,c){return this.getBarycoord(t,e,i,n,ts)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,ts.x),c.addScaledVector(o,ts.y),c.addScaledVector(a,ts.z),c)}static getInterpolatedAttribute(t,e,i,n,r,o){return Tf.setScalar(0),Ef.setScalar(0),Cf.setScalar(0),Tf.fromBufferAttribute(t,e),Ef.fromBufferAttribute(t,i),Cf.fromBufferAttribute(t,n),o.setScalar(0),o.addScaledVector(Tf,r.x),o.addScaledVector(Ef,r.y),o.addScaledVector(Cf,r.z),o}static isFrontFacing(t,e,i,n){return Cn.subVectors(i,e),$n.subVectors(t,e),Cn.cross($n).dot(n)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,n){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[n]),this}setFromAttributeAndIndices(t,e,i,n){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,n),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Cn.subVectors(this.c,this.b),$n.subVectors(this.a,this.b),Cn.cross($n).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return s.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return s.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,n,r){return s.getInterpolation(t,this.a,this.b,this.c,e,i,n,r)}containsPoint(t){return s.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return s.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,n=this.b,r=this.c,o,a;Wr.subVectors(n,i),qr.subVectors(r,i),wf.subVectors(t,i);let c=Wr.dot(wf),l=qr.dot(wf);if(c<=0&&l<=0)return e.copy(i);bf.subVectors(t,n);let h=Wr.dot(bf),f=qr.dot(bf);if(h>=0&&f<=h)return e.copy(n);let u=c*f-h*l;if(u<=0&&c>=0&&h<=0)return o=c/(c-h),e.copy(i).addScaledVector(Wr,o);Sf.subVectors(t,r);let d=Wr.dot(Sf),p=qr.dot(Sf);if(p>=0&&d<=p)return e.copy(r);let x=d*l-c*p;if(x<=0&&l>=0&&p<=0)return a=l/(l-p),e.copy(i).addScaledVector(qr,a);let m=h*p-d*f;if(m<=0&&f-h>=0&&d-p>=0)return Kd.subVectors(r,n),a=(f-h)/(f-h+(d-p)),e.copy(n).addScaledVector(Kd,a);let g=1/(m+x+u);return o=x*g,a=u*g,e.copy(i).addScaledVector(Wr,o).addScaledVector(qr,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},om={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ts={h:0,s:0,l:0},fl={h:0,s:0,l:0};function Df(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}var Zt=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let n=t;n&&n.isColor?this.copy(n):typeof n=="number"?this.setHex(n):typeof n=="string"&&this.setStyle(n)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=oi){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Me.colorSpaceToWorking(this,e),this}setRGB(t,e,i,n=Me.workingColorSpace){return this.r=t,this.g=e,this.b=i,Me.colorSpaceToWorking(this,n),this}setHSL(t,e,i,n=Me.workingColorSpace){if(t=Wg(t,1),e=ge(e,0,1),i=ge(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,o=2*i-r;this.r=Df(o,r,t+1/3),this.g=Df(o,r,t),this.b=Df(o,r,t-1/3)}return Me.colorSpaceToWorking(this,n),this}setStyle(t,e=oi){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let n;if(n=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=n[1],a=n[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(n=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=n[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=oi){let i=om[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ns(t.r),this.g=ns(t.g),this.b=ns(t.b),this}copyLinearToSRGB(t){return this.r=to(t.r),this.g=to(t.g),this.b=to(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=oi){return Me.workingToColorSpace(Ei.copy(this),t),Math.round(ge(Ei.r*255,0,255))*65536+Math.round(ge(Ei.g*255,0,255))*256+Math.round(ge(Ei.b*255,0,255))}getHexString(t=oi){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Me.workingColorSpace){Me.workingToColorSpace(Ei.copy(this),e);let i=Ei.r,n=Ei.g,r=Ei.b,o=Math.max(i,n,r),a=Math.min(i,n,r),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let f=o-a;switch(l=h<=.5?f/(o+a):f/(2-o-a),o){case i:c=(n-r)/f+(n<r?6:0);break;case n:c=(r-i)/f+2;break;case r:c=(i-n)/f+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=Me.workingColorSpace){return Me.workingToColorSpace(Ei.copy(this),e),t.r=Ei.r,t.g=Ei.g,t.b=Ei.b,t}getStyle(t=oi){Me.workingToColorSpace(Ei.copy(this),t);let e=Ei.r,i=Ei.g,n=Ei.b;return t!==oi?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${n.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(n*255)})`}offsetHSL(t,e,i){return this.getHSL(Ts),this.setHSL(Ts.h+t,Ts.s+e,Ts.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Ts),t.getHSL(fl);let i=ff(Ts.h,fl.h,e),n=ff(Ts.s,fl.s,e),r=ff(Ts.l,fl.l,e);return this.setHSL(i,n,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,n=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*n,this.g=r[1]*e+r[4]*i+r[7]*n,this.b=r[2]*e+r[5]*i+r[8]*n,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ei=new Zt;Zt.NAMES=om;var e1=0,Rn=class extends as{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:e1++}),this.uuid=Ds(),this.name="",this.type="Material",this.blending=or,this.side=ss,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Nl,this.blendDst=Ul,this.blendEquation=Rs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Zt(0,0,0),this.blendAlpha=0,this.depthFunc=rs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=qf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=rr,this.stencilZFail=rr,this.stencilZPass=rr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let n=this[e];if(n===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}n&&n.isColor?n.set(i):n&&n.isVector3&&i&&i.isVector3?n.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==or&&(i.blending=this.blending),this.side!==ss&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Nl&&(i.blendSrc=this.blendSrc),this.blendDst!==Ul&&(i.blendDst=this.blendDst),this.blendEquation!==Rs&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==rs&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==qf&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==rr&&(i.stencilFail=this.stencilFail),this.stencilZFail!==rr&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==rr&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function n(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(e){let r=n(t.textures),o=n(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let n=e.length;i=new Array(n);for(let r=0;r!==n;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},yn=class extends Rn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Zt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new hn,this.combine=eu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},is=i1();function i1(){let s=new ArrayBuffer(4),t=new Float32Array(s),e=new Uint32Array(s),i=new Uint32Array(512),n=new Uint32Array(512);for(let c=0;c<256;++c){let l=c-127;l<-27?(i[c]=0,i[c|256]=32768,n[c]=24,n[c|256]=24):l<-14?(i[c]=1024>>-l-14,i[c|256]=1024>>-l-14|32768,n[c]=-l-1,n[c|256]=-l-1):l<=15?(i[c]=l+15<<10,i[c|256]=l+15<<10|32768,n[c]=13,n[c|256]=13):l<128?(i[c]=31744,i[c|256]=64512,n[c]=24,n[c|256]=24):(i[c]=31744,i[c|256]=64512,n[c]=13,n[c|256]=13)}let r=new Uint32Array(2048),o=new Uint32Array(64),a=new Uint32Array(64);for(let c=1;c<1024;++c){let l=c<<13,h=0;for(;(l&8388608)===0;)l<<=1,h-=8388608;l&=-8388609,h+=947912704,r[c]=l|h}for(let c=1024;c<2048;++c)r[c]=939524096+(c-1024<<13);for(let c=1;c<31;++c)o[c]=c<<23;o[31]=1199570944,o[32]=2147483648;for(let c=33;c<63;++c)o[c]=2147483648+(c-32<<23);o[63]=3347054592;for(let c=1;c<64;++c)c!==32&&(a[c]=1024);return{floatView:t,uint32View:e,baseTable:i,shiftTable:n,mantissaTable:r,exponentTable:o,offsetTable:a}}function n1(s){Math.abs(s)>65504&&console.warn("THREE.DataUtils.toHalfFloat(): Value out of range."),s=ge(s,-65504,65504),is.floatView[0]=s;let t=is.uint32View[0],e=t>>23&511;return is.baseTable[e]+((t&8388607)>>is.shiftTable[e])}function s1(s){let t=s>>10;return is.uint32View[0]=is.mantissaTable[is.offsetTable[t]+(s&1023)]+is.exponentTable[t],is.floatView[0]}var ro=class{static toHalfFloat(t){return n1(t)}static fromHalfFloat(t){return s1(t)}},ni=new B,ul=new ie,r1=0,Ve=class{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:r1++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Fl,this.updateRanges=[],this.gpuType=cn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let n=0,r=this.itemSize;n<r;n++)this.array[t+n]=e.array[i+n];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)ul.fromBufferAttribute(this,e),ul.applyMatrix3(t),this.setXY(e,ul.x,ul.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)ni.fromBufferAttribute(this,e),ni.applyMatrix3(t),this.setXYZ(e,ni.x,ni.y,ni.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)ni.fromBufferAttribute(this,e),ni.applyMatrix4(t),this.setXYZ(e,ni.x,ni.y,ni.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)ni.fromBufferAttribute(this,e),ni.applyNormalMatrix(t),this.setXYZ(e,ni.x,ni.y,ni.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)ni.fromBufferAttribute(this,e),ni.transformDirection(t),this.setXYZ(e,ni.x,ni.y,ni.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=On(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=Ne(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=On(e,this.array)),e}setX(t,e){return this.normalized&&(e=Ne(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=On(e,this.array)),e}setY(t,e){return this.normalized&&(e=Ne(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=On(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Ne(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=On(e,this.array)),e}setW(t,e){return this.normalized&&(e=Ne(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=Ne(e,this.array),i=Ne(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,n){return t*=this.itemSize,this.normalized&&(e=Ne(e,this.array),i=Ne(i,this.array),n=Ne(n,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this}setXYZW(t,e,i,n,r){return t*=this.itemSize,this.normalized&&(e=Ne(e,this.array),i=Ne(i,this.array),n=Ne(n,this.array),r=Ne(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Fl&&(t.usage=this.usage),t}};var ta=class extends Ve{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var ea=class extends Ve{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var He=class extends Ve{constructor(t,e,i){super(new Float32Array(t),e,i)}},o1=0,xn=new me,Rf=new ai,Xr=new B,ln=new Di,zo=new Di,di=new B,je=class s extends as{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:o1++}),this.uuid=Ds(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(uu(t)?ea:ta)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new de().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let n=this.attributes.tangent;return n!==void 0&&(n.transformDirection(t),n.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return xn.makeRotationFromQuaternion(t),this.applyMatrix4(xn),this}rotateX(t){return xn.makeRotationX(t),this.applyMatrix4(xn),this}rotateY(t){return xn.makeRotationY(t),this.applyMatrix4(xn),this}rotateZ(t){return xn.makeRotationZ(t),this.applyMatrix4(xn),this}translate(t,e,i){return xn.makeTranslation(t,e,i),this.applyMatrix4(xn),this}scale(t,e,i){return xn.makeScale(t,e,i),this.applyMatrix4(xn),this}lookAt(t){return Rf.lookAt(t),Rf.updateMatrix(),this.applyMatrix4(Rf.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Xr).negate(),this.translate(Xr.x,Xr.y,Xr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let n=0,r=t.length;n<r;n++){let o=t[n];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new He(i,3))}else{let i=Math.min(t.length,e.count);for(let n=0;n<i;n++){let r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Di);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new B(-1/0,-1/0,-1/0),new B(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,n=e.length;i<n;i++){let r=e[i];ln.setFromBufferAttribute(r),this.morphTargetsRelative?(di.addVectors(this.boundingBox.min,ln.min),this.boundingBox.expandByPoint(di),di.addVectors(this.boundingBox.max,ln.max),this.boundingBox.expandByPoint(di)):(this.boundingBox.expandByPoint(ln.min),this.boundingBox.expandByPoint(ln.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ke);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new B,1/0);return}if(t){let i=this.boundingSphere.center;if(ln.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];zo.setFromBufferAttribute(a),this.morphTargetsRelative?(di.addVectors(ln.min,zo.min),ln.expandByPoint(di),di.addVectors(ln.max,zo.max),ln.expandByPoint(di)):(ln.expandByPoint(zo.min),ln.expandByPoint(zo.max))}ln.getCenter(i);let n=0;for(let r=0,o=t.count;r<o;r++)di.fromBufferAttribute(t,r),n=Math.max(n,i.distanceToSquared(di));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)di.fromBufferAttribute(a,l),c&&(Xr.fromBufferAttribute(t,l),di.add(Xr)),n=Math.max(n,i.distanceToSquared(di))}this.boundingSphere.radius=Math.sqrt(n),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,n=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ve(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let T=0;T<i.count;T++)a[T]=new B,c[T]=new B;let l=new B,h=new B,f=new B,u=new ie,d=new ie,p=new ie,x=new B,m=new B;function g(T,w,v){l.fromBufferAttribute(i,T),h.fromBufferAttribute(i,w),f.fromBufferAttribute(i,v),u.fromBufferAttribute(r,T),d.fromBufferAttribute(r,w),p.fromBufferAttribute(r,v),h.sub(l),f.sub(l),d.sub(u),p.sub(u);let E=1/(d.x*p.y-p.x*d.y);isFinite(E)&&(x.copy(h).multiplyScalar(p.y).addScaledVector(f,-d.y).multiplyScalar(E),m.copy(f).multiplyScalar(d.x).addScaledVector(h,-p.x).multiplyScalar(E),a[T].add(x),a[w].add(x),a[v].add(x),c[T].add(m),c[w].add(m),c[v].add(m))}let y=this.groups;y.length===0&&(y=[{start:0,count:t.count}]);for(let T=0,w=y.length;T<w;++T){let v=y[T],E=v.start,D=v.count;for(let P=E,I=E+D;P<I;P+=3)g(t.getX(P+0),t.getX(P+1),t.getX(P+2))}let A=new B,_=new B,M=new B,b=new B;function S(T){M.fromBufferAttribute(n,T),b.copy(M);let w=a[T];A.copy(w),A.sub(M.multiplyScalar(M.dot(w))).normalize(),_.crossVectors(b,w);let E=_.dot(c[T])<0?-1:1;o.setXYZW(T,A.x,A.y,A.z,E)}for(let T=0,w=y.length;T<w;++T){let v=y[T],E=v.start,D=v.count;for(let P=E,I=E+D;P<I;P+=3)S(t.getX(P+0)),S(t.getX(P+1)),S(t.getX(P+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Ve(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let u=0,d=i.count;u<d;u++)i.setXYZ(u,0,0,0);let n=new B,r=new B,o=new B,a=new B,c=new B,l=new B,h=new B,f=new B;if(t)for(let u=0,d=t.count;u<d;u+=3){let p=t.getX(u+0),x=t.getX(u+1),m=t.getX(u+2);n.fromBufferAttribute(e,p),r.fromBufferAttribute(e,x),o.fromBufferAttribute(e,m),h.subVectors(o,r),f.subVectors(n,r),h.cross(f),a.fromBufferAttribute(i,p),c.fromBufferAttribute(i,x),l.fromBufferAttribute(i,m),a.add(h),c.add(h),l.add(h),i.setXYZ(p,a.x,a.y,a.z),i.setXYZ(x,c.x,c.y,c.z),i.setXYZ(m,l.x,l.y,l.z)}else for(let u=0,d=e.count;u<d;u+=3)n.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),o.fromBufferAttribute(e,u+2),h.subVectors(o,r),f.subVectors(n,r),h.cross(f),i.setXYZ(u+0,h.x,h.y,h.z),i.setXYZ(u+1,h.x,h.y,h.z),i.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)di.fromBufferAttribute(t,e),di.normalize(),t.setXYZ(e,di.x,di.y,di.z)}toNonIndexed(){function t(a,c){let l=a.array,h=a.itemSize,f=a.normalized,u=new l.constructor(c.length*h),d=0,p=0;for(let x=0,m=c.length;x<m;x++){a.isInterleavedBufferAttribute?d=c[x]*a.data.stride+a.offset:d=c[x]*h;for(let g=0;g<h;g++)u[p++]=l[d++]}return new Ve(u,h,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new s,i=this.index.array,n=this.attributes;for(let a in n){let c=n[a],l=t(c,i);e.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let h=0,f=l.length;h<f;h++){let u=l[h],d=t(u,i);c.push(d)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let c in i){let l=i[c];t.data.attributes[c]=l.toJSON(t.data)}let n={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let f=0,u=l.length;f<u;f++){let d=l[f];h.push(d.toJSON(t.data))}h.length>0&&(n[c]=h,r=!0)}r&&(t.data.morphAttributes=n,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let n=t.attributes;for(let l in n){let h=n[l];this.setAttribute(l,h.clone(e))}let r=t.morphAttributes;for(let l in r){let h=[],f=r[l];for(let u=0,d=f.length;u<d;u++)h.push(f[u].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let l=0,h=o.length;l<h;l++){let f=o[l];this.addGroup(f.start,f.count,f.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},$d=new me,er=new so,dl=new Ke,tp=new B,pl=new B,ml=new B,gl=new B,If=new B,xl=new B,ep=new B,yl=new B,le=class extends ai{constructor(t=new je,e=new yn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=n.length;r<o;r++){let a=n[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let i=this.geometry,n=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;e.fromBufferAttribute(n,t);let a=this.morphTargetInfluences;if(r&&a){xl.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=a[c],f=r[c];h!==0&&(If.fromBufferAttribute(f,t),o?xl.addScaledVector(If,h):xl.addScaledVector(If.sub(e),h))}e.add(xl)}return e}raycast(t,e){let i=this.geometry,n=this.material,r=this.matrixWorld;n!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),dl.copy(i.boundingSphere),dl.applyMatrix4(r),er.copy(t.ray).recast(t.near),!(dl.containsPoint(er.origin)===!1&&(er.intersectSphere(dl,tp)===null||er.origin.distanceToSquared(tp)>(t.far-t.near)**2))&&($d.copy(r).invert(),er.copy(t.ray).applyMatrix4($d),!(i.boundingBox!==null&&er.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,er)))}_computeIntersections(t,e,i){let n,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,u=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,x=u.length;p<x;p++){let m=u[p],g=o[m.materialIndex],y=Math.max(m.start,d.start),A=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let _=y,M=A;_<M;_+=3){let b=a.getX(_),S=a.getX(_+1),T=a.getX(_+2);n=vl(this,g,t,i,l,h,f,b,S,T),n&&(n.faceIndex=Math.floor(_/3),n.face.materialIndex=m.materialIndex,e.push(n))}}else{let p=Math.max(0,d.start),x=Math.min(a.count,d.start+d.count);for(let m=p,g=x;m<g;m+=3){let y=a.getX(m),A=a.getX(m+1),_=a.getX(m+2);n=vl(this,o,t,i,l,h,f,y,A,_),n&&(n.faceIndex=Math.floor(m/3),e.push(n))}}else if(c!==void 0)if(Array.isArray(o))for(let p=0,x=u.length;p<x;p++){let m=u[p],g=o[m.materialIndex],y=Math.max(m.start,d.start),A=Math.min(c.count,Math.min(m.start+m.count,d.start+d.count));for(let _=y,M=A;_<M;_+=3){let b=_,S=_+1,T=_+2;n=vl(this,g,t,i,l,h,f,b,S,T),n&&(n.faceIndex=Math.floor(_/3),n.face.materialIndex=m.materialIndex,e.push(n))}}else{let p=Math.max(0,d.start),x=Math.min(c.count,d.start+d.count);for(let m=p,g=x;m<g;m+=3){let y=m,A=m+1,_=m+2;n=vl(this,o,t,i,l,h,f,y,A,_),n&&(n.faceIndex=Math.floor(m/3),e.push(n))}}}};function a1(s,t,e,i,n,r,o,a){let c;if(t.side===Ai?c=i.intersectTriangle(o,r,n,!0,a):c=i.intersectTriangle(n,r,o,t.side===ss,a),c===null)return null;yl.copy(a),yl.applyMatrix4(s.matrixWorld);let l=e.ray.origin.distanceTo(yl);return l<e.near||l>e.far?null:{distance:l,point:yl.clone(),object:s}}function vl(s,t,e,i,n,r,o,a,c,l){s.getVertexPosition(a,pl),s.getVertexPosition(c,ml),s.getVertexPosition(l,gl);let h=a1(s,t,e,i,pl,ml,gl,ep);if(h){let f=new B;es.getBarycoord(ep,pl,ml,gl,f),n&&(h.uv=es.getInterpolatedAttribute(n,a,c,l,f,new ie)),r&&(h.uv1=es.getInterpolatedAttribute(r,a,c,l,f,new ie)),o&&(h.normal=es.getInterpolatedAttribute(o,a,c,l,f,new B),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let u={a,b:c,c:l,normal:new B,materialIndex:0};es.getNormal(pl,ml,gl,u.normal),h.face=u,h.barycoord=f}return h}var oo=class s extends je{constructor(t=1,e=1,i=1,n=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:n,heightSegments:r,depthSegments:o};let a=this;n=Math.floor(n),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],h=[],f=[],u=0,d=0;p("z","y","x",-1,-1,i,e,t,o,r,0),p("z","y","x",1,-1,i,e,-t,o,r,1),p("x","z","y",1,1,t,i,e,n,o,2),p("x","z","y",1,-1,t,i,-e,n,o,3),p("x","y","z",1,-1,t,e,i,n,r,4),p("x","y","z",-1,-1,t,e,-i,n,r,5),this.setIndex(c),this.setAttribute("position",new He(l,3)),this.setAttribute("normal",new He(h,3)),this.setAttribute("uv",new He(f,2));function p(x,m,g,y,A,_,M,b,S,T,w){let v=_/S,E=M/T,D=_/2,P=M/2,I=b/2,k=S+1,z=T+1,Z=0,V=0,O=new B;for(let G=0;G<z;G++){let ct=G*E-P;for(let ot=0;ot<k;ot++){let gt=ot*v-D;O[x]=gt*y,O[m]=ct*A,O[g]=I,l.push(O.x,O.y,O.z),O[x]=0,O[m]=0,O[g]=b>0?1:-1,h.push(O.x,O.y,O.z),f.push(ot/S),f.push(1-G/T),Z+=1}}for(let G=0;G<T;G++)for(let ct=0;ct<S;ct++){let ot=u+ct+k*G,gt=u+ct+k*(G+1),Wt=u+(ct+1)+k*(G+1),qt=u+(ct+1)+k*G;c.push(ot,gt,qt),c.push(gt,Wt,qt),V+=6}a.addGroup(d,V,w),d+=V,u+=Z}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function dr(s){let t={};for(let e in s){t[e]={};for(let i in s[e]){let n=s[e][i];n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)?n.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=n.clone():Array.isArray(n)?t[e][i]=n.slice():t[e][i]=n}}return t}function Li(s){let t={};for(let e=0;e<s.length;e++){let i=dr(s[e]);for(let n in i)t[n]=i[n]}return t}function l1(s){let t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function du(s){let t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Me.workingColorSpace}var th={clone:dr,merge:Li},c1=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,h1=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ve=class extends Rn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=c1,this.fragmentShader=h1,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=dr(t.uniforms),this.uniformsGroups=l1(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let n in this.uniforms){let o=this.uniforms[n].value;o&&o.isTexture?e.uniforms[n]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[n]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[n]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[n]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[n]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[n]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[n]={type:"m4",value:o.toArray()}:e.uniforms[n]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let n in this.extensions)this.extensions[n]===!0&&(i[n]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}},ia=class extends ai{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new me,this.projectionMatrix=new me,this.projectionMatrixInverse=new me,this.coordinateSystem=Qi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Es=new B,ip=new ie,np=new ie,Ye=class extends ia{constructor(t=50,e=1,i=.1,n=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=n,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=zl*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(hf*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return zl*2*Math.atan(Math.tan(hf*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Es.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Es.x,Es.y).multiplyScalar(-t/Es.z),Es.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Es.x,Es.y).multiplyScalar(-t/Es.z)}getViewSize(t,e){return this.getViewBounds(t,ip,np),e.subVectors(np,ip)}setViewOffset(t,e,i,n,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(hf*.5*this.fov)/this.zoom,i=2*e,n=this.aspect*i,r=-.5*n,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*n/c,e-=o.offsetY*i/l,n*=o.width/c,i*=o.height/l}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+n,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Yr=-90,Qr=1,Is=class extends ai{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let n=new Ye(Yr,Qr,t,e);n.layers=this.layers,this.add(n);let r=new Ye(Yr,Qr,t,e);r.layers=this.layers,this.add(r);let o=new Ye(Yr,Qr,t,e);o.layers=this.layers,this.add(o);let a=new Ye(Yr,Qr,t,e);a.layers=this.layers,this.add(a);let c=new Ye(Yr,Qr,t,e);c.layers=this.layers,this.add(c);let l=new Ye(Yr,Qr,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,n,r,o,a,c]=e;for(let l of e)this.remove(l);if(t===Qi)i.up.set(0,1,0),i.lookAt(1,0,0),n.up.set(0,1,0),n.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Zo)i.up.set(0,-1,0),i.lookAt(-1,0,0),n.up.set(0,-1,0),n.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:n}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,h]=this.children,f=t.getRenderTarget(),u=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let x=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,n),t.render(e,r),t.setRenderTarget(i,1,n),t.render(e,o),t.setRenderTarget(i,2,n),t.render(e,a),t.setRenderTarget(i,3,n),t.render(e,c),t.setRenderTarget(i,4,n),t.render(e,l),i.texture.generateMipmaps=x,t.setRenderTarget(i,5,n),t.render(e,h),t.setRenderTarget(f,u,d),t.xr.enabled=p,i.texture.needsPMREMUpdate=!0}},na=class extends _i{constructor(t=[],e=hr,i,n,r,o,a,c,l,h){super(t,e,i,n,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Ls=class extends Ri{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},n=[i,i,i,i,i,i];this.texture=new na(n),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},n=new oo(5,5,5),r=new ve({name:"CubemapFromEquirect",uniforms:dr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Ai,blending:cs});r.uniforms.tEquirect.value=e;let o=new le(n,r),a=e.minFilter;return e.minFilter===Zi&&(e.minFilter=Qe),new Is(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,i=!0,n=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,n);t.setRenderTarget(r)}},be=class extends ai{constructor(){super(),this.isGroup=!0,this.type="Group"}},f1={type:"move"},ao=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new be,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new be,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new B,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new B),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new be,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new B,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new B),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let n=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(let x of t.hand.values()){let m=e.getJointPose(x,i),g=this._getHandJoint(l,x);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.rotation,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let h=l.joints["index-finger-tip"],f=l.joints["thumb-tip"],u=h.position.distanceTo(f.position),d=.02,p=.005;l.inputState.pinching&&u>d+p?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&u<=d-p&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(n=e.getPose(t.targetRaySpace,i),n===null&&r!==null&&(n=r),n!==null&&(a.matrix.fromArray(n.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,n.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(n.linearVelocity)):a.hasLinearVelocity=!1,n.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(n.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(f1)))}return a!==null&&(a.visible=n!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new be;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},sa=class s{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Zt(t),this.density=e}clone(){return new s(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Ps=class extends ai{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new hn,this.environmentIntensity=1,this.environmentRotation=new hn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}},Gl=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Fl,this.updateRanges=[],this.version=0,this.uuid=Ds()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let n=0,r=this.stride;n<r;n++)this.array[t+n]=e.array[i+n];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ds()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(e,this.stride);return i.setUsage(this.usage),i}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ds()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},zi=new B,ra=class s{constructor(t,e,i,n=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=n}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)zi.fromBufferAttribute(this,e),zi.applyMatrix4(t),this.setXYZ(e,zi.x,zi.y,zi.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)zi.fromBufferAttribute(this,e),zi.applyNormalMatrix(t),this.setXYZ(e,zi.x,zi.y,zi.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)zi.fromBufferAttribute(this,e),zi.transformDirection(t),this.setXYZ(e,zi.x,zi.y,zi.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=On(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=Ne(i,this.array)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=Ne(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=Ne(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=Ne(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=Ne(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=On(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=On(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=On(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=On(e,this.array)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=Ne(e,this.array),i=Ne(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=Ne(e,this.array),i=Ne(i,this.array),n=Ne(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=n,this}setXYZW(t,e,i,n,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=Ne(e,this.array),i=Ne(i,this.array),n=Ne(n,this.array),r=Ne(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=n,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let n=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[n+r])}return new Ve(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new s(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let n=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[n+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},ar=class extends Rn{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Zt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},jr,Bo=new B,Zr=new B,Jr=new B,Kr=new ie,Vo=new ie,am=new me,_l=new B,Ho=new B,Al=new B,sp=new ie,Lf=new ie,rp=new ie,lo=class extends ai{constructor(t=new ar){if(super(),this.isSprite=!0,this.type="Sprite",jr===void 0){jr=new je;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new Gl(e,5);jr.setIndex([0,1,2,0,2,3]),jr.setAttribute("position",new ra(i,3,0,!1)),jr.setAttribute("uv",new ra(i,2,3,!1))}this.geometry=jr,this.material=t,this.center=new ie(.5,.5),this.count=1}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Zr.setFromMatrixScale(this.matrixWorld),am.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Jr.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Zr.multiplyScalar(-Jr.z);let i=this.material.rotation,n,r;i!==0&&(r=Math.cos(i),n=Math.sin(i));let o=this.center;Ml(_l.set(-.5,-.5,0),Jr,o,Zr,n,r),Ml(Ho.set(.5,-.5,0),Jr,o,Zr,n,r),Ml(Al.set(.5,.5,0),Jr,o,Zr,n,r),sp.set(0,0),Lf.set(1,0),rp.set(1,1);let a=t.ray.intersectTriangle(_l,Ho,Al,!1,Bo);if(a===null&&(Ml(Ho.set(-.5,.5,0),Jr,o,Zr,n,r),Lf.set(0,1),a=t.ray.intersectTriangle(_l,Al,Ho,!1,Bo),a===null))return;let c=t.ray.origin.distanceTo(Bo);c<t.near||c>t.far||e.push({distance:c,point:Bo.clone(),uv:es.getInterpolation(Bo,_l,Ho,Al,sp,Lf,rp,new ie),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}};function Ml(s,t,e,i,n,r){Kr.subVectors(s,e).addScalar(.5).multiply(i),n!==void 0?(Vo.x=r*Kr.x-n*Kr.y,Vo.y=n*Kr.x+r*Kr.y):Vo.copy(Kr),s.copy(t),s.x+=Vo.x,s.y+=Vo.y,s.applyMatrix4(am)}var Bi=class extends _i{constructor(t=null,e=1,i=1,n,r,o,a,c,l=ji,h=ji,f,u){super(null,o,a,c,l,h,n,r,f,u),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Vi=class extends Ve{constructor(t,e,i,n=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=n}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},$r=new me,op=new me,wl=[],ap=new Di,u1=new me,Go=new le,Wo=new Ke,oa=class extends le{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Vi(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let n=0;n<i;n++)this.setMatrixAt(n,u1)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Di),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,$r),ap.copy(t.boundingBox).applyMatrix4($r),this.boundingBox.union(ap)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ke),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,$r),Wo.copy(t.boundingSphere).applyMatrix4($r),this.boundingSphere.union(Wo)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,n=this.morphTexture.source.data.data,r=i.length+1,o=t*r+1;for(let a=0;a<i.length;a++)i[a]=n[o+a]}raycast(t,e){let i=this.matrixWorld,n=this.count;if(Go.geometry=this.geometry,Go.material=this.material,Go.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Wo.copy(this.boundingSphere),Wo.applyMatrix4(i),t.ray.intersectsSphere(Wo)!==!1))for(let r=0;r<n;r++){this.getMatrixAt(r,$r),op.multiplyMatrices(i,$r),Go.matrixWorld=op,Go.raycast(t,wl);for(let o=0,a=wl.length;o<a;o++){let c=wl[o];c.instanceId=r,c.object=this,e.push(c)}wl.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Vi(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let i=e.morphTargetInfluences,n=i.length+1;this.morphTexture===null&&(this.morphTexture=new Bi(new Float32Array(n*this.count),n,this.count,wc,cn));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<i.length;l++)o+=i[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=n*t;r[c]=a,r.set(i,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Pf=new B,d1=new B,p1=new de,Yi=class{constructor(t=new B(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,n){return this.normal.set(t,e,i),this.constant=n,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let n=Pf.subVectors(i,e).cross(d1.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(n,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let i=t.delta(Pf),n=this.normal.dot(i);if(n===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/n;return r<0||r>1?null:e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||p1.getNormalMatrix(t),n=this.coplanarPoint(Pf).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-n.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},ir=new Ke,m1=new ie(.5,.5),bl=new B,Ns=class{constructor(t=new Yi,e=new Yi,i=new Yi,n=new Yi,r=new Yi,o=new Yi){this.planes=[t,e,i,n,r,o]}set(t,e,i,n,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(n),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Qi,i=!1){let n=this.planes,r=t.elements,o=r[0],a=r[1],c=r[2],l=r[3],h=r[4],f=r[5],u=r[6],d=r[7],p=r[8],x=r[9],m=r[10],g=r[11],y=r[12],A=r[13],_=r[14],M=r[15];if(n[0].setComponents(l-o,d-h,g-p,M-y).normalize(),n[1].setComponents(l+o,d+h,g+p,M+y).normalize(),n[2].setComponents(l+a,d+f,g+x,M+A).normalize(),n[3].setComponents(l-a,d-f,g-x,M-A).normalize(),i)n[4].setComponents(c,u,m,_).normalize(),n[5].setComponents(l-c,d-u,g-m,M-_).normalize();else if(n[4].setComponents(l-c,d-u,g-m,M-_).normalize(),e===Qi)n[5].setComponents(l+c,d+u,g+m,M+_).normalize();else if(e===Zo)n[5].setComponents(c,u,m,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ir.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ir.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ir)}intersectsSprite(t){ir.center.set(0,0,0);let e=m1.distanceTo(t.center);return ir.radius=.7071067811865476+e,ir.applyMatrix4(t.matrixWorld),this.intersectsSphere(ir)}intersectsSphere(t){let e=this.planes,i=t.center,n=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<n)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let n=e[i];if(bl.x=n.normal.x>0?t.max.x:t.min.x,bl.y=n.normal.y>0?t.max.y:t.min.y,bl.z=n.normal.z>0?t.max.z:t.min.z,n.distanceToPoint(bl)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Un=new me,kn=new Ns,Wl=class s{constructor(){this.coordinateSystem=Qi}intersectsObject(t,e){if(!e.isArrayCamera||e.cameras.length===0)return!1;for(let i=0;i<e.cameras.length;i++){let n=e.cameras[i];if(Un.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),kn.setFromProjectionMatrix(Un,n.coordinateSystem,n.reversedDepth),kn.intersectsObject(t))return!0}return!1}intersectsSprite(t,e){if(!e||!e.cameras||e.cameras.length===0)return!1;for(let i=0;i<e.cameras.length;i++){let n=e.cameras[i];if(Un.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),kn.setFromProjectionMatrix(Un,n.coordinateSystem,n.reversedDepth),kn.intersectsSprite(t))return!0}return!1}intersectsSphere(t,e){if(!e||!e.cameras||e.cameras.length===0)return!1;for(let i=0;i<e.cameras.length;i++){let n=e.cameras[i];if(Un.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),kn.setFromProjectionMatrix(Un,n.coordinateSystem,n.reversedDepth),kn.intersectsSphere(t))return!0}return!1}intersectsBox(t,e){if(!e||!e.cameras||e.cameras.length===0)return!1;for(let i=0;i<e.cameras.length;i++){let n=e.cameras[i];if(Un.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),kn.setFromProjectionMatrix(Un,n.coordinateSystem,n.reversedDepth),kn.intersectsBox(t))return!0}return!1}containsPoint(t,e){if(!e||!e.cameras||e.cameras.length===0)return!1;for(let i=0;i<e.cameras.length;i++){let n=e.cameras[i];if(Un.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),kn.setFromProjectionMatrix(Un,n.coordinateSystem,n.reversedDepth),kn.containsPoint(t))return!0}return!1}clone(){return new s}};function Nf(s,t){return s-t}function g1(s,t){return s.z-t.z}function x1(s,t){return t.z-s.z}var Xf=class{constructor(){this.index=0,this.pool=[],this.list=[]}push(t,e,i,n){let r=this.pool,o=this.list;this.index>=r.length&&r.push({start:-1,count:-1,z:-1,index:-1});let a=r[this.index];o.push(a),this.index++,a.start=t,a.count=e,a.z=i,a.index=n}reset(){this.list.length=0,this.index=0}},Xi=new me,y1=new Zt(1,1,1),lp=new Ns,v1=new Wl,Sl=new Di,nr=new Ke,qo=new B,cp=new B,_1=new B,Uf=new Xf,Ci=new le,Tl=[];function A1(s,t,e=0){let i=t.itemSize;if(s.isInterleavedBufferAttribute||s.array.constructor!==t.array.constructor){let n=s.count;for(let r=0;r<n;r++)for(let o=0;o<i;o++)t.setComponent(r+e,o,s.getComponent(r,o))}else t.array.set(s.array,e*i);t.needsUpdate=!0}function sr(s,t){if(s.constructor!==t.constructor){let e=Math.min(s.length,t.length);for(let i=0;i<e;i++)t[i]=s[i]}else{let e=Math.min(s.length,t.length);t.set(new s.constructor(s.buffer,0,e))}}var aa=class extends le{constructor(t,e,i=e*2,n){super(new je,n),this.isBatchedMesh=!0,this.perObjectFrustumCulled=!0,this.sortObjects=!0,this.boundingBox=null,this.boundingSphere=null,this.customSort=null,this._instanceInfo=[],this._geometryInfo=[],this._availableInstanceIds=[],this._availableGeometryIds=[],this._nextIndexStart=0,this._nextVertexStart=0,this._geometryCount=0,this._visibilityChanged=!0,this._geometryInitialized=!1,this._maxInstanceCount=t,this._maxVertexCount=e,this._maxIndexCount=i,this._multiDrawCounts=new Int32Array(t),this._multiDrawStarts=new Int32Array(t),this._multiDrawCount=0,this._multiDrawInstances=null,this._matricesTexture=null,this._indirectTexture=null,this._colorsTexture=null,this._initMatricesTexture(),this._initIndirectTexture()}get maxInstanceCount(){return this._maxInstanceCount}get instanceCount(){return this._instanceInfo.length-this._availableInstanceIds.length}get unusedVertexCount(){return this._maxVertexCount-this._nextVertexStart}get unusedIndexCount(){return this._maxIndexCount-this._nextIndexStart}_initMatricesTexture(){let t=Math.sqrt(this._maxInstanceCount*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4),i=new Bi(e,t,t,pi,cn);this._matricesTexture=i}_initIndirectTexture(){let t=Math.sqrt(this._maxInstanceCount);t=Math.ceil(t);let e=new Uint32Array(t*t),i=new Bi(e,t,t,va,fs);this._indirectTexture=i}_initColorsTexture(){let t=Math.sqrt(this._maxInstanceCount);t=Math.ceil(t);let e=new Float32Array(t*t*4).fill(1),i=new Bi(e,t,t,pi,cn);i.colorSpace=Me.workingColorSpace,this._colorsTexture=i}_initializeGeometry(t){let e=this.geometry,i=this._maxVertexCount,n=this._maxIndexCount;if(this._geometryInitialized===!1){for(let r in t.attributes){let o=t.getAttribute(r),{array:a,itemSize:c,normalized:l}=o,h=new a.constructor(i*c),f=new Ve(h,c,l);e.setAttribute(r,f)}if(t.getIndex()!==null){let r=i>65535?new Uint32Array(n):new Uint16Array(n);e.setIndex(new Ve(r,1))}this._geometryInitialized=!0}}_validateGeometry(t){let e=this.geometry;if(!!t.getIndex()!=!!e.getIndex())throw new Error('THREE.BatchedMesh: All geometries must consistently have "index".');for(let i in e.attributes){if(!t.hasAttribute(i))throw new Error(`THREE.BatchedMesh: Added geometry missing "${i}". All geometries must have consistent attributes.`);let n=t.getAttribute(i),r=e.getAttribute(i);if(n.itemSize!==r.itemSize||n.normalized!==r.normalized)throw new Error("THREE.BatchedMesh: All attributes must have a consistent itemSize and normalized value.")}}validateInstanceId(t){let e=this._instanceInfo;if(t<0||t>=e.length||e[t].active===!1)throw new Error(`THREE.BatchedMesh: Invalid instanceId ${t}. Instance is either out of range or has been deleted.`)}validateGeometryId(t){let e=this._geometryInfo;if(t<0||t>=e.length||e[t].active===!1)throw new Error(`THREE.BatchedMesh: Invalid geometryId ${t}. Geometry is either out of range or has been deleted.`)}setCustomSort(t){return this.customSort=t,this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Di);let t=this.boundingBox,e=this._instanceInfo;t.makeEmpty();for(let i=0,n=e.length;i<n;i++){if(e[i].active===!1)continue;let r=e[i].geometryIndex;this.getMatrixAt(i,Xi),this.getBoundingBoxAt(r,Sl).applyMatrix4(Xi),t.union(Sl)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ke);let t=this.boundingSphere,e=this._instanceInfo;t.makeEmpty();for(let i=0,n=e.length;i<n;i++){if(e[i].active===!1)continue;let r=e[i].geometryIndex;this.getMatrixAt(i,Xi),this.getBoundingSphereAt(r,nr).applyMatrix4(Xi),t.union(nr)}}addInstance(t){if(this._instanceInfo.length>=this.maxInstanceCount&&this._availableInstanceIds.length===0)throw new Error("THREE.BatchedMesh: Maximum item count reached.");let i={visible:!0,active:!0,geometryIndex:t},n=null;this._availableInstanceIds.length>0?(this._availableInstanceIds.sort(Nf),n=this._availableInstanceIds.shift(),this._instanceInfo[n]=i):(n=this._instanceInfo.length,this._instanceInfo.push(i));let r=this._matricesTexture;Xi.identity().toArray(r.image.data,n*16),r.needsUpdate=!0;let o=this._colorsTexture;return o&&(y1.toArray(o.image.data,n*4),o.needsUpdate=!0),this._visibilityChanged=!0,n}addGeometry(t,e=-1,i=-1){this._initializeGeometry(t),this._validateGeometry(t);let n={vertexStart:-1,vertexCount:-1,reservedVertexCount:-1,indexStart:-1,indexCount:-1,reservedIndexCount:-1,start:-1,count:-1,boundingBox:null,boundingSphere:null,active:!0},r=this._geometryInfo;n.vertexStart=this._nextVertexStart,n.reservedVertexCount=e===-1?t.getAttribute("position").count:e;let o=t.getIndex();if(o!==null&&(n.indexStart=this._nextIndexStart,n.reservedIndexCount=i===-1?o.count:i),n.indexStart!==-1&&n.indexStart+n.reservedIndexCount>this._maxIndexCount||n.vertexStart+n.reservedVertexCount>this._maxVertexCount)throw new Error("THREE.BatchedMesh: Reserved space request exceeds the maximum buffer size.");let c;return this._availableGeometryIds.length>0?(this._availableGeometryIds.sort(Nf),c=this._availableGeometryIds.shift(),r[c]=n):(c=this._geometryCount,this._geometryCount++,r.push(n)),this.setGeometryAt(c,t),this._nextIndexStart=n.indexStart+n.reservedIndexCount,this._nextVertexStart=n.vertexStart+n.reservedVertexCount,c}setGeometryAt(t,e){if(t>=this._geometryCount)throw new Error("THREE.BatchedMesh: Maximum geometry count reached.");this._validateGeometry(e);let i=this.geometry,n=i.getIndex()!==null,r=i.getIndex(),o=e.getIndex(),a=this._geometryInfo[t];if(n&&o.count>a.reservedIndexCount||e.attributes.position.count>a.reservedVertexCount)throw new Error("THREE.BatchedMesh: Reserved space not large enough for provided geometry.");let c=a.vertexStart,l=a.reservedVertexCount;a.vertexCount=e.getAttribute("position").count;for(let h in i.attributes){let f=e.getAttribute(h),u=i.getAttribute(h);A1(f,u,c);let d=f.itemSize;for(let p=f.count,x=l;p<x;p++){let m=c+p;for(let g=0;g<d;g++)u.setComponent(m,g,0)}u.needsUpdate=!0,u.addUpdateRange(c*d,l*d)}if(n){let h=a.indexStart,f=a.reservedIndexCount;a.indexCount=e.getIndex().count;for(let u=0;u<o.count;u++)r.setX(h+u,c+o.getX(u));for(let u=o.count,d=f;u<d;u++)r.setX(h+u,c);r.needsUpdate=!0,r.addUpdateRange(h,a.reservedIndexCount)}return a.start=n?a.indexStart:a.vertexStart,a.count=n?a.indexCount:a.vertexCount,a.boundingBox=null,e.boundingBox!==null&&(a.boundingBox=e.boundingBox.clone()),a.boundingSphere=null,e.boundingSphere!==null&&(a.boundingSphere=e.boundingSphere.clone()),this._visibilityChanged=!0,t}deleteGeometry(t){let e=this._geometryInfo;if(t>=e.length||e[t].active===!1)return this;let i=this._instanceInfo;for(let n=0,r=i.length;n<r;n++)i[n].active&&i[n].geometryIndex===t&&this.deleteInstance(n);return e[t].active=!1,this._availableGeometryIds.push(t),this._visibilityChanged=!0,this}deleteInstance(t){return this.validateInstanceId(t),this._instanceInfo[t].active=!1,this._availableInstanceIds.push(t),this._visibilityChanged=!0,this}optimize(){let t=0,e=0,i=this._geometryInfo,n=i.map((o,a)=>a).sort((o,a)=>i[o].vertexStart-i[a].vertexStart),r=this.geometry;for(let o=0,a=i.length;o<a;o++){let c=n[o],l=i[c];if(l.active!==!1){if(r.index!==null){if(l.indexStart!==e){let{indexStart:h,vertexStart:f,reservedIndexCount:u}=l,d=r.index,p=d.array,x=t-f;for(let m=h;m<h+u;m++)p[m]=p[m]+x;d.array.copyWithin(e,h,h+u),d.addUpdateRange(e,u),l.indexStart=e}e+=l.reservedIndexCount}if(l.vertexStart!==t){let{vertexStart:h,reservedVertexCount:f}=l,u=r.attributes;for(let d in u){let p=u[d],{array:x,itemSize:m}=p;x.copyWithin(t*m,h*m,(h+f)*m),p.addUpdateRange(t*m,f*m)}l.vertexStart=t}t+=l.reservedVertexCount,l.start=r.index?l.indexStart:l.vertexStart,this._nextIndexStart=r.index?l.indexStart+l.reservedIndexCount:0,this._nextVertexStart=l.vertexStart+l.reservedVertexCount}}return this}getBoundingBoxAt(t,e){if(t>=this._geometryCount)return null;let i=this.geometry,n=this._geometryInfo[t];if(n.boundingBox===null){let r=new Di,o=i.index,a=i.attributes.position;for(let c=n.start,l=n.start+n.count;c<l;c++){let h=c;o&&(h=o.getX(h)),r.expandByPoint(qo.fromBufferAttribute(a,h))}n.boundingBox=r}return e.copy(n.boundingBox),e}getBoundingSphereAt(t,e){if(t>=this._geometryCount)return null;let i=this.geometry,n=this._geometryInfo[t];if(n.boundingSphere===null){let r=new Ke;this.getBoundingBoxAt(t,Sl),Sl.getCenter(r.center);let o=i.index,a=i.attributes.position,c=0;for(let l=n.start,h=n.start+n.count;l<h;l++){let f=l;o&&(f=o.getX(f)),qo.fromBufferAttribute(a,f),c=Math.max(c,r.center.distanceToSquared(qo))}r.radius=Math.sqrt(c),n.boundingSphere=r}return e.copy(n.boundingSphere),e}setMatrixAt(t,e){this.validateInstanceId(t);let i=this._matricesTexture,n=this._matricesTexture.image.data;return e.toArray(n,t*16),i.needsUpdate=!0,this}getMatrixAt(t,e){return this.validateInstanceId(t),e.fromArray(this._matricesTexture.image.data,t*16)}setColorAt(t,e){return this.validateInstanceId(t),this._colorsTexture===null&&this._initColorsTexture(),e.toArray(this._colorsTexture.image.data,t*4),this._colorsTexture.needsUpdate=!0,this}getColorAt(t,e){return this.validateInstanceId(t),e.fromArray(this._colorsTexture.image.data,t*4)}setVisibleAt(t,e){return this.validateInstanceId(t),this._instanceInfo[t].visible===e?this:(this._instanceInfo[t].visible=e,this._visibilityChanged=!0,this)}getVisibleAt(t){return this.validateInstanceId(t),this._instanceInfo[t].visible}setGeometryIdAt(t,e){return this.validateInstanceId(t),this.validateGeometryId(e),this._instanceInfo[t].geometryIndex=e,this}getGeometryIdAt(t){return this.validateInstanceId(t),this._instanceInfo[t].geometryIndex}getGeometryRangeAt(t,e={}){this.validateGeometryId(t);let i=this._geometryInfo[t];return e.vertexStart=i.vertexStart,e.vertexCount=i.vertexCount,e.reservedVertexCount=i.reservedVertexCount,e.indexStart=i.indexStart,e.indexCount=i.indexCount,e.reservedIndexCount=i.reservedIndexCount,e.start=i.start,e.count=i.count,e}setInstanceCount(t){let e=this._availableInstanceIds,i=this._instanceInfo;for(e.sort(Nf);e[e.length-1]===i.length-1;)i.pop(),e.pop();if(t<i.length)throw new Error(`BatchedMesh: Instance ids outside the range ${t} are being used. Cannot shrink instance count.`);let n=new Int32Array(t),r=new Int32Array(t);sr(this._multiDrawCounts,n),sr(this._multiDrawStarts,r),this._multiDrawCounts=n,this._multiDrawStarts=r,this._maxInstanceCount=t;let o=this._indirectTexture,a=this._matricesTexture,c=this._colorsTexture;o.dispose(),this._initIndirectTexture(),sr(o.image.data,this._indirectTexture.image.data),a.dispose(),this._initMatricesTexture(),sr(a.image.data,this._matricesTexture.image.data),c&&(c.dispose(),this._initColorsTexture(),sr(c.image.data,this._colorsTexture.image.data))}setGeometrySize(t,e){let i=[...this._geometryInfo].filter(a=>a.active);if(Math.max(...i.map(a=>a.vertexStart+a.reservedVertexCount))>t)throw new Error(`BatchedMesh: Geometry vertex values are being used outside the range ${e}. Cannot shrink further.`);if(this.geometry.index&&Math.max(...i.map(c=>c.indexStart+c.reservedIndexCount))>e)throw new Error(`BatchedMesh: Geometry index values are being used outside the range ${e}. Cannot shrink further.`);let r=this.geometry;r.dispose(),this._maxVertexCount=t,this._maxIndexCount=e,this._geometryInitialized&&(this._geometryInitialized=!1,this.geometry=new je,this._initializeGeometry(r));let o=this.geometry;r.index&&sr(r.index.array,o.index.array);for(let a in r.attributes)sr(r.attributes[a].array,o.attributes[a].array)}raycast(t,e){let i=this._instanceInfo,n=this._geometryInfo,r=this.matrixWorld,o=this.geometry;Ci.material=this.material,Ci.geometry.index=o.index,Ci.geometry.attributes=o.attributes,Ci.geometry.boundingBox===null&&(Ci.geometry.boundingBox=new Di),Ci.geometry.boundingSphere===null&&(Ci.geometry.boundingSphere=new Ke);for(let a=0,c=i.length;a<c;a++){if(!i[a].visible||!i[a].active)continue;let l=i[a].geometryIndex,h=n[l];Ci.geometry.setDrawRange(h.start,h.count),this.getMatrixAt(a,Ci.matrixWorld).premultiply(r),this.getBoundingBoxAt(l,Ci.geometry.boundingBox),this.getBoundingSphereAt(l,Ci.geometry.boundingSphere),Ci.raycast(t,Tl);for(let f=0,u=Tl.length;f<u;f++){let d=Tl[f];d.object=this,d.batchId=a,e.push(d)}Tl.length=0}Ci.material=null,Ci.geometry.index=null,Ci.geometry.attributes={},Ci.geometry.setDrawRange(0,1/0)}copy(t){return super.copy(t),this.geometry=t.geometry.clone(),this.perObjectFrustumCulled=t.perObjectFrustumCulled,this.sortObjects=t.sortObjects,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this._geometryInfo=t._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox!==null?e.boundingBox.clone():null,boundingSphere:e.boundingSphere!==null?e.boundingSphere.clone():null})),this._instanceInfo=t._instanceInfo.map(e=>({...e})),this._availableInstanceIds=t._availableInstanceIds.slice(),this._availableGeometryIds=t._availableGeometryIds.slice(),this._nextIndexStart=t._nextIndexStart,this._nextVertexStart=t._nextVertexStart,this._geometryCount=t._geometryCount,this._maxInstanceCount=t._maxInstanceCount,this._maxVertexCount=t._maxVertexCount,this._maxIndexCount=t._maxIndexCount,this._geometryInitialized=t._geometryInitialized,this._multiDrawCounts=t._multiDrawCounts.slice(),this._multiDrawStarts=t._multiDrawStarts.slice(),this._indirectTexture=t._indirectTexture.clone(),this._indirectTexture.image.data=this._indirectTexture.image.data.slice(),this._matricesTexture=t._matricesTexture.clone(),this._matricesTexture.image.data=this._matricesTexture.image.data.slice(),this._colorsTexture!==null&&(this._colorsTexture=t._colorsTexture.clone(),this._colorsTexture.image.data=this._colorsTexture.image.data.slice()),this}dispose(){this.geometry.dispose(),this._matricesTexture.dispose(),this._matricesTexture=null,this._indirectTexture.dispose(),this._indirectTexture=null,this._colorsTexture!==null&&(this._colorsTexture.dispose(),this._colorsTexture=null)}onBeforeRender(t,e,i,n,r){if(!this._visibilityChanged&&!this.perObjectFrustumCulled&&!this.sortObjects)return;let o=n.getIndex(),a=o===null?1:o.array.BYTES_PER_ELEMENT,c=this._instanceInfo,l=this._multiDrawStarts,h=this._multiDrawCounts,f=this._geometryInfo,u=this.perObjectFrustumCulled,d=this._indirectTexture,p=d.image.data,x=i.isArrayCamera?v1:lp;u&&!i.isArrayCamera&&(Xi.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse).multiply(this.matrixWorld),lp.setFromProjectionMatrix(Xi,i.coordinateSystem,i.reversedDepth));let m=0;if(this.sortObjects){Xi.copy(this.matrixWorld).invert(),qo.setFromMatrixPosition(i.matrixWorld).applyMatrix4(Xi),cp.set(0,0,-1).transformDirection(i.matrixWorld).transformDirection(Xi);for(let A=0,_=c.length;A<_;A++)if(c[A].visible&&c[A].active){let M=c[A].geometryIndex;this.getMatrixAt(A,Xi),this.getBoundingSphereAt(M,nr).applyMatrix4(Xi);let b=!1;if(u&&(b=!x.intersectsSphere(nr,i)),!b){let S=f[M],T=_1.subVectors(nr.center,qo).dot(cp);Uf.push(S.start,S.count,T,A)}}let g=Uf.list,y=this.customSort;y===null?g.sort(r.transparent?x1:g1):y.call(this,g,i);for(let A=0,_=g.length;A<_;A++){let M=g[A];l[m]=M.start*a,h[m]=M.count,p[m]=M.index,m++}Uf.reset()}else for(let g=0,y=c.length;g<y;g++)if(c[g].visible&&c[g].active){let A=c[g].geometryIndex,_=!1;if(u&&(this.getMatrixAt(g,Xi),this.getBoundingSphereAt(A,nr).applyMatrix4(Xi),_=!x.intersectsSphere(nr,i)),!_){let M=f[A];l[m]=M.start*a,h[m]=M.count,p[m]=g,m++}}d.needsUpdate=!0,this._multiDrawCount=m,this._visibilityChanged=!1}onBeforeShadow(t,e,i,n,r,o){this.onBeforeRender(t,null,n,r,o)}},co=class extends Rn{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Zt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},ql=new B,Xl=new B,hp=new me,Xo=new so,El=new Ke,kf=new B,fp=new B,Yl=class extends ai{constructor(t=new je,e=new co){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[0];for(let n=1,r=e.count;n<r;n++)ql.fromBufferAttribute(e,n-1),Xl.fromBufferAttribute(e,n),i[n]=i[n-1],i[n]+=ql.distanceTo(Xl);t.setAttribute("lineDistance",new He(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){let i=this.geometry,n=this.matrixWorld,r=t.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),El.copy(i.boundingSphere),El.applyMatrix4(n),El.radius+=r,t.ray.intersectsSphere(El)===!1)return;hp.copy(n).invert(),Xo.copy(t.ray).applyMatrix4(hp);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,h=i.index,u=i.attributes.position;if(h!==null){let d=Math.max(0,o.start),p=Math.min(h.count,o.start+o.count);for(let x=d,m=p-1;x<m;x+=l){let g=h.getX(x),y=h.getX(x+1),A=Cl(this,t,Xo,c,g,y,x);A&&e.push(A)}if(this.isLineLoop){let x=h.getX(p-1),m=h.getX(d),g=Cl(this,t,Xo,c,x,m,p-1);g&&e.push(g)}}else{let d=Math.max(0,o.start),p=Math.min(u.count,o.start+o.count);for(let x=d,m=p-1;x<m;x+=l){let g=Cl(this,t,Xo,c,x,x+1,x);g&&e.push(g)}if(this.isLineLoop){let x=Cl(this,t,Xo,c,p-1,d,p-1);x&&e.push(x)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=n.length;r<o;r++){let a=n[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Cl(s,t,e,i,n,r,o){let a=s.geometry.attributes.position;if(ql.fromBufferAttribute(a,n),Xl.fromBufferAttribute(a,r),e.distanceSqToSegment(ql,Xl,kf,fp)>i)return;kf.applyMatrix4(s.matrixWorld);let l=t.ray.origin.distanceTo(kf);if(!(l<t.near||l>t.far))return{distance:l,point:fp.clone().applyMatrix4(s.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:s}}var up=new B,dp=new B,la=class extends Yl{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[];for(let n=0,r=e.count;n<r;n+=2)up.fromBufferAttribute(e,n),dp.fromBufferAttribute(e,n+1),i[n]=n===0?0:i[n-1],i[n+1]=i[n]+up.distanceTo(dp);t.setAttribute("lineDistance",new He(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Ql=class extends Rn{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Zt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},pp=new me,Yf=new so,Dl=new Ke,Rl=new B,ca=class extends ai{constructor(t=new je,e=new Ql){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let i=this.geometry,n=this.matrixWorld,r=t.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Dl.copy(i.boundingSphere),Dl.applyMatrix4(n),Dl.radius+=r,t.ray.intersectsSphere(Dl)===!1)return;pp.copy(n).invert(),Yf.copy(t.ray).applyMatrix4(pp);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=i.index,f=i.attributes.position;if(l!==null){let u=Math.max(0,o.start),d=Math.min(l.count,o.start+o.count);for(let p=u,x=d;p<x;p++){let m=l.getX(p);Rl.fromBufferAttribute(f,m),mp(Rl,m,c,n,t,e,this)}}else{let u=Math.max(0,o.start),d=Math.min(f.count,o.start+o.count);for(let p=u,x=d;p<x;p++)Rl.fromBufferAttribute(f,p),mp(Rl,p,c,n,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=n.length;r<o;r++){let a=n[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function mp(s,t,e,i,n,r,o){let a=Yf.distanceSqToPoint(s);if(a<e){let c=new B;Yf.closestPointToPoint(s,c),c.applyMatrix4(i);let l=n.ray.origin.distanceTo(c);if(l<n.near||l>n.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var ha=class extends _i{constructor(t,e,i,n,r,o,a,c,l){super(t,e,i,n,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},fa=class extends _i{constructor(t,e,i=fs,n,r,o,a=ji,c=ji,l,h=eo,f=1){if(h!==eo&&h!==mo)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:f};super(u,n,r,o,a,c,h,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new no(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},ua=class extends _i{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}};var da=class s extends je{constructor(t=1,e=32,i=0,n=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:n},e=Math.max(3,e);let r=[],o=[],a=[],c=[],l=new B,h=new ie;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let f=0,u=3;f<=e;f++,u+=3){let d=i+f/e*n;l.x=t*Math.cos(d),l.y=t*Math.sin(d),o.push(l.x,l.y,l.z),a.push(0,0,1),h.x=(o[u]/t+1)/2,h.y=(o[u+1]/t+1)/2,c.push(h.x,h.y)}for(let f=1;f<=e;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new He(o,3)),this.setAttribute("normal",new He(a,3)),this.setAttribute("uv",new He(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.segments,t.thetaStart,t.thetaLength)}};var jl=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,n=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)i=this.getPoint(o/t),r+=i.distanceTo(n),e.push(r),n=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let i=this.getLengths(),n=0,r=i.length,o;e?o=e:o=t*i[r-1];let a=0,c=r-1,l;for(;a<=c;)if(n=Math.floor(a+(c-a)/2),l=i[n]-o,l<0)a=n+1;else if(l>0)c=n-1;else{c=n;break}if(n=c,i[n]===o)return n/(r-1);let h=i[n],u=i[n+1]-h,d=(o-h)/u;return(n+d)/(r-1)}getTangent(t,e){let n=t-1e-4,r=t+1e-4;n<0&&(n=0),r>1&&(r=1);let o=this.getPoint(n),a=this.getPoint(r),c=e||(o.isVector2?new ie:new B);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){let i=new B,n=[],r=[],o=[],a=new B,c=new me;for(let d=0;d<=t;d++){let p=d/t;n[d]=this.getTangentAt(p,new B)}r[0]=new B,o[0]=new B;let l=Number.MAX_VALUE,h=Math.abs(n[0].x),f=Math.abs(n[0].y),u=Math.abs(n[0].z);h<=l&&(l=h,i.set(1,0,0)),f<=l&&(l=f,i.set(0,1,0)),u<=l&&i.set(0,0,1),a.crossVectors(n[0],i).normalize(),r[0].crossVectors(n[0],a),o[0].crossVectors(n[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(n[d-1],n[d]),a.length()>Number.EPSILON){a.normalize();let p=Math.acos(ge(n[d-1].dot(n[d]),-1,1));r[d].applyMatrix4(c.makeRotationAxis(a,p))}o[d].crossVectors(n[d],r[d])}if(e===!0){let d=Math.acos(ge(r[0].dot(r[t]),-1,1));d/=t,n[0].dot(a.crossVectors(r[0],r[t]))>0&&(d=-d);for(let p=1;p<=t;p++)r[p].applyMatrix4(c.makeRotationAxis(n[p],d*p)),o[p].crossVectors(n[p],r[p])}return{tangents:n,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}};function pu(){let s=0,t=0,e=0,i=0;function n(r,o,a,c){s=r,t=a,e=-3*r+3*o-2*a-c,i=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){n(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,h,f){let u=(o-r)/l-(a-r)/(l+h)+(a-o)/h,d=(a-o)/h-(c-o)/(h+f)+(c-a)/f;u*=h,d*=h,n(o,a,u,d)},calc:function(r){let o=r*r,a=o*r;return s+t*r+e*o+i*a}}}var Il=new B,Of=new pu,Ff=new pu,zf=new pu,lr=class extends jl{constructor(t=[],e=!1,i="centripetal",n=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=n}getPoint(t,e=new B){let i=e,n=this.points,r=n.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,h;this.closed||a>0?l=n[(a-1)%r]:(Il.subVectors(n[0],n[1]).add(n[0]),l=Il);let f=n[a%r],u=n[(a+1)%r];if(this.closed||a+2<r?h=n[(a+2)%r]:(Il.subVectors(n[r-1],n[r-2]).add(n[r-1]),h=Il),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,p=Math.pow(l.distanceToSquared(f),d),x=Math.pow(f.distanceToSquared(u),d),m=Math.pow(u.distanceToSquared(h),d);x<1e-4&&(x=1),p<1e-4&&(p=x),m<1e-4&&(m=x),Of.initNonuniformCatmullRom(l.x,f.x,u.x,h.x,p,x,m),Ff.initNonuniformCatmullRom(l.y,f.y,u.y,h.y,p,x,m),zf.initNonuniformCatmullRom(l.z,f.z,u.z,h.z,p,x,m)}else this.curveType==="catmullrom"&&(Of.initCatmullRom(l.x,f.x,u.x,h.x,this.tension),Ff.initCatmullRom(l.y,f.y,u.y,h.y,this.tension),zf.initCatmullRom(l.z,f.z,u.z,h.z,this.tension));return i.set(Of.calc(c),Ff.calc(c),zf.calc(c)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let n=t.points[e];this.points.push(n.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let n=this.points[e];t.points.push(n.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let n=t.points[e];this.points.push(new B().fromArray(n))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};var ti=class s extends je{constructor(t=1,e=1,i=1,n=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:n};let r=t/2,o=e/2,a=Math.floor(i),c=Math.floor(n),l=a+1,h=c+1,f=t/a,u=e/c,d=[],p=[],x=[],m=[];for(let g=0;g<h;g++){let y=g*u-o;for(let A=0;A<l;A++){let _=A*f-r;p.push(_,-y,0),x.push(0,0,1),m.push(A/a),m.push(1-g/c)}}for(let g=0;g<c;g++)for(let y=0;y<a;y++){let A=y+l*g,_=y+l*(g+1),M=y+1+l*(g+1),b=y+1+l*g;d.push(A,_,b),d.push(_,M,b)}this.setIndex(d),this.setAttribute("position",new He(p,3)),this.setAttribute("normal",new He(x,3)),this.setAttribute("uv",new He(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.widthSegments,t.heightSegments)}};var pa=class s extends je{constructor(t=1,e=32,i=16,n=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:n,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let c=Math.min(o+a,Math.PI),l=0,h=[],f=new B,u=new B,d=[],p=[],x=[],m=[];for(let g=0;g<=i;g++){let y=[],A=g/i,_=0;g===0&&o===0?_=.5/e:g===i&&c===Math.PI&&(_=-.5/e);for(let M=0;M<=e;M++){let b=M/e;f.x=-t*Math.cos(n+b*r)*Math.sin(o+A*a),f.y=t*Math.cos(o+A*a),f.z=t*Math.sin(n+b*r)*Math.sin(o+A*a),p.push(f.x,f.y,f.z),u.copy(f).normalize(),x.push(u.x,u.y,u.z),m.push(b+_,1-A),y.push(l++)}h.push(y)}for(let g=0;g<i;g++)for(let y=0;y<e;y++){let A=h[g][y+1],_=h[g][y],M=h[g+1][y],b=h[g+1][y+1];(g!==0||o>0)&&d.push(A,_,b),(g!==i-1||c<Math.PI)&&d.push(_,M,b)}this.setIndex(d),this.setAttribute("position",new He(p,3)),this.setAttribute("normal",new He(x,3)),this.setAttribute("uv",new He(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Us=class extends Rn{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Zt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Zt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=cu,this.normalScale=new ie(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new hn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},ma=class extends Us{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ie(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return ge(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Zt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Zt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Zt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};var Zl=class extends Rn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Qp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Jl=class extends Rn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Ll(s,t){return!s||s.constructor===t?s:typeof t.BYTES_PER_ELEMENT=="number"?new t(s):Array.prototype.slice.call(s)}function M1(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}var cr=class{constructor(t,e,i,n){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=n!==void 0?n:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,n=e[i],r=e[i-1];i:{t:{let o;e:{n:if(!(t<n)){for(let a=i+2;;){if(n===void 0){if(t<r)break n;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=n,n=e[++i],t<n)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(i=2,r=a);for(let c=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(n=r,r=e[--i-1],t>=r)break t}o=i,i=0;break e}break i}for(;i<o;){let a=i+o>>>1;t<e[a]?o=a:i=a+1}if(n=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,n)}return this.interpolate_(i,r,t,n)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,n=this.valueSize,r=t*n;for(let o=0;o!==n;++o)e[o]=i[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Kl=class extends cr{constructor(t,e,i,n){super(t,e,i,n),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Hf,endingEnd:Hf}}intervalChanged_(t,e,i){let n=this.parameterPositions,r=t-2,o=t+1,a=n[r],c=n[o];if(a===void 0)switch(this.getSettings_().endingStart){case Gf:r=t,a=2*e-i;break;case Wf:r=n.length-2,a=e+n[r]-n[r+1];break;default:r=t,a=i}if(c===void 0)switch(this.getSettings_().endingEnd){case Gf:o=t,c=2*i-e;break;case Wf:o=1,c=i+n[1]-n[0];break;default:o=t-1,c=e}let l=(i-e)*.5,h=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(c-i),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,i,n){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=this._offsetPrev,f=this._offsetNext,u=this._weightPrev,d=this._weightNext,p=(i-e)/(n-e),x=p*p,m=x*p,g=-u*m+2*u*x-u*p,y=(1+u)*m+(-1.5-2*u)*x+(-.5+u)*p+1,A=(-1-d)*m+(1.5+d)*x+.5*p,_=d*m-d*x;for(let M=0;M!==a;++M)r[M]=g*o[h+M]+y*o[l+M]+A*o[c+M]+_*o[f+M];return r}},$l=class extends cr{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t,e,i,n){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=(i-e)/(n-e),f=1-h;for(let u=0;u!==a;++u)r[u]=o[l+u]*f+o[c+u]*h;return r}},tc=class extends cr{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t){return this.copySampleValue_(t-1)}},fn=class{constructor(t,e,i,n){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Ll(e,this.TimeBufferType),this.values=Ll(i,this.ValueBufferType),this.setInterpolation(n||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:Ll(t.times,Array),values:Ll(t.values,Array)};let n=t.getInterpolation();n!==t.DefaultInterpolation&&(i.interpolation=n)}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new tc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new $l(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Kl(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Qo:e=this.InterpolantFactoryMethodDiscrete;break;case Ol:e=this.InterpolantFactoryMethodLinear;break;case Pl:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Qo;case this.InterpolantFactoryMethodLinear:return Ol;case this.InterpolantFactoryMethodSmooth:return Pl}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,n=e.length;i!==n;++i)e[i]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,n=e.length;i!==n;++i)e[i]*=t}return this}trim(t,e){let i=this.times,n=i.length,r=0,o=n-1;for(;r!==n&&i[r]<t;)++r;for(;o!==-1&&i[o]>e;)--o;if(++o,r!==0||o!==n){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,n=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let c=i[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(n!==void 0&&M1(n))for(let a=0,c=n.length;a!==c;++a){let l=n[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),n=this.getInterpolation()===Pl,r=t.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=t[a],h=t[a+1];if(l!==h&&(a!==1||l!==t[0]))if(n)c=!0;else{let f=a*i,u=f-i,d=f+i;for(let p=0;p!==i;++p){let x=e[f+p];if(x!==e[u+p]||x!==e[d+p]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];let f=a*i,u=o*i;for(let d=0;d!==i;++d)e[u+d]=e[f+d]}++o}}if(r>0){t[o]=t[r];for(let a=r*i,c=o*i,l=0;l!==i;++l)e[c+l]=e[a+l];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,n=new i(this.name,t,e);return n.createInterpolant=this.createInterpolant,n}};fn.prototype.ValueTypeName="";fn.prototype.TimeBufferType=Float32Array;fn.prototype.ValueBufferType=Float32Array;fn.prototype.DefaultInterpolation=Ol;var ks=class extends fn{constructor(t,e,i){super(t,e,i)}};ks.prototype.ValueTypeName="bool";ks.prototype.ValueBufferType=Array;ks.prototype.DefaultInterpolation=Qo;ks.prototype.InterpolantFactoryMethodLinear=void 0;ks.prototype.InterpolantFactoryMethodSmooth=void 0;var ec=class extends fn{constructor(t,e,i,n){super(t,e,i,n)}};ec.prototype.ValueTypeName="color";var ic=class extends fn{constructor(t,e,i,n){super(t,e,i,n)}};ic.prototype.ValueTypeName="number";var nc=class extends cr{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t,e,i,n){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(i-e)/(n-e),l=t*a;for(let h=l+a;l!==h;l+=4)Dn.slerpFlat(r,0,o,l-a,o,l,c);return r}},ga=class extends fn{constructor(t,e,i,n){super(t,e,i,n)}InterpolantFactoryMethodLinear(t){return new nc(this.times,this.values,this.getValueSize(),t)}};ga.prototype.ValueTypeName="quaternion";ga.prototype.InterpolantFactoryMethodSmooth=void 0;var Os=class extends fn{constructor(t,e,i){super(t,e,i)}};Os.prototype.ValueTypeName="string";Os.prototype.ValueBufferType=Array;Os.prototype.DefaultInterpolation=Qo;Os.prototype.InterpolantFactoryMethodLinear=void 0;Os.prototype.InterpolantFactoryMethodSmooth=void 0;var sc=class extends fn{constructor(t,e,i,n){super(t,e,i,n)}};sc.prototype.ValueTypeName="vector";var rc=class{constructor(t,e,i){let n=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.abortController=new AbortController,this.itemStart=function(h){a++,r===!1&&n.onStart!==void 0&&n.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,n.onProgress!==void 0&&n.onProgress(h,o,a),o===a&&(r=!1,n.onLoad!==void 0&&n.onLoad())},this.itemError=function(h){n.onError!==void 0&&n.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,f){return l.push(h,f),this},this.removeHandler=function(h){let f=l.indexOf(h);return f!==-1&&l.splice(f,2),this},this.getHandler=function(h){for(let f=0,u=l.length;f<u;f+=2){let d=l[f],p=l[f+1];if(d.global&&(d.lastIndex=0),d.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},lm=new rc,oc=class{constructor(t){this.manager=t!==void 0?t:lm,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let i=this;return new Promise(function(n,r){i.load(t,n,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};oc.DEFAULT_MATERIAL_NAME="__DEFAULT";var ho=class extends ai{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Zt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},ls=class extends ho{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ai.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Zt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},Bf=new me,gp=new B,xp=new B,ac=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ie(512,512),this.mapType=mi,this.map=null,this.mapPass=null,this.matrix=new me,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ns,this._frameExtents=new ie(1,1),this._viewportCount=1,this._viewports=[new ue(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,i=this.matrix;gp.setFromMatrixPosition(t.matrixWorld),e.position.copy(gp),xp.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(xp),e.updateMatrixWorld(),Bf.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Bf,e.coordinateSystem,e.reversedDepth),e.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Bf)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var yp=new me,Yo=new B,Vf=new B,Qf=class extends ac{constructor(){super(new Ye(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new ie(4,2),this._viewportCount=6,this._viewports=[new ue(2,1,1,1),new ue(0,1,1,1),new ue(3,1,1,1),new ue(1,1,1,1),new ue(3,0,1,1),new ue(1,0,1,1)],this._cubeDirections=[new B(1,0,0),new B(-1,0,0),new B(0,0,1),new B(0,0,-1),new B(0,1,0),new B(0,-1,0)],this._cubeUps=[new B(0,1,0),new B(0,1,0),new B(0,1,0),new B(0,1,0),new B(0,0,1),new B(0,0,-1)]}updateMatrices(t,e=0){let i=this.camera,n=this.matrix,r=t.distance||i.far;r!==i.far&&(i.far=r,i.updateProjectionMatrix()),Yo.setFromMatrixPosition(t.matrixWorld),i.position.copy(Yo),Vf.copy(i.position),Vf.add(this._cubeDirections[e]),i.up.copy(this._cubeUps[e]),i.lookAt(Vf),i.updateMatrixWorld(),n.makeTranslation(-Yo.x,-Yo.y,-Yo.z),yp.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(yp,i.coordinateSystem,i.reversedDepth)}},Fs=class extends ho{constructor(t,e,i=0,n=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=n,this.shadow=new Qf}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},xa=class extends ia{constructor(t=-1,e=1,i=1,n=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=n,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,n,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,n=(this.top+this.bottom)/2,r=i-t,o=i+t,a=n+e,c=n-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},jf=class extends ac{constructor(){super(new xa(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Fn=class extends ho{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ai.DEFAULT_UP),this.updateMatrix(),this.target=new ai,this.shadow=new jf}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var vn=class extends je{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var lc=class extends Ye{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var mu="\\[\\]\\.:\\/",w1=new RegExp("["+mu+"]","g"),gu="[^"+mu+"]",b1="[^"+mu.replace("\\.","")+"]",S1=/((?:WC+[\/:])*)/.source.replace("WC",gu),T1=/(WCOD+)?/.source.replace("WCOD",b1),E1=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",gu),C1=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",gu),D1=new RegExp("^"+S1+T1+E1+C1+"$"),R1=["material","materials","bones","map"],Zf=class{constructor(t,e,i){let n=i||Be.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,n)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,n=this._bindings[i];n!==void 0&&n.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let n=this._targetGroup.nCachedObjects_,r=i.length;n!==r;++n)i[n].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},Be=class s{constructor(t,e,i){this.path=e,this.parsedPath=i||s.parseTrackName(e),this.node=s.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new s.Composite(t,e,i):new s(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(w1,"")}static parseTrackName(t){let e=D1.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},n=i.nodeName&&i.nodeName.lastIndexOf(".");if(n!==void 0&&n!==-1){let r=i.nodeName.substring(n+1);R1.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,n),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let c=i(a.children);if(c)return c}return null},n=i(t.children);if(n)return n}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)t[e++]=i[n]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,n=e.propertyName,r=e.propertyIndex;if(t||(t=s.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let l=e.objectIndex;switch(i){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(l!==void 0){if(t[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let o=t[n];if(o===void 0){let l=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+n+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(n==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=n;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Be.Composite=Zf;Be.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Be.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Be.prototype.GetterByBindingType=[Be.prototype._getValue_direct,Be.prototype._getValue_array,Be.prototype._getValue_arrayElement,Be.prototype._getValue_toArray];Be.prototype.SetterByBindingTypeAndVersioning=[[Be.prototype._setValue_direct,Be.prototype._setValue_direct_setNeedsUpdate,Be.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Be.prototype._setValue_array,Be.prototype._setValue_array_setNeedsUpdate,Be.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Be.prototype._setValue_arrayElement,Be.prototype._setValue_arrayElement_setNeedsUpdate,Be.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Be.prototype._setValue_fromArray,Be.prototype._setValue_fromArray_setNeedsUpdate,Be.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var aM=new Float32Array(1);function xu(s,t,e,i){let n=I1(i);switch(e){case au:return s*t;case wc:return s*t/n.components*n.byteLength;case va:return s*t/n.components*n.byteLength;case us:return s*t*2/n.components*n.byteLength;case bc:return s*t*2/n.components*n.byteLength;case lu:return s*t*3/n.components*n.byteLength;case pi:return s*t*4/n.components*n.byteLength;case Sc:return s*t*4/n.components*n.byteLength;case _a:case Aa:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Ma:case wa:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Ec:case Dc:return Math.max(s,16)*Math.max(t,8)/4;case Tc:case Cc:return Math.max(s,8)*Math.max(t,8)/2;case Rc:case Ic:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Lc:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Pc:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Nc:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case Uc:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case kc:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case Oc:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case Fc:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case zc:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case Bc:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case Vc:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case Hc:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case Gc:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case Wc:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case qc:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case Xc:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case Yc:case Qc:case jc:return Math.ceil(s/4)*Math.ceil(t/4)*16;case Zc:case Jc:return Math.ceil(s/4)*Math.ceil(t/4)*8;case Kc:case $c:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function I1(s){switch(s){case mi:case nu:return{byteLength:1,components:1};case uo:case su:case Ii:return{byteLength:2,components:1};case Ac:case Mc:return{byteLength:2,components:4};case fs:case _c:case cn:return{byteLength:4,components:1};case ru:case ou:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Lm(){let s=null,t=!1,e=null,i=null;function n(r,o){e(r,o),i=s.requestAnimationFrame(n)}return{start:function(){t!==!0&&e!==null&&(i=s.requestAnimationFrame(n),t=!0)},stop:function(){s.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function P1(s){let t=new WeakMap;function e(a,c){let l=a.array,h=a.usage,f=l.byteLength,u=s.createBuffer();s.bindBuffer(c,u),s.bufferData(c,l,h),a.onUploadCallback();let d;if(l instanceof Float32Array)d=s.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)d=s.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?d=s.HALF_FLOAT:d=s.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=s.SHORT;else if(l instanceof Uint32Array)d=s.UNSIGNED_INT;else if(l instanceof Int32Array)d=s.INT;else if(l instanceof Int8Array)d=s.BYTE;else if(l instanceof Uint8Array)d=s.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:u,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:f}}function i(a,c,l){let h=c.array,f=c.updateRanges;if(s.bindBuffer(l,a),f.length===0)s.bufferSubData(l,0,h);else{f.sort((d,p)=>d.start-p.start);let u=0;for(let d=1;d<f.length;d++){let p=f[u],x=f[d];x.start<=p.start+p.count+1?p.count=Math.max(p.count,x.start+x.count-p.start):(++u,f[u]=x)}f.length=u+1;for(let d=0,p=f.length;d<p;d++){let x=f[d];s.bufferSubData(l,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function n(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=t.get(a);c&&(s.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,a,c),l.version=a.version}}return{get:n,remove:r,update:o}}var N1=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,U1=`#ifdef USE_ALPHAHASH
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
#endif`,k1=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,O1=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,F1=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,z1=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,B1=`#ifdef USE_AOMAP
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
#endif`,V1=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,H1=`#ifdef USE_BATCHING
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
#endif`,G1=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,W1=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,q1=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,X1=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Y1=`#ifdef USE_IRIDESCENCE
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
#endif`,Q1=`#ifdef USE_BUMPMAP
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
#endif`,j1=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Z1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,J1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,K1=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,$1=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,tx=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,ex=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,ix=`#if defined( USE_COLOR_ALPHA )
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
#endif`,nx=`#define PI 3.141592653589793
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
} // validated`,sx=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,rx=`vec3 transformedNormal = objectNormal;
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
#endif`,ox=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,ax=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,lx=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,cx=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,hx="gl_FragColor = linearToOutputTexel( gl_FragColor );",fx=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,ux=`#ifdef USE_ENVMAP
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
#endif`,dx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,px=`#ifdef USE_ENVMAP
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
#endif`,mx=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,gx=`#ifdef USE_ENVMAP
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
#endif`,xx=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,yx=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,vx=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,_x=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Ax=`#ifdef USE_GRADIENTMAP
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
}`,Mx=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,wx=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,bx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Sx=`uniform bool receiveShadow;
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
#endif`,Tx=`#ifdef USE_ENVMAP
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
#endif`,Ex=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Cx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Dx=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Rx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Ix=`PhysicalMaterial material;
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
#endif`,Lx=`struct PhysicalMaterial {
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
}`,Px=`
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
#endif`,Nx=`#if defined( RE_IndirectDiffuse )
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
#endif`,Ux=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,kx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Ox=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Fx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,zx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Bx=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Vx=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Hx=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Gx=`#if defined( USE_POINTS_UV )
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
#endif`,Wx=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,qx=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Xx=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Yx=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Qx=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,jx=`#ifdef USE_MORPHTARGETS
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
#endif`,Zx=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Jx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Kx=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,$x=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ty=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ey=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,iy=`#ifdef USE_NORMALMAP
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
#endif`,ny=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,sy=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,ry=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,oy=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,ay=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,ly=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,cy=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,hy=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,fy=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,uy=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,dy=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,py=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,my=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,gy=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,xy=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,yy=`float getShadowMask() {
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
}`,vy=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,_y=`#ifdef USE_SKINNING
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
#endif`,Ay=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,My=`#ifdef USE_SKINNING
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
#endif`,wy=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,by=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Sy=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Ty=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Ey=`#ifdef USE_TRANSMISSION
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
#endif`,Cy=`#ifdef USE_TRANSMISSION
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
#endif`,Dy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ry=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Iy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ly=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Py=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Ny=`uniform sampler2D t2D;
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
}`,Uy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ky=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Oy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Fy=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,zy=`#include <common>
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
}`,By=`#if DEPTH_PACKING == 3200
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
}`,Vy=`#define DISTANCE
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
}`,Hy=`#define DISTANCE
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
}`,Gy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Wy=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,qy=`uniform float scale;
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
}`,Xy=`uniform vec3 diffuse;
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
}`,Yy=`#include <common>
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
}`,Qy=`uniform vec3 diffuse;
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
}`,jy=`#define LAMBERT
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
}`,Zy=`#define LAMBERT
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
}`,Jy=`#define MATCAP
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
}`,Ky=`#define MATCAP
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
}`,$y=`#define NORMAL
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
}`,tv=`#define NORMAL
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
}`,ev=`#define PHONG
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
}`,iv=`#define PHONG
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
}`,nv=`#define STANDARD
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
}`,sv=`#define STANDARD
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
}`,rv=`#define TOON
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
}`,ov=`#define TOON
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
}`,av=`uniform float size;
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
}`,lv=`uniform vec3 diffuse;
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
}`,cv=`#include <common>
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
}`,hv=`uniform vec3 color;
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
}`,fv=`uniform float rotation;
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
}`,uv=`uniform vec3 diffuse;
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
}`,ce={alphahash_fragment:N1,alphahash_pars_fragment:U1,alphamap_fragment:k1,alphamap_pars_fragment:O1,alphatest_fragment:F1,alphatest_pars_fragment:z1,aomap_fragment:B1,aomap_pars_fragment:V1,batching_pars_vertex:H1,batching_vertex:G1,begin_vertex:W1,beginnormal_vertex:q1,bsdfs:X1,iridescence_fragment:Y1,bumpmap_pars_fragment:Q1,clipping_planes_fragment:j1,clipping_planes_pars_fragment:Z1,clipping_planes_pars_vertex:J1,clipping_planes_vertex:K1,color_fragment:$1,color_pars_fragment:tx,color_pars_vertex:ex,color_vertex:ix,common:nx,cube_uv_reflection_fragment:sx,defaultnormal_vertex:rx,displacementmap_pars_vertex:ox,displacementmap_vertex:ax,emissivemap_fragment:lx,emissivemap_pars_fragment:cx,colorspace_fragment:hx,colorspace_pars_fragment:fx,envmap_fragment:ux,envmap_common_pars_fragment:dx,envmap_pars_fragment:px,envmap_pars_vertex:mx,envmap_physical_pars_fragment:Tx,envmap_vertex:gx,fog_vertex:xx,fog_pars_vertex:yx,fog_fragment:vx,fog_pars_fragment:_x,gradientmap_pars_fragment:Ax,lightmap_pars_fragment:Mx,lights_lambert_fragment:wx,lights_lambert_pars_fragment:bx,lights_pars_begin:Sx,lights_toon_fragment:Ex,lights_toon_pars_fragment:Cx,lights_phong_fragment:Dx,lights_phong_pars_fragment:Rx,lights_physical_fragment:Ix,lights_physical_pars_fragment:Lx,lights_fragment_begin:Px,lights_fragment_maps:Nx,lights_fragment_end:Ux,logdepthbuf_fragment:kx,logdepthbuf_pars_fragment:Ox,logdepthbuf_pars_vertex:Fx,logdepthbuf_vertex:zx,map_fragment:Bx,map_pars_fragment:Vx,map_particle_fragment:Hx,map_particle_pars_fragment:Gx,metalnessmap_fragment:Wx,metalnessmap_pars_fragment:qx,morphinstance_vertex:Xx,morphcolor_vertex:Yx,morphnormal_vertex:Qx,morphtarget_pars_vertex:jx,morphtarget_vertex:Zx,normal_fragment_begin:Jx,normal_fragment_maps:Kx,normal_pars_fragment:$x,normal_pars_vertex:ty,normal_vertex:ey,normalmap_pars_fragment:iy,clearcoat_normal_fragment_begin:ny,clearcoat_normal_fragment_maps:sy,clearcoat_pars_fragment:ry,iridescence_pars_fragment:oy,opaque_fragment:ay,packing:ly,premultiplied_alpha_fragment:cy,project_vertex:hy,dithering_fragment:fy,dithering_pars_fragment:uy,roughnessmap_fragment:dy,roughnessmap_pars_fragment:py,shadowmap_pars_fragment:my,shadowmap_pars_vertex:gy,shadowmap_vertex:xy,shadowmask_pars_fragment:yy,skinbase_vertex:vy,skinning_pars_vertex:_y,skinning_vertex:Ay,skinnormal_vertex:My,specularmap_fragment:wy,specularmap_pars_fragment:by,tonemapping_fragment:Sy,tonemapping_pars_fragment:Ty,transmission_fragment:Ey,transmission_pars_fragment:Cy,uv_pars_fragment:Dy,uv_pars_vertex:Ry,uv_vertex:Iy,worldpos_vertex:Ly,background_vert:Py,background_frag:Ny,backgroundCube_vert:Uy,backgroundCube_frag:ky,cube_vert:Oy,cube_frag:Fy,depth_vert:zy,depth_frag:By,distanceRGBA_vert:Vy,distanceRGBA_frag:Hy,equirect_vert:Gy,equirect_frag:Wy,linedashed_vert:qy,linedashed_frag:Xy,meshbasic_vert:Yy,meshbasic_frag:Qy,meshlambert_vert:jy,meshlambert_frag:Zy,meshmatcap_vert:Jy,meshmatcap_frag:Ky,meshnormal_vert:$y,meshnormal_frag:tv,meshphong_vert:ev,meshphong_frag:iv,meshphysical_vert:nv,meshphysical_frag:sv,meshtoon_vert:rv,meshtoon_frag:ov,points_vert:av,points_frag:lv,shadow_vert:cv,shadow_frag:hv,sprite_vert:fv,sprite_frag:uv},bt={common:{diffuse:{value:new Zt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new de},alphaMap:{value:null},alphaMapTransform:{value:new de},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new de}},envmap:{envMap:{value:null},envMapRotation:{value:new de},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new de}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new de}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new de},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new de},normalScale:{value:new ie(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new de},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new de}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new de}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new de}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Zt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Zt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new de},alphaTest:{value:0},uvTransform:{value:new de}},sprite:{diffuse:{value:new Zt(16777215)},opacity:{value:1},center:{value:new ie(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new de},alphaMap:{value:null},alphaMapTransform:{value:new de},alphaTest:{value:0}}},Bn={basic:{uniforms:Li([bt.common,bt.specularmap,bt.envmap,bt.aomap,bt.lightmap,bt.fog]),vertexShader:ce.meshbasic_vert,fragmentShader:ce.meshbasic_frag},lambert:{uniforms:Li([bt.common,bt.specularmap,bt.envmap,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.fog,bt.lights,{emissive:{value:new Zt(0)}}]),vertexShader:ce.meshlambert_vert,fragmentShader:ce.meshlambert_frag},phong:{uniforms:Li([bt.common,bt.specularmap,bt.envmap,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.fog,bt.lights,{emissive:{value:new Zt(0)},specular:{value:new Zt(1118481)},shininess:{value:30}}]),vertexShader:ce.meshphong_vert,fragmentShader:ce.meshphong_frag},standard:{uniforms:Li([bt.common,bt.envmap,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.roughnessmap,bt.metalnessmap,bt.fog,bt.lights,{emissive:{value:new Zt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ce.meshphysical_vert,fragmentShader:ce.meshphysical_frag},toon:{uniforms:Li([bt.common,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.gradientmap,bt.fog,bt.lights,{emissive:{value:new Zt(0)}}]),vertexShader:ce.meshtoon_vert,fragmentShader:ce.meshtoon_frag},matcap:{uniforms:Li([bt.common,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.fog,{matcap:{value:null}}]),vertexShader:ce.meshmatcap_vert,fragmentShader:ce.meshmatcap_frag},points:{uniforms:Li([bt.points,bt.fog]),vertexShader:ce.points_vert,fragmentShader:ce.points_frag},dashed:{uniforms:Li([bt.common,bt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ce.linedashed_vert,fragmentShader:ce.linedashed_frag},depth:{uniforms:Li([bt.common,bt.displacementmap]),vertexShader:ce.depth_vert,fragmentShader:ce.depth_frag},normal:{uniforms:Li([bt.common,bt.bumpmap,bt.normalmap,bt.displacementmap,{opacity:{value:1}}]),vertexShader:ce.meshnormal_vert,fragmentShader:ce.meshnormal_frag},sprite:{uniforms:Li([bt.sprite,bt.fog]),vertexShader:ce.sprite_vert,fragmentShader:ce.sprite_frag},background:{uniforms:{uvTransform:{value:new de},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ce.background_vert,fragmentShader:ce.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new de}},vertexShader:ce.backgroundCube_vert,fragmentShader:ce.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ce.cube_vert,fragmentShader:ce.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ce.equirect_vert,fragmentShader:ce.equirect_frag},distanceRGBA:{uniforms:Li([bt.common,bt.displacementmap,{referencePosition:{value:new B},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ce.distanceRGBA_vert,fragmentShader:ce.distanceRGBA_frag},shadow:{uniforms:Li([bt.lights,bt.fog,{color:{value:new Zt(0)},opacity:{value:1}}]),vertexShader:ce.shadow_vert,fragmentShader:ce.shadow_frag}};Bn.physical={uniforms:Li([Bn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new de},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new de},clearcoatNormalScale:{value:new ie(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new de},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new de},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new de},sheen:{value:0},sheenColor:{value:new Zt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new de},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new de},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new de},transmissionSamplerSize:{value:new ie},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new de},attenuationDistance:{value:0},attenuationColor:{value:new Zt(0)},specularColor:{value:new Zt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new de},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new de},anisotropyVector:{value:new ie},anisotropyMap:{value:null},anisotropyMapTransform:{value:new de}}]),vertexShader:ce.meshphysical_vert,fragmentShader:ce.meshphysical_frag};var eh={r:0,b:0,g:0},pr=new hn,dv=new me;function pv(s,t,e,i,n,r,o){let a=new Zt(0),c=r===!0?0:1,l,h,f=null,u=0,d=null;function p(A){let _=A.isScene===!0?A.background:null;return _&&_.isTexture&&(_=(A.backgroundBlurriness>0?e:t).get(_)),_}function x(A){let _=!1,M=p(A);M===null?g(a,c):M&&M.isColor&&(g(M,1),_=!0);let b=s.xr.getEnvironmentBlendMode();b==="additive"?i.buffers.color.setClear(0,0,0,1,o):b==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(s.autoClear||_)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function m(A,_){let M=p(_);M&&(M.isCubeTexture||M.mapping===ur)?(h===void 0&&(h=new le(new oo(1,1,1),new ve({name:"BackgroundCubeMaterial",uniforms:dr(Bn.backgroundCube.uniforms),vertexShader:Bn.backgroundCube.vertexShader,fragmentShader:Bn.backgroundCube.fragmentShader,side:Ai,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(b,S,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(h)),pr.copy(_.backgroundRotation),pr.x*=-1,pr.y*=-1,pr.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(pr.y*=-1,pr.z*=-1),h.material.uniforms.envMap.value=M,h.material.uniforms.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(dv.makeRotationFromEuler(pr)),h.material.toneMapped=Me.getTransfer(M.colorSpace)!==Le,(f!==M||u!==M.version||d!==s.toneMapping)&&(h.material.needsUpdate=!0,f=M,u=M.version,d=s.toneMapping),h.layers.enableAll(),A.unshift(h,h.geometry,h.material,0,0,null)):M&&M.isTexture&&(l===void 0&&(l=new le(new ti(2,2),new ve({name:"BackgroundMaterial",uniforms:dr(Bn.background.uniforms),vertexShader:Bn.background.vertexShader,fragmentShader:Bn.background.fragmentShader,side:ss,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=M,l.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,l.material.toneMapped=Me.getTransfer(M.colorSpace)!==Le,M.matrixAutoUpdate===!0&&M.updateMatrix(),l.material.uniforms.uvTransform.value.copy(M.matrix),(f!==M||u!==M.version||d!==s.toneMapping)&&(l.material.needsUpdate=!0,f=M,u=M.version,d=s.toneMapping),l.layers.enableAll(),A.unshift(l,l.geometry,l.material,0,0,null))}function g(A,_){A.getRGB(eh,du(s)),i.buffers.color.setClear(eh.r,eh.g,eh.b,_,o)}function y(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(A,_=1){a.set(A),c=_,g(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(A){c=A,g(a,c)},render:x,addToRenderList:m,dispose:y}}function mv(s,t){let e=s.getParameter(s.MAX_VERTEX_ATTRIBS),i={},n=u(null),r=n,o=!1;function a(v,E,D,P,I){let k=!1,z=f(P,D,E);r!==z&&(r=z,l(r.object)),k=d(v,P,D,I),k&&p(v,P,D,I),I!==null&&t.update(I,s.ELEMENT_ARRAY_BUFFER),(k||o)&&(o=!1,_(v,E,D,P),I!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(I).buffer))}function c(){return s.createVertexArray()}function l(v){return s.bindVertexArray(v)}function h(v){return s.deleteVertexArray(v)}function f(v,E,D){let P=D.wireframe===!0,I=i[v.id];I===void 0&&(I={},i[v.id]=I);let k=I[E.id];k===void 0&&(k={},I[E.id]=k);let z=k[P];return z===void 0&&(z=u(c()),k[P]=z),z}function u(v){let E=[],D=[],P=[];for(let I=0;I<e;I++)E[I]=0,D[I]=0,P[I]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:E,enabledAttributes:D,attributeDivisors:P,object:v,attributes:{},index:null}}function d(v,E,D,P){let I=r.attributes,k=E.attributes,z=0,Z=D.getAttributes();for(let V in Z)if(Z[V].location>=0){let G=I[V],ct=k[V];if(ct===void 0&&(V==="instanceMatrix"&&v.instanceMatrix&&(ct=v.instanceMatrix),V==="instanceColor"&&v.instanceColor&&(ct=v.instanceColor)),G===void 0||G.attribute!==ct||ct&&G.data!==ct.data)return!0;z++}return r.attributesNum!==z||r.index!==P}function p(v,E,D,P){let I={},k=E.attributes,z=0,Z=D.getAttributes();for(let V in Z)if(Z[V].location>=0){let G=k[V];G===void 0&&(V==="instanceMatrix"&&v.instanceMatrix&&(G=v.instanceMatrix),V==="instanceColor"&&v.instanceColor&&(G=v.instanceColor));let ct={};ct.attribute=G,G&&G.data&&(ct.data=G.data),I[V]=ct,z++}r.attributes=I,r.attributesNum=z,r.index=P}function x(){let v=r.newAttributes;for(let E=0,D=v.length;E<D;E++)v[E]=0}function m(v){g(v,0)}function g(v,E){let D=r.newAttributes,P=r.enabledAttributes,I=r.attributeDivisors;D[v]=1,P[v]===0&&(s.enableVertexAttribArray(v),P[v]=1),I[v]!==E&&(s.vertexAttribDivisor(v,E),I[v]=E)}function y(){let v=r.newAttributes,E=r.enabledAttributes;for(let D=0,P=E.length;D<P;D++)E[D]!==v[D]&&(s.disableVertexAttribArray(D),E[D]=0)}function A(v,E,D,P,I,k,z){z===!0?s.vertexAttribIPointer(v,E,D,I,k):s.vertexAttribPointer(v,E,D,P,I,k)}function _(v,E,D,P){x();let I=P.attributes,k=D.getAttributes(),z=E.defaultAttributeValues;for(let Z in k){let V=k[Z];if(V.location>=0){let O=I[Z];if(O===void 0&&(Z==="instanceMatrix"&&v.instanceMatrix&&(O=v.instanceMatrix),Z==="instanceColor"&&v.instanceColor&&(O=v.instanceColor)),O!==void 0){let G=O.normalized,ct=O.itemSize,ot=t.get(O);if(ot===void 0)continue;let gt=ot.buffer,Wt=ot.type,qt=ot.bytesPerElement,et=Wt===s.INT||Wt===s.UNSIGNED_INT||O.gpuType===_c;if(O.isInterleavedBufferAttribute){let ht=O.data,ft=ht.stride,Rt=O.offset;if(ht.isInstancedInterleavedBuffer){for(let At=0;At<V.locationSize;At++)g(V.location+At,ht.meshPerAttribute);v.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=ht.meshPerAttribute*ht.count)}else for(let At=0;At<V.locationSize;At++)m(V.location+At);s.bindBuffer(s.ARRAY_BUFFER,gt);for(let At=0;At<V.locationSize;At++)A(V.location+At,ct/V.locationSize,Wt,G,ft*qt,(Rt+ct/V.locationSize*At)*qt,et)}else{if(O.isInstancedBufferAttribute){for(let ht=0;ht<V.locationSize;ht++)g(V.location+ht,O.meshPerAttribute);v.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=O.meshPerAttribute*O.count)}else for(let ht=0;ht<V.locationSize;ht++)m(V.location+ht);s.bindBuffer(s.ARRAY_BUFFER,gt);for(let ht=0;ht<V.locationSize;ht++)A(V.location+ht,ct/V.locationSize,Wt,G,ct*qt,ct/V.locationSize*ht*qt,et)}}else if(z!==void 0){let G=z[Z];if(G!==void 0)switch(G.length){case 2:s.vertexAttrib2fv(V.location,G);break;case 3:s.vertexAttrib3fv(V.location,G);break;case 4:s.vertexAttrib4fv(V.location,G);break;default:s.vertexAttrib1fv(V.location,G)}}}}y()}function M(){T();for(let v in i){let E=i[v];for(let D in E){let P=E[D];for(let I in P)h(P[I].object),delete P[I];delete E[D]}delete i[v]}}function b(v){if(i[v.id]===void 0)return;let E=i[v.id];for(let D in E){let P=E[D];for(let I in P)h(P[I].object),delete P[I];delete E[D]}delete i[v.id]}function S(v){for(let E in i){let D=i[E];if(D[v.id]===void 0)continue;let P=D[v.id];for(let I in P)h(P[I].object),delete P[I];delete D[v.id]}}function T(){w(),o=!0,r!==n&&(r=n,l(r.object))}function w(){n.geometry=null,n.program=null,n.wireframe=!1}return{setup:a,reset:T,resetDefaultState:w,dispose:M,releaseStatesOfGeometry:b,releaseStatesOfProgram:S,initAttributes:x,enableAttribute:m,disableUnusedAttributes:y}}function gv(s,t,e){let i;function n(l){i=l}function r(l,h){s.drawArrays(i,l,h),e.update(h,i,1)}function o(l,h,f){f!==0&&(s.drawArraysInstanced(i,l,h,f),e.update(h,i,f))}function a(l,h,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,h,0,f);let d=0;for(let p=0;p<f;p++)d+=h[p];e.update(d,i,1)}function c(l,h,f,u){if(f===0)return;let d=t.get("WEBGL_multi_draw");if(d===null)for(let p=0;p<l.length;p++)o(l[p],h[p],u[p]);else{d.multiDrawArraysInstancedWEBGL(i,l,0,h,0,u,0,f);let p=0;for(let x=0;x<f;x++)p+=h[x]*u[x];e.update(p,i,1)}}this.setMode=n,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function xv(s,t,e,i){let n;function r(){if(n!==void 0)return n;if(t.has("EXT_texture_filter_anisotropic")===!0){let S=t.get("EXT_texture_filter_anisotropic");n=s.getParameter(S.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function o(S){return!(S!==pi&&i.convert(S)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(S){let T=S===Ii&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(S!==mi&&i.convert(S)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&S!==cn&&!T)}function c(S){if(S==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";S="mediump"}return S==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let f=e.logarithmicDepthBuffer===!0,u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),p=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=s.getParameter(s.MAX_TEXTURE_SIZE),m=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),g=s.getParameter(s.MAX_VERTEX_ATTRIBS),y=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),A=s.getParameter(s.MAX_VARYING_VECTORS),_=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),M=p>0,b=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:f,reversedDepthBuffer:u,maxTextures:d,maxVertexTextures:p,maxTextureSize:x,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:y,maxVaryings:A,maxFragmentUniforms:_,vertexTextures:M,maxSamples:b}}function yv(s){let t=this,e=null,i=0,n=!1,r=!1,o=new Yi,a=new de,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){let d=f.length!==0||u||i!==0||n;return n=u,i=f.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,u){e=h(f,u,0)},this.setState=function(f,u,d){let p=f.clippingPlanes,x=f.clipIntersection,m=f.clipShadows,g=s.get(f);if(!n||p===null||p.length===0||r&&!m)r?h(null):l();else{let y=r?0:i,A=y*4,_=g.clippingState||null;c.value=_,_=h(p,u,A,d);for(let M=0;M!==A;++M)_[M]=e[M];g.clippingState=_,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=y}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(f,u,d,p){let x=f!==null?f.length:0,m=null;if(x!==0){if(m=c.value,p!==!0||m===null){let g=d+x*4,y=u.matrixWorldInverse;a.getNormalMatrix(y),(m===null||m.length<g)&&(m=new Float32Array(g));for(let A=0,_=d;A!==x;++A,_+=4)o.copy(f[A]).applyMatrix4(y,a),o.normal.toArray(m,_),m[_+3]=o.constant}c.value=m,c.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,m}}function vv(s){let t=new WeakMap;function e(o,a){return a===fo?o.mapping=hr:a===yc&&(o.mapping=fr),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===fo||a===yc)if(t.has(o)){let c=t.get(o).texture;return e(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new Ls(c.height);return l.fromEquirectangularTexture(s,o),t.set(o,l),o.addEventListener("dispose",n),e(l.texture,o.mapping)}else return null}}return o}function n(o){let a=o.target;a.removeEventListener("dispose",n);let c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function r(){t=new WeakMap}return{get:i,dispose:r}}var xo=4,cm=[.125,.215,.35,.446,.526,.582],xr=20,yu=new xa,hm=new Zt,vu=null,_u=0,Au=0,Mu=!1,gr=(1+Math.sqrt(5))/2,go=1/gr,fm=[new B(-gr,go,0),new B(gr,go,0),new B(-go,0,gr),new B(go,0,gr),new B(0,gr,-go),new B(0,gr,go),new B(-1,1,-1),new B(1,1,-1),new B(-1,1,1),new B(1,1,1)],_v=new B,sh=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,n=100,r={}){let{size:o=256,position:a=_v}=r;vu=this._renderer.getRenderTarget(),_u=this._renderer.getActiveCubeFace(),Au=this._renderer.getActiveMipmapLevel(),Mu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(t,i,n,c,a),e>0&&this._blur(c,0,0,e),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=pm(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=dm(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(vu,_u,Au),this._renderer.xr.enabled=Mu,t.scissorTest=!1,ih(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===hr||t.mapping===fr?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),vu=this._renderer.getRenderTarget(),_u=this._renderer.getActiveCubeFace(),Au=this._renderer.getActiveMipmapLevel(),Mu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:Qe,minFilter:Qe,generateMipmaps:!1,type:Ii,format:pi,colorSpace:os,depthBuffer:!1},n=um(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=um(t,e,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Av(r)),this._blurMaterial=Mv(r,t,e)}return n}_compileMaterial(t){let e=new le(this._lodPlanes[0],t);this._renderer.compile(e,yu)}_sceneToCubeUV(t,e,i,n,r){let c=new Ye(90,1,e,i),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],f=this._renderer,u=f.autoClear,d=f.toneMapping;f.getClearColor(hm),f.toneMapping=hs,f.autoClear=!1,f.state.buffers.depth.getReversed()&&(f.setRenderTarget(n),f.clearDepth(),f.setRenderTarget(null));let x=new yn({name:"PMREM.Background",side:Ai,depthWrite:!1,depthTest:!1}),m=new le(new oo,x),g=!1,y=t.background;y?y.isColor&&(x.color.copy(y),t.background=null,g=!0):(x.color.copy(hm),g=!0);for(let A=0;A<6;A++){let _=A%3;_===0?(c.up.set(0,l[A],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+h[A],r.y,r.z)):_===1?(c.up.set(0,0,l[A]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+h[A],r.z)):(c.up.set(0,l[A],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+h[A]));let M=this._cubeSize;ih(n,_*M,A>2?M:0,M,M),f.setRenderTarget(n),g&&f.render(m,c),f.render(t,c)}m.geometry.dispose(),m.material.dispose(),f.toneMapping=d,f.autoClear=u,t.background=y}_textureToCubeUV(t,e){let i=this._renderer,n=t.mapping===hr||t.mapping===fr;n?(this._cubemapMaterial===null&&(this._cubemapMaterial=pm()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=dm());let r=n?this._cubemapMaterial:this._equirectMaterial,o=new le(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let c=this._cubeSize;ih(e,0,0,3*c,2*c),i.setRenderTarget(e),i.render(o,yu)}_applyPMREM(t){let e=this._renderer,i=e.autoClear;e.autoClear=!1;let n=this._lodPlanes.length;for(let r=1;r<n;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=fm[(n-r-1)%fm.length];this._blur(t,r-1,r,o,a)}e.autoClear=i}_blur(t,e,i,n,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,i,n,"latitudinal",r),this._halfBlur(o,t,i,i,n,"longitudinal",r)}_halfBlur(t,e,i,n,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,f=new le(this._lodPlanes[n],l),u=l.uniforms,d=this._sizeLods[i]-1,p=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*xr-1),x=r/p,m=isFinite(r)?1+Math.floor(h*x):xr;m>xr&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${xr}`);let g=[],y=0;for(let S=0;S<xr;++S){let T=S/x,w=Math.exp(-T*T/2);g.push(w),S===0?y+=w:S<m&&(y+=2*w)}for(let S=0;S<g.length;S++)g[S]=g[S]/y;u.envMap.value=t.texture,u.samples.value=m,u.weights.value=g,u.latitudinal.value=o==="latitudinal",a&&(u.poleAxis.value=a);let{_lodMax:A}=this;u.dTheta.value=p,u.mipInt.value=A-i;let _=this._sizeLods[n],M=3*_*(n>A-xo?n-A+xo:0),b=4*(this._cubeSize-_);ih(e,M,b,3*_,2*_),c.setRenderTarget(e),c.render(f,yu)}};function Av(s){let t=[],e=[],i=[],n=s,r=s-xo+1+cm.length;for(let o=0;o<r;o++){let a=Math.pow(2,n);e.push(a);let c=1/a;o>s-xo?c=cm[o-s+xo-1]:o===0&&(c=0),i.push(c);let l=1/(a-2),h=-l,f=1+l,u=[h,h,f,h,f,f,h,h,f,f,h,f],d=6,p=6,x=3,m=2,g=1,y=new Float32Array(x*p*d),A=new Float32Array(m*p*d),_=new Float32Array(g*p*d);for(let b=0;b<d;b++){let S=b%3*2/3-1,T=b>2?0:-1,w=[S,T,0,S+2/3,T,0,S+2/3,T+1,0,S,T,0,S+2/3,T+1,0,S,T+1,0];y.set(w,x*p*b),A.set(u,m*p*b);let v=[b,b,b,b,b,b];_.set(v,g*p*b)}let M=new je;M.setAttribute("position",new Ve(y,x)),M.setAttribute("uv",new Ve(A,m)),M.setAttribute("faceIndex",new Ve(_,g)),t.push(M),n>xo&&n--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function um(s,t,e){let i=new Ri(s,t,e);return i.texture.mapping=ur,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function ih(s,t,e,i,n){s.viewport.set(t,e,i,n),s.scissor.set(t,e,i,n)}function Mv(s,t,e){let i=new Float32Array(xr),n=new B(0,1,0);return new ve({name:"SphericalGaussianBlur",defines:{n:xr,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:n}},vertexShader:Lu(),fragmentShader:`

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
		`,blending:cs,depthTest:!1,depthWrite:!1})}function dm(){return new ve({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Lu(),fragmentShader:`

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
		`,blending:cs,depthTest:!1,depthWrite:!1})}function pm(){return new ve({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Lu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:cs,depthTest:!1,depthWrite:!1})}function Lu(){return`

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
	`}function wv(s){let t=new WeakMap,e=null;function i(a){if(a&&a.isTexture){let c=a.mapping,l=c===fo||c===yc,h=c===hr||c===fr;if(l||h){let f=t.get(a),u=f!==void 0?f.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==u)return e===null&&(e=new sh(s)),f=l?e.fromEquirectangular(a,f):e.fromCubemap(a,f),f.texture.pmremVersion=a.pmremVersion,t.set(a,f),f.texture;if(f!==void 0)return f.texture;{let d=a.image;return l&&d&&d.height>0||h&&d&&n(d)?(e===null&&(e=new sh(s)),f=l?e.fromEquirectangular(a):e.fromCubemap(a),f.texture.pmremVersion=a.pmremVersion,t.set(a,f),a.addEventListener("dispose",r),f.texture):null}}}return a}function n(a){let c=0,l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:o}}function bv(s){let t={};function e(i){if(t[i]!==void 0)return t[i];let n;switch(i){case"WEBGL_depth_texture":n=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":n=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":n=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":n=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:n=s.getExtension(i)}return t[i]=n,n}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let n=e(i);return n===null&&io("THREE.WebGLRenderer: "+i+" extension not supported."),n}}}function Sv(s,t,e,i){let n={},r=new WeakMap;function o(f){let u=f.target;u.index!==null&&t.remove(u.index);for(let p in u.attributes)t.remove(u.attributes[p]);u.removeEventListener("dispose",o),delete n[u.id];let d=r.get(u);d&&(t.remove(d),r.delete(u)),i.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,e.memory.geometries--}function a(f,u){return n[u.id]===!0||(u.addEventListener("dispose",o),n[u.id]=!0,e.memory.geometries++),u}function c(f){let u=f.attributes;for(let d in u)t.update(u[d],s.ARRAY_BUFFER)}function l(f){let u=[],d=f.index,p=f.attributes.position,x=0;if(d!==null){let y=d.array;x=d.version;for(let A=0,_=y.length;A<_;A+=3){let M=y[A+0],b=y[A+1],S=y[A+2];u.push(M,b,b,S,S,M)}}else if(p!==void 0){let y=p.array;x=p.version;for(let A=0,_=y.length/3-1;A<_;A+=3){let M=A+0,b=A+1,S=A+2;u.push(M,b,b,S,S,M)}}else return;let m=new(uu(u)?ea:ta)(u,1);m.version=x;let g=r.get(f);g&&t.remove(g),r.set(f,m)}function h(f){let u=r.get(f);if(u){let d=f.index;d!==null&&u.version<d.version&&l(f)}else l(f);return r.get(f)}return{get:a,update:c,getWireframeAttribute:h}}function Tv(s,t,e){let i;function n(u){i=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function c(u,d){s.drawElements(i,d,r,u*o),e.update(d,i,1)}function l(u,d,p){p!==0&&(s.drawElementsInstanced(i,d,r,u*o,p),e.update(d,i,p))}function h(u,d,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,u,0,p);let m=0;for(let g=0;g<p;g++)m+=d[g];e.update(m,i,1)}function f(u,d,p,x){if(p===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let g=0;g<u.length;g++)l(u[g]/o,d[g],x[g]);else{m.multiDrawElementsInstancedWEBGL(i,d,0,r,u,0,x,0,p);let g=0;for(let y=0;y<p;y++)g+=d[y]*x[y];e.update(g,i,1)}}this.setMode=n,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=f}function Ev(s){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(e.calls++,o){case s.TRIANGLES:e.triangles+=a*(r/3);break;case s.LINES:e.lines+=a*(r/2);break;case s.LINE_STRIP:e.lines+=a*(r-1);break;case s.LINE_LOOP:e.lines+=a*r;break;case s.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function n(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:n,update:i}}function Cv(s,t,e){let i=new WeakMap,n=new ue;function r(o,a,c){let l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=h!==void 0?h.length:0,u=i.get(a);if(u===void 0||u.count!==f){let w=function(){S.dispose(),i.delete(a),a.removeEventListener("dispose",w)};u!==void 0&&u.texture.dispose();let d=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],y=a.morphAttributes.color||[],A=0;d===!0&&(A=1),p===!0&&(A=2),x===!0&&(A=3);let _=a.attributes.position.count*A,M=1;_>t.maxTextureSize&&(M=Math.ceil(_/t.maxTextureSize),_=t.maxTextureSize);let b=new Float32Array(_*M*4*f),S=new Ko(b,_,M,f);S.type=cn,S.needsUpdate=!0;let T=A*4;for(let v=0;v<f;v++){let E=m[v],D=g[v],P=y[v],I=_*M*4*v;for(let k=0;k<E.count;k++){let z=k*T;d===!0&&(n.fromBufferAttribute(E,k),b[I+z+0]=n.x,b[I+z+1]=n.y,b[I+z+2]=n.z,b[I+z+3]=0),p===!0&&(n.fromBufferAttribute(D,k),b[I+z+4]=n.x,b[I+z+5]=n.y,b[I+z+6]=n.z,b[I+z+7]=0),x===!0&&(n.fromBufferAttribute(P,k),b[I+z+8]=n.x,b[I+z+9]=n.y,b[I+z+10]=n.z,b[I+z+11]=P.itemSize===4?n.w:1)}}u={count:f,texture:S,size:new ie(_,M)},i.set(a,u),a.addEventListener("dispose",w)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(s,"morphTexture",o.morphTexture,e);else{let d=0;for(let x=0;x<l.length;x++)d+=l[x];let p=a.morphTargetsRelative?1:1-d;c.getUniforms().setValue(s,"morphTargetBaseInfluence",p),c.getUniforms().setValue(s,"morphTargetInfluences",l)}c.getUniforms().setValue(s,"morphTargetsTexture",u.texture,e),c.getUniforms().setValue(s,"morphTargetsTextureSize",u.size)}return{update:r}}function Dv(s,t,e,i){let n=new WeakMap;function r(c){let l=i.render.frame,h=c.geometry,f=t.get(c,h);if(n.get(f)!==l&&(t.update(f),n.set(f,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),n.get(c)!==l&&(e.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,s.ARRAY_BUFFER),n.set(c,l))),c.isSkinnedMesh){let u=c.skeleton;n.get(u)!==l&&(u.update(),n.set(u,l))}return f}function o(){n=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:o}}var Pm=new _i,mm=new fa(1,1),Nm=new Ko,Um=new Hl,km=new na,gm=[],xm=[],ym=new Float32Array(16),vm=new Float32Array(9),_m=new Float32Array(4);function vo(s,t,e){let i=s[0];if(i<=0||i>0)return s;let n=t*e,r=gm[n];if(r===void 0&&(r=new Float32Array(n),gm[n]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,s[o].toArray(r,a)}return r}function li(s,t){if(s.length!==t.length)return!1;for(let e=0,i=s.length;e<i;e++)if(s[e]!==t[e])return!1;return!0}function ci(s,t){for(let e=0,i=t.length;e<i;e++)s[e]=t[e]}function oh(s,t){let e=xm[t];e===void 0&&(e=new Int32Array(t),xm[t]=e);for(let i=0;i!==t;++i)e[i]=s.allocateTextureUnit();return e}function Rv(s,t){let e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function Iv(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(li(e,t))return;s.uniform2fv(this.addr,t),ci(e,t)}}function Lv(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(li(e,t))return;s.uniform3fv(this.addr,t),ci(e,t)}}function Pv(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(li(e,t))return;s.uniform4fv(this.addr,t),ci(e,t)}}function Nv(s,t){let e=this.cache,i=t.elements;if(i===void 0){if(li(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),ci(e,t)}else{if(li(e,i))return;_m.set(i),s.uniformMatrix2fv(this.addr,!1,_m),ci(e,i)}}function Uv(s,t){let e=this.cache,i=t.elements;if(i===void 0){if(li(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),ci(e,t)}else{if(li(e,i))return;vm.set(i),s.uniformMatrix3fv(this.addr,!1,vm),ci(e,i)}}function kv(s,t){let e=this.cache,i=t.elements;if(i===void 0){if(li(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),ci(e,t)}else{if(li(e,i))return;ym.set(i),s.uniformMatrix4fv(this.addr,!1,ym),ci(e,i)}}function Ov(s,t){let e=this.cache;e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function Fv(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(li(e,t))return;s.uniform2iv(this.addr,t),ci(e,t)}}function zv(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(li(e,t))return;s.uniform3iv(this.addr,t),ci(e,t)}}function Bv(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(li(e,t))return;s.uniform4iv(this.addr,t),ci(e,t)}}function Vv(s,t){let e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function Hv(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(li(e,t))return;s.uniform2uiv(this.addr,t),ci(e,t)}}function Gv(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(li(e,t))return;s.uniform3uiv(this.addr,t),ci(e,t)}}function Wv(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(li(e,t))return;s.uniform4uiv(this.addr,t),ci(e,t)}}function qv(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n);let r;this.type===s.SAMPLER_2D_SHADOW?(mm.compareFunction=hu,r=mm):r=Pm,e.setTexture2D(t||r,n)}function Xv(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),e.setTexture3D(t||Um,n)}function Yv(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),e.setTextureCube(t||km,n)}function Qv(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),e.setTexture2DArray(t||Nm,n)}function jv(s){switch(s){case 5126:return Rv;case 35664:return Iv;case 35665:return Lv;case 35666:return Pv;case 35674:return Nv;case 35675:return Uv;case 35676:return kv;case 5124:case 35670:return Ov;case 35667:case 35671:return Fv;case 35668:case 35672:return zv;case 35669:case 35673:return Bv;case 5125:return Vv;case 36294:return Hv;case 36295:return Gv;case 36296:return Wv;case 35678:case 36198:case 36298:case 36306:case 35682:return qv;case 35679:case 36299:case 36307:return Xv;case 35680:case 36300:case 36308:case 36293:return Yv;case 36289:case 36303:case 36311:case 36292:return Qv}}function Zv(s,t){s.uniform1fv(this.addr,t)}function Jv(s,t){let e=vo(t,this.size,2);s.uniform2fv(this.addr,e)}function Kv(s,t){let e=vo(t,this.size,3);s.uniform3fv(this.addr,e)}function $v(s,t){let e=vo(t,this.size,4);s.uniform4fv(this.addr,e)}function t2(s,t){let e=vo(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function e2(s,t){let e=vo(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function i2(s,t){let e=vo(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function n2(s,t){s.uniform1iv(this.addr,t)}function s2(s,t){s.uniform2iv(this.addr,t)}function r2(s,t){s.uniform3iv(this.addr,t)}function o2(s,t){s.uniform4iv(this.addr,t)}function a2(s,t){s.uniform1uiv(this.addr,t)}function l2(s,t){s.uniform2uiv(this.addr,t)}function c2(s,t){s.uniform3uiv(this.addr,t)}function h2(s,t){s.uniform4uiv(this.addr,t)}function f2(s,t,e){let i=this.cache,n=t.length,r=oh(e,n);li(i,r)||(s.uniform1iv(this.addr,r),ci(i,r));for(let o=0;o!==n;++o)e.setTexture2D(t[o]||Pm,r[o])}function u2(s,t,e){let i=this.cache,n=t.length,r=oh(e,n);li(i,r)||(s.uniform1iv(this.addr,r),ci(i,r));for(let o=0;o!==n;++o)e.setTexture3D(t[o]||Um,r[o])}function d2(s,t,e){let i=this.cache,n=t.length,r=oh(e,n);li(i,r)||(s.uniform1iv(this.addr,r),ci(i,r));for(let o=0;o!==n;++o)e.setTextureCube(t[o]||km,r[o])}function p2(s,t,e){let i=this.cache,n=t.length,r=oh(e,n);li(i,r)||(s.uniform1iv(this.addr,r),ci(i,r));for(let o=0;o!==n;++o)e.setTexture2DArray(t[o]||Nm,r[o])}function m2(s){switch(s){case 5126:return Zv;case 35664:return Jv;case 35665:return Kv;case 35666:return $v;case 35674:return t2;case 35675:return e2;case 35676:return i2;case 5124:case 35670:return n2;case 35667:case 35671:return s2;case 35668:case 35672:return r2;case 35669:case 35673:return o2;case 5125:return a2;case 36294:return l2;case 36295:return c2;case 36296:return h2;case 35678:case 36198:case 36298:case 36306:case 35682:return f2;case 35679:case 36299:case 36307:return u2;case 35680:case 36300:case 36308:case 36293:return d2;case 36289:case 36303:case 36311:case 36292:return p2}}var bu=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=jv(e.type)}},Su=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=m2(e.type)}},Tu=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let n=this.seq;for(let r=0,o=n.length;r!==o;++r){let a=n[r];a.setValue(t,e[a.id],i)}}},wu=/(\w+)(\])?(\[|\.)?/g;function Am(s,t){s.seq.push(t),s.map[t.id]=t}function g2(s,t,e){let i=s.name,n=i.length;for(wu.lastIndex=0;;){let r=wu.exec(i),o=wu.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===n){Am(e,l===void 0?new bu(a,s,t):new Su(a,s,t));break}else{let f=e.map[a];f===void 0&&(f=new Tu(a),Am(e,f)),e=f}}}var yo=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let n=0;n<i;++n){let r=t.getActiveUniform(e,n),o=t.getUniformLocation(e,r.name);g2(r,o,this)}}setValue(t,e,i,n){let r=this.map[e];r!==void 0&&r.setValue(t,i,n)}setOptional(t,e,i){let n=e[i];n!==void 0&&this.setValue(t,i,n)}static upload(t,e,i,n){for(let r=0,o=e.length;r!==o;++r){let a=e[r],c=i[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,n)}}static seqWithValue(t,e){let i=[];for(let n=0,r=t.length;n!==r;++n){let o=t[n];o.id in e&&i.push(o)}return i}};function Mm(s,t,e){let i=s.createShader(t);return s.shaderSource(i,e),s.compileShader(i),i}var x2=37297,y2=0;function v2(s,t){let e=s.split(`
`),i=[],n=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=n;o<r;o++){let a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}var wm=new de;function _2(s){Me._getMatrix(wm,Me.workingColorSpace,s);let t=`mat3( ${wm.elements.map(e=>e.toFixed(4))} )`;switch(Me.getTransfer(s)){case jo:return[t,"LinearTransferOETF"];case Le:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function bm(s,t,e){let i=s.getShaderParameter(t,s.COMPILE_STATUS),r=(s.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+v2(s.getShaderSource(t),a)}else return r}function A2(s,t){let e=_2(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function M2(s,t){let e;switch(t){case Vp:e="Linear";break;case Hp:e="Reinhard";break;case Gp:e="Cineon";break;case xc:e="ACESFilmic";break;case qp:e="AgX";break;case Xp:e="Neutral";break;case Wp:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var nh=new B;function w2(){Me.getLuminanceCoefficients(nh);let s=nh.x.toFixed(4),t=nh.y.toFixed(4),e=nh.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function b2(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ba).join(`
`)}function S2(s){let t=[];for(let e in s){let i=s[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function T2(s,t){let e={},i=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let n=0;n<i;n++){let r=s.getActiveAttrib(t,n),o=r.name,a=1;r.type===s.FLOAT_MAT2&&(a=2),r.type===s.FLOAT_MAT3&&(a=3),r.type===s.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:s.getAttribLocation(t,o),locationSize:a}}return e}function ba(s){return s!==""}function Sm(s,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Tm(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var E2=/^[ \t]*#include +<([\w\d./]+)>/gm;function Eu(s){return s.replace(E2,D2)}var C2=new Map;function D2(s,t){let e=ce[t];if(e===void 0){let i=C2.get(t);if(i!==void 0)e=ce[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return Eu(e)}var R2=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Em(s){return s.replace(R2,I2)}function I2(s,t,e,i){let n="";for(let r=parseInt(t);r<parseInt(e);r++)n+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return n}function Cm(s){let t=`precision ${s.precision} float;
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
#define LOW_PRECISION`),t}function L2(s){let t="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===Kf?t="SHADOWMAP_TYPE_PCF":s.shadowMapType===cc?t="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===zn&&(t="SHADOWMAP_TYPE_VSM"),t}function P2(s){let t="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case hr:case fr:t="ENVMAP_TYPE_CUBE";break;case ur:t="ENVMAP_TYPE_CUBE_UV";break}return t}function N2(s){let t="ENVMAP_MODE_REFLECTION";return s.envMap&&s.envMapMode===fr&&(t="ENVMAP_MODE_REFRACTION"),t}function U2(s){let t="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case eu:t="ENVMAP_BLENDING_MULTIPLY";break;case zp:t="ENVMAP_BLENDING_MIX";break;case Bp:t="ENVMAP_BLENDING_ADD";break}return t}function k2(s){let t=s.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function O2(s,t,e,i){let n=s.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,c=L2(e),l=P2(e),h=N2(e),f=U2(e),u=k2(e),d=b2(e),p=S2(r),x=n.createProgram(),m,g,y=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(ba).join(`
`),m.length>0&&(m+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(ba).join(`
`),g.length>0&&(g+=`
`)):(m=[Cm(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ba).join(`
`),g=[Cm(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==hs?"#define TONE_MAPPING":"",e.toneMapping!==hs?ce.tonemapping_pars_fragment:"",e.toneMapping!==hs?M2("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ce.colorspace_pars_fragment,A2("linearToOutputTexel",e.outputColorSpace),w2(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ba).join(`
`)),o=Eu(o),o=Sm(o,e),o=Tm(o,e),a=Eu(a),a=Sm(a,e),a=Tm(a,e),o=Em(o),a=Em(a),e.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,g=["#define varying in",e.glslVersion===fu?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===fu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let A=y+m+o,_=y+g+a,M=Mm(n,n.VERTEX_SHADER,A),b=Mm(n,n.FRAGMENT_SHADER,_);n.attachShader(x,M),n.attachShader(x,b),e.index0AttributeName!==void 0?n.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&n.bindAttribLocation(x,0,"position"),n.linkProgram(x);function S(E){if(s.debug.checkShaderErrors){let D=n.getProgramInfoLog(x)||"",P=n.getShaderInfoLog(M)||"",I=n.getShaderInfoLog(b)||"",k=D.trim(),z=P.trim(),Z=I.trim(),V=!0,O=!0;if(n.getProgramParameter(x,n.LINK_STATUS)===!1)if(V=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(n,x,M,b);else{let G=bm(n,M,"vertex"),ct=bm(n,b,"fragment");console.error("THREE.WebGLProgram: Shader Error "+n.getError()+" - VALIDATE_STATUS "+n.getProgramParameter(x,n.VALIDATE_STATUS)+`

Material Name: `+E.name+`
Material Type: `+E.type+`

Program Info Log: `+k+`
`+G+`
`+ct)}else k!==""?console.warn("THREE.WebGLProgram: Program Info Log:",k):(z===""||Z==="")&&(O=!1);O&&(E.diagnostics={runnable:V,programLog:k,vertexShader:{log:z,prefix:m},fragmentShader:{log:Z,prefix:g}})}n.deleteShader(M),n.deleteShader(b),T=new yo(n,x),w=T2(n,x)}let T;this.getUniforms=function(){return T===void 0&&S(this),T};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let v=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return v===!1&&(v=n.getProgramParameter(x,x2)),v},this.destroy=function(){i.releaseStatesOfProgram(this),n.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=y2++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=M,this.fragmentShader=b,this}var F2=0,Cu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,i=t.fragmentShader,n=this._getShaderStage(e),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(t);return o.has(n)===!1&&(o.add(n),n.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new Du(t),e.set(t,i)),i}},Du=class{constructor(t){this.id=F2++,this.code=t,this.usedTimes=0}};function z2(s,t,e,i,n,r,o){let a=new $o,c=new Cu,l=new Set,h=[],f=n.logarithmicDepthBuffer,u=n.vertexTextures,d=n.precision,p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(w){return l.add(w),w===0?"uv":`uv${w}`}function m(w,v,E,D,P){let I=D.fog,k=P.geometry,z=w.isMeshStandardMaterial?D.environment:null,Z=(w.isMeshStandardMaterial?e:t).get(w.envMap||z),V=Z&&Z.mapping===ur?Z.image.height:null,O=p[w.type];w.precision!==null&&(d=n.getMaxPrecision(w.precision),d!==w.precision&&console.warn("THREE.WebGLProgram.getParameters:",w.precision,"not supported, using",d,"instead."));let G=k.morphAttributes.position||k.morphAttributes.normal||k.morphAttributes.color,ct=G!==void 0?G.length:0,ot=0;k.morphAttributes.position!==void 0&&(ot=1),k.morphAttributes.normal!==void 0&&(ot=2),k.morphAttributes.color!==void 0&&(ot=3);let gt,Wt,qt,et;if(O){let tt=Bn[O];gt=tt.vertexShader,Wt=tt.fragmentShader}else gt=w.vertexShader,Wt=w.fragmentShader,c.update(w),qt=c.getVertexShaderID(w),et=c.getFragmentShaderID(w);let ht=s.getRenderTarget(),ft=s.state.buffers.depth.getReversed(),Rt=P.isInstancedMesh===!0,At=P.isBatchedMesh===!0,Tt=!!w.map,$t=!!w.matcap,F=!!Z,te=!!w.aoMap,Nt=!!w.lightMap,St=!!w.bumpMap,Ct=!!w.normalMap,Yt=!!w.displacementMap,It=!!w.emissiveMap,ne=!!w.metalnessMap,Ge=!!w.roughnessMap,xt=w.anisotropy>0,U=w.clearcoat>0,C=w.dispersion>0,Y=w.iridescence>0,J=w.sheen>0,at=w.transmission>0,st=xt&&!!w.anisotropyMap,Ut=U&&!!w.clearcoatMap,yt=U&&!!w.clearcoatNormalMap,Bt=U&&!!w.clearcoatRoughnessMap,Ot=Y&&!!w.iridescenceMap,dt=Y&&!!w.iridescenceThicknessMap,Mt=J&&!!w.sheenColorMap,jt=J&&!!w.sheenRoughnessMap,Vt=!!w.specularMap,wt=!!w.specularColorMap,re=!!w.specularIntensityMap,H=at&&!!w.transmissionMap,pt=at&&!!w.thicknessMap,vt=!!w.gradientMap,Ft=!!w.alphaMap,R=w.alphaTest>0,N=!!w.alphaHash,j=!!w.extensions,K=hs;w.toneMapped&&(ht===null||ht.isXRRenderTarget===!0)&&(K=s.toneMapping);let lt={shaderID:O,shaderType:w.type,shaderName:w.name,vertexShader:gt,fragmentShader:Wt,defines:w.defines,customVertexShaderID:qt,customFragmentShaderID:et,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:d,batching:At,batchingColor:At&&P._colorsTexture!==null,instancing:Rt,instancingColor:Rt&&P.instanceColor!==null,instancingMorph:Rt&&P.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:ht===null?s.outputColorSpace:ht.isXRRenderTarget===!0?ht.texture.colorSpace:os,alphaToCoverage:!!w.alphaToCoverage,map:Tt,matcap:$t,envMap:F,envMapMode:F&&Z.mapping,envMapCubeUVHeight:V,aoMap:te,lightMap:Nt,bumpMap:St,normalMap:Ct,displacementMap:u&&Yt,emissiveMap:It,normalMapObjectSpace:Ct&&w.normalMapType===Zp,normalMapTangentSpace:Ct&&w.normalMapType===cu,metalnessMap:ne,roughnessMap:Ge,anisotropy:xt,anisotropyMap:st,clearcoat:U,clearcoatMap:Ut,clearcoatNormalMap:yt,clearcoatRoughnessMap:Bt,dispersion:C,iridescence:Y,iridescenceMap:Ot,iridescenceThicknessMap:dt,sheen:J,sheenColorMap:Mt,sheenRoughnessMap:jt,specularMap:Vt,specularColorMap:wt,specularIntensityMap:re,transmission:at,transmissionMap:H,thicknessMap:pt,gradientMap:vt,opaque:w.transparent===!1&&w.blending===or&&w.alphaToCoverage===!1,alphaMap:Ft,alphaTest:R,alphaHash:N,combine:w.combine,mapUv:Tt&&x(w.map.channel),aoMapUv:te&&x(w.aoMap.channel),lightMapUv:Nt&&x(w.lightMap.channel),bumpMapUv:St&&x(w.bumpMap.channel),normalMapUv:Ct&&x(w.normalMap.channel),displacementMapUv:Yt&&x(w.displacementMap.channel),emissiveMapUv:It&&x(w.emissiveMap.channel),metalnessMapUv:ne&&x(w.metalnessMap.channel),roughnessMapUv:Ge&&x(w.roughnessMap.channel),anisotropyMapUv:st&&x(w.anisotropyMap.channel),clearcoatMapUv:Ut&&x(w.clearcoatMap.channel),clearcoatNormalMapUv:yt&&x(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Bt&&x(w.clearcoatRoughnessMap.channel),iridescenceMapUv:Ot&&x(w.iridescenceMap.channel),iridescenceThicknessMapUv:dt&&x(w.iridescenceThicknessMap.channel),sheenColorMapUv:Mt&&x(w.sheenColorMap.channel),sheenRoughnessMapUv:jt&&x(w.sheenRoughnessMap.channel),specularMapUv:Vt&&x(w.specularMap.channel),specularColorMapUv:wt&&x(w.specularColorMap.channel),specularIntensityMapUv:re&&x(w.specularIntensityMap.channel),transmissionMapUv:H&&x(w.transmissionMap.channel),thicknessMapUv:pt&&x(w.thicknessMap.channel),alphaMapUv:Ft&&x(w.alphaMap.channel),vertexTangents:!!k.attributes.tangent&&(Ct||xt),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!k.attributes.color&&k.attributes.color.itemSize===4,pointsUvs:P.isPoints===!0&&!!k.attributes.uv&&(Tt||Ft),fog:!!I,useFog:w.fog===!0,fogExp2:!!I&&I.isFogExp2,flatShading:w.flatShading===!0&&w.wireframe===!1,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:ft,skinning:P.isSkinnedMesh===!0,morphTargets:k.morphAttributes.position!==void 0,morphNormals:k.morphAttributes.normal!==void 0,morphColors:k.morphAttributes.color!==void 0,morphTargetsCount:ct,morphTextureStride:ot,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbes:v.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:w.dithering,shadowMapEnabled:s.shadowMap.enabled&&E.length>0,shadowMapType:s.shadowMap.type,toneMapping:K,decodeVideoTexture:Tt&&w.map.isVideoTexture===!0&&Me.getTransfer(w.map.colorSpace)===Le,decodeVideoTextureEmissive:It&&w.emissiveMap.isVideoTexture===!0&&Me.getTransfer(w.emissiveMap.colorSpace)===Le,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===De,flipSided:w.side===Ai,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:j&&w.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(j&&w.extensions.multiDraw===!0||At)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return lt.vertexUv1s=l.has(1),lt.vertexUv2s=l.has(2),lt.vertexUv3s=l.has(3),l.clear(),lt}function g(w){let v=[];if(w.shaderID?v.push(w.shaderID):(v.push(w.customVertexShaderID),v.push(w.customFragmentShaderID)),w.defines!==void 0)for(let E in w.defines)v.push(E),v.push(w.defines[E]);return w.isRawShaderMaterial===!1&&(y(v,w),A(v,w),v.push(s.outputColorSpace)),v.push(w.customProgramCacheKey),v.join()}function y(w,v){w.push(v.precision),w.push(v.outputColorSpace),w.push(v.envMapMode),w.push(v.envMapCubeUVHeight),w.push(v.mapUv),w.push(v.alphaMapUv),w.push(v.lightMapUv),w.push(v.aoMapUv),w.push(v.bumpMapUv),w.push(v.normalMapUv),w.push(v.displacementMapUv),w.push(v.emissiveMapUv),w.push(v.metalnessMapUv),w.push(v.roughnessMapUv),w.push(v.anisotropyMapUv),w.push(v.clearcoatMapUv),w.push(v.clearcoatNormalMapUv),w.push(v.clearcoatRoughnessMapUv),w.push(v.iridescenceMapUv),w.push(v.iridescenceThicknessMapUv),w.push(v.sheenColorMapUv),w.push(v.sheenRoughnessMapUv),w.push(v.specularMapUv),w.push(v.specularColorMapUv),w.push(v.specularIntensityMapUv),w.push(v.transmissionMapUv),w.push(v.thicknessMapUv),w.push(v.combine),w.push(v.fogExp2),w.push(v.sizeAttenuation),w.push(v.morphTargetsCount),w.push(v.morphAttributeCount),w.push(v.numDirLights),w.push(v.numPointLights),w.push(v.numSpotLights),w.push(v.numSpotLightMaps),w.push(v.numHemiLights),w.push(v.numRectAreaLights),w.push(v.numDirLightShadows),w.push(v.numPointLightShadows),w.push(v.numSpotLightShadows),w.push(v.numSpotLightShadowsWithMaps),w.push(v.numLightProbes),w.push(v.shadowMapType),w.push(v.toneMapping),w.push(v.numClippingPlanes),w.push(v.numClipIntersection),w.push(v.depthPacking)}function A(w,v){a.disableAll(),v.supportsVertexTextures&&a.enable(0),v.instancing&&a.enable(1),v.instancingColor&&a.enable(2),v.instancingMorph&&a.enable(3),v.matcap&&a.enable(4),v.envMap&&a.enable(5),v.normalMapObjectSpace&&a.enable(6),v.normalMapTangentSpace&&a.enable(7),v.clearcoat&&a.enable(8),v.iridescence&&a.enable(9),v.alphaTest&&a.enable(10),v.vertexColors&&a.enable(11),v.vertexAlphas&&a.enable(12),v.vertexUv1s&&a.enable(13),v.vertexUv2s&&a.enable(14),v.vertexUv3s&&a.enable(15),v.vertexTangents&&a.enable(16),v.anisotropy&&a.enable(17),v.alphaHash&&a.enable(18),v.batching&&a.enable(19),v.dispersion&&a.enable(20),v.batchingColor&&a.enable(21),v.gradientMap&&a.enable(22),w.push(a.mask),a.disableAll(),v.fog&&a.enable(0),v.useFog&&a.enable(1),v.flatShading&&a.enable(2),v.logarithmicDepthBuffer&&a.enable(3),v.reversedDepthBuffer&&a.enable(4),v.skinning&&a.enable(5),v.morphTargets&&a.enable(6),v.morphNormals&&a.enable(7),v.morphColors&&a.enable(8),v.premultipliedAlpha&&a.enable(9),v.shadowMapEnabled&&a.enable(10),v.doubleSided&&a.enable(11),v.flipSided&&a.enable(12),v.useDepthPacking&&a.enable(13),v.dithering&&a.enable(14),v.transmission&&a.enable(15),v.sheen&&a.enable(16),v.opaque&&a.enable(17),v.pointsUvs&&a.enable(18),v.decodeVideoTexture&&a.enable(19),v.decodeVideoTextureEmissive&&a.enable(20),v.alphaToCoverage&&a.enable(21),w.push(a.mask)}function _(w){let v=p[w.type],E;if(v){let D=Bn[v];E=th.clone(D.uniforms)}else E=w.uniforms;return E}function M(w,v){let E;for(let D=0,P=h.length;D<P;D++){let I=h[D];if(I.cacheKey===v){E=I,++E.usedTimes;break}}return E===void 0&&(E=new O2(s,v,w,r),h.push(E)),E}function b(w){if(--w.usedTimes===0){let v=h.indexOf(w);h[v]=h[h.length-1],h.pop(),w.destroy()}}function S(w){c.remove(w)}function T(){c.dispose()}return{getParameters:m,getProgramCacheKey:g,getUniforms:_,acquireProgram:M,releaseProgram:b,releaseShaderCache:S,programs:h,dispose:T}}function B2(){let s=new WeakMap;function t(o){return s.has(o)}function e(o){let a=s.get(o);return a===void 0&&(a={},s.set(o,a)),a}function i(o){s.delete(o)}function n(o,a,c){s.get(o)[a]=c}function r(){s=new WeakMap}return{has:t,get:e,remove:i,update:n,dispose:r}}function V2(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.z!==t.z?s.z-t.z:s.id-t.id}function Dm(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function Rm(){let s=[],t=0,e=[],i=[],n=[];function r(){t=0,e.length=0,i.length=0,n.length=0}function o(f,u,d,p,x,m){let g=s[t];return g===void 0?(g={id:f.id,object:f,geometry:u,material:d,groupOrder:p,renderOrder:f.renderOrder,z:x,group:m},s[t]=g):(g.id=f.id,g.object=f,g.geometry=u,g.material=d,g.groupOrder=p,g.renderOrder=f.renderOrder,g.z=x,g.group=m),t++,g}function a(f,u,d,p,x,m){let g=o(f,u,d,p,x,m);d.transmission>0?i.push(g):d.transparent===!0?n.push(g):e.push(g)}function c(f,u,d,p,x,m){let g=o(f,u,d,p,x,m);d.transmission>0?i.unshift(g):d.transparent===!0?n.unshift(g):e.unshift(g)}function l(f,u){e.length>1&&e.sort(f||V2),i.length>1&&i.sort(u||Dm),n.length>1&&n.sort(u||Dm)}function h(){for(let f=t,u=s.length;f<u;f++){let d=s[f];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:i,transparent:n,init:r,push:a,unshift:c,finish:h,sort:l}}function H2(){let s=new WeakMap;function t(i,n){let r=s.get(i),o;return r===void 0?(o=new Rm,s.set(i,[o])):n>=r.length?(o=new Rm,r.push(o)):o=r[n],o}function e(){s=new WeakMap}return{get:t,dispose:e}}function G2(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new B,color:new Zt};break;case"SpotLight":e={position:new B,direction:new B,color:new Zt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new B,color:new Zt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new B,skyColor:new Zt,groundColor:new Zt};break;case"RectAreaLight":e={color:new Zt,position:new B,halfWidth:new B,halfHeight:new B};break}return s[t.id]=e,e}}}function W2(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ie};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ie};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ie,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}var q2=0;function X2(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function Y2(s){let t=new G2,e=W2(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new B);let n=new B,r=new me,o=new me;function a(l){let h=0,f=0,u=0;for(let w=0;w<9;w++)i.probe[w].set(0,0,0);let d=0,p=0,x=0,m=0,g=0,y=0,A=0,_=0,M=0,b=0,S=0;l.sort(X2);for(let w=0,v=l.length;w<v;w++){let E=l[w],D=E.color,P=E.intensity,I=E.distance,k=E.shadow&&E.shadow.map?E.shadow.map.texture:null;if(E.isAmbientLight)h+=D.r*P,f+=D.g*P,u+=D.b*P;else if(E.isLightProbe){for(let z=0;z<9;z++)i.probe[z].addScaledVector(E.sh.coefficients[z],P);S++}else if(E.isDirectionalLight){let z=t.get(E);if(z.color.copy(E.color).multiplyScalar(E.intensity),E.castShadow){let Z=E.shadow,V=e.get(E);V.shadowIntensity=Z.intensity,V.shadowBias=Z.bias,V.shadowNormalBias=Z.normalBias,V.shadowRadius=Z.radius,V.shadowMapSize=Z.mapSize,i.directionalShadow[d]=V,i.directionalShadowMap[d]=k,i.directionalShadowMatrix[d]=E.shadow.matrix,y++}i.directional[d]=z,d++}else if(E.isSpotLight){let z=t.get(E);z.position.setFromMatrixPosition(E.matrixWorld),z.color.copy(D).multiplyScalar(P),z.distance=I,z.coneCos=Math.cos(E.angle),z.penumbraCos=Math.cos(E.angle*(1-E.penumbra)),z.decay=E.decay,i.spot[x]=z;let Z=E.shadow;if(E.map&&(i.spotLightMap[M]=E.map,M++,Z.updateMatrices(E),E.castShadow&&b++),i.spotLightMatrix[x]=Z.matrix,E.castShadow){let V=e.get(E);V.shadowIntensity=Z.intensity,V.shadowBias=Z.bias,V.shadowNormalBias=Z.normalBias,V.shadowRadius=Z.radius,V.shadowMapSize=Z.mapSize,i.spotShadow[x]=V,i.spotShadowMap[x]=k,_++}x++}else if(E.isRectAreaLight){let z=t.get(E);z.color.copy(D).multiplyScalar(P),z.halfWidth.set(E.width*.5,0,0),z.halfHeight.set(0,E.height*.5,0),i.rectArea[m]=z,m++}else if(E.isPointLight){let z=t.get(E);if(z.color.copy(E.color).multiplyScalar(E.intensity),z.distance=E.distance,z.decay=E.decay,E.castShadow){let Z=E.shadow,V=e.get(E);V.shadowIntensity=Z.intensity,V.shadowBias=Z.bias,V.shadowNormalBias=Z.normalBias,V.shadowRadius=Z.radius,V.shadowMapSize=Z.mapSize,V.shadowCameraNear=Z.camera.near,V.shadowCameraFar=Z.camera.far,i.pointShadow[p]=V,i.pointShadowMap[p]=k,i.pointShadowMatrix[p]=E.shadow.matrix,A++}i.point[p]=z,p++}else if(E.isHemisphereLight){let z=t.get(E);z.skyColor.copy(E.color).multiplyScalar(P),z.groundColor.copy(E.groundColor).multiplyScalar(P),i.hemi[g]=z,g++}}m>0&&(s.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=bt.LTC_FLOAT_1,i.rectAreaLTC2=bt.LTC_FLOAT_2):(i.rectAreaLTC1=bt.LTC_HALF_1,i.rectAreaLTC2=bt.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=f,i.ambient[2]=u;let T=i.hash;(T.directionalLength!==d||T.pointLength!==p||T.spotLength!==x||T.rectAreaLength!==m||T.hemiLength!==g||T.numDirectionalShadows!==y||T.numPointShadows!==A||T.numSpotShadows!==_||T.numSpotMaps!==M||T.numLightProbes!==S)&&(i.directional.length=d,i.spot.length=x,i.rectArea.length=m,i.point.length=p,i.hemi.length=g,i.directionalShadow.length=y,i.directionalShadowMap.length=y,i.pointShadow.length=A,i.pointShadowMap.length=A,i.spotShadow.length=_,i.spotShadowMap.length=_,i.directionalShadowMatrix.length=y,i.pointShadowMatrix.length=A,i.spotLightMatrix.length=_+M-b,i.spotLightMap.length=M,i.numSpotLightShadowsWithMaps=b,i.numLightProbes=S,T.directionalLength=d,T.pointLength=p,T.spotLength=x,T.rectAreaLength=m,T.hemiLength=g,T.numDirectionalShadows=y,T.numPointShadows=A,T.numSpotShadows=_,T.numSpotMaps=M,T.numLightProbes=S,i.version=q2++)}function c(l,h){let f=0,u=0,d=0,p=0,x=0,m=h.matrixWorldInverse;for(let g=0,y=l.length;g<y;g++){let A=l[g];if(A.isDirectionalLight){let _=i.directional[f];_.direction.setFromMatrixPosition(A.matrixWorld),n.setFromMatrixPosition(A.target.matrixWorld),_.direction.sub(n),_.direction.transformDirection(m),f++}else if(A.isSpotLight){let _=i.spot[d];_.position.setFromMatrixPosition(A.matrixWorld),_.position.applyMatrix4(m),_.direction.setFromMatrixPosition(A.matrixWorld),n.setFromMatrixPosition(A.target.matrixWorld),_.direction.sub(n),_.direction.transformDirection(m),d++}else if(A.isRectAreaLight){let _=i.rectArea[p];_.position.setFromMatrixPosition(A.matrixWorld),_.position.applyMatrix4(m),o.identity(),r.copy(A.matrixWorld),r.premultiply(m),o.extractRotation(r),_.halfWidth.set(A.width*.5,0,0),_.halfHeight.set(0,A.height*.5,0),_.halfWidth.applyMatrix4(o),_.halfHeight.applyMatrix4(o),p++}else if(A.isPointLight){let _=i.point[u];_.position.setFromMatrixPosition(A.matrixWorld),_.position.applyMatrix4(m),u++}else if(A.isHemisphereLight){let _=i.hemi[x];_.direction.setFromMatrixPosition(A.matrixWorld),_.direction.transformDirection(m),x++}}}return{setup:a,setupView:c,state:i}}function Im(s){let t=new Y2(s),e=[],i=[];function n(h){l.camera=h,e.length=0,i.length=0}function r(h){e.push(h)}function o(h){i.push(h)}function a(){t.setup(e)}function c(h){t.setupView(e,h)}let l={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:n,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function Q2(s){let t=new WeakMap;function e(n,r=0){let o=t.get(n),a;return o===void 0?(a=new Im(s),t.set(n,[a])):r>=o.length?(a=new Im(s),o.push(a)):a=o[r],a}function i(){t=new WeakMap}return{get:e,dispose:i}}var j2=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Z2=`uniform sampler2D shadow_pass;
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
}`;function J2(s,t,e){let i=new Ns,n=new ie,r=new ie,o=new ue,a=new Zl({depthPacking:jp}),c=new Jl,l={},h=e.maxTextureSize,f={[ss]:Ai,[Ai]:ss,[De]:De},u=new ve({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ie},radius:{value:4}},vertexShader:j2,fragmentShader:Z2}),d=u.clone();d.defines.HORIZONTAL_PASS=1;let p=new je;p.setAttribute("position",new Ve(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new le(p,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Kf;let g=this.type;this.render=function(b,S,T){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||b.length===0)return;let w=s.getRenderTarget(),v=s.getActiveCubeFace(),E=s.getActiveMipmapLevel(),D=s.state;D.setBlending(cs),D.buffers.depth.getReversed()===!0?D.buffers.color.setClear(0,0,0,0):D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);let P=g!==zn&&this.type===zn,I=g===zn&&this.type!==zn;for(let k=0,z=b.length;k<z;k++){let Z=b[k],V=Z.shadow;if(V===void 0){console.warn("THREE.WebGLShadowMap:",Z,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;n.copy(V.mapSize);let O=V.getFrameExtents();if(n.multiply(O),r.copy(V.mapSize),(n.x>h||n.y>h)&&(n.x>h&&(r.x=Math.floor(h/O.x),n.x=r.x*O.x,V.mapSize.x=r.x),n.y>h&&(r.y=Math.floor(h/O.y),n.y=r.y*O.y,V.mapSize.y=r.y)),V.map===null||P===!0||I===!0){let ct=this.type!==zn?{minFilter:ji,magFilter:ji}:{};V.map!==null&&V.map.dispose(),V.map=new Ri(n.x,n.y,ct),V.map.texture.name=Z.name+".shadowMap",V.camera.updateProjectionMatrix()}s.setRenderTarget(V.map),s.clear();let G=V.getViewportCount();for(let ct=0;ct<G;ct++){let ot=V.getViewport(ct);o.set(r.x*ot.x,r.y*ot.y,r.x*ot.z,r.y*ot.w),D.viewport(o),V.updateMatrices(Z,ct),i=V.getFrustum(),_(S,T,V.camera,Z,this.type)}V.isPointLightShadow!==!0&&this.type===zn&&y(V,T),V.needsUpdate=!1}g=this.type,m.needsUpdate=!1,s.setRenderTarget(w,v,E)};function y(b,S){let T=t.update(x);u.defines.VSM_SAMPLES!==b.blurSamples&&(u.defines.VSM_SAMPLES=b.blurSamples,d.defines.VSM_SAMPLES=b.blurSamples,u.needsUpdate=!0,d.needsUpdate=!0),b.mapPass===null&&(b.mapPass=new Ri(n.x,n.y)),u.uniforms.shadow_pass.value=b.map.texture,u.uniforms.resolution.value=b.mapSize,u.uniforms.radius.value=b.radius,s.setRenderTarget(b.mapPass),s.clear(),s.renderBufferDirect(S,null,T,u,x,null),d.uniforms.shadow_pass.value=b.mapPass.texture,d.uniforms.resolution.value=b.mapSize,d.uniforms.radius.value=b.radius,s.setRenderTarget(b.map),s.clear(),s.renderBufferDirect(S,null,T,d,x,null)}function A(b,S,T,w){let v=null,E=T.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(E!==void 0)v=E;else if(v=T.isPointLight===!0?c:a,s.localClippingEnabled&&S.clipShadows===!0&&Array.isArray(S.clippingPlanes)&&S.clippingPlanes.length!==0||S.displacementMap&&S.displacementScale!==0||S.alphaMap&&S.alphaTest>0||S.map&&S.alphaTest>0||S.alphaToCoverage===!0){let D=v.uuid,P=S.uuid,I=l[D];I===void 0&&(I={},l[D]=I);let k=I[P];k===void 0&&(k=v.clone(),I[P]=k,S.addEventListener("dispose",M)),v=k}if(v.visible=S.visible,v.wireframe=S.wireframe,w===zn?v.side=S.shadowSide!==null?S.shadowSide:S.side:v.side=S.shadowSide!==null?S.shadowSide:f[S.side],v.alphaMap=S.alphaMap,v.alphaTest=S.alphaToCoverage===!0?.5:S.alphaTest,v.map=S.map,v.clipShadows=S.clipShadows,v.clippingPlanes=S.clippingPlanes,v.clipIntersection=S.clipIntersection,v.displacementMap=S.displacementMap,v.displacementScale=S.displacementScale,v.displacementBias=S.displacementBias,v.wireframeLinewidth=S.wireframeLinewidth,v.linewidth=S.linewidth,T.isPointLight===!0&&v.isMeshDistanceMaterial===!0){let D=s.properties.get(v);D.light=T}return v}function _(b,S,T,w,v){if(b.visible===!1)return;if(b.layers.test(S.layers)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&v===zn)&&(!b.frustumCulled||i.intersectsObject(b))){b.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,b.matrixWorld);let P=t.update(b),I=b.material;if(Array.isArray(I)){let k=P.groups;for(let z=0,Z=k.length;z<Z;z++){let V=k[z],O=I[V.materialIndex];if(O&&O.visible){let G=A(b,O,w,v);b.onBeforeShadow(s,b,S,T,P,G,V),s.renderBufferDirect(T,null,P,G,b,V),b.onAfterShadow(s,b,S,T,P,G,V)}}}else if(I.visible){let k=A(b,I,w,v);b.onBeforeShadow(s,b,S,T,P,k,null),s.renderBufferDirect(T,null,P,k,b,null),b.onAfterShadow(s,b,S,T,P,k,null)}}let D=b.children;for(let P=0,I=D.length;P<I;P++)_(D[P],S,T,w,v)}function M(b){b.target.removeEventListener("dispose",M);for(let T in l){let w=l[T],v=b.target.uuid;v in w&&(w[v].dispose(),delete w[v])}}}var K2={[hc]:fc,[uc]:mc,[dc]:gc,[rs]:pc,[fc]:hc,[mc]:uc,[gc]:dc,[pc]:rs};function $2(s,t){function e(){let H=!1,pt=new ue,vt=null,Ft=new ue(0,0,0,0);return{setMask:function(R){vt!==R&&!H&&(s.colorMask(R,R,R,R),vt=R)},setLocked:function(R){H=R},setClear:function(R,N,j,K,lt){lt===!0&&(R*=K,N*=K,j*=K),pt.set(R,N,j,K),Ft.equals(pt)===!1&&(s.clearColor(R,N,j,K),Ft.copy(pt))},reset:function(){H=!1,vt=null,Ft.set(-1,0,0,0)}}}function i(){let H=!1,pt=!1,vt=null,Ft=null,R=null;return{setReversed:function(N){if(pt!==N){let j=t.get("EXT_clip_control");N?j.clipControlEXT(j.LOWER_LEFT_EXT,j.ZERO_TO_ONE_EXT):j.clipControlEXT(j.LOWER_LEFT_EXT,j.NEGATIVE_ONE_TO_ONE_EXT),pt=N;let K=R;R=null,this.setClear(K)}},getReversed:function(){return pt},setTest:function(N){N?ht(s.DEPTH_TEST):ft(s.DEPTH_TEST)},setMask:function(N){vt!==N&&!H&&(s.depthMask(N),vt=N)},setFunc:function(N){if(pt&&(N=K2[N]),Ft!==N){switch(N){case hc:s.depthFunc(s.NEVER);break;case fc:s.depthFunc(s.ALWAYS);break;case uc:s.depthFunc(s.LESS);break;case rs:s.depthFunc(s.LEQUAL);break;case dc:s.depthFunc(s.EQUAL);break;case pc:s.depthFunc(s.GEQUAL);break;case mc:s.depthFunc(s.GREATER);break;case gc:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}Ft=N}},setLocked:function(N){H=N},setClear:function(N){R!==N&&(pt&&(N=1-N),s.clearDepth(N),R=N)},reset:function(){H=!1,vt=null,Ft=null,R=null,pt=!1}}}function n(){let H=!1,pt=null,vt=null,Ft=null,R=null,N=null,j=null,K=null,lt=null;return{setTest:function(tt){H||(tt?ht(s.STENCIL_TEST):ft(s.STENCIL_TEST))},setMask:function(tt){pt!==tt&&!H&&(s.stencilMask(tt),pt=tt)},setFunc:function(tt,$,Lt){(vt!==tt||Ft!==$||R!==Lt)&&(s.stencilFunc(tt,$,Lt),vt=tt,Ft=$,R=Lt)},setOp:function(tt,$,Lt){(N!==tt||j!==$||K!==Lt)&&(s.stencilOp(tt,$,Lt),N=tt,j=$,K=Lt)},setLocked:function(tt){H=tt},setClear:function(tt){lt!==tt&&(s.clearStencil(tt),lt=tt)},reset:function(){H=!1,pt=null,vt=null,Ft=null,R=null,N=null,j=null,K=null,lt=null}}}let r=new e,o=new i,a=new n,c=new WeakMap,l=new WeakMap,h={},f={},u=new WeakMap,d=[],p=null,x=!1,m=null,g=null,y=null,A=null,_=null,M=null,b=null,S=new Zt(0,0,0),T=0,w=!1,v=null,E=null,D=null,P=null,I=null,k=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),z=!1,Z=0,V=s.getParameter(s.VERSION);V.indexOf("WebGL")!==-1?(Z=parseFloat(/^WebGL (\d)/.exec(V)[1]),z=Z>=1):V.indexOf("OpenGL ES")!==-1&&(Z=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),z=Z>=2);let O=null,G={},ct=s.getParameter(s.SCISSOR_BOX),ot=s.getParameter(s.VIEWPORT),gt=new ue().fromArray(ct),Wt=new ue().fromArray(ot);function qt(H,pt,vt,Ft){let R=new Uint8Array(4),N=s.createTexture();s.bindTexture(H,N),s.texParameteri(H,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(H,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let j=0;j<vt;j++)H===s.TEXTURE_3D||H===s.TEXTURE_2D_ARRAY?s.texImage3D(pt,0,s.RGBA,1,1,Ft,0,s.RGBA,s.UNSIGNED_BYTE,R):s.texImage2D(pt+j,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,R);return N}let et={};et[s.TEXTURE_2D]=qt(s.TEXTURE_2D,s.TEXTURE_2D,1),et[s.TEXTURE_CUBE_MAP]=qt(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),et[s.TEXTURE_2D_ARRAY]=qt(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),et[s.TEXTURE_3D]=qt(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ht(s.DEPTH_TEST),o.setFunc(rs),St(!1),Ct(Jf),ht(s.CULL_FACE),te(cs);function ht(H){h[H]!==!0&&(s.enable(H),h[H]=!0)}function ft(H){h[H]!==!1&&(s.disable(H),h[H]=!1)}function Rt(H,pt){return f[H]!==pt?(s.bindFramebuffer(H,pt),f[H]=pt,H===s.DRAW_FRAMEBUFFER&&(f[s.FRAMEBUFFER]=pt),H===s.FRAMEBUFFER&&(f[s.DRAW_FRAMEBUFFER]=pt),!0):!1}function At(H,pt){let vt=d,Ft=!1;if(H){vt=u.get(pt),vt===void 0&&(vt=[],u.set(pt,vt));let R=H.textures;if(vt.length!==R.length||vt[0]!==s.COLOR_ATTACHMENT0){for(let N=0,j=R.length;N<j;N++)vt[N]=s.COLOR_ATTACHMENT0+N;vt.length=R.length,Ft=!0}}else vt[0]!==s.BACK&&(vt[0]=s.BACK,Ft=!0);Ft&&s.drawBuffers(vt)}function Tt(H){return p!==H?(s.useProgram(H),p=H,!0):!1}let $t={[Rs]:s.FUNC_ADD,[Mp]:s.FUNC_SUBTRACT,[wp]:s.FUNC_REVERSE_SUBTRACT};$t[bp]=s.MIN,$t[Sp]=s.MAX;let F={[Tp]:s.ZERO,[Ep]:s.ONE,[Cp]:s.SRC_COLOR,[Nl]:s.SRC_ALPHA,[Np]:s.SRC_ALPHA_SATURATE,[Lp]:s.DST_COLOR,[Rp]:s.DST_ALPHA,[Dp]:s.ONE_MINUS_SRC_COLOR,[Ul]:s.ONE_MINUS_SRC_ALPHA,[Pp]:s.ONE_MINUS_DST_COLOR,[Ip]:s.ONE_MINUS_DST_ALPHA,[Up]:s.CONSTANT_COLOR,[kp]:s.ONE_MINUS_CONSTANT_COLOR,[Op]:s.CONSTANT_ALPHA,[Fp]:s.ONE_MINUS_CONSTANT_ALPHA};function te(H,pt,vt,Ft,R,N,j,K,lt,tt){if(H===cs){x===!0&&(ft(s.BLEND),x=!1);return}if(x===!1&&(ht(s.BLEND),x=!0),H!==Ap){if(H!==m||tt!==w){if((g!==Rs||_!==Rs)&&(s.blendEquation(s.FUNC_ADD),g=Rs,_=Rs),tt)switch(H){case or:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case zs:s.blendFunc(s.ONE,s.ONE);break;case $f:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case tu:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",H);break}else switch(H){case or:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case zs:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case $f:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case tu:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",H);break}y=null,A=null,M=null,b=null,S.set(0,0,0),T=0,m=H,w=tt}return}R=R||pt,N=N||vt,j=j||Ft,(pt!==g||R!==_)&&(s.blendEquationSeparate($t[pt],$t[R]),g=pt,_=R),(vt!==y||Ft!==A||N!==M||j!==b)&&(s.blendFuncSeparate(F[vt],F[Ft],F[N],F[j]),y=vt,A=Ft,M=N,b=j),(K.equals(S)===!1||lt!==T)&&(s.blendColor(K.r,K.g,K.b,lt),S.copy(K),T=lt),m=H,w=!1}function Nt(H,pt){H.side===De?ft(s.CULL_FACE):ht(s.CULL_FACE);let vt=H.side===Ai;pt&&(vt=!vt),St(vt),H.blending===or&&H.transparent===!1?te(cs):te(H.blending,H.blendEquation,H.blendSrc,H.blendDst,H.blendEquationAlpha,H.blendSrcAlpha,H.blendDstAlpha,H.blendColor,H.blendAlpha,H.premultipliedAlpha),o.setFunc(H.depthFunc),o.setTest(H.depthTest),o.setMask(H.depthWrite),r.setMask(H.colorWrite);let Ft=H.stencilWrite;a.setTest(Ft),Ft&&(a.setMask(H.stencilWriteMask),a.setFunc(H.stencilFunc,H.stencilRef,H.stencilFuncMask),a.setOp(H.stencilFail,H.stencilZFail,H.stencilZPass)),It(H.polygonOffset,H.polygonOffsetFactor,H.polygonOffsetUnits),H.alphaToCoverage===!0?ht(s.SAMPLE_ALPHA_TO_COVERAGE):ft(s.SAMPLE_ALPHA_TO_COVERAGE)}function St(H){v!==H&&(H?s.frontFace(s.CW):s.frontFace(s.CCW),v=H)}function Ct(H){H!==vp?(ht(s.CULL_FACE),H!==E&&(H===Jf?s.cullFace(s.BACK):H===_p?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):ft(s.CULL_FACE),E=H}function Yt(H){H!==D&&(z&&s.lineWidth(H),D=H)}function It(H,pt,vt){H?(ht(s.POLYGON_OFFSET_FILL),(P!==pt||I!==vt)&&(s.polygonOffset(pt,vt),P=pt,I=vt)):ft(s.POLYGON_OFFSET_FILL)}function ne(H){H?ht(s.SCISSOR_TEST):ft(s.SCISSOR_TEST)}function Ge(H){H===void 0&&(H=s.TEXTURE0+k-1),O!==H&&(s.activeTexture(H),O=H)}function xt(H,pt,vt){vt===void 0&&(O===null?vt=s.TEXTURE0+k-1:vt=O);let Ft=G[vt];Ft===void 0&&(Ft={type:void 0,texture:void 0},G[vt]=Ft),(Ft.type!==H||Ft.texture!==pt)&&(O!==vt&&(s.activeTexture(vt),O=vt),s.bindTexture(H,pt||et[H]),Ft.type=H,Ft.texture=pt)}function U(){let H=G[O];H!==void 0&&H.type!==void 0&&(s.bindTexture(H.type,null),H.type=void 0,H.texture=void 0)}function C(){try{s.compressedTexImage2D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Y(){try{s.compressedTexImage3D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function J(){try{s.texSubImage2D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function at(){try{s.texSubImage3D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function st(){try{s.compressedTexSubImage2D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Ut(){try{s.compressedTexSubImage3D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function yt(){try{s.texStorage2D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Bt(){try{s.texStorage3D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Ot(){try{s.texImage2D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function dt(){try{s.texImage3D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Mt(H){gt.equals(H)===!1&&(s.scissor(H.x,H.y,H.z,H.w),gt.copy(H))}function jt(H){Wt.equals(H)===!1&&(s.viewport(H.x,H.y,H.z,H.w),Wt.copy(H))}function Vt(H,pt){let vt=l.get(pt);vt===void 0&&(vt=new WeakMap,l.set(pt,vt));let Ft=vt.get(H);Ft===void 0&&(Ft=s.getUniformBlockIndex(pt,H.name),vt.set(H,Ft))}function wt(H,pt){let Ft=l.get(pt).get(H);c.get(pt)!==Ft&&(s.uniformBlockBinding(pt,Ft,H.__bindingPointIndex),c.set(pt,Ft))}function re(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),o.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),h={},O=null,G={},f={},u=new WeakMap,d=[],p=null,x=!1,m=null,g=null,y=null,A=null,_=null,M=null,b=null,S=new Zt(0,0,0),T=0,w=!1,v=null,E=null,D=null,P=null,I=null,gt.set(0,0,s.canvas.width,s.canvas.height),Wt.set(0,0,s.canvas.width,s.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:ht,disable:ft,bindFramebuffer:Rt,drawBuffers:At,useProgram:Tt,setBlending:te,setMaterial:Nt,setFlipSided:St,setCullFace:Ct,setLineWidth:Yt,setPolygonOffset:It,setScissorTest:ne,activeTexture:Ge,bindTexture:xt,unbindTexture:U,compressedTexImage2D:C,compressedTexImage3D:Y,texImage2D:Ot,texImage3D:dt,updateUBOMapping:Vt,uniformBlockBinding:wt,texStorage2D:yt,texStorage3D:Bt,texSubImage2D:J,texSubImage3D:at,compressedTexSubImage2D:st,compressedTexSubImage3D:Ut,scissor:Mt,viewport:jt,reset:re}}function t_(s,t,e,i,n,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new ie,h=new WeakMap,f,u=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(U,C){return d?new OffscreenCanvas(U,C):Jo("canvas")}function x(U,C,Y){let J=1,at=xt(U);if((at.width>Y||at.height>Y)&&(J=Y/Math.max(at.width,at.height)),J<1)if(typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&U instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&U instanceof ImageBitmap||typeof VideoFrame<"u"&&U instanceof VideoFrame){let st=Math.floor(J*at.width),Ut=Math.floor(J*at.height);f===void 0&&(f=p(st,Ut));let yt=C?p(st,Ut):f;return yt.width=st,yt.height=Ut,yt.getContext("2d").drawImage(U,0,0,st,Ut),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+at.width+"x"+at.height+") to ("+st+"x"+Ut+")."),yt}else return"data"in U&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+at.width+"x"+at.height+")."),U;return U}function m(U){return U.generateMipmaps}function g(U){s.generateMipmap(U)}function y(U){return U.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:U.isWebGL3DRenderTarget?s.TEXTURE_3D:U.isWebGLArrayRenderTarget||U.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function A(U,C,Y,J,at=!1){if(U!==null){if(s[U]!==void 0)return s[U];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+U+"'")}let st=C;if(C===s.RED&&(Y===s.FLOAT&&(st=s.R32F),Y===s.HALF_FLOAT&&(st=s.R16F),Y===s.UNSIGNED_BYTE&&(st=s.R8)),C===s.RED_INTEGER&&(Y===s.UNSIGNED_BYTE&&(st=s.R8UI),Y===s.UNSIGNED_SHORT&&(st=s.R16UI),Y===s.UNSIGNED_INT&&(st=s.R32UI),Y===s.BYTE&&(st=s.R8I),Y===s.SHORT&&(st=s.R16I),Y===s.INT&&(st=s.R32I)),C===s.RG&&(Y===s.FLOAT&&(st=s.RG32F),Y===s.HALF_FLOAT&&(st=s.RG16F),Y===s.UNSIGNED_BYTE&&(st=s.RG8)),C===s.RG_INTEGER&&(Y===s.UNSIGNED_BYTE&&(st=s.RG8UI),Y===s.UNSIGNED_SHORT&&(st=s.RG16UI),Y===s.UNSIGNED_INT&&(st=s.RG32UI),Y===s.BYTE&&(st=s.RG8I),Y===s.SHORT&&(st=s.RG16I),Y===s.INT&&(st=s.RG32I)),C===s.RGB_INTEGER&&(Y===s.UNSIGNED_BYTE&&(st=s.RGB8UI),Y===s.UNSIGNED_SHORT&&(st=s.RGB16UI),Y===s.UNSIGNED_INT&&(st=s.RGB32UI),Y===s.BYTE&&(st=s.RGB8I),Y===s.SHORT&&(st=s.RGB16I),Y===s.INT&&(st=s.RGB32I)),C===s.RGBA_INTEGER&&(Y===s.UNSIGNED_BYTE&&(st=s.RGBA8UI),Y===s.UNSIGNED_SHORT&&(st=s.RGBA16UI),Y===s.UNSIGNED_INT&&(st=s.RGBA32UI),Y===s.BYTE&&(st=s.RGBA8I),Y===s.SHORT&&(st=s.RGBA16I),Y===s.INT&&(st=s.RGBA32I)),C===s.RGB&&(Y===s.UNSIGNED_INT_5_9_9_9_REV&&(st=s.RGB9_E5),Y===s.UNSIGNED_INT_10F_11F_11F_REV&&(st=s.R11F_G11F_B10F)),C===s.RGBA){let Ut=at?jo:Me.getTransfer(J);Y===s.FLOAT&&(st=s.RGBA32F),Y===s.HALF_FLOAT&&(st=s.RGBA16F),Y===s.UNSIGNED_BYTE&&(st=Ut===Le?s.SRGB8_ALPHA8:s.RGBA8),Y===s.UNSIGNED_SHORT_4_4_4_4&&(st=s.RGBA4),Y===s.UNSIGNED_SHORT_5_5_5_1&&(st=s.RGB5_A1)}return(st===s.R16F||st===s.R32F||st===s.RG16F||st===s.RG32F||st===s.RGBA16F||st===s.RGBA32F)&&t.get("EXT_color_buffer_float"),st}function _(U,C){let Y;return U?C===null||C===fs||C===po?Y=s.DEPTH24_STENCIL8:C===cn?Y=s.DEPTH32F_STENCIL8:C===uo&&(Y=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):C===null||C===fs||C===po?Y=s.DEPTH_COMPONENT24:C===cn?Y=s.DEPTH_COMPONENT32F:C===uo&&(Y=s.DEPTH_COMPONENT16),Y}function M(U,C){return m(U)===!0||U.isFramebufferTexture&&U.minFilter!==ji&&U.minFilter!==Qe?Math.log2(Math.max(C.width,C.height))+1:U.mipmaps!==void 0&&U.mipmaps.length>0?U.mipmaps.length:U.isCompressedTexture&&Array.isArray(U.image)?C.mipmaps.length:1}function b(U){let C=U.target;C.removeEventListener("dispose",b),T(C),C.isVideoTexture&&h.delete(C)}function S(U){let C=U.target;C.removeEventListener("dispose",S),v(C)}function T(U){let C=i.get(U);if(C.__webglInit===void 0)return;let Y=U.source,J=u.get(Y);if(J){let at=J[C.__cacheKey];at.usedTimes--,at.usedTimes===0&&w(U),Object.keys(J).length===0&&u.delete(Y)}i.remove(U)}function w(U){let C=i.get(U);s.deleteTexture(C.__webglTexture);let Y=U.source,J=u.get(Y);delete J[C.__cacheKey],o.memory.textures--}function v(U){let C=i.get(U);if(U.depthTexture&&(U.depthTexture.dispose(),i.remove(U.depthTexture)),U.isWebGLCubeRenderTarget)for(let J=0;J<6;J++){if(Array.isArray(C.__webglFramebuffer[J]))for(let at=0;at<C.__webglFramebuffer[J].length;at++)s.deleteFramebuffer(C.__webglFramebuffer[J][at]);else s.deleteFramebuffer(C.__webglFramebuffer[J]);C.__webglDepthbuffer&&s.deleteRenderbuffer(C.__webglDepthbuffer[J])}else{if(Array.isArray(C.__webglFramebuffer))for(let J=0;J<C.__webglFramebuffer.length;J++)s.deleteFramebuffer(C.__webglFramebuffer[J]);else s.deleteFramebuffer(C.__webglFramebuffer);if(C.__webglDepthbuffer&&s.deleteRenderbuffer(C.__webglDepthbuffer),C.__webglMultisampledFramebuffer&&s.deleteFramebuffer(C.__webglMultisampledFramebuffer),C.__webglColorRenderbuffer)for(let J=0;J<C.__webglColorRenderbuffer.length;J++)C.__webglColorRenderbuffer[J]&&s.deleteRenderbuffer(C.__webglColorRenderbuffer[J]);C.__webglDepthRenderbuffer&&s.deleteRenderbuffer(C.__webglDepthRenderbuffer)}let Y=U.textures;for(let J=0,at=Y.length;J<at;J++){let st=i.get(Y[J]);st.__webglTexture&&(s.deleteTexture(st.__webglTexture),o.memory.textures--),i.remove(Y[J])}i.remove(U)}let E=0;function D(){E=0}function P(){let U=E;return U>=n.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+U+" texture units while this GPU supports only "+n.maxTextures),E+=1,U}function I(U){let C=[];return C.push(U.wrapS),C.push(U.wrapT),C.push(U.wrapR||0),C.push(U.magFilter),C.push(U.minFilter),C.push(U.anisotropy),C.push(U.internalFormat),C.push(U.format),C.push(U.type),C.push(U.generateMipmaps),C.push(U.premultiplyAlpha),C.push(U.flipY),C.push(U.unpackAlignment),C.push(U.colorSpace),C.join()}function k(U,C){let Y=i.get(U);if(U.isVideoTexture&&ne(U),U.isRenderTargetTexture===!1&&U.isExternalTexture!==!0&&U.version>0&&Y.__version!==U.version){let J=U.image;if(J===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(J.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{et(Y,U,C);return}}else U.isExternalTexture&&(Y.__webglTexture=U.sourceTexture?U.sourceTexture:null);e.bindTexture(s.TEXTURE_2D,Y.__webglTexture,s.TEXTURE0+C)}function z(U,C){let Y=i.get(U);if(U.isRenderTargetTexture===!1&&U.version>0&&Y.__version!==U.version){et(Y,U,C);return}e.bindTexture(s.TEXTURE_2D_ARRAY,Y.__webglTexture,s.TEXTURE0+C)}function Z(U,C){let Y=i.get(U);if(U.isRenderTargetTexture===!1&&U.version>0&&Y.__version!==U.version){et(Y,U,C);return}e.bindTexture(s.TEXTURE_3D,Y.__webglTexture,s.TEXTURE0+C)}function V(U,C){let Y=i.get(U);if(U.version>0&&Y.__version!==U.version){ht(Y,U,C);return}e.bindTexture(s.TEXTURE_CUBE_MAP,Y.__webglTexture,s.TEXTURE0+C)}let O={[si]:s.REPEAT,[Cs]:s.CLAMP_TO_EDGE,[kl]:s.MIRRORED_REPEAT},G={[ji]:s.NEAREST,[Yp]:s.NEAREST_MIPMAP_NEAREST,[ya]:s.NEAREST_MIPMAP_LINEAR,[Qe]:s.LINEAR,[vc]:s.LINEAR_MIPMAP_NEAREST,[Zi]:s.LINEAR_MIPMAP_LINEAR},ct={[Jp]:s.NEVER,[nm]:s.ALWAYS,[Kp]:s.LESS,[hu]:s.LEQUAL,[$p]:s.EQUAL,[im]:s.GEQUAL,[tm]:s.GREATER,[em]:s.NOTEQUAL};function ot(U,C){if(C.type===cn&&t.has("OES_texture_float_linear")===!1&&(C.magFilter===Qe||C.magFilter===vc||C.magFilter===ya||C.magFilter===Zi||C.minFilter===Qe||C.minFilter===vc||C.minFilter===ya||C.minFilter===Zi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(U,s.TEXTURE_WRAP_S,O[C.wrapS]),s.texParameteri(U,s.TEXTURE_WRAP_T,O[C.wrapT]),(U===s.TEXTURE_3D||U===s.TEXTURE_2D_ARRAY)&&s.texParameteri(U,s.TEXTURE_WRAP_R,O[C.wrapR]),s.texParameteri(U,s.TEXTURE_MAG_FILTER,G[C.magFilter]),s.texParameteri(U,s.TEXTURE_MIN_FILTER,G[C.minFilter]),C.compareFunction&&(s.texParameteri(U,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(U,s.TEXTURE_COMPARE_FUNC,ct[C.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(C.magFilter===ji||C.minFilter!==ya&&C.minFilter!==Zi||C.type===cn&&t.has("OES_texture_float_linear")===!1)return;if(C.anisotropy>1||i.get(C).__currentAnisotropy){let Y=t.get("EXT_texture_filter_anisotropic");s.texParameterf(U,Y.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(C.anisotropy,n.getMaxAnisotropy())),i.get(C).__currentAnisotropy=C.anisotropy}}}function gt(U,C){let Y=!1;U.__webglInit===void 0&&(U.__webglInit=!0,C.addEventListener("dispose",b));let J=C.source,at=u.get(J);at===void 0&&(at={},u.set(J,at));let st=I(C);if(st!==U.__cacheKey){at[st]===void 0&&(at[st]={texture:s.createTexture(),usedTimes:0},o.memory.textures++,Y=!0),at[st].usedTimes++;let Ut=at[U.__cacheKey];Ut!==void 0&&(at[U.__cacheKey].usedTimes--,Ut.usedTimes===0&&w(C)),U.__cacheKey=st,U.__webglTexture=at[st].texture}return Y}function Wt(U,C,Y){return Math.floor(Math.floor(U/Y)/C)}function qt(U,C,Y,J){let st=U.updateRanges;if(st.length===0)e.texSubImage2D(s.TEXTURE_2D,0,0,0,C.width,C.height,Y,J,C.data);else{st.sort((dt,Mt)=>dt.start-Mt.start);let Ut=0;for(let dt=1;dt<st.length;dt++){let Mt=st[Ut],jt=st[dt],Vt=Mt.start+Mt.count,wt=Wt(jt.start,C.width,4),re=Wt(Mt.start,C.width,4);jt.start<=Vt+1&&wt===re&&Wt(jt.start+jt.count-1,C.width,4)===wt?Mt.count=Math.max(Mt.count,jt.start+jt.count-Mt.start):(++Ut,st[Ut]=jt)}st.length=Ut+1;let yt=s.getParameter(s.UNPACK_ROW_LENGTH),Bt=s.getParameter(s.UNPACK_SKIP_PIXELS),Ot=s.getParameter(s.UNPACK_SKIP_ROWS);s.pixelStorei(s.UNPACK_ROW_LENGTH,C.width);for(let dt=0,Mt=st.length;dt<Mt;dt++){let jt=st[dt],Vt=Math.floor(jt.start/4),wt=Math.ceil(jt.count/4),re=Vt%C.width,H=Math.floor(Vt/C.width),pt=wt,vt=1;s.pixelStorei(s.UNPACK_SKIP_PIXELS,re),s.pixelStorei(s.UNPACK_SKIP_ROWS,H),e.texSubImage2D(s.TEXTURE_2D,0,re,H,pt,vt,Y,J,C.data)}U.clearUpdateRanges(),s.pixelStorei(s.UNPACK_ROW_LENGTH,yt),s.pixelStorei(s.UNPACK_SKIP_PIXELS,Bt),s.pixelStorei(s.UNPACK_SKIP_ROWS,Ot)}}function et(U,C,Y){let J=s.TEXTURE_2D;(C.isDataArrayTexture||C.isCompressedArrayTexture)&&(J=s.TEXTURE_2D_ARRAY),C.isData3DTexture&&(J=s.TEXTURE_3D);let at=gt(U,C),st=C.source;e.bindTexture(J,U.__webglTexture,s.TEXTURE0+Y);let Ut=i.get(st);if(st.version!==Ut.__version||at===!0){e.activeTexture(s.TEXTURE0+Y);let yt=Me.getPrimaries(Me.workingColorSpace),Bt=C.colorSpace===ds?null:Me.getPrimaries(C.colorSpace),Ot=C.colorSpace===ds||yt===Bt?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,C.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,C.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ot);let dt=x(C.image,!1,n.maxTextureSize);dt=Ge(C,dt);let Mt=r.convert(C.format,C.colorSpace),jt=r.convert(C.type),Vt=A(C.internalFormat,Mt,jt,C.colorSpace,C.isVideoTexture);ot(J,C);let wt,re=C.mipmaps,H=C.isVideoTexture!==!0,pt=Ut.__version===void 0||at===!0,vt=st.dataReady,Ft=M(C,dt);if(C.isDepthTexture)Vt=_(C.format===mo,C.type),pt&&(H?e.texStorage2D(s.TEXTURE_2D,1,Vt,dt.width,dt.height):e.texImage2D(s.TEXTURE_2D,0,Vt,dt.width,dt.height,0,Mt,jt,null));else if(C.isDataTexture)if(re.length>0){H&&pt&&e.texStorage2D(s.TEXTURE_2D,Ft,Vt,re[0].width,re[0].height);for(let R=0,N=re.length;R<N;R++)wt=re[R],H?vt&&e.texSubImage2D(s.TEXTURE_2D,R,0,0,wt.width,wt.height,Mt,jt,wt.data):e.texImage2D(s.TEXTURE_2D,R,Vt,wt.width,wt.height,0,Mt,jt,wt.data);C.generateMipmaps=!1}else H?(pt&&e.texStorage2D(s.TEXTURE_2D,Ft,Vt,dt.width,dt.height),vt&&qt(C,dt,Mt,jt)):e.texImage2D(s.TEXTURE_2D,0,Vt,dt.width,dt.height,0,Mt,jt,dt.data);else if(C.isCompressedTexture)if(C.isCompressedArrayTexture){H&&pt&&e.texStorage3D(s.TEXTURE_2D_ARRAY,Ft,Vt,re[0].width,re[0].height,dt.depth);for(let R=0,N=re.length;R<N;R++)if(wt=re[R],C.format!==pi)if(Mt!==null)if(H){if(vt)if(C.layerUpdates.size>0){let j=xu(wt.width,wt.height,C.format,C.type);for(let K of C.layerUpdates){let lt=wt.data.subarray(K*j/wt.data.BYTES_PER_ELEMENT,(K+1)*j/wt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,R,0,0,K,wt.width,wt.height,1,Mt,lt)}C.clearLayerUpdates()}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,R,0,0,0,wt.width,wt.height,dt.depth,Mt,wt.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,R,Vt,wt.width,wt.height,dt.depth,0,wt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else H?vt&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,R,0,0,0,wt.width,wt.height,dt.depth,Mt,jt,wt.data):e.texImage3D(s.TEXTURE_2D_ARRAY,R,Vt,wt.width,wt.height,dt.depth,0,Mt,jt,wt.data)}else{H&&pt&&e.texStorage2D(s.TEXTURE_2D,Ft,Vt,re[0].width,re[0].height);for(let R=0,N=re.length;R<N;R++)wt=re[R],C.format!==pi?Mt!==null?H?vt&&e.compressedTexSubImage2D(s.TEXTURE_2D,R,0,0,wt.width,wt.height,Mt,wt.data):e.compressedTexImage2D(s.TEXTURE_2D,R,Vt,wt.width,wt.height,0,wt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):H?vt&&e.texSubImage2D(s.TEXTURE_2D,R,0,0,wt.width,wt.height,Mt,jt,wt.data):e.texImage2D(s.TEXTURE_2D,R,Vt,wt.width,wt.height,0,Mt,jt,wt.data)}else if(C.isDataArrayTexture)if(H){if(pt&&e.texStorage3D(s.TEXTURE_2D_ARRAY,Ft,Vt,dt.width,dt.height,dt.depth),vt)if(C.layerUpdates.size>0){let R=xu(dt.width,dt.height,C.format,C.type);for(let N of C.layerUpdates){let j=dt.data.subarray(N*R/dt.data.BYTES_PER_ELEMENT,(N+1)*R/dt.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,N,dt.width,dt.height,1,Mt,jt,j)}C.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,dt.width,dt.height,dt.depth,Mt,jt,dt.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,Vt,dt.width,dt.height,dt.depth,0,Mt,jt,dt.data);else if(C.isData3DTexture)H?(pt&&e.texStorage3D(s.TEXTURE_3D,Ft,Vt,dt.width,dt.height,dt.depth),vt&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,dt.width,dt.height,dt.depth,Mt,jt,dt.data)):e.texImage3D(s.TEXTURE_3D,0,Vt,dt.width,dt.height,dt.depth,0,Mt,jt,dt.data);else if(C.isFramebufferTexture){if(pt)if(H)e.texStorage2D(s.TEXTURE_2D,Ft,Vt,dt.width,dt.height);else{let R=dt.width,N=dt.height;for(let j=0;j<Ft;j++)e.texImage2D(s.TEXTURE_2D,j,Vt,R,N,0,Mt,jt,null),R>>=1,N>>=1}}else if(re.length>0){if(H&&pt){let R=xt(re[0]);e.texStorage2D(s.TEXTURE_2D,Ft,Vt,R.width,R.height)}for(let R=0,N=re.length;R<N;R++)wt=re[R],H?vt&&e.texSubImage2D(s.TEXTURE_2D,R,0,0,Mt,jt,wt):e.texImage2D(s.TEXTURE_2D,R,Vt,Mt,jt,wt);C.generateMipmaps=!1}else if(H){if(pt){let R=xt(dt);e.texStorage2D(s.TEXTURE_2D,Ft,Vt,R.width,R.height)}vt&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,Mt,jt,dt)}else e.texImage2D(s.TEXTURE_2D,0,Vt,Mt,jt,dt);m(C)&&g(J),Ut.__version=st.version,C.onUpdate&&C.onUpdate(C)}U.__version=C.version}function ht(U,C,Y){if(C.image.length!==6)return;let J=gt(U,C),at=C.source;e.bindTexture(s.TEXTURE_CUBE_MAP,U.__webglTexture,s.TEXTURE0+Y);let st=i.get(at);if(at.version!==st.__version||J===!0){e.activeTexture(s.TEXTURE0+Y);let Ut=Me.getPrimaries(Me.workingColorSpace),yt=C.colorSpace===ds?null:Me.getPrimaries(C.colorSpace),Bt=C.colorSpace===ds||Ut===yt?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,C.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,C.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Bt);let Ot=C.isCompressedTexture||C.image[0].isCompressedTexture,dt=C.image[0]&&C.image[0].isDataTexture,Mt=[];for(let N=0;N<6;N++)!Ot&&!dt?Mt[N]=x(C.image[N],!0,n.maxCubemapSize):Mt[N]=dt?C.image[N].image:C.image[N],Mt[N]=Ge(C,Mt[N]);let jt=Mt[0],Vt=r.convert(C.format,C.colorSpace),wt=r.convert(C.type),re=A(C.internalFormat,Vt,wt,C.colorSpace),H=C.isVideoTexture!==!0,pt=st.__version===void 0||J===!0,vt=at.dataReady,Ft=M(C,jt);ot(s.TEXTURE_CUBE_MAP,C);let R;if(Ot){H&&pt&&e.texStorage2D(s.TEXTURE_CUBE_MAP,Ft,re,jt.width,jt.height);for(let N=0;N<6;N++){R=Mt[N].mipmaps;for(let j=0;j<R.length;j++){let K=R[j];C.format!==pi?Vt!==null?H?vt&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+N,j,0,0,K.width,K.height,Vt,K.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+N,j,re,K.width,K.height,0,K.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):H?vt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+N,j,0,0,K.width,K.height,Vt,wt,K.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+N,j,re,K.width,K.height,0,Vt,wt,K.data)}}}else{if(R=C.mipmaps,H&&pt){R.length>0&&Ft++;let N=xt(Mt[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,Ft,re,N.width,N.height)}for(let N=0;N<6;N++)if(dt){H?vt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+N,0,0,0,Mt[N].width,Mt[N].height,Vt,wt,Mt[N].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+N,0,re,Mt[N].width,Mt[N].height,0,Vt,wt,Mt[N].data);for(let j=0;j<R.length;j++){let lt=R[j].image[N].image;H?vt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+N,j+1,0,0,lt.width,lt.height,Vt,wt,lt.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+N,j+1,re,lt.width,lt.height,0,Vt,wt,lt.data)}}else{H?vt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+N,0,0,0,Vt,wt,Mt[N]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+N,0,re,Vt,wt,Mt[N]);for(let j=0;j<R.length;j++){let K=R[j];H?vt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+N,j+1,0,0,Vt,wt,K.image[N]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+N,j+1,re,Vt,wt,K.image[N])}}}m(C)&&g(s.TEXTURE_CUBE_MAP),st.__version=at.version,C.onUpdate&&C.onUpdate(C)}U.__version=C.version}function ft(U,C,Y,J,at,st){let Ut=r.convert(Y.format,Y.colorSpace),yt=r.convert(Y.type),Bt=A(Y.internalFormat,Ut,yt,Y.colorSpace),Ot=i.get(C),dt=i.get(Y);if(dt.__renderTarget=C,!Ot.__hasExternalTextures){let Mt=Math.max(1,C.width>>st),jt=Math.max(1,C.height>>st);at===s.TEXTURE_3D||at===s.TEXTURE_2D_ARRAY?e.texImage3D(at,st,Bt,Mt,jt,C.depth,0,Ut,yt,null):e.texImage2D(at,st,Bt,Mt,jt,0,Ut,yt,null)}e.bindFramebuffer(s.FRAMEBUFFER,U),It(C)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,J,at,dt.__webglTexture,0,Yt(C)):(at===s.TEXTURE_2D||at>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&at<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,J,at,dt.__webglTexture,st),e.bindFramebuffer(s.FRAMEBUFFER,null)}function Rt(U,C,Y){if(s.bindRenderbuffer(s.RENDERBUFFER,U),C.depthBuffer){let J=C.depthTexture,at=J&&J.isDepthTexture?J.type:null,st=_(C.stencilBuffer,at),Ut=C.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,yt=Yt(C);It(C)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,yt,st,C.width,C.height):Y?s.renderbufferStorageMultisample(s.RENDERBUFFER,yt,st,C.width,C.height):s.renderbufferStorage(s.RENDERBUFFER,st,C.width,C.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,Ut,s.RENDERBUFFER,U)}else{let J=C.textures;for(let at=0;at<J.length;at++){let st=J[at],Ut=r.convert(st.format,st.colorSpace),yt=r.convert(st.type),Bt=A(st.internalFormat,Ut,yt,st.colorSpace),Ot=Yt(C);Y&&It(C)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,Ot,Bt,C.width,C.height):It(C)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Ot,Bt,C.width,C.height):s.renderbufferStorage(s.RENDERBUFFER,Bt,C.width,C.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function At(U,C){if(C&&C.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(s.FRAMEBUFFER,U),!(C.depthTexture&&C.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let J=i.get(C.depthTexture);J.__renderTarget=C,(!J.__webglTexture||C.depthTexture.image.width!==C.width||C.depthTexture.image.height!==C.height)&&(C.depthTexture.image.width=C.width,C.depthTexture.image.height=C.height,C.depthTexture.needsUpdate=!0),k(C.depthTexture,0);let at=J.__webglTexture,st=Yt(C);if(C.depthTexture.format===eo)It(C)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,at,0,st):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,at,0);else if(C.depthTexture.format===mo)It(C)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,at,0,st):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,at,0);else throw new Error("Unknown depthTexture format")}function Tt(U){let C=i.get(U),Y=U.isWebGLCubeRenderTarget===!0;if(C.__boundDepthTexture!==U.depthTexture){let J=U.depthTexture;if(C.__depthDisposeCallback&&C.__depthDisposeCallback(),J){let at=()=>{delete C.__boundDepthTexture,delete C.__depthDisposeCallback,J.removeEventListener("dispose",at)};J.addEventListener("dispose",at),C.__depthDisposeCallback=at}C.__boundDepthTexture=J}if(U.depthTexture&&!C.__autoAllocateDepthBuffer){if(Y)throw new Error("target.depthTexture not supported in Cube render targets");let J=U.texture.mipmaps;J&&J.length>0?At(C.__webglFramebuffer[0],U):At(C.__webglFramebuffer,U)}else if(Y){C.__webglDepthbuffer=[];for(let J=0;J<6;J++)if(e.bindFramebuffer(s.FRAMEBUFFER,C.__webglFramebuffer[J]),C.__webglDepthbuffer[J]===void 0)C.__webglDepthbuffer[J]=s.createRenderbuffer(),Rt(C.__webglDepthbuffer[J],U,!1);else{let at=U.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,st=C.__webglDepthbuffer[J];s.bindRenderbuffer(s.RENDERBUFFER,st),s.framebufferRenderbuffer(s.FRAMEBUFFER,at,s.RENDERBUFFER,st)}}else{let J=U.texture.mipmaps;if(J&&J.length>0?e.bindFramebuffer(s.FRAMEBUFFER,C.__webglFramebuffer[0]):e.bindFramebuffer(s.FRAMEBUFFER,C.__webglFramebuffer),C.__webglDepthbuffer===void 0)C.__webglDepthbuffer=s.createRenderbuffer(),Rt(C.__webglDepthbuffer,U,!1);else{let at=U.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,st=C.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,st),s.framebufferRenderbuffer(s.FRAMEBUFFER,at,s.RENDERBUFFER,st)}}e.bindFramebuffer(s.FRAMEBUFFER,null)}function $t(U,C,Y){let J=i.get(U);C!==void 0&&ft(J.__webglFramebuffer,U,U.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),Y!==void 0&&Tt(U)}function F(U){let C=U.texture,Y=i.get(U),J=i.get(C);U.addEventListener("dispose",S);let at=U.textures,st=U.isWebGLCubeRenderTarget===!0,Ut=at.length>1;if(Ut||(J.__webglTexture===void 0&&(J.__webglTexture=s.createTexture()),J.__version=C.version,o.memory.textures++),st){Y.__webglFramebuffer=[];for(let yt=0;yt<6;yt++)if(C.mipmaps&&C.mipmaps.length>0){Y.__webglFramebuffer[yt]=[];for(let Bt=0;Bt<C.mipmaps.length;Bt++)Y.__webglFramebuffer[yt][Bt]=s.createFramebuffer()}else Y.__webglFramebuffer[yt]=s.createFramebuffer()}else{if(C.mipmaps&&C.mipmaps.length>0){Y.__webglFramebuffer=[];for(let yt=0;yt<C.mipmaps.length;yt++)Y.__webglFramebuffer[yt]=s.createFramebuffer()}else Y.__webglFramebuffer=s.createFramebuffer();if(Ut)for(let yt=0,Bt=at.length;yt<Bt;yt++){let Ot=i.get(at[yt]);Ot.__webglTexture===void 0&&(Ot.__webglTexture=s.createTexture(),o.memory.textures++)}if(U.samples>0&&It(U)===!1){Y.__webglMultisampledFramebuffer=s.createFramebuffer(),Y.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,Y.__webglMultisampledFramebuffer);for(let yt=0;yt<at.length;yt++){let Bt=at[yt];Y.__webglColorRenderbuffer[yt]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,Y.__webglColorRenderbuffer[yt]);let Ot=r.convert(Bt.format,Bt.colorSpace),dt=r.convert(Bt.type),Mt=A(Bt.internalFormat,Ot,dt,Bt.colorSpace,U.isXRRenderTarget===!0),jt=Yt(U);s.renderbufferStorageMultisample(s.RENDERBUFFER,jt,Mt,U.width,U.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+yt,s.RENDERBUFFER,Y.__webglColorRenderbuffer[yt])}s.bindRenderbuffer(s.RENDERBUFFER,null),U.depthBuffer&&(Y.__webglDepthRenderbuffer=s.createRenderbuffer(),Rt(Y.__webglDepthRenderbuffer,U,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(st){e.bindTexture(s.TEXTURE_CUBE_MAP,J.__webglTexture),ot(s.TEXTURE_CUBE_MAP,C);for(let yt=0;yt<6;yt++)if(C.mipmaps&&C.mipmaps.length>0)for(let Bt=0;Bt<C.mipmaps.length;Bt++)ft(Y.__webglFramebuffer[yt][Bt],U,C,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+yt,Bt);else ft(Y.__webglFramebuffer[yt],U,C,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0);m(C)&&g(s.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Ut){for(let yt=0,Bt=at.length;yt<Bt;yt++){let Ot=at[yt],dt=i.get(Ot),Mt=s.TEXTURE_2D;(U.isWebGL3DRenderTarget||U.isWebGLArrayRenderTarget)&&(Mt=U.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(Mt,dt.__webglTexture),ot(Mt,Ot),ft(Y.__webglFramebuffer,U,Ot,s.COLOR_ATTACHMENT0+yt,Mt,0),m(Ot)&&g(Mt)}e.unbindTexture()}else{let yt=s.TEXTURE_2D;if((U.isWebGL3DRenderTarget||U.isWebGLArrayRenderTarget)&&(yt=U.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(yt,J.__webglTexture),ot(yt,C),C.mipmaps&&C.mipmaps.length>0)for(let Bt=0;Bt<C.mipmaps.length;Bt++)ft(Y.__webglFramebuffer[Bt],U,C,s.COLOR_ATTACHMENT0,yt,Bt);else ft(Y.__webglFramebuffer,U,C,s.COLOR_ATTACHMENT0,yt,0);m(C)&&g(yt),e.unbindTexture()}U.depthBuffer&&Tt(U)}function te(U){let C=U.textures;for(let Y=0,J=C.length;Y<J;Y++){let at=C[Y];if(m(at)){let st=y(U),Ut=i.get(at).__webglTexture;e.bindTexture(st,Ut),g(st),e.unbindTexture()}}}let Nt=[],St=[];function Ct(U){if(U.samples>0){if(It(U)===!1){let C=U.textures,Y=U.width,J=U.height,at=s.COLOR_BUFFER_BIT,st=U.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Ut=i.get(U),yt=C.length>1;if(yt)for(let Ot=0;Ot<C.length;Ot++)e.bindFramebuffer(s.FRAMEBUFFER,Ut.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ot,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,Ut.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ot,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,Ut.__webglMultisampledFramebuffer);let Bt=U.texture.mipmaps;Bt&&Bt.length>0?e.bindFramebuffer(s.DRAW_FRAMEBUFFER,Ut.__webglFramebuffer[0]):e.bindFramebuffer(s.DRAW_FRAMEBUFFER,Ut.__webglFramebuffer);for(let Ot=0;Ot<C.length;Ot++){if(U.resolveDepthBuffer&&(U.depthBuffer&&(at|=s.DEPTH_BUFFER_BIT),U.stencilBuffer&&U.resolveStencilBuffer&&(at|=s.STENCIL_BUFFER_BIT)),yt){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,Ut.__webglColorRenderbuffer[Ot]);let dt=i.get(C[Ot]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,dt,0)}s.blitFramebuffer(0,0,Y,J,0,0,Y,J,at,s.NEAREST),c===!0&&(Nt.length=0,St.length=0,Nt.push(s.COLOR_ATTACHMENT0+Ot),U.depthBuffer&&U.resolveDepthBuffer===!1&&(Nt.push(st),St.push(st),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,St)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,Nt))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),yt)for(let Ot=0;Ot<C.length;Ot++){e.bindFramebuffer(s.FRAMEBUFFER,Ut.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ot,s.RENDERBUFFER,Ut.__webglColorRenderbuffer[Ot]);let dt=i.get(C[Ot]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,Ut.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ot,s.TEXTURE_2D,dt,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,Ut.__webglMultisampledFramebuffer)}else if(U.depthBuffer&&U.resolveDepthBuffer===!1&&c){let C=U.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[C])}}}function Yt(U){return Math.min(n.maxSamples,U.samples)}function It(U){let C=i.get(U);return U.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&C.__useRenderToTexture!==!1}function ne(U){let C=o.render.frame;h.get(U)!==C&&(h.set(U,C),U.update())}function Ge(U,C){let Y=U.colorSpace,J=U.format,at=U.type;return U.isCompressedTexture===!0||U.isVideoTexture===!0||Y!==os&&Y!==ds&&(Me.getTransfer(Y)===Le?(J!==pi||at!==mi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",Y)),C}function xt(U){return typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement?(l.width=U.naturalWidth||U.width,l.height=U.naturalHeight||U.height):typeof VideoFrame<"u"&&U instanceof VideoFrame?(l.width=U.displayWidth,l.height=U.displayHeight):(l.width=U.width,l.height=U.height),l}this.allocateTextureUnit=P,this.resetTextureUnits=D,this.setTexture2D=k,this.setTexture2DArray=z,this.setTexture3D=Z,this.setTextureCube=V,this.rebindTextures=$t,this.setupRenderTarget=F,this.updateRenderTargetMipmap=te,this.updateMultisampleRenderTarget=Ct,this.setupDepthRenderbuffer=Tt,this.setupFrameBufferTexture=ft,this.useMultisampledRTT=It}function e_(s,t){function e(i,n=ds){let r,o=Me.getTransfer(n);if(i===mi)return s.UNSIGNED_BYTE;if(i===Ac)return s.UNSIGNED_SHORT_4_4_4_4;if(i===Mc)return s.UNSIGNED_SHORT_5_5_5_1;if(i===ru)return s.UNSIGNED_INT_5_9_9_9_REV;if(i===ou)return s.UNSIGNED_INT_10F_11F_11F_REV;if(i===nu)return s.BYTE;if(i===su)return s.SHORT;if(i===uo)return s.UNSIGNED_SHORT;if(i===_c)return s.INT;if(i===fs)return s.UNSIGNED_INT;if(i===cn)return s.FLOAT;if(i===Ii)return s.HALF_FLOAT;if(i===au)return s.ALPHA;if(i===lu)return s.RGB;if(i===pi)return s.RGBA;if(i===eo)return s.DEPTH_COMPONENT;if(i===mo)return s.DEPTH_STENCIL;if(i===wc)return s.RED;if(i===va)return s.RED_INTEGER;if(i===us)return s.RG;if(i===bc)return s.RG_INTEGER;if(i===Sc)return s.RGBA_INTEGER;if(i===_a||i===Aa||i===Ma||i===wa)if(o===Le)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===_a)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Aa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Ma)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===wa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===_a)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Aa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Ma)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===wa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Tc||i===Ec||i===Cc||i===Dc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Tc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Ec)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Cc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Dc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Rc||i===Ic||i===Lc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Rc||i===Ic)return o===Le?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Lc)return o===Le?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Pc||i===Nc||i===Uc||i===kc||i===Oc||i===Fc||i===zc||i===Bc||i===Vc||i===Hc||i===Gc||i===Wc||i===qc||i===Xc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Pc)return o===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Nc)return o===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Uc)return o===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===kc)return o===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Oc)return o===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Fc)return o===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===zc)return o===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Bc)return o===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Vc)return o===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Hc)return o===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Gc)return o===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Wc)return o===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===qc)return o===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Xc)return o===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Yc||i===Qc||i===jc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===Yc)return o===Le?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Qc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===jc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Zc||i===Jc||i===Kc||i===$c)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===Zc)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Jc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Kc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===$c)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===po?s.UNSIGNED_INT_24_8:s[i]!==void 0?s[i]:null}return{convert:e}}var i_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,n_=`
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

}`,Ru=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new ua(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new ve({vertexShader:i_,fragmentShader:n_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new le(new ti(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Iu=class extends as{constructor(t,e){super();let i=this,n=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,f=null,u=null,d=null,p=null,x=typeof XRWebGLBinding<"u",m=new Ru,g={},y=e.getContextAttributes(),A=null,_=null,M=[],b=[],S=new ie,T=null,w=new Ye;w.viewport=new ue;let v=new Ye;v.viewport=new ue;let E=[w,v],D=new lc,P=null,I=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(et){let ht=M[et];return ht===void 0&&(ht=new ao,M[et]=ht),ht.getTargetRaySpace()},this.getControllerGrip=function(et){let ht=M[et];return ht===void 0&&(ht=new ao,M[et]=ht),ht.getGripSpace()},this.getHand=function(et){let ht=M[et];return ht===void 0&&(ht=new ao,M[et]=ht),ht.getHandSpace()};function k(et){let ht=b.indexOf(et.inputSource);if(ht===-1)return;let ft=M[ht];ft!==void 0&&(ft.update(et.inputSource,et.frame,l||o),ft.dispatchEvent({type:et.type,data:et.inputSource}))}function z(){n.removeEventListener("select",k),n.removeEventListener("selectstart",k),n.removeEventListener("selectend",k),n.removeEventListener("squeeze",k),n.removeEventListener("squeezestart",k),n.removeEventListener("squeezeend",k),n.removeEventListener("end",z),n.removeEventListener("inputsourceschange",Z);for(let et=0;et<M.length;et++){let ht=b[et];ht!==null&&(b[et]=null,M[et].disconnect(ht))}P=null,I=null,m.reset();for(let et in g)delete g[et];t.setRenderTarget(A),d=null,u=null,f=null,n=null,_=null,qt.stop(),i.isPresenting=!1,t.setPixelRatio(T),t.setSize(S.width,S.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(et){r=et,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(et){a=et,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(et){l=et},this.getBaseLayer=function(){return u!==null?u:d},this.getBinding=function(){return f===null&&x&&(f=new XRWebGLBinding(n,e)),f},this.getFrame=function(){return p},this.getSession=function(){return n},this.setSession=async function(et){if(n=et,n!==null){if(A=t.getRenderTarget(),n.addEventListener("select",k),n.addEventListener("selectstart",k),n.addEventListener("selectend",k),n.addEventListener("squeeze",k),n.addEventListener("squeezestart",k),n.addEventListener("squeezeend",k),n.addEventListener("end",z),n.addEventListener("inputsourceschange",Z),y.xrCompatible!==!0&&await e.makeXRCompatible(),T=t.getPixelRatio(),t.getSize(S),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let ft=null,Rt=null,At=null;y.depth&&(At=y.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,ft=y.stencil?mo:eo,Rt=y.stencil?po:fs);let Tt={colorFormat:e.RGBA8,depthFormat:At,scaleFactor:r};f=this.getBinding(),u=f.createProjectionLayer(Tt),n.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),_=new Ri(u.textureWidth,u.textureHeight,{format:pi,type:mi,depthTexture:new fa(u.textureWidth,u.textureHeight,Rt,void 0,void 0,void 0,void 0,void 0,void 0,ft),stencilBuffer:y.stencil,colorSpace:t.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1})}else{let ft={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(n,e,ft),n.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),_=new Ri(d.framebufferWidth,d.framebufferHeight,{format:pi,type:mi,colorSpace:t.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await n.requestReferenceSpace(a),qt.setContext(n),qt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(n!==null)return n.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function Z(et){for(let ht=0;ht<et.removed.length;ht++){let ft=et.removed[ht],Rt=b.indexOf(ft);Rt>=0&&(b[Rt]=null,M[Rt].disconnect(ft))}for(let ht=0;ht<et.added.length;ht++){let ft=et.added[ht],Rt=b.indexOf(ft);if(Rt===-1){for(let Tt=0;Tt<M.length;Tt++)if(Tt>=b.length){b.push(ft),Rt=Tt;break}else if(b[Tt]===null){b[Tt]=ft,Rt=Tt;break}if(Rt===-1)break}let At=M[Rt];At&&At.connect(ft)}}let V=new B,O=new B;function G(et,ht,ft){V.setFromMatrixPosition(ht.matrixWorld),O.setFromMatrixPosition(ft.matrixWorld);let Rt=V.distanceTo(O),At=ht.projectionMatrix.elements,Tt=ft.projectionMatrix.elements,$t=At[14]/(At[10]-1),F=At[14]/(At[10]+1),te=(At[9]+1)/At[5],Nt=(At[9]-1)/At[5],St=(At[8]-1)/At[0],Ct=(Tt[8]+1)/Tt[0],Yt=$t*St,It=$t*Ct,ne=Rt/(-St+Ct),Ge=ne*-St;if(ht.matrixWorld.decompose(et.position,et.quaternion,et.scale),et.translateX(Ge),et.translateZ(ne),et.matrixWorld.compose(et.position,et.quaternion,et.scale),et.matrixWorldInverse.copy(et.matrixWorld).invert(),At[10]===-1)et.projectionMatrix.copy(ht.projectionMatrix),et.projectionMatrixInverse.copy(ht.projectionMatrixInverse);else{let xt=$t+ne,U=F+ne,C=Yt-Ge,Y=It+(Rt-Ge),J=te*F/U*xt,at=Nt*F/U*xt;et.projectionMatrix.makePerspective(C,Y,J,at,xt,U),et.projectionMatrixInverse.copy(et.projectionMatrix).invert()}}function ct(et,ht){ht===null?et.matrixWorld.copy(et.matrix):et.matrixWorld.multiplyMatrices(ht.matrixWorld,et.matrix),et.matrixWorldInverse.copy(et.matrixWorld).invert()}this.updateCamera=function(et){if(n===null)return;let ht=et.near,ft=et.far;m.texture!==null&&(m.depthNear>0&&(ht=m.depthNear),m.depthFar>0&&(ft=m.depthFar)),D.near=v.near=w.near=ht,D.far=v.far=w.far=ft,(P!==D.near||I!==D.far)&&(n.updateRenderState({depthNear:D.near,depthFar:D.far}),P=D.near,I=D.far),D.layers.mask=et.layers.mask|6,w.layers.mask=D.layers.mask&3,v.layers.mask=D.layers.mask&5;let Rt=et.parent,At=D.cameras;ct(D,Rt);for(let Tt=0;Tt<At.length;Tt++)ct(At[Tt],Rt);At.length===2?G(D,w,v):D.projectionMatrix.copy(w.projectionMatrix),ot(et,D,Rt)};function ot(et,ht,ft){ft===null?et.matrix.copy(ht.matrixWorld):(et.matrix.copy(ft.matrixWorld),et.matrix.invert(),et.matrix.multiply(ht.matrixWorld)),et.matrix.decompose(et.position,et.quaternion,et.scale),et.updateMatrixWorld(!0),et.projectionMatrix.copy(ht.projectionMatrix),et.projectionMatrixInverse.copy(ht.projectionMatrixInverse),et.isPerspectiveCamera&&(et.fov=zl*2*Math.atan(1/et.projectionMatrix.elements[5]),et.zoom=1)}this.getCamera=function(){return D},this.getFoveation=function(){if(!(u===null&&d===null))return c},this.setFoveation=function(et){c=et,u!==null&&(u.fixedFoveation=et),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=et)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(D)},this.getCameraTexture=function(et){return g[et]};let gt=null;function Wt(et,ht){if(h=ht.getViewerPose(l||o),p=ht,h!==null){let ft=h.views;d!==null&&(t.setRenderTargetFramebuffer(_,d.framebuffer),t.setRenderTarget(_));let Rt=!1;ft.length!==D.cameras.length&&(D.cameras.length=0,Rt=!0);for(let F=0;F<ft.length;F++){let te=ft[F],Nt=null;if(d!==null)Nt=d.getViewport(te);else{let Ct=f.getViewSubImage(u,te);Nt=Ct.viewport,F===0&&(t.setRenderTargetTextures(_,Ct.colorTexture,Ct.depthStencilTexture),t.setRenderTarget(_))}let St=E[F];St===void 0&&(St=new Ye,St.layers.enable(F),St.viewport=new ue,E[F]=St),St.matrix.fromArray(te.transform.matrix),St.matrix.decompose(St.position,St.quaternion,St.scale),St.projectionMatrix.fromArray(te.projectionMatrix),St.projectionMatrixInverse.copy(St.projectionMatrix).invert(),St.viewport.set(Nt.x,Nt.y,Nt.width,Nt.height),F===0&&(D.matrix.copy(St.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),Rt===!0&&D.cameras.push(St)}let At=n.enabledFeatures;if(At&&At.includes("depth-sensing")&&n.depthUsage=="gpu-optimized"&&x){f=i.getBinding();let F=f.getDepthInformation(ft[0]);F&&F.isValid&&F.texture&&m.init(F,n.renderState)}if(At&&At.includes("camera-access")&&x){t.state.unbindTexture(),f=i.getBinding();for(let F=0;F<ft.length;F++){let te=ft[F].camera;if(te){let Nt=g[te];Nt||(Nt=new ua,g[te]=Nt);let St=f.getCameraImage(te);Nt.sourceTexture=St}}}}for(let ft=0;ft<M.length;ft++){let Rt=b[ft],At=M[ft];Rt!==null&&At!==void 0&&At.update(Rt,ht,l||o)}gt&&gt(et,ht),ht.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ht}),p=null}let qt=new Lm;qt.setAnimationLoop(Wt),this.setAnimationLoop=function(et){gt=et},this.dispose=function(){}}},mr=new hn,s_=new me;function r_(s,t){function e(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function i(m,g){g.color.getRGB(m.fogColor.value,du(s)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function n(m,g,y,A,_){g.isMeshBasicMaterial||g.isMeshLambertMaterial?r(m,g):g.isMeshToonMaterial?(r(m,g),f(m,g)):g.isMeshPhongMaterial?(r(m,g),h(m,g)):g.isMeshStandardMaterial?(r(m,g),u(m,g),g.isMeshPhysicalMaterial&&d(m,g,_)):g.isMeshMatcapMaterial?(r(m,g),p(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),x(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(o(m,g),g.isLineDashedMaterial&&a(m,g)):g.isPointsMaterial?c(m,g,y,A):g.isSpriteMaterial?l(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,e(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===Ai&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,e(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===Ai&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,e(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,e(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let y=t.get(g),A=y.envMap,_=y.envMapRotation;A&&(m.envMap.value=A,mr.copy(_),mr.x*=-1,mr.y*=-1,mr.z*=-1,A.isCubeTexture&&A.isRenderTargetTexture===!1&&(mr.y*=-1,mr.z*=-1),m.envMapRotation.value.setFromMatrix4(s_.makeRotationFromEuler(mr)),m.flipEnvMap.value=A.isCubeTexture&&A.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,m.aoMapTransform))}function o(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform))}function a(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function c(m,g,y,A){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*y,m.scale.value=A*.5,g.map&&(m.map.value=g.map,e(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function l(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function h(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function f(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function u(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function d(m,g,y){m.ior.value=g.ior,g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Ai&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=g.iridescenceThicknessRange[1],g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function x(m,g){let y=t.get(g).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:n}}function o_(s,t,e,i){let n={},r={},o=[],a=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function c(y,A){let _=A.program;i.uniformBlockBinding(y,_)}function l(y,A){let _=n[y.id];_===void 0&&(p(y),_=h(y),n[y.id]=_,y.addEventListener("dispose",m));let M=A.program;i.updateUBOMapping(y,M);let b=t.render.frame;r[y.id]!==b&&(u(y),r[y.id]=b)}function h(y){let A=f();y.__bindingPointIndex=A;let _=s.createBuffer(),M=y.__size,b=y.usage;return s.bindBuffer(s.UNIFORM_BUFFER,_),s.bufferData(s.UNIFORM_BUFFER,M,b),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,A,_),_}function f(){for(let y=0;y<a;y++)if(o.indexOf(y)===-1)return o.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(y){let A=n[y.id],_=y.uniforms,M=y.__cache;s.bindBuffer(s.UNIFORM_BUFFER,A);for(let b=0,S=_.length;b<S;b++){let T=Array.isArray(_[b])?_[b]:[_[b]];for(let w=0,v=T.length;w<v;w++){let E=T[w];if(d(E,b,w,M)===!0){let D=E.__offset,P=Array.isArray(E.value)?E.value:[E.value],I=0;for(let k=0;k<P.length;k++){let z=P[k],Z=x(z);typeof z=="number"||typeof z=="boolean"?(E.__data[0]=z,s.bufferSubData(s.UNIFORM_BUFFER,D+I,E.__data)):z.isMatrix3?(E.__data[0]=z.elements[0],E.__data[1]=z.elements[1],E.__data[2]=z.elements[2],E.__data[3]=0,E.__data[4]=z.elements[3],E.__data[5]=z.elements[4],E.__data[6]=z.elements[5],E.__data[7]=0,E.__data[8]=z.elements[6],E.__data[9]=z.elements[7],E.__data[10]=z.elements[8],E.__data[11]=0):(z.toArray(E.__data,I),I+=Z.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,D,E.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function d(y,A,_,M){let b=y.value,S=A+"_"+_;if(M[S]===void 0)return typeof b=="number"||typeof b=="boolean"?M[S]=b:M[S]=b.clone(),!0;{let T=M[S];if(typeof b=="number"||typeof b=="boolean"){if(T!==b)return M[S]=b,!0}else if(T.equals(b)===!1)return T.copy(b),!0}return!1}function p(y){let A=y.uniforms,_=0,M=16;for(let S=0,T=A.length;S<T;S++){let w=Array.isArray(A[S])?A[S]:[A[S]];for(let v=0,E=w.length;v<E;v++){let D=w[v],P=Array.isArray(D.value)?D.value:[D.value];for(let I=0,k=P.length;I<k;I++){let z=P[I],Z=x(z),V=_%M,O=V%Z.boundary,G=V+O;_+=O,G!==0&&M-G<Z.storage&&(_+=M-G),D.__data=new Float32Array(Z.storage/Float32Array.BYTES_PER_ELEMENT),D.__offset=_,_+=Z.storage}}}let b=_%M;return b>0&&(_+=M-b),y.__size=_,y.__cache={},this}function x(y){let A={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(A.boundary=4,A.storage=4):y.isVector2?(A.boundary=8,A.storage=8):y.isVector3||y.isColor?(A.boundary=16,A.storage=12):y.isVector4?(A.boundary=16,A.storage=16):y.isMatrix3?(A.boundary=48,A.storage=48):y.isMatrix4?(A.boundary=64,A.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),A}function m(y){let A=y.target;A.removeEventListener("dispose",m);let _=o.indexOf(A.__bindingPointIndex);o.splice(_,1),s.deleteBuffer(n[A.id]),delete n[A.id],delete r[A.id]}function g(){for(let y in n)s.deleteBuffer(n[y]);o=[],n={},r={}}return{bind:c,update:l,dispose:g}}var rh=class{constructor(t={}){let{canvas:e=sm(),context:i=null,depth:n=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:u=!1}=t;this.isWebGLRenderer=!0;let d;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=i.getContextAttributes().alpha}else d=o;let p=new Uint32Array(4),x=new Int32Array(4),m=null,g=null,y=[],A=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=hs,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let _=this,M=!1;this._outputColorSpace=oi;let b=0,S=0,T=null,w=-1,v=null,E=new ue,D=new ue,P=null,I=new Zt(0),k=0,z=e.width,Z=e.height,V=1,O=null,G=null,ct=new ue(0,0,z,Z),ot=new ue(0,0,z,Z),gt=!1,Wt=new Ns,qt=!1,et=!1,ht=new me,ft=new B,Rt=new ue,At={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Tt=!1;function $t(){return T===null?V:1}let F=i;function te(L,q){return e.getContext(L,q)}try{let L={alpha:!0,depth:n,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"180"}`),e.addEventListener("webglcontextlost",vt,!1),e.addEventListener("webglcontextrestored",Ft,!1),e.addEventListener("webglcontextcreationerror",R,!1),F===null){let q="webgl2";if(F=te(q,L),F===null)throw te(q)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(L){throw console.error("THREE.WebGLRenderer: "+L.message),L}let Nt,St,Ct,Yt,It,ne,Ge,xt,U,C,Y,J,at,st,Ut,yt,Bt,Ot,dt,Mt,jt,Vt,wt,re;function H(){Nt=new bv(F),Nt.init(),Vt=new e_(F,Nt),St=new xv(F,Nt,t,Vt),Ct=new $2(F,Nt),St.reversedDepthBuffer&&u&&Ct.buffers.depth.setReversed(!0),Yt=new Ev(F),It=new B2,ne=new t_(F,Nt,Ct,It,St,Vt,Yt),Ge=new vv(_),xt=new wv(_),U=new P1(F),wt=new mv(F,U),C=new Sv(F,U,Yt,wt),Y=new Dv(F,C,U,Yt),dt=new Cv(F,St,ne),yt=new yv(It),J=new z2(_,Ge,xt,Nt,St,wt,yt),at=new r_(_,It),st=new H2,Ut=new Q2(Nt),Ot=new pv(_,Ge,xt,Ct,Y,d,c),Bt=new J2(_,Y,St),re=new o_(F,Yt,St,Ct),Mt=new gv(F,Nt,Yt),jt=new Tv(F,Nt,Yt),Yt.programs=J.programs,_.capabilities=St,_.extensions=Nt,_.properties=It,_.renderLists=st,_.shadowMap=Bt,_.state=Ct,_.info=Yt}H();let pt=new Iu(_,F);this.xr=pt,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){let L=Nt.get("WEBGL_lose_context");L&&L.loseContext()},this.forceContextRestore=function(){let L=Nt.get("WEBGL_lose_context");L&&L.restoreContext()},this.getPixelRatio=function(){return V},this.setPixelRatio=function(L){L!==void 0&&(V=L,this.setSize(z,Z,!1))},this.getSize=function(L){return L.set(z,Z)},this.setSize=function(L,q,it=!0){if(pt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}z=L,Z=q,e.width=Math.floor(L*V),e.height=Math.floor(q*V),it===!0&&(e.style.width=L+"px",e.style.height=q+"px"),this.setViewport(0,0,L,q)},this.getDrawingBufferSize=function(L){return L.set(z*V,Z*V).floor()},this.setDrawingBufferSize=function(L,q,it){z=L,Z=q,V=it,e.width=Math.floor(L*it),e.height=Math.floor(q*it),this.setViewport(0,0,L,q)},this.getCurrentViewport=function(L){return L.copy(E)},this.getViewport=function(L){return L.copy(ct)},this.setViewport=function(L,q,it,nt){L.isVector4?ct.set(L.x,L.y,L.z,L.w):ct.set(L,q,it,nt),Ct.viewport(E.copy(ct).multiplyScalar(V).round())},this.getScissor=function(L){return L.copy(ot)},this.setScissor=function(L,q,it,nt){L.isVector4?ot.set(L.x,L.y,L.z,L.w):ot.set(L,q,it,nt),Ct.scissor(D.copy(ot).multiplyScalar(V).round())},this.getScissorTest=function(){return gt},this.setScissorTest=function(L){Ct.setScissorTest(gt=L)},this.setOpaqueSort=function(L){O=L},this.setTransparentSort=function(L){G=L},this.getClearColor=function(L){return L.copy(Ot.getClearColor())},this.setClearColor=function(){Ot.setClearColor(...arguments)},this.getClearAlpha=function(){return Ot.getClearAlpha()},this.setClearAlpha=function(){Ot.setClearAlpha(...arguments)},this.clear=function(L=!0,q=!0,it=!0){let nt=0;if(L){let X=!1;if(T!==null){let mt=T.texture.format;X=mt===Sc||mt===bc||mt===va}if(X){let mt=T.texture.type,Dt=mt===mi||mt===fs||mt===uo||mt===po||mt===Ac||mt===Mc,Ht=Ot.getClearColor(),zt=Ot.getClearAlpha(),se=Ht.r,oe=Ht.g,Jt=Ht.b;Dt?(p[0]=se,p[1]=oe,p[2]=Jt,p[3]=zt,F.clearBufferuiv(F.COLOR,0,p)):(x[0]=se,x[1]=oe,x[2]=Jt,x[3]=zt,F.clearBufferiv(F.COLOR,0,x))}else nt|=F.COLOR_BUFFER_BIT}q&&(nt|=F.DEPTH_BUFFER_BIT),it&&(nt|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),F.clear(nt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",vt,!1),e.removeEventListener("webglcontextrestored",Ft,!1),e.removeEventListener("webglcontextcreationerror",R,!1),Ot.dispose(),st.dispose(),Ut.dispose(),It.dispose(),Ge.dispose(),xt.dispose(),Y.dispose(),wt.dispose(),re.dispose(),J.dispose(),pt.dispose(),pt.removeEventListener("sessionstart",Lt),pt.removeEventListener("sessionend",fe),Et.stop()};function vt(L){L.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),M=!0}function Ft(){console.log("THREE.WebGLRenderer: Context Restored."),M=!1;let L=Yt.autoReset,q=Bt.enabled,it=Bt.autoUpdate,nt=Bt.needsUpdate,X=Bt.type;H(),Yt.autoReset=L,Bt.enabled=q,Bt.autoUpdate=it,Bt.needsUpdate=nt,Bt.type=X}function R(L){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",L.statusMessage)}function N(L){let q=L.target;q.removeEventListener("dispose",N),j(q)}function j(L){K(L),It.remove(L)}function K(L){let q=It.get(L).programs;q!==void 0&&(q.forEach(function(it){J.releaseProgram(it)}),L.isShaderMaterial&&J.releaseShaderCache(L))}this.renderBufferDirect=function(L,q,it,nt,X,mt){q===null&&(q=At);let Dt=X.isMesh&&X.matrixWorld.determinant()<0,Ht=sn(L,q,it,nt,X);Ct.setMaterial(nt,Dt);let zt=it.index,se=1;if(nt.wireframe===!0){if(zt=C.getWireframeAttribute(it),zt===void 0)return;se=2}let oe=it.drawRange,Jt=it.attributes.position,ye=oe.start*se,Pe=(oe.start+oe.count)*se;mt!==null&&(ye=Math.max(ye,mt.start*se),Pe=Math.min(Pe,(mt.start+mt.count)*se)),zt!==null?(ye=Math.max(ye,0),Pe=Math.min(Pe,zt.count)):Jt!=null&&(ye=Math.max(ye,0),Pe=Math.min(Pe,Jt.count));let Je=Pe-ye;if(Je<0||Je===1/0)return;wt.setup(X,nt,Ht,it,zt);let ze,ke=Mt;if(zt!==null&&(ze=U.get(zt),ke=jt,ke.setIndex(ze)),X.isMesh)nt.wireframe===!0?(Ct.setLineWidth(nt.wireframeLinewidth*$t()),ke.setMode(F.LINES)):ke.setMode(F.TRIANGLES);else if(X.isLine){let ee=nt.linewidth;ee===void 0&&(ee=1),Ct.setLineWidth(ee*$t()),X.isLineSegments?ke.setMode(F.LINES):X.isLineLoop?ke.setMode(F.LINE_LOOP):ke.setMode(F.LINE_STRIP)}else X.isPoints?ke.setMode(F.POINTS):X.isSprite&&ke.setMode(F.TRIANGLES);if(X.isBatchedMesh)if(X._multiDrawInstances!==null)io("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),ke.renderMultiDrawInstances(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount,X._multiDrawInstances);else if(Nt.get("WEBGL_multi_draw"))ke.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else{let ee=X._multiDrawStarts,qe=X._multiDrawCounts,Te=X._multiDrawCount,rn=zt?U.get(zt).bytesPerElement:1,kr=It.get(nt).currentProgram.getUniforms();for(let on=0;on<Te;on++)kr.setValue(F,"_gl_DrawID",on),ke.render(ee[on]/rn,qe[on])}else if(X.isInstancedMesh)ke.renderInstances(ye,Je,X.count);else if(it.isInstancedBufferGeometry){let ee=it._maxInstanceCount!==void 0?it._maxInstanceCount:1/0,qe=Math.min(it.instanceCount,ee);ke.renderInstances(ye,Je,qe)}else ke.render(ye,Je)};function lt(L,q,it){L.transparent===!0&&L.side===De&&L.forceSinglePass===!1?(L.side=Ai,L.needsUpdate=!0,jn(L,q,it),L.side=ss,L.needsUpdate=!0,jn(L,q,it),L.side=De):jn(L,q,it)}this.compile=function(L,q,it=null){it===null&&(it=L),g=Ut.get(it),g.init(q),A.push(g),it.traverseVisible(function(X){X.isLight&&X.layers.test(q.layers)&&(g.pushLight(X),X.castShadow&&g.pushShadow(X))}),L!==it&&L.traverseVisible(function(X){X.isLight&&X.layers.test(q.layers)&&(g.pushLight(X),X.castShadow&&g.pushShadow(X))}),g.setupLights();let nt=new Set;return L.traverse(function(X){if(!(X.isMesh||X.isPoints||X.isLine||X.isSprite))return;let mt=X.material;if(mt)if(Array.isArray(mt))for(let Dt=0;Dt<mt.length;Dt++){let Ht=mt[Dt];lt(Ht,it,X),nt.add(Ht)}else lt(mt,it,X),nt.add(mt)}),g=A.pop(),nt},this.compileAsync=function(L,q,it=null){let nt=this.compile(L,q,it);return new Promise(X=>{function mt(){if(nt.forEach(function(Dt){It.get(Dt).currentProgram.isReady()&&nt.delete(Dt)}),nt.size===0){X(L);return}setTimeout(mt,10)}Nt.get("KHR_parallel_shader_compile")!==null?mt():setTimeout(mt,10)})};let tt=null;function $(L){tt&&tt(L)}function Lt(){Et.stop()}function fe(){Et.start()}let Et=new Lm;Et.setAnimationLoop($),typeof self<"u"&&Et.setContext(self),this.setAnimationLoop=function(L){tt=L,pt.setAnimationLoop(L),L===null?Et.stop():Et.start()},pt.addEventListener("sessionstart",Lt),pt.addEventListener("sessionend",fe),this.render=function(L,q){if(q!==void 0&&q.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(M===!0)return;if(L.matrixWorldAutoUpdate===!0&&L.updateMatrixWorld(),q.parent===null&&q.matrixWorldAutoUpdate===!0&&q.updateMatrixWorld(),pt.enabled===!0&&pt.isPresenting===!0&&(pt.cameraAutoUpdate===!0&&pt.updateCamera(q),q=pt.getCamera()),L.isScene===!0&&L.onBeforeRender(_,L,q,T),g=Ut.get(L,A.length),g.init(q),A.push(g),ht.multiplyMatrices(q.projectionMatrix,q.matrixWorldInverse),Wt.setFromProjectionMatrix(ht,Qi,q.reversedDepth),et=this.localClippingEnabled,qt=yt.init(this.clippingPlanes,et),m=st.get(L,y.length),m.init(),y.push(m),pt.enabled===!0&&pt.isPresenting===!0){let mt=_.xr.getDepthSensingMesh();mt!==null&&Ce(mt,q,-1/0,_.sortObjects)}Ce(L,q,0,_.sortObjects),m.finish(),_.sortObjects===!0&&m.sort(O,G),Tt=pt.enabled===!1||pt.isPresenting===!1||pt.hasDepthSensing()===!1,Tt&&Ot.addToRenderList(m,L),this.info.render.frame++,qt===!0&&yt.beginShadows();let it=g.state.shadowsArray;Bt.render(it,L,q),qt===!0&&yt.endShadows(),this.info.autoReset===!0&&this.info.reset();let nt=m.opaque,X=m.transmissive;if(g.setupLights(),q.isArrayCamera){let mt=q.cameras;if(X.length>0)for(let Dt=0,Ht=mt.length;Dt<Ht;Dt++){let zt=mt[Dt];ui(nt,X,L,zt)}Tt&&Ot.render(L);for(let Dt=0,Ht=mt.length;Dt<Ht;Dt++){let zt=mt[Dt];Ie(m,L,zt,zt.viewport)}}else X.length>0&&ui(nt,X,L,q),Tt&&Ot.render(L),Ie(m,L,q);T!==null&&S===0&&(ne.updateMultisampleRenderTarget(T),ne.updateRenderTargetMipmap(T)),L.isScene===!0&&L.onAfterRender(_,L,q),wt.resetDefaultState(),w=-1,v=null,A.pop(),A.length>0?(g=A[A.length-1],qt===!0&&yt.setGlobalState(_.clippingPlanes,g.state.camera)):g=null,y.pop(),y.length>0?m=y[y.length-1]:m=null};function Ce(L,q,it,nt){if(L.visible===!1)return;if(L.layers.test(q.layers)){if(L.isGroup)it=L.renderOrder;else if(L.isLOD)L.autoUpdate===!0&&L.update(q);else if(L.isLight)g.pushLight(L),L.castShadow&&g.pushShadow(L);else if(L.isSprite){if(!L.frustumCulled||Wt.intersectsSprite(L)){nt&&Rt.setFromMatrixPosition(L.matrixWorld).applyMatrix4(ht);let Dt=Y.update(L),Ht=L.material;Ht.visible&&m.push(L,Dt,Ht,it,Rt.z,null)}}else if((L.isMesh||L.isLine||L.isPoints)&&(!L.frustumCulled||Wt.intersectsObject(L))){let Dt=Y.update(L),Ht=L.material;if(nt&&(L.boundingSphere!==void 0?(L.boundingSphere===null&&L.computeBoundingSphere(),Rt.copy(L.boundingSphere.center)):(Dt.boundingSphere===null&&Dt.computeBoundingSphere(),Rt.copy(Dt.boundingSphere.center)),Rt.applyMatrix4(L.matrixWorld).applyMatrix4(ht)),Array.isArray(Ht)){let zt=Dt.groups;for(let se=0,oe=zt.length;se<oe;se++){let Jt=zt[se],ye=Ht[Jt.materialIndex];ye&&ye.visible&&m.push(L,Dt,ye,it,Rt.z,Jt)}}else Ht.visible&&m.push(L,Dt,Ht,it,Rt.z,null)}}let mt=L.children;for(let Dt=0,Ht=mt.length;Dt<Ht;Dt++)Ce(mt[Dt],q,it,nt)}function Ie(L,q,it,nt){let X=L.opaque,mt=L.transmissive,Dt=L.transparent;g.setupLightsView(it),qt===!0&&yt.setGlobalState(_.clippingPlanes,it),nt&&Ct.viewport(E.copy(nt)),X.length>0&&Wi(X,q,it),mt.length>0&&Wi(mt,q,it),Dt.length>0&&Wi(Dt,q,it),Ct.buffers.depth.setTest(!0),Ct.buffers.depth.setMask(!0),Ct.buffers.color.setMask(!0),Ct.setPolygonOffset(!1)}function ui(L,q,it,nt){if((it.isScene===!0?it.overrideMaterial:null)!==null)return;g.state.transmissionRenderTarget[nt.id]===void 0&&(g.state.transmissionRenderTarget[nt.id]=new Ri(1,1,{generateMipmaps:!0,type:Nt.has("EXT_color_buffer_half_float")||Nt.has("EXT_color_buffer_float")?Ii:mi,minFilter:Zi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Me.workingColorSpace}));let mt=g.state.transmissionRenderTarget[nt.id],Dt=nt.viewport||E;mt.setSize(Dt.z*_.transmissionResolutionScale,Dt.w*_.transmissionResolutionScale);let Ht=_.getRenderTarget(),zt=_.getActiveCubeFace(),se=_.getActiveMipmapLevel();_.setRenderTarget(mt),_.getClearColor(I),k=_.getClearAlpha(),k<1&&_.setClearColor(16777215,.5),_.clear(),Tt&&Ot.render(it);let oe=_.toneMapping;_.toneMapping=hs;let Jt=nt.viewport;if(nt.viewport!==void 0&&(nt.viewport=void 0),g.setupLightsView(nt),qt===!0&&yt.setGlobalState(_.clippingPlanes,nt),Wi(L,it,nt),ne.updateMultisampleRenderTarget(mt),ne.updateRenderTargetMipmap(mt),Nt.has("WEBGL_multisampled_render_to_texture")===!1){let ye=!1;for(let Pe=0,Je=q.length;Pe<Je;Pe++){let ze=q[Pe],ke=ze.object,ee=ze.geometry,qe=ze.material,Te=ze.group;if(qe.side===De&&ke.layers.test(nt.layers)){let rn=qe.side;qe.side=Ai,qe.needsUpdate=!0,Si(ke,it,nt,ee,qe,Te),qe.side=rn,qe.needsUpdate=!0,ye=!0}}ye===!0&&(ne.updateMultisampleRenderTarget(mt),ne.updateRenderTargetMipmap(mt))}_.setRenderTarget(Ht,zt,se),_.setClearColor(I,k),Jt!==void 0&&(nt.viewport=Jt),_.toneMapping=oe}function Wi(L,q,it){let nt=q.isScene===!0?q.overrideMaterial:null;for(let X=0,mt=L.length;X<mt;X++){let Dt=L[X],Ht=Dt.object,zt=Dt.geometry,se=Dt.group,oe=Dt.material;oe.allowOverride===!0&&nt!==null&&(oe=nt),Ht.layers.test(it.layers)&&Si(Ht,q,it,zt,oe,se)}}function Si(L,q,it,nt,X,mt){L.onBeforeRender(_,q,it,nt,X,mt),L.modelViewMatrix.multiplyMatrices(it.matrixWorldInverse,L.matrixWorld),L.normalMatrix.getNormalMatrix(L.modelViewMatrix),X.onBeforeRender(_,q,it,nt,L,mt),X.transparent===!0&&X.side===De&&X.forceSinglePass===!1?(X.side=Ai,X.needsUpdate=!0,_.renderBufferDirect(it,q,nt,X,L,mt),X.side=ss,X.needsUpdate=!0,_.renderBufferDirect(it,q,nt,X,L,mt),X.side=De):_.renderBufferDirect(it,q,nt,X,L,mt),L.onAfterRender(_,q,it,nt,X,mt)}function jn(L,q,it){q.isScene!==!0&&(q=At);let nt=It.get(L),X=g.state.lights,mt=g.state.shadowsArray,Dt=X.state.version,Ht=J.getParameters(L,X.state,mt,q,it),zt=J.getProgramCacheKey(Ht),se=nt.programs;nt.environment=L.isMeshStandardMaterial?q.environment:null,nt.fog=q.fog,nt.envMap=(L.isMeshStandardMaterial?xt:Ge).get(L.envMap||nt.environment),nt.envMapRotation=nt.environment!==null&&L.envMap===null?q.environmentRotation:L.envMapRotation,se===void 0&&(L.addEventListener("dispose",N),se=new Map,nt.programs=se);let oe=se.get(zt);if(oe!==void 0){if(nt.currentProgram===oe&&nt.lightsStateVersion===Dt)return we(L,Ht),oe}else Ht.uniforms=J.getUniforms(L),L.onBeforeCompile(Ht,_),oe=J.acquireProgram(Ht,zt),se.set(zt,oe),nt.uniforms=Ht.uniforms;let Jt=nt.uniforms;return(!L.isShaderMaterial&&!L.isRawShaderMaterial||L.clipping===!0)&&(Jt.clippingPlanes=yt.uniform),we(L,Ht),nt.needsLights=vi(L),nt.lightsStateVersion=Dt,nt.needsLights&&(Jt.ambientLightColor.value=X.state.ambient,Jt.lightProbe.value=X.state.probe,Jt.directionalLights.value=X.state.directional,Jt.directionalLightShadows.value=X.state.directionalShadow,Jt.spotLights.value=X.state.spot,Jt.spotLightShadows.value=X.state.spotShadow,Jt.rectAreaLights.value=X.state.rectArea,Jt.ltc_1.value=X.state.rectAreaLTC1,Jt.ltc_2.value=X.state.rectAreaLTC2,Jt.pointLights.value=X.state.point,Jt.pointLightShadows.value=X.state.pointShadow,Jt.hemisphereLights.value=X.state.hemi,Jt.directionalShadowMap.value=X.state.directionalShadowMap,Jt.directionalShadowMatrix.value=X.state.directionalShadowMatrix,Jt.spotShadowMap.value=X.state.spotShadowMap,Jt.spotLightMatrix.value=X.state.spotLightMatrix,Jt.spotLightMap.value=X.state.spotLightMap,Jt.pointShadowMap.value=X.state.pointShadowMap,Jt.pointShadowMatrix.value=X.state.pointShadowMatrix),nt.currentProgram=oe,nt.uniformsList=null,oe}function Pt(L){if(L.uniformsList===null){let q=L.currentProgram.getUniforms();L.uniformsList=yo.seqWithValue(q.seq,L.uniforms)}return L.uniformsList}function we(L,q){let it=It.get(L);it.outputColorSpace=q.outputColorSpace,it.batching=q.batching,it.batchingColor=q.batchingColor,it.instancing=q.instancing,it.instancingColor=q.instancingColor,it.instancingMorph=q.instancingMorph,it.skinning=q.skinning,it.morphTargets=q.morphTargets,it.morphNormals=q.morphNormals,it.morphColors=q.morphColors,it.morphTargetsCount=q.morphTargetsCount,it.numClippingPlanes=q.numClippingPlanes,it.numIntersection=q.numClipIntersection,it.vertexAlphas=q.vertexAlphas,it.vertexTangents=q.vertexTangents,it.toneMapping=q.toneMapping}function sn(L,q,it,nt,X){q.isScene!==!0&&(q=At),ne.resetTextureUnits();let mt=q.fog,Dt=nt.isMeshStandardMaterial?q.environment:null,Ht=T===null?_.outputColorSpace:T.isXRRenderTarget===!0?T.texture.colorSpace:os,zt=(nt.isMeshStandardMaterial?xt:Ge).get(nt.envMap||Dt),se=nt.vertexColors===!0&&!!it.attributes.color&&it.attributes.color.itemSize===4,oe=!!it.attributes.tangent&&(!!nt.normalMap||nt.anisotropy>0),Jt=!!it.morphAttributes.position,ye=!!it.morphAttributes.normal,Pe=!!it.morphAttributes.color,Je=hs;nt.toneMapped&&(T===null||T.isXRRenderTarget===!0)&&(Je=_.toneMapping);let ze=it.morphAttributes.position||it.morphAttributes.normal||it.morphAttributes.color,ke=ze!==void 0?ze.length:0,ee=It.get(nt),qe=g.state.lights;if(qt===!0&&(et===!0||L!==v)){let Fi=L===v&&nt.id===w;yt.setState(nt,L,Fi)}let Te=!1;nt.version===ee.__version?(ee.needsLights&&ee.lightsStateVersion!==qe.state.version||ee.outputColorSpace!==Ht||X.isBatchedMesh&&ee.batching===!1||!X.isBatchedMesh&&ee.batching===!0||X.isBatchedMesh&&ee.batchingColor===!0&&X.colorTexture===null||X.isBatchedMesh&&ee.batchingColor===!1&&X.colorTexture!==null||X.isInstancedMesh&&ee.instancing===!1||!X.isInstancedMesh&&ee.instancing===!0||X.isSkinnedMesh&&ee.skinning===!1||!X.isSkinnedMesh&&ee.skinning===!0||X.isInstancedMesh&&ee.instancingColor===!0&&X.instanceColor===null||X.isInstancedMesh&&ee.instancingColor===!1&&X.instanceColor!==null||X.isInstancedMesh&&ee.instancingMorph===!0&&X.morphTexture===null||X.isInstancedMesh&&ee.instancingMorph===!1&&X.morphTexture!==null||ee.envMap!==zt||nt.fog===!0&&ee.fog!==mt||ee.numClippingPlanes!==void 0&&(ee.numClippingPlanes!==yt.numPlanes||ee.numIntersection!==yt.numIntersection)||ee.vertexAlphas!==se||ee.vertexTangents!==oe||ee.morphTargets!==Jt||ee.morphNormals!==ye||ee.morphColors!==Pe||ee.toneMapping!==Je||ee.morphTargetsCount!==ke)&&(Te=!0):(Te=!0,ee.__version=nt.version);let rn=ee.currentProgram;Te===!0&&(rn=jn(nt,q,X));let kr=!1,on=!1,Uo=!1,Xe=rn.getUniforms(),mn=ee.uniforms;if(Ct.useProgram(rn.program)&&(kr=!0,on=!0,Uo=!0),nt.id!==w&&(w=nt.id,on=!0),kr||v!==L){Ct.buffers.depth.getReversed()&&L.reversedDepth!==!0&&(L._reversedDepth=!0,L.updateProjectionMatrix()),Xe.setValue(F,"projectionMatrix",L.projectionMatrix),Xe.setValue(F,"viewMatrix",L.matrixWorldInverse);let qi=Xe.map.cameraPosition;qi!==void 0&&qi.setValue(F,ft.setFromMatrixPosition(L.matrixWorld)),St.logarithmicDepthBuffer&&Xe.setValue(F,"logDepthBufFC",2/(Math.log(L.far+1)/Math.LN2)),(nt.isMeshPhongMaterial||nt.isMeshToonMaterial||nt.isMeshLambertMaterial||nt.isMeshBasicMaterial||nt.isMeshStandardMaterial||nt.isShaderMaterial)&&Xe.setValue(F,"isOrthographic",L.isOrthographicCamera===!0),v!==L&&(v=L,on=!0,Uo=!0)}if(X.isSkinnedMesh){Xe.setOptional(F,X,"bindMatrix"),Xe.setOptional(F,X,"bindMatrixInverse");let Fi=X.skeleton;Fi&&(Fi.boneTexture===null&&Fi.computeBoneTexture(),Xe.setValue(F,"boneTexture",Fi.boneTexture,ne))}X.isBatchedMesh&&(Xe.setOptional(F,X,"batchingTexture"),Xe.setValue(F,"batchingTexture",X._matricesTexture,ne),Xe.setOptional(F,X,"batchingIdTexture"),Xe.setValue(F,"batchingIdTexture",X._indirectTexture,ne),Xe.setOptional(F,X,"batchingColorTexture"),X._colorsTexture!==null&&Xe.setValue(F,"batchingColorTexture",X._colorsTexture,ne));let gn=it.morphAttributes;if((gn.position!==void 0||gn.normal!==void 0||gn.color!==void 0)&&dt.update(X,it,rn),(on||ee.receiveShadow!==X.receiveShadow)&&(ee.receiveShadow=X.receiveShadow,Xe.setValue(F,"receiveShadow",X.receiveShadow)),nt.isMeshGouraudMaterial&&nt.envMap!==null&&(mn.envMap.value=zt,mn.flipEnvMap.value=zt.isCubeTexture&&zt.isRenderTargetTexture===!1?-1:1),nt.isMeshStandardMaterial&&nt.envMap===null&&q.environment!==null&&(mn.envMapIntensity.value=q.environmentIntensity),on&&(Xe.setValue(F,"toneMappingExposure",_.toneMappingExposure),ee.needsLights&&$e(mn,Uo),mt&&nt.fog===!0&&at.refreshFogUniforms(mn,mt),at.refreshMaterialUniforms(mn,nt,V,Z,g.state.transmissionRenderTarget[L.id]),yo.upload(F,Pt(ee),mn,ne)),nt.isShaderMaterial&&nt.uniformsNeedUpdate===!0&&(yo.upload(F,Pt(ee),mn,ne),nt.uniformsNeedUpdate=!1),nt.isSpriteMaterial&&Xe.setValue(F,"center",X.center),Xe.setValue(F,"modelViewMatrix",X.modelViewMatrix),Xe.setValue(F,"normalMatrix",X.normalMatrix),Xe.setValue(F,"modelMatrix",X.matrixWorld),nt.isShaderMaterial||nt.isRawShaderMaterial){let Fi=nt.uniformsGroups;for(let qi=0,cf=Fi.length;qi<cf;qi++){let Ks=Fi[qi];re.update(Ks,rn),re.bind(Ks,rn)}}return rn}function $e(L,q){L.ambientLightColor.needsUpdate=q,L.lightProbe.needsUpdate=q,L.directionalLights.needsUpdate=q,L.directionalLightShadows.needsUpdate=q,L.pointLights.needsUpdate=q,L.pointLightShadows.needsUpdate=q,L.spotLights.needsUpdate=q,L.spotLightShadows.needsUpdate=q,L.rectAreaLights.needsUpdate=q,L.hemisphereLights.needsUpdate=q}function vi(L){return L.isMeshLambertMaterial||L.isMeshToonMaterial||L.isMeshPhongMaterial||L.isMeshStandardMaterial||L.isShadowMaterial||L.isShaderMaterial&&L.lights===!0}this.getActiveCubeFace=function(){return b},this.getActiveMipmapLevel=function(){return S},this.getRenderTarget=function(){return T},this.setRenderTargetTextures=function(L,q,it){let nt=It.get(L);nt.__autoAllocateDepthBuffer=L.resolveDepthBuffer===!1,nt.__autoAllocateDepthBuffer===!1&&(nt.__useRenderToTexture=!1),It.get(L.texture).__webglTexture=q,It.get(L.depthTexture).__webglTexture=nt.__autoAllocateDepthBuffer?void 0:it,nt.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(L,q){let it=It.get(L);it.__webglFramebuffer=q,it.__useDefaultFramebuffer=q===void 0};let Js=F.createFramebuffer();this.setRenderTarget=function(L,q=0,it=0){T=L,b=q,S=it;let nt=!0,X=null,mt=!1,Dt=!1;if(L){let zt=It.get(L);if(zt.__useDefaultFramebuffer!==void 0)Ct.bindFramebuffer(F.FRAMEBUFFER,null),nt=!1;else if(zt.__webglFramebuffer===void 0)ne.setupRenderTarget(L);else if(zt.__hasExternalTextures)ne.rebindTextures(L,It.get(L.texture).__webglTexture,It.get(L.depthTexture).__webglTexture);else if(L.depthBuffer){let Jt=L.depthTexture;if(zt.__boundDepthTexture!==Jt){if(Jt!==null&&It.has(Jt)&&(L.width!==Jt.image.width||L.height!==Jt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");ne.setupDepthRenderbuffer(L)}}let se=L.texture;(se.isData3DTexture||se.isDataArrayTexture||se.isCompressedArrayTexture)&&(Dt=!0);let oe=It.get(L).__webglFramebuffer;L.isWebGLCubeRenderTarget?(Array.isArray(oe[q])?X=oe[q][it]:X=oe[q],mt=!0):L.samples>0&&ne.useMultisampledRTT(L)===!1?X=It.get(L).__webglMultisampledFramebuffer:Array.isArray(oe)?X=oe[it]:X=oe,E.copy(L.viewport),D.copy(L.scissor),P=L.scissorTest}else E.copy(ct).multiplyScalar(V).floor(),D.copy(ot).multiplyScalar(V).floor(),P=gt;if(it!==0&&(X=Js),Ct.bindFramebuffer(F.FRAMEBUFFER,X)&&nt&&Ct.drawBuffers(L,X),Ct.viewport(E),Ct.scissor(D),Ct.setScissorTest(P),mt){let zt=It.get(L.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+q,zt.__webglTexture,it)}else if(Dt){let zt=q;for(let se=0;se<L.textures.length;se++){let oe=It.get(L.textures[se]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+se,oe.__webglTexture,it,zt)}}else if(L!==null&&it!==0){let zt=It.get(L.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,zt.__webglTexture,it)}w=-1},this.readRenderTargetPixels=function(L,q,it,nt,X,mt,Dt,Ht=0){if(!(L&&L.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let zt=It.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&Dt!==void 0&&(zt=zt[Dt]),zt){Ct.bindFramebuffer(F.FRAMEBUFFER,zt);try{let se=L.textures[Ht],oe=se.format,Jt=se.type;if(!St.textureFormatReadable(oe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!St.textureTypeReadable(Jt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}q>=0&&q<=L.width-nt&&it>=0&&it<=L.height-X&&(L.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+Ht),F.readPixels(q,it,nt,X,Vt.convert(oe),Vt.convert(Jt),mt))}finally{let se=T!==null?It.get(T).__webglFramebuffer:null;Ct.bindFramebuffer(F.FRAMEBUFFER,se)}}},this.readRenderTargetPixelsAsync=async function(L,q,it,nt,X,mt,Dt,Ht=0){if(!(L&&L.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let zt=It.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&Dt!==void 0&&(zt=zt[Dt]),zt)if(q>=0&&q<=L.width-nt&&it>=0&&it<=L.height-X){Ct.bindFramebuffer(F.FRAMEBUFFER,zt);let se=L.textures[Ht],oe=se.format,Jt=se.type;if(!St.textureFormatReadable(oe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!St.textureTypeReadable(Jt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ye=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,ye),F.bufferData(F.PIXEL_PACK_BUFFER,mt.byteLength,F.STREAM_READ),L.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+Ht),F.readPixels(q,it,nt,X,Vt.convert(oe),Vt.convert(Jt),0);let Pe=T!==null?It.get(T).__webglFramebuffer:null;Ct.bindFramebuffer(F.FRAMEBUFFER,Pe);let Je=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await rm(F,Je,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,ye),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,mt),F.deleteBuffer(ye),F.deleteSync(Je),mt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(L,q=null,it=0){let nt=Math.pow(2,-it),X=Math.floor(L.image.width*nt),mt=Math.floor(L.image.height*nt),Dt=q!==null?q.x:0,Ht=q!==null?q.y:0;ne.setTexture2D(L,0),F.copyTexSubImage2D(F.TEXTURE_2D,it,0,0,Dt,Ht,X,mt),Ct.unbindTexture()};let Hg=F.createFramebuffer(),Gg=F.createFramebuffer();this.copyTextureToTexture=function(L,q,it=null,nt=null,X=0,mt=null){mt===null&&(X!==0?(io("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),mt=X,X=0):mt=0);let Dt,Ht,zt,se,oe,Jt,ye,Pe,Je,ze=L.isCompressedTexture?L.mipmaps[mt]:L.image;if(it!==null)Dt=it.max.x-it.min.x,Ht=it.max.y-it.min.y,zt=it.isBox3?it.max.z-it.min.z:1,se=it.min.x,oe=it.min.y,Jt=it.isBox3?it.min.z:0;else{let gn=Math.pow(2,-X);Dt=Math.floor(ze.width*gn),Ht=Math.floor(ze.height*gn),L.isDataArrayTexture?zt=ze.depth:L.isData3DTexture?zt=Math.floor(ze.depth*gn):zt=1,se=0,oe=0,Jt=0}nt!==null?(ye=nt.x,Pe=nt.y,Je=nt.z):(ye=0,Pe=0,Je=0);let ke=Vt.convert(q.format),ee=Vt.convert(q.type),qe;q.isData3DTexture?(ne.setTexture3D(q,0),qe=F.TEXTURE_3D):q.isDataArrayTexture||q.isCompressedArrayTexture?(ne.setTexture2DArray(q,0),qe=F.TEXTURE_2D_ARRAY):(ne.setTexture2D(q,0),qe=F.TEXTURE_2D),F.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,q.flipY),F.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,q.premultiplyAlpha),F.pixelStorei(F.UNPACK_ALIGNMENT,q.unpackAlignment);let Te=F.getParameter(F.UNPACK_ROW_LENGTH),rn=F.getParameter(F.UNPACK_IMAGE_HEIGHT),kr=F.getParameter(F.UNPACK_SKIP_PIXELS),on=F.getParameter(F.UNPACK_SKIP_ROWS),Uo=F.getParameter(F.UNPACK_SKIP_IMAGES);F.pixelStorei(F.UNPACK_ROW_LENGTH,ze.width),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,ze.height),F.pixelStorei(F.UNPACK_SKIP_PIXELS,se),F.pixelStorei(F.UNPACK_SKIP_ROWS,oe),F.pixelStorei(F.UNPACK_SKIP_IMAGES,Jt);let Xe=L.isDataArrayTexture||L.isData3DTexture,mn=q.isDataArrayTexture||q.isData3DTexture;if(L.isDepthTexture){let gn=It.get(L),Fi=It.get(q),qi=It.get(gn.__renderTarget),cf=It.get(Fi.__renderTarget);Ct.bindFramebuffer(F.READ_FRAMEBUFFER,qi.__webglFramebuffer),Ct.bindFramebuffer(F.DRAW_FRAMEBUFFER,cf.__webglFramebuffer);for(let Ks=0;Ks<zt;Ks++)Xe&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,It.get(L).__webglTexture,X,Jt+Ks),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,It.get(q).__webglTexture,mt,Je+Ks)),F.blitFramebuffer(se,oe,Dt,Ht,ye,Pe,Dt,Ht,F.DEPTH_BUFFER_BIT,F.NEAREST);Ct.bindFramebuffer(F.READ_FRAMEBUFFER,null),Ct.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(X!==0||L.isRenderTargetTexture||It.has(L)){let gn=It.get(L),Fi=It.get(q);Ct.bindFramebuffer(F.READ_FRAMEBUFFER,Hg),Ct.bindFramebuffer(F.DRAW_FRAMEBUFFER,Gg);for(let qi=0;qi<zt;qi++)Xe?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,gn.__webglTexture,X,Jt+qi):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,gn.__webglTexture,X),mn?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Fi.__webglTexture,mt,Je+qi):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Fi.__webglTexture,mt),X!==0?F.blitFramebuffer(se,oe,Dt,Ht,ye,Pe,Dt,Ht,F.COLOR_BUFFER_BIT,F.NEAREST):mn?F.copyTexSubImage3D(qe,mt,ye,Pe,Je+qi,se,oe,Dt,Ht):F.copyTexSubImage2D(qe,mt,ye,Pe,se,oe,Dt,Ht);Ct.bindFramebuffer(F.READ_FRAMEBUFFER,null),Ct.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else mn?L.isDataTexture||L.isData3DTexture?F.texSubImage3D(qe,mt,ye,Pe,Je,Dt,Ht,zt,ke,ee,ze.data):q.isCompressedArrayTexture?F.compressedTexSubImage3D(qe,mt,ye,Pe,Je,Dt,Ht,zt,ke,ze.data):F.texSubImage3D(qe,mt,ye,Pe,Je,Dt,Ht,zt,ke,ee,ze):L.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,mt,ye,Pe,Dt,Ht,ke,ee,ze.data):L.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,mt,ye,Pe,ze.width,ze.height,ke,ze.data):F.texSubImage2D(F.TEXTURE_2D,mt,ye,Pe,Dt,Ht,ke,ee,ze);F.pixelStorei(F.UNPACK_ROW_LENGTH,Te),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,rn),F.pixelStorei(F.UNPACK_SKIP_PIXELS,kr),F.pixelStorei(F.UNPACK_SKIP_ROWS,on),F.pixelStorei(F.UNPACK_SKIP_IMAGES,Uo),mt===0&&q.generateMipmaps&&F.generateMipmap(qe),Ct.unbindTexture()},this.initRenderTarget=function(L){It.get(L).__webglFramebuffer===void 0&&ne.setupRenderTarget(L)},this.initTexture=function(L){L.isCubeTexture?ne.setTextureCube(L,0):L.isData3DTexture?ne.setTexture3D(L,0):L.isDataArrayTexture||L.isCompressedArrayTexture?ne.setTexture2DArray(L,0):ne.setTexture2D(L,0),Ct.unbindTexture()},this.resetState=function(){b=0,S=0,T=null,Ct.reset(),wt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Qi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Me._getDrawingBufferColorSpace(t),e.unpackColorSpace=Me._getUnpackColorSpace()}};var a_=[{name:"Harbour",path:0,from:101,to:232,film:.86,jets:[[142,-1,14.4,5.6],[148,1,14.2,5.7],[188,-1,19.5,6.5],[194,1,19,6.1]],pools:[[121,-7,13,3,.12,.57],[142,-2.1,14,6.1,.19,.84],[149,4.4,10,3.9,-.07,.62],[166,-8.7,22,1.5,-.03,.5],[191,3.4,16,6.7,-.31,.79],[194,-4.1,12,4.8,.05,.68],[216,8.2,10,2.5,-.1,.45]]},{name:"Lighthouse",path:0,from:397,to:601,film:.62,sea:!0,jets:[[434,-1,12.8,4.2],[439,-1,16.7,5.4],[444,-1,10.8,3.8],[560,-1,14.6,5.8],[572,-1,13.4,4.2]],pools:[[421,-7.1,17,3.8,.13,.61],[442,-3.3,15,6.6,.17,.98],[430,-8.4,15,2,-.04,.56],[560,-4.7,14,5.3,-.17,.78],[550,5.4,10,3,-.1,.46],[577,-8,11,2.2,.1,.48]]},{name:"Quarry run-off",path:0,from:1088,to:1234,film:.48,pools:[[1118,7.4,25,3.1,.04,.72],[1157,4.4,14,4.7,.18,.96],[1177,8.8,22,1.7,.04,.69],[1204,-3.4,13,3.6,-.3,.71]]},{name:"Gravel pools",path:1,from:246,to:414,film:.53,pools:[[270,-2.7,16,2.1,.06,.7],[309,.64,14,3.9,-.088,.91],[338,3.3,18,1.8,.062,.56],[380,-2.1,24,2.5,-.114,.85]]},{name:"Galleria",path:0,from:3324,to:3506,film:.79,tunnel:!0,pools:[[3352,6.7,20,3.8,.11,.73],[3387,4.2,27,4.9,-.14,.65],[3424,-2.6,11,6,.32,.87],[3447,-7.9,22,2,-.02,.71],[3474,2.7,19,2.2,.22,.55]]},{name:"Spillway",path:2,from:131,to:307,film:1,jets:[[168,1,7.6,3.8],[185,1,9.5,4.3],[223,1,7.7,4.1]],pools:[[153,3,15,1.86,.07,.72],[172,.61,12,4.1,-.08,.97],[190,-2.8,15,2.1,.01,.8],[225,1.62,20,3.1,.063,.93],[252,3,19,1.7,.04,.67],[283,-1.9,12,2.8,.1,.72]]},{name:"La Cascata",path:0,from:4595,to:4865,film:.94,falls:!0,jets:[[4732,1,14.1,4.4],[4739,1,19.7,5.1],[4745,1,12.3,4],[4766,1,16.2,4.3],[4770,1,11,3.4]],pools:[[4624,7.6,18,3.2,.03,.68],[4659,-6.7,20,3.8,-.04,.76],[4681,-2.8,17,3.9,.21,.91],[4717,6.3,20,3.84,-.11,.72],[4738,1.8,17,7.6,-.23,1],[4744,-5.6,16,3.9,.04,.9],[4768,4.6,14,5.8,.17,.98],[4787,9,25,1.5,-.04,.49],[4810,-3.6,15,5.1,.16,.91],[4837,3.8,14,4.4,-.1,.69]]},{name:"Sol Viaduct",path:0,from:5847,to:6115,film:.89,sea:!0,jets:[[5892,-1,13,5.7],[5896,-1,21,6.6],[5900,-1,17,5],[5979,1,15.8,6.3],[5985,1,12.3,5.1],[6052,-1,19.6,7.8],[6058,1,19.6,7.8]],pools:[[5876,-8.2,22,2,.06,.51],[5896,-3.2,13,6.92,.32,.87],[5910,4.3,16,4,.16,.76],[5940,-6.4,19,3.6,-.04,.84],[5983,3.6,17,6.1,-.15,.98],[6004,8.5,16,2,.03,.65],[6037,-7,22,3.3,.083,.62],[6057,-1.8,12,7.1,-.1,1],[6060,5.2,15,4.3,-.12,.84],[6090,3.4,12,2.1,.16,.49]]},{name:"Siren tide",path:4,from:521,to:744,film:.68,sea:!0,jets:[[557,-1,12.4,5.1],[563,-1,14.2,6.3],[569,-1,9.5,3.9],[699,-1,12.9,5.8],[708,-1,11.1,4.6]],pools:[[548,-4.6,11,2.1,-.05,.55],[566,-1.9,16,4.6,.16,.91],[588,2.3,14,2.3,.05,.57],[671,-4.2,14,1.6,-.16,.63],[704,-2,15,4.2,.16,.84],[723,1.1,12,2.9,-.12,.64]]},{name:"Marina esses",path:0,from:6542,to:6838,film:.72,jets:[[6602,-1,12,4.9],[6679,1,12.1,5.6],[6774,-1,13.4,5.6]],pools:[[6578,-5.3,21,2.4,.08,.59],[6605,-1.7,13,4,.21,.86],[6645,4.4,19,3.9,-.17,.92],[6682,2.1,12,4.7,-.11,.86],[6710,6.4,22,1.6,.02,.61],[6750,-4.6,22,3.4,.081,.97],[6775,-1.23,10,4.4,.16,.77],[6811,5.8,16,1.8,-.07,.64]]}],{max:Ln,min:Sa,abs:Fm,floor:Om}=Math,ps=s=>s<=0?0:s>=1?1:s*s*(3-2*s);function Ta(s,t){let e=Math.imul(s,1597334677)^Math.imul(t,3812015801);return e=Math.imul(e^e>>>16,2146121005),((e^e>>>15)>>>0)/4294967296}function Pu(s,t){let e=Om(s),i=Om(t),n=ps(s-e),r=ps(t-i);return(1-r)*((1-n)*Ta(e,i)+n*Ta(e+1,i))+r*((1-n)*Ta(e,i+1)+n*Ta(e+1,i+1))}function l_(s,t){let e=s.path&&s.path!==4?96:192,i=8,n=4,r=(s.to-s.from)*n+1;if(t instanceof Uint8Array&&t.length===e*r*2)return{data:t,width:e,height:r,across:i,lengthwise:n};let o=new Uint8Array(e*r*2);for(let a=0;a<r;a++){let c=s.from+a/n,l=ps(Sa(c-s.from,s.to-c)/18);if(!l)continue;let h=[];for(let[f,u,d,p,x,m]of s.pools){let g=c-f;Fm(g)<d*1.67&&h.push([u+g*x,1/(p*p),g*g/(d*d),m])}for(let f=0,u=a*e*2;f<e;f++,u+=2){let d=(f-(e-1)*.5)/i,p=Pu(d*.39,c*.192)-.5,x=Pu(d*1.67,c*1.23)-.5,m=.48*p+.21*x+.077*(Ta(f,a)-.5),g=0,y=0;for(let M=0;M<h.length;M++){let b=h[M],S=(d-b[0])**2*b[1]+b[2]+m;g=Ln(g,b[3]*ps((1.02-S)*2.81)*(1-.31*Ln(0,S))),y=Ln(y,ps((2.36-S)*.71))}let A=Pu(d*.151+82,c*.067),_=ps(.25+A*.98+m*1.22)*s.film;o[u]=Math.round(255*l*Ln(_*(.72+.28*y),y*(.89+.21*p))),o[u+1]=Math.round(255*g*l)}}return{data:o,width:e,height:r,across:i,lengthwise:n}}function zm(s,t){let e=0;for(let i of s){let n=i.wetZones=[],r=[];for(let o of a_)if(o.path===i.id){o.tile??=l_(o,t?.[e]),e++,n.push(o);for(let a=o.from-3;a<=o.to+3;a++)r[a]=o}i.wetAt=o=>i.gap?.voidAt(o)?void 0:r[Math.floor(o)]}}function yr(s,t,e,i,n=0){if(!s||t<=s.from||t>=s.to){i[n]=i[n+1]=0;return}let{width:r,across:o,lengthwise:a,data:c}=s.tile,l=e*o+(r-1)*.5,h=(t-s.from)*a;if(l<0||l>=r-1){i[n]=i[n+1]=0;return}let f=l|0,u=h|0,d=l-f,p=h-u,x=(f+u*r)*2,m=x+2*r;for(let g=0;g<2;g++,x++,m++)i[n+g]=((1-p)*(c[x]+(c[x+2]-c[x])*d)+p*(c[m]+(c[m+2]-c[m])*d))/255}function Ea(s){s.water.fill(0),s.trails.fill(0),s.wet=s.pool=s.hydro=s.wake=s.splashDelay=s.lastDepth=s.waterBias=s.hiss=0,s.strike=null,s.lead=0}function Bm(s,t,e,i){if(s.flight)return Ea(s),!1;let n=s.track,r=t.wetAt(n.s),o=s.water;if(!r&&!s.wet&&!s.wake&&!s.splashDelay)return!1;let a=0,c=0;if(r){let k=s.yaw-n.yaw,z=Math.sin(k),Z=Math.cos(k),V=1/Ln(.55,1-n.k*n.lat);for(let O=0;O<4;O++){let G=(O%2?1:-1)*s.spec.track,ct=s.spec.axles[O>>1],ot=n.s+(-ct*Z-G*z)*V,gt=n.lat+G*Z-ct*z;yr(t.gap?.voidAt(ot)?null:r,ot,gt,o,2*O),a+=o[2*O]*.25,c+=o[2*O+1]*.25}}else(s.wet||s.pool)&&o.fill(0);s.wet=a,s.pool=c;let l=ps((e-10)/56);s.hydro=a*(.058+.048*l)+c*(.069+.16*l);let h=s.trails,f=i*(1.48+.007*e);for(let k=0;k<4;k++)h[k]=Ln(0,h[k]-f,o[2*k+1],o[2*k]*.125);s.wake=Ln(0,s.wake-i*1.71,c,a*.27);let u=s.v<0,d=u?1:0,p=d*4,x=o[p+1],m=o[p+3],g=Ln(x,m),y=Math.sin(s.dir-s.yaw)*(u?-1:1),A=Sa(1,Fm(y)*2.65),_=.062*(o[0]+o[4])+.49*(o[1]+o[5])+.52*x,M=.062*(o[2]+o[6])+.49*(o[3]+o[7])+.52*m;s.waterBias=Ln(-1,Sa(1,(M-_)/(.05+_+M)+y*.58)),s.hiss=Sa(.94,(.14*a+.4*c+.17*g+.12*s.wake)*(1+.41*A)*ps((e-1)/40)),s.splashDelay=Ln(0,s.splashDelay-i),s.lead!==d&&(s.lead=d,s.lastDepth=0);let b=s.splashDelay===0&&e>4&&g>.31&&s.lastDepth<=.31;if(s.lastDepth=g,!b)return!1;s.splashDelay=.31;let S=(m-x)/Ln(.001,x+m),T=Sa(1,(.15+.85*ps((e-3)/58))*(.19+.81*Math.sqrt(g))*(1+.33*A)),w=s.spec.track*S,v=s.spec.axles[d],E=Math.sin(s.yaw),D=Math.cos(s.yaw),P=D*w-E*v,I=E*w+D*v;return s.strike={x:s.x+P,y:s.y+n.grade*(P*n.tx+I*n.tz)+n.bank*(I*n.tx-P*n.tz),z:s.z+I,yaw:s.yaw,dir:s.dir,v:s.v,slip:y,side:S,left:x,right:m,axle:d,strength:T,depth:g,path:n.path,s:n.s,gx:n.grade*n.tx-n.bank*n.tz,gz:n.grade*n.tz+n.bank*n.tx},!0}var ah=s=>s<=0?0:s>=1?1:s*s*(3-2*s);function Vm(s,t){let e=(i,n,r,o,a,c,l,h)=>{let f=Math.round(r/i.ds),u=i.get(f).s,d=Math.ceil(o/i.ds),p=Math.ceil(c/i.ds);for(let m=-d;m<=p;m++){let g=i.get(f+m),y=m<0?1+m/d:m/p;g.y+=a*(m<0?y*y:1-ah(y)),g.bank*=ah((Math.abs(m*i.ds)-5)/23)}for(let m=f-d;m<=f+p;m++)i.get(m).grade=(i.get(m+1).y-i.get(m-1).y)/(2*i.ds);let x=i.get(f);return x.grade=(x.y-i.get(f-1).y)/i.ds,{name:n,first:f,lip:u,start:u-d*i.ds,end:u+p*i.ds,speed:l/3.6,downforce:h,runup:u-o-90}};s.crests=[],t.crests=[e(t,"Gravel Kick",176,28,1.68,62,78,.0059)];for(let i of s.list){if(i.s<3870||i.s>4280)continue;let n=ah((i.s-3870)/83)*ah((4280-i.s)/98);i.bank-=Math.max(-1,Math.min(1,i.k*86))*.091*n;let r=n*(1.3+1.35*Math.sin((i.s-3870)*Math.PI/180)**2);i.wall-=r,i.w-=r}}function Vn(s,t){if(s.crests){for(let e of s.crests)if(t>=e.runup&&t<=e.end+20)return e}}var ms=[{s:3288,x:-4.4},{s:3402,x:4.4},{s:3515,x:-4.4}],gs=2.65;function Hm(s,t,e,i){if(!(t.finish||t.v<7||i.path||e.path||i.s<3288||i.s>3518||i.s<=e.s))for(let n=0;n<ms.length;n++){let r=ms[n];if(e.s>=r.s||i.s<r.s)continue;let o=e.lat+(i.lat-e.lat)*(r.s-e.s)/(i.s-e.s);if(Math.abs(o-r.x)>gs)continue;let a=1<<n+3*(t.lap-1);if(t.gateMask&a)return;t.gateMask=(t.gateMask||0)|a;let c=(t.gateMask>>3*(t.lap-1)&7)===7,l=Math.min(1-t.nitro,c?.22:.09);t.nitro+=l,s.signal("charge",t,{station:r.s,rank:c?3:n+1,strength:l,side:+c})}}var{abs:Ji,min:vr,max:un,sin:_n,cos:xs,sqrt:ch,atan2:Xm,sign:Ym}=Math,Nu=9.81,gi=(s,t,e)=>vr(e,un(t,s)),Ki=(s,t,e)=>s+(t-s)*e;function hh(s,t,e){let i=t.s-s.s,n=(e-s.s)/i;return Ki(s.y,t.y,n*n*(3-2*n))+i*n*(1-n)*((1-n)*s.grade-n*t.grade)}function Pi(s,t){if(s.gaps){for(let e of s.gaps)if(t>=e.warning-4&&t<=e.end+165)return e}}function Qm(s,t){let e=Ca(s,"Cape Verde",451,76,.62,133,0,0,1504732),i=Ca(s,"Falcon Rise",2266,84,.69,129,84,-3.2,16742719),n=Ca(s,"Cliff Drop",5480,110,.73,148,0,3.5,16758321),r=Gm(s,"Sol Viaduct",6009,21,.106,.8,160,.054),o=Gm(s,"Marina Vista",6450,22.75,.119,.94,165,.078),a=Ca(s,"Harbour Flyover",7358,130,.76,161,0,0,2880767);return s.gaps=[e,i,n,r,o,a],s.gap={...r,voidAt:(c,l=0)=>s.gaps.some(h=>h.voidAt(c,l))},t.gap=Ca(t,"High Reservoir",556,98,.72,144,77,1.5,12227071),t.gaps=[t.gap],s.gap}function Ca(s,t,e,i,n,r,o,a,c){let{ds:l,list:h}=s,f=Math.round(e/l),u=f+Math.round(i/l),d=h[f].s,p=h[u].s,x=32,m=Math.min(Math.floor(108/l),h.length-u-4),g=h[f-x],y=h[u+m],A=d-g.s,_=h[f].y+A*n*.37,M=_-1,b=-.19,S={s:d-6,y:_-6*n,grade:n},T={s:p+22,y:M+22*b,grade:b};for(let E=f-x+1;E<u+m;E++){let D=h[E],P=D.s;P<S.s?D.y=hh(g,S,P):E<=f?D.y=_+(P-d)*n:E<u?D.y=Ki(_,M,(P-d)/(p-d)):D.y=P<T.s?M+b*(P-p):hh(T,y,P);let I=gi(un(d-14-P,P-p-34)/36,0,1);D.bank*=I*I*(3-2*I)}for(let E=f-x;E<=u+m;E++)h[E].grade=E===f?n:E===u?b:(h[E+1].y-h[E-1].y)/(2*l);let w=(E,D=0)=>E>d-D&&E<p+D,v={s:d+(p-d)*.56,x:a,y:_+(p-d+18)*n*.25+.45,r:6.65};return Object.freeze({vault:!0,custom:!0,name:t,first:f,last:u,lip:d,end:p,slope:n,launchY:_,receiveY:M,voidAt:w,gate:v,tint:c,start:g.s,runup:d-202,warning:d-222,advice:r,pace:r/3.6+6,sea:o,padStart:d-110,padEnd:d-62,padWidth:s.id?3.74:6.32,catcher:2.04,catchLength:vr(83,y.s-p)})}function Gm(s,t,e,i,n,r,o,a){let c=e!==6009,l=c?86:142,{ds:h,list:f}=s,u=Math.round(e/h),d=u+Math.round(i/h),p=f[u].s,x=f[d].s,m=f[u].y+1.02,g=m+r,y=f[u-20],A=f[d+l],_={s:p-6,y:m-n*6,grade:n},M=c?66:96,b={s:x+M,y:g+M*a,grade:a};for(let T=u-19;T<d+l;T++){let w=f[T],v=w.s;v<_.s?w.y=hh(y,_,v):T<=u?w.y=m+(v-p)*n:T<d?w.y=Ki(m,g,(v-p)/(x-p)):v<=b.s?w.y=g+(v-x)*b.grade:w.y=hh(b,A,v);let E=gi(un(p-6-v,v-x-8)/24,0,1);w.bank*=E*E*(3-2*E)}for(let T=u-20;T<=d+l;T++)f[T].grade=T===u?n:T===d?b.grade:(f[T+1].y-f[T-1].y)/(2*h);return Object.freeze({name:t,custom:c,first:u,last:d,lip:p,end:x,slope:n,launchY:m,receiveY:g,voidAt:(T,w=0)=>T>p-w&&T<x+w,runup:p-202,warning:p-222,advice:o,pace:o/3.6+2.6,sea:s.id?m-15:0,padStart:p-96,padEnd:p-48,padWidth:s.id?2.55:3.62,catcher:2.04,catchLength:98})}function Da(s){if(s.flight)return s.flight;let t=s.track,e=s.yaw-t.yaw,i=_n(e),n=xs(e);return{grade:t.grade*n+t.bank*i,bank:t.bank*n-t.grade*i}}function Uu(s,t,e,i,n,r){let o=s.course.roads[i.path],a=r||Pi(o,i.s),c=!r&&e.s>=a.end?-1:1,l=c===1?a.lip:a.end,h=o.sample(l),f=i.s-e.s,u=f?gi((l-e.s)/f,0,1):1,d=Ki(e.lat,i.lat,u),p=h.grade*xs(t.dir-h.yaw)+h.bank*_n(t.dir-h.yaw),x=t.v,m=x/ch(1+p*p);t.x=h.x-h.tz*d,t.z=h.z+h.tx*d,t.y=h.y+h.bank*d,t.track=o.project(t.x,t.z,l);let g=o.id?o.base(l):l;t.total+=g-t.s,t.s=g,t.v=m;let y=Da(t);t.flight={age:0,vy:m*p,grade:y.grade,bank:y.bank,direction:c,origin:t.total,edge:l,spin:gi(t.turn,-.38,.38),speed:Ji(x),fall:!1,water:!1},Ea(t),t.draft=t.off=0,t.boost=t.lever=!1,t.kerb=t.frontLift=t.rearLift=t.skid=t.burn=t.touch=t.slipTime=t.drift=t.turn=t.rebound=0,t.landing=null,s.signal("takeoff",t,{speed:Ji(x),station:l}),ku(s,t,n*(1-u))}function lh(s,t,e,i){e.fall=!0;let n=Pi(s.course.roads[t.track.path],e.edge);if(n.custom&&!i&&(t.v=gi(t.v,-10,10)),i){let r=e.direction>0?n.receiveY:n.launchY;if(t.y<r-3.12){n.vault&&(t.v=gi(t.v,-5,5)),t.total=e.origin;return}e.recoil=-Ym(t.v)*vr(6,Ji(t.v)*.17),t.v=Ji(e.recoil),e.vy=vr(e.vy,-2.1),e.spin+=gi(t.track.lat*.04,-.27,.27),s.signal("lipHit",t,{strength:e.speed})}t.total=e.origin}function Wm(s,t,e,i,n,r,o){let a=Math.abs(_n(t.dir-i.yaw)),c=Math.abs(_n(t.yaw-t.dir)),l=gi((n-1.5)/7+.62*c,0,1);t.flight=null,t.y=i.surface,t.landing={age:o,s:r,rate:n,severity:l,tilt:gi(e.grade-i.grade,-.14,.08),side:gi(e.bank-i.bank,-.08,.08)},Pi(s.course.roads[i.path],e.edge)?.vault&&e.direction===1&&(t.v=Ki(t.v,e.speed,.62)),t.v*=1-vr(.29,.007+.045*l**2+.16*c+.11*a**2),t.slip=Xm(_n(t.yaw-t.dir),xs(t.yaw-t.dir)),t.turn=0,t.pitch=0,t.steer*=.28,t.finish||(t.stats.jumps++,t.stats.air-=o,e.direction>0&&Ji(i.lat)<i.w*.44&&a<.12&&c<.12&&(t.nitro=vr(1,t.nitro+.14),t.landing.clean=!0)),s.signal("land",t,{strength:n,speed:Ji(t.v),air:e.age,station:r}),s.wall(t)}function c_(s,t){let e=s.advice/3.6,i=s.end-s.lip+6+gi((t-e)*.94,0,27),n=un(t,e*.94);return un(Nu,2*n*n*s.slope/((1+s.slope*s.slope)*i))}var qm=s=>Xm(_n(s),xs(s));function h_(s,t,e,i){let n=s.flight,r=e.yaw,o=qm(s.dir-r),a=s.steer*gi(n.age*3,0,1),c=gi(o,-.2,.2),l=e.lat+_n(c)*s.v*i,h=e.s+xs(c)*s.v*i,f=t.sample(h,l),u=Ki(o,a*.15,1-Math.exp(-1.84*i));s.x=f.x,s.z=f.z,s.dir=f.yaw+u,s.yaw+=qm(s.dir-s.yaw)*(1-Math.exp(-5.4*i))}function ku(s,t,e){let i=t.flight,n=s.course.roads[t.track.path],r=Pi(n,i.edge),o=!r&&Vn(n,i.edge),a=r?.vault&&i.direction===1,c=a?c_(r,i.speed):o?Nu+o.downforce*i.speed*i.speed:Nu;if(r&&(i.distress||i.fall||(a?t.track.s<r.end&&t.y<r.receiveY-.23:t.y<r.launchY-.23))&&(i.distress=(i.distress||0)+e),i.water){i.since+=e,t.y=un(r.sea-2.1,t.y-e*3.8),i.since>=1.03&&s.resetCar(t);return}let l=t.track,h=t.x,f=t.z,u=t.y,d=i.vy;i.age+=e,t.finish||(t.stats.air+=e),i.fall&&!i.recoil&&(t.v/=1+.005*Ji(t.v)*e);let p=i.recoil??t.v;a&&!i.fall?h_(t,n,l,e):(t.x+=_n(t.dir)*p*e,t.z-=xs(t.dir)*p*e),t.y+=i.vy*e-.5*c*e*e,i.vy-=c*e,t.yaw+=i.spin*e,i.spin*=Math.exp(-e*2.7),t.pitch*=Math.exp(-e*6),t.roll*=Math.exp(-e*3.5),t.rpm=Ki(t.rpm,.28+.69*t.gas,1-Math.exp(-e*4));let x=gi(i.vy/un(12,Ji(t.v)),a?-.44:-.26,a?.64:.16)*Ym(t.v||1);i.grade=Ki(i.grade,i.fall?-.54:x,1-Math.exp(-e*(i.fall?3.7:9))),i.bank=Ki(i.bank,i.fall?.18*_n(i.age*4+t.idx):a?-.155*t.steer:.031*i.spin,1-Math.exp(-e*3));let m=n.project(t.x,t.z,l.s);if(t.s=s.course.toMain(m),t.track=m,o){if(t.total=i.origin+t.s-(n.id?n.base(i.edge):i.edge),t.y<=m.surface&&e>0){let g=d-(m.surface-l.surface)/e,y=gi((g+ch(un(0,g*g+2*c*(u-l.surface))))/c,0,e);i.age-=e-y,Wm(s,t,i,m,un(0,c*y-g),Ki(l.s,m.s,y/e),e-y)}else s.wall(t);return}if(!i.fall){let g=i.direction,y=g>0?r.end:r.lip,A=g*(m.s-l.s),_=g*(y-m.s);t.total=i.origin+t.s-(n.id?n.base(i.edge):i.edge);let M=Ji(m.lat),b=t.yaw-m.yaw,S=.48*(t.spec.width*Ji(xs(b))+t.spec.len*Ji(_n(b))),T=.5*(t.spec.len*Ji(xs(b))+t.spec.width*Ji(_n(b)));if(a&&l.s<r.gate.s&&m.s>=r.gate.s&&!t.finish){let w=r.gate,v=(w.s-l.s)/A;if(Math.hypot(Ki(l.lat,m.lat,v)-w.x,Ki(u,t.y,v)+.7-w.y)<w.r-.65){let D=vr(.28,1-t.nitro);t.nitro+=D,s.signal("ring",t,{station:w.s,strength:D,air:i.age})}}if(A<0||i.age>(a?6:3)||M>m.wall+S+.6||r.custom&&M+S>m.wall&&(!a||_>0))lh(s,t,i,!1);else if(_>0&&_<=T&&A>1e-6){let w=_*e/A,v=Ji(m.lat+(m.lat-l.lat)*_/A),E=t.y+i.vy*w-.5*c*w*w<(g>0?r.receiveY:r.launchY);v<m.wall+S+.6&&(E||v+S>m.wall+.12)&&lh(s,t,i,!0)}else if(_<=0){let w=A>1e-7?gi(1+_/A,0,1):0,v=w>0?g>0?r.receiveY:r.launchY:l.surface,E=u+d*e*w-.5*c*(e*w)**2;if(E<v-1e-5||w>0&&M>m.wall)lh(s,t,i,M<m.wall+S+.6&&w>0);else if(t.y<=m.surface){let D=(m.surface-v)/un(1e-8,e*(1-w)),P=d-c*e*w-D,I=gi((P+ch(un(0,P*P+2*c*(E-v))))/c,0,e*(1-w)),k=w*e+I,z=n.project(Ki(h,t.x,k/e),Ki(f,t.z,k/e),m.s);i.age-=e-k,Wm(s,t,i,m,un(0,c*k-d+D),z.s,e-k);return}else M+S>m.wall&&s.wall(t)}}if(t.y<=r.sea){i.fall||lh(s,t,i,!1);let g=gi((d+ch(un(0,d*d+2*c*(u-r.sea))))/c,0,e);i.water=!0,i.since=e-g,t.y=r.sea,t.x=h+_n(t.dir)*p*g,t.z=f-xs(t.dir)*p*g,i.vy=d-c*g,t.finish||(t.stats.air-=e-g),t.seaHit={time:s.time-i.since,x:t.x,y:t.y,z:t.z,dir:t.dir,speed:p,drop:-i.vy},t.v=0,t.rpm=.1,t.gas=t.brake=0,t.finish||t.stats.misses++,s.signal("sea",t,{strength:-i.vy,...t.seaHit})}}var ut=(s,t,e)=>Math.max(t,Math.min(e,s)),Q=(s,t,e)=>s+(t-s)*e,Se=s=>ut(s,0,1),W=(s,t,e)=>{let i=Se((e-s)/(t-s));return i*i*(3-2*i)},_o=(s,t)=>(s%t+t)%t,Re=s=>_o(s+Math.PI,Math.PI*2)-Math.PI,Fe=(s,t,e,i)=>Q(s,t,1-Math.exp(-e*i)),_e=(s=1)=>()=>{s=s+1831565813|0;let t=Math.imul(s^s>>>15,1|s);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296},f_=[[0,500,12],[0,235,12],[34,100,15],[121,-47,23],[150,-174,36],[95,-292,43],[35,-442,49],[82,-596,51],[230,-678,53],[410,-685,57],[544,-803,67],[629,-952,82],[777,-1022,97],[858,-989,106],[874,-904,111],[821,-819,117],[753,-732,130],[778,-664,136],[885,-644,142],[1162,-698,162],[1324,-631,172],[1398,-517,169],[1402,-285,153],[1452,-173,138],[1618,-108,118],[1746,-134,112],[1833,-82,112],[1842,50,105],[1765,180,90],[1634,222,76],[1502,207,64],[1412,266,56],[1389,409,54],[1443,534,58],[1582,659,65],[1590,737,61],[1540,795,55],[1402,775,46],[1214,671,29],[1087,677,23],[1e3,782,17],[908,1050,13],[795,1125,15],[605,1120,20],[344,1037,24],[180,1006,20],[58,940,15],[0,800,12]];function u_(s,t,e){let i=(h,f,u,d)=>{let p=Se((h-f)/(u-f)),x=Math.PI*p;return 3.08*d*Math.sin(x)**3*Math.cos(x)},n=[0],r=[];for(let h=0;h<s.length;h++){let f=s[h],u=s[Math.max(h-1,0)],d=s[Math.min(h+1,s.length-1)],p=d.x-u.x,x=d.z-u.z,m=f.s,g=i(m,2612,2892,10.6),y=i(m,6518,6868,-13.2),A=(g+y)/Math.hypot(p,x),_=Math.sin(Math.PI*Se((m-2612)/280))**4,M={x:f.x-x*A,z:f.z+p*A,y:f.y+2.7*_};h&&(n[h]=n[h-1]+Math.hypot(M.x-r[h-1].x,M.z-r[h-1].z)),r.push(M)}let o=n.at(-1),a=Math.ceil(o/1.75),c=o/a;for(let h=0;h<t.length;h++){let f=t[h]/e,u=Math.floor(f);t[h]=Q(n[u],n[u+1],f-u)}let l=[];for(let h=0,f=0,u=0;h<=a;h++){let d=h*c;for(;f+1<n.length-1&&n[f+1]<d;)f++;for(;u<t.length-1&&t[u+1]<d;)u++;let p=r[f],x=r[f+1],m=(d-n[f])/(n[f+1]-n[f]);l.push({s:d,section:u,x:Q(p.x,x.x,m),y:Q(p.y,x.y,m),z:Q(p.z,x.z,m)})}return{list:l,L:o,N:a,ds:c}}function jm(s,t=!1,e=0){let i=new lr(s.map(([b,S,T])=>new B(b,0,S)),t,"centripetal"),n=s.length-(t?0:1),r=n*240;i.arcLengthDivisions=r;let o=i.getLengths(r),a=s.map((b,S)=>o[S*240]),c=o[r],l=Math.ceil(c/1.75),h=c/l,f=[],u=b=>t?_o(b,s.length):ut(b,0,s.length-1),d=b=>t?a[u(b)]+Math.floor(b/s.length)*c:a[u(b)],p=b=>s[u(b)][2];function x(b){return(p(b+1)-p(b-1))/(d(b+1)-d(b-1))}let m=0;for(let b=0;b<=l;b++){let S=b*h;for(;m<n-1&&S>d(m+1);)m++;let T=m,w=d(T+1)-d(T),v=(S-d(T))/w,E=Q(p(T),p(T+1),v*v*(3-2*v))+w*v*(1-v)*((1-v)*x(T)-v*x(T+1)),D=i.getPointAt(b/l);f.push({x:D.x,z:D.z,y:E,s:S,section:m})}t&&({list:f,L:c,N:l,ds:h}=u_(f,a,h));let g=b=>f[t?_o(b,l):ut(b,0,l)];for(let b=0;b<=l;b++){let S=g(b-1),T=g(b+1),w=f[b],v=T.x-S.x,E=T.z-S.z,D=Math.hypot(v,E);w.tx=v/D,w.tz=E/D,w.grade=(T.y-S.y)/D,w.yaw=Math.atan2(v,-E)}for(let b=0;b<=l;b++){let S=f[b],T=w=>Re(g(b+w).yaw-g(b-w).yaw)/(w*h*2);if(S.k=T(2),S.bank=e?0:-ut(T(20)*5,-.064,.064),S.w=e?5.1:10.8+1.25*(1-W(100,480,Math.min(S.s,c-S.s)))+W(.007,.016,Math.abs(T(15)))*1.12,!e){let w=(v,E,D)=>W(v,v+D,S.s)*(1-W(E-D,E,S.s));S.w-=2.81*w(2570,2950,86)+2.25*w(5050,5430,95)+2.92*w(6480,6930,95)}S.wall=S.w+(e?1.05:2.9)}let y=b=>t?_o(b,c):ut(b,0,c);function A(b,S=0){b=y(b);let T=Math.min(l-1,Math.floor(b/h)),w=f[T],v=f[T+1],E=b/h-T,D=Q(w.tx,v.tx,E),P=Q(w.tz,v.tz,E),I=Q(w.bank,v.bank,E);return{x:Q(w.x,v.x,E)-P*S,z:Q(w.z,v.z,E)+D*S,y:Q(w.y,v.y,E)+I*S,tx:D,tz:P,yaw:Math.atan2(D,-P),k:Q(w.k,v.k,E),bank:I,grade:Q(w.grade,v.grade,E),w:Q(w.w,v.w,E),wall:Q(w.wall,v.wall,E),s:b,section:w.section}}function _(b,S,T,w=3){for(let P=0;P<w;P++){let I=A(T),k=b-I.x,z=S-I.z,Z=-k*I.tz+z*I.tx,V=ut((k*I.tx+z*I.tz)/Math.max(.44,1-Z*I.k),-38,38);if(T=y(T+V),Math.abs(V)<.015)break}let v=A(T),E=b-v.x,D=S-v.z;return v.lat=-E*v.tz+D*v.tx,v.along=E*v.tx+D*v.tz,v.distance=Math.hypot(v.along,v.lat),v.surface=v.y+v.bank*v.lat,v.path=e,v}function M(b,S){let T=0,w=1e20;for(let v=0;v<=l;v+=6){let E=f[v].x-b,D=f[v].z-S,P=E*E+D*D;P<w&&(T=v,w=P)}return _(b,S,T*h,6)}return{sample:A,project:_,closest:M,list:f,get:g,ds:h,L:c,N:l,loop:t,id:e,knots:a,norm:y}}function Zm(s){let t=jm(f_,!0),{knots:e,L:i}=t,n=[t];function r(x,m,g,y,A,_=!1){let M=t.sample(m,y*8.6),b=t.sample(g,y*8.6),S=I=>[I.x,I.z,I.y-.035],T=jm([S(M),...A,S(b)],!1,n.length),w=g-m-T.L,v=I=>I<=120?0:I<220?(I-120)**2/200:I-170,E=I=>I<=T.L/2?v(I)/(T.L-340):1-v(T.L-I)/(T.L-340),D=_?I=>m+I+w*E(I):I=>m+I+w*W(.16,.84,I/T.L);function P(I){let k=0,z=T.L;for(let Z=0;Z<11;Z++){let V=(k+z)/2;D(V)>I?z=V:k=V}return(k+z)*.5}if(Object.assign(T,{start:m,end:g,side:y,name:x,base:D,local:P,bay:_}),_)for(let I of T.list){let k=W(34,145,Math.min(I.s,T.L-I.s));I.w+=2.45*k,I.wall+=2.88*k,I.bank=-ut(I.k*14,-.12,.12)*k}for(let I of T.list){if(Math.min(I.s,T.L-I.s)>144)continue;let k=t.project(I.x,I.z,D(I.s),7),z=1-W(18,43,k.distance),Z=I.tx*k.tx+I.tz*k.tz;I.y=Q(I.y,k.surface-.068,z),I.bank=Q(0,k.bank*Z+k.grade*(-I.tz*k.tx+I.tx*k.tz),z)}for(let I=0;I<=T.N;I++){let k=T.get(I-1),z=T.get(I+1);T.get(I).grade=(z.y-k.y)/(z.s-k.s)}n.push(T)}r("QUARRY CUT",e[5]-6,e[9]+6,1,[[80,-368,46],[117,-490,49],[255,-609,53],[337,-654,55.8]]),r("AQUEDUCT",e[24]-17,e[29]+16,1,[[1680,-86,113],[1732,-25,107],[1769,53,99],[1758,125,90],[1713,183,83],[1662,205,78]]),r("SKYLINE RUN",1755,3080,1,[[622,-870,75],[667,-831,79],[682,-750,83],[688,-644,87],[726,-548,92],[803,-508,97],[874,-499,100],[948,-490,103],[1022,-481,107],[1090,-499,117],[1170,-578,141],[1237,-629,159],[1285,-636,168]]),r("SIREN BAY",3110,4520,-1,[[1396,-591,171.2],[1488,-580,151],[1665,-605,56],[1815,-628,8],[1980,-572,5.6],[2055,-470,6.4],[2072,-343,5.2],[2035,-184,8],[2058,-20,62],[2095,157,164],[2038,299,176],[1880,358,150],[1735,322,104],[1613,245,72],[1578,228,69.7]],!0);let o=n[4];o.strips=[[o.knots[6]+20,o.knots[6]+74],[o.knots[8]+8,o.knots[8]+93],[o.knots[9]+41,o.knots[9]+133],[o.knots[12]+22,o.knots[12]+78]];let a=Qm(t,n[3]);Vm(t,n[1]),zm(n,s);let c=n.slice(1),l=[[0,"PORTO LUME"],[e[2]-30,"CAPE VERDE"],[e[5]-90,"THE QUARRY"],[e[9]+30,"SERPENT PASS"],[e[17]+35,"ALTO RIDGE"],[e[21]-35,"GALLERIA"],[e[23]+45,"EAST GARDENS"],[e[29]+62,"LA CASCATA"],[e[33]-80,"THE NEEDLE"],[e[37]+80,"SOL VIADUCT"],[e[41]+50,"MARINA VISTA"],[e[45]+30,"PORTO LUME"]],h={bridge:[e[38]-18,e[41]+28],tunnel:[e[21]+16,e[23]-24],viaduct:[e[17]+84,e[19]-35]};function f(x){let m=l.length-1;for(;m>0&&x<l[m][0];)m--;return l[m][1]}function u(x,m,g=0){let[y,A]=h[m];return x>=y-g&&x<=A+g}function d(x){return x.path?n[x.path].base(x.s):x.s}function p(x,m,g,y,A,_=0){if(x.gap?.voidAt(m,_))return!0;if(x.id){if(m>110&&m<x.L-110)return!1;let M=t.project(y,A,x.base(m),7);return M.distance<M.wall+_}for(let M of c){if(g!==M.side||m<M.start-20||m>M.end+20||Math.min(Math.abs(m-M.start),Math.abs(m-M.end))>110)continue;let b=M.project(y,A,M.local(m),7);if(b.distance<b.wall+_)return!0}return!1}return{main:t,T:e,L:i,gap:a,roads:n,cuts:c,bay:o,sectors:l,getZone:f,inside:u,zones:h,toMain:d,open:p}}var xi=[{name:"Vesper",badge:"VX",id:0,number:7,paint:"#e9200e",hud:"#ff5232",layout:"MID V8",drive:"RWD",hp:672,mass:1390,max:86.8,accel:11.2,grip:18.65,braking:20.7,response:1,slide:1,len:4.59,width:2.01,axles:[-1.38,1.31],radius:.353,tire:.333,rim:"#656570",spokes:5,duo:1,engine:"Veloce",pitch:1,driver:"SERRA",shape:[[-1,.79,.4,.46],[-.966,.883,.515,.58],[-.87,.951,.6,.692],[-.73,.987,.646,.792],[-.59,1,.69,.823],[-.43,.978,.745,.788],[-.23,.947,.79,.754],[.04,.946,.802,.76],[.27,.971,.811,.797],[.55,1.022,.842,.937],[.72,1.033,.844,.931],[.91,.991,.851,.882],[.982,.956,.842,.829],[1,.926,.839,.811]],roof:[[-.491,.709,.734],[-.35,.697,.944],[-.178,.665,1.128],[-.061,.638,1.196],[.106,.634,1.207],[.243,.654,1.164],[.411,.693,1.038],[.6,.714,.908],[.71,.692,.85]],glass:[-.47,-.08,.215,.625],rear:.83,track:.837},{name:"Kairo",badge:"RS",id:1,number:23,paint:"#1264ff",hud:"#499cff",layout:"TWIN TURBO I6",drive:"AWD",hp:617,mass:1480,max:83.5,accel:11.8,grip:19.5,braking:21.4,response:1.03,slide:.88,len:4.56,width:1.96,axles:[-1.355,1.31],radius:.354,tire:.319,rim:"#cca068",spokes:6,duo:0,engine:"Charge",pitch:.95,driver:"KATO",shape:[[-1,.83,.496,.521],[-.986,.907,.597,.614],[-.934,.969,.672,.672],[-.79,.985,.74,.758],[-.61,1,.785,.847],[-.42,.986,.808,.83],[-.23,.948,.841,.818],[.16,.939,.856,.85],[.37,.973,.876,.887],[.56,1.011,.914,.925],[.74,.998,.946,.917],[.948,.974,.957,.926],[1,.91,.919,.89]],roof:[[-.369,.765,.813],[-.239,.727,1.032],[-.09,.682,1.249],[.014,.656,1.312],[.256,.65,1.319],[.389,.681,1.27],[.551,.72,1.073],[.68,.739,.959],[.741,.76,.93]],glass:[-.35,-.04,.362,.689],rear:.93,track:.814},{name:"Sola",badge:"LM",id:2,number:12,paint:"#ffbd09",hud:"#ffc933",layout:"MID V12",drive:"AWD",hp:814,mass:1515,max:92,accel:10.92,grip:18.05,braking:19.8,response:.95,slide:.94,len:4.81,width:2.08,axles:[-1.39,1.37],radius:.362,tire:.347,rim:"#505156",spokes:5,duo:2,engine:"Veloce",pitch:1.13,driver:"VELA",shape:[[-1,.744,.39,.373],[-.96,.889,.48,.524],[-.885,.958,.522,.6],[-.698,.996,.608,.797],[-.58,1,.655,.847],[-.41,.96,.699,.763],[-.14,.942,.731,.735],[.163,.945,.761,.802],[.405,.987,.785,.904],[.59,1.019,.82,.954],[.82,1,.847,.921],[.954,.969,.84,.861],[1,.854,.836,.821]],roof:[[-.57,.776,.64],[-.404,.707,.862],[-.157,.619,1.107],[-.048,.598,1.16],[.19,.62,1.143],[.298,.645,1.07],[.473,.681,.939],[.645,.677,.851],[.697,.69,.815]],glass:[-.548,-.108,.18,.638],rear:.846,track:.872},{name:"Montara",badge:"GT",id:3,number:56,paint:"#0c9a87",hud:"#28dfb7",layout:"FRONT V10",drive:"RWD",hp:701,mass:1580,max:89,accel:10.75,grip:18.15,braking:20.35,response:.975,slide:1.13,len:4.82,width:1.99,axles:[-1.46,1.38],radius:.362,tire:.32,rim:"#d0d0c8",spokes:10,duo:1,engine:"Charge",pitch:1.09,driver:"VALE",shape:[[-1,.777,.506,.485],[-.97,.871,.63,.629],[-.895,.942,.681,.712],[-.761,.978,.754,.812],[-.59,1,.801,.887],[-.393,.961,.825,.83],[-.19,.92,.858,.797],[.061,.923,.846,.773],[.331,.962,.854,.814],[.547,1.012,.902,.947],[.718,.995,.947,.949],[.881,.935,.936,.911],[.98,.864,.876,.832],[1,.78,.814,.767]],roof:[[-.295,.722,.816],[-.169,.71,1.02],[.018,.652,1.261],[.18,.616,1.322],[.346,.623,1.292],[.502,.67,1.149],[.676,.706,.979],[.785,.724,.921]],glass:[-.269,.047,.379,.736],rear:.883,track:.833},{name:"Bison",badge:"427",id:4,number:81,paint:"#e6edf4",hud:"#e9edf7",layout:"SUPERCHARGED V8",drive:"RWD",hp:739,mass:1655,max:85,accel:12.25,grip:17.4,braking:19.4,response:.948,slide:1.21,len:4.91,width:2.025,axles:[-1.43,1.44],radius:.371,tire:.347,rim:"#424750",spokes:5,duo:0,engine:"Rumble",pitch:.92,driver:"CROSS",shape:[[-1,.886,.603,.597],[-.987,.934,.687,.663],[-.957,.96,.726,.699],[-.76,.987,.794,.793],[-.56,1,.836,.868],[-.365,.973,.851,.858],[-.165,.94,.865,.849],[.06,.949,.868,.865],[.347,.984,.949,.931],[.59,1.01,1.003,.987],[.767,.993,1.001,.973],[.949,.966,.964,.943],[1,.915,.924,.892]],roof:[[-.336,.798,.82],[-.16,.742,1.138],[-.05,.697,1.312],[.041,.683,1.358],[.368,.689,1.34],[.475,.724,1.26],[.641,.769,1.026],[.716,.778,.975]],glass:[-.314,-.011,.407,.666],rear:.952,track:.84}];var{sin:yi,cos:Ni,atan2:fh,abs:kt,min:Ue,max:Kt,sqrt:Ao,hypot:Jm,sign:_r,PI:d_}=Math,hi=1/100,Km=3,$m={gas:0,stop:0,steer:0,drift:0,nitro:0},Ou=[.205,.322,.465,.608,.763,.897,1.018],Pn=["Club","Sport","Expert"],p_=[{pace:.824,corner:.787,branch:.218,guide:.45,brake:.72},{pace:.982,corner:.934,branch:.614,guide:.205,brake:0},{pace:1,corner:.995,branch:.844,guide:.085,brake:0}],m_=[{apex:1,lead:.232,tow:.62,reserve:.21,fork:.02,wet:.86},{apex:.976,lead:.28,tow:.39,reserve:.26,fork:-.09,wet:.59},{apex:1.008,lead:.207,tow:.9,reserve:.16,fork:.05,wet:1.15},{apex:1.009,lead:.224,tow:.72,reserve:.25,fork:.1,wet:.95},{apex:1.014,lead:.216,tow:.43,reserve:.17,fork:.05,wet:1.23}],Hn=s=>{if(s==null||!Number.isFinite(s))return"\u2013:\u2013\u2013.\u2013\u2013\u2013";let t=Math.max(0,Math.floor(s*1e3+1e-5));return Math.floor(t/6e4)+":"+String(Math.floor(t/1e3)%60).padStart(2,"0")+"."+String(t%1e3).padStart(3,"0")};function g_(s,t,e,i){let n=[[-0,0],[-8,-3.4],[-11,3.4],[-18,-3.4],[-21,3.4]],[r,o]=t?n[t]:[-30,0],a=e.main.sample(r,o);return{spec:s,idx:t,isPlayer:t===0,name:t?s.driver:"YOU",position:t||5,x:a.x,z:a.z,y:a.y,yaw:a.yaw,dir:a.yaw,turn:0,steer:0,slip:0,v:0,gear:1,rpm:.12,gas:0,brake:0,water:new Float32Array(8),trails:new Float32Array(4),lead:0,strike:null,hiss:0,waterBias:0,wet:0,pool:0,hydro:0,wake:0,splashDelay:0,lastDepth:0,slipTime:0,kerb:0,frontLift:0,rearLift:0,drift:0,burn:0,roll:0,pitch:0,rebound:0,nitro:.62,boost:!1,draft:0,track:e.main.project(a.x,a.z,a.s),s:a.s,total:r,lap:1,lapStart:0,lapTimes:[],finish:null,entered:!1,shift:0,wallCd:0,hitCd:0,off:0,touch:0,wrong:0,stuck:0,blink:0,cut:0,steeringErr:0,personal:1-i()*.045,seed:i()*100,plan:0,choice:0,targetLane:o,avoid:0,aggression:.83+.17*i(),relax:i()*.2,waterLine:o,scanAt:0,scanPath:-1,probe:new Float32Array(2),flight:null,landing:null,seaHit:null,stats:{speed:0,drift:0,cuts:0,passes:0,contacts:0,nitro:0,air:0,jumps:0,misses:0},willBoost:!1}}function x_(s){let{N:t,ds:e,L:i,loop:n,get:r}=s,o=[],a=new Float32Array(t+1),c=new Float32Array(t+1),l=new Float32Array(t+1),h=new Float32Array(2);for(let f=0;f<=t;f++){let u=r(f-5),d=r(f+5),p=Re(d.yaw-u.yaw)/(10*e);c[f]=p;let x=r(f),m=s.wetAt(x.s);if(m)for(let g of[-3.6,-1.8,0,1.8,3.6])yr(m,x.s,g,h),l[f]+=h[0]*.018+h[1]*.037;a[f]=Ue(108,Ao((18.8+Math.min(2.5,Math.abs(x.bank)*22.5))*(1-l[f])/Kt(.001,kt(p))))}for(let f=0;f<2;f++)for(let u=t-1;u>=0;u--)a[u]=Ue(a[u],Ao(a[u+1]**2+2*e*16.6*(1-l[u])));n&&(a[t]=a[0]);for(let f=12;f<t-12;f++){let u=c[f],d=r(f);if(kt(u)<.0059)continue;let p=!0;for(let g=-24;g<=24;g++)if(f+g>=0&&f+g<=t&&kt(c[f+g])>kt(u)){p=!1;break}if(!p)continue;let x={s:d.s,sign:_r(u),k:u,v:a[f]},m=o.at(-1);m&&m.sign===x.sign&&d.s-m.s<116?kt(m.k)<kt(u)&&(o[o.length-1]=x):o.push(x)}s.peaks=o,s.limit=f=>a[ut(Math.round(s.norm(f)/e),0,t)],s.turnAhead=(f,u=250)=>{for(let d of o)if(d.s>f-13&&d.s<f+u)return d;return null}}var uh=class{constructor(t,e=0,i=1,n=81){this.course=t;for(let r of t.roads)r.limit||x_(r);this.reset(e,i,n)}reset(t=this.selected,e=this.level,i=this.seed+197){let n=this.rng=_e(i);this.time=0,this.level=e,this.config=p_[e],this.selected=t,this.seed=i;let r=xi.filter(o=>o.id!==t);for(let o=r.length-1;o>0;o--){let a=Math.floor(n()*(o+1));[r[o],r[a]]=[r[a],r[o]]}this.grid=[xi[t],...r].map((o,a)=>g_(o,a,this.course,n)),this.player=this.grid[0],this.order=this.grid.slice().sort((o,a)=>a.total-o.total),this.events=[],this.go=!1,this.complete=!1,this.result=null,this.ghost=null,this.winOrder=[],this.firstChange=-999,this.frame=0,this.contactCount=0}signal(t,e,i={}){this.events.push({type:t,car:e,time:this.time,...i})}launch(t=1){if(!this.go){this.go=!0;for(let e of this.grid)e.burn=e.idx?1:t,e.rpm=.4+.42*e.burn,e.v=0}}project(t,e=!1,i=hi){if(t.flight){let u=this.course.roads[t.track.path],d=u.project(t.x,t.z,t.track.s);t.s=this.course.toMain(d),t.track=d,t.flight.fall||(t.total=t.flight.origin+t.s-(u.id?u.base(t.flight.edge):t.flight.edge));return}let{roads:n,main:r,cuts:o,L:a}=this.course,c=t.track,l=n[c.path].project(t.x,t.z,c.s);if(t.merge=!1,l.path){let u=n[l.path];if(l.s<123||l.s>u.L-123){let d=r.project(t.x,t.z,u.base(l.s),5);d.distance<d.wall+6&&(t.merge=!0),(l.s<.01||l.s>u.L-.01||d.wall-d.distance>l.wall-l.distance+.27)&&(l=d)}}else for(let u of o){if(l.s<u.start-10||l.s>u.end+10||Ue(kt(l.s-u.start),kt(l.s-u.end))>132)continue;let d=u.project(t.x,t.z,u.local(l.s),5);if(d.distance<d.wall+4&&(t.merge=!0),d.s>.25&&d.s<u.L-.25&&d.wall-d.distance>l.wall-l.distance+.29){l=d;break}}if(l.path===c.path&&n[l.path].gap?.voidAt(l.s)){Uu(this,t,c,l,e?0:i);return}if(!e&&l.path===c.path){let u=Vn(n[l.path],l.s);if(u&&c.s<u.lip&&l.s>=u.lip&&t.v*Ni(t.dir-l.yaw)>=u.speed){Uu(this,t,c,l,i,u);return}Hm(this,t,c,l)}let h=this.course.toMain(l),f=h-t.s;if(f<-a*.5&&(f+=a),f>a*.5&&(f-=a),t.s=h,t.total+=f,t.track=l,t.y=l.surface,l.path){let u=n[l.path];!t.finish&&l.s>98&&l.s<u.L-95&&t.cut!==u.id&&(t.cut=l.path,t.stats.cuts++,this.signal("cut",t,{name:u.name}))}else!t.merge&&t.cut&&(t.cut=0);e||this.wall(t)}wall(t){let e=t.track,i=_r(e.lat)||1;if(t.flight){let l=Pi(this.course.roads[e.path],t.flight.edge);if(l){if(t.flight.fall||e.s<l.end)return;let h=e.s<=l.end+l.catchLength?l.catcher:1.058;if(t.y>e.surface+h)return}}let n=Re(t.yaw-e.yaw),r=kt(Ni(n))*t.spec.width*.48+kt(yi(n))*t.spec.len*.476,o=kt(e.lat)+r-e.wall;if(o<=0)return;t.x+=i*e.tz*(o+.004),t.z-=i*e.tx*(o+.004),e.lat-=i*(o+.004);let a=Ni(t.dir-e.yaw)*t.v,c=yi(t.dir-e.yaw)*t.v*i;if(c>0){let l=c,h=_r(t.v)||1;a*=.994-.058*Se(c/8),c=-Ue(7.5,c*.26+.08);let f=fh(i*c*h,a*h);t.dir=e.yaw+f,t.v=h*Jm(a,c),t.yaw=e.yaw+ut(Re(t.yaw-e.yaw),f-.15,f+.15),t.turn=-i*Ue(.44,.026*l),t.steer*=.12,t.drift*=.33,t.touch=.135,t.wallSide=i,t.rebound+=Ue(.043,l*.003),t.wallCd<=0&&l>1.38&&(t.finish||t.stats.contacts++,this.signal("wall",t,{strength:l,side:i}),t.wallCd=.42)}}resetCar(t=this.player){let e=this.course.roads[t.track.path],i=Pi(e,t.flight?.edge??t.track.s),n=i&&(t.flight||i.voidAt(t.track.s,1.2)),r=n?i.runup:t.track.s;if(n){let a=t.flight?t.flight.origin-(e.id?e.base(t.flight.edge):t.flight.edge):t.total-t.s;t.s=e.id?e.base(r):r,t.total=a+t.s,t.targetLane=0,t.passHold=0,t.scanPath=-1}let o=e.sample(r,0);t.flight=t.landing=t.seaHit=null,t.boost=t.lever=!1,t.shift=t.skid=t.burn=t.off=t.slipTime=t.draft=0,t.x=o.x,t.y=o.y,t.z=o.z,t.dir=t.yaw=o.yaw,t.track=e.project(o.x,o.z,o.s),t.v=Ue(12,Kt(0,t.v*.6)),t.frontLift=t.rearLift=t.kerb=t.turn=t.slip=t.steer=t.drift=t.touch=t.rebound=t.stuck=t.wrong=t.roll=t.pitch=0,Ea(t),t.blink=1.45,this.signal("recover",t)}drive(t,e,i){if(t.isPlayer&&(t.lookingBack=e.back),t.flight){t.wallCd=Kt(0,t.wallCd-i),t.hitCd=Kt(0,t.hitCd-i),t.touch=Kt(0,t.touch-i),t.blink=Kt(0,t.blink-i),t.gas=Fe(t.gas,e.gas||0,12,i),t.brake=Fe(t.brake,e.stop||0,14,i),t.steer=Fe(t.steer,e.steer||0,7,i),t.shift=Kt(0,t.shift-i),ku(this,t,i);return}t.landing&&(t.landing.age+=i)>.84&&(t.landing=null);let n=t.track,r=t.spec,o=this.course.roads[n.path],a=t.v,c=kt(t.v),l=Re(t.dir-n.yaw);t.off=W(n.w+.04,n.wall-.35,kt(n.lat))*(t.merge?0:1);let h=kt(n.lat)+r.track-n.w,f=h>-.85&&h<2.1&&!n.path&&!t.merge&&kt(n.k)>.0042&&n.s>303&&n.s<this.course.L-481&&!this.course.inside(n.s,"tunnel")&&!this.course.inside(n.s,"bridge")&&!this.course.inside(n.s,"viaduct"),u=yi(t.yaw-n.yaw)*_r(n.lat),d=F=>f?W(-.08,.24,F)*(1-W(1.01,1.24,F)):0;t.frontLift=Fe(t.frontLift,d(h-r.axles[0]*u),27,i),t.rearLift=Fe(t.rearLift,d(h-r.axles[1]*u),27,i),t.kerb=(t.frontLift+t.rearLift)*.5,Bm(t,o,c,i)&&(t.strike.time=this.time,this.signal("splash",t,t.strike));let p=n.path===1&&!t.merge?.12:0,x=(1-p-.45*t.off)*(1-t.hydro),m=o.limit(n.s+c*.23),g=t.isPlayer&&!t.finish,y=e.gas>.1&&e.stop>.1,A=e.stop||0,_=e.gas||0,M=e.steer||0;g&&this.config.brake>0&&_&&c>m*.985&&!e.drift&&!e.nitro&&(A=Kt(A,Se((c-m*.95)*.145)*this.config.brake),_*=1-Se(A*2));let b=(r.grip*(.935+.07*W(13,58,c))+Ue(.95,kt(n.bank)*17))*x,S=Kt(.001,Ue(c*.184,1.39,b*1.073/Kt(6,c)));if(g&&c>8&&kt(l)<1.46&&!e.drift&&!e.freeSteer){let F=-l*1.8-n.lat*.043,te=this.config.guide,Nt=Se(1-kt(M))*te*(t.merge?.27:1);M+=ut((n.k*c+F)/S,-1,1)*Nt}let T=g&&!e.freeSteer&&!e.drift&&t.slipTime<=0&&kt(e.steer)>.01,w=T&&y&&t.v>0,v=T?8.2*(e.sensitivity??1)*(w?1.32:1.08):8.2;t.steer=Fe(t.steer,ut(M,-1,1),(kt(M)<.13?12.3:v)*r.response,i),t.gas=Fe(t.gas,_,14,i),t.brake=Fe(t.brake,A,20,i),e.drift&&!t.lever&&c>2&&this.signal("lever",t),t.lever=!!e.drift;let E=e.drift&&c>11&&kt(t.steer)>.08;t.slipTime=E?.26:Kt(0,t.slipTime-i);let D=t.slipTime>0&&c>8;t.drift=Fe(t.drift,D?1:0,D?6:4.7,i);let P=t.drift*r.slide,I=t.steer*S*(1+.4*P);t.v<0&&(I*=-1),t.turn=c<.05?0:Fe(t.turn,I,w?t.turn*M<0?19:13.6:10.5,i);let k=b*(1+.24*P),z=ut(t.turn,-k/Kt(1,c),k/Kt(1,c));t.dir=Re(t.dir+z*i);let Z=t.steer*W(5,21,c)*(.047+P*.607+t.off*.066+t.hydro*.206);t.v<0&&(Z=0);let V=Re(t.yaw-t.dir);t.slip=Q(V,Z,1-Math.exp(-i*(D?6.8:9.7))),t.yaw=Re(t.dir+t.slip),t.roll=Fe(t.roll,ut(z*c*.00255,-.069,.069),6.7,i),t.skid=Se(kt(t.slip)*2.17+(e.drift?.3:0)+Kt(0,t.brake-.816)*W(19,41,c)+t.burn*.89),!t.finish&&kt(t.slip)>.184&&(t.stats.drift+=c*i),t.burn=Kt(0,t.burn-i*1.32),t.rebound=Fe(t.rebound,0,11,i);let O=0;for(let F of this.grid)if(F!==t&&F.v>17&&!F.finish){let te=F.x-t.x,Nt=F.z-t.z,St=te*yi(t.dir)-Nt*Ni(t.dir),Ct=te*Ni(t.dir)+Nt*yi(t.dir);St>2&&St<39&&kt(Ct)<3.36&&kt(t.y-F.y)<5&&(O=Kt(O,(1-W(14,39,St))*(1-W(.82,3.36,kt(Ct)))))}t.draft=Fe(t.draft,O,3.5,i);let G=Pi(o,n.s),ot=(o.bay&&kt(n.lat)<3.9&&o.strips.some(([F,te])=>n.s>=F&&n.s<=te)||G&&n.s>=G.padStart&&n.s<=G.padEnd&&kt(n.lat)<=G.padWidth)&&kt(l)<.4&&e.gas>.2&&!e.stop&&!e.drift,gt=(!!ot||!!e.nitro&&t.nitro>.007)&&t.v>6&&t.gas>.22&&A<.22&&!t.lever;gt&&!t.boost&&this.signal("boost",t),t.boost=gt,gt&&!ot?(t.nitro=Kt(0,t.nitro-i*.246),t.stats.nitro+=i):e.nitro||(t.nitro=Ue(1,t.nitro+i*(t.drift*.143+t.draft*.094+.004*W(15,55,c))));let Wt=.211+.0095*c+c*c*.00101,qt=r.accel*(1-.38*W(12,73,c))*(1-.89*W(r.max*.86,r.max*1.11,c)),et=0;t.shift=Kt(0,t.shift-i),y?(et=-_r(t.v)*r.braking*A*x,t.revWait=.36):A>.1&&t.v>1?(et=-r.braking*A*x,t.revWait=.36):A>.1&&_<.1&&t.v<=1?(t.revWait=Kt(0,(t.revWait||0)-i),t.revWait>0?t.v=0:et=t.v>-13?-6.8*A:0):t.v<-.2&&_>.05?et=r.braking*_:(t.revWait=0,et=_*qt*(t.shift>0?.32:1)*x,t.v>0&&(et+=t.draft*1.4),gt&&(et+=(ot?18.6:13.4)*(1-t.hydro))),(c>.22||_>.2||A>.2)&&(et-=9.81*n.grade*Ni(l));let ht=Wt+kt(t.steer)**2*.83+t.off*(3.1+c*.11)+p*7.3+P*1.7,ft=t.pool*Ue(10,.00205*c*c)+.15*t.wet*W(5,27,c),Rt=ht+ft+(e.drift?6.85:0)+(!_&&!A?.84:0),At=t.v+et*i;t.v=_r(At)*Kt(0,kt(At)-Rt*i),y&&(c<.08||a*t.v<=0)&&(t.v=0),e.drift&&c<.2&&(t.v=0),t.v<0&&(t.v=Kt(-13,t.v));let Tt=o.bay?14*W(90,200,n.s)*(1-W(365,514,n.s)):0;t.v>r.max+11+Tt&&(t.v=r.max+11+Tt),t.pitch=Fe(t.pitch,ut((t.v-a)*.002/i,-.047,.04),7.45,i);let $t=t.gear;t.shift===0&&(t.gear<7&&c>r.max*Ou[$t-1]*.985?t.gear++:$t>1&&c<r.max*Ou[$t-2]*.825&&t.gear--),t.gear!==$t&&(t.shift=.083,t.pitch-=.009,t.gear>$t&&this.signal("shift",t)),t.rpm=Fe(t.rpm,ut(c/(r.max*Ou[t.gear-1])+t.drift*.087,.113+t.gas*.18+t.burn*.31,1.035),17,i),t.x+=yi(t.dir)*t.v*i,t.z-=Ni(t.dir)*t.v*i,t.finish||(t.stats.speed=Kt(t.stats.speed,t.v)),t.wallCd=Kt(0,t.wallCd-i),t.hitCd=Kt(0,t.hitCd-i),t.touch=Kt(0,t.touch-i),t.blink=Kt(0,t.blink-i),t.wrong=Ni(l)*t.v<-2?t.wrong+i:Kt(0,t.wrong-i*4),t.stuck=c<1.25&&_>.1&&A<=.1&&!e.drift?t.stuck+i:0,this.project(t,!1,i),!t.finish&&(t.stuck>2.6||!g&&t.wrong>1.5)&&this.resetCar(t)}collide(t,e){if(t.blink>0||e.blink>0||t.finish||e.finish||t.flight?.fall||e.flight?.fall||kt(t.y-e.y)>(t.flight||e.flight?1.17:2.1))return;let i=e.x-t.x,n=e.z-t.z;if(i*i+n*n>29)return;let r=yi(t.yaw),o=-Ni(t.yaw),a=yi(e.yaw),c=-Ni(e.yaw),l=999,h=0,f=1;for(let[y,A]of[[r,o],[-o,r],[a,c],[-c,a]]){let _=kt(y*r+A*o)*t.spec.len*.478+kt(A*r-y*o)*t.spec.width*.484,M=kt(y*a+A*c)*e.spec.len*.478+kt(A*a-y*c)*e.spec.width*.484,b=i*y+n*A,S=_+M-kt(b);if(S<=0)return;S<l&&(h=y*(b<0?-1:1),f=A*(b<0?-1:1),l=S)}let u=t.spec.mass,d=e.spec.mass,p=d/(u+d);l+=.015,t.x-=h*l*p,t.z-=f*l*p,e.x+=h*l*(1-p),e.z+=f*l*(1-p);let x=yi(t.dir)*t.v-yi(e.dir)*e.v,m=-Ni(t.dir)*t.v+Ni(e.dir)*e.v,g=x*h+m*f;if(g>0){let b=function(S,T){let w=yi(S.dir)*S.v+_*T,v=-Ni(S.dir)*S.v+M*T,E=fh(w,-v),D=Ni(E-S.dir)>0;S.v=Jm(w,v)*(D?1:-1),S.dir=Re(S.dir+ut(Re(E-S.dir+(D?0:d_)),-.54,.54)),S.yaw=Re(S.yaw+ut((_*Ni(S.yaw)+M*yi(S.yaw))*T*.007,-.12,.12)),S.rebound+=Ue(.032,.002*g)},y=g*1.25,A=ut(x*f-m*h,-.14*y,.14*y),_=h*y+f*A,M=f*y-h*A;b(t,-p),b(e,1-p),Kt(t.hitCd,e.hitCd)<=0&&g>1&&(t.stats.contacts++,e.stats.contacts++,this.contactCount++,this.signal("contact",t,{other:e,strength:g}),t.hitCd=e.hitCd=.29)}this.project(t,!0),this.project(e,!0),this.wall(t),this.wall(e)}line(t,e,i=0){let{roads:n,main:r}=this.course,o=t.track,a=n[o.path],c=o.s+e,l=t.plan?n[t.plan]:null;o.path&&c>a.L?(c=a.end+c-a.L,a=r,l=null):!o.path&&l&&c>=l.start&&o.s<l.start+90&&(a=l,c=c-l.start);let h=a.sample(c),f=i;if(a.id)f=ut(o.path?f:t.cutLane,-2.63,2.63);else{l&&c>l.start-140&&c<l.start&&(f=Q(f,8.55*l.side+t.cutLane,W(l.start-135,l.start,c)));for(let u of this.course.cuts)if(t.lastBranch===u.id&&c>u.end-83&&c<u.end+100){let d=t.joined??8.55*u.side+(t.exitLane??t.cutLane??0);f=Q(d,f,W(t.joinAt??u.end-9,u.end+97,c))}}return f=ut(f,-h.w+1.3,h.w-1.3),h.x-=h.tz*f,h.z+=h.tx*f,h.limit=a.limit(c),h.path=a.id,h}planWater(t,e,i,n,r){let o=t.track,a=o.s+i,c=e.wetAt(a+13)||e.wetAt(a-3)||e.wetAt(a+35);if(!c)return t.scanPath=-1,n;if(this.time>=t.scanAt||t.scanPath!==e.id){t.scanAt=this.time+.124;let h=e.id?2.38:Math.min(o.w-2.3,6.8),f=h/3,u=t.probe,d=t.spec.track,p=t.scanPath===e.id?t.waterLine:t.targetLane,x=1/0,m=n;for(let g=-3;g<=3;g++){let y=g*f;if(Math.abs(y-o.lat)>(e.id?1.68:4.4))continue;let A=0;for(let M=0;M<=4;M++){let b=a-6+M*10,S=M===0?.16:M===1?.3:M===2?.26:M===3?.18:.1;yr(c,b,y-d,u);let T=u[1]+.18*u[0];yr(c,b,y+d,u),A+=S*(T+u[1]+.18*u[0])*.5}let _=A*r.wet+.021*(y-n)**2+.029*Math.abs(y-p)+.012*Math.abs(y-o.lat);_<x&&(x=_,m=y)}t.waterLine=m,t.scanPath=e.id}let l=W(c.from-36,c.from+3,a)*(1-W(c.to-24,c.to+6,a));return Q(n,t.waterLine,l*(this.level===2?.87:.67))}coolDown(t,e){let i=Kt(0,t.v),n=this.time-t.finish,r=t.track,o=this.course.roads[r.path],a=ut(9+i*.52,12,42),c=ut(t.runLane,-r.w+2.4,r.w-2.4),l=o.sample(r.s+a,c),h=Re(fh(l.x-t.x,t.z-l.z)-t.dir),f=Ue(Kt(2,i)*.184,1.39,t.spec.grip*1.057*(1-t.hydro)/Kt(6,i)),u=ut(2*Kt(4,i)*yi(h)/(a*f),-1,1),d=Pi(o,r.s),x=d&&r.s>d.runup&&r.s<d.lip?d.pace:Ue(30,o.limit(r.s+i*.49)*.79),m=Kt(x,t.lineSpeed-6.3*n),g=0;for(let _ of this.winOrder){if(_===t)continue;let M=_.total-t.total,b=kt(_.track.lat-r.lat);if(M<=0||M>=32||b>=3.25)continue;m=Ue(m,Kt(10,_.v+(M-10)*.9));let S=M-(t.spec.len+_.spec.len)*.5-.48,T=Kt(0,i-_.v),w=T*T/(2*Kt(.13,S)),v=Se((7-S)*.25),E=(w+v*(T*1.94+Kt(0,2-S)*2.9+_.brake*_.spec.braking*.48))/t.spec.braking;g=Kt(g,(1-W(2.14,3.25,b))*Se(E))}let y=W(0,.83,n);return{gas:g>.04?0:Q(t.lineGas,Se((m-i)*.18+.137),y),stop:i<2?0:Kt(g,Q(t.lineBrake,ut((i-m)*.066,0,.46),y)),steer:u,freeSteer:!0}}computer(t,e,i=null){if(t.flight)return{gas:1,steer:0,freeSteer:!0};if(this.time<t.relax)return $m;if(t.finish)return this.coolDown(t,e);let n=this.config,r=Kt(0,t.v),o=t.track,a=t.s,c=m_[t.spec.id],l=this.level>0;if(!o.path&&t.lastBranch){let xt=this.course.roads[t.lastBranch].end;a>xt+115?t.lastBranch=0:t.joined===void 0&&(t.joined=ut(o.lat,-9.8,9.8),t.joinAt=Ue(xt,a),t.targetLane=o.lat,t.passHold=0)}if(!o.path)for(let xt of this.course.cuts){let U=t.lastBranch&&a<=this.course.roads[t.lastBranch].end+5;if(xt.bay){a>xt.start-235&&a<xt.start-88&&t.choice!==t.lap*10+xt.id&&!t.lastBranch&&(t.choice=t.lap*10+xt.id,(t.forceBay??(!t.isPlayer&&t.idx===1+(this.seed+t.lap)%4))&&!t.finish&&(t.plan=xt.id,t.cutLane=-1.4)),t.plan===xt.id&&a>xt.start+94&&(t.plan=0);continue}if(!U&&a>xt.start-255&&a<xt.start-131&&t.choice!==t.lap*10+xt.id){t.choice=t.lap*10+xt.id,t.cutLane=(t.track.lat>1?1:-1)*1.71;let C=this.grid.some(J=>J!==t&&!J.finish&&J.plan===xt.id&&kt(J.total-t.total)<14&&J.cutLane===t.cutLane),Y=n.branch+c.fork+.05*(t.lap-2)-(C?.33:0);t.plan=this.rng()<Y?xt.id:0,t.forceCuts!==void 0&&(t.plan=t.forceCuts?xt.id:0)}t.plan===xt.id&&a>xt.start+94&&(t.plan=0),t.plan===xt.id&&!t.forceCuts&&a>xt.start-181&&a<xt.start-102&&this.grid.some(C=>C!==t&&!C.finish&&!C.blink&&C.plan!==xt.id&&C.track.path===0&&kt(C.total-t.total)<8.5&&C.track.lat>o.lat+1.1&&C.track.lat<9)&&(t.plan=0)}o.path&&(t.lastBranch!==o.path&&(t.targetLane=o.lat,t.cutLane??=o.lat>0?1.72:-1.72,t.joined=t.joinAt=t.exitLane=void 0,t.passHold=0),t.plan=o.path,t.lastBranch=o.path);let h=(i??n.pace)*t.personal,f=(t.aggression-.915)*.102,u=(i??n.corner)*(l?c.apex+f:.985)*Ao(t.spec.grip/18.65),d=ut(9+r*.445,10,38),p=[.06,-3.91,3.9,-1.51,1.62][t.idx],x=o.path?3.146:Ue(8.24,o.w-2.16),m=this.course.roads[o.path],g=m.get(Math.floor((o.s+d)/m.ds)).k,y=m.get(Math.floor((o.s+d+r*1.13)/m.ds)).k,A=l?ut(y*211,-2.46,2.46)*(1-W(.002,.008,kt(g))):0,_=1-(l?.49:0)*W(.002,.008,kt(g)),M=o.path?t.cutLane:p*_+yi(t.seed+a*.00347)*.79+ut(g*203,-3.31,3.31)-A,b=1/0,S=null,T=0,w=0,v=-x,E=x,D=1e3,P=o.lat,I=r*yi(t.dir-o.yaw),k=t.plan?this.course.roads[t.plan]:null,z=k&&!o.path&&a>k.start-178&&a<k.start+97,Z=o.path&&m.L-o.s<106,V=!o.path&&(a>2605&&a<2867||a>6508&&a<6840);z&&(M=Q(M,6.94*k.side+t.cutLane*.59,W(k.start-190,k.start-71,a))),Z&&(t.exitLane===void 0&&(t.exitLane=ut(o.lat,-2.33,2.33)),M=t.exitLane);for(let xt of this.grid){if(t===xt||xt.blink>0||xt.finish||xt.flight?.fall)continue;let U=xt.x-t.x,C=xt.z-t.z;if(U*U+C*C>68**2||kt(t.y-xt.y)>4.5)continue;let Y=o.path===xt.track.path,J=U*o.tx+C*o.tz,at=-U*o.tz+C*o.tx;if(Y&&kt(xt.track.s-o.s)<76&&(J=xt.track.s-o.s,at=xt.track.lat-P),J<-19||kt(at)>16||Ni(xt.dir-t.dir)<.52)continue;let st=xt.v*yi(xt.dir-xt.track.yaw),Ut=r-xt.v,yt=ut(18+Ut*1.59,15,49),Bt=P+at+(Y?ut(st*.313,-1.48,1.48):0);J>0&&J<b&&kt(at)<3.46&&(S=xt,T=Bt,b=J);let Ot=kt(at);if(J>1.6&&Ot<4.4&&J<yt){let jt=5.69+r*.067,Vt=kt(at+(st-I)*.372);(Ot<2.61||Vt<2.87)&&J<jt+Kt(0,Ut)*1.06+2.61&&(D=Ue(D,Kt(0,xt.v+(J-jt)*.87)))}if(z&&J>1.13&&J<24&&xt.plan===t.plan&&kt((xt.cutLane||0)-t.cutLane)<2.8&&(D=Ue(D,Kt(13,xt.v+(J-9.86)*.646))),J>yt||J<-16||Ot<1.14&&kt(J)>5.03)continue;let dt=kt(J)<9.48||J>0&&Ut>0&&J<6.67+Ut*1.37||J<0&&Ut<0&&-J<6.67-Ut*.84,Mt=(o.path?3.22:V?4.21:3.81)*(dt?1:.884);(at>0&&J<13.51||at>0&&dt)&&(E=Ue(E,Bt-Mt)),(at<=0&&J<13.51||at<=0&&dt)&&(v=Kt(v,Bt+Mt)),kt(J)<15.16&&w++}if(t.passHold=Kt(0,(t.passHold||0)-e),S&&b<ut(17+(r-S.v)*2.05,13,49)&&!z&&!Z&&kt(T-P)<3.34){let xt=o.path?3.22:3.956;if(t.passHold<=0){let U=T-xt,C=T+xt,Y=J=>kt(J-P)+kt(J-M)*.48+kt(J-t.targetLane)*.46+5.6*kt(J-ut(J,v,E));t.passSide=Y(U)<Y(C)?-1:1,t.passHold=1.48}t.passTarget=ut(T+xt*t.passSide,-x,x),t.passHold=Kt(t.passHold,.657)}t.passHold>0&&t.passTarget!==void 0&&!z&&!Z?M=t.passTarget:l&&S&&!z&&!o.path&&b>19&&b<39&&kt(g)<.003&&(M=Q(M,T,c.tow*W(19,27,b)*(1-W(33,39,b)))),l&&!z&&!t.merge&&!w&&t.passHold<=0&&b>20&&kt(g)<.013&&(M=this.planWater(t,m,d,M,c)),w&&(M=Q(M,t.targetLane,.293),z||(M=Q(M,P,V?.74:o.path?.47:.317)));let O=Pi(m,o.s),G=Vn(m,o.s);if(G&&o.s<G.lip&&!z&&!Z){let xt=W(G.start-42,G.lip-16,o.s),U=m.id===1&&!w?1.95:ut(t.targetLane,-1.8,1.8);M=Q(M,U,xt)}if(!o.path&&!z&&l&&!w&&t.nitro<.94&&a>3180&&a<3516){let xt=ms.find(U=>U.s>=a);xt&&(M=Q(M,xt.x,W(118,55,xt.s-a)))}let ct=O&&o.s>O.runup&&o.s<O.lip;if(ct){let xt=W(O.lip-116,O.lip-54,o.s);M=Q(M,ut(t.targetLane,o.path?-1.25:-3,o.path?1.25:3),xt)}v<=E?M=ut(M,v,E):M=ut((v+E)*.5,-x,x),t.targetLane=Fe(t.targetLane,ut(M,-x,x),w?3.47:2.03,e),Z&&(t.exitLane=Fe(t.exitLane,ut(t.targetLane,-2.33,2.33),4,e));let ot=this.line(t,d,t.targetLane),gt=Re(fh(ot.x-t.x,t.z-ot.z)-t.dir),Wt=2*Kt(r,4)*yi(gt)/d,qt=Ue(Kt(2,r)*.184,1.39,t.spec.grip*1.057*(1-t.hydro)/Kt(6,r)),et=Wt/qt;kt(gt)>1.32&&(et=_r(gt));let ht=.991+.012*yi(a*.032+t.seed),ft=Ue(t.spec.max*h,o.path&&o.path===1?53:125),Rt=m;Rt.bay&&o.s>90&&o.s<395&&(ft+=16);let At=(l?c.lead*20.7/t.spec.braking:.29)+(w?.066:0),Tt=Rt.limit(o.s+r*At),$t=w?W(.001,.009,Kt(kt(g),kt(y)))*(V?.079:.032):0,F=o.path===2?W(138,196,o.s)*(1-W(271,336,o.s))*.06:0;if(ft=Ue(ft,Tt*u*ht*(1-$t-F)),t.plan&&!o.path&&a>this.course.roads[t.plan].start-180){let xt=this.course.roads[t.plan],U=Kt(0,xt.start-a);ft=Ue(ft,Ao((xt.limit(7)*u)**2+2*U*14.6),Ao(42**2+2*U*15))}if(o.path){let xt=Rt.L-o.s;xt<165&&(ft=Ue(ft,Ao((this.course.main.limit(Rt.end)*u)**2+2*xt*14)))}ct&&(!o.path||o.s>O.lip-112)&&(ft=Kt(ft,O.pace)),ft=Ue(ft,D),kt(gt)>.57&&(ft*=.75),t.off>.2&&(ft=Ue(ft,35));let te=a>this.course.L-415&&a<this.course.L-12,Nt=ct&&o.s>O.lip-112,St=Nt&&o.s>O.lip-12||t.landing&&t.landing.age<.19,Ct=te?t.lap===Km?.008:.022:Nt&&r<O.pace?.045:c.reserve,Yt=Rt.limit(o.s+r*.97),It=l&&!St&&!z&&r>21&&D>r+5&&b>14&&kt(et)<.47&&t.pool<.37;t.willBoost=It&&(t.willBoost?t.nitro>.018&&ft>r+3&&Yt>r+3:t.nitro>Ct&&ft>r+(te?4:9)&&Yt>r+10);let ne=t.willBoost;return{gas:Se((ft-r)*.39+(l?.39:.31)),stop:Se((r-ft-.7)*.32),steer:ut(et,-1,1),nitro:ne,freeSteer:!0}}checkLap(t,e,i){if(!(t.finish||t.flight)&&(t.total>=0&&(t.entered=!0),t.total>=t.lap*this.course.L)){let n=this.time-i*Se((t.total-t.lap*this.course.L)/Kt(1e-9,t.total-e)),r=n-t.lapStart;if(t.lapTimes.push(r),t.lapStart=n,t.lap===Km){t.finish=n,t.lineSpeed=t.v,t.lineGas=t.gas,t.lineBrake=t.brake;let o=[0,-3.65,3.65,-7.3,7.3];t.runLane=o.filter(a=>!this.winOrder.some(c=>c.runLane===a)).sort((a,c)=>kt(a-t.track.lat)-kt(c-t.track.lat))[0],this.winOrder.push(t),this.signal("finish",t,{time:n}),t.isPlayer&&(this.complete=!0)}else t.lap++,t.nitro=Ue(1,t.nitro+.29),this.signal("lap",t,{lap:t.lap,split:r})}}tick(t=$m,e=hi){if(!this.go)return;this.frame++,this.time+=e;let i=this.grid.map(n=>n.isPlayer&&!n.finish?typeof t=="function"?t(n):t:this.computer(n,e));for(let n=0;n<this.grid.length;n++){let r=this.grid[n];r.lastTotal=r.total,this.drive(r,i[n],e)}for(let n=0;n<5;n++)for(let r=0;r<n;r++)this.collide(this.grid[r],this.grid[n]);for(let n of this.grid)this.checkLap(n,n.lastTotal,e);this.winOrder.length>1&&this.winOrder.sort((n,r)=>n.finish-r.finish||n.position-r.position),this.order.sort((n,r)=>n.finish||r.finish?(n.finish||1/0)-(r.finish||1/0):r.total-n.total);for(let n=0;n<this.order.length;n++){let r=this.order[n];r.position>n+1&&this.time>1&&r.isPlayer&&!r.finish&&(r.stats.passes+=r.position-n-1,this.time-this.firstChange>1.4&&(this.signal("pass",r,{rank:n+1}),this.firstChange=this.time)),r.position=n+1}if(this.ghost?.tick(this),this.complete&&!this.result){let n=this.player;this.result=Object.freeze({time:n.finish,position:n.position,laps:Object.freeze([...n.lapTimes]),stats:Object.freeze({...n.stats})})}}};function t0(s){if(!s.renderer.extensions.has("WEBGL_multi_draw"))return;let t=new Map,e=s.m,i=new Set([e.solid,e.flat,e.tree,e.field,e.road,e.wall,e.stripe,e.sign]),n=o=>o.scale.x===1&&o.scale.y===1&&o.scale.z===1&&o.position.lengthSq()===0&&Math.abs(o.quaternion.w)===1;function r(o,a){let c=o.material,l=o.geometry;if(!i.has(c)||!o.isMesh||!o.visible||!n(o)||c.transparent||o.isInstancedMesh||!l.index||!l.boundingSphere||l.groups.length||o.renderOrder)return;let h=c.id*4+Number(o.castShadow)+2*Number(o.receiveShadow),f=t.get(h);f||t.set(h,f=[]),f.push({o,cell:a})}for(let o of s.scene.children)o.material===e.field&&r(o,null);for(let o of s.detail)if(!(o.animate||o.jet||!n(o.g)))for(let a of o.g.children)r(a,o);for(let o of t.values()){if(o.length<24)continue;let a=o[0].o,c=o.reduce((f,u)=>f+u.o.geometry.attributes.position.count,0),l=o.reduce((f,u)=>f+u.o.geometry.index.count,0),h=new aa(o.length,c,l,a.material);h.sortObjects=!1,h.frustumCulled=!1,h.castShadow=a.castShadow,h.receiveShadow=a.receiveShadow,h.matrixAutoUpdate=!1,h.matrixWorldAutoUpdate=!1;for(let{o:f,cell:u}of o){let d=f.geometry,p=h.addGeometry(d),x=h.addInstance(p),m=h.getGeometryRangeAt(p),g=new je;g.setIndex(h.geometry.index);for(let[y,A]of Object.entries(h.geometry.attributes))g.setAttribute(y,A);g.setDrawRange(m.start,m.count),g.boundingSphere=d.boundingSphere,f.geometry=g,f.layers.disable(0),u&&(u.batches??=[]).push({batch:h,instance:x})}s.scene.add(h)}}function e0(s,t){if(s.g.visible!==t&&(s.g.visible=t,s.batches))for(let{batch:e,instance:i}of s.batches)e.setVisibleAt(i,t)}function i0(s){let t=s==="light",e=new Bi(null,t?768:1024,t?1024:512,pi,Ii);return e.mapping=t?ur:fo,e.colorSpace=os,e.minFilter=e.magFilter=Qe,e.generateMipmaps=!1,e.flipY=!t,e}function Fu(s,t,e){let{width:i,height:n}=s.image,r=e==="light"?12:3,o=Uint16Array.from({length:256},(c,l)=>ro.toHalfFloat((2**(l*7/255)-1)/r)),a=new Uint16Array(i*n*4);if(t){if(i!==t.width||n!==t.height)throw Error("Unexpected "+e+" resolution");let c=document.createElement("canvas");c.width=i,c.height=n;let l=c.getContext("2d",{willReadFrequently:!0});l.drawImage(t,0,0);let h=l.getImageData(0,0,i,n).data;for(let f=0;f<h.length;f+=4)a[f]=o[h[f]],a[f+1]=o[h[f+1]],a[f+2]=o[h[f+2]],a[f+3]=15360;c.width=c.height=1}else{let l=Uint16Array.from(e==="light"?[.62,.68,.79,1]:[1.18,1.58,2.16,1],ro.toHalfFloat);a.set(l);for(let h=4;h<a.length;h*=2)a.copyWithin(h,0,h)}s.image.data=a,s.needsUpdate=!0}var xe=Math.PI*2;function La(s){return[s.x,s.y,s.z]}function n0(s){return new B(...s)}var Ee=(s,t)=>[s[0]+t[0],s[1]+t[1],s[2]+t[2]],Ia=(s,t)=>[s[0]-t[0],s[1]-t[1],s[2]-t[2]],Hi=(s,t)=>[s[0]*t,s[1]*t,s[2]*t],Gi=(s,t,e)=>s.map((i,n)=>Q(i,t[n],e)),Ra=(s,t)=>[s[1]*t[2]-s[2]*t[1],s[2]*t[0]-s[0]*t[2],s[0]*t[1]-s[1]*t[0]],Ar=s=>Hi(s,1/(Math.hypot(...s)||1)),Bu=s=>typeof s=="number"||typeof s=="string"?new Zt(s).toArray():s,Bs=[1,1,1];function Gn(s,t,e=1){let i=s.length-1,n=0;for(;n<i-1&&s[n+1][0]<t;)n++;let r=s[n],o=s[n+1],a=s[Math.max(0,n-1)],c=s[Math.min(n+2,i)],l=o[0]-r[0],h=ut((t-r[0])/l,0,1),f=(o[e]-a[e])/(o[0]-a[0]),u=(c[e]-r[e])/(c[0]-r[0]);return Q(r[e],o[e],h*h*(3-2*h))+l*h*(1-h)*(f*(1-h)-u*h)}var Xt=(s,t)=>Array.from({length:s},(e,i)=>t(i/(s-1),i));function Vu(s,t=20,e=!1){return new lr(s.map(n0),e).getPoints(t).map(La)}function ei(s,t,e,i=!0){let n=document.createElement("canvas");n.width=s,n.height=t;let r=n.getContext("2d");e(r,s,t);let o=new ha(n);return i&&(o.colorSpace=oi),o.anisotropy=4,o}function Mo(s){return ei(128,128,(t,e,i)=>{let n=t.createRadialGradient(64,64,0,64,64,64);for(let[r,o]of s)n.addColorStop(r,"rgba(255,255,255,"+o+")");t.fillStyle=n,t.fillRect(0,0,e,i)})}var zu=new Map;function dh(s){if(typeof s!="number")return Bu(s);let t=zu.get(s);return t||(t=Bu(s),zu.size<1024&&zu.set(s,t)),t}function y_(s){let t=new je,e=new Float32Array(s.p),i=e.length>65535*3?new Uint32Array(s.i):new Uint16Array(s.i),n=new Float32Array(e.length),r=1/0,o=1/0,a=1/0,c=-1/0,l=-1/0,h=-1/0;for(let x=0;x<i.length;x+=3){let m=i[x]*3,g=i[x+1]*3,y=i[x+2]*3,A=e[m]-e[g],_=e[m+1]-e[g+1],M=e[m+2]-e[g+2],b=e[y]-e[g],S=e[y+1]-e[g+1],T=e[y+2]-e[g+2],w=S*M-T*_,v=T*A-b*M,E=b*_-S*A;n[m]+=w,n[m+1]+=v,n[m+2]+=E,n[g]+=w,n[g+1]+=v,n[g+2]+=E,n[y]+=w,n[y+1]+=v,n[y+2]+=E}for(let x=0;x<e.length;x+=3){let m=n[x],g=n[x+1],y=n[x+2],A=1/(Math.sqrt(m*m+g*g+y*y)||1);n[x]=m*A,n[x+1]=g*A,n[x+2]=y*A;let _=e[x],M=e[x+1],b=e[x+2];r=Math.min(r,_),c=Math.max(c,_),o=Math.min(o,M),l=Math.max(l,M),a=Math.min(a,b),h=Math.max(h,b)}let f=(r+c)*.5,u=(o+l)*.5,d=(a+h)*.5,p=0;for(let x=0;x<e.length;x+=3){let m=e[x]-f,g=e[x+1]-u,y=e[x+2]-d;p=Math.max(p,m*m+g*g+y*y)}return t.boundingSphere=new Ke(new B(f,u,d),Math.sqrt(p)),t.setIndex(new Ve(i,1)),t.setAttribute("normal",new Ve(n,3)),t.setAttribute("position",new Ve(e,3)),t}var v_=[[4,5,6,7],[1,0,3,2],[5,1,2,6],[0,4,7,3],[7,6,2,3],[0,1,5,4]],Gt=class{constructor(){this.groups=new Map}group(t){let e=this.groups.get(t);return e||(e={p:[],c:[],u:[],i:[]},this.groups.set(t,e)),e}grid(t,e,i,n,r=Bs,o=!1){let a=this.group(t),c=a.p.length/3,l=typeof r=="function"?null:dh(r);for(let h=0;h<=i;h++)for(let f=0;f<=e;f++){let u=f/e,d=h/i,p=n(u,d,f,h),x=l||dh(r(u,d,f,h));if(a.p.push(p[0],p[1],p[2]),a.c.push(x[0],x[1],x[2]),a.u.push(p[3]??u,p[4]??d),h<i&&f<e){let m=c+h*(e+1)+f,g=m+1,y=m+e+1,A=y+1;o?a.i.push(m,y,g,g,y,A):a.i.push(m,g,y,g,A,y)}}}quad(t,e,i,n,r,o=Bs,a=null,c=!1){let l=this.group(t),h=l.p.length/3,f=dh(o);l.p.push(e[0],e[1],e[2],i[0],i[1],i[2],n[0],n[1],n[2],r[0],r[1],r[2]),f.length===4&&Array.isArray(f[0])?l.c.push(...f[0],...f[1],...f[2],...f[3]):l.c.push(f[0],f[1],f[2],f[0],f[1],f[2],f[0],f[1],f[2],f[0],f[1],f[2]),a?l.u.push(...a):l.u.push(0,0,1,0,1,1,0,1),c?l.i.push(h,h+2,h+1,h,h+3,h+2):l.i.push(h,h+1,h+2,h,h+2,h+3)}tri(t,e,i,n,r=Bs){let o=this.group(t),a=o.p.length/3,c=Bu(r);o.p.push(...e,...i,...n),o.c.push(...c,...c,...c),o.u.push(0,0,1,0,.5,1),o.i.push(a,a+1,a+2)}face(t,e,i=Bs){for(let n=1;n<e.length-1;n++)this.tri(t,e[0],e[n],e[n+1],i)}box(t,e,i,n=Bs,r=0,o=0,a=0){let c,l,h;if(Array.isArray(r))[c,l,h]=r;else if(o||a){let p=new hn(o,r,a,"YXZ");[c,l,h]=[[1,0,0],[0,1,0],[0,0,1]].map(x=>La(n0(x).applyEuler(p)))}else{let p=Math.cos(r),x=Math.sin(r);c=[p,0,-x],l=[0,1,0],h=[x,0,p]}c=Hi(c,i[0]*.5),l=Hi(l,i[1]*.5),h=Hi(h,i[2]*.5);let f=(p,x,m)=>[e[0]+c[0]*p+l[0]*x+h[0]*m,e[1]+c[1]*p+l[1]*x+h[1]*m,e[2]+c[2]*p+l[2]*x+h[2]*m],u=[f(-1,-1,-1),f(1,-1,-1),f(1,1,-1),f(-1,1,-1),f(-1,-1,1),f(1,-1,1),f(1,1,1),f(-1,1,1)],d=dh(n);for(let p of v_)this.quad(t,u[p[0]],u[p[1]],u[p[2]],u[p[3]],d)}beam(t,e,i,n,r,o=Bs,a=[0,1,0]){let c=Ia(i,e),l=Ar(c);Math.abs(l[1])>.999&&(a=[0,0,1]);let h=Ar(Ra(a,l)),f=Ra(l,h);this.box(t,Gi(e,i,.5),[n,r,Math.hypot(...c)],o,[h,f,l])}tube(t,e,i,n=Bs,r=7,o=!1){let a=Ar(Ia(e[1],e[0])),c=Ar(Ra(a,Math.abs(a[1])<.93?[0,1,0]:[0,0,1])),l=e.map((h,f)=>{a=Ar(Ia(e[Math.min(f+1,e.length-1)],e[Math.max(f-1,0)]));let u=Ar(Ra(a,c));c=Ar(Ra(u,a));let d=typeof i=="function"?i(f/(e.length-1)):i;return Xt(r+1,p=>Ee(h,Ee(Hi(c,Math.cos(p*xe)*d),Hi(u,Math.sin(p*xe)*d))))});this.grid(t,r,e.length-1,(h,f,u,d)=>l[d][u],n),o&&(this.face(t,l[0].slice(0,-1).reverse(),n),this.face(t,l.at(-1).slice(0,-1),n))}ball(t,e,i,n=Bs,r=14,o=8){this.grid(t,r,o,(a,c)=>[e[0]+i[0]*Math.sin(c*Math.PI)*Math.cos(a*xe),e[1]+i[1]*Math.cos(c*Math.PI),e[2]+i[2]*Math.sin(c*Math.PI)*Math.sin(a*xe)],n)}flush(t,e=!0,i=e){let n=[];for(let[r,o]of this.groups){if(!o.i.length)continue;let a=y_(o);r.vertexColors&&a.setAttribute("color",new He(o.c,3)),a.setAttribute("uv",new He(o.u,2));let c=new le(a,r);c.castShadow=e&&!r.transparent&&(!r.isMeshBasicMaterial||r.alphaTest>.1),c.receiveShadow=i&&!r.isMeshBasicMaterial,n.push(c),t.add(c)}return this.groups.clear(),n}},he=(s,t=.5,e=0,i={})=>new Us({color:s,roughness:t,metalness:e,vertexColors:!0,side:De,...i}),ii=(s,t={})=>new yn({color:s,vertexColors:!0,side:De,toneMapped:!1,...t});async function s0(s,t=26e3,e="auto"){let i=new Image;i.decoding="async",i.fetchPriority=e;let n;try{return await Promise.race([new Promise((r,o)=>{i.onerror=()=>o(Error("Image download failed")),i.onload=()=>{i.decode?i.decode().then(()=>r(i),()=>i.naturalWidth?r(i):o(Error("Image decode failed"))):r(i)},i.src=s}),new Promise((r,o)=>{n=setTimeout(()=>o(Error("Image timeout")),t)})])}finally{clearTimeout(n),i.onload=i.onerror=null,i.complete||i.removeAttribute("src")}}function __(s){let t=document.createElement("canvas");t.width=t.height=2;let e=t.getContext("2d");return["trees","crowd"].includes(s)||(e.fillStyle={normal:"#8080ff",grass:"#818454",asphalt:"#828083",range:"#868f9a"}[s]||"#b6a793",e.fillRect(0,0,2,2)),t}function r0(s,t,e,i){let n=Object.entries(s),r={},o=0,a=n.map(async([l,h])=>{let f=l==="light"||l==="sky",u=r[l]=f?i0(l):new _i;f||(["normal","ocean"].includes(l)||(u.colorSpace=oi),u.wrapS=u.wrapT=si,u.anisotropy=l==="asphalt"||l==="normal"?[4,8,8][t]:[2,4,4][t]);let d;try{try{d=await s0(h,15e3,f?"high":"auto")}catch(p){if(h.startsWith("data:"))throw p;await new Promise(g=>setTimeout(g,150));let x=p.message==="Image timeout",m=x&&i?.[l]!==h&&i?.[l]||h;d=await s0(m===h&&x?h+"?retry=1":m,x?10850:15e3,"high")}f?Fu(u,d,l):(u.image=d,u.needsUpdate=!0)}catch(p){console.warn("Using texture fallback",l,p.message),f?Fu(u,null,l):(u.image=__(l),u.needsUpdate=!0)}return e?.(++o/n.length),u});function c(l){let h=performance.now(),f=Promise.resolve();return Promise.all(a.map(u=>u.then(d=>(f=f.then(async()=>{l.initTexture(d),performance.now()-h>35&&(await new Promise(requestAnimationFrame),h=performance.now())}),f))))}return{art:r,ready:Promise.all(a),upload:c}}function o0(s){let t=he(10133673,.626,.08,{map:s.asphalt,normalMap:s.normal,normalScale:new ie(.24,.24),envMapIntensity:.28});t.onBeforeCompile=E=>{E.fragmentShader=E.fragmentShader.replace("#include <map_fragment>",`
    #include <map_fragment>
    vec2 rtuv=vMapUv;
    vec3 chips=texture2D(map,vec2(rtuv.y,-rtuv.x)*3.31).rgb;
    vec3 patches=texture2D(map,rtuv*.226).rgb;
    float seams=abs(fract(rtuv.x*1.72+.508+.00078*sin(rtuv.y*28.0))-.5);
    float crack=smoothstep(.0006,.0024+fwidth(seams),seams);
    float wear=smoothstep(.23,.89,.355+.48*sin(rtuv.x*14.)+.22*cos(rtuv.y*.7));
    diffuseColor.rgb*=vec3(.38)+chips*2.08+patches*1.41;
    diffuseColor.rgb*=mix(.9,1.08,wear)*mix(.77,1.,crack);
   `).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
      roughnessFactor=clamp(roughnessFactor+.45*(patches.g-.17)-.06*wear,.33,.83);
   `)};let e=he(14403507,.85,.025,{map:s.asphalt,normalMap:s.normal,normalScale:new ie(.47,.47)}),i=he(14868184,.93,.01,{map:s.rock,envMapIntensity:.17}),n=he(16777215,1,0,{map:s.grass,envMapIntensity:.14});n.onBeforeCompile=E=>{E.uniforms.cliffs={value:s.cliff},E.uniforms.rocks={value:s.rock},E.vertexShader=`varying vec3 land;varying vec3 rise;
`+E.vertexShader.replace("#include <begin_vertex>",`
      #include <begin_vertex>
      land=position;rise=normal;
   `),E.fragmentShader=`varying vec3 land;varying vec3 rise;uniform sampler2D cliffs;uniform sampler2D rocks;
`+E.fragmentShader.replace("#include <map_fragment>",`
      vec3 up=abs(normalize(rise));
      vec3 moss=texture2D(map,land.xz*.022).rgb;
      vec3 stone=texture2D(rocks,land.xz*.058+vec2(land.y*.009)).rgb;
      float scale=clamp(up.x/(up.x+up.z+.0001),0.,1.);
      vec3 cliffsRGB=mix(texture2D(cliffs,land.xy*.047).rgb,texture2D(cliffs,land.zy*.046).rgb,scale);
      float angle=1.-smoothstep(.541,.961,up.y+.217*(moss.g-.213));
      float heightDarkening=.89+.14*sin(land.y*.075+land.x*.007);
      vec3 heather=vec3(.81,1.118,1.16)*moss*(.671+stone*1.75);
      diffuseColor.rgb*=mix(heather,cliffsRGB*vec3(.725,.833,.918)*(.743+stone*1.16),angle)*heightDarkening;
   `)};let r=he(16777215,.86,.04,{map:s.cliff,envMapIntensity:.18}),o=he(16250871,.86,.05,{map:s.concrete,envMapIntensity:.32}),a=he(16777215,.61,.23,{envMapIntensity:.34}),c=ii(16777215),l=he(16777215,.75,0,{polygonOffset:!0,polygonOffsetFactor:-1.4,polygonOffsetUnits:-1.5,envMapIntensity:.45}),h=ii(16777215,{map:s.trees,alphaTest:.385}),f=ii(16777215,{map:s.crowd,alphaTest:.43}),u=Mo([[0,1],[.08,.75],[.24,.354],[.48,.077],[1,0]]),d=he(16775147,.87,.01,{map:s.asphalt}),p=he(16777215,.169,.46,{envMapIntensity:1.38}),x=A_(),m=he(11189985,.29,.476,{map:x,envMapIntensity:.852}),g={value:0},y=(E,D)=>{E.customProgramCacheKey=()=>D,E.onBeforeCompile=P=>{P.uniforms.worldClock=g;let I=D==="trees"?`
          float tip=smoothstep(.54,1.,uv.y);
          transformed.x+=.107*tip*sin(worldClock*1.246+position.z*.214+position.y*.66);
          transformed.z+=.079*tip*sin(worldClock*1.627+position.x*.174+position.y*.72);
       `:D==="pennants"?`
          float d=sin(worldClock*3.12+position.z*1.49+position.x*2.047);
          transformed.x+=.079*d;transformed.z+=.112*d;
       `:`
          float rise=smoothstep(.06,.93,uv.y);
          transformed.y+=.076*rise*sin(worldClock*3.4+position.x*2.3+position.z*.79);
          transformed.x+=.036*rise*sin(worldClock*2.59+position.z*.417);
       `;P.vertexShader=`uniform float worldClock;
`+P.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
`+I)}};y(h,"trees"),y(f,"crowd");let A=ii(854810,{map:Mo([[0,1],[.58,.717],[1,0]]),transparent:!0,depthWrite:!1,opacity:.57}),_=ei(128,128,(E,D,P)=>{E.lineWidth=4,E.strokeStyle="#9aa6ab";for(let I=-4;I<=8;I++)E.beginPath(),E.moveTo(D*I/4,0),E.lineTo(D*I/4+D,P),E.stroke(),E.beginPath(),E.moveTo(D*I/4,P),E.lineTo(D*I/4+D,0),E.stroke()});_.wrapS=_.wrapT=si;let M=he(6909292,.47,.25,{map:_,alphaTest:.34}),b=w_(),S=ii(16777215,{map:b.map}),T=S.clone();y(T,"pennants");let w=M_(),v=he(16184041,.8,.02,{map:w,envMapIntensity:.24});return{range:s.range,facade:m,time:g,pennant:T,road:t,sand:e,stone:i,field:n,cliff:r,wall:o,solid:a,flat:c,stripe:l,tree:h,crowd:f,glow:u,shade:d,glass:p,shadow:A,wire:M,sign:S,atlas:b,house:v}}function A_(){let s=_e(1549),t=ei(1024,768,(e,i,n)=>{e.fillStyle="#152b38",e.fillRect(0,0,i,n);for(let r=0;r<4;r++)for(let o=0;o<6;o++){let a=o*i/6,c=r*n/4,l=i/6-5,h=n/4-5,f=s()<.17,u=e.createLinearGradient(a,c,a+l*.22,c+h);u.addColorStop(0,f?"#57493b":"#1b303e"),u.addColorStop(.45,f?"#b68f60":"#75a0b0"),u.addColorStop(.71,f?"#c9b085":"#526877"),u.addColorStop(1,"#182736"),e.fillStyle=u,e.fillRect(a,c,l,h);let d=s()*.74;if(e.fillStyle="rgba(224,215,190,"+(.12+s()*.36)+")",e.fillRect(a,c,d*l,h),e.fillStyle="#253d48",e.fillRect(a+l*.474,c,4,h),s()<.393){e.fillStyle="rgba(178,169,148,.54)",e.fillRect(a,c,l,h*.3),e.fillStyle="rgba(222,226,211,.52)";for(let p=0;p<7;p++)e.fillRect(a,c+p*7,l,2)}e.fillStyle="rgba(0,6,19,.447)",e.fillRect(a,c,l,h*.083),e.fillStyle="rgba(177,214,218,.24)",e.fillRect(a,c+h*.674,l,h*.315),e.fillStyle="#acc2c4",e.fillRect(a,c+h*.674,l,3),e.fillStyle="#465557",e.fillRect(a,c+h*.692,l,3)}});return t.wrapS=t.wrapT=si,t}function M_(){let s=_e(9917+Math.imul(45e4,1831565813)),t=ei(1024,1024,(e,i,n)=>{let r=document.createElement("canvas");r.width=r.height=256;let o=r.getContext("2d");o.fillStyle="#f9eddc",o.fillRect(0,0,256,256);let a=_e(981);for(let c=0;c<5625;c++)o.fillStyle="rgba(70,57,35,"+a()*.071+")",o.fillRect(a()*256,a()*256,a()*6,a()*8);e.fillStyle=e.createPattern(r,"repeat"),e.fillRect(0,0,i,n);for(let c=0;c<4;c++)for(let l=0;l<4;l++){e.save(),e.translate(l*256,c*256);let h=["#56716b","#565c5a","#475858","#3c5955"][c];e.fillStyle="#d2c2ac",e.fillRect(70,30,118,176),e.fillStyle="#fff7ec",e.fillRect(68,31,116,165);let f=e.createLinearGradient(0,32,0,204);f.addColorStop(0,"#162427"),f.addColorStop(1,["#5d6c70","#a9947d","#485663","#263637"][Math.floor(s()*4)]),e.fillStyle=f,e.fillRect(79,43,94,148),e.fillStyle="#988c7c",e.fillRect(122,41,6,160),e.fillRect(78,93,100,6),s()<.29&&(e.fillStyle="rgba(244,230,207,.61)",e.fillRect(80,44,22+s()*12,142));let u=s()<.165;for(let d of u?[74,126]:[18,183]){e.fillStyle="rgba(52,44,28,.23)",e.fillRect(d+6,43,56,160),e.fillStyle=h,e.fillRect(d,36,51,158),e.fillStyle="rgba(9,25,23,.42)";for(let p=0;p<24;p++)e.fillRect(d+4,46+p*5.8,41,2)}if(e.fillStyle="#9c8d77",e.fillRect(59,195,136,13),e.fillStyle="#fbf2e1",e.fillRect(57,191,140,9),e.fillStyle="rgba(92,68,41,.15)",e.fillRect(0,231,256,7),s()<.37){e.fillStyle="#764d37",e.fillRect(73,174,111,19);for(let d=0;d<60;d++)e.fillStyle=s()<.16?"#c33644":"#41532a",e.beginPath(),e.arc(70+s()*110,152+s()*26,3+s()*9,0,6.29),e.fill()}e.restore()}});return t.wrapS=t.wrapT=si,t}function w_(){let s="#f6f7ee",t="#d8ff32",e="#101721",i="#fa4b20",n="#2c6ffd",r={},o=ei(2048,2048,(c,l,h)=>{let f=(m,g,y,A,_,M,b)=>{r[m]=[g/l,(h-y-_)/h,A/l,_/h],c.save(),c.translate(g,y),c.beginPath(),c.rect(0,0,A,_),c.clip(),c.fillStyle=M,c.fillRect(0,0,A,_),b(A,_),c.restore()},u=(m,g,y,A,_,M,b=900,S=.16,T="center",w="Barlow Condensed")=>{c.save(),c.translate(g,y),c.transform(1,0,-S,1,0,0),c.textBaseline="middle",c.textAlign=T,c.fillStyle=_,c.font=b+" "+A+'px "'+w+'",Arial,sans-serif',c.fillText(m,0,0,M),c.restore()},d=(m,g,y,A,_)=>{c.fillStyle=_,c.beginPath();for(let[M,b]of[[0,0],[.485,0],[1,.5],[.485,1],[0,1],[.5,.5]])c.lineTo(m+M*y,g+b*A);c.closePath(),c.fill()};function p(m,g,y,A,_,M){c.save(),c.translate(m,g),c.transform(1,0,-.265,1,0,0);for(let b=0;b<3;b++)c.fillStyle=b<2?M:_,c.fillRect(-y*.445+b*y*.036,-A*.306,y*.028,A*.612);c.restore(),u("BREAKWATER",m+y*.058,g,A*.915,_,y*.761,900,.218)}f("start",0,0,2048,256,e,(m,g)=>{for(let y=0;y<8;y++)for(let A=-1;A<6;A++)c.fillStyle=(y+A)%2?"#232e38":"#1a222c",c.fillRect(A*61-y*12,y*32,61,32),c.fillRect(m-311+A*61-y*12,y*32,61,32);p(m/2,g/2,1376,218,s,t)}),f("brand",0,256,1024,224,t,(m,g)=>p(m*.5,g*.51,m*.92,g*.89,e,s)),f("track",1024,256,1024,224,e,(m,g)=>{u("PORTO LUME",512,98,162,s,884,900,.185),c.fillStyle=i,c.fillRect(68,179,888,9)}),f("stratos",0,480,768,150,i,(m,g)=>{u("STRATOS",400,78,136,s,533);for(let y=0;y<3;y++)d(27+y*36,31,58,89,e)}),f("volta",768,480,768,150,"#2545d5",()=>u("V O L T A",374,78,101,s,644,800,.09,"center","Barlow")),f("arrow",1536,480,256,224,e,()=>d(30,19,194,184,t)),f("arrow2",1792,480,256,224,i,()=>d(30,19,194,184,s)),f("cut",0,630,768,172,"#07d2bb",()=>{d(24,23,107,126,e),u("SHORTCUT",421,89,130,e,517,900,.08)}),f("line",768,630,768,172,e,()=>{u("APEX   /   MOTOR OIL",387,88,105,t,665,800,.16)});for(let m=0;m<3;m++)f("d"+m,1536,704+m*133,250,133,s,()=>u(String((m+1)*50),125,64,124,e,211,800,0));f("check",1792,704,256,256,s,()=>{c.fillStyle=e;for(let m=0;m<8;m++)for(let g=0;g<8;g++)(g+m)%2&&c.fillRect(g*32,m*32,32,32)});for(let m=0;m<3;m++)f("flag"+m,m*224,802,224,1140,[t,i,e][m],(g,y)=>{c.save(),c.translate(g*.53,y*.52),c.rotate(-Math.PI*.5),m===2?u("PORTO LUME",0,0,143,s,927,900,0):p(0,0,y*.919,g*.82,e,s),c.restore()});let x=["SERPENT PASS","ALTO RIDGE","GALLERIA","MARINA VISTA","EAST GARDENS","SOL VIADUCT","PORTO LUME"];for(let m=0;m<x.length;m++)f("district"+m,672,804+172*m,860,172,e,(g,y)=>{c.fillStyle=t,c.fillRect(0,0,147,y),u("0"+(m+1),72,86,97,e,120,900,.01),u(x[m],494,87,114,s,615,800,.15)});for(let m=0;m<5;m++)f("grid"+m,1536,1110+m*181,240,181,e,(g,y)=>u("0"+(m+1),121,93,156,s,201,900,0));f("wet",1780,1110,268,124,"#087ccb",(m,g)=>{c.fillStyle=e,c.fillRect(5,5,m-10,g-10),c.strokeStyle="#5ddaff",c.lineWidth=7;for(let y=0;y<3;y++){c.beginPath();for(let A=0;A<=80;A++)c.lineTo(15+A,42+y*21+5*Math.sin(A*.128));c.stroke()}u("WET",177,60,93,s,130,900,.09)}),f("switch",1780,1240,268,124,"#ff9531",(m,g)=>{c.fillStyle=e,c.fillRect(5,5,m-10,g-10),c.strokeStyle="#ffad3b",c.lineWidth=10,c.beginPath(),c.moveTo(43,104),c.bezierCurveTo(114,68,1,62,56,28),c.stroke(),c.beginPath(),c.moveTo(29,27),c.lineTo(59,22),c.lineTo(65,48),c.stroke(),u("ESSES",168,59,81,s,140,900,.08)})});o.anisotropy=8;function a(c,l=!1,h=1){let[f,u,d,p]=r[c],x=.0017,m=f+x,g=f+d-x;return l&&([m,g]=[g,m]),[m,u+x,g,u+x,g,u+p-x,m,u+p-x]}return{map:o,uv:a}}var{sin:Xu,cos:a0,max:b_,min:Hu,abs:Gu,PI:S_,sqrt:K3,floor:ph,ceil:$3}=Math,rt=(s,t,e=0,i=0)=>[s.x-s.tz*t+s.tx*i,s.y+s.bank*t+e+s.grade*i,s.z+s.tx*t+s.tz*i],l0=s=>[[-s.tz,s.bank,s.tx],[s.bank*s.tz-s.grade*s.tx,1,-s.bank*s.tx-s.grade*s.tz],[-s.tx,-s.grade,-s.tz]],_t=(s,t,e,i,n,r,o,a,c,l=16777215)=>s.box(t,rt(e,i,n,r),[o,a,c],l,l0(e));function Wu(s,t,e,i,n,r,o,a,c=null){s.quad(t,rt(e,n,o),rt(e,r,o),rt(i,r,o),rt(i,n,o),a,c)}function Mi(s,t,e,i,n,r,o,a,c,l,h=16777215,f=null){s.quad(t,rt(e,n,c),rt(e,r,l),rt(i,a,l),rt(i,o,c),h,f)}function wo(s,t,e,i,n,r,o,a,c,l=0,h=!1){let f=a0(l)*a*.5,u=Xu(l)*a*.5,d=(p,x)=>rt(i,n+p*f,r+x*c*.5,o+p*u);s.quad(t.sign,d(-1,-1),d(1,-1),d(1,1),d(-1,1),16777215,t.atlas.uv(e,h))}function Vs(s,t,e,i,n,r,o,a,c,l=0,h=!1,f=!0){let u=Xu(l),d=a0(l),p=(g,y,A)=>rt(i,n+d*g-u*A,r+y,o+u*g+d*A),x=l0(i),m=[Ee(Hi(x[0],d),Hi(x[2],-u)),x[1],Ee(Hi(x[2],d),Hi(x[0],u))];if(s.box(t.solid,p(0,0,.077),[a+.075,c+.07,.12],2700087,m),f)for(let g of[-1,1])s.beam(t.solid,p(g*a*.324,-r-.29,.18),p(g*a*.324,.32*c,.18),.129,.129,7567739);wo(s,t,e,i,n,r,o,a,c,l,h)}function qu(s,t,e,i,n=0){let[r,,o]=rt(e,i*e.wall);return!t.open(s,e.s,i,r,o,n)}var Yu=(s,t)=>s>t-481||s<303;function c0(s,t,e){let i=_e(323);for(let n of t.roads){let{ds:r,L:o,loop:a,id:c}=n,l=f=>c?n.base(f.s):f.s,h=104;for(let f=0;f<n.N;f+=h){let u=Hu(f+h,n.N),d=f*r,p=u*r,x=n.sample((d+p)*.5),m=new Gt,g=new Gt,y=new Gt,A=new Gt,_=c?10:20,M=n.wetZones.find(w=>w.to>d&&w.from<p),b=s.roadWater.surface(M,c===1?e.sand:e.road),S=n.gaps?.find(w=>d<w.end&&p>w.lip),T=S&&d<S.end&&p>S.lip?[[f,Hu(u,S.first)],[b_(f,S.last),u]]:[[f,u]];for(let[w,v]of T)v>w&&m.grid(b,_,v-w,(E,D,P,I)=>{let k=n.list[w+I],z=(2*E-1)*(k.w+.09);return[...rt(k,z,0),z/7.8,k.s/7.8]},(E,D,P,I)=>{let k=n.list[w+I],z=l(k),Z=ut(k.k*156,-3.3,3.3),V=(2*E-1)*(k.w+.09),O=V-Z,G=c===2?.73:!c&&t.inside(z,"tunnel")?.421:1,ct=1-.19*Math.exp(-((Gu(O)-1.2)**2)/1.78)-.06*Math.exp(-(O**2)/18),ot=(.907+i()*.04)*G*ct*(.867+.133*W(1,.85,Gu(2*E-1)));return[ot,ot,ot]});for(let w=f;w<u;w++){if(S&&w>=S.first&&w<S.last)continue;let v=n.list[w],E=n.list[w+1],D=(w+.5)*r,P=l(v),I=!c&&Yu(P,t.L),k=!c&&(t.inside(P,"bridge")||t.inside(P,"viaduct"))||c===2||c===3||n.bay||n.gaps?.some(O=>O.custom&&D>O.lip-80&&D<O.end+84),z=!c&&t.inside(P,"tunnel"),Z=Gu(v.k)>.0042,V=I&&Hu(P,t.L-P)<109;if(n.bay&&w%8<3&&D>75&&D<o-75&&!n.strips.some(([O,G])=>D>O-2&&D<G+2)&&Wu(g,e.stripe,v,E,-.093,.093,.022,16773327),!c&&w%7<2&&!V){Wu(g,e.stripe,v,E,-.077,.077,.011,14078920);for(let O of[-5.35,5.35])Wu(g,e.stripe,v,E,O-.048,O+.048,.011,11710628)}for(let O of[-1,1]){let G=v.w*O,ct=E.w*O,ot=v.wall*O,gt=E.wall*O,Wt=!qu(n,t,v,O,1.22),qt=ph(w/2)%2?14959650:15855588,et=n.bay?16756029:3272906,ht=12104616,ft=Z&&!I&&!k&&!c&&!z;if(Wt)(c&&O===n.side||!c&&w%3===0)&&Mi(g,e.stripe,v,E,G-O*.26,G-O*.12,ct-O*.26,ct-O*.12,.012,.012,c?et:12381153);else{Mi(g,e.stripe,v,E,G-O*.36,G-O*.19,ct-O*.36,ct-O*.19,.01,.01,c?et:15723744),c||Mi(g,e.stripe,v,E,G-O*.474,G-O*.452,ct-O*.474,ct-O*.452,.009,.009,11709088);let Tt=ft?1.06:c?.282:.423,$t=ft?.072:.015;Mi(g,e.solid,v,E,G,G+O*.213,ct,ct+O*.213,.002,$t,ft?qt:8947840),Mi(g,e.solid,v,E,G+O*.213,G+O*Tt,ct+O*.213,ct+O*Tt,$t,$t,ft?qt:c?et:11578276),Mi(g,e.solid,v,E,G+O*Tt,G+O*(Tt+.1),ct+O*Tt,ct+O*(Tt+.1),$t,-.01,ft?qt:6777187),(I||k||ft)&&Mi(g,e.stripe,v,E,G+O*(Tt+.13),G+O*(Tt+.32),ct+O*(Tt+.13),ct+O*(Tt+.32),.005,.005,I?14219830:15786948)}if(Mi(m,c?e.sand:e.road,v,E,G+O*.021,ot+.37*O,ct+O*.021,gt+.37*O,-.024,-.024,Wt?16182759:I||k?12763321:ft?11840935:14535354,[0,D/6,.5,D/6,.5,(D+r)/6,0,(D+r)/6]),Wt)continue;if(I||z||k||c||P>6367||P>3700&&P<4432){let Tt=k?.588:z?.91:1.044;if(Mi(y,e.wall,v,E,ot,ot+.18*O,gt,gt+.18*O,-.108,Tt,ht,[D/5,0,D/5,.46,(D+r)/5,.46,(D+r)/5,0]),Mi(y,e.solid,v,E,ot+.18*O,ot+.614*O,gt+.18*O,gt+.614*O,Tt,Tt,15131871),Mi(y,e.solid,v,E,ot+.614*O,ot+.59*O,gt+.614*O,gt+.59*O,Tt,-.33,7763057),Mi(y,e.solid,v,E,ot+.037*O,ot+.041*O,gt+.037*O,gt+.041*O,.26,.306,I?2238767:c?et:14651426),k&&(Mi(y,e.solid,v,E,ot+.25*O,ot+.25*O,gt+.25*O,gt+.25*O,.963,1.058,8952218),w%2===0&&_t(y,e.solid,v,ot+.273*O,.817,0,.142,.51,.15,9674658)),(I||P>6485)&&ph(w/5)%5!==0&&ph(w/5)*5+5<=n.N){let $t=["brand","track","stratos","volta","line"][ph(w/25)%5],F=w%5,te=e.atlas.uv($t,O>0),Nt=(te[2]-te[0])/5,St=te[1],Ct=te[5],Yt=te[0]+Nt*F,It=Yt+Nt;Mi(A,e.sign,v,E,ot+.008*O,ot+.12*O,gt+.008*O,gt+.12*O,.109,.948,15987700,[Yt,St,Yt,Ct,It,Ct,It,St])}}else{for(let[Tt,$t,F,te,Nt]of[[.337,.456,7567224,.096,.015],[.455,.537,9673371,.015,.095],[.534,.648,9211017,.095,.016],[.646,.748,12568001,.016,.087]])Mi(y,e.solid,v,E,ot+te*O,ot+Nt*O,gt+te*O,gt+Nt*O,Tt,$t,F);w%3===0&&(_t(y,e.solid,v,ot+.187*O,.267,0,.15,1.12,.115,6712431),w%9===0&&_t(y,e.flat,v,ot+.147*O,.829,0,.111,.092,.09,O>0?16772064:16736307))}let At=O*.592;Mi(y,e.wall,v,E,ot+At,ot+At,gt+At,gt+At,-.024,k?-1.786:-1.34,9603192,[D/5,.32,D/5,0,(D+r)/5,0,(D+r)/5,.32])}k&&Mi(y,e.solid,v,E,-v.wall-.55,v.wall+.55,-E.wall-.55,E.wall+.55,-1.754,-1.754,9277838)}for(let w of n.peaks)if(!(w.s<d-168||w.s>p+70)){for(let v=0;v<7;v++){let E=w.s+(v-3)*15;if(E<d||E>=p||w.v>53&&v%2===0||S?.voidAt(E,2))continue;let D=n.sample(E),P=-w.sign;if(!qu(n,t,D,P,2))continue;let I=D.wall+.78;Vs(A,e,w.k*P<-.012?"arrow2":"arrow",D,P*I,1.82,0,1.84,1.46,.88*P,w.sign<0)}if(w.v<44&&!c)for(let v=1;v<=3;v++){let E=w.s-53*v-36;if(E<d||E>=p||S?.voidAt(E,2))continue;let D=n.sample(E),P=-w.sign;qu(n,t,D,P,2)&&Vs(A,e,"d"+(v-1),D,P*(D.wall+.687),1.934,0,2.25,1.19,.417*P)}}for(let w of n.peaks)if(!(w.s<d||w.s>=p||w.v>47))for(let v=0;v<7;v++){let E=w.s-36-i()*72,D=i()*6-3,P=i()*52+11;if(!n.gaps?.some(I=>E<I.end&&E+P>I.lip)&&!n.wetZones.some(I=>E<I.to&&E+P>I.from))for(let I of[-1,1])g.grid(e.stripe,1,10,(k,z)=>{let Z=n.sample(E+z*P);return rt(Z,D+I*.848+w.sign*z*z*.757+.169*k,.01)},(k,z)=>{let Z=.052-.019*Xu(z*S_);return[Z,Z,Z*1.04]})}s.addChunk(x,m,g,y,A)}}}var h0="BgMGAwQDAwMDAwQDBAMEAwUDBAMEAwQDBAMEAwQDBAMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAgMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAgMCAwIDAwMDAwIDAgMDAwMDAgMCAwIDAwMCAwMDAgMCAwIDAgMCAwIDAgMCAwIDAgMDAwIDAgMCAwIDAgMDAwIDAgMCAwIDAwMDAwMDAwMDAwMDAwMDAwQDAwMDAwQDBAMEAwQDBAMEAwUDBQMEAwUDBQMEAwQDBQMFAwUDBAMEAwUDBQMFAwYDBgMFAwUDBgMGAwYDBgMGAwcDBgMGAwcDBwMIAwcDBwMIAwcDBwMHAwgDCAMIAwkDCAMIAwgDCQMIAwgDCAMIAwkDCQMJAwkDCQMJAwkDCQMJAwoDCQMKAwkDCQMKAwoDCgMKAwoDCgMKAwoDCgMKAwoDCgMKAwoDCwMKAwoDCwMLAwsDCgMKAwsDCwMKAwsDCwMKAwoDCwMLAwsDDAMLAwsDDAMLAwoDCgMLAwsDCwMLAwwDCwMMAwsDDAMMAwwDDAMMAwwDDAMMAwwDDAMMAw0DDQMNAw4DDQMNAw0DDgMOAw0DDgMOAw0DDQMOAw8DDgMOAw4DDwMPAw4DDgMPAxADDwMQAxADEAMQAxEDEQMRAxEDEgMSAxMDFAMUAxQDEwMTAxUDFQMWAxUDFQMVAxYDFgMWAxYDGAMUAxgDFgMUAxUDFwMYAxYDFwMYAxcDGAMaAxoDGQMaAx0DGQMZAxkDGAMZAxoDGwMbAxsDGwMcAxwDHQMcAxwDHQMeAx4DHwMfAx8DHgMfAyADHwMgAyEDIgMiAyMDIwMkAyUDJAMmAygDKAMpAycDKAMqAykDKgMqAysDKgMrAywDLAMsAywDKwMrAysDLAMsAywDLAMtAy0DLQMuAy8DLwMwAzADMQMyAzQDNAMyAzIDNAM2AzYDNQM2AzcDNgM1AzUDNgM3AzcDNgM2AzgDOQM6AzoDOgM6AzsDOgM7AzwDPQM/Az8DPwM+Az0DPwM+Az0DPwNAA0ADQQNBA0IDQANBA0IDQwNDA0MDRANEA0MDQwNEA0UDRgNGA0gDSgNIA0cDRwNUA1QDVANUA1MDUwNSA1MDTgNPA08DTgNPA1EDUQNPA1IDUQNSA1MDUgNUA1MDVANUA1UDVgNUA1IDVANVA1gDWANYA1oDWgNaA1oDXQNaA14DXQNbA1oDWgNcA2ADYANfA18DYANcA1wDXANeA2ADZQNoA2gDaQNmA2UDZQNmA2UDZQNmA2YDZwNlA2YDZwNsA2YDZANjA2gDaANoA2UDZANlA2YDZwNmA2YDZwNnA2YDZANmA2YDZgNjA2ADYANiA2MDYQNjA2MDYQNjA2IDYQNgA2ADYQNiA2ADXQNZA1kDWwNcA1oDWwNcA1sDWwNbA1wDWwNbA1wDXANcA1sDXANdA1wDWwNcA14DXwNfA2ADXgNeA2ADYANgA18DXQNcA1sDXQNeA2ADYANeA14DXgNdA10DXwNfA14DYQNgA10DXANbA1wDXgNeA18DXwNcA1wDYANfA2ADYANfA14DXgNdA10DYANhA2ADXgNhA14DXgNfA18DXwNeA18DXgNgA2EDYANgA18DYwNpA2YDaANmA2YDYQNkA2YDZgNkA2MDYwNhA2EDYwNgA2MDYwNiA2IDZANnA2QDZgNiA2MDaANoA2gDaANnA2gDaQNrA2sDaQNpA2oDagNsA2wDbQNrA20DcANtA24DbwNuA24DbwNvA24DcgNvA3ADcgNyA24DcgNwA3IDcgN0A3MDcwNzA3EDdAN2A3QDcQN0A3QDcgN0A3IDcQNyA3IDcgNyA3IDcgNyA3MDcwNzA3MDdAN0A3QDdQN1A3UDdQN0A3UDdQN1A3UDdQN1A3UDdQN1A3UDdQN1A3YDdgN2A3YDdgN2A3YDdgN2A3YDdwN3A3gDeAN4A3gDeQN5A3kDegN6A3oDewN7A3sDewN7A3sDewN7A3sDewN7A3sDewN7A3sDewN7A3sDewN7A3sDewN7A3sDewN7A3sDewN8A3wDfAN8A30DfQN9A30DfQN9A34DfgN+A34DfgN+A38DfwN/A38DfwOAA4EDgAOBA4EDgQOBA4EDgQOBA4EDgQOBA4IDggOCA4IDggODA4MDgwOEA4QDhQOFA4UDhQOGA4YDhgOGA4YDhgOGA4YDhwOGA4YDhgOHA4cDiAOHA4gDiAOJA4kDiQOKA4oDigOIA4oDigOLA4sDiwOKA4kDiQOLA4sDigOLA4sDjAOLA4oDgwOEA4MDgwOEA4QDhAOFA4UDhQOJA4kDiAOIA5EDiwOLA4sDiwOLA4gDiwOLA4sDiwOPA4gDjQOJA4gDiAOKA4oDiQOJA4gDiAOIA4kDiAOJA4sDiwOMA4sDiwOLA4wDjAONA40DjQONA40DjQOOA44DjwORA5EDkQOSA5IDkgOSA5EDkgOTA5EDkQORA5EDkQORA5EDkQOSA5EDkgOSA5EDkgOSA5IDkgOSA5IDkgOTA5MDkwOUA5QDlAOUA5QDlAOUA5QDlQOWA5YDlgOVA5UDlQOVA5UDlQOWA5UDlgOWA5cDlwOYA5gDlwOXA5cDmAOYA5cDmAOdA5gDlwOXA5cDlwOXA5cDlwOXA5cDlwOYA5gDmQOZA5sDmgObA6ADogOfA54DngOeA58DoAOgA6IDogOkA6QDogOiA6IDogOjA6QDpAOkA6QDpgOmA6UDpgOmA6YDpwOnA6cDqAOoA6gDqAOpA6gDqQOpA6kDqQOpA6kDqQOpA6kDqQOpA6kDqQOqA6oDqgOqA6oDqwOsA64DrwOvA7ADsQOyA7IDtQO1A7UDtgO3A7YDtwO3A7gDuAO3A7cDuAO4A7kDuQO5A7oDugO6A7sDuwO8A70DvQO9A74DvgO+A74DvwO/A8ADwAPAA8EDwgPEA8UDxgPGA8cDxwPJA8oDygPLA8wDzAPOA84DzwPQA9AD0gPSA9ID0wPTA9UD1QPXA9cD2APYA9kD2QPXA8wDygPHA8kDyAPHA8cDxgPJA8YDywPLA8oDzQPLA8sDywPKA8oDyQPJA8gDxwPHA8YDxgPFA8UDxQPFA8QDxAPEA8MDwwPDA8MDwgPCA8EDwQPBA8IDwgPCA8IDwQPAA8ADvwO+A74DvQO9A7wDvAO9A7sDuwO7A7sDuAO3A7YDtgO1A7UDtAO0A7QDswOzA7MDswOyA7EDsQOwA7ADrwOvA68DrgOuA64DrgOtA60DrQOtA60DrAOrA6sDqwOrA6sDqwOrA6oDqgOuA6wDrQOtA6wDrAOrA6sDqgOrA6oDqgOqA6oDqgOqA6oDqgOrA6oDqgOqA6oDqwOpA6kDqQOoA6gDqAOnA6cDpwOmA6YDpgOlA6UDpQOlA6UDpQOlA6QDpAOkA6cDpwOkA6QDpAOkA6MDowOiA6IDoQOhA6EDoAOgA58DngOdA50DnQOcA5sDmgOaA5kDmQOZA5kDmgOZA5kDmQOYA5gDmAOXA5cDlgOWA5UDlQOVA5UDlAOTA5IDkgORA5ADjwOOA40DiwOLA4oDigOJA4kDiAOIA4YDhgOFA4UDhQOFA4UDhQOEA4QDhQOEA4QDgwODA4MDgwODA4MDggOCA4IDggOCA4IDgQOBA4ADfwN/A38DfgN+A34DfgN/A38DfwN+A34DfgN+A3wDfAN8A3wDewN6A3kDeQN5A3kDeQN5A3kDeQN5A3kDeQN5A3kDeQN5A3kDeQN5A3kDeAN4A3gDeAN3A3cDdwN2A3YDdgN2A3YDdQN1A3YDdQN1A3YDdgN2A3YDdgN2A3UDdgN2A3UDdANzA3IDcQNvA28DbQNtA20DagNqA2oDaANoA2UDZgNkA2MDYgNhA2ADXwNeA14DXANbA1oDWQNZA1gDVwNXA1UDVANTA1EDTwNPA04DTANIA0UDRANAAz8DNgM1AzQDMwMyAzEDMAMuAy4DLAMsAyoDKQMpAycDJgMlAyQDJAMjAyMDIQMgAx8DHgMfAx0DHAMcAxwDHAMaAxkDGAMYAxkDFwMXAxcDFgMVAxUDFAMUAxQDFAMVAxUDEwMTAxMDEwMSAxIDEgMSAxEDEQMRAxEDEAMQAw8DDwMPAw8DDwMQAxADDwMPAw0DDgMOAw4DDgMPAw8DDwMPAw8DDwMPAw8DDgMOAw4DDgMOAw0DDgMOAw0DDQMNAwwDDQMMAwwDDQMNAwwDDAMMAwoDCgMLAwsDCwMMAwoDCgMJAwkDCQMJAwkDCAMIAwkDCQMIAwgDCAMIAwcDBgMGAwUDBQMEAwMDAwMCAwIDAgMBAwEDAQMAAwED/wL+Av0C/QL9Av0C/QL9Av4C/QL9Av0C/QL8AvwC+wL6AvoC+gL6AvkC+QL4AvgC+AL4AvgC+AL3AvcC9wL3AvcC+AL3AvcC9gL1AvUC9QLzAvMC8wLyAvIC8gLyAvEC8QLwAvAC7wLuAu4C7gLuAu8C8QLxAvAC8QLyAvIC8gLyAvMC8wL0AvQC9AL0AvUC9QL0AvQC9ALzAvMC8wLzAvIC8gLxAvEC8QLxAvAC9gLwAvAC8ALwAvAC8ALwAvIC8gLuAu4C7gLuAu0C7QLtAuwC7ALsAuwC7ALtAuwC8QLwAuwC7ALsAuwC6wLrAusC6gLqAuoC6wLrAusC6wLrAuoC6gLrAusC6gLqAukC6QLoAugC5wLmAuQC4wLjAuQC4wLjAuMC4wLjAuEC4QLhAuEC5ALhAuIC4gLgAuAC4wLjAuEC4QLiAuMC4gLeAt4C3wLfAt0C3ALcAtwC2wLbAtsC2wLaAtkC2QLaAt4C2wLZAtwC3ALZAtsC2wLaAtkC2wLaAtoC2gLaAtkC2QLaAtoC2wLbAtsC3ALcAtwC3ALcAt4C3gLgAt8C3gLeAtsC3QLdAt0C3gLfAuAC3gLdAt0C3QLeAt4C3gLcAtwC3ALfAt8C3gLeAt4C3QLdAt4C3QLdAt0C3gLeAt0C4ALeAuAC3wLfAt4C3gLfAt0C3gLfAt8C3wLgAt8C3wLfAt8C3wLeAt8C4ALfAuAC4ALgAuAC4ALgAuAC4ALhAuEC4QLiAuIC4gLiAuIC4gLjAuMC5ALkAuQC5ALlAuUC5QLmAuYC5gLmAuYC5wLoAugC6ALoAuYC5wLnAucC5gLmAuYC5QLlAuQC5ALjAuMC4wLjAuMC4wLjAuMC4wLkAuQC4wLkAuQC5QLkAuIC4gLiAuIC4wLjAuEC4QLhAuAC4QLgAuEC4QLhAuAC4QLiAuIC4wLjAuQC5ALkAuQC5ALlAuUC5QLlAuYC5wLnAucC5wLoAugC6ALoAucC5wLmAuYC5wLnAugC6ALpAucC6QLqAuoC6QLpAukC6QLqAuoC6wLrAusC6wLsAuwC7ALtAu0C7gLuAu4C7gLuAu8C8ALwAu8C8ALwAvEC8QLxAvIC8QLxAvMC8wLyAvMC9AL0AvQC9AL1AvUC9gL2AvcC9wL2AvYC9wL3AvgC+AL4AvgC9wL3AvkC+AL4AvkC+gL6AvkC+QL5AvcC9wL3AvcC9AL0AvcC9QL0AvgC9wLzAu8C8AL4AvYC8wLzAvQC8wLyAvIC8gLvAu8C7QLrAvEC8QLtAu0C6wLsAusC7ALqAugC6ALpAukC5wLnAugC6ALmAuwC7ALqAuoC6ALoAugC5gLmAuYC5wLmAuYC5gLlAuYC5QLlAusC5QLmAuYC6wLrAuoC6QLmAuUC5ALkAuYC5gLiAuIC4wLjAuMC4QLkAuIC4QLiAuAC3wLfAt4C3gLeAt4C3gLdAt0C3gLeAt4C3ALcAt0C3QLdAtwC3ALeAt4C2wLaAtsC2gLaAtkC2QLZAtkC2QLXAtcC1wLXAtcC2QLcAtgC1wLXAtYC1QLXAtgC1ALVAtYC2ALTAtMC1ALSAtIC0wLVAtUC1QLTAtYC1gLVAtEC0gLUAtQC1ALTAtIC0gLRAtEC0QLRAtEC0ALRAs8CzwLPAtEC0QLRAtACzwLOAs8CzQLNAs4CzgLNAs0CzQLNAssCywLMAssCywLLAssCzALLAsoCzALKAssCygLKAsoCygLKAsoCygLLAssCygLKAsoCyQLKAsoCzALKAsoCyQLKAskCygLKAssCygLLAssCywLLAssCzALMAswCywLLAssCygLJAskCyQLJAskCyALIAskCyALIAsgCyALHAsgCyALIAsgCyALHAsgCyALHAscCxwLHAscCxwLHAscCxwLGAsYCxwLHAsYCxgLGAsYCxgLFAsYCxQLFAsUCxQLFAsUCxQLFAsUCxQLFAsUCxQLEAsQCxQLFAsUCxALEAsUCxQLFAsYCxQLGAsYCxgLGAsYCxgLHAsgCyALIAsgCyALJAskCyQLJAsoCywLMAswCzQLNAs0CzQLNAs0CzQLNAs4CzQLOAs4CzwLQAtAC0QLSAtIC0wLTAtMC1ALUAtQC1ALVAtUC1gLWAtYC1wLWAtYC1gLWAtYC1QLVAtUC1QLWAtYC1gLWAtYC1gLWAtgC1wLXAtcC1wLXAtcC1wLXAuIC4gLiAuIC4gLiAtoC2gLaAtoC2gLaAtsC2ALbAtUC1ALUAtQC0wLTAtIC0gLSAtIC0gLSAtIC0gLRAtEC0QLRAtEC0QLRAtIC0wLTAtMC1ALUAtQC1ALUAtQC1ALUAtMC0wLSAtIC0QLRAtEC0gLSAtEC0QLSAtIC0gLSAtMC0wLTAtIC0gLSAtMC0wLVAtUC1QLWAtcC2ALYAtgC2QLaAtkC2wLbAt8C4ALiAuMC5gLoAukC6QLrAu0C7gLuAu4C8ALxAvEC8gLyAvMC9AL0AvQC9AL1AvUC9gL2AvcC+AL4AvkC+QL+Av4C/QL9Av0C/QL8AvwC/QL9Av4C/wL+Av4C/gL/Av8CAAMCAwIDBQMFAwUDCAMEAwYDBgMIAwYDBwMHAwgDCQMKAwoDCgMKAwcDCgMJAwoDCgMJAwoDCgMKAwoDCwMLAwsDDAMMAw0DDQMOAw4DDgMPAxADEAMQAxADEQMRAxEDEQMRAxEDEgMSAxMDFAMUAxUDFgMWAxcDGAMZAxoDGgMbAxwDHAMdAx0DHgMfAx8DIAMhAyIDIgMjAyQDJAMkAyUDJQMnAycDKAMlAyUDKAMnAycDKAMpAyUDJQMmAyYDJwMmAycDJwMoAykDKQMqAyoDKwMrAywDLAMsAy0DLgMtAy4DLgMuAy8DLwMwAzEDMQMyAzIDMwMzAzQDNQM1AzUDNQM2AzUDNQM2AzYDNgM2AzcDNwM4AzkDOQM5AzoDOgM6AzsDOwM8AzwDPQM8Az0DPQM+Az0DPQM+Az4DPgM+Az8DPwM/Az8DPwNAA0EDQANBA0EDQQNCA0IDQgNDA0MDQwNDA0QDRANEA0QDRQNFA0UDRQNFA0YDRgNHA0cDSANIA0kDSQNKA0sDSwNLA0wDTANNA00DTQNNA00DTgNOA04DTwNPA08DTwNQA1ADUQNRA1EDUQNSA1IDUwNTA1MDVANUA1UDVQNWA1YDVgNWA1cDVwNXA1gDWANZA1kDWQNaA1oDWwNbA1sDWwNcA1wDXQNdA10DXgNeA14DXgNfA18DXwNfA2ADYANhA2EDYgNiA2MDZANlA2UDZgNnA2cDaANoA2kDaQNqA2sDbANsA20DbgNuA28DbwNwA3EDcQNyA3MDcwN0A3UDdgN2A3YDdgN3A3cDdwN4A3gDeAN5A3kDeQN6A3oDegN6A3sDfAN8A3wDfAN9A30DfgN+A38DfwOAA4ADgAOBA4EDggODA4IDggOCA4IDgwOEA4QDhAOEA4QDhAOEA4QDhQOEA4UDhQOFA4UDhgOGA4YDhwOHA4cDhwOHA4gDiAOJA4kDiQOJA4kDigOKA4oDiwOLA4wDjAOMA4wDjgOOA44DjwOPA48DkAORA5IDkgORA5IDkgOTA5IDkQORA5IDkgOSA5EDkQORA5EDkAOQA5ADjwOQA5ADkAOQA5ADkAOQA5ADkAOQA48DkAOPA48DkAOPA48DjwOPA48DkAOQA5ADkAOQA5EDkQORA5EDkQORA5IDkgOTA5MDkwOTA5MDkwOVA5UDlQOWA5YDlgOXA5cDmAOYA5kDmgOaA5oDmwOcA50DnQOeA54DnwOgA6ADogOjA6QDpAOlA6UDpgOmA6UDpAOlA6UDpQOlA6UDpQOlA6UDpAOkA6QDpAOkA6QDpAOkA6QDpAOkA6QDpAOkA6QDpAOlA6UDpQOlA6UDpgOmA6UDpgOmA6YDpgOlA6UDpQOlA6QDpAOkA6QDpAOjA6MDowOjA6IDogOhA6EDoQOhA6EDoQOgA6ADoAOfA6ADoAOfA58DnQOfA58DnwOfA58DnwOfA58DnwOfA58DnwOfA50DnwOcA54DnAOdA5sDmwOdA50DnAOcA5oDmgOaA5gDmgOZA5kDoQOkA6QDowOlA6UDpAOdA6MDpAOaA5oDmgOhA5kDngOaA5wDnQOdA50DngOeA50DnQOeA50DnQOdA50DnQOcA58DpAOkA6QDpwOkA6QDpAOkA6MDoAOiA6MDowOfA6IDoAOhA6YDpQOlA6UDowOhA5sDmwOcA50DnQOeA58DoAOhA6EDogOiA6MDowOiA6MDpAOkA6QDpAOmA6cDpwOnA6cDqAOoA6kDqQOpA6YDpgOkA6MDowOiA6EDoQOhA6ADnwOfA54DnQOdA5wDmwObA5oDmgOZA5gDmAOYA5cDlwOXA5cDlwOWA5UDkwOTA5EDkAOPA40DjAOLA4oDiQOJA4gDhwOHA4YDhQOFA4UDhAOEA4QDgwODA4IDggOBA4ADgAN/A34DfgN9A3wDfAN8A3sDegN5A3kDeAN3A3cDdwN2A3YDdQN2A3UDdQN0A3QDdAN0A3QDdAN0A3QDdAN0A3QDdAN0A3MDcwNxA3EDcANvA24DbQNtA2wDawNrA2sDawNrA2oDagNqA2oDagNpA2oDaQNpA2kDaQNpA2kDaANoA2gDZwNnA2YDZgNmA2UDZgNlA2UDZANkA2QDZANkA2QDZANkA2QDZANkA2QDZANkA2QDZANkA2MDYwNjA2IDYgNiA2EDYQNhA2EDYQNhA2EDYQNhA2EDYQNgA2ADYANgA18DXwNfA18DXgNeA14DXgNeA14DXgNdA10DXQNdA10DXQNdA1wDXANcA1wDXANcA1wDXANcA1wDXANcA1wDXANcA1wDXANcA1wDXANcA1sDXANcA1wDXANcA1wDXANcA1sDWwNcA1sDWwNcA1wDWwNaA1kDWQNZA1gDWANZA1kDWQNZA1kDWgNaA1oDWQNZA1kDWQNZA1gDWANYA1gDVwNXA1cDVgNWA1YDVgNWA1YDVQNVA1UDVQNVA1QDUwNTA1MDUgNSA1IDUgNSA1EDUQNRA1EDUANQA1ADUANPA08DTwNPA08DTwNOA04DTgNOA04DTwNPA04DTgNOA04DTQNOA04DTgNNA00DTQNNA00DTgNOA0wDTQNOA0wDTQNNA00DTQNNA0wDTANMA0wDTQNMA0wDTANMA0wDTANNA00DTQNNA00DTQNKA00DTQNNA04DSwNLA0sDSwNOA00DTQNNA00DSgNMA0oDSANLA0sDSwNFA0kDSQNJA0QDRANFA0oDTANEA0cDSANIA0UDSANIA0UDRQNFA0gDSANIA0UDSgNFA0QDRwNFA0QDRANHA0cDRgNIA0gDQQNBA0MDQwNGA0YDQwNCA0cDSANIA0cDRQM/Az8DQQM+Az4DPgM+Az0DPAM8AzwDPAM7AzsDQANCA0IDQgNCA0EDPAM8Az8DPQM8AzwDQgNCAzsDOwM+A0EDPwM+Az0DOwM8AzwDPAM8Az4DPAM8AzwDPAM8AzwDOwM7AzsDOwM6AzoDOQM5AzoDOQM5AzkDOQM5AzgDOAM4AzgDNwM3AzcDNgM2AzYDNgM2AzYDNgM2AzUDNQM1AzUDNAM0AzQDNAM0AzQDNAM0AzQDNAMzAzIDMgMyAzIDMgMyAzIDMgMyAzEDMAMwAzADMAMwAzADLwMuAy8DLgMuAy0DLQMtAy0DLQMtAywDLAMsAysDLAMsAysDKwMrAyoDKgMqAyoDKgMqAysDKgMqAyoDKQMqAyoDKgMpAykDKAMoAygDKAMoAycDJwMnAycDJgMmAyYDJgMmAyYDJQMlAyQDJQMmAyQDJAMkAyMDIwMiAyEDIQMhAyIDIgMhAyADIQMfAx8DIAMfAx8DHgMeAx4DHgMeAx4DHgMhAx8DHwMeAx4DHQMeAx0DHQMdAxwDHAMcAxwDHQMcAx0DHQMcAxwDHQMeAx0DHQMdAx0DHAMcAx0DHQMcAxwDHAMbAxsDGwMbAxoDGgMaAxoDGgMaAxoDGQMaAxoDGgMaAxoDGQMZAxkDGQMZAxkDGQMZAxgDGAMXAxcDGAMWAxUDFgMSAxUDFAMSAxQDEwMSAxIDEQMQAxADEAMRAxADEAMPAw8DDgMOAw4DDQMNAw0DCwMKAwoDCQMJAwkDCAMHAwcDBwMHAwYDBgMGAwUDBAMEAwQDBAMCAwMDAwMCAwIDAgMBAwEDAQMBAwEDAAMAA/8C/gL+Av4C/gL9Av0C/gL9Av4C/gL+Av4CAAP/Av8C/gL/Av8C/QL+Av4C/gL9Av0C/gL+Av4C/gL+Av8CAAMAAwADAAMAAwMDAwMDAwQDAgMFAwoDBAMEAwMDAwMEAwQDBAMEAwQDBQMFAwUDBQMEAwQDBQMEAwQDBAMFAwUDBgMGAwYDBAMFAwUDBQMFAwQDAwMEAwQDBgMFAwYDBgMGAwcDBwMGAwYDBgMHAwcDBgMHAwcDBwMJAwgDCAMHAwYDBgMGAwcDBwMFAwUDBQMGAwcDBwMHAwcDBgMHAwgDCAMIAwgDCAMIAwgDCAMIAwcDBwMIAwgDCAMHAwcDCAMIAwcDBwMGAwcDCAMIAwgDCAMIAwgDBwMGAwYDBgMFAwQDBQMGAwYDBgM=";var mh=`
 vec3 solSwell(vec2 p,float time){
   vec2 u=vec2(.091,.037),v=vec2(-.029,.138);
   float a=dot(p,u)-1.14*time,b=dot(p,v)-1.46*time;
   vec2 grad=.113*cos(a)*u+.062*cos(b)*v;
   return vec3(.113*sin(a)+.062*sin(b),grad);
 }
`;function f0(s,t,e){let{N:i,M:n,ys:r,st:o,dx:a,dz:c}=s,l=new Uint8Array(r.length*2);for(let p=0;p<r.length;p++)l[2*p]=Math.max(0,Math.min(255,Math.round(179+r[p]*8)));let[h,f]=t.zones.bridge;for(let p=h;p<f;p+=2.4){if(t.gap.voidAt(p))continue;let x=t.main.sample(p),m=x.x-x.y*e.x/e.y,g=x.z-x.y*e.z/e.y,y=Math.round((m-a)/o),A=Math.round((g-c)/o);for(let _=A-4;_<=A+4;_++)for(let M=y-4;M<=y+4;M++){let b=a+o*M-m,S=c+o*_-g,T=2*(_*(i+1)+M)+1,w=Math.abs(S*x.tx-b*x.tz),v=Math.abs(b*x.tx+S*x.tz),E=Math.min(1,(x.wall+3-w)*.23,(4.76-v)*.36);E>0&&(l[T]=Math.max(l[T],Math.round(255*E)))}}let u=new Bi(l,i+1,n+1,us,mi);u.minFilter=u.magFilter=Qe,u.needsUpdate=!0;let d=new ue(a-.5*o,c-.5*o,1/((i+1)*o),1/((n+1)*o));return{coast:{value:u},bounds:{value:d}}}var gh=class{constructor(t){this.world=t,this.boats=new Gt,this.origins=new Map,this.breakers=new Gt,this.edge=new ve({uniforms:{foam:{value:t.foam},clock:t.m.time},transparent:!0,depthWrite:!1,side:De,forceSinglePass:!0,vertexColors:!0,vertexShader:mh+`
       uniform float clock;
       varying vec2 st;
       varying vec3 meta;
       varying vec2 pos;
       void main(){
         st=uv*2.-1.;meta=color;pos=position.xz;
         vec3 v=position;
         v.y+=.116+solSwell(pos,clock).x;
         gl_Position=projectionMatrix*viewMatrix*vec4(v,1.);
       }`,fragmentShader:`
       varying vec2 st;
       varying vec3 meta;
       varying vec2 pos;
       uniform float clock;
       uniform sampler2D foam;
       void main(){
         vec2 n=texture2D(foam,pos*.085+clock*vec2(.019,.037)).rg;
         float box=max(abs(st.x),abs(st.y));
         float d=mix(length(st),box,meta.x);
         float surge=sin(dot(pos,vec2(.48,.61))-clock*2.57);
         float crest=d-.52-.145*(n.r-.5)-.051*surge;
         float veil=(1.-smoothstep(.02,.32,abs(crest)))*smoothstep(.11,.72,n.y);
         float shade=(1.-smoothstep(.38,.71,d))*.61;
         float alpha=max(veil*meta.y,shade);
         if(alpha<.012)discard;
         gl_FragColor=vec4(mix(vec3(.008,.044,.058),vec3(.68,.92,1.05),veil*meta.y),alpha);
         #include <tonemapping_fragment>
         #include <colorspace_fragment>
       }`})}moor(t,e,i,n,r,o,a=!1){let c=Math.sin(r),l=Math.cos(r);this.breakers.grid(this.edge,2,n>12?5:2,(h,f)=>{let u=i*(h*2-1),d=n*(f*2-1);return[t+l*u+c*d,0,e-c*u+l*d]},[a?1:0,o,0])}anchor(t,e,i,n,r){for(let[o,a]of this.boats.groups){let c=this.origins.get(o)||[];for(let l=c.length/2;l<a.p.length/3;l++)c.push(t,e);this.origins.set(o,c)}this.moor(t,e,i,n,r,.55)}finish(){let{scene:t,m:e}=this.world;for(let i of this.boats.flush(t,!1,!1)){let n=this.origins.get(i.material);i.geometry.setAttribute("mooring",new He(n,2));let r=i.material=i.material.clone();r.customProgramCacheKey=()=>"sol-buoyancy",r.onBeforeCompile=o=>{o.uniforms.tide=e.time,o.vertexShader=`uniform float tide;attribute vec2 mooring;
`+mh+o.vertexShader.replace("#include <begin_vertex>",`
         #include <begin_vertex>
         vec3 a=solSwell(mooring,tide);
         vec2 offset=position.xz-mooring;
         transformed.y+=a.x+dot(offset,a.yz);
         transformed.xz-=a.yz*position.y;
       `)}}this.breakers.flush(t,!1,!1),this.origins.clear()}};var{min:Hs,max:Gs,abs:yh,sin:T_,cos:E_,exp:C_,sqrt:D_,floor:vh,hypot:mS}=Math,xh=(s,t)=>{let e=Math.imul(s,16369)^Math.imul(t,72467);return e=Math.imul(e^e>>>13,1274126177),((e^e>>>16)>>>0)/2147483648-1};function Mr(s,t){let e=vh(s),i=vh(t),n=W(0,1,s-e),r=W(0,1,t-i);return Q(Q(xh(e,i),xh(e+1,i),n),Q(xh(e,i+1),xh(e+1,i+1),n),r)}function ju(s,t){return Mr(.006*s,.006*t)*.56+Mr(.019*s,.019*t)*.25+Mr(.039*s,.039*t)*.133+Mr(.083*s,.083*t)*.057}function Qu(s,t,e,i,n,r){return r*C_(-(((s-e)**2+(t-i)**2)/(n*n)))}function R_(s,t){let e=ju(s,t),i=Gs(0,(1e3-t)*.089)+Qu(s,t,836,-180,369,195)+Qu(s,t,1520,-618,321,153)+Qu(s,t,527,210,271,121),n=1;return n*=W(-80,258,s+41*e),n*=1-W(1680,2190,s+120*e),n*=1-W(752,1080,t+146*e),-46+n*(i+37+e*(.53*i+38))}function d0(s,t){if(t?.ys?.length===192237&&t?.dist?.length===192237)return u0(t.ys,t.dist,416,460,-376,-1510,6.5);let c=new Float32Array(192237).fill(290*290),l=new Array(192237),h=new Float32Array(192237),f=new Float32Array(192237),{inside:u}=s;for(let d of s.roads)for(let p=0;p<=d.N;p+=4){let x=d.list[p];x.roadId=d.id;let m=Math.round((x.x- -376)/6.5),g=Math.round((x.z- -1510)/6.5);for(let y=Gs(0,g-44);y<=Hs(460,g+44);y++){let A=-1510+y*6.5,_=(x.z-A)**2;for(let M=Gs(0,m-44),b=y*417+M;M<=Hs(416,m+44);M++,b++){let S=-376+M*6.5,T=(S-x.x)**2+_;T<c[b]&&(c[b]=T,l[b]=x)}}}for(let d=0,p=0;d<=460;d++)for(let x=0;x<=416;x++,p++){let m=-376+x*6.5,g=-1510+d*6.5,y=l[p],A=R_(m,g);if(c[p]=D_(c[p]),y){let M=m-y.x,b=g-y.z,S=b*y.tx-M*y.tz,T=c[p],w=S>0?1:-1,v=y.s+y.tx*M+y.tz*b,E=ju(m*1.18,g*1.18),D=y.y+ut(v-y.s,-7,7)*y.grade+ut(S,-18,18)*y.bank,P=y.roadId;P&&(v=s.roads[P].base(y.s));let I=v<348||v>6360||v>3650&&v<4535,k=D-.415,Z=w<0&&!P&&(v<1470||v>4570),V=I?33:17;if(v>4890&&v<5403&&(V=19),Z){let O=V+5+E*8,G=W(O,O+(I?19:39),T);k=Q(k,-18+9*E,G),(m<200||g>900||m>1650)&&T>85&&(A=Hs(A,-10))}else{let O=W(19,I?93:78,T),G=I?Gs(0,E*33+3):Gs(-38,11+76*E);w>0&&v>361&&v<835&&(G+=57),!P&&u(v,"tunnel",73)&&(G+=39),k+=G*O}if(P){if(P===2){let O=y.s/I_(s,P);k-=W(.13,.29,O)*(1-W(.74,.9,O))*31}}else for(let O of["bridge","viaduct"]){let[G,ct]=s.zones[O];if(v>=G-45&&v<=ct+45){let ot=W(55,148,T),gt=W(G-37,G+23,v)*(1-W(ct-24,ct+36,v)),Wt=O==="bridge"?-15:58+22*E;k=Q(k,Wt,gt*(1-ot)),O==="bridge"&&T>50&&T<132&&(A=Hs(A,Wt))}}if(A=Q(k,A,W(86,267,T)),P===s.bay.id){let O=y.s,G=w<0,ct=W(370,514,O)*(1-W(1010,1175,O)),ot=W(82,222,O)*(1-W(1395,1630,O)),gt=D-1.26;G?gt=Q(gt,-14+E*7,W(10,56+E*18,T)*ot):gt+=W(14,112,T)*Gs(8,43+68*E),gt=Q(gt,-7+E*2,ct*(G?1:1-W(16,37,T))),G&&(gt+=W(30,86,T)*(1-ot)*(18*E-15));let Wt=G?Q(A,-16+7*E,ot):A;A=Q(gt,Wt,W(109,245,T))}if(!P&&S>88&&S<219){let{lip:O,end:G}=s.gap,ct=W(O-57,O-6,v)*(1-W(G+130,G+178,v))*W(88,113,S)*(1-W(170,219,S));A=Q(A,Hs(A,-5+1.5*E),ct)}}let _=W(1480,1790,m)*W(-735,-875,g);A=Q(A,-20+7*Mr(m*.009,g*.009),_),f[p]=A}for(let d=0,p=0;d<=460;d++)for(let x=0;x<=416;x++,p++){let m=f[p],g=W(19,56,c[p]);if(g>0&&x>2&&x<414&&d>2&&d<458){let y=0;for(let A=-2;A<=2;A++)for(let _=-2;_<=2;_++)y+=f[p+A*417+_];m=Q(m,y*.04,g*.756)}h[p]=m}for(let d of s.roads)for(let p of d.gaps||[]){if(!p.custom)continue;let x=d.sample((p.lip+p.end)/2),m=Math.round((x.x- -376)/6.5),g=Math.round((x.z- -1510)/6.5),y=(p.end-p.lip)*.5,A=Math.ceil((y+108)/6.5);for(let _=g-A;_<=g+A;_++)for(let M=m-A;M<=m+A;M++){if(M<0||M>416||_<0||_>460)continue;let b=-376+M*6.5,S=-1510+_*6.5,T=_*417+M,w=p.vault?ut((b-x.x)*x.tx+(S-x.z)*x.tz,-y,y):0,v=Math.hypot(b-x.x-w*x.tx,S-x.z-w*x.tz)+4*Mr(b*.05,S*.05);p.sea&&(h[T]=Q(h[T],Gs(h[T],p.sea+4),1-W(79,95,v))),h[T]=Q(Hs(h[T],p.sea-7),h[T],W(43,67,v))}}return u0(h,c,416,460,-376,-1510,6.5)}function u0(s,t,e,i,n,r,o){function a(c,l,h){let f=ut((l-n)/o,1e-5,e-.001),u=ut((h-r)/o,1e-5,i-.001),d=vh(f),p=vh(u),x=p*(e+1)+d;return Q(Q(c[x],c[x+1],f-d),Q(c[x+e+1],c[x+e+2],f-d),u-p)}return{y:(c,l)=>a(s,c,l),distance:(c,l)=>a(t,c,l),ys:s,dist:t,N:e,M:i,dx:n,dz:r,st:o}}function I_(s,t){return s.roads[t].L}function p0(s,t,e,i){let{ys:n,N:r,M:o,dx:a,dz:c,st:l}=e,h=54;for(let g=0;g<o;g+=h)for(let y=0;y<r;y+=h){let A=Hs(r-y,h),_=Hs(o-g,h),M=!1;for(let S=g;!M&&S<=g+_;S++){let T=S*(r+1)+y;for(let w=T;w<=T+A;w++)if(n[w]>-.1){M=!0;break}}if(!M)continue;let b=new Gt;b.grid(i.field,A,_,(S,T,w,v)=>{let E=(g+v)*(r+1)+y+w,D=a+(y+w)*l,P=c+(g+v)*l;return[D,n[E],P,D/54,P/54]},(S,T,w,v)=>{let E=(g+v)*(r+1)+y+w,D=n[E],P=yh(D-n[E+(w?-1:1)])+yh(D-n[E+(v?-r-1:r+1)]),I=a+(y+w)*l,k=c+(g+v)*l,z=ju(I*.6,k*.6),Z=W(3,12,P-.9+z*2),V=.89+.64*z;return D<2?[1.65,1.31,1.04]:[Q(.61*V,1.13,Z),Q(.82*V,1.07,Z),Q(.69*V,1.2,Z)]},!0),b.flush(s,!1,!0)}let f=new Uint16Array(Uint8Array.from(atob(h0),g=>g.charCodeAt(0)).buffer),u=ii(16777215,{fog:!1,map:i.range});u.onBeforeCompile=g=>{g.fragmentShader=g.fragmentShader.replace("#include <map_fragment>",`
       vec3 mineral=texture2D(map,vMapUv).rgb;
       float slope=smoothstep(.522,.659,vMapUv.y);
       float mist=vColor.g;
       vec3 haze=mix(vec3(.576,.672,.729),vec3(.133,.218,.313),mist);
       vec3 vegetation=mix(mineral,vec3(dot(vec3(.22,.68,.10),mineral)),.33);
       diffuseColor.rgb=vegetation*(.414+.664*slope)+haze;
     `).replace("#include <color_fragment>","")};let d=new Gt,p=f.length,x=(g,y)=>{let A=-2.252+(.599-g)*xe,_=E_(A),M=T_(A),b=4173+213*Mr(_*11,M*11),S=1-(f[y%p]+1.62)/2048,T=W(-.62,.673,-M+.57*_),w=Gs(29,(S-.541)*b*1.983)*(.297+.697*T);return{x:_,z:M,depth:b,h:w,v:S,inland:T}};d.grid(u,p,6,(g,y,A,_)=>{let M=x(g,A),b=M.depth-165*(1-y);return[865+M.x*b,-32+y*(M.h+32),M.z*b,g,Q(.547,M.v,y)]},(g,y,A,_)=>{let M=x(g,A);return[1,(.25+.74*y)*(.57+.42*M.inland),1]}),d.flush(s,!1,!1);let m=new Gt;for(let g of[-1,1])for(let y of[!1,!0])m.grid(i.field,y?r:o,1,(A,_,M)=>{let b=y?M:g<0?0:r,S=y?g<0?0:o:M,T=a+b*l,w=c+S*l;return[T+(y?0:g*(1-_)*167),Q(-63,n[S*(r+1)+b],_),w+(y?g*(1-_)*167:0),A*55,_*4]},8095342);m.flush(s,!1,!1)}function m0(s,t,e,i,n,r){let o=new ve({uniforms:{clock:{value:0},sunDir:{value:t},mapN:{value:e.normal},foam:{value:n},caster:{value:new ue},...f0(i,r,t)},vertexShader:mh+`
 varying vec3 vP;
 uniform float clock;
 void main(){
    vP=(modelMatrix*vec4(position,1.)).xyz;
    vP.y+=solSwell(vP.xz,clock).x;
    gl_Position=projectionMatrix*viewMatrix*vec4(vP,1.);
 }`,fragmentShader:`
 uniform sampler2D mapN,foam,coast;uniform vec4 bounds,caster;
 uniform float clock;uniform vec3 sunDir;
 varying vec3 vP;
 void main(){
  vec3 eye=normalize(cameraPosition-vP);
  vec2 uv=vP.xz;
  vec2 r1=texture2D(mapN,uv*vec2(.004,.017)+clock*vec2(.0045,.0095)).xy-.5;
  vec2 r2=texture2D(mapN,uv.yx*vec2(.008,.029)-clock*.013).xy-.5;
  vec2 oblique=mat2(.84,.54,-.54,.84)*uv;
  vec2 shoal=texture2D(foam,oblique*vec2(.039,.086)+clock*vec2(.006,.023)).rg-.5;
  vec2 crosswind=texture2D(foam,uv.yx*vec2(.138,.061)+shoal*.014-clock*vec2(.046,.02)).rg-.5;
  vec2 slope=vec2(shoal.x-.43*crosswind.y,crosswind.x+.38*shoal.y);
  vec3 n=normalize(vec3((r1.x+r2.y)*.83+.61*slope.x,1.,(r1.y+r2.x)*.79+.49*slope.y));
  vec3 r=reflect(-eye,n);
  float spec=pow(max(0.,dot(r,sunDir)),174.);
  float fres=pow(1.-max(dot(n,eye),.0),3.);
  float far=1.-exp(-length(cameraPosition-vP)*.00101);
  float sh=.5+.23*sin(vP.x*.019+vP.z*.02);
  vec2 uvCoast=(uv-bounds.xy)*bounds.zw;
  vec2 depthAndShade=texture2D(coast,clamp(uvCoast,.0,1.)).rg;
  float bed=(depthAndShade.x*255.-179.)*.125;
  if(min(min(uvCoast.x,uvCoast.y),min(1.-uvCoast.x,1.-uvCoast.y))<=.0)bed=-25.;
  if(vP.y>10.)bed=-9.;
  float surf=smoothstep(-15.,.6,bed);
  vec3 c=mix(vec3(.007,.073,.136),vec3(.009,.222,.262),sh);
  c=mix(c,vec3(.024,.424,.389),surf*.76);
  c*=.95+.375*shoal.x+.195*crosswind.g+.22*(vP.y>10.?0.:vP.y);
  c=mix(c,vec3(.36,.592,.78),.76*fres)+vec3(.047,.067,.079)*r2.y;
  // The run-up and retreat follow depth contours rather than a line
  // parallel to the camera. Mesh and CPU share the same height field.
  float tide=bed+1.27*shoal.g+.69*crosswind.x;
  float rolling=.5+.5*sin(tide*2.-clock*2.+uv.y*.113);
  float wash=smoothstep(-4.1,.5,tide)*(.28+.76*rolling);
  float crest=smoothstep(.35,.60,slope.y+.61*slope.x)*(.073+.19*rolling);
  float breaker=wash*smoothstep(-.35,.23,shoal.x+crosswind.y+.22*rolling);
  c=mix(c,vec3(.59,.84,.91),clamp(breaker+crest,.0,.86));
  c+=vec3(.094,.137,.16)*pow(max(.0,.43+.58*slope.x+.43*slope.y),4.);
  float shadow=depthAndShade.y*.58;
  if(caster.w>.0){
     vec2 d=uv-caster.xy+shoal*.44;
     float a=length(d)/(1.93+caster.z*.23);
     shadow=max(shadow,caster.w*(1.-smoothstep(.29,1.16,a)));
  }
  c*=1.-shadow;
  c=mix(c,vec3(.656,.736,.802),far);
  c+=vec3(1.,.762,.53)*spec*2.85*(1.-shadow);
  gl_FragColor=vec4(c,1.);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
 }`}),a=new ti(2700,3e3,110,112),c=a.attributes.position;for(let h=0;h<c.count;h++){let f=c.getX(h),u=c.getY(h);c.setXY(h,yh(f)>1349?Math.sign(f)*8e3:f,yh(u)>1499?Math.sign(u)*8e3:u)}let l=new le(a,o);l.position.x=826,l.rotation.x=-Math.PI/2,s.add(l);for(let h of r.roads)for(let f of h.gaps||[])if(f.sea){let u=h.sample((f.lip+f.end)/2),d=f.vault?(f.end-f.lip)*.5:0,p=new ti(150,2*d+150,36,54),x=p.attributes.position;for(let g=0;g<x.count;g++){let y=x.getX(g),A=x.getY(g),_=ut(A,-d,d),M=Math.min(1,75/Math.max(.01,Math.hypot(y,A-_))),b=y*M,S=_+M*(A-_);x.setXYZ(g,-u.tz*b+u.tx*S,0,u.tx*b+u.tz*S)}p.computeVertexNormals();let m=new le(p,o);m.position.set(u.x,f.sea,u.z),s.add(m)}return o.uniforms}var Zu=309;function g0(s,t,e){let i=t.roads[1],n=i.sample(Zu),r=_e(301),o=3424585,a=14981923,c=15128244,l=7896701,h=new Gt,f=(g,y,A)=>rt(n,g,y,A),u=(g,y,A,_,M,b,S)=>_t(h,e.solid,n,g,y,A,_,M,b,S),d=(g,y,A,_,M,b,S,T)=>h.beam(e.solid,f(g,y,A),f(_,M,b),S,S,T);for(let g of[-1,1]){let y=g*8.15;u(y,.26,0,2.77,3.2,7.18,8945518),u(y,10.12,0,2.43,.52,6.88,o);for(let A of[-1,1]){let _=A*2.95;u(y,5.46,_,.71,9.82,.57,a);for(let M of[-1,1])u(y+.38*M,5.46,_,.12,9.82,.72,a);for(let M=0;M<5;M++){let b=1.88+M*1.54;u(y,b,_,.88,.186,.76,o),M<4&&d(y,b,_,y,b+1.54,0,.127,l)}d(y,7,_,y-g*2.95,10.03,_,.235,a);for(let M=0;M<6;M++)u(y-g*.493,2+M*.415,_,.054,.218,.61,o);_t(h,e.flat,n,y,10.92,_,.165,.341,.178,16744486)}for(let A=0;A<2;A++){let _=2.36+A*3.87;d(y,_,-2.95,y,_+3.75,2.95,.211,o),d(y,_,2.95,y,_+3.75,-2.95,.211,o)}for(let A=0;A<3;A++){let _=[];for(let M=0;M<=18;M++){let b=i.sample(n.s-48+M*5.33);_.push(rt(b,g*(b.wall+.68),1.31+A*.49))}h.tube(e.solid,_,.212,A===1?4355699:10855320,7,!0);for(let M=0;M<_.length;M+=2){let b=i.sample(n.s-48+M*5.33);_t(h,e.solid,b,g*(b.wall+.68),1.31+A*.49,0,.48,.48,.147,o)}}for(let A=0;A<9;A++){let _=i.sample(n.s-48+A*10.66);_t(h,e.solid,_,g*(_.wall+.88),.73,0,.39,3.71,.38,l),_t(h,e.flat,_,g*(_.wall+.65),2.49,0,.167,.137,.27,16563029)}}for(let g of[-1,1]){let y=2.94*g;u(0,10.11,y,19.31,.567,.412,a),u(0,11.59,y,19.31,.182,.246,o);for(let A=-9;A<=9;A++)d(A,10.24,y,A+.5,11.54,y,.104,a),d(A+.5,11.54,y,A+1,10.24,y,.104,a)}for(let g=-3;g<=3;g++)u(g*2.92,10.14,0,.22,.291,6.56,o);u(0,9.76,0,17.04,.42,.561,o);for(let g of[-8,8])u(g,9.79,0,2.31,.26,5.8,l),_t(h,e.flat,n,g,9.58,-1.57,1.23,.148,.335,16774339);s.addLocal(n,h,357);let p=new Gt,x=new be,m=new be;for(let g of[-1,1]){p.box(e.solid,[0,0,g*.38],[2.42,.61,.19],o);for(let y of[-1,1])p.beam(e.solid,[g*.95,0,y*.25],[g*1.36,-1.45,y*.82],.084,.084,l),p.box(e.solid,[g*1.45,-2.12,y*.93],[.146,1.66,.16],o);p.box(e.solid,[0,-2.12,g*.965],[2.9,1.36,.13],a),p.box(e.solid,[g*1.43,-2.12,0],[.166,1.36,1.97],a);for(let y=-2;y<=2;y++)p.beam(e.solid,[y*.528+.105,-2.43,g*1.043],[y*.528-.125,-2.76,g*1.043],.185,.084,o);p.box(e.solid,[0,-1.48,g*1.012],[3.23,.135,.129],o)}p.box(e.solid,[0,-2.89,0],[2.95,.21,1.96],o);for(let g=0;g<19;g++)p.ball(e.solid,[(r()-.5)*2.26,-1.46+r()*.167,(r()-.5)*1.39],[.37+r()*.25,.29+r()*.29,.36],r()>.48?c:9406846,6,4);p.flush(x,!0,!0),m.position.set(...f(0,9.57,0)),m.rotation.y=-n.yaw,m.add(x),s.scene.add(m),s.detail.push({g:m,x:n.x,z:n.z,r:300,animate:g=>{x.position.x=6.88*Math.sin(g*.649+.38),x.rotation.z=.047*Math.sin(g*.649-.37)+.013*Math.cos(g*1.881)}})}var{cos:y0,sin:Ju,min:v0,max:RS,abs:L_,floor:P_}=Math;function wr(s,t,e,i,n,r,o=0,a=!1,c=!0){let l=[257,796,1345][r],h=[.584,.962,.304][r]*i*(.886+n()*.241),f=(n()-.5)*.153,u=c?2:1,d=n()<.5?-1:1,p=r===0?.77:r===1?.777:.88,x=.625+n()*.4,m=[x*(.97+n()*.18),x,x*(1.031+n()*.17)];for(let g=0;g<u;g++){let y=o+g*1.57,A=y0(y),_=Ju(y),M=a?i*1.142:i,b=c?5:3;s.grid(t.tree,1,b,(S,T)=>{let w=Q(a?433:994,2,T),v=r===0?0:r===1?w<290?476:493:1269,E=r===0?475:r===1?w<307?1266:1209:1516,D=Q(v,E,S),P=(D-l)/(r===0?482:r===1?791:304)*h*d,I=e[0]+A*P+f*M*T,k=e[2]+_*P;return[I,e[1]+T*M,k,D/1536,1-w/1024]},(S,T)=>{let w=p+.21*T;return[m[0]*w,m[1]*w,m[2]*w]})}}function x0(s,t,e,i,n,r,o){let a=7+P_(o()*3),c=o()*6,l=i*(o()-.5)*.67,h=(i+n)*.042,f=Xt(a+1,d=>.719+o()*.455);f[a]=f[0];let u=.656+o()*.465;s.grid(t.cliff,a,6,(d,p,x,m)=>{let g=d*xe+c,y=[.87,1.061,1.036,.974,.917,.72,1e-4][m]*f[x],A=y0(g)*y*i,_=Ju(g)*y*r,M=[-.47,-.16,.233,.499,.762,.886,.944][m]+.082*Ju(g*2+c+m*.47)*v0(1,(1-p)*5);return[e[0]+A+l*p,e[1]+n*M,e[2]+_,d*h*2.52+.08*p,M*h*.886]},(d,p)=>{let x=u*Q(.317,.94,p);return[x*.873,x*.937,x*1.043]})}function _0(s,t,e,i){let n=_e(9345),{main:r,L:o,inside:a}=t,c=(h,f,u,d)=>{let p=r.project(u.x,u.z,h.base(f),7),x=h.project(u.x,u.z,f,7);return p.distance>p.wall+d&&x.distance>x.wall+d};for(let h=0;h<o;h+=122){let f=new Gt,u=new Gt;for(let d=0;d<11;d++){let p=h+11.09*d;if(p>=o||r.gap.voidAt(p,61)||a(p,"bridge",8)||a(p,"viaduct",12))continue;let x=p<355||p>o-449||p>6464&&p<6895;for(let m of[-1,1]){let g=r.sample(p);if(m===1&&p>4689&&p<4798)continue;let y=m===1&&p>346&&p<855||p>1450&&p<2557&&m<0||p>2690&&p<3690||m===1&&p>4759&&p<5482,A=m<0&&!(p>1500&&p<4698);if(!x&&(y||n()>.626)&&!A){let _=y?5.66+n()*12:3.5+n()*3.704,M=r.sample(p,m*(g.wall+6.55+_)),b=e.y(M.x,M.z);b>2&&e.distance(M.x,M.z)>_+17&&x0(f,i,[M.x,b-1,M.z],_,y?9.9+_*.78+n()*18.8:3.51+n()*6.43,_*.84,n)}if(!a(p,"tunnel",23)){if(x){if(d%2===0||n()>.62){let _=m===1&&v0(p,o-p)<141||m===-1&&(p>o-105||p>45&&p<99),M=r.sample(p,m*(g.wall+(_?12.6:4.1)+n()*2.05));e.distance(M.x,M.z)>g.wall+2&&wr(f,i,[M.x,M.y-.94,M.z],11+n()*6,n,0,g.yaw+.125,!1,!0)}}else for(let _=0;_<7;_++){let M=r.sample(p+(n()-.5)*10,m*(g.wall+3+n()*(_&&_!==5?48:9))),b=e.y(M.x,M.z);if(e.distance(M.x,M.z)<17.67||b<.54||y&&_===0&&n()>.38)continue;let T=_===1||_===3||_===5,w=T?1:n()<(p<1688?.126:.56)?2:1,v=T?1.587+n()*2.689:w===1?6.743+n()*7.51:7.181+n()*10.38;wr(f,i,[M.x,b-(T?.63:1.429),M.z],v,n,w,g.yaw+n()*.918,T,!0)}for(let _=0;_<3;_++){let M=r.sample(p+(n()-.5)*51,m*(61+n()*158)),b=e.y(M.x,M.z);e.distance(M.x,M.z)<55||b<2.71||wr(u,i,[M.x,b-4,M.z],13.7+n()*18,n,n()<.23?2:1,g.yaw+n()*1.52,!1,!1)}}}}s.addLocal(r.sample(h+61),f,542),s.addLocal(r.sample(h+61),u,837,!1)}let l=_e(24543);for(let h=-1440;h<1250;h+=246)for(let f=-198;f<2170;f+=246){let u=new Gt;for(let d=0;d<12;d++){let p=f+l()*246,x=h+l()*246,m=e.y(p,x);if(m<4||m>249||e.distance(p,x)>307)continue;let g=l()>.36?1:2,y=5+Math.floor(14*l());for(let A=0;A<y;A++){let _=p+(l()+l()-1)*74,M=x+(l()+l()-1)*74,b=e.y(_,M);b<2||e.distance(_,M)<63||L_(e.y(_+4,M+3)-b)>8||wr(u,i,[_,b-2.2,M],7.1+l()*13.75,l,g,l()*3.13,!1,!1)}}s.addLocal({x:f+123,z:h+123},u,917,!1)}for(let h of t.cuts){if(h.bay){let u=_e(744);for(let d=115;d<h.L-105;d+=218){let p=new Gt;for(let x=0;x<18;x++)for(let m of[-1,1]){let g=d+12*x,y=h.sample(g,m*(13.5+u()*17)),A=e.y(y.x,y.z);if(A<1||e.distance(y.x,y.z)<11.5)continue;let _=g>1150?2:0;wr(p,i,[y.x,A-1.34,y.z],7+u()*9,u,_,y.yaw+u())}s.addLocal(h.sample(d+105),p,611)}continue}let f=new Gt;for(let u=92;u<h.L-103;u+=4.36)for(let d of[-1,1]){let p=h.sample(u,d*(10.6+n()*5.969)),x=e.distance(p.x,p.z);if(h.gap?.voidAt(u,61)||x<8.22||!c(h,u,p,2.22))continue;let m=e.y(p.x,p.z);if(h.id===1){if(Math.abs(u-Zu)<8)continue;u%57<14&&c(h,u,p,5.33)&&x0(f,i,[p.x,m,p.z],3.07+n(),4.14+n()*10,3.58,n),n()<.783&&wr(f,i,[p.x,m-1.61,p.z],n()*10+6,n,1,p.yaw)}else n()<.23&&wr(f,i,[p.x,m-2,p.z],n()*14+14,n,2,p.yaw)}s.addLocal(h.sample(h.L/2),f,770)}}var{sin:wi,cos:$i,PI:M0,min:N_}=Math,qs=16756017,tn=1188659,Pa=16774623,Ws=1337772,_h=11553062,Na=s=>({...s,grade:0,bank:0});function U_(){let s=ei(1024,192,(t,e,i)=>{t.fillStyle="#102334",t.fillRect(0,0,e,i),t.fillStyle="#ffac31",t.fillRect(0,0,185,i),t.fillRect(185,i-9,e-185,9),t.strokeStyle="#102334",t.lineWidth=22,t.beginPath(),t.moveTo(139,145),t.lineTo(56,54),t.moveTo(52,135),t.lineTo(52,51),t.lineTo(133,51),t.stroke(),t.fillStyle="#fffae9",t.textBaseline="middle",t.font='italic 900 140px "Barlow Condensed", Impact, sans-serif',t.fillText("SIREN BAY",211,90,557),t.fillStyle="#ffb03c",t.font='900 90px "Barlow Condensed", Impact, sans-serif',t.fillText("2.13",805,67,173),t.font='800 45px "Barlow Condensed", Impact, sans-serif',t.fillText("KM  /  PASS",799,138,188)});return ii(16777215,{map:s})}function k_(s,t,e){let i=new Gt,n=t.bay,r=t.main,o=U_();for(let[c,l]of[[n.start-165,!1],[n.start-39,!0]]){let h=r.sample(c),f=-h.wall-1,u=l?-7.6:f+.9,d=l?6.97:4.27,p=l?11.65:8.77;_t(i,e.solid,h,f,d*.5,0,.46,d+1,.54,tn),_t(i,e.solid,h,f,.75,0,.75,1.62,.79,qs),i.beam(e.solid,rt(h,f,d-2.94),rt(h,u+1,d),.26,.27,tn),_t(i,e.solid,h,u,d,0,p+.16,.1875*p+.15,.34,tn);let x=(m,g)=>rt(h,u+p*m,d+p*.1875*g,-.2);i.quad(o,x(-.5,-.5),x(.5,-.5),x(.5,.5),x(-.5,.5))}for(let c=n.start-110;c<n.start+17;c+=7.8){let l=r.sample(c),h=-6.5-2.64*W(n.start-83,n.start+12,c);for(let f of[-1,1])i.beam(e.flat,rt(l,h-.67,.067,1.62),rt(l,h+.34+1.01*f,.067,-1.12+.47*f),.36,.023,qs)}let a=n.sample(50);for(let[c,l]of[[15,180],[n.L-135,n.L-12]]){let h=new Gt;for(let f=c;f<l;f+=8){let u=n.sample(f),d=u.w-1;for(let p of[-1,1])_t(h,e.flat,u,p*d,.044,0,.28,.026,4,qs)}s.addLocal(n.sample((c+l)/2),h,465)}s.addLocal(a,i,651)}function O_(s,t,e){let i=new Gt;for(let[n,r]of t.strips){let o=(a,c,l)=>rt(t.sample(a),c,l);for(let a=n;a<r;a+=1.2){let c=N_(a+1.2,r);for(let[l,h,f]of[[-3.9,3.9,tn],[-3.9,-3.68,qs],[3.68,3.9,qs]])i.quad(e.flat,o(a,l,.043),o(a,h,.043),o(c,h,.043),o(c,l,.043),f)}for(let a=n+5;a<r;a+=6.7)for(let c of[-1,1]){let l=c*3.26;i.quad(e.flat,o(a,0,.073),o(a-1.46,0,.073),o(a-4,l,.073),o(a-2.54,l,.073),qs)}}s.addLocal(t.sample(1270),i,956);for(let n=411;n<1225;n+=212){let r=new Gt;for(let o=n;o<n+211;o+=26.5){let a=Na(t.sample(o)),c=a.y+7;for(let l of[-1,1])_t(r,e.solid,a,l*4.3,-c*.5-1.29,0,2,c,3,9997434),_t(r,e.solid,a,l*(a.wall+.15),1.49,0,.15,2.8,.16,tn),_t(r,e.flat,a,l*(a.wall+.15),2.4,0,.17,.78,.17,qs)}s.addLocal(t.sample(n+106),r,636)}}function F_(s,t,e,i,n,r,o){let a=Na(e);s.grid(t.cliff,48,26,(c,l)=>{let h=M0*(1-c),f=l*xe,d=(.98+(wi(h*12+o)*.095+$i(h*19-f*3)*.064+wi(h*33+5*f)*.046))*(.88+.36*$i(h*2)**2),p=(i+d*6.6*$i(f))*$i(h)+1.65*wi(4*h+o),x=-14+(n+14+d*8*$i(f))*wi(h)+wi(h*7)*1.5,m=d*r*wi(f)+3.5*wi(h*4+o);return[...rt(a,p,x,m),c*6,l*3]},(c,l)=>{let h=.83+.2*$i(l*xe)+.07*wi(c*33);return[h*1.45,h*1.17,h*.92]})}function A0(s,t,e,i,n,r){s.grid(t.cliff,18,13,(o,a)=>{let c=o*xe,l=W(.79+.095*wi(r),1,a),h=.06*wi(a*37+r)+.033*$i(a*18+c*3),f=(1-(.49+.18*$i(r))*a+h)*(1+.14*$i(c*5+r)+.07*wi(c*9+a*6)),u=e.y-11+a*(n+11)+a*(1-l)*(2.4*$i(4*c)+4*wi(c+r)),d=i*f*(1-l);return[e.x+d*$i(c)+a*i*.19*wi(r),u,e.z+d*wi(c),o*3,a*2]},[1.33,1.12,.94],!0)}function z_(s,t,e,i,n,r){let o=(u,d,p=0)=>rt(i,u*n,d*n,p*n);t.tube(e.solid,[o(0,-6),o(0,15.7)],u=>n*(6.35-2.18*u),15852745,24,!0),t.tube(e.solid,[o(0,15.6),o(0,20.8)],u=>n*(5.2-5.08*u),r%2?Ws:_h,24,!0);for(let u of[2,12.6,15.4])t.tube(e.solid,[o(0,u),o(0,u+.45)],n*(5.89-.104*u),u===2?Ws:tn,24);for(let u of[-1,1])for(let d=0;d<5;d++){let p=u*d*.61,x=wi(p)*4.74,m=-$i(p)*4.74;t.beam(e.solid,o(x,7.3,m),o(x,9.7,m),.93*n,.86*n,tn)}let c=o(0,14,-5.77);t.beam(e.solid,o(0,14),c,1*n,1*n,tn);let l=new Gt,h=new be,f=new be;h.add(f),h.position.set(...c),h.rotation.y=-i.yaw,f.scale.setScalar(n);for(let u=0;u<8;u++){let d=u*M0/4,p=(x,m,g=0)=>[x*$i(d)-m*wi(d),x*wi(d)+m*$i(d),g];l.beam(e.solid,p(.2,0),p(12.4,0),.19,.19,tn),l.tri(e.solid,p(2,0,.04),p(11.7,.05,.04),p(10.9,3,.04),Pa),l.tri(e.solid,p(10.88,3),p(11.7,.02),p(11.92,3.42),r%2?Ws:_h),l.beam(e.solid,p(11.89,3.43),p(12.2,0),.07,.07,tn)}l.ball(e.solid,[0,0,.11],[.78,.78,.53],_h),l.flush(f,!1,!0),s.scene.add(h),s.detail.push({g:h,x:i.x,z:i.z,r:780,animate:u=>f.rotation.z=u*(.29+.031*r)+r})}function B_(s,t,e,i,n){let r=5+6*i(),o=8+i()*5,a=8+i()*5,c=[16775399,16773325,15852486,16768431][Math.floor(i()*4)],l=i()<.35?2594456:Ws,h=(f,u,d,p,x,m,g)=>_t(s,t.solid,e,f,u,d,p,x,m,g);if(h(0,(r-8)/2,0,o,r+8,a,c),h(0,r,0,o+.53,.42,a+.53,Pa),n){let f=r+5;h(0,r+2.52,0,6.6,5,6.6,Pa),h(0,f,0,7,.34,7,Ws),s.ball(t.solid,rt(e,0,f,0),[3.25,3.35,3.25],Ws,18,12),s.ball(t.solid,rt(e,0,f+3.48),[.25,.41,.25],qs,8,6);for(let u=-1;u<=1;u++)h(2*u,r+2.6,-3.29,.9,2,.12,tn),h(-3.29,r+2.6,2*u,.12,2,.9,tn)}else h(o*.25,r+1.1,1,1.2,2.2,1.2,Pa),h(o*.25,r+2.25,1,1.47,.3,1.47,_h);for(let f=-1;f<=1;f++){let u=f*a*.295,d=f*o*.276;h(-o*.5,r-2.1,u,.12,2.3,1.31,tn),h(d,r-2.1,-a*.5,1.34,2.3,.12,tn),h(-o*.5,r-3.34,u,.62,.18,2.34,l);for(let p of[-1,1])h(-o*.5,r-2.1,u+p*.978,.18,2.23,.49,l),h(d+p*.98,r-2.1,-a*.5,.49,2.23,.18,l)}if(i()<.51){h(-o*.5,r-3.72,0,2.8,.27,a*.91,Pa),h(-o*.5-1.29,r-2.64,0,.08,.132,a*.91,Ws);for(let f=-5;f<=5;f++)h(-o*.5-1.29,r-3.23,f*.089*a,.088,1.16,.088,Ws)}}function w0(s,t,e){let i=t.bay,n=s.land,r=_e(940);k_(s,t,e),O_(s,i,e);let o=new Gt;for(let[c,l,h,f]of[[534,23,27,14],[918,26,34,18]]){let u=Na(i.sample(c));u.y=0,F_(o,e,u,l,h,f,c);for(let d of[-1,1]){let p=i.sample(c+9,d*(l+6));p.y=0,A0(o,e,p,10,h-.9,c*d)}}for(let[c,l,h,f]of[[405,-53,35,14],[449,-71,46,20],[564,-78,18,12],[612,-137,46,24],[661,-163,58,21],[871,-75,24,15],[974,-79,42,16],[997,-112,33,17],[1090,-93,26,11]]){let u=i.sample(c,l);u.y=0,A0(o,e,u,f,h,c)}s.addLocal(i.sample(740),o,1190);for(let[c,l]of[[306,491],[593,857],[973,1232],[1475,1790]]){let h=new Gt;for(let f=c;f<l;f+=19.8)for(let u=0;u<3;u++){if(r()<.31)continue;let d=Na(i.sample(f+5*r(),43+u*24+4*r()));n.distance(d.x,d.z)<27||(d.y=n.y(d.x,d.z)-.51,!(d.y<1)&&B_(h,e,d,r,r()<.21))}s.addLocal(i.sample((c+l)*.5),h,830)}let a=new Gt;for(let[c,[l,h,f]]of[[335,31,.84],[655,29,1.03],[1021,34,.91],[1276,31,1.2],[1447,-24,1.29],[1531,-34,1.13],[1636,-31,1],[1815,31,.92]].entries()){let u=Na(i.sample(l,h));u.y=n.y(u.x,u.z)-.3,!(u.y<1)&&z_(s,a,e,u,f,c+1)}s.addLocal(i.sample(1100),a,1510)}function V_(s){let t="#111b23",e="#ffc432",i="#fffcef",n=ei(1024,160,(r,o,a)=>{r.fillStyle=t,r.fillRect(0,0,o,a),r.lineWidth=4,r.strokeStyle=e,r.strokeRect(6,6,o-12,a-12),r.fillStyle=e,r.fillRect(12,12,186,a-24),r.fillStyle=t,r.beginPath(),r.moveTo(27,122),r.lineTo(95,93),r.lineTo(95,132),r.lineTo(27,132),r.fill(),r.fillRect(149,102,34,30),r.lineWidth=8,r.strokeStyle=t,r.setLineDash([10,7]),r.beginPath(),r.moveTo(38,98),r.quadraticCurveTo(119,18,174,82),r.stroke(),r.setLineDash([]),r.beginPath(),r.moveTo(174,60),r.lineTo(176,86),r.lineTo(150,84),r.stroke(),r.textBaseline="middle",r.textAlign="center",r.font='900 128px "Barlow Condensed", Impact, sans-serif',r.fillStyle=i,r.fillText(s.vault?Math.round(s.end-s.lip)+" M":"JUMP",360,74,262),r.fillStyle=e,r.fillRect(516,24,4,112),r.font='900 146px "Barlow Condensed", Impact, sans-serif',r.fillText(s.advice+"+",686,74,284),r.textAlign="left",r.fillStyle=i,r.font='900 59px "Barlow Condensed", Impact, sans-serif',r.fillText("KM/H",851,53,143),r.font='800 39px "Barlow Condensed", Impact, sans-serif',r.fillText(Math.ceil(s.advice/1.609344)+" MPH",852,105,143)});return ii(16777215,{map:n})}var An=1779246,Ua=16757279,b0=11958321,ys=6648186;function Ku(s,t,e,i){let n=t.wall+.53,r=5.35,o=7.76;for(let c of[-1,1]){let l=n*c;_t(s,e.solid,t,l,3.67,0,.53,8.19,.62,ys),_t(s,e.solid,t,l,.65,0,.96,1.72,.96,An);for(let h=0;h<3;h++)_t(s,e.flat,t,l,1.84+.49*h,0,.557,.22,.646,Ua);s.beam(e.solid,rt(t,l,3.72),rt(t,l-c*2.12,5.62),.168,.23,ys)}for(let c of[r+.34,o-.52])_t(s,e.solid,t,0,c,0,2*n,.253,.57,An);for(let c=-10;c<10;c++)s.beam(e.solid,rt(t,c*n*.1,c%2?o-.52:r+.34),rt(t,(c+1)*n*.1,c%2?r+.34:o-.52),.098,.114,ys);let a=Math.min(7.43,n-.42);_t(s,e.solid,t,0,(o+r)*.5,-.38,2*a+.13,o-r+.13,.26,An),s.quad(i,rt(t,-a,r,-.68),rt(t,a,r,-.68),rt(t,a,o,-.68),rt(t,-a,o,-.68));for(let c of[-1,1])for(let l=0;l<(n>11?3:0);l++){let h=c*(a+1+l*1.26);for(let f of[-1,1])s.beam(e.flat,rt(t,h,6.47,-.41),rt(t,h+f*.46,5.67,-.41),.193,.21,Ua),s.beam(e.flat,rt(t,h,7.19,-.41),rt(t,h+f*.46,6.39,-.41),.193,.21,Ua)}}function S0(s,t,e,i,n){let r=e.wall+.57,o=(l,h,f)=>rt(e,l,h,i*f),a=l=>[o(l,0,0),o(l,-.15,.06*n()),o(l,-.35-n()*.48,.62*n()),o(l,-1.12-n()*.44,n()*.35),o(l,-1.76,0)],c=a(-r);for(let l=1;l<=64;l++){let h=r*(l/32-1),f=a(h);for(let u=0;u<4;u++){let d=.21+n()*.15;s.quad(t.solid,c[u],f[u],f[u+1],c[u+1],u===0?3553852:[d,d*.937,d*.855])}if(l%2===1){let u=.43+n()*.74;for(let d of[0,1]){let p=-.36-d*.98,x=o(h,p,.35+u*.42);s.beam(t.solid,o(h,p,-.18),x,.046,.046,6501919),s.beam(t.solid,x,o(h+n()*.42-.21,p-.08-n()*.52,u+.62),.043,.043,b0)}}l%8===4&&(_t(s,t.solid,e,h,-.906,i*.46,1.24,.811,.42,An),_t(s,t.solid,e,h,-.875,i*.69,1.06,.11,.086,b0)),c=f}for(let l of[-1,1]){let h=l*(e.wall+.32);_t(s,t.solid,e,h,.17,0,.63,.81,.094,9079168),s.beam(t.solid,o(h,1,-.34),o(h+l*.45,.56,.91),.074,.12,ys),s.beam(t.solid,o(h+l*.45,.56,.91),o(h+l*.66,-.53,1.46),.074,.12,ys)}}function T0(s,t,e){for(let i of t.roads)for(let n of i.gaps||[])H_(s,i,n,e);for(let i of t.roads)for(let n of i.crests||[])W_(s,i,n,e);q_(s,t.main,e)}function H_(s,t,e,i){let n=new Gt,r=_e(e.first+6077),o=V_(e);Ku(n,t.sample(e.warning),i,o),Ku(n,t.sample(e.lip-85),i,o),e.vault&&G_(n,t,e,i),S0(n,i,t.sample(e.lip),1,r),S0(n,i,t.sample(e.end),-1,r);let a=(l,h,f)=>rt(t.sample(l),h,f),c=e.padWidth;for(let l=0;l<32;l++){let h=e.padStart+1.5*l,f=(u,d,p,x,m)=>n.quad(m,a(h,u,p),a(h,d,p),a(h+1.5,d,p),a(h+1.5,u,p),x);f(-c,c,.048,346198,i.flat);for(let u of[-1,1]){let d=u*c;if(f(d-.092,d+.092,.065,3538916,i.flat),l%4===0){let p=h+4.84;n.quad(i.flat,a(p,0,.079),a(p-1.37,0,.079),a(p-4.15,d*.86,.079),a(p-2.78,d*.86,.079),l%8?3735515:15073269)}}}if(e.custom)for(let l of[e.lip-27,e.end+29]){let h=t.sample(l),f=h.y-e.sea;if(e.vault){let u={...h,grade:0,bank:0},d=h.wall*.65,p=f+2,x=t.sample(l<e.lip?e.lip-2:e.end+2);_t(n,i.solid,u,0,-2.68,0,2*h.wall,2.54,5.42,7764603);for(let m of[-1,1]){let g=rt(u,m*d,-p),y=rt(u,m*d,-1.7);n.tube(i.solid,[g,y],A=>2.12+1.45*A**6,7632762,10),_t(n,i.solid,u,m*d,-f+.29,0,6.34,2.72,8.4,5330781),_t(n,i.flat,u,m*d,-f+1.25,0,6.42,.53,8.44,e.tint),n.beam(i.solid,rt(u,d*m,-f*.74),rt(x,m*d,-1.9),1.65,1.85,5463139),n.beam(i.solid,rt(u,d*m,-1.82),rt(x,m*d,-1.9),1.4,2.3,4278862),f>19&&n.beam(i.solid,rt(u,d*m,-f*.63),rt(u,0,-3),1.23,1.45,6779259)}continue}_t(n,i.solid,h,0,-2.23,0,2*h.wall,1.37,3.7,7962236);for(let u of[-1,1])_t(n,i.solid,h,u*h.wall*.62,-f*.5-2,0,2.16,f,3.35,6909803)}for(let l of[-1,1]){for(let u of e.vault?[]:[40,27,16,8])for(let d of[0,1]){let p=e.lip-u-1.87*d,x=l*.12,m=l*3.24;n.quad(i.stripe,a(p,x,.042),a(p-1.035,x,.042),a(p-3.41,m,.042),a(p-2.375,m,.042),d?16757788:16769921)}for(let u=0;u<29;u++){let d=e.lip-1.98-u*2.45,p=(t.id?4.03:10.07-.044*Math.max(0,49-u*2.45))*l,x=t.sample(d),m=(g,y,A=0)=>{let _=t.sample(g);return rt(_,l*(_.wall+.18*y-.042-A),y)};n.quad(i.solid,m(d,.03),m(d-2.47,.03),m(d-2.47,.61),m(d,.61),An);for(let g=0;g<2;g++){let y=d-.41-1.225*g;n.quad(i.flat,m(y,.04,.019),m(y-.58,.04,.019),m(y-.96,.576,.019),m(y-.38,.576,.019),Ua)}u<19&&!e.vault&&(n.quad(i.stripe,rt(x,p,.026),rt(x,p+l*.88,.026,-.72),rt(x,p+l*.88,.026,-1.47),rt(x,p,.026,-.75),15113763),u%2===0&&_t(n,i.flat,x,l*(x.wall+.234),.886,0,.163,.54,.2,16756018))}for(let u of[!0,!1]){let d=t.sample(u?e.lip-1.22:e.end+1.04),p=l*(d.wall+.36);_t(n,i.solid,d,p,1.92,0,.59,3.84,.55,An);for(let x=0;x<4;x++)_t(n,i.flat,d,p,.83+x*.84,0,.62,.416,.588,u?Ua:9041628);_t(n,i.flat,d,p,4.02,0,.372,.34,.373,16770723)}let h=28,f=(u,d)=>{let p=t.sample(e.end+.66+u*(e.catchLength-.66)/h);return rt(p,l*(p.wall+.21),d)};for(let u=0;u<=h;u++)if(n.beam(i.solid,f(u,.56),f(u,e.catcher+.04),.102,.105,ys),u%3===0&&n.beam(i.flat,f(u,e.catcher-.21),f(u,e.catcher+.08),.144,.148,8710864),u)for(let d of[1.5,e.catcher])n.beam(i.solid,f(u-1,d),f(u,d),.077,.068,ys);for(let u=0;u<4;u++){let d=e.end+1+u*3.27,p=a(d,l*(t.id?3:8.32),.024),x=a(d,l*(t.id?4.85:10.14),.024);n.quad(i.stripe,p,x,a(d+1.4,l*(t.id?4.85:10.14),.024),a(d+1.4,l*(t.id?3:8.32),.024),15393997)}}s.addLocal(t.sample(e.lip-86),n,537)}function G_(s,t,e,i){let n=e.gate,r=t.sample(n.s,n.x),o=e.tint;r.y=n.y,r.grade=r.bank=0;let a=(u,d,p=0)=>rt(r,d*Math.cos(u),d*Math.sin(u),p),c=(u,d,p,x,m,g,y=i.flat)=>{let A=Array.from({length:11},(_,M)=>a(u+d*M/10,p,x));s.tube(y,A,m,g,7,!0)},l=Math.PI/4;for(let u=0;u<8;u++){let d=u*l;c(d+.025,l-.05,7.07,0,.52,An,i.solid),c(d+.035,l-.07,7.02,-.48,.25,o),c(d+.063,l-.126,6.6,-.23,.073,16776931),c(d+.09,l-.18,7.56,0,.098,o),c(d+.064,.084,7.04,-.68,.118,16777197);for(let p=0;p<3;p++){let x=7.67+p*.4;for(let m of[-1,1])s.beam(i.flat,a(d,x,-.04),a(d+m*.049,x+.28,-.04),.11,.09,o)}}let h=(u,d,p)=>rt(t.sample(u),d,p),f=t.id?4.65:9.54;for(let u=e.first-30;u<e.first;u++){let d=t.get(u),p=t.get(u+1),x=(m,g,y,A,_)=>s.quad(_,rt(d,m,y),rt(d,g,y),rt(p,g,y),rt(p,m,y),A);x(-f,f,.041,u%2?2107702:2371387,i.flat);for(let m of[-1,1]){let g=f*m;if(x(g-.14,g+.14,.056,o,i.flat),x(g+.26*m,g+.67*m,.052,(e.first-u)%4<2?16710634:o,i.flat),u%3===0){let y=d.wall+.44;_t(s,i.solid,d,m*y,1.19,0,.24,2.6,.36,An),_t(s,i.flat,d,m*y,1.78,0,.27,1.32,.39,o)}}}for(let u=0;u<7;u++){let d=e.lip-1.4-u*7.05;for(let p of[-1,1]){let x=p*f*.88;s.quad(i.flat,h(d,0,.095),h(d-1.93,0,.095),h(d-5.38,x,.095),h(d-3.45,x,.095),u<2?16776173:o)}}for(let u of[-1,1]){let d=t.sample(e.end+.6),p=u*(d.wall+.9);_t(s,i.solid,d,p,4.84,0,.74,10.4,.85,An);for(let x=0;x<6;x++)_t(s,i.flat,d,p,3.7+x*1.13,0,.8,.77,.93,x%2?o:16318449);for(let x=0;x<13;x++){let m=e.end+1+x*4.75,g=u*(t.id?3.47:6.4);if(s.quad(i.flat,h(m,g,.06),h(m,g+u*.49,.06),h(m+3.25,g+u*.49,.06),h(m+3.25,g,.06),x%3?5569751:16776937),x%3===1){let y=g-u*.34;s.quad(i.flat,h(m,y,.08),h(m+.65,y,.08),h(m+2.42,y-u*1.63,.08),h(m+1.77,y-u*1.63,.08),5700832)}}}}function W_(s,t,e,i){let n=new Gt,r=16729895,o=16775135,a=ei(1024,160,f=>{f.fillStyle="#101922",f.fillRect(0,0,1024,160),f.fillStyle="#ff4926",f.fillRect(6,6,205,148),f.fillStyle="#fff9e9",f.beginPath(),f.moveTo(22,128),f.lineTo(149,57),f.lineTo(149,128),f.fill(),f.lineWidth=10,f.strokeStyle="#fff9e9",f.beginPath(),f.moveTo(66,76),f.lineTo(157,26),f.lineTo(139,20),f.moveTo(157,26),f.lineTo(147,49),f.stroke(),f.font='900 108px "Barlow Condensed", Impact, sans-serif',f.textAlign="center",f.textBaseline="middle",f.fillText(e.name.toUpperCase(),617,75,749),f.fillStyle="#ff4926",f.fillRect(211,148,807,6)});Ku(n,t.sample(e.start-24),i,ii(16777215,{map:a}));let c=(f,u,d)=>rt(t.sample(f),u,d),l=(f,u,d,p,x,m)=>n.quad(i.flat,c(f,d,x),c(f,p,x),c(u,p,x),c(u,d,x),m),h=t.id?3.62:6.85;for(let f=e.first-1;f>=0&&t.get(f).s>=e.start-.01;f--){let u=t.get(f).s,d=t.get(f+1).s;l(u,d,-h,h,.031,2698036),f%2===0&&l(u,u+.085,-h,h,.04,5394778);for(let p of[-1,1]){let x=h*p;l(u,d,x-.16,x+.16,.049,r),l(u,d,x+.38*p,x+.58*p,.052,f%4<2?o:r)}}for(let f=e.lip-1;f>e.start+4;f-=6.15)for(let u of[-1,1]){let d=u*h*.85;n.quad(i.flat,c(f,0,.087),c(f-1.45,0,.087),c(f-4.9,d,.087),c(f-3.45,d,.087),f>e.lip-15?o:r)}l(e.lip-.55,e.lip,-h,h,.065,r);for(let f of[-1,1]){let u=(d,p)=>{let x=t.sample(d);return rt(x,f*(x.wall+.35),p)};for(let d=-8;d<15;d++){let p=e.lip+d*6,x=d<0?1.5+2*(1+d/8):3.5;if(n.beam(i.solid,u(p,.5),u(p,x),.13,.19,An),n.beam(i.flat,u(p,x-.64),u(p,x),.165,.2,d<0?r:o),d>=0){for(let m of[1.45,2.26,3.12])n.beam(i.solid,u(p,m),u(p+6,m),.065,.066,ys);n.beam(i.flat,u(p,1.1),u(p+6,1.1),.12,.12,d%2?o:r)}}for(let d=0;d<9;d++){let p=e.lip+20+d*5,x=f*(t.id?3.3:4.42);l(p,p+2.8,x-.16,x+.16,.042,5242837)}}s.addLocal(t.sample(e.lip),n,480)}function q_(s,t,e){let i=new Gt,n=13565736,r=16187341;for(let{s:o,x:a}of ms){let c=t.sample(o),l=(f,u,d=0)=>rt(c,a+f,u,d);for(let f of[-1,1]){let u=f*gs;i.beam(e.solid,l(u,5),l(u,10.16),.125,.15,ys),i.beam(e.flat,l(u,5.05),l(u,3.55),.23,.28,n);for(let d=0;d<10;d++){let p=o-d*2.75,x=(m,g)=>rt(t.sample(m),a+u+g,.056);i.quad(e.flat,x(p,-.1),x(p,.1),x(p-1.8,.1),x(p-1.8,-.1),d%3?n:r)}}_t(i,e.solid,c,a,5.15,0,gs*2+.4,.64,.35,An),_t(i,e.flat,c,a,5.1,-.2,gs*2+.18,.15,.12,n),_t(i,e.solid,c,a,5.25,-.26,2.18,2.17,.15,An);let h=(f,u)=>l(f,u,-.36);i.quad(e.flat,h(-.66,5),h(.08,5),h(.47,6.12),h(-.15,6.12),n),i.tri(e.flat,h(-.23,4.32),h(.63,5.49),h(-.05,5.49),n);for(let f=0;f<3;f++){let u=-f*1.6;i.quad(e.flat,l(-gs,.065,u-.72),l(gs,.065,u-.72),l(gs,.065,u),l(-gs,.065,u),f===0?r:n)}}s.addLocal(t.sample(ms[1].s),i,353)}var{sin:br,cos:Sr,max:oT,min:X_,abs:aT,PI:C0,sqrt:lT,floor:$u,ceil:Y_}=Math,ed=1712682;var Q_=13883090,Ah=4804175,bo=15527143;function E0(s,t,e,i,n,r,o,a=!1){let c=[16308907,16772821,15378809,11914954,14652794,14863533,15842702][$u(o()*7)],l=[16774364,15788765,15127726][$u(o()*3)],h=[9782057,12674111,8865333,11886914][$u(o()*4)],f=Math.ceil(a?i/3.33:i/3.82),u=[0,1,0],d=e.yaw,p=[br(d),0,-Sr(d)],x=[Sr(d),0,br(d)],m=[0,1,0],g=(b,S,T)=>Ee(Ee(Ee(La(e),Hi(p,T)),Hi(x,b)),Hi(m,S)),y=(b,S,T,w,v,E,D,P)=>s.box(b,g(S,T,w),[v,E,D],P,-d),A=Math.max(.25,Math.round(n/3.08)/4),_=f/4,M=Math.max(.25,Math.round(r/3.25)/4);for(let b of[-1,1])s.quad(t.house,g(b*n*.5,0,-b*r*.5),g(-b*n*.5,0,-b*r*.5),g(-b*n*.5,i,-b*r*.5),g(b*n*.5,i,-b*r*.5),c,[0,0,A,0,A,_,0,_]),s.quad(t.house,g(b*n*.5,0,b*r*.5),g(b*n*.5,0,-b*r*.5),g(b*n*.5,i,-b*r*.5),g(b*n*.5,i,b*r*.5),c,[0,0,M,0,M,_,0,_]);if(y(t.solid,0,-2.98,0,n+.071,6.15,r+.071,11705473),y(t.solid,0,i-.11,0,n+.657,.32,r+.657,l),a||o()<.63){let b=i+X_(3.7,n*.204),S=n*.22;for(let T of[-1,1]){let w=g(-n*.5-.43,i,r*T*.5+.43*T),v=g(n*.5+.43,i,r*T*.5+.43*T);s.quad(t.solid,w,v,g(S,b,0),g(-S,b,0),h),s.tri(t.solid,g((n*.5+.43)*T,i,r*.5+.43),g((n*.5+.43)*T,i,-r*.5-.43),g(S*T,b,0),h)}y(t.solid,0,b,.01,2*S+.193,.162,.22,h),y(t.solid,n*.236,b-.32,-.67,.73,2.42,.79,l)}else y(t.solid,0,i+.142,0,n-.123,.22,r-.119,12685426),y(t.solid,-n*.27,i+.57,r*.17,n*.2,.83,1.74,Q_);if(a){for(let S=1;S<f;S++){let T=i*S/f;if(y(t.solid,0,T,0,n+.207,.124,r+.207,l),o()>.65)continue;let w=n*(o()>.5?.225:-.225);for(let v of[-1,1]){y(t.solid,w,T+.07,v*(r*.5+.53),n*.46,.202,1.371,l),y(t.solid,w,T+1.055,v*(r*.5+1.08),n*.42,.064,.12,Ah);for(let E=-4;E<=4;E++)y(t.solid,w+E*n*.052,T+.61,v*(r*.5+1.08),.044,.909,.067,Ah)}}let b=o()<.4?12077094:2645336;for(let S of[-1,1]){y(t.solid,0,2.96,S*(r*.5+.742),n*.917,.24,1.73,b),y(t.solid,0,2.811,S*(r*.5+1.493),n*.921,.29,.181,b);for(let T=-2;T<=2;T++)y(t.solid,n*.179*T,2.963,S*(r*.5+.75),n*.078,.244,1.781,l)}}}function j_(s,t,e,i,n,r,o){let a=o()<.65?15526107:13747630,c=La(e),l=(m,g,y,A,_,M,b,S=t.solid)=>{let T=br(-e.yaw),w=Sr(-e.yaw);s.box(S,Ee(c,[m*w+y*T,g,y*w-m*T]),[A,_,M],b,-e.yaw)},h=o(),f=h<.75?12241356:12954003,u=Y_(r/3.8),d=(m,g,y)=>[c[0]+m*Sr(e.yaw)-y*br(e.yaw),c[1]+g,c[2]+y*Sr(e.yaw)+m*br(e.yaw)];l(0,-5.89,0,i+.788,12,n+.63,6645610),l(0,r+.116,0,i+1.99,.372,n+1.81,a);let p=()=>(x=Math.imul(x,1664525)+1013904223>>>0,x/4294967296),x=Math.floor(h*1e6);for(let m of[-1,1]){let g=m*i*.5,y=m*n*.5,A=p();s.quad(t.facade,d(-g,0,y),d(g,0,y),d(g,r,y),d(-g,r,y),f,[A,0,A+1,0,A+1,u/4,A,u/4]),s.quad(t.facade,d(g,0,y),d(g,0,-y),d(g,r,-y),d(g,r,y),f,[A,.5,A+1,.5,A+1,u/4+.5,A,u/4+.5]),l(i*.464*m,r*.5,0,.49,r,n+1.85,a),l(0,r*.5,m*n*.441,i+1.69,r,.49,a);for(let _=-2;_<=2;_++)l(_*i/6,r*.5,y+.16*m,.093,r,.297,12960438),l(g+.18*m,r*.5,_*n/6,.298,r,.089,8031634)}for(let m=0;m<u;m++){let g=r*m/u;if(l(0,g+.099,0,i+1.57,.258,n+1.61,a),m!==0){l(0,g+1.082,0,i+1.391,.065,n+1.375,5400181);for(let y of[-1,1]){let A=y*.494*i,_=n*.5*y;for(let M of[-1,1])if(l(A*M*.438,g+.596,_+y*.663,.056,1.04,.051,7372928),p()<.345){let b=A*M*.522;l(b,g+.527,_+y*.353,i*.218,.707,.32,4740184);for(let S=0;S<3;S++)s.ball(t.solid,d(b+(S-1)*i*.077,g+.984,_+y*.343),[.821,.426,.411],S===0?3099445:5203772,6,3)}}}else{l(0,3.13,0,i+2.896,.427,n+2.457,3555142);for(let y of[-1,1])l(0,3.01,(n*.5+1.269)*y,i+2.696,.061,.087,16763265,t.flat)}}l(-i*.22,r+1.218,0,i*.347,2.448,n*.792,13748407);for(let m=0;m<3;m++)l(i*.187,r+.62,-n*.226+m*2.36,i*.203,1.04,1.91,7831684)}function Z_(s,t,e,i){T0(s,t,e);let[n,r]=t.zones.bridge,o=r-n,a=new Gt,c=t.main,l=d=>c.sample(Q(n,r,d)),h=13713694;for(let d of[.18,.82]){let p=l(d),x=p.wall+2.42;for(let m of[-1,1]){let g=x*m,y=rt(p,g,-.15),A=rt(p,g,70);y[1]=-2,A[1]=p.y+73.5,a.beam(e.solid,y,A,3.68,3.11,h),a.box(e.solid,[y[0],1.9,y[2]],[7.58,9.45,8.4],11051913,-p.yaw),a.box(e.solid,[y[0],-.85,y[2]],[7.86,3.26,8.73],4411213,-p.yaw),a.box(e.solid,[y[0],5.94,y[2]],[7.96,.83,8.87],6645867,-p.yaw),i.moor(y[0],y[2],9,9.9,-p.yaw,1.16,!0);for(let _ of[-1,1]){let M=rt(p,g+1.58*_,0,-1.62);a.box(e.solid,[M[0],p.y+36.11,M[2]],[.251,73.77,.277],15888187,-p.yaw)}a.box(e.solid,[A[0],A[1]+.24,A[2]],[3.955,.64,3.58],ed,-p.yaw),a.ball(e.flat,[A[0],A[1]+.76,A[2]],[.24,.4,.24],16730657,8,5)}for(let m of[13.7,36.1,57.8,70.1]){let g=(y,A,_)=>{let M=rt(p,y,0,_);return M[1]=p.y+A,M};if(a.beam(e.solid,g(-x,m,0),g(x,m,0),2.144,2.677,h),m<60)for(let y of[-1,1])a.beam(e.solid,g(x*y,m+.7,0),g(-x*y,m+19.6,0),.916,.9,h)}}for(let d of[-1,1]){let p=m=>{let g=l(m),y=m<.18?Q(1,68,(m/.18)**1.6):m>.82?Q(1,68,((1-m)/.18)**1.6):8.3+59.7*((m-.5)/.32)**2,A=rt(g,d*(g.wall+1.45),0);return A[1]=g.y+y,A},x=Xt(113,p);a.tube(e.solid,x,.273,12139556,7);for(let m=1;m<59;m++){let g=m/59,y=l(g);if(t.gap.voidAt(y.s,1.3))continue;let A=rt(y,d*(y.wall+1.07),-.78);a.beam(e.solid,A,p(g),.139,.139,11027504),m%3===0&&a.box(e.solid,A,[2.774,.751,1.512],4673878,-y.yaw)}}s.addLocal(l(.5),a,1581);let[f,u]=t.zones.viaduct;for(let[d,p,x]of[[c,f,u],[t.roads[2],82,t.roads[2].L-83]]){let m=new Gt,g=Math.floor((x-p)/29);for(let y=0;y<g;y++){let A=d.sample(Q(p,x,y/g)),_=d.sample(Q(p,x,(y+1)/g));for(let M of[-1,1]){let S=rt(A,(A.wall-.792)*M);m.box(e.solid,[S[0],S[1]-29.061,S[2]],[2.768,55.6,3.332],14072975,-A.yaw),m.grid(e.wall,13,1,(T,w)=>[...Gi(rt(A,M*(A.wall-.263),-1.29),rt(_,M*(_.wall-.263),-1.29),T).map((v,E)=>E===1?v-w*(17.2-13.47*Math.sin(T*C0)**.58):v),T*4,w*2],14072975)}}s.addLocal(d.sample((p+x)/2),m,900)}}function td(s,t,e,i,n,r,o){let a=Sr(n),c=br(n),l=(u,d,p)=>[e[0]+(u*a+p*c)*i,e[1]+d*i,e[2]+(-u*c+p*a)*i],h=(u,d,p,x,m,g,y,A)=>s.box(u,l(d,p,x),[m*i,g*i,y*i],A,n),f=r()>.35?15657696:1587028;for(let u of[-1,1])s.grid(t.solid,6,2,(d,p)=>l(.159*u*(1-.407*(1-p))*(1-(1-d)**3),Q(-.021,.145,p)+.038*(1-d)**3,Q(-.5,.476,d)),f),s.grid(t.solid,6,1,(d,p)=>l(.16*u*p*(1-(1-d)**3),.149+.038*(1-d)**3,Q(-.5,.476,d)),15327699),s.tube(t.solid,Xt(8,d=>l(.154*u*(1-(1-d)**3),.1+.036*(1-d)**3,Q(-.5,.473,d))),i*.008,3423812,4);o?(h(t.solid,0,.176,.07,.185,.066,.414,bo),h(t.solid,0,.568,0,.008,.898,.01,Ah),s.tri(t.solid,l(.005,.269,.408),l(.01,.943,.018),l(0,.276,.024),bo),s.tri(t.solid,l(0,.206,-.419),l(.006,.874,-.018),l(0,.216,-.034),r()<.3?16017971:15725553)):(h(t.solid,0,.168,.05,.226,.104,.657,bo),h(t.glass,0,.227,.067,.219,.062,.544,2638418),h(t.solid,0,.271,.084,.25,.034,.6,bo),h(t.glass,0,.302,.074,.163,.031,.356,1782596),h(t.solid,0,.338,.049,.195,.035,.381,bo),h(t.solid,0,.396,.095,.014,.134,.024,Ah),s.ball(t.solid,l(.063,.405,.051),[i*.027,i*.026,i*.027],bo,7,4))}function J_(s,t,e){let[i,n,r]=e;for(let o=0;o<6;o++)s.tube(t.solid,[[i,n+o*4,r],[i,n+(o+1)*4,r]],a=>5.116-(o+a)*.443,o%2?16510946:13976349,18,!0);s.tube(t.solid,[[i,n+24,r],[i,n+24.66,r]],3.8,ed,20,!0),s.tube(t.flat,[[i,n+24.66,r],[i,n+28.1,r]],1.87,16774857,16,!0),s.tube(t.solid,[[i,n+28,r],[i,n+30.67,r]],o=>2.8-o*2.732,12003363,20);for(let o=0;o<8;o++){let a=xe*o/8;s.box(t.solid,[i+1.93*Sr(a),n+26.32,r+1.93*br(a)],[.16,3.7,.16],ed)}}function D0(s,t,e,i){g0(s,t,i);let n=_e(630),{L:r,main:o,T:a}=t;for(let d=0;d<r;d+=135){let p=new Gt;for(let x=0;x<6;x++){let m=d+22.5*x;if(m>=r)break;let g=m<411||m>r-370||m>6430&&m<6910,y=m>1458&&m<1918||m>3683&&m<4473||m>6028&&m<6358;if(!g&&!y)continue;let A=m>3660&&m<4476||m>6e3&&m<6400?-1:1;for(let _=0;_<3;_++){if(_===0&&m<=169||n()<.19)continue;let M=(g&&m>r-270?41:29)+_*31+n()*5,b=o.sample(m,A*M);if(e.distance(b.x,b.z)<23.1||(b.y=e.y(b.x,b.z)-1.95,b.y<1.1))continue;b.yaw+=C0*.5*A;let S=(g?16:10)+n()*(g?25:8);g&&(n()<.42||m<257)?j_(p,i,b,14+n()*6,14.865,S,n):E0(p,i,b,S,13+n()*6.7,11+n()*5,n,_===0)}}s.addLocal(o.sample(d+55),p,788)}for(let[d,p,x]of[[451,364,156],[1037,-790,242],[747,858,293],[1526,-311,197],[310,804,183],[1630,337,190]]){let m=new Gt;for(let g=0;g<62;g++){let y=d+(n()-.5)*x*2,A=p+(n()-.5)*x*2,_=e.y(y,A);_<4||e.distance(y,A)<76||E0(m,i,{x:y,y:_-4,z:A,yaw:n()*.713},8+n()*21,12+n()*9,11+n()*9,n)}s.addLocal({x:d,z:p},m,972)}let c=new Gt,l=new gh(s);for(let d=0;d<91;d++){let p=d<46?r-320+n()*979:6150+n()*605,x=-77-n()*298,m=o.sample(p,x);if(e.y(m.x,m.z)>-3||e.distance(m.x,m.z)<60)continue;let g=9+n()*32,y=n()*4;td(l.boats,i,[m.x,0,m.z],g,y,n,d%3!==0),l.anchor(m.x,m.z,.336*g,g,y)}let h=_e(9721),f=_e(991);for(let d=0;d<30;d++){let p=370+d*24.7,x=-46-139*f();if(d%4===0||Math.abs(p-640)<60||Math.abs(p-978)<40)continue;let m=t.bay.sample(p,x),g=9+26*f(),y=f()*3;e.y(m.x,m.z)>-3||e.distance(m.x,m.z)<42||(td(l.boats,i,[m.x,0,m.z],g,y,f,d%4!==2),l.anchor(m.x,m.z,.336*g,g,y))}for(let d of o.gaps)if(d.vault&&!d.sea){let p=(d.lip+d.end)/2;for(let x of[-1,1]){let m=o.sample(p+x*9,x*29),g=x<0?24:15,y=-m.yaw+.26*x;e.y(m.x,m.z)>-1||(td(l.boats,i,[m.x,0,m.z],g,y,h,x>0),l.anchor(m.x,m.z,.336*g,g,y))}}for(let d of[-1,1]){let p=o.sample(t.gap.end+10,d*21),x=d===1?439440:14698016,m=l.boats;m.tube(i.solid,[[p.x,-.46,p.z],[p.x,.78,p.z]],g=>1.37-.47*g,x,14,!0),m.tube(i.solid,[[p.x,.78,p.z],[p.x,1.31,p.z]],.72,15068910,12,!0);for(let g of[-1,1])m.beam(i.solid,[p.x+g*.58,1.29,p.z],[p.x+g*.16,2.87,p.z],.15,.14,x);m.ball(i.flat,[p.x,2.95,p.z],[.24,.29,.24],x,8,6),l.anchor(p.x,p.z,2.61,2.61,0)}for(let d of[23,135,242]){let p=o.sample(d,-42);if(e.y(p.x,p.z)<-.3){l.moor(p.x,p.z,65,5.7,0,1.04,!0),c.box(i.solid,[p.x,1.042,p.z],[63,1.682,4.352],7364954);for(let x=-3;x<=3;x++)c.box(i.solid,[p.x+10*x,1.32,p.z],[.372,4.482,.415],4406585)}}let u=o.sample(539,-62);c.tube(i.cliff,[[u.x,-16,u.z],[u.x,15,u.z]],d=>38-d*24,12493447,15,!0),J_(c,i,[u.x,14.5,u.z]),c.flush(s.scene,!1,!1),Z_(s,t,i,l),l.finish()}var{sin:ka,cos:K_,max:wT,min:R0,abs:$_,PI:Oa,sqrt:bT,floor:ST,ceil:tA}=Math,vs=1712682,Mh=14286636,I0=16730645,nd=13883090,Xs=4804175,L0=15527143;function eA(s,t,e,i,n,r,o=8,a=Xs){let c=Ia(i,e),l=Math.hypot(...c),h=[-c[2]/l*r,0,c[0]/l*r],f=(u,d,p)=>Ee(Gi(e,i,u),[p*h[0],d*n,p*h[2]]);for(let u of[-.5,.5]){for(let d of[0,1])s.beam(t,f(0,d,u),f(1,d,u),.086,.087,a);for(let d=0;d<o;d++)s.beam(t,f(d/o,d%2,u),f((d+1)/o,(d+1)%2,u),.063,.067,a)}for(let u of[0,.5,1])s.beam(t,f(u,1,-.5),f(u,1,.5),.114,.115,a)}function id(s,t,e,i,n=6.84){let r=e.wall+1.19;for(let o of[-1,1]){let a=r*o;_t(s,t.solid,e,a,n*.512,0,1.07,n+1.17,1.24,vs),_t(s,t.solid,e,a-o*.613,n*.581,0,.226,n*.97,.706,nd),_t(s,t.flat,e,a-o*.577,n*.325,-.696,.164,n*.732,.061,Mh),_t(s,t.solid,e,a,1.045,0,1.753,2.4,2.116,Xs);for(let c=0;c<3;c++)_t(s,t.flat,e,a,1.074+.31*c,-1.067,1.674,.111,.044,c===0?I0:Mh);s.beam(t.solid,rt(e,a,1.3,3.87),rt(e,a,n*.923,-.11),.264,.23,Xs)}eA(s,t.solid,rt(e,-r,n),rt(e,r,n),1.49,1.45,33,Xs),_t(s,t.solid,e,0,n+1.01,0,2*r+1.2,2.08,1.706,vs),_t(s,t.flat,e,0,n-.046,-.794,r*2+1.12,.091,.136,Mh),_t(s,t.solid,e,0,n+2.125,0,2*r+1.361,.162,1.92,nd);for(let o of[-1,1])wo(s,t,i,e,0,n+1.012,o*.866,r*2+.911,2.011,0,o>0);for(let o=-r+1.95;o<r;o+=3.6)_t(s,t.flat,e,o,n-.087,0,1.92,.053,.26,16775388)}function sd(s,t,e,i,n,r,o,a,c,l=1){let h=rt(e,i,n,r-o/2),f=rt(e,i,n,r+o/2),u=c?1:0,d=1-u;s.grid(t.crowd,26,1,(p,x)=>[...Ee(Gi(h,f,p),[0,a*x,0]),Q(u,d,p),x],(p,x)=>{let m=l*(.816+.153*ka(p*71.33+r*.717+e.x+.137*e.z)+.166*x);return[m,m,m]})}function iA(s,t,e,i,n,r=6,o=!0){let a=i*(e.wall+3.1),c=12.1;for(let l=0;l<r;l++){let h=a+l*i*1.24,f=.75+l*.724;_t(s,t.solid,e,h,f-.247,0,1.239,.426,c,l%2?6711664:8619653),sd(s,t,e,h,f-.115,(n()-.5)*1.31,11.09+n()*1.064,2.52+n()*.376,n()>.53,.69+n()*.18)}for(let l of[-c/2,c/2])s.beam(t.solid,rt(e,a,.041,l),rt(e,a+i*(r*1.24),r*.72,l),.173,.3,Xs),_t(s,t.solid,e,a+i*r*1.24,4.6,l,.229,9.2,.226,nd);if(o){let l=a-i*1.465,h=a+i*r*1.3,f=3.482+r*.733;for(let u of[-c/2+.261,c/2-.261])s.beam(t.solid,rt(e,l,f+.831,u),rt(e,h,f,u),.27,.194,Xs),s.beam(t.solid,rt(e,l+i*2.25,f+.651,u),rt(e,h,f-1.316,u),.12,.144,Xs);for(let u=0;u<2;u++){let d=u*c/2-c/2;s.grid(t.solid,2,6,(p,x)=>rt(e,Q(l,h,p),f+1.155-p*.817+.738*ka(x*Oa),d+c/2*x),16249832)}_t(s,t.solid,e,l,f+.956,0,.241,.413,c,vs),wo(s,t,"brand",e,l-i*.146,f+.812,0,11.96,.721,i*Oa*.5,!0)}}function nA(s,t,e,i,n=!1){let r=i*(e.wall+.897),o=n?9.1:6.42;_t(s,t.solid,e,r,o/2,0,.134,o+.35,.134,Xs),_t(s,t.solid,e,r,.528,0,.225,1.724,.225,3159616),s.beam(t.solid,rt(e,r,o,0),rt(e,r-i*2.29,o+.38,0),.121,.114,7239553),_t(s,t.solid,e,r-i*2.497,o+.36,0,1.371,.166,.579,vs),_t(s,t.flat,e,r-i*2.497,o+.267,0,.941,.075,.417,16775638)}function sA(s,t,e,i,n,r=0,o=1){let a=Math.sign(i),c=6.64*o;_t(s,t.solid,e,i,r+c*.5,0,.064,c,.064,4277843);let l=t.atlas.uv(n,a>0);s.grid(t.pennant,3,7,(h,f)=>{let u=o*h*(.856+.187*ka(f*Oa));return[...rt(e,i+u*.5*a,r+c*(.231+.755*f)-u*f**7*.448,u+ka(f*6.27)*h*.14),Q(l[0],l[2],h),Q(l[1],l[5],f)]})}function rA(s,t,e,i,n=12){let r=i*(e.wall+.63),o=2.881;for(let a of[-n*.5,0,n*.5])_t(s,t.solid,e,r,o*.5+.554,a,.083,o,.082,3357243),s.beam(t.solid,rt(e,r,o+.535,a),rt(e,r-i*.42,o+1.043,a),.078,.079,3357243);s.quad(t.wire,rt(e,r,1,-n*.5),rt(e,r,1,n*.5),rt(e,r,o+.535,n*.5),rt(e,r,o+.535,-n*.5),L0,[0,0,n*1.29,0,n*1.29,3.15,0,3.15]);for(let a of[1.074,o+.54])_t(s,t.solid,e,r,a,0,.106,.073,n,vs)}function oA(s,t,e,i,n){let r=tA((n-i)/3.36),o=(l,h,f=0)=>{let u=h*Oa;return rt(l,(l.wall+.78+f)*K_(u),1.93+(8.15+f)*ka(u))},a=l=>e.sample(Q(i,n,l)),c=Xt(r+1,a);s.grid(t.wall,24,r,(l,h,f,u)=>[...o(c[u],l),l*7,h*38],(l,h)=>{let f=.132+.214*(1-W(0,.09,R0(h,1-h)));return[f*.82,f*.92,f]});for(let l of[-1,1])for(let h=0;h<r;h++){let f=c[h],u=c[h+1],d=l*(f.wall+.76),p=l*(u.wall+.76);s.quad(t.solid,rt(f,d,0),rt(u,p,0),rt(u,p,2.2),rt(f,d,2.2),3028286);for(let m of[1.43,1.73])s.quad(t.flat,rt(f,d*.99,m),rt(u,p*.99,m),rt(u,p*.99,m+.092),rt(f,d*.99,m+.092),l>0?3791359:16746560);let x=l*6.15;h%4!==0&&(s.beam(t.flat,rt(f,x,8.83),rt(u,x,8.83),.42,.099,16774089),s.beam(t.flat,rt(f,l*11.7,6.24),rt(u,l*11.7,6.24),.121,.117,16750669)),h%11===3&&wo(s,t,"arrow",f,d*.946,2.401,0,1.454,1.372,l*1.12,l===1)}for(let l=0;l<=r;l+=4){let h=c[l];s.tube(t.solid,Xt(25,f=>o(h,f,-.17)),.179,5396578,5)}for(let l=0;l<2;l++){let h=c[l*r];s.grid(t.wall,28,2,(f,u)=>[...o(h,f,7.5*u),f*6,u],6515048),s.grid(t.wall,28,5,(f,u)=>[...o(a(l===0?.21*u:1-.21*u),f,7.5),f*7,u*4],5461843),s.tube(t.flat,Xt(31,f=>o(h,f,.2)),.115,l?Mh:16749358,6);for(let f of[-1,1]){_t(s,t.wall,h,f*(h.wall+6.31),3.1,0,10.16,8.2,5.11,7830134);for(let u=0;u<4;u++)_t(s,t.flat,h,f*(h.wall+2.063),1.22+u*1.42,l?2.66:-2.66,1.314,.574,.111,u%2?vs:I0)}Vs(s,t,"district2",h,0,12.63,l?2.3:-2.3,13.73,2.76,l?Oa:0,!1,!1)}}function P0(s,t,e){let{main:i,roads:n,L:r,T:o,inside:a,zones:c,open:l}=t,h=_e(27354),f=new Gt,u=i.sample(0);id(f,e,u,"start",6.53);for(let x=-16;x<16;x++)for(let m=0;m<3;m++){let g=x*.75;f.quad(e.stripe,rt(u,g,.016,m*.728),rt(u,g+.75,.016,m*.728),rt(u,g+.75,.016,(m+1)*.728),rt(u,g,.016,(m+1)*.728),(m+x)%2?vs:L0)}for(let[x,m]of[[-8,-3.4],[-11,3.4],[-18,-3.4],[-21,3.4],[-30,0],[-38,-3.4],[-41,3.4],[-48,-3.4],[-51,3.4]]){let g=i.sample(x);for(let y of[-1,1])_t(f,e.stripe,g,m+y*1.58,.016,1.733,.133,.006,1.447,15330016),_t(f,e.stripe,g,m+y*1.58,.016,-1.877,.133,.006,1.042,13355708);_t(f,e.stripe,g,m,.016,2.487,3.279,.008,.141,16052970),_t(f,e.stripe,g,m,.016,-2.421,1.325,.008,.137,15774005)}_t(f,e.solid,u,0,5.947,-.433,6.073,1.09,.564,922137);let d=[];for(let x=-2;x<=2;x++){let m=x*1.12;f.ball(e.solid,rt(u,m,5.947,-.752),[.463,.463,.13],329483,12,6);let g=new le(new da(.345,24),new yn({color:7476758,toneMapped:!1}));g.position.set(...rt(u,m,5.947,-.89)),g.rotation.y=-u.yaw,d.push(g),s.scene.add(g)}s.bulbs=d;for(let x of[16,184,840,1612,2678,3661,4632,5524,6525,7132]){let m=i.sample(x),g=new Gt;x>300&&x!==840&&x!==5524&&id(g,e,m,"district"+([1612,2678,0,6525,3661,5524,7132].indexOf(x)>=0?[1612,2678,0,6525,3661,5524,7132].indexOf(x):6),7.21),x===184&&id(g,e,m,"track",7.428),s.addLocal(m,g,575)}for(let x of t.cuts){if(x.bay)continue;let m=new Gt,g=i.sample(x.start-43);Vs(m,e,"cut",g,x.side*(g.wall+1.7),3.04,0,6.428,1.64,x.side*.29);let y=x.sample(89);for(let A of[-1,1])_t(m,e.solid,y,A*(y.wall+.35),3.05,0,.347,6.21,.387,vs),_t(m,e.flat,y,A*(y.wall+.336),2.99,0,.435,5.853,.171,2293211);_t(m,e.solid,y,0,6.366,.169,2*y.wall+1.16,1.51,.348,vs),wo(m,e,"cut",y,0,6.37,-.025,6.127,1.425);for(let A=0;A<4;A++){let _=i.sample(x.start-6+11*A),M=8.514*x.side;for(let b of[-1,1]){let S=M+b*.714;m.quad(e.stripe,rt(_,S,.018,-.763),rt(_,S+.39,.018,-.763),rt(_,M+.53,.018,1.12),rt(_,M+.14,.018,1.12),1239491)}}s.addLocal(g,m,540)}s.addLocal(u,f,825);let p=new Gt;oA(p,e,i,...c.tunnel),s.addLocal(i.sample((c.tunnel[0]+c.tunnel[1])*.5),p,716);for(let x=0;x<r;x+=108){let m=new Gt;for(let g=0;g<9&&x+12*g<r;g++){let y=x+12*g,A=i.sample(y),_=Yu(y,r),M=y<103||y>r-138,b=y>6410&&y<6854||y>3750&&y<4221;if(!(i.gap.voidAt(y,47)||a(y,"tunnel",11)))for(let S of[-1,1]){let[T,,w]=rt(A,S*A.wall);if(l(i,y,S,T,w,4))continue;let v=(y>6520&&y<6607||y>3900&&y<3980)&&S<0;(M&&$_(A.k)<.004&&Math.min(y,r-y)>8&&(S===1||y>r-95||y>45&&y<90)||v)&&(iA(m,e,A,S,h,S===1?6:4,S===1||v),rA(m,e,A,S)),(_&&g%2===0||b&&g%3===0||g===3&&x%3===0&&h()<.34)&&R0(y,r-y)>7&&sA(m,e,A,S*(A.wall+1.32),"flag"+(S>0?0:2),0,_?1.17:.97),!M&&(_||b||g%3===0&&h()>.742||a(y,"bridge"))&&g%3===0&&nA(m,e,A,S,_||b||a(y,"bridge")),b&&S===1&&g%3!==0&&sd(m,e,A,S*(A.wall+2.48),-.233,0,10.1,2.73,g%2===0,.9),_&&!M&&g%2===0&&S===-1&&sd(m,e,A,S*(A.wall+1.73),.007,0,9.27,2.636,g%4===0,.84)}}s.addLocal(i.sample(x+54),m,514)}}function wh(s,t,e,i,n=null){let r=t.geometry,o=r.attributes.position.array,a=r.attributes.color?.array,c=s.group(e),l=c.p.length/3,h=new Map,f=[],u=new Uint32Array(o.length/3);for(let p=0,x=0;p<o.length;p+=3,x++){let m=o[p],g=o[p+1],y=o[p+2],A=i?((Math.round(m/i)+100)*256+Math.round(g/i))*512+Math.round(y/i):x,_=h.get(A),M=(a?.[p]??1)*(n?.[0]??1),b=(a?.[p+1]??1)*(n?.[1]??1),S=(a?.[p+2]??1)*(n?.[2]??1);if(_===void 0)_=c.p.length/3,h.set(A,_),c.p.push(m,g,y),c.c.push(M,b,S),c.u.push(0,0),f.push(1);else{let T=_*3;c.p[T]+=m,c.p[T+1]+=g,c.p[T+2]+=y,c.c[T]+=M,c.c[T+1]+=b,c.c[T+2]+=S,f[_-l]++}u[x]=_}for(let p=0;p<f.length;p++){if(f[p]===1)continue;let x=1/f[p];for(let m=(p+l)*3;m<(p+l)*3+3;m++)c.p[m]*=x,c.c[m]*=x}let d=r.index.array;for(let p=0;p<d.length;p+=3){let x=u[d[p]],m=u[d[p+1]],g=u[d[p+2]];x!==m&&x!==g&&m!==g&&c.i.push(x,m,g)}}function N0(s,t,e,i,n,r,o,a){let c=new be,l=new Gt,h=he(16777215,.401,.352,{envMapIntensity:.771});for(let f of t.children){if(!f.isMesh||f.isSprite)continue;let u=f.material;if(u===e||u===r)wh(l,f,u===e?e:o.glass,.043);else if(u===i||u===n||u===o.white)wh(l,f,u,.0139);else if(u===o.black||u===o.glass)wh(l,f,o.glass,.049);else if(!u.transparent){let d=u.color.toArray();u===o.grille&&(d=[.016,.022,.031]),u.map&&u!==o.grille&&(d=[.014,.014,.022]),wh(l,f,h,.051,d)}}for(let f of[-1,1])for(let u of s.axles){let d=(g,y,A)=>[f*(s.track+s.tire*A),s.radius*(1+y*Math.sin(g*xe)),u+s.radius*y*Math.cos(g*xe)],p=s.id===1?9859908:s.id===3?7368823:3750723,x=[[.964,-.44],[.998,.353],[.921,.455],[.791,.5],[.737,.488],[.646,.474],[.461,.474],[.31,.475],[0,.452]],m=[1513242,1579036,1973794,1908e3,p,3486779,3158067,p,p];l.grid(h,20,x.length-1,(g,y,A,_)=>d(g,...x[_]),(g,y,A,_)=>m[_])}return l.flush(c,!0,!0),c.add(a.clone()),c.visible=!1,c}var{min:kT,max:OT,sin:So,cos:bh,PI:FT,abs:zT}=Math;function U0(s,t,e,i,n){let{matte:r,black:o,rubber:a,chrome:c,glass:l,silver:h,dark:f}=n,[u,d,p,x]=t.glass,m=Q(d,p,.554),g=Gn(t.roof,m,2),y=e*m,A=g-.38,_=.347,M=g-.202,b=he(16777215,.478,.12,{envMapIntensity:.477}),S=t.paint;s.box(r,[0,A-.193,y-.094],[1.367,.112,1.46]);let T=e*u+.354;s.ball(a,[0,A-.11,T],[.717,.17,.35],9212578,23,8),s.ball(o,[-_,A-.025,T+.139],[.264,.147,.222],7829888,20,8),s.box(r,[0,A-.161,y-.234],[.221,.18,.91]),s.box(a,[0,A-.174,y+.305],[1.339,.423,.156]);for(let D of[-1,1]){let P=_*D;s.ball(r,[P,A-.033,y+.159],[.224,.296,.088],11053224,15,9),s.ball(f,[P,M-.023,y+.167],[.144,.142,.072],6515061,16,8),s.box(o,[P,M-.123,y+.154],[.222,.237,.063],6316128,0,-.033);for(let k of[-1,1])s.ball(a,[P+.173*k,A-.056,y+.077],[.061,.19,.126],7632762,11,8),s.beam(b,[P+.106*k,A+.074,y+.096],[P+.074*k,A-.188,y+.051],.035,.014,S),s.box(o,[P+.073*k,A+.065,y+.074],[.068,.034,.019]);s.tube(r,[[D*.596,A-.228,y+.35],[D*.577,g-.165,y+.299],[D*.467,g-.114,y+.294],[D*.031,g-.098,y+.276]],.03,9346214),s.beam(o,[D*.558,A-.088,y+.246],[.054*D,g-.099,y+.288],.03,.047),s.box(r,[D*.691,A-.187,y-.062],[.077,.227,1.147]);let I=k=>{let z=.714-.693*k,Z=u+.028+.014*So(k*2.1);return i(Z,z,D,.011)};s.tube(r,Xt(19,I),.008,11579568,5),s.tube(o,[i(u+.008,.551,D,.014),I(.59)],.007,10066329,5)}let w=[-_,M,y-.026];s.ball(b,w,[.129,.14,.157],12436936,26,15),s.grid(o,17,4,(D,P)=>{let I=(D-.5)*2.958,k=1-.05*(2*P-1)**2;return Ee(w,[.134*So(I)*k,-.046+P*.083,-.161*bh(I)*k])},9081243),s.tube(b,Xt(21,D=>Ee(w,[.135*So((D-.5)*4.85),.039,-.156*bh((D-.5)*4.85)])),.008,S,6),s.tube(b,Xt(17,D=>Ee(w,[0,.14*bh((D-.5)*2.41),.156*So((D-.5)*2.41)])),.012,2304567,5),s.ball(r,[-_,A-.1,y-.024],[.212,.181,.147]);let v=[-_,A-.013,y-.374];s.tube(a,Xt(29,D=>Ee(v,[.157*bh(D*xe),.148*So(D*xe),-.046*So(D*xe)])),.022),s.ball(r,v,[.064,.052,.029]);for(let D of[-1,1]){let P=Ee(v,[D*.144,.044,-.018]);s.beam(f,[-_+D*.161,A-.056,y-.073],P,.087,.081),s.ball(r,P,[.038,.052,.058]),s.beam(o,v,P,.034,.022)}let E=i(d-.036,0,1,-.049);s.box(r,E,[.215,.066,.041]),s.box(l,Ee(E,[0,0,.022]),[.193,.048,.006]),s.beam(o,E,Ee(E,[0,.044,-.027]),.028,.022)}function k0(){let s=he(596006,.101,.418,{envMapIntensity:1.428,transparent:!0,opacity:.558,depthWrite:!1});return s.forceSinglePass=!0,s.onBeforeCompile=t=>{t.fragmentShader=t.fragmentShader.replace("#include <opaque_fragment>",`
       float grazing=1.-max(dot(normal,normalize(vViewPosition)),0.);
       diffuseColor.a=clamp(diffuseColor.a+.40*pow(grazing,2.)+.22*smoothstep(.38,1.4,length(outgoingLight)),0.,.974);
       #include <opaque_fragment>
    `)},s}var ae=[1,1,1],Ui=s=>[s,s,s];var{sin:Oe,cos:en,max:Fa,min:rd,abs:fi,PI:ri,sqrt:aA}=Math,Sh;function za(){if(Sh)return Sh;let s=ei(256,256,t=>{t.fillStyle="#424751",t.fillRect(0,0,256,256);for(let e=-1;e<=17;e++)for(let i=-1;i<=14;i++){let n=e*16+i%2*8,r=i*256/14;t.beginPath();for(let o=0;o<6;o++)t.lineTo(n+7.7*Oe(o*ri/3),r+8.2*en(o*ri/3));t.closePath(),t.fillStyle="#06080b",t.fill(),t.strokeStyle="#24282d",t.lineWidth=1.2,t.stroke()}});return s.wrapS=s.wrapT=si,Sh={dark:he(1514016,.34,.48),matte:he(790033,.49,.12),rubber:he(1842722,.72,.08),chrome:he(12962255,.213,.89),silver:he(7831431,.27,.77),glass:he(330513,.067,.54,{envMapIntensity:1.64}),black:he(1052948,.19,.52,{envMapIntensity:1.38}),slot:ii(526864),white:ii(15989503),grille:he(10921644,.64,.28,{map:s}),shadow:Mo([[0,.95],[.48,.89],[.68,.63],[.81,.34],[1,0]]),glow:Mo([[0,1],[.12,.85],[.29,.41],[.53,.14],[1,0]])},Sh}function lA(s){let t=ei(512,132,(e,i,n)=>{e.fillStyle="#0d1118",e.fillRect(0,0,i,n),e.strokeStyle="#67727a",e.lineWidth=4,e.strokeRect(4,4,i-8,n-8),e.fillStyle="#1752b0",e.fillRect(10,10,27,n-20),e.textAlign="center",e.fillStyle="#e5edf3",e.font='900 86px "Barlow Condensed",sans-serif',e.fillText("PL "+String(s.number).padStart(2,"0")+"  "+s.badge,i/2+12,103,394),e.fillStyle="#909798";for(let r of[58,460])for(let o of[20,112])e.beginPath(),e.arc(r,o,4,0,xe),e.fill()});return he(16777215,.37,.23,{map:t})}function cA(s,t){let{rubber:e,silver:i,chrome:n,matte:r,dark:o,black:a}=za(),c=s.radius,l=s.tire*.5,h=he(s.rim,.184,.77,{envMapIntensity:1.12}),f=he([16754944,14822161,16760070,15485715,13897737][s.id],.38,.42),u=new Gt,d=new Gt,p=c-.067,x=ei(2048,128,(v,E,D)=>{v.fillStyle="#191b20",v.fillRect(0,0,E,D),v.fillStyle="#303136",v.fillRect(0,23,E,1),v.fillRect(0,D-20,E,3);for(let P=0;P<2;P++)v.save(),v.translate(P*E/2,0),v.font='italic 900 52px "Barlow Condensed",Arial',v.textAlign="left",v.fillStyle="#404146",v.fillText("STRATOS",15,86),v.font='800 26px "Barlow",Arial',v.fillText("P \u2022 C O R S A",227,75),v.fillText("315 / 30 ZR 21    105 Y",475,77),v.fillText("RADIAL    TUBELESS",740,77),v.restore()});x.wrapS=si;let m=he(16777215,.63,.025,{map:x});function g(v,E,D,P=52,I=ae){v.grid(E,P,D.length-1,(k,z,Z,V)=>{let[O,G]=D[V];return[O,en(xe*k)*G,Oe(xe*k)*G,k,z]},I)}g(u,e,[[-l+.021,.001],[-l,.23],[-l,.306],[-l+.007,c-.018],[-l+.021,c-.004],[-l+.04,c],[l-.04,c],[l-.021,c-.004],[l-.013,c-.012],[l-.006,c-.023]],52),g(u,m,[[l-.014,c-.012],[l-.005,c-.021],[l,c-.032],[l+.001,c-.047],[l,c-.057],[l-.003,c-.067]],56);for(let v of[-.085,-.034,.034,.085])g(u,r,[[v-.004,c+9e-4],[v+.004,c+9e-4]],48);g(u,r,[[l-.106,0],[l-.106,p],[l-.009,p]],48),g(u,h,[[l-.061,p-.024],[l-.007,p-.018],[l+.001,p-.012],[l+.006,p-.006],[l+.002,p-.001],[l-.018,p+.005]],56),g(u,n,[[l+.0064,p-.0075],[l+.0064,p-.004]],56,Ui(.66)),g(u,n,[[l+.001,p-.013],[l+.001,p-.011]],56,Ui(.49)),g(d,i,[[l-.084,.063],[l-.084,.223],[l-.072,.226],[l-.071,.09],[l-.067,.088],[l-.067,.019]],48,Ui(.215));for(let v=0;v<29;v++){let E=v*xe/29;for(let D of[.149,.175,.2]){let P=E+D*3.6,I=D*en(P),k=D*Oe(P);d.quad(r,[l-.07,I-.005,k],[l-.07,I,k-.005],[l-.07,I+.005,k],[l-.07,I,k+.005])}}for(let v of[1,-1]){let E=v*.081;d.box(f,[l-.059,E,.187],[.056,.09,.046],ae,0,v*-.36)}d.box(f,[l-.056,0,.197],[.057,.157,.073],ae);for(let v=0;v<3;v++)d.box(r,[l-.026,.048-v*.047,.203],[.004,.036,.007],ae,0,-.22);let{spokes:y,duo:A}=s;function _(v,E,D,P){let I=[0,-Oe(v[3]),en(v[3])],k=[[-.5,-.023],[-.56,-.008],[-.467,0],[-.37,.003],[.37,.003],[.467,0],[.56,-.008],[.5,-.023],[-.5,-.023]],z=(Z,V,O)=>{let[G,ct]=k[V];return[Z[0]+ct,Z[1]+G*O*I[1],Z[2]+G*O*I[2]]};u.grid(h,8,1,(Z,V,O,G)=>G?z(E,O,P):z(v,O,D),Z=>Ui(.43+.56*Oe(ri*Z))),u.beam(i,z(v,2,D),z(E,2,P),.0027,.0029,Ui(.665),[1,0,0])}for(let v=0;v<y;v++){let E=xe*v/y,D=(z,Z,V)=>[l-V,Z*en(z),Z*Oe(z),z],P=D(E,.031,.036),I=D(E,.098,.016),k=y>7?.032:A?.055:.067;_(P,I,k*.704,k);for(let z=0;z<(A?2:1);z++){let Z=A?z?1:-1:0,V=A?Z*(y>7?.12:A===2?.267:.192):s.id===1?.142:-.112,O=D(E+Z*.128*(y>7?.58:1),.096,.016),G=D(E+V*.57,.193,.002),ct=D(E+V,p-.008,.009),ot=A?y===10?.011:.02:.051;_(O,G,k*(A?.52:.935),ot),_(G,ct,ot,ot*(A?.875:1.233))}}g(u,h,[[l-.046,0],[l-.042,.066],[l-.02,.053],[l-.02,0]],24),g(u,a,[[l-.015,.033],[l-.013,0]],16),g(u,n,[[l-.012,.027],[l-.012,.023]],18),g(u,h,[[l-.012,.02],[l-.005,.017],[l-.005,.003]],6);for(let v=0;v<5;v++){let E=xe*v/5;u.ball(n,[l-.018,.043*en(E),.043*Oe(E)],[.007,.006,.006],ae,5,3)}let M=new be,b=new be;u.flush(M,!1,!0),d.flush(b,!1,!0);let S=[],T=[];for(let v of[-1,1]){let E=new be;E.scale.x=v,t.add(E);let D=[M,b].map(P=>{let I=new Vi(new Float32Array(32),16);I.setUsage(In);for(let k of P.children){let z=new oa(k.geometry,k.material,2);z.instanceMatrix=I,z.receiveShadow=!0,z.boundingSphere=new Ke(new B(s.track,c,0),2.63),E.add(z)}return I});T.push(D)}for(let v of[0,1])for(let E of[-1,1]){let D=new be,P=new be;D.position.set(s.track*E,c,s.axles[v]),D.scale.x=E;let I=new le(new ti(.758,.861),new yn({color:131592,map:za().shadow,transparent:!0,opacity:.9,depthWrite:!1}));I.rotation.x=-ri/2,I.position.set(s.track*E,.026,s.axles[v]),t.add(I),S.push({knuckle:D,wheel:P,axis:v,side:E,shadow:I})}let w=new me;return S.commit=()=>{for(let{knuckle:v,wheel:E,axis:D,side:P}of S){let[I,k]=T[P<0?0:1];v.updateMatrix(),E.updateMatrix(),w.makeScale(P,1,1).multiply(v.matrix),w.toArray(k.array,D*16),w.multiply(E.matrix).toArray(I.array,D*16),D&&(I.needsUpdate=!0,k.needsUpdate=!0)}},S.commit(),S}function hA(s,t){let e=t.len/2;for(let[i,n]of s.groups){let f=function(p,x){let m=Math.min(p,x)*1e6+Math.max(p,x);if(h.has(m))return h.get(m);let g=r.length/3;h.set(m,g);for(let y=0;y<3;y++)r.push((r[p*3+y]+r[x*3+y])*.5),a.push((a[p*3+y]+a[x*3+y])*.5);for(let y=0;y<2;y++)o.push((o[p*2+y]+o[x*2+y])*.5);return g},u=function(p,x){return Fa(fi(r[p*3]-r[x*3]),fi(r[p*3+1]-r[x*3+1]),fi(r[p*3+2]-r[x*3+2])*.62)},d=function(p,x,m,g=0){if(g>7){l.push(p,x,m);return}let y=u(p,x),A=u(x,m),_=u(m,p),M=Fa(y,A,_);if(M<.102){l.push(p,x,m);return}if(M===A){let S=p;p=x,x=m,m=S}else if(M===_){let S=m;m=x,x=p,p=S}let b=f(p,x);d(p,b,m,g+1),d(b,x,m,g+1)},r=n.p,o=n.u,a=n.c,c=n.i,l=[],h=new Map;for(let p=0;p<c.length;p+=3){let x=c[p],m=c[p+1],g=c[p+2];rd(fi(r[x*3+2]),fi(r[m*3+2]),fi(r[g*3+2]))>e-.63?d(x,m,g):l.push(x,m,g)}n.i=l;for(let p=0;p<r.length;p+=3){let x=r[p],m=r[p+1],g=r[p+2],y=g>0?1:-1,A=W(e-.49,e-.014,fi(g));if(A>0){let _=[1,.71,1.07,1.03,.63][t.id],M=fi(x)**3*(y>0?.231:.264)*_,b=y>0?.033*Math.exp(-((m-.61)**2)/.008)+.083*(1-W(.092,.235,m)):.044*Math.exp(-((m-.31)**2)/.011)+.026*W(.43,.67,m);r[p+2]-=y*A*(M+b),r[p]=x*(1-A*.037*(1-W(.12,.44,m)))}if(i.isMeshStandardMaterial){let _=.69+.31*W(.08,.445,m);a[p]*=_,a[p+1]*=_,a[p+2]*=_}}}}function O0(s){let{id:t,shape:e,roof:i,axles:n,radius:r}=s,o=s.len/2,a=s.width/2,{dark:c,matte:l,chrome:h,silver:f,rubber:u,glass:d,black:p,white:x,slot:m,grille:g,shadow:y,glow:A}=za(),_=new ma({color:s.paint,metalness:t===4?.34:.635,roughness:.199,clearcoat:1,clearcoatRoughness:.09,vertexColors:!0,side:De,envMapIntensity:1.13}),M=ii(16718130),b=he(5767697,.19,.38),S=ii(5046282),T=new be,w=new be,v=new Gt;T.add(w);let E=r+.036,D=.139,P=R=>Gn(e,R,1)*a,I=R=>Gn(e,R,3),k=R=>Gn(e,R,2),z=R=>rd(...n.map(N=>fi(R-N)));function Z(R){let N=z(R);return N<=E?r+aA(Fa(0,E*E-N*N))+.011:N<E+.035?Q(r+.011,D,W(E,E+.035,N)):D}function V(R,N){let j=k(R),K=I(R);return Q(j,K,W(.39,.856,fi(N)))-.013*W(0,.5,fi(N))-.071*W(.83,1.02,fi(N))+.012*Math.exp(-((fi(N)-.792)**2)/.006)}function O(R,N,j=0){return[N*P(R),V(R,N)+j,o*R]}function G(R,N,j,K=0){let lt=Z(o*R),tt=V(R,.905),$=z(o*R),Lt=Q(tt,lt,N),fe=Se((tt-Lt)/Fa(.001,tt-D)),Et=Fa(0,Lt-r-.011),Ce=Math.hypot($,Et),Ie=1-W(E+.003,E+.149,Ce),ui=Oe(ri*fe)**2*W(.383,.773,fe),Si=Gn([[0,.905],[.084,.956],[.201,.988],[.361,.997],[.777,.962],[1,.948]],fe)-ui*(t===0?.0386:t===2?.032:.025);return Si=Q(Si,1.004,Ie*(1-(1-N)**3)),[j*(P(R)*Si+K),Lt,o*R]}let ct=Xt(84,R=>R*2-1);for(let R of n){for(let N=0;N<=34;N++)ct.push((R+E*en(ri*N/34))/o);for(let N of[-1,1])for(let j of[.006,.019,.033,.037,.075])ct.push((R+N*(E+j))/o)}ct.push(...e.map(R=>R[0]));let ot=Array.from(new Set(ct.map(R=>+R.toFixed(6)))).sort((R,N)=>R-N),gt=[-.905,-.87,-.8,-.731,-.64,-.51,-.43,-.31,-.17,0,.17,.31,.43,.51,.64,.731,.8,.87,.905],Wt=(R,N)=>W(s.glass[0]-.009,s.glass[0]+.083,R)*(1-W(s.glass[3]-.14,s.glass[3]+.008,R))*(1-W(.62,.849,fi(N)));v.grid(_,gt.length-1,ot.length-1,(R,N,j,K)=>O(ot[K],gt[j],-.441*Wt(ot[K],gt[j])),(R,N,j,K)=>Ui(1-.99*W(.001,.22,Wt(ot[K],gt[j]))),!0);for(let R of[-1,1]){v.grid(_,17,ot.length-1,(N,j,K,lt)=>G(ot[lt],N,R),N=>Ui(1-.28*N*N),R>0),v.grid(l,1,ot.length-1,(N,j,K,lt)=>{let tt=G(ot[lt],1,R);return tt[0]-=N*.31*R,tt[1]-=N*.026,tt},ae,R>0);for(let N of n){let j=Xt(40,lt=>{let tt=N-E*en(ri*lt);return[R*(P(tt/o)*1.002+.003),r+.011+E*Oe(lt*ri),tt]});for(let lt of[-1,1]){let tt=N+lt*(E+.035),$=[R*P(tt/o)*.995,D,tt];lt<0?j.unshift($):j.push($)}v.tube(_,j,t===1||t===4?.017:.008,ae,6);let K=j.slice(1,-1);v.grid(m,1,K.length-1,(lt,tt,$,Lt)=>[R*.869,Q(.18,K[Lt][1],lt),K[Lt][2]])}}v.box(l,[0,.145,0],[1.57,.082,s.len-.21]);for(let R of[-1,1]){v.grid(_,28,4,(N,j)=>{let K=N*2-1;return[P(R)*K*(.95+.05*Oe(ri*j)),Q(.125,V(R,K*.906),j),R*o]},qt,R===-1);for(let N of[-1,1])v.grid(_,1,10,(j,K)=>{let lt=G(R,K,N);return Gi(lt,[N*P(R)*(.95+.05*Oe(ri*K)),Q(V(R,.906),.125,K),R*o+5e-4*R],j)})}function qt(R,N){return Ui(.46+.54*N)}let et=i[0][0],ht=i.at(-1)[0],[ft,Rt,At,Tt]=s.glass;function $t(R,N,j,K=0){let lt=Gn(i,R,1),tt=Gn(i,R,2),$=P(R)*(.866-(t===2?.041:0)),Lt=V(R,$/P(R))-.025,fe=Math.max(.002,tt-Lt),Et=rd(fe*.87,.05),Ce=N<=.77?lt*N/.77:Q(lt,$,(N-.77)/.23),Ie=N<=.77?tt-Et*(N/.77)**2.45:Q(tt-Et,Lt,((N-.77)/.23)**1.45);return[j*(Ce+K*N),Ie+K*(1-.63*N),R*o]}let F=t===2||t===1||t===0,te=k0();U0(v,s,o,$t,za());for(let R of[-1,1]){let $=function(Pt,we){let sn=Q(lt,j,we),$e=Q(tt,K,we),vi=Q(sn,$e,Pt);return $t(vi,Q(.806,.975,we),R,.009)},N=[[et,ft,_],[ft,Rt,te],[Rt,At,F?p:_],[At,Tt,te],[Tt,ht,_]];for(let[Pt,we,sn]of N){let $e=Math.max(4,Math.ceil((we-Pt)*42));v.grid(sn,9,$e,(vi,Js)=>$t(Q(Pt,we,Js),vi*.754,R),ae,R>0),v.grid(_,3,$e,(vi,Js)=>$t(Q(Pt,we,Js),Q(.754,.806,vi),R),ae,R>0),v.grid(_,2,$e,(vi,Js)=>$t(Q(Pt,we,Js),Q(.975,1,vi),R),ae,R>0)}let j=ft+.052,K=Tt-(t===2?.23:t===4?.083:.098),lt=Rt-.003,tt=At-.022;v.grid(_,12,8,(Pt,we)=>$t(Q(et,Q(lt,j,we),Pt),Q(.806,.975,we),R),ae,R>0),v.grid(_,12,8,(Pt,we)=>$t(Q(Q(tt,K,we),ht,Pt),Q(.806,.975,we),R),ae,R>0),v.grid(te,24,8,$,ae,R>0);let Lt=t===3?h:l;for(let Pt=0;Pt<=1;Pt++)v.tube(Lt,Xt(31,we=>$(we,Pt)),.008,ae,6),v.tube(l,Xt(10,we=>$(Pt,we)),.009,ae,6);t!==2&&v.tube(p,Xt(10,Pt=>$(.802-Pt*.059,Pt)),t===4?.027:.016);for(let Pt of[ft,Rt,At,Tt])v.tube(l,Xt(14,we=>$t(Pt,we*.755,R,.003)),.008,ae,5);v.tube(l,Xt(36,Pt=>$t(Q(ft,Rt,Pt),.75,R,.003)),.008,ae,5),v.tube(l,Xt(36,Pt=>$t(Q(At,Tt,Pt),.75,R,.003)),.008,ae,5);let fe=G(t===3?-.18:-.26,.08,R,-.028),Et=[R*(a+.101),fe[1]+.134,-.59+(t===3?.225:0)];v.beam(p,fe,Ee(Et,[-R*.049,-.02,0]),.055,.038),v.ball(p,Et,[.152,.061,.089]),v.ball(t===2?p:_,Ee(Et,[0,.017,-.006]),[.151,.055,.091]),v.ball(f,Ee(Et,[0,.006,.073]),[.113,.041,.017]),v.tube(x,[[Et[0]+R*.05,Et[1],Et[2]-.08],[Et[0]+R*.139,Et[1]+.002,Et[2]-.033]],.005);let Ce=n[0]+E+.046,Ie=n[1]-E-.046,ui=(Pt,we,sn=0)=>[R*(P(Pt/o)*.969+sn),we,Pt],Wi=Xt(18,Pt=>ui(Q(Ce,Ie,Pt),.135+.072*Pt**4,.021));v.grid(c,1,Wi.length-1,(Pt,we,sn,$e)=>Ee(Wi[$e],[R*(Pt*.04-.018),Pt*.044,0])),v.tube(p,Wi,.027),v.tube(_,Wi.map(Pt=>Ee(Pt,[R*.018,.032,0])),.012);let Si=t===2?.145:t===0?.205:.318,jn=Vu([[-.33,.052,0],[-.363,.28,0],[-.305,.86,0],[-.26,.91,0],[Si-.032,.91,0],[Si,.699,0],[Si+.049,.19,0],[Si+.049,.03,0]],31);if(v.tube(l,jn.map(([Pt,we])=>G(Pt,we,R,.0035)),.0046,ae,4),v.tube(t===3?h:p,Xt(6,Pt=>G(Si-.06+.071*Pt,.215,R,.008)),.012),t===0||t===2||t===1){let Pt=($e,vi)=>G($e,vi,R,.019),we=t===1?[Pt(-.39,.45),Pt(-.296,.42),Pt(-.329,.72),Pt(-.389,.85)]:t===2?[Pt(.04,.796),Pt(.31,.286),Pt(.39,.32),Pt(.356,.877),Pt(.21,.886)]:[Pt(.145,.59),Pt(.276,.358),Pt(.365,.29),Pt(.332,.805),Pt(.314,.87),Pt(.193,.82)],sn=t===1?[[[-.39,.45],[-.296,.42]],[[-.389,.85],[-.329,.72]]]:t===2?[[[.04,.796],[.31,.286]],[[.21,.886],[.356,.877]]]:[[[.145,.59],[.365,.29]],[[.193,.82],[.314,.87]]];if(v.grid(m,9,8,($e,vi)=>Pt(...Gi(Gi(sn[0][0],sn[0][1],$e),Gi(sn[1][0],sn[1][1],$e),vi))),t===2&&v.grid(l,7,6,($e,vi)=>Pt(Q(.31,.356,vi)+.056*$e*(1-vi),Q(.286,.877,vi))),v.tube(t===2?c:_,we.slice(0,3),.017),v.tube(c,we.slice(2),.014),t===0)for(let $e=0;$e<3;$e++)v.tube(f,[Pt(.253,.51+$e*.11),Pt(.339,.474+$e*.112)],.005,Ui(.51))}else for(let Pt=0;Pt<3;Pt++)v.tube(h,Xt(7,we=>G(-.401+we*.11,.24+Pt*.047,R,.012)),.009);v.tube(l,Xt(32,Pt=>O(Q(-.891,ft,Pt),R*Q(.498,.61,Pt),.002)),.004,ae,4)}if(t===4||t===3){let R=t===4?p:he(16772813,.32,.42);for(let N of[-1,1]){let j=N*(t===4?.143:.128),K=t===4?.109:.018;for(let[lt,tt]of[[-1,ft-.008],[Tt+.01,1]])v.grid(R,3,23,($,Lt)=>{let fe=Q(lt,tt,Lt);return O(fe,(j+Q(-K,K,$))/P(fe),.004)},ae,!0);v.grid(R,3,16,(lt,tt)=>{let $=Q(Rt+.007,At-.006,tt);return $t($,(fi(j)+Q(-K,K,lt))*.77/Gn(i,$,1),N,.005)},ae,N>0)}}if(t===1||t===4)for(let R of[-1,1])for(let N=0;N<5;N++){let j=-.739+N*.029,K=t===4?.29:t===2?.487:.33;v.grid(p,5,1,(lt,tt)=>O(j+tt*.017+lt*(t===2?.042:-.03),R*Q(K,K+.218,lt),.005),ae,R>0)}if(t===0||t===2)for(let R=0;R<(t===2?8:4);R++){let N=At+.094+R*(t===2?.041:.061);v.grid(t===2?c:p,16,2,(j,K)=>{let lt=j*2-1;return $t(N+K*.016,fi(lt)*.752,lt>0?1:-1,.015+K*.013)},ae,!0)}function Nt(R,N,j,K=.015){return[N,j,R*(o+K-.035*N*N)]}function St(R,N,j,K=.035,lt=0,tt=p){let $=N.map(([Et,Ce])=>Nt(R,Et,Ce,K)),Lt=N.reduce((Et,Ce)=>Et+Ce[0],0)/N.length,fe=N.reduce((Et,Ce)=>Et+Ce[1],0)/N.length;if(j===g)for(let Et=0;Et<N.length;Et++){let Ce=N[Et],Ie=N[(Et+1)%N.length];v.quad(j,Nt(R,Lt,fe,K-.003),$[Et],$[(Et+1)%$.length],Nt(R,Lt,fe,K-.003),ae,[Lt*3,fe*3,Ce[0]*3,Ce[1]*3,Ie[0]*3,Ie[1]*3,Lt*3,fe*3])}else v.face(j,$);lt>0&&v.tube(tt,[...$,$[0]],lt,ae,6)}function Ct(R,N,j,K,lt,tt,$,Lt=.05,fe=0,Et=p){let Ce=[];for(let Ie=0;Ie<4;Ie++){let ui=N+(Ie===0||Ie===3?1:-1)*(K/2-tt),Wi=j+(Ie<2?1:-1)*(lt/2-tt);for(let Si=0;Si<5;Si++){let jn=(Ie+Si/4)*ri*.5;Ce.push([ui+en(jn)*tt,Wi+Oe(jn)*tt])}}St(R,Ce,$,Lt,fe,Et)}function Yt(R,N,j,K=.009,lt=.055,tt=ae){v.tube(N,j.map(([$,Lt])=>Nt(R,$,Lt,lt)),K,tt,7,!0)}function It(R,N,j,K,lt,tt=.012,$=.051,Lt=1){Yt(R,lt,Xt(29,fe=>[N+en(xe*fe)*K,j+Oe(xe*fe)*K*Lt]),tt,$)}function ne(R){return R.concat(R.slice().reverse().map(([N,j])=>[-N,j]))}let Ge=s.rear;for(let R of[-1,1]){let N=R<0?.075:.054,j=R<0?.96:.965;v.grid(c,20,2,(K,lt)=>{let tt=(K*2-1)*j;return[tt,.098+.049*tt*tt+lt*.036,R*(o+N-.294*tt**8-.468*lt)]},ae,R<0),v.tube(p,Xt(31,K=>{let lt=(K*2-1)*j;return[lt,.112+.049*lt*lt,R*(o+N-.294*lt**8)]}),.021)}let xt=[[[.258,.365],[.392,.339],[.503,.176],[.219,.159]],[[.386,.483],[.521,.407],[.424,.193]],[[.221,.267],[.367,.289],[.52,.157]],[[.339,.496],[.471,.448],[.527,.391],[.478,.267],[.404,.212],[.28,.181]],[[.418,.602],[.488,.553],[.484,.39],[.344,.353]]][t];if(St(-1,ne(xt),g,.049,t===3?.013:.016,t===3?h:p),t===3||t===4)for(let R=0;R<(t===3?5:3);R++){let N=(t===3?.25:.411)+R*.054;Yt(-1,t===3?h:f,[[-.48,N],[0,N],[.48,N]],.005,.067)}for(let R of[-1,1]){let N=tt=>tt.map(([$,Lt])=>[$*R,Lt]);if(v.tube(l,Xt(9,tt=>G(-.908+.083*tt,.395,R,.007)),.012,ae,5),v.tube(x,Xt(9,tt=>G(-.902+.063*tt,.394,R,.016)),.006,16686902,5),t!==3&&t!==4){let tt=t===2?.314:t===1?.374:.423;St(-1,N([[.492,tt-.074],[.781,tt],[.809,.222],[.606,.153]]),m,.044,.013);for(let $=0;$<3;$++)Yt(-1,c,N([[.653,.215+.039*$],[.782,.227+.039*$]]),.009,.055)}else St(-1,N([[.63,.351],[.824,.346],[.804,.19],[.599,.193]]),g,.042,.012);let j=t===2?-.964:-.969,K=t===2?-.793:-.784,lt=(tt,$,Lt=0)=>{let fe=Q(j,K,$)+.033*(tt-.5)+.023*Math.pow(tt-.5,2),Et=Q(Q(.484,.716,$),Q(.851,.903,$),tt)+.013*Oe(ri*$);return O(fe,Et*R,.012+Lt+.008*Oe(tt*ri)*Oe($*ri))};if(t===0||t===2){v.grid(d,12,18,($,Lt)=>lt($,Lt),ae,R>0);let tt=[...Xt(16,$=>lt($,0)),...Xt(15,$=>lt(1,$)),...Xt(9,$=>lt(1-$,1)),...Xt(16,$=>lt(0,1-$))];v.tube(p,tt,.009,ae,5),v.tube(f,Xt(22,$=>lt(.945,$,.008)),.006);for(let $=0;$<(t===2?3:2);$++){let Lt=t===2?.267+.233*$:.309+.337*$,fe=t===2?.421:.278+$*.118,Et=t===2?.089:.122,Ce=(Ie,ui=1,Wi=.012)=>lt(Lt+en(Ie*xe)*Et*ui,fe+Oe(Ie*xe)*.088*ui,Wi);v.tube(h,Xt(17,Ie=>Ce(Ie)),.006,Ui(.687),5),v.grid(p,16,3,(Ie,ui)=>Ce(Ie,ui,.013+ui*.006),Ui(.6)),v.grid(x,16,4,(Ie,ui)=>Ce(Ie,ui*.615,.029-.005*ui*ui),12770796)}if(v.tube(x,Xt(18,$=>lt(.077+.864*$,.082,.013)),t===2?.008:.011),v.tube(x,Xt(18,$=>lt(t===2?.077:.905,.081+.823*$,.013)),.007),t===2)v.tube(x,Xt(18,$=>lt(.089+.724*$,.103+.743*$,.018)),.007);else for(let $=0;$<4;$++)v.tube(f,Xt(6,Lt=>lt(.121+.341*Lt,.539+$*.087,.01)),.004,Ui(.48),5)}if(t===3){let tt=($,Lt,fe=0)=>O(-.886+.069*Lt*Oe($*xe),R*(.695+.172*Lt*en($*xe)),fe);v.grid(d,28,6,($,Lt)=>tt($,Lt,.013),ae,R>0),v.tube(h,Xt(32,$=>tt($,1,.017)),.012),v.tube(x,Xt(29,$=>tt($,.83,.024)),.009);for(let $=0;$<2;$++)v.ball(f,tt($*.5,.344,.022),[.047,.012,.045],Ui(.4),16,6),v.ball(x,tt($*.5,.344,.028),[.029,.012,.029],ae,16,7)}if(t===1||t===4){let tt=t===1?.501:.524;if(t===1){St(-1,N([[.405,tt+.021],[.77,tt+.065],[.822,tt+.028],[.789,tt-.063],[.533,tt-.059]]),d,.043,.014),Yt(-1,x,N([[.435,tt+.013],[.746,tt+.041],[.798,tt+.013]]),.012,.065);for(let $=0;$<3;$++)Yt(-1,x,N([[.568+$*.076,tt-.03],[.588+$*.076,tt+.006]]),.012,.064);v.tube(x,Xt(16,$=>O(Q(-.968,-.852,$),R*Q(.784,.855,$),.009)),.008)}else{Ct(-1,R*.674,tt,.385,.19,.054,d,.046,.011);for(let $ of[.587,.759])It(-1,$*R,tt,.062,f,.012,.062),It(-1,$*R,tt,.053,x,.009,.075);St(-1,N([[.075,.283],[.547,.268],[.509,.161],[.023,.176]]),g,.037,.01)}}if((t===0||t===2)&&(v.tube(p,Xt(17,tt=>O(Q(-.875,-.672,tt),R*Q(.42,.39,tt),.005)),.006),t===2))for(let tt=0;tt<3;tt++)v.grid(p,5,2,($,Lt)=>O(-.746+.043*tt+.024*Lt+.035*$,R*Q(.468,.697,$),.012),ae,R>0)}let U=[[[.378,.382],[.717,.339],[.83,.213],[.885,.138]],[[.46,.385],[.75,.343],[.89,.225],[.892,.13]],[[.411,.478],[.824,.437],[.886,.264],[.928,.135]],[[.464,.374],[.771,.334],[.817,.178],[.862,.134]],[[.444,.413],[.825,.339],[.858,.154]]][t];St(1,ne(U),l,.042,.015,c);for(let R=-3;R<=3;R++){let N=R*.122;v.box(c,[N,.181,o+.036],[.016,.142-.015*fi(R),.182],ae,R*.057,-.22),v.tube(f,[[N,.123,o+.121],[N,.228-fi(R)*.01,o+.102]],.003,Ui(.54),5)}function C(R,N,j,K=1){let lt=o+.065;v.grid(h,26,3,(tt,$,Lt,fe)=>{let Et=j*[1.012,1,.928,.84][fe];return[R+Et*en(tt*xe),N+Et*Oe(tt*xe)*K,lt+[-.104,-.003,.002,-.027][fe]]}),It(1,R,N,j*.888,c,.006,.063,K),It(1,R,N,j*1.088,l,.01,.044,K),v.grid(m,23,1,(tt,$)=>[R+$*j*.91*en(tt*xe),N+$*j*.91*Oe(tt*xe)*K,lt-.021])}let Y=[];for(let R of[-1,1]){let N=[[.568,.704],[.55,.721],[.094],[.622],[.56,.727]][t];for(let j of N){let K=t===2?.394:t===3?.248:.267;C(j*R,K,t===3?.121:t===2?.082:.061,t===3?.6:1),Y.push([j*R,K,o+.1])}Yt(1,b,[[.739*R,.398],[.827*R,.417]],.014,.051)}let J=[];if(t===0){St(1,ne([[.278,.752],[.704,.766],[.876,.704],[.893,.618],[.803,.477],[.612,.47],[.47,.507],[.266,.541]]),l,.036,.016),St(1,ne([[.325,.73],[.721,.749],[.861,.693],[.799,.498],[.612,.492],[.345,.562]]),g,.052);for(let R of[-1,1]){let N=tt=>tt.map(([$,Lt])=>[$*R,Lt]),j=N([[.158,.663],[.351,.676],[.506,.693],[.731,.709],[.858,.682],[.843,.631],[.783,.59],[.588,.575],[.472,.584],[.261,.625]]);St(1,j,p,.071,.007);let K=N([[.18,.651],[.391,.676],[.612,.694],[.746,.695],[.834,.671],[.813,.641],[.743,.615],[.597,.607],[.502,.612]]);Yt(1,b,K,.022,.082),Yt(1,M,K,.009,.1),Yt(1,S,N([[.266,.644],[.413,.654],[.665,.668],[.779,.659]]),.009,.097);for(let tt=0;tt<12;tt++){let $=.447+tt*.026,Lt=.63+.008*Oe(tt*.26);Yt(1,S,N([[$,Lt],[$+.008,Lt+.017]]),.003,.099)}J.push(Nt(1,.627*R,.678,.111));let lt=N([[.73,.459],[.835,.474],[.88,.404],[.86,.301],[.802,.319]]);St(1,lt,g,.054,.009);for(let tt=0;tt<2;tt++)Yt(1,l,N([[.776+tt*.03,.417-tt*.046],[.856,.423-tt*.048]]),.006,.072);Yt(1,_,N([[.255,.505],[.433,.46],[.61,.437],[.757,.451]]),.012,.033)}Ct(1,0,.411,.535,.181,.032,c,.046,.007,p)}else if(t===1){Ct(1,0,.672,1.72,.247,.064,p,.048,.011);for(let R of[-1,1]){for(let N=0;N<3;N++){let j=R*(.404+.154*N),K=.667+N*.006,lt=[[j+R*.066,K+.066],[j-R*.058,K+.056],[j-R*.101,K-.053],[j+R*.029,K-.047]];St(1,lt,b,.058),Yt(1,M,lt.concat([lt[0]]),.012,.072),Yt(1,S,[[j+R*.023,K+.018],[j-R*.046,K-.011]],.018,.077)}J.push(Nt(1,.625*R,.684,.096))}}else if(t===2){St(1,ne([[.66,.745],[.846,.713],[.869,.57],[.61,.495],[.405,.502]]),g,.047,.022);for(let R of[-1,1]){let N=[[.012*R,.632],[.45*R,.632],[.66*R,.697],[.827*R,.693]];Yt(1,b,N,.033,.072),Yt(1,M,N,.014,.097),Yt(1,S,[[.447*R,.633],[.57*R,.57],[.748*R,.57]],.015,.096),J.push(Nt(1,.631*R,.661,.106))}}else if(t===3)for(let R of[-1,1]){let N=[[.22*R,.652],[.577*R,.74],[.761*R,.738],[.805*R,.701],[.761*R,.617],[.548*R,.592]];St(1,N,b,.052,.015,p);let j=Vu(N.map(([K,lt])=>[K,lt,0]),40,!0);Yt(1,M,j,.012,.074),Yt(1,S,[[R*.411,.649],[R*.599,.671],[R*.741,.669]],.018,.078),J.push(Nt(1,.61*R,.658,.094))}else{St(1,ne([[.852,.802],[.881,.575],[.695,.534]]),p,.041,.015);for(let R of[-1,1]){for(let N=0;N<3;N++){let j=(.398+.151*N)*R;Ct(1,j,.674,.104,.188,.021,b,.064,.009);for(let K of[-1,1])Yt(1,M,[[j+.031*K,.607],[j+.031*K,.743]],.013,.08);Yt(1,S,[[j,.61],[j,.736]],.012,.09)}J.push(Nt(1,.557*R,.672,.106))}}let at=t===2?.53:t===0?.41:.462;v.box(p,[0,at,o+.057],[.464,.139,.03]),v.quad(lA(s),[-.219,at-.055,o+.074],[.219,at-.055,o+.074],[.219,at+.055,o+.074],[-.219,at+.055,o+.074]);let st=[.647,.661,.708,.713,.697][t];for(let R of[-1,1])Yt(1,h,[[.114*R,st+.034],[.048*R,st+.028],[0,st-.034]],.009,.082),Yt(1,h,[[.084*R,st+.011],[.039*R,st-.001],[0,st-.034]],.006,.082),v.tube(h,[O(-.924,R*.058,.017),O(-.96,0,.014)],.008);if(Yt(1,S,[[-.173,Ge-.051],[.173,Ge-.051]],.011,.056),t===1||t===2){let R=t===1?1.203:1.015,N=o-.128,j=t===1?1.074:.979;for(let K of[-1,1])v.beam(c,[K*.564,Ge-.055,N-.156],[K*.559,R,N+.021],.05,.053),v.beam(f,[K*.576,Ge,N-.12],[K*.576,R,N+.03],.012,.022),v.box(p,[K*j,R+.017,N],[.019,t===1?.149:.094,.303],ae,0,.13),v.box(_,[K*(j+.007),R+.061,N],[.018,.017,.287],ae,0,.16);v.grid(p,26,5,(K,lt)=>[(K*2-1)*j,R+.025*(K*2-1)**2+.036*lt*lt-.012*Oe(lt*ri),N+Q(-.147,.128,lt)]),v.tube(t===2?_:c,Xt(25,K=>[(K*2-1)*j,R+.034+.025*(K*2-1)**2,N+.125]),.018)}else{let R=t===4?.922:.926,N=Xt(37,j=>{let K=j*2-1;return O(R+.029*(1-K*K),K*.922,(t===4?.057:t===3?.009:.018)+.009*(1-K*K))});v.grid(t===4?p:_,36,3,(j,K,lt)=>Ee(N[lt],[0,-K*(t===4?.088:.05),-.136*K])),v.tube(t===3?h:t===4||t===0?p:_,N,t===3?.005:.016)}let Ut=he(1710881,.35,.51,{envMapIntensity:.66}),yt=ei(1024,200,R=>{R.fillStyle=t===4?"#171e28":"#eee9dc",R.textAlign="left",R.font='italic 900 117px "Barlow Condensed",Arial',R.fillText(String(s.number).padStart(2,"0"),32,150),R.fillRect(198,53,6,96),R.font='700 56px "Barlow",Arial',R.fillText("PORTO LUME",221,94),R.font='600 32px "Barlow",Arial',R.fillText("G T    /    C H A M P I O N S H I P",221,143)}),Bt=he(16777215,.38,.12,{map:yt,alphaTest:.31,depthWrite:!0});for(let R of[-1,1]){let N=R>0?1:-1;v.grid(Bt,19,4,($,Lt)=>G(-.109+(.5-$)*.315*N,.837-Lt*.204,R,.008),ae,R<0);let j=Xt(29,$=>G(Q(-.359,.314,$),.322+.031*Oe($*ri),R,.00165));v.tube(_,j,.0039,Ui(.806),4);let K=Xt(28,$=>G(Q(-.371,.359,$),.954-.2*$**6,R,.018));if(v.grid(Ut,27,2,($,Lt,fe)=>Ee(K[fe],[R*Lt*.016,-Lt*.05,0]),ae,R<0),v.tube(p,K,.008),v.tube(l,Xt(14,$=>G(.831+.061*$-.034*Oe(ri*$),$,R,.004)),.0029,ae,4),t===0||t===2||t===3){let $=(Et,Ce,Ie)=>[Et*R,Ce,Ie],Lt=Xt(19,Et=>G(Q(.764,.931,Et),.522-.057*Et,R,.007));v.grid(l,18,4,(Et,Ce,Ie)=>G(Q(.764,.931,Et),.503-.058*Et+.389*Ce*(1-Et),R,.009)),v.tube(_,Lt,.008);for(let Et=0;Et<2;Et++)v.tube(c,Xt(13,Ce=>G(Q(.783,.865-.036*Et,Ce),.593+Et*.071,R,.011)),.008);let fe=Xt(21,Et=>O(.421+Et*.46,R*(.713-.11*Et),.011));v.tube(l,fe,.0034,ae,4),v.tube(l,Xt(17,Et=>G(-.81-.043*Et,Et,R,.004)),.0029,ae,4)}let lt=Xt(22,$=>O(.834+.051*(1-$)**1.3,R*$*.904,.007));v.tube(l,lt,.003,ae,4);let tt=n[0]+.008;for(let $=0;$<(t===3?0:3);$++){let Lt=tt+$*.043;v.grid(p,4,1,(fe,Et)=>O((Lt+.046*fe+.023*Et)/o,(.767+fe*.122)*R,.007),ae,R>0)}}if(t===0)for(let R of[-1,1]){v.grid(_,8,24,(N,j)=>{let K=.248+j*.509,lt=$t(K,.766,R,.002),tt=O(K,.891*R,0),$=Gi(lt,tt,N);return Ee($,[0,.057*Oe(N*ri)*Oe(j*ri),0])},ae,R>0),v.tube(p,Xt(21,N=>$t(Q(.266,.634,N),.756,R,.011)),.012),v.grid(Ut,6,19,(N,j)=>O(Q(.636,.837,j),R*N*(.701-.068*j),.04),ae,R>0);for(let N=0;N<6;N++){let j=.654+N*.029;v.grid(l,7,2,(K,lt)=>O(j+.022*lt,R*(.042+.561*K),.048+.012*lt),ae,R>0),v.tube(f,Xt(11,K=>O(j+.021,R*(.045+.553*K),.061)),.0027,Ui(.46),4)}}hA(v,s),v.flush(w);let Ot=cA(s,T),dt=new le(new ti(3.85,s.len+2.07),new yn({transparent:!0,depthWrite:!1,color:592148,map:y,opacity:.95,polygonOffset:!0,polygonOffsetFactor:-1}));dt.rotation.x=-ri/2,dt.position.y=.038,T.add(dt);let Mt=[],jt=new ar({map:A,color:16717602,transparent:!0,opacity:.338,blending:zs,depthWrite:!1,toneMapped:!1});for(let R of J){let N=new lo(jt);N.position.set(...Ee(R,[0,0,-.019-.185*fi(R[0])**3])),N.scale.set(.68,.405,1),w.add(N),Mt.push(N)}let Vt=new ar({map:A,color:4831999,transparent:!0,opacity:.92,blending:zs,depthWrite:!1,toneMapped:!1}),wt=Y.map(R=>{let N=new lo(Vt);return N.position.set(...Ee(R,[0,0,.107])),N.scale.set(.388,.278,1),w.add(N),N.visible=!1,N}),re=new be;re.add(...T.children.slice()),T.add(re);let H=N0(s,w,_,M,S,te,za(),dt);T.add(H);function pt(R=!0){re.visible=R,H.visible=!R}let vt=0;function Ft(R,N,j,K,lt,tt,$,Lt,fe){vt=(vt-R*Lt/r)%xe;for(let Et of Ot)Et.wheel.rotation.x=vt,Et.knuckle.rotation.y=Et.axis?0:-N;re.visible&&Ot.commit(),w.rotation.z=K,w.rotation.x=lt,w.position.y=tt,M.color.set(j?16737630:16717105),S.color.set(j?16722975:7209748),jt.opacity=j?.77:.338;for(let Et of wt)Et.visible=!!$;Vt.opacity=.89+.1*Oe(fe*143)}return{spec:s,base:T,shell:w,wheels:Ot,paint:_,animate:Ft,tail:M,brake:S,soft:dt,detail:pt,far:H,near:re,exhaust:Y,flames:wt}}var Ba=class s extends le{constructor(t,e={}){super(t),this.isReflector=!0,this.type="Reflector",this.forceUpdate=!1,this.camera=new Ye;let i=this,n=e.color!==void 0?new Zt(e.color):new Zt(8355711),r=e.textureWidth||512,o=e.textureHeight||512,a=e.clipBias||0,c=e.shader||s.ReflectorShader,l=e.multisample!==void 0?e.multisample:4,h=new Yi,f=new B,u=new B,d=new B,p=new me,x=new B(0,0,-1),m=new ue,g=new B,y=new B,A=new ue,_=new me,M=this.camera,b=new Ri(r,o,{samples:l,type:Ii}),S=new ve({name:c.name!==void 0?c.name:"unspecified",uniforms:th.clone(c.uniforms),fragmentShader:c.fragmentShader,vertexShader:c.vertexShader});S.uniforms.tDiffuse.value=b.texture,S.uniforms.color.value=n,S.uniforms.textureMatrix.value=_,this.material=S,this.onBeforeRender=function(T,w,v){if(u.setFromMatrixPosition(i.matrixWorld),d.setFromMatrixPosition(v.matrixWorld),p.extractRotation(i.matrixWorld),f.set(0,0,1),f.applyMatrix4(p),g.subVectors(u,d),g.dot(f)>0===!0&&this.forceUpdate===!1)return;g.reflect(f).negate(),g.add(u),p.extractRotation(v.matrixWorld),x.set(0,0,-1),x.applyMatrix4(p),x.add(d),y.subVectors(u,x),y.reflect(f).negate(),y.add(u),M.position.copy(g),M.up.set(0,1,0),M.up.applyMatrix4(p),M.up.reflect(f),M.lookAt(y),M.far=v.far,M.updateMatrixWorld(),M.projectionMatrix.copy(v.projectionMatrix),_.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),_.multiply(M.projectionMatrix),_.multiply(M.matrixWorldInverse),_.multiply(i.matrixWorld),h.setFromNormalAndCoplanarPoint(f,u),h.applyMatrix4(M.matrixWorldInverse),m.set(h.normal.x,h.normal.y,h.normal.z,h.constant);let D=M.projectionMatrix;A.x=(Math.sign(m.x)+D.elements[8])/D.elements[0],A.y=(Math.sign(m.y)+D.elements[9])/D.elements[5],A.z=-1,A.w=(1+D.elements[10])/D.elements[14],m.multiplyScalar(2/m.dot(A)),D.elements[2]=m.x,D.elements[6]=m.y,D.elements[10]=m.z+1-a,D.elements[14]=m.w,i.visible=!1;let P=T.getRenderTarget(),I=T.xr.enabled,k=T.shadowMap.autoUpdate;T.xr.enabled=!1,T.shadowMap.autoUpdate=!1,T.setRenderTarget(b),T.state.buffers.depth.setMask(!0),T.autoClear===!1&&T.clear(),T.render(w,M),T.xr.enabled=I,T.shadowMap.autoUpdate=k,T.setRenderTarget(P);let z=v.viewport;z!==void 0&&T.state.viewport(z),i.visible=!0,this.forceUpdate=!1},this.getRenderTarget=function(){return b},this.dispose=function(){b.dispose(),i.material.dispose()}}};Ba.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
		uniform mat4 textureMatrix;
		varying vec4 vUv;

		#include <common>
		#include <logdepthbuf_pars_vertex>

		void main() {

			vUv = textureMatrix * vec4( position, 1.0 );

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

			#include <logdepthbuf_vertex>

		}`,fragmentShader:`
		uniform vec3 color;
		uniform sampler2D tDiffuse;
		varying vec4 vUv;

		#include <logdepthbuf_pars_fragment>

		float blendOverlay( float base, float blend ) {

			return( base < 0.5 ? ( 2.0 * base * blend ) : ( 1.0 - 2.0 * ( 1.0 - base ) * ( 1.0 - blend ) ) );

		}

		vec3 blendOverlay( vec3 base, vec3 blend ) {

			return vec3( blendOverlay( base.r, blend.r ), blendOverlay( base.g, blend.g ), blendOverlay( base.b, blend.b ) );

		}

		void main() {

			#include <logdepthbuf_fragment>

			vec4 base = texture2DProj( tDiffuse, vUv );
			gl_FragColor = vec4( blendOverlay( base.rgb, color ), 1.0 );

			#include <tonemapping_fragment>
			#include <colorspace_fragment>

		}`};function F0(s,t=!0){let e=new be,i=new Gt,n=he(1448223,.45,.42),r=he(4804699,.28,.75),o=ii(16646143),a=ii(16740633),c=he(593168,.36,.15),l=s.concrete.clone();l.wrapS=l.wrapT=si,l.repeat.set(4,2),l.needsUpdate=!0;let h=s.asphalt.clone();h.wrapS=h.wrapT=si,h.repeat.set(4.5,4.5),h.needsUpdate=!0,h.anisotropy=8;let f=s.normal.clone();f.wrapS=f.wrapT=si,f.repeat.set(7,7),f.needsUpdate=!0,f.anisotropy=4;let u=he(6646642,.77,.08,{map:l}),d=new le(new ti(24,24),new Us({color:7042178,roughness:.46,metalness:.16,map:h,normalMap:f,normalScale:new ie(.222,.222),transparent:t,opacity:t?.904:1,side:De}));if(d.rotation.x=-Math.PI/2,d.receiveShadow=!0,e.add(d),t){let S=new Ba(new ti(23,23),{clipBias:.001,textureWidth:720,textureHeight:480,color:6515321,multisample:0});S.rotation.x=-Math.PI/2,S.position.y=-.012,e.add(S)}let p=he(16760375,.5,.32),x=he(9607578,.71,.21),m=ei(1536,256,(S,T,w)=>{S.fillStyle="#151b23",S.fillRect(0,0,T,w),S.save(),S.transform(1,0,-.22,1,44,0),S.font='900 155px "Barlow Condensed",Arial',S.fillStyle="#e4e5df",S.fillText("BREAKWATER",284,179,1162);for(let v=0;v<3;v++)S.fillStyle=v<2?"#e1ff30":"#fff",S.fillRect(61+v*54,67,41,112);S.restore()}),g=he(16777215,.59,.17,{map:m,emissive:3290677,emissiveMap:m}),y=ei(512,512,(S,T,w)=>{S.fillStyle="#15191e",S.fillRect(0,0,T,w),S.fillStyle="#d1d5d6",S.textAlign="center",S.font='900 425px "Barlow Condensed",Arial',S.fillText("01",T/2,373),S.fillStyle="#a6a9ad",S.font='700 46px "Barlow",Arial',S.fillText("P I T    L A N E",T/2,456)}),A=he(16777215,.48,.25,{map:y,emissive:2368810,emissiveMap:y});for(let S=0;S<4;S++){let T=S*Math.PI/2,w=Math.cos(T),v=Math.sin(T),E=(I,k,z)=>[I*w+z*v,k,-I*v+z*w],D=(I,k,z,Z,V,O,G,ct)=>i.box(I,E(k,z,Z),[V,O,G],ct,T),P=(I,k,z,Z,V,O)=>i.quad(I,E(k-V/2,z-O/2,Z),E(k+V/2,z-O/2,Z),E(k+V/2,z+O/2,Z),E(k-V/2,z+O/2,Z));D(u,0,3,-7.6,15,6,.36);for(let I of[-6,-3.99,3.99,6])D(n,I,2.8,-7.25,.42,5.6,.34),D(r,I,2.5,-7.045,.39,5,.052),D(c,I,.36,-6.987,.462,.717,.18),D(p,I,.54,-6.88,.438,.04,.02);D(c,0,2,-7.33,7.7,4,.15);for(let I=0;I<36;I++)D(n,0,.111*I+.06,-7.205,7.62,.096,.12);D(n,0,.047,-7.081,7.84,.091,.2),D(r,0,4.13,-7.21,8.7,.19,.27);for(let I of[-5.06,5.06]){if(I>0)P(A,I,2.01,-7.132,1.05,1.05);else for(let k=0;k<7;k++)D(r,I,2.25-k*.086,-7.119,.92,.022,.012);for(let k of[-1,1])D(a,I,.49+k*.054,-7.123,1.75,.033,.05)}S%2===1&&P(g,0,2.27,-7.101,4.71,.786);for(let I of[-3.56,3.56])D(c,I,1.88,-7.04,.271,3.8,.185),D(o,I,1.968,-6.928,.053,3.148,.06),D(r,I,3.748,-6.937,.18,.172,.029);D(o,0,3.58,-7.012,6.63,.048,.053);for(let I=0;I<5;I++)D(n,0,4.52+I*.125,-7.04,14.8,.063,.17)}for(let S of[-1,1]){i.box(x,[S*2.366,.001,0],[.059,.003,14]),i.box(p,[S*2.53,.001,0],[.025,.003,14]);for(let T=-7;T<=7;T+=.45)i.box(x,[S*2.688,.001,T],[.199,.003,.047],7368816,-S*.54);for(let T of[-4.61,-1.7,1.7,4.61])i.box(n,[T,4.95,S*3.55],[.39,.14,6.99]),i.box(o,[T,4.81,S*3.55],[.18,.016,6.8]);for(let T of[-1.8,1.8])i.box(x,[T,.002,S*3.32],[1.2,.004,.062]);for(let T of[-4.22,4.22])i.box(c,[T,.001,0],[.32,.004,15])}i.box(c,[0,5.35,0],[15.5,.12,15.5]),i.flush(e,!1,!0);let _=new Fn(16772053,1.64);_.position.set(-3.1,6,4.75),_.castShadow=!0,Object.assign(_.shadow.camera,{left:-4.2,right:4.2,top:4.2,bottom:-4.2,near:1.5,far:16}),_.shadow.mapSize.set(1024,1024),_.shadow.normalBias=.009,_.shadow.bias=-28e-5,_.shadow.radius=3,e.add(_,_.target,new ls(15201535,10392449,.53));let M=new Fs(13099775,64,8,2);M.position.set(2,3.2,-2.7),e.add(M);let b=new Fs(16762506,45,7,2);return b.position.set(-3.7,2.3,-2),e.add(b),e}var Th=class{constructor(t,e){let n=new ti(1,1),r=this.geo=new vn;r.index=n.index,r.setAttribute("position",n.attributes.position),this.items=Array.from({length:96},()=>({life:0})),this.wet=new Float32Array(2);for(let c of["origin","planeData"]){let l=new Vi(new Float32Array(384),4);l.setUsage(In),r.setAttribute(c,l)}let o=new ve({uniforms:{foam:{value:e}},transparent:!0,depthWrite:!1,side:De,forceSinglePass:!0,vertexShader:`
       attribute vec4 origin,planeData;
       varying vec2 unit;
       varying vec3 power;
       void main(){
         unit=position.xy*2.;
         vec2 v=unit*origin.w;
         vec3 point=origin.xyz+vec3(v.x,dot(v,planeData.xy),v.y);
         gl_Position=projectionMatrix*viewMatrix*vec4(point,1.);
         power=vec3(planeData.zw,origin.w);
       }`,fragmentShader:`
       uniform sampler2D foam;
       varying vec2 unit;
       varying vec3 power;
       void main(){
         float sea=step(1.32,power.z);
         vec2 fleck=texture2D(foam,unit*(.18+.5*sea)+power.x*.13).rg;
         float radius=length(unit)+(.5-fleck.x)*(.033+.17*sea);
         float ring=radius-(.82-.075*power.x);
         float band=1.-smoothstep(.013,.09+sea*.084,abs(ring));
         float tail=1.-smoothstep(.0,.135,abs(ring+.235));
         float churn=sea*(1.-smoothstep(.26,.81,radius))*smoothstep(.17,.74,fleck.g);
         float a=(band+.45*tail+churn)*power.y*(.35+fleck.g);
         if(a<.009)discard;
         gl_FragColor=vec4(mix(vec3(.36,.62,.77),vec3(.93,1.14,1.19),fleck.r),a);
         #include <tonemapping_fragment>
         #include <colorspace_fragment>
       }`}),a=new le(r,o);a.frustumCulled=!1,a.renderOrder=4,t.add(a),this.reset()}reset(){this.next=0,this.total=0,this.geo.instanceCount=0,this.active=!1;for(let t of this.items)t.life=0}add(t,e,i,n,r,o,a,c,l=!1){let h=l?88+(this.seaIndex=((this.seaIndex||0)+1)%8):this.next++%88,f=this.items[h];f.x=t,f.y=e,f.z=i,f.gx=n,f.gz=r,f.size=o,f.alpha=a,f.life=f.duration=c,f.sea=l,this.active=!0,this.total++}contact(t,e){let i=e.roads[t.path],n=i.project(t.x,t.z,t.station,2),r=i.wetAt(n.s);if(!r||Math.abs(n.lat)>n.w-.47||i.gap?.voidAt(n.s,1)||(yr(r,n.s,n.lat,this.wet),this.wet[0]<.29&&this.wet[1]<.03))return;let o=Math.min(.59,.148+Math.abs(t.vy)*.036);this.add(t.x,n.surface+.034,t.z,n.tx*n.grade-n.tz*n.bank,n.tz*n.grade+n.tx*n.bank,o,.22+.44*this.wet[1],.23+o*.46)}update(t){if(!this.active)return;let e=0,i=this.geo.attributes.origin,n=this.geo.attributes.planeData;for(let r of this.items){if(r.life<=0||(r.life-=t,r.life<=0))continue;let o=1-r.life/r.duration,a=r.sea?1.62+r.size*(1-(1-o)**2):.068+r.size*o;i.setXYZW(e,r.x,r.y,r.z,a),n.setXYZW(e,r.gx,r.gz,o,r.alpha*(1-o)**1.31),e++}this.geo.instanceCount=e,this.active=!!e,e&&(i.needsUpdate=!0,n.needsUpdate=!0)}};var z0=32768,od;function fA(){if(!od){let s=_e(51233);od=new Ve(Float32Array.from({length:z0*3},s),3)}return od}var uA=`
 uniform float screenHeight;
 varying vec4 water;
 varying float macro;
 void drawBead(vec3 p,float diameter,float alpha,float tone,float light){
   vec4 eye=viewMatrix*vec4(p,1.);
   gl_Position=projectionMatrix*eye;
   float z=-eye.z;
   float span=.5*screenHeight*projectionMatrix[1][1]*diameter/max(.8,z);
   float close=smoothstep(.95,3.7,z);
   float size=clamp(1.34+span,1.42,5.8);
   gl_PointSize=size;
   macro=smoothstep(1.8,4.5,size);
   // The bright side reflects the sky. A minority of beads catch the
   // darker road so the spray still reads against white foam and clouds.
   vec3 tint=mix(vec3(.046,.20,.32),vec3(.84,.968,1.),smoothstep(.04,.63,tone));
   float shine=smoothstep(.82,.99,tone);
   water=vec4((tint+shine*.54)*light,alpha*(.78+.22*shine)*close*
     smoothstep(.024,.29,span)*(1.-smoothstep(51.,96.,z)));
 }`,dA=`
 varying vec4 water;
 varying float macro;
 void main(){
    vec2 uv=gl_PointCoord*2.-1.;
    float r=dot(uv,uv);
    float cover=1.-smoothstep(.19,1.03,r);
    vec2 h=uv+vec2(.25,.30);
    float spec=1.-smoothstep(.009,.27,dot(h,h));
    float rim=smoothstep(.35,.95,r);
    vec3 color=mix(water.rgb,water.rgb*(.48+.53*uv.y)+vec3(1.7*spec+.61*rim),macro);
    gl_FragColor=vec4(color,cover*water.a);
    #include <colorspace_fragment>
 }`;function ad(s,t,e,i,n){let r=new vn;r.setAttribute("position",fA());for(let l of t)r.setAttribute(l,s.attributes[l]);r.instanceCount=0,r.setDrawRange(0,1);let o={value:720},a=new ve({transparent:!0,depthWrite:!1,toneMapped:!1,uniforms:{screenHeight:o,...i},vertexShader:uA+e,fragmentShader:dA}),c=new ca(r,a);return c.renderOrder=n,c.onBeforeRender=l=>{o.value=l.domElement.height},{object:c,geo:r}}var pA=`
 attribute vec4 source,speed,style;
 attribute float seconds;
 void main(){
    float age=abs(seconds),sea=step(seconds,-.0001),clump=step(.5,style.y);
    vec3 s=fract(position+style.z*vec3(6.31,11.49,3.32));
    float grain=fract(dot(s,vec3(13.49,6.13,9.17)));
    float tone=fract(dot(s,vec3(7.77,28.49,1.37)));
    vec3 ray=s*2.-1.;
    float spread=(.045+min(age,.42)*(1.64+2.4*clump))*(1.+sea*.63);
    vec3 pos=source.xyz+ray*spread*(.28+.86*grain);
    pos+=speed.xyz*(s.x-.5)*min(.061,age*.48);
    pos.y+=age*(1.6*grain-.36)-age*age*.81;
    float opacity=style.x*mix(.81,1.81,clump);
    float size=(.004+.014*grain*grain)*(1.+sea*.39);
    drawBead(pos,size,opacity,tone,style.w);
 }`;function B0(s,t){let e=ad(t,["source","speed","style"],pA,{},9),i=new Vi(new Float32Array(t.attributes.source.count),1);return i.setUsage(In),e.geo.setAttribute("seconds",i),e.object.frustumCulled=!1,s.add(e.object),e.age=i.array,e.draw=(n,r)=>{if(e.geo.instanceCount=n,!n)return;let o=r.quality,a=(r.qualityState??1)**2,c=Math.min([14,40,76][o],[18e3,56e3,106e3][o]/n);e.geo.setDrawRange(0,Math.max(3,Math.floor(c*a))),i.clearUpdateRanges(),i.addUpdateRange(0,n),i.needsUpdate=!0},e}function V0(s,t,e,i){let n=ad(t,["root","outward","trail","flow"],`
#define FINE_SPRAY
`+e,{time:i},9);return n.object.frustumCulled=!1,s.add(n.object),n.draw=(r,o)=>{if(n.geo.instanceCount=r,!r)return;let a=o.quality,c=(o.qualityState??1)**2,l=Math.min([480,2100,4200][a],[3900,14700,29400][a]/r);n.geo.setDrawRange(0,Math.floor(l*c))},n}function H0(s,t,e,i,n){let r=ad(t,["start","across","forward"],`
#define FINE_SPRAY
`+i,n,6);return r.geo.instanceCount=e,r.geo.boundingSphere=t.boundingSphere,r.geo.setDrawRange(0,0),s.add(r.object),r.detail=(o,a)=>{let c=1-W(10,72,o),l=[3584,12800,z0][a.quality];r.geo.setDrawRange(0,Math.round(l*c*c*(a.qualityState??1)**2))},r}var{max:mA,min:Eh,cos:Tr,sin:Wn,sqrt:ld,abs:dn,PI:gA}=Math;function W0(){let t=new Uint8Array(131072),e=_e(78),i=[4,8,16,32,64,128].map(o=>({n:o,a:Float32Array.from({length:o*o},e)})),n=({a:o,n:a},c,l)=>{let h=c*a,f=l*a,u=h|0,d=f|0,p=W(0,1,h-u),x=W(0,1,f-d),m=(u+1)%a,g=(d+1)%a;return Q(Q(o[u+d*a],o[m+d*a],p),Q(o[u+g*a],o[m+g*a],p),x)};for(let o=0;o<256*256;o++){let a=0,c=0;for(let l=0;l<i.length;l++){let h=n(i[l],o%256/256,(o>>8)/256);a+=h*[.356,.267,.177,.106,.061,.033][l],c+=h*[0,0,.27,.25,.25,.23][l]}t[o*2]=Se((a-.5)*1.62+.5)*255,t[o*2+1]=Se((c-.5)*1.89+.5)*255}let r=new Bi(t,256,256,us);return r.wrapS=r.wrapT=si,r.magFilter=Qe,r.generateMipmaps=!0,r.minFilter=Zi,r.needsUpdate=!0,r}function fd(s){let t=new vn,e=new ti(1,1);return t.index=e.index,t.setAttribute("position",e.attributes.position),t.setAttribute("uv",e.attributes.uv),t.instanceCount=s,t}function pn(s,t,e,i,n=!1){let r=new Vi(new Float32Array(e*i),i);return n&&r.setUsage(In),s.setAttribute(t,r),r.array}var xA=`
 varying vec2 tex;
 varying vec4 dye;
 varying float seed;
 varying float kind;
 void drop(vec3 world,vec3 velocity,vec2 dimensions,float opacity,vec3 tone,float type,float grain){
    vec4 point=viewMatrix*vec4(world,1.);
    vec3 speed=mat3(viewMatrix)*velocity;
    vec2 aim=speed.xy-speed.z*point.xy/min(-.04,point.z);
    vec2 axis=aim/max(.001,length(aim));
    if(length(aim)<.001)axis=vec2(0.,1.);
    point.xy+=mat2(axis.y,-axis.x,axis.x,axis.y)*(position.xy*dimensions);
    gl_Position=projectionMatrix*point;
    tex=uv;seed=grain;kind=type;
    dye=vec4(tone,opacity*smoothstep(.55,3.55,-point.z)*(1.-smoothstep(106.,224.,-point.z)));
 }
`,yA=`
 varying vec2 tex;varying vec4 dye;varying float seed;varying float kind;
 uniform sampler2D foam;
 void main(){
    vec2 st=tex*2.-1.;
    float d=dot(st,st);
    if(d>1.)discard;
    float light=1.,alpha=1.;
    if(kind<.5){
       alpha=(1.-smoothstep(.38,1.,d))*(.76+.24*tex.y);
       light=.68+1.08*pow(tex.y,2.)+1.84*exp(-24.*dot(st-vec2(.15,.3),st-vec2(.15,.3)));
    }else{
       vec2 n=texture2D(foam,tex*vec2(.44,.5)+vec2(seed*2.9,seed)).rg;
       float cover=1.-smoothstep(.0,.99,d);
       float density=mix(.68*n.x+.32*n.y,n.x,step(1.5,kind));
       light=.64+density*.81;
       alpha=cover*(kind>1.5?density*1.5:smoothstep(.18,.64,density)*1.16);
    }
    if(alpha*dye.a<.002)discard;
    gl_FragColor=vec4(dye.rgb*light,alpha*dye.a);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
 }`;function q0(s,t,e={}){return new ve({uniforms:{foam:{value:s},...e},vertexShader:xA+t,fragmentShader:yA,transparent:!0,depthWrite:!1,depthTest:!0})}var vA=`
 attribute vec4 source;
 attribute vec4 speed;
 attribute vec4 style;
 void main(){
    vec3 tint=mix(vec3(.42,.785,1.16),vec3(1.32,1.52,1.68),style.z);
    vec2 scale=style.y<.5?vec2(.86,.58):vec2(.91);
    drop(source.xyz,speed.xyz,vec2(source.w,speed.w)*scale,style.x*(style.y>1.5?.65:1.),tint*style.w,style.y,style.z);
 }`,cd=class{constructor(t,e){let i=new ti(1,1,24,16),n=this.geo=new vn;n.setIndex(i.index),n.setAttribute("position",i.attributes.position),n.setAttribute("uv",i.attributes.uv),this.root=pn(n,"root",20,4,!0),this.outward=pn(n,"outward",20,4,!0),this.trail=pn(n,"trail",20,4,!0),this.flow=pn(n,"flow",20,4,!0);let r=this.material=new ve({side:De,transparent:!0,depthWrite:!1,forceSinglePass:!0,uniforms:{foam:{value:e},time:{value:0}},vertexShader:`
       attribute vec4 root,outward,trail,flow;
       uniform float time;
       varying vec4 surface;
       varying vec2 st;
       void main(){
         float force=root.w,phase=flow.x+time*flow.y;
         #ifdef FINE_SPRAY
         vec3 s=fract(position+flow.x*vec3(.79,1.33,1.71));
         float t=fract(s.x+phase*(.68+.44*s.z)),a=s.y;
         #else
         float t=uv.x,a=uv.y;
         #endif
         float flutter=.095*sin(phase*12.+t*18.+a*9.)+.065*sin(phase*8.+t*7.-a*19.);
         float w=t*outward.w*(.31+.82*a+.33*flutter);
         float lag=t*trail.w*(1.04-.72*a+.23*flutter);
         float fingers=.13*sin(a*39.+t*12.+phase*8.)+.083*sin(24.*a-phase*5.);
         float crown=(.63+.48*sin(3.14*a)+flutter+fingers)*t*(1.-.84*t);
         vec3 p=root.xyz+outward.xyz*w+trail.xyz*lag;
         p.y+=crown*force*(1.87+1.75*a)+.057*t;
         #ifdef FINE_SPRAY
         float scatter=fract(dot(s,vec3(13.61,22.74,41.67)));
         float glint=fract(dot(s,vec3(5.73,33.46,9.31)));
         p+=t*force*(outward.xyz*(s.z-.37)*1.63+trail.xyz*(scatter-.41)*1.98);
         p.y+=t*(1.-t)*force*(4.8*s.z*s.z+1.6*scatter-.58);
         float opacity=smoothstep(0.,.31,t)*(1.-smoothstep(.71,1.,t))*flow.w;
         drawBead(p,.007+.013*scatter*scatter,opacity*1.57,glint,flow.z);
         #else
         gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
         surface=vec4(force,flow.z,phase,flow.w);
         st=uv;
         #endif
       }`,fragmentShader:`
       uniform sampler2D foam;
       varying vec4 surface;
       varying vec2 st;
       void main(){
         float t=st.x,a=st.y,force=surface.x;
         vec2 warped=vec2((t-surface.z)*.72,a*.473+.034*sin(t*18.+a*11.));
         vec2 n=texture2D(foam,warped).rg;
         float fine=texture2D(foam,warped*vec2(1.2,3.12)+n.x*.086).g;
         float flecks=texture2D(foam,warped*vec2(4.1,7.7)+.07*n).g;
         float mixNoise=n.r*.24+n.g*.19+.29*fine+.28*flecks;
         float edge=min(a,1.-a);
         float surf=smoothstep(.21,.66,mixNoise+.19*(1.-t)-.32*t*t);
         float holes=smoothstep(.21,.54,mixNoise+.17-t*.58+.17*(flecks-.5));
         float alpha=surf*holes*smoothstep(0.,.19,edge)*(1.-smoothstep(.24,.91,t))*surface.w;
         if(alpha<.007)discard;
         vec3 tint=mix(vec3(.094,.39,.612),vec3(1.62,1.85,1.98),smoothstep(.21,.69,mixNoise));
         tint*=surface.y*(.71+.56*fine+.43*smoothstep(.63,.8,n.g));
         gl_FragColor=vec4(tint,alpha);
         #include <tonemapping_fragment>
         #include <colorspace_fragment>
       }`});this.object=new le(n,r),this.object.frustumCulled=!1,this.object.renderOrder=7,this.grain=V0(t,n,r.vertexShader,r.uniforms.time),t.add(this.object),this.reset()}reset(){this.n=this.geo.instanceCount=0,this.grain.draw(0),this.material.uniforms.time.value=0}push(t,e,i,n,r,o,a,c,l,h,f,u,d,p,x){let m=this.n++*4,g=this.root,y=this.outward,A=this.trail,_=this.flow;g[m]=t,g[m+1]=e,g[m+2]=i,g[m+3]=d,y[m]=h*n,y[m+1]=h*o,y[m+2]=h*r,y[m+3]=.27+d*(f?1.65:2.47);let M=x>0?-1:1;A[m]=M*a,A[m+1]=M*l,A[m+2]=M*c,A[m+3]=.64+d*(f?5.27:3.82),_[m]=.733*u,_[m+1]=2.2+.034*dn(x),_[m+2]=p,_[m+3]=.61*W(.08,.83,d)}draw(t,e){if(this.material.uniforms.time.value+=t,this.geo.instanceCount=this.n,this.grain.draw(this.n,e),this.n)for(let i of["root","outward","trail","flow"])this.geo.attributes[i].needsUpdate=!0;this.n=0}},Ch=class{constructor(t,e){this.ripples=new Th(t,e),this.fans=new cd(t,e),this.lens=new hd(t);let i=4608,n=this.geo=fd(i);this.source=pn(n,"source",i,4,!0),this.speed=pn(n,"speed",i,4,!0),this.style=pn(n,"style",i,4,!0),this.grain=B0(t,n),this.mesh=new le(n,q0(e,vA)),this.mesh.frustumCulled=!1,this.mesh.renderOrder=8,t.add(this.mesh),this.pool=Array.from({length:i},()=>({life:0})),this.emission=new Float32Array(20),this.reset()}reset(){this.ripples.reset(),this.impacts=Array(5).fill(null),this.plunges=Array(5).fill(null),this.exposure=this.bias=0,this.fans.reset(),this.grain.draw(0),this.lens.reset(),this.random=_e(675),this.i=0,this.live=0,this.geo.instanceCount=0,this.emission.fill(0);for(let t of this.pool)t.life=0}impact(t,e,i){let n=t.seaHit||t.strike;if(!n)return;let r=n===t.seaHit,o=r?this.plunges:this.impacts;if(o[t.idx]===n)return;o[t.idx]=n;let a=e.race.time-n.time;if(a>.16||a<0)return;let c=this.random,l=[.5,.78,1][e.quality]*(t.isPlayer?1:.62),h=r?Math.min(1,n.drop/17):n.strength,f=Wn(n.yaw||0),u=Tr(n.yaw||0),d=Math.ceil((r?1030:16+190*h)*l);r&&(this.ripples.add(n.x,n.y+.095,n.z,0,0,8.9,.91,1.54,!0),this.ripples.add(n.x,n.y+.13,n.z,0,0,4.1,.82,1.17,!0));for(let p=0;p<d;p++){let x=this.pool[this.i];this.i=(this.i+1)%this.pool.length;let m=r||c()<.5+.5*n.side?1:-1,g=x.kind=c()<.48?0:c()<.77?1:2,y=r?.85+c()*.78:(m-n.side)*t.spec.track,A=r?2*gA*c():0,_=r?Tr(A):m*u,M=r?Wn(A):m*f,b=r?y*_:y*u,S=r?y*M:y*f;x.x=n.x+b,x.z=n.z+S,x.y=r?n.y+.087+c()*.43:n.y+n.gx*b+n.gz*S+.082;let T=r?1.4+c()*8:(1.1+h*(4+c()*13))*(1+n.slip*m*.66),w=r?n.speed*.12:n.v*(.34+c()*.6);x.vx=_*T+Wn(n.dir)*w,x.vz=M*T-Tr(n.dir)*w;let v=r?((g===2?3.1:5.2)+c()*9.6)*(1+.24*Wn(7*A)):1+h*(1.6+c()*6.84);x.vy=v+(r?0:x.vx*n.gx+x.vz*n.gz),x.max=r?.62+c()*.79:.19+c()*.34,x.life=x.max,x.alpha=(g===0?.935:g===1?.52:r?.235:.09)*(.23+.77*h),x.size=(g===0?.018+c()*.048:g===1?.129+c()*.28:.59+c()*.69)*(r?1.74:.28+.86*h),x.ratio=g===0?2.92:g===1?1.81:1.13,x.grain=c(),x.light=(i?.39:1)*(.74+c()*.39),x.sea=r,x.owner=t.idx,x.secondary=!1,!r&&p%8===1&&g!==2&&(x.secondary=!0,x.gx=n.gx,x.gz=n.gz,x.ground=x.y-.082,x.path=n.path,x.station=n.s),this.live=1}}emit(t,e,i,n){let r=dn(t.v),o=W(2,39,r);if(t.flight||r<1.7||t.blink>0||!(t.wet||t.pool||t.wake))return;let a=Wn(t.yaw),c=Tr(t.yaw),l=Wn(t.dir),h=-Tr(t.dir),f=t.track,u=Wn(t.dir-t.yaw)*(t.v<0?-1:1),d=this.random,p=n?.37:1,x=[.48,.8,1][i]*(t.isPlayer?1:.62),m=f.grade*(c*f.tx+a*f.tz)+f.bank*(a*f.tx-c*f.tz),g=f.grade*(l*f.tx+h*f.tz)+f.bank*(h*f.tx-l*f.tz);for(let y=0;y<4;y++){let A=y%2?1:-1,_=y>>1,M=t.idx*4+y,b=t.water[y*2+1],S=t.water[y*2],T=_===(t.v<0?0:1),w=1+A*u*.73,v=Se((.135*S+.91*b+.113*t.trails[y])*w);if(v<.017)continue;let E=A*(t.spec.track+.069),D=t.spec.axles[_],P=t.x+c*E-a*D,I=t.z+a*E+c*D,k=t.y+m*E-D*(Tr(t.yaw-f.yaw)*f.grade+Wn(t.yaw-f.yaw)*f.bank)+.059,z=ld(v)*(.115+.885*o),Z=Eh(1.16,(.073*S+.096*t.trails[y]+.91*ld(b))*(.123+.877*o)*w);Z>.138&&this.fans.push(P,k,I,c,a,m,l,h,g,A,T,M,Z,p,t.v),this.emission[M]+=e*x*z*(T?1212:764)*(1+.3*dn(u));let V=Math.floor(this.emission[M]);this.emission[M]-=V;for(let O=0;O<V;O++){let G=this.pool[this.i];this.i=(this.i+1)%this.pool.length;let ct=e*(O+d())/V,ot=G.kind=d()<.683?0:d()<.824?1:2,gt=T&&ot===2,Wt=gt?A*(d()-.31)*2.4*z:A*(.77+(T?11.74:15.82)*(.25+d()*.94)*z),qt=t.v*(gt?.12+d()*.21:ot===2?.23+d()*.32:.28+d()*.54);G.vx=qt*l+Wt*c,G.vz=qt*h+Wt*a,G.vy=qt*g+Wt*m+.39+z*(ot===2?1.2+d()*2.34:(T?12.7:10.8)*(.19+d()*.89)),G.x=P-l*t.v*ct+(d()-.5)*.142,G.z=I-h*t.v*ct+(d()-.5)*.14,G.y=k-t.v*ct*g,G.sea=!1,G.owner=t.idx,G.secondary=ot!==2&&d()<(i?.066:.029),G.secondary&&(G.gx=f.tx*f.grade-f.tz*f.bank,G.gz=f.tz*f.grade+f.tx*f.bank,G.ground=G.y-.059,G.station=f.s,G.path=f.path,G.vy=qt*g+Wt*m+.38+d()*2.83),G.max=G.secondary?.45:ot===2?.47+d()*.49:ot===1?.174+d()*.223:.178+d()*.38,G.life=G.max+e-ct,G.light=p*(.837+.246*d()),G.grain=d(),G.alpha=(gt?.048:ot===2?.085:ot===1?.327:.944)*(.34+.66*z)*(t.isPlayer?1:.84),G.size=ot===2?.62+d()*.95:ot===1?.122+d()*.364:.017+.057*d()**2,G.size*=.54+z*.63,G.ratio=ot===2?1.176:ot===1?1.92:1.79+d()*2.29,this.live=1}}}render(t,e){this.fans.draw(t,e),this.ripples.update(t),this.exposure*=Math.exp(-t*6);let i=e.race.player,n=Tr(i.yaw),r=Wn(i.yaw),o=0,a=0;if(!this.live)return;let c=0;for(let l of this.pool){if(l.life<=0)continue;let h=Eh(l.life,t,l.max-l.life+t);if(l.life-=t,l.life<=0)continue;let f=1-l.life/l.max;if(l.vy-=(l.kind===2?l.sea?9.81:1.29:18.95)*h,l.x+=l.vx*h,l.z+=l.vz*h,l.y+=l.vy*h,l.secondary&&(l.ground+=(l.vx*l.gx+l.vz*l.gz)*h,l.y<l.ground)){this.ripples.contact(l,e.course),l.life=0;continue}if(l.kind===2&&!l.sea&&(l.vx+=.97*h,l.vz+=.69*h,l.owner!==i.idx&&!i.flight)){let x=l.x-i.x,m=l.z-i.z,g=l.y-i.y;if(dn(x)<3.2&&dn(m)<3.2&&g>.09&&g<2.39){let y=x*n+m*r,A=x*r-m*n;if(dn(y)<1.69&&dn(A)<2.55){let _=1-W(.41,1.69,dn(y)),M=(y>=0?1:-1)*_*h*Eh(17,dn(i.v)*.46);l.x+=n*M,l.z+=r*M,l.y+=dn(M)*.33,l.alpha*=Math.exp(-t*8.1*_),o+=_*l.alpha,a+=_*l.alpha*y}}}let u=Math.exp(-(l.kind===0?1.81:2.65)*h);l.vx*=u,l.vz*=u;let d=c*4,p=l.size*(l.kind===0?1:l.kind===1?.659+1.74*f:.41+1.21*ld(f));this.grain.age[c]=(l.sea?-1:1)*(l.max-l.life),this.source[d]=l.x,this.source[d+1]=l.y,this.source[d+2]=l.z,this.source[d+3]=p,this.speed[d]=l.vx,this.speed[d+1]=l.vy,this.speed[d+2]=l.vz,this.speed[d+3]=p*l.ratio,this.style[d]=l.alpha*(1-W(.069,1,f)),this.style[d+1]=l.kind,this.style[d+2]=l.grain,this.style[d+3]=l.light,c++}if(o>.004&&(this.exposure=mA(this.exposure,Se(o*2.4)),this.bias=Math.max(-1,Math.min(1,a/o))),this.live=c,this.geo.instanceCount=c,this.grain.draw(c,e),c)for(let l of["source","speed","style"]){let h=this.geo.attributes[l];h.clearUpdateRanges(),h.addUpdateRange(0,c*4),h.needsUpdate=!0}}},hd=class{constructor(t){this.count=54;let e=this.geo=fd(this.count);this.place=pn(e,"place",this.count,4,!0),this.detail=pn(e,"detail",this.count,4,!0),this.drops=Array.from({length:this.count},()=>({life:0}));let i=new ve({transparent:!0,depthWrite:!1,depthTest:!1,toneMapped:!1,vertexShader:`
        attribute vec4 place,detail;
        varying vec2 p;varying vec4 shape;
        void main(){
           gl_Position=vec4(place.xy+position.xy*place.zw,0.,1.);
           p=uv*2.-1.;shape=detail;
        }`,fragmentShader:`
        varying vec2 p;varying vec4 shape;
        void main(){
           vec2 q=p+vec2(.067*sin(p.y*4.+shape.x),.046*sin(p.x*5.+shape.x));
           q.x*=1.15+.19*q.y;
           q.y*=1.13;
           float d=dot(q,q);
           if(d>1.)discard;
           float shade=smoothstep(.13,.85,d)*(.38+.21*q.y);
           float glint=exp(-19.*dot(q-vec2(-.33,.49),q-vec2(-.33,.49)));
           float lower=exp(-11.*dot(q-vec2(.12,-.61),q-vec2(.12,-.61)));
           float rim=smoothstep(.54,.83,d)*(.63-.34*q.y);
           float a=(.055+shade*.67+rim*.76+.85*glint+lower*.57)*(1.-smoothstep(.75,1.,d));
           vec3 c=mix(vec3(.045,.136,.16),vec3(.95,.993,1.),min(1.,rim+glint*1.76+lower*1.35));
           gl_FragColor=vec4(c*shape.z,a*shape.y);
           #include <colorspace_fragment>
        }`}),n=this.mesh=new le(e,i);n.frustumCulled=!1,n.renderOrder=128,t.add(n),this.reset()}reset(){this.amt=0,this.hit=null,this.index=0,this.geo.instanceCount=0,this.random=_e(733);for(let t of this.drops)t.life=0}update(t,e,i){let n=i.race.player,r=dn(n.v),o=this.random;if(e.motion===!1||n.blink>0||e.phase==="finish"||e.phase==="roll"){this.geo.instanceCount&&this.reset();return}let a=W(3,49,r),c=n.lastDepth,l=i.fx.spray,h=n.flight?0:l.exposure,f=n.strike,u=f&&this.hit!==f&&i.race.time-f.time<.145;this.hit=f;let d=(e.back?-1:1)*(u?f.side:h>c?l.bias:n.waterBias),p=u?2+f.strength*10:0;for(this.amt+=((u?p:0)+a*t*(c*33+29*h))*(i.mode===2?1.21:1);this.amt>=1;){this.amt--;let _=this.drops[this.index];this.index=(this.index+1)%this.count;let M=o()<.5+.5*d?1:-1;_.x=M*(.26+o()*.71),_.y=o()*1.86-.97,dn(_.y)<.43&&dn(_.x)<.43&&(_.x+=M*.23),_.size=.006+.035*o()**3,_.seed=o()*8,_.life=_.max=.29+.68*o(),_.rate=.17+o()*.44}let x=this.place,m=this.detail,g=i.camera.aspect,y=!n.track?.path&&i.course.inside(n.s,"tunnel")?.52:1,A=0;for(let _ of this.drops){if(_.life<=0||(_.life-=t,_.life<=0))continue;let M=1-_.life/_.max;_.x+=t*(_.x*.46*a*M+.015*Wn(_.seed)),_.y+=t*(_.y*.33*a*M+.062*a-M*_.rate);let b=A*4,S=_.size*(1-.38*M)*Eh(1,g);x[b]=_.x,x[b+1]=_.y,x[b+2]=S/g,x[b+3]=S*(1+M*_.rate),m[b]=_.seed,m[b+1]=.73*(1-W(.22,1,M)),m[b+2]=y,m[b+3]=0,A++}this.geo.instanceCount=A,A&&(this.geo.attributes.place.needsUpdate=!0,this.geo.attributes.detail.needsUpdate=!0)}},G0=`
 attribute vec4 start;
 attribute vec4 across;
 attribute vec4 forward;
 #ifndef FINE_SPRAY
 attribute vec4 params;
 #endif
 uniform float clock;
 uniform float surge;
 void main(){
   #ifdef FINE_SPRAY
   vec3 r=fract(position+fract(start.w*vec3(.7387,.1583,.9531)));
   float pick=fract(dot(r,vec3(17.13,7.41,27.9)));
   float u=r.x,g=r.y,j=r.z,k=step(.815,pick);
   #else
   float u=params.x, g=params.y, j=params.z, k=params.w;
   #endif
   float a=across.w, h=forward.w, index=start.w;
   float flight=sqrt(.8155*h);
   float t=fract(u+clock/(flight*(.93+.14*g)));
   float x=sin(412.3*g+61.2*j),z=sin(316.1*u+91.*j);
   float wave=.5+.5*sin(2.13*(clock-flight*t)+index*.261);
   float pulse=mix(.94+.08*wave,.45+.66*wave,surge);
   float mist=step(.78,k),bead=1.-step(.37,k);
   float width=.071+(.64+mist*.55)*t+surge*(.95+t);
   #ifdef FINE_SPRAY
   float drift=fract(dot(r,vec3(31.7,23.1,4.03)));
   width*=.9+1.44*drift;
   #endif
   float span=a*(.86+.28*j)*t*pulse;
   float top=h*(.895+.21*g+surge*.21*z)*pulse;
   float origin=mix(1.58,.52,surge);
   float height=origin*(1.-t)+4.*top*t*(1.-t);
   float speedY=4.*top*(1.-2.*t)-origin;
   float roll=sin(t*11.+clock*3.+index)*t*.217;
   vec3 point=start.xyz+across.xyz*(span+.49*x*width)+forward.xyz*(z*width+roll+1.6*t);
   point.y+=height+width*.38*x;
   vec3 vel=across.xyz*a*pulse+forward.xyz*(1.6+z*.48);vel.y+=speedY;
   float size=mix(.145+.23*j,.69+1.32*j,mist);
   size=mix(size,.018+.032*j,bead)*(.79+.89*t+.42*surge);
   vec2 shape=vec2(size,size*mix(1.86+bead*.76,1.15,mist));
   float opacity=mix(.31,.043,mist)+bead*.43;
   opacity*=(1.-.48*t)*(.86+.27*g)*mix(1.,.78+.22*wave,surge);
   float type=1.+mist-bead;
   // A secondary crown at the landing with a much shorter flight.
   if(k>.916){
      float age=fract(3.*t);
      float landing=a*(.89+.215*j)*mix(.968,.768,surge);
      point=start.xyz+across.xyz*(landing+x*age*1.78)+forward.xyz*(1.6+z*(.68+1.4*age+surge));
      point.y+=.043+age*(1.-age)*(1.41+2.49*g);
      vel=across.xyz*x+forward.xyz*z;vel.y=(1.-2.*age)*1.94;
      type=step(.46,g)*2.;
      shape=type<1.?vec2(.042,.142):vec2(.86,1.26)*(.64+age);
      opacity=mix(.74,.126,step(1.,type))*(1.-age);
   }
   #ifdef FINE_SPRAY
   float grain=fract(dot(r,vec3(7.7,17.12,37.47)));
   float tint=fract(dot(r,vec3(19.6,4.21,8.97)));
   float fade=k>.916?1.-smoothstep(.58,1.,fract(3.*t)):1.-smoothstep(.95,1.,t);
   drawBead(point,.008+.028*grain*grain,fade*(.69+.3*wave),tint,1.);
   #else
   vec3 light=mix(vec3(.27,.665,.979),vec3(1.72,1.88,1.95),.18+.82*g);
   drop(point,vel,shape,opacity,light,type,u);
   #endif
 }
`;function Dh(s,t,e,i,n=e.jets){if(!n)return;let r=n.findIndex(([A])=>A>n[0][0]+53);if(r>0){Dh(s,t,e,i,n.slice(0,r)),Dh(s,t,e,i,n.slice(r));return}let o=1776*n.length,a=_e(2209+n[0][0]),c=fd(o),l=pn(c,"start",o,4),h=pn(c,"across",o,4),f=pn(c,"forward",o,4),u=pn(c,"params",o,4),d=e.sea||e.falls;for(let A=0;A<n.length;A++){let[_,M,b,S]=n[A],T=t.sample(_),v=[...rt(T,M*(T.wall+(d?1.23:.333))),_],E=[M*T.tz,-M*T.bank,-M*T.tx,b],D=[T.tx,T.grade,T.tz,S];for(let P=A;P<o;P+=n.length)l.set(v,4*P),h.set(E,4*P),f.set(D,4*P),u.set([a(),a(),a(),a()],4*P)}let p=new le(c,q0(i,G0,{clock:s.m.time,surge:{value:d?1:0}}));p.renderOrder=5;let x=new be;x.add(p),s.scene.add(x);let m=(n.at(-1)[0]-n[0][0])*.5,g=t.sample(n[0][0]+m);c.boundingSphere=new Ke(new B(g.x,g.y+4,g.z),m+29);let y=H0(x,c,n.length,G0,{clock:s.m.time,surge:p.material.uniforms.surge});s.detail.push({g:x,x:g.x,z:g.z,r:225+m,jet:c,count:o,spread:m,grain:y})}var{sin:Er,cos:To,abs:Y0,min:Eo,max:X0,sqrt:_A,PI:g4,hypot:Q0}=Math;function Cr(s,t,e,i,n=!1){let r=new Float32Array(e*i),o=n?new Vi(r,i):new Ve(r,i);return o.setUsage(In),s.setAttribute(t,o),r}function md(s,t){for(let e of t)s.attributes[e].needsUpdate=!0}function Va(s,t,e,i){let n=Er(s.yaw),r=To(s.yaw),o=s.track,a=r*t-n*e,c=n*t+r*e,l=o.grade*(a*o.tx+c*o.tz)+o.bank*(c*o.tx-a*o.tz);return[s.x+a,s.y+l+i,s.z+c]}var ud=class{constructor(t){let e=this.n=1520,i=this.geo=new je;this.vertices=Cr(i,"position",e*4,3),this.life=Cr(i,"fade",e*4,2);let n=[],r=[];for(let c=0;c<e;c++){let l=c*4;n.push(l,l+1,l+3,l+3,l+2,l),r.push(0,0,1,0,0,1,1,1)}i.setAttribute("uv",new He(r,2)),i.setIndex(n);let o=new ve({side:De,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1,uniforms:{raceTime:{value:0}},vertexShader:`
       attribute vec2 fade;
       varying vec2 vUv;varying float opacity;uniform float raceTime;
       void main(){
        vec4 mv=modelViewMatrix*vec4(position,1.);
        vUv=uv;opacity=fade.y*(1.-smoothstep(14.,20.,raceTime-fade.x))*(1.-smoothstep(51.,136.,-mv.z));
        gl_Position=projectionMatrix*mv;
       }`,fragmentShader:`
        varying vec2 vUv;varying float opacity;
        void main(){
          float u=vUv.x;
          float alpha=smoothstep(0.,.092,min(u,1.-u))*(.784+.216*smoothstep(.036,.211,abs(fract(u*4.)-.5)));
          gl_FragColor=vec4(.005,.005,.009,alpha*opacity);
          #include <colorspace_fragment>
        }`});this.material=o;let a=this.obj=new le(i,o);a.frustumCulled=!1,a.renderOrder=1,t.add(a),this.reset()}reset(){this.index=0,this.count=0,this.geo.setDrawRange(0,0),this.previous=new Array(10).fill(null)}update(t,e,i,n){let r=t.idx*2+e;if(i<.029||t.blink>0){this.previous[r]=null;return}let{track:o,tire:a,axles:c}=t.spec,l=e?o:-o,h=Va(t,l-a*.49,c[1],.02),f=Va(t,l+a*.49,c[1],.02),u=this.previous[r];if(u){let d=Q0(u.left[0]-h[0],u.left[2]-h[2]);if(d<.21)return;if(d<8.176){let p=this.index;this.vertices.set(u.left,p*12),this.vertices.set(u.right,p*12+3),this.vertices.set(h,p*12+6),this.vertices.set(f,p*12+9);for(let x=0;x<4;x++)this.life[p*8+2*x]=n,this.life[p*8+2*x+1]=x<2?u.alpha:i;this.index=(p+1)%this.n,this.count=Eo(this.count+1,this.n),this.changed=!0}}this.previous[r]={left:h,right:f,alpha:i}}render(t){this.changed&&(this.geo.setDrawRange(0,this.count*6),this.changed=!1,md(this.geo,["position","fade"])),this.material.uniforms.raceTime.value=t}};function AA(){let s=_e(7514),t=128;return ei(t,t,(i,n,r)=>{let o=i.createImageData(t,t),a=o.data,c=[4,8,16,32,64].map(h=>({n:h,t:Array.from({length:(h+1)*(h+1)},()=>s()-.5)}));function l({n:h,t:f},u,d){let p=h*u,x=h*d,m=p|0,g=x|0,y=m+g*(h+1),A=W(0,1,p-m),_=W(0,1,x-g);return Q(Q(f[y],f[y+1],A),Q(f[y+h+1],f[y+h+2],A),_)}for(let h=0;h<t*t;h++){let f=h%t/t,u=Math.floor(h/t)/t,d=0;for(let m=0;m<5;m++)d+=l(c[m],f,u)*.61**m;let p=2*Q0(f-.5,u-.5),x=(1-W(.088,.982,p+d*.28))*(1-W(.82,1,p));a[h*4]=a[h*4+1]=a[h*4+2]=255,a[h*4+3]=Se(x*(.7+d*.84))*255}i.putImageData(o,0,0)})}var dd=class{constructor(t){let i=this.geo=new vn,n=new ti(1,1);i.index=n.index,i.setAttribute("position",n.attributes.position),i.setAttribute("uv",n.attributes.uv),this.points=Cr(i,"cloud",384,4,!0),this.tint=Cr(i,"shade",384,4,!0),this.angle=Cr(i,"turn",384,1,!0);let r=new ve({transparent:!0,depthWrite:!1,uniforms:{map:{value:AA()}},vertexShader:`
        attribute vec4 cloud;attribute vec4 shade;attribute float turn;
        varying vec4 colorA;varying vec2 tex;
        void main(){
          vec4 p=viewMatrix*vec4(cloud.xyz,1.);
          float sn=sin(turn),cs=cos(turn);
          p.xy+=(mat2(cs,sn,-sn,cs)*position.xy)*cloud.w*vec2(1.23,1.);
          gl_Position=projectionMatrix*p;
          colorA=shade;colorA.a*=smoothstep(.23,2.12,-p.z);
          tex=uv;
        }`,fragmentShader:`
        uniform sampler2D map;varying vec4 colorA;varying vec2 tex;
        void main(){
          gl_FragColor=colorA*texture2D(map,tex);
          #include <colorspace_fragment>
        }`}),o=new le(i,r);o.frustumCulled=!1,o.renderOrder=7,t.add(o),this.pool=Array.from({length:384},()=>({life:0})),this.i=0,i.instanceCount=0}reset(){for(let t of this.pool)t.life=0;this.geo.instanceCount=0}spawn(t,e,i,n,r,o,a,c,l,h){let f=this.pool[this.i];this.i=(this.i+1)%this.pool.length,f.x=t,f.y=e,f.z=i,f.vx=n,f.vy=r,f.vz=o,f.life=f.max=l,f.alpha=a,f.size=c,f.tint=h,f.spin=Math.random()*6.28}render(t){let e=0;for(let i of this.pool){if(i.life<=0)continue;i.life-=t;let n=1-i.life/i.max,r=e*4,o=t*(1-n*.864);i.x+=i.vx*o,i.y+=i.vy*t,i.z+=i.vz*o,this.points[r]=i.x,this.points[r+1]=i.y,this.points[r+2]=i.z,this.points[r+3]=i.size*(.219+_A(n)*.978),this.tint[r]=i.tint[0],this.tint[r+1]=i.tint[1],this.tint[r+2]=i.tint[2],this.tint[r+3]=i.alpha*(1-W(.061,1,n)),this.angle[e]=i.spin+Er(i.spin)*n*1.6,e++}this.geo.instanceCount=e,e&&md(this.geo,["cloud","shade","turn"])}},pd=class{constructor(t){let i=this.geo=new je;this.p=Cr(i,"position",392,3),this.c=Cr(i,"color",392,3);let n=new la(i,new co({vertexColors:!0,depthWrite:!1,transparent:!0,blending:zs,toneMapped:!1}));n.frustumCulled=!1,n.renderOrder=6,i.setDrawRange(0,0),t.add(n),this.pool=Array.from({length:196},()=>({life:0})),this.i=0}reset(){for(let t of this.pool)t.life=0;this.geo.setDrawRange(0,0)}burst(t,e,i,n){let r=Math.random;for(let o=0;o<n;o++){let a=this.pool[this.i];this.i=(this.i+1)%this.pool.length,a.x=t[0]+.063*r(),a.y=t[1]+.157*r(),a.z=t[2]+.086*r();let c=e.v*(.161+r()*.417),l=(r()-.5)*Eo(22,4+i);a.dx=Er(e.dir)*c+To(e.dir)*l,a.dz=-To(e.dir)*c+Er(e.dir)*l,a.dy=r()*(3+Eo(i*.15,6)),a.life=.087+r()*.365,a.ground=e.y}}render(t){let e=0;for(let i of this.pool){if(i.life<=0)continue;i.life-=t;let n=e*6,r=Se(i.life*9);i.x+=i.dx*t,i.z+=i.dz*t,i.y+=i.dy*t,i.dy-=t*17.7,i.y<i.ground&&(i.dy=Y0(i.dy)*.35,i.y=i.ground+.04),this.p[n]=i.x,this.p[n+1]=i.y,this.p[n+2]=i.z,this.p[n+3]=i.x-i.dx*.022,this.p[n+4]=i.y-i.dy*.022,this.p[n+5]=i.z-i.dz*.022,this.c[n]=r*2,this.c[n+1]=r,this.c[n+2]=r*.319,this.c[n+3]=r*.309,this.c[n+4]=r*.025,this.c[n+5]=r*.005,e++}this.geo.setDrawRange(0,e*2),e&&md(this.geo,["position","color"])}},MA=[.584,.402,.249],wA=[.797,.829,.883],bA=[.664,.641,.614],SA=[.218,.238,.278],Rh=class{constructor(t,e){this.smoke=new dd(t),this.treads=new ud(t),this.spray=new Ch(t,e),this.sparks=new pd(t),this.reset()}reset(){this.sparks.reset(),this.smoke.reset(),this.treads.reset(),this.spray.reset(),this.emission=new Float32Array(5)}impact(t){let e=t.car,i;if(t.type==="wall")i=Va(e,t.side*e.spec.width*.48,-.65,.33);else if(t.type==="contact")i=[(e.x+t.other.x)*.5,e.y+.41,(e.z+t.other.z)*.5];else return;this.sparks.burst(i,e,t.strength,Eo(61,4+t.strength*3.16));for(let n=0;n<Eo(5,t.strength*.38);n++)this.smoke.spawn(...i,2*(Math.random()-.5),1.448,1.1,.235,1.76,.74,bA)}update(t,e,i){if(!i.race.go||e.paused||t===0)return;let n=i.race,r=n.player;for(let o of n.grid){let a=Y0(o.v),c=o.isPlayer||(o.x-r.x)**2+(o.z-r.z)**2<131**2,l=!o.track.path&&i.course.inside(o.s,"tunnel");if(c&&o.blink<=0&&this.spray.impact(o,i,l),o.flight){this.treads.update(o,0,0,n.time),this.treads.update(o,1,0,n.time),this.emission[o.idx]=0;continue}let h=(o.track.path===1&&!o.merge?1:o.off)*W(4,36,a),f=c?X0(W(.09,.8,o.skid||0),o.burn*1.313,o.brake*W(24,61,a)*.33):0,u=1-Se(.91*o.wet+1.45*o.pool),d=X0(f,h*.723)*u,p=Eo(.612,f*.52+h*.116)*u;if(this.treads.update(o,0,p,n.time),this.treads.update(o,1,p,n.time),!c||o.blink>0||(this.spray.emit(o,t,i.quality,l),o.touch>.045&&o.v>11&&Math.random()<.59&&this.sparks.burst(Va(o,o.wallSide*o.spec.width*.48,1.56,.23),o,3,4),d<.087))continue;let x=h>.35?MA:!o.track.path&&i.course.inside(o.s,"tunnel")?SA:wA;this.emission[o.idx]+=t*(11+d*34)*(o.isPlayer?1:.698);let m=Math.random;for(;this.emission[o.idx]>=1;){this.emission[o.idx]--;for(let g of[-1,1]){let y=Va(o,o.spec.track*g,o.spec.axles[1]+.18,.162+m()*.095),A=m()*t*a;y[0]-=Er(o.dir)*A,y[2]+=To(o.dir)*A;let _=a*(.083+.17*m()),M=(m()-.467)*2.008+g*.62;this.smoke.spawn(...y,Er(o.dir)*_+To(o.yaw)*M,.48+m()*.79,-To(o.dir)*_+Er(o.yaw)*M,(.153+.361*d)*(.637+.36*m()),(.977+1.23*m())*(.61+.48*d),.624+m()*.69,x)}}}this.treads.render(n.time),this.sparks.render(t),this.smoke.render(t),this.spray.render(t,i),this.spray.lens.update(t,e,i)}};var qn=.02,gd=420,Ha=12,TA=(s,t)=>"breakwater.1.ghost.tides-siren."+s+"-"+t,j0=(s,t)=>{let{x:e,y:i,z:n,yaw:r,total:o}=s,{grade:a,bank:c}=Da(s);return{x:e,y:i,z:n,yaw:r,d:o-t,grade:a,bank:c}};function K0(s,t,e){return{x:Q(s.x,t.x,e),y:Q(s.y,t.y,e),z:Q(s.z,t.z,e),d:Q(s.d,t.d,e),yaw:Re(s.yaw+Re(t.yaw-s.yaw)*e),grade:Q(s.grade,t.grade,e),bank:Q(s.bank,t.bank,e)}}function Z0(s){if(!s)return null;let t=new Uint8Array(s.frames.length*Ha),e=new DataView(t.buffer);s.frames.forEach((n,r)=>{let o=r*Ha;e.setUint16(o,Math.round((n.x+128)*29)),e.setUint16(o+2,Math.round((n.z+1200)*26)),e.setUint16(o+4,Math.round(n.y*256)),e.setInt16(o+6,Math.round(Re(n.yaw)*1e4)),e.setUint16(o+8,Math.round((n.d+64)*8)),e.setInt8(o+10,ut(Math.round(n.grade*145),-127,127)),e.setInt8(o+11,ut(Math.round(n.bank*500),-127,127))});let i="";for(let n=0;n<t.length;n+=4096)i+=String.fromCharCode(...t.subarray(n,n+4096));return{time:s.time,data:btoa(i)}}function J0(s,t,e){if(!s||!Number.isFinite(s.time)||s.time<60||s.time>gd||typeof s.data!="string"||s.data.length>(Math.ceil(gd/qn)+1)*Ha*4/3)return null;let i=Uint8Array.from(atob(s.data),a=>a.charCodeAt(0));if(i.length/Ha!==Math.ceil(s.time/qn)+1)return null;let r=new DataView(i.buffer),o=[];for(let a=0;a<i.length;a+=Ha){let c={x:r.getUint16(a)/29-128,z:r.getUint16(a+2)/26-1200,y:r.getUint16(a+4)/256,yaw:r.getInt16(a+6)/1e4,d:r.getUint16(a+8)/8-64,grade:r.getInt8(a+10)/145,bank:r.getInt8(a+11)/500},l=o.at(-1);if(l&&(c.d<l.d||c.d-l.d>25||Math.hypot(c.x-l.x,c.y-l.y,c.z-l.z)>14))return null;o.push(c)}return Math.abs(o[0].d-(e?-30:0))>.15||Math.abs(o.at(-1).d-t.L)>.15?null:{time:s.time,frames:o}}function $0(s,t){if(!s||t<0||t>s.time)return null;let e=Math.min(s.frames.length-2,Math.floor(t/qn)),i=Math.min((e+1)*qn,s.time);return K0(s.frames[e],s.frames[e+1],ut((t-e*qn)/(i-e*qn),0,1))}function EA(s,t){let e=s.frames;if(t<e[0].d)return 0;let i=0,n=e.length-1;for(;n-i>1;){let o=i+n>>1;e[o].d<t?i=o:n=o}let r=ut((t-e[i].d)/Math.max(.001,e[n].d-e[i].d),0,1);return Q(i*qn,Math.min(s.time,n*qn),r)}var Ga=class{constructor(t){this.key=TA(t.level,t.selected),this.course=t.course,this.best=[null,null],this.dirty=!1,this.closed=!1;try{let i=JSON.parse(localStorage.getItem(this.key));i?.version===2&&i.length===Math.round(this.course.L)&&(this.best[0]=J0(i.grid,this.course,!0),this.best[1]=J0(i.flying,this.course,!1))}catch{}let e=t.player;this.begin(j0(e,(e.lap-1)*this.course.L),e.lap,e.lapStart),this.valid=t.time===0}begin(t,e,i){this.lap=e,this.start=i,this.offset=(e-1)*this.course.L,this.reference=this.best[e===1?0:1],this.frames=[t],this.previous=t,this.last=0,this.valid=!0}tick(t){if(this.closed)return;let e=t.player,i=t.time-this.start,n=!!e.finish||e.lap!==this.lap,r=n?e.lapStart-this.start:i;if((e.blink>0||e.flight?.fall||e.v<-.5||r>gd)&&(this.valid=!1),!this.valid&&!n){this.previous=null;return}let o=j0(e,this.offset),a=c=>K0(this.previous||o,o,ut((c-this.last)/Math.max(1e-8,i-this.last),0,1));if(this.valid)for(;this.frames.length*qn<r;){let c=a(this.frames.length*qn);c.d=Math.max(this.frames.at(-1).d,Math.min(this.course.L,c.d)),this.frames.push(c)}if(n){let c=a(r);c.d=this.course.L;let l=this.lap===1?0:1;if(this.valid&&r>=60&&(!this.best[l]||r<this.best[l].time)&&(this.frames.push(c),this.best[l]={frames:this.frames,time:r},this.dirty=!0),e.finish){this.closed=!0,this.reference=null;return}this.begin({...c,d:0},e.lap,e.lapStart),o.d-=this.course.L}this.previous=o,this.last=t.time-this.start}delta(t){if(!this.reference||t.player.wrong>.3||t.player.v<0)return null;let e=t.player.total-this.offset;return t.time-this.start-EA(this.reference,e)}save(){if(!(!this.dirty||!this.closed)){this.dirty=!1;try{let t={version:2,length:Math.round(this.course.L),grid:Z0(this.best[0]),flying:Z0(this.best[1])};localStorage.setItem(this.key,JSON.stringify(t))}catch{return!1}return!0}}};var Ih=class{constructor(t){this.view=t,this.models=[],this.fade={value:0},this.glass=new ve({transparent:!0,side:De,depthWrite:!1,depthFunc:rs,uniforms:{fade:this.fade},vertexShader:`
        varying vec3 N,eye;
        void main(){
           vec4 v=modelViewMatrix*vec4(position,1.);
           N=normalize(normalMatrix*normal);
           eye=-v.xyz;
           gl_Position=projectionMatrix*v;
        }`,fragmentShader:`
        uniform float fade;
        varying vec3 N,eye;
        void main(){
          float rim=pow(1.-abs(dot(normalize(N),normalize(eye))),2.);
          float sky=.5+.5*normalize(N).y;
          vec3 ink=mix(vec3(.015,.14,.23),vec3(.04,.65,.66),sky);
          gl_FragColor=vec4(mix(ink,vec3(.51,1.,.96),rim),fade*(.27+rim*.49));
          #include <colorspace_fragment>
        }`}),this.glass.forceSinglePass=!0,this.depth=this.glass.clone(),this.depth.colorWrite=!1,this.depth.depthWrite=!0,this.depth.fragmentShader="void main(){gl_FragColor=vec4(0.);}"}build(t){let e=new be;for(let i of t.far.children)if(!(!i.isMesh||i.material.transparent))for(let n of[this.depth,this.glass]){let r=new le(i.geometry,n);r.renderOrder=n===this.depth?41:42,e.add(r)}return e.visible=!1,this.view.scene.add(e),{base:e}}update(t,e){let i=this.view.race,n=i.ghost;if(this.active&&(this.active.base.visible=!1),t.phase!=="race"||!n?.reference||t.ghost!==1)return;let r=i.time-n.start,o=$0(n.reference,r);if(!o)return;let a=i.player,c=Math.hypot(o.x-a.x,o.z-a.z),l=W(4.4,9,c)*(1-W(86,132,c))*W(.1,.65,r)*(1-W(n.reference.time-1,n.reference.time,r));if(l<.01)return;for(let u of i.grid)u.isPlayer||(l*=W(3.8,7,Math.hypot(u.x-o.x,u.z-o.z)));let h=(o.x-a.x)*Math.sin(a.dir)-(o.z-a.z)*Math.cos(a.dir);if(l*=W(-1,4,t.back?-h:h),l<.01)return;let f=a.spec.id;this.active=this.models[f]??=this.build(this.view.fleet[f]),this.active.base.visible=!0,this.fade.value=l,o.track=o,e(this.active,o)}};var Lh=class{constructor(){this.reset()}reset(){this.elapsed=this.frames=this.slow=this.late=this.stable=this.thirty=0}update(t,e){if(t<=0||t>.18||(this.elapsed+=t,this.frames++,t>.026&&this.slow++,t>.043&&this.late++,Math.abs(t-1/30)<.0015&&this.thirty++,this.elapsed<1.58))return!1;let i=this.frames/this.elapsed,r=!(this.thirty>=.89*this.frames&&this.late<=1)&&(i<35||i<46&&(this.slow>.27*this.frames||this.late>.067*this.frames)),o=i>=55.5&&this.slow<.075*this.frames;this.stable=o?this.stable+1:0,this.elapsed=this.frames=this.slow=this.late=this.thirty=0;let a=e.qualityState,c=a;if(r){let l=e.quality===2?.76:.68;c=Math.max(l,a-(i<30?.16:.08))}else this.stable>=3&&a<1&&(c=Math.min(1,a+.08));return Math.abs(c-a)<.001?!1:(this.stable=0,e.qualityState=Math.round(100*c)*.01,e.resize(),!0)}};function CA(s){let{start:t,across:e,forward:i}=s.jet.attributes;if(!t||!e||!i)return;let n=new Di,r=new B,o=new B;for(let c=0;c<t.count&&!(c&&t.getW(c)===t.getW(0)&&t.getX(c)===t.getX(0)&&t.getZ(c)===t.getZ(0));c++)r.fromBufferAttribute(t,c),n.expandByPoint(r),r.y+=1.6*i.getW(c)+2,n.expandByPoint(r),o.fromBufferAttribute(e,c),r.addScaledVector(o,e.getW(c)*1.32),n.expandByPoint(r),r.y-=1.6*i.getW(c)+2,n.expandByPoint(r);let a=n.expandByScalar(12).getBoundingSphere(new Ke);if(!(!Number.isFinite(a.radius)||a.radius<=0)){s.jet.boundingSphere=a,s.grain&&(s.grain.geo.boundingSphere=a);for(let c of s.g.children)c.geometry===s.jet&&(c.frustumCulled=!0)}}var Ph=class{constructor(t){this.streams=t.detail.filter(e=>e.jet);for(let e of this.streams)CA(e);this.lastShadow=-1,t.scene.updateMatrix(),t.scene.matrixAutoUpdate=!1;for(let e of t.detail)!e.animate&&e.g.isObject3D&&(e.g.updateMatrixWorld(!0),e.g.traverse(i=>{i.matrixAutoUpdate=!1,i.matrixWorldAutoUpdate=!1}))}prepare(t,e){let i=t.sun.shadow;i.autoUpdate=e.phase!=="grid",!i.autoUpdate&&(e.snap||!i.map||t.t-this.lastShadow>.14)&&(i.needsUpdate=!0,this.lastShadow=t.t);for(let n of this.streams){if(!n.g.visible||!n.jet.boundingSphere)continue;let r=n.jet.boundingSphere.distanceToPoint(t.camera.position),o=t.quality===2?145:t.quality?95:70;if(r>o){let a=1-Math.min(.57,(r-o)*.0038);n.jet.instanceCount=Math.ceil(n.jet.instanceCount*a)}}}};var Nh=2,xd=3,tg=4,DA=`
  uniform vec3 sun;
  varying vec3 tint;
  varying float diffuse;
  varying vec2 tex;
  void main(){
    tex=uv;
    tint=color;
    vec3 n=mat3(modelMatrix)*normal;
    diffuse=dot(n,sun)*inversesqrt(max(1.e-6,dot(n,n)));
    gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
  }
`,RA=`
  uniform vec3 albedo,emission;
  uniform sampler2D imageMap;
  uniform float cut,lit,indoor;
  uniform bool mapped;
  varying vec3 tint;
  varying float diffuse;
  varying vec2 tex;
  void main(){
    vec4 color=vec4(albedo*tint,1.);
    if(mapped)color*=texture2D(imageMap,tex);
    if(color.a<cut)discard;
    float sun=max(0.,gl_FrontFacing?diffuse:-diffuse);
    vec3 sky=vec3(.43,.50,.59)+vec3(1.23,1.05,.87)*sun;
    vec3 light=mix(sky,vec3(.30,.33,.395),indoor);
    vec3 reflected=color.rgb*mix(vec3(1.),light,lit)+emission;
    gl_FragColor=vec4(reflected,1.);
  }
`;function yd(s,t){let e=new Map,i={value:0},n={value:s.sunDir};function r(a,c,l=a){let h=a.material;if(!a.isMesh||!h?.color||h.transparent||a.geometry.isInstancedBufferGeometry||!a.geometry.attributes.normal)return;let f=e.get(h);f||(f=new ve({uniforms:{albedo:{value:h.color},emission:{value:h.emissive||new Zt(0)},imageMap:{value:h.map||null},mapped:{value:!!h.map},cut:{value:h.alphaTest||0},lit:{value:h.isMeshBasicMaterial?0:1},indoor:i,sun:n},vertexShader:DA,fragmentShader:RA,vertexColors:!0,side:De,toneMapped:!1}),e.set(h,f));let u=new le(a.geometry,f);u.layers.set(c),u.matrixAutoUpdate=!1,l!==a&&(a.updateMatrix(),u.matrix.copy(a.matrix)),l.add(u)}t.layers.set(Nh),t.layers.enable(xd),s.roadWater.camera.layers.set(Nh),s.roadWater.camera.layers.enable(tg),s.sky.layers.enable(Nh);let o=[];for(let{g:a}of s.detail)a.traverse(c=>{c.isMesh&&o.push(c)});for(let a of o)r(a,a.userData.tarmac?xd:Nh);for(let a of s.scene.children)a.material===s.m.field&&!a.isBatchedMesh&&r(a,xd);for(let a of s.fleet)for(let c of a.far.children)r(c,tg,a.base);return i}function eg(s,t){if(t.phase==="grid"||!s.quality||s.race.player.flight?.fall)return!1;let e=s.roadWater,i=s.race.player.track,n=s.course.roads[i.path].wetZones;for(let r=0;r<n.length;r++){let o=n[r];if(!(i.s<=o.from-108||i.s>=o.to+64))return t.snap||e.zone!==o||e.last.distanceToSquared(s.camera.position)>5.7*5.7?!0:s.t>=e.next}return!1}var Uh=class{constructor(t){this.view=t,this.face=0,this.last=NaN,this.lastX=0,this.lastZ=0,this.next=0;let e=t.renderer.extensions.has("EXT_color_buffer_float");this.cube=new Ls(192,{format:pi,type:e?Ii:mi,generateMipmaps:!0,minFilter:Zi,magFilter:Qe}),this.camera=new Is(.095,379,this.cube),this.camera.coordinateSystem=Qi,this.camera.updateCoordinateSystem(),this.budget=new Ph(t),this.indoor=t.quality?yd(t,this.camera):null,this.wetFrames=0,this.wetTime=-1,this.pending=0,this.local={value:this.cube.texture},this.amount={value:0};let i=new Set;for(let a of t.fleet)a.shell.traverse(c=>{c.material?.isMeshStandardMaterial&&c.material.roughness<.24&&i.add(c.material)});let n=this.local,r=this.amount,o=ce.envmap_physical_pars_fragment.replace("return envMapColor.rgb * envMapIntensity;",`
       float fraction=bwReflect*(1.-smoothstep(.235,.556,roughness));
       vec3 localRGB=textureLod(bwCube, reflectVec, .15+roughness*7.4).rgb;
       vec3 light=mix(envMapColor.rgb*envMapIntensity,localRGB*1.016,fraction);
       return light;`);for(let a of i){let c=a.customProgramCacheKey(),l=a.onBeforeCompile.bind(a);a.customProgramCacheKey=()=>c+"-dynamic-coat",a.onBeforeCompile=(h,f)=>{l(h,f),h.uniforms.bwCube=n,h.uniforms.bwReflect=r,h.fragmentShader=h.fragmentShader.replace("#include <envmap_physical_pars_fragment>",`uniform samplerCube bwCube;uniform float bwReflect;
`+o)}}}off(){this.amount.value=0}update(t,e){let i=this.view,n=i.renderer,r=i.race.player;if(this.budget.prepare(i,t),!i.quality){this.off();return}this.indoor??=yd(i,this.camera),this.indoor.value=e;let o=(this.lastX-r.x)**2+(this.lastZ-r.z)**2,a=!Number.isFinite(this.last);!a&&o>3844&&!this.pending&&(this.pending=6),this.amount.value=(.493+.31*e)*(i.qualityState<.74?.678:1)*(1-this.pending/6);let c=i.t-this.wetTime,l=i.roadWater;if(this.wetFrames&&(c<.028||this.wetFrames>=2&&c<.05)&&(l.next=Math.max(l.next,i.t+1e-4)),eg(i,t)){a&&this.off(),this.wetTime=i.t,this.wetFrames++;return}if(this.wetFrames=0,!a&&!this.pending&&(i.t<this.next||o<.003&&Math.abs(r.v)<.11))return;this.last=r.total,this.lastX=r.x,this.lastZ=r.z,this.next=i.t+(i.quality===2?0:i.qualityState>.87?.025:.05);let h=i.sky,f=n.getRenderTarget(),u=n.shadowMap.autoUpdate;n.shadowMap.autoUpdate=!1,this.camera.position.set(r.x,r.y+1.039,r.z),this.camera.updateMatrixWorld(),h.position.copy(this.camera.position);try{a?(this.camera.update(n,i.scene),this.face=0):(n.setRenderTarget(this.cube,this.face),n.render(i.scene,this.camera.children[this.face]),this.face=(this.face+1)%6,this.pending&&this.pending--)}finally{h.position.copy(i.camera.position),n.setRenderTarget(f),n.shadowMap.autoUpdate=u}}};var kh=class{constructor(t){this.view=t,this.materials=new Map,this.camera=new Ye,this.camera.layers.set(1),this.normal=new B,this.point=new B,this.ray=new B,this.plane=new Yi,this.clip=new ue,this.corner=new ue,this.target=new Ri(448,256,{type:t.renderer.extensions.has("EXT_color_buffer_float")?Ii:mi,minFilter:Qe,magFilter:Qe,generateMipmaps:!1}),this.uniforms={bwReflection:{value:this.target.texture},bwMatrix:{value:new me},bwAmount:{value:0},bwTime:t.m.time,bwNoise:{value:t.foam},bwSides:{value:Array.from({length:5},()=>new ie)},bwCar:{value:Array.from({length:5},()=>new ue)},bwTyre:{value:Array.from({length:5},()=>new ue)}},this.next=-1,this.last=new B(0,-100,0)}surface(t,e){if(!t)return e;if(this.materials.has(t))return this.materials.get(t);let i=e.clone(),{width:n,height:r,data:o,across:a,lengthwise:c}=t.tile,l=new Bi(o,n,r,us,mi);l.minFilter=Zi,l.magFilter=Qe,l.generateMipmaps=!0,l.anisotropy=4,l.needsUpdate=!0;let h=new ue(a/n,c/r,t.from,.5/r);return i.customProgramCacheKey=()=>t.path===1?"gravel-pools":"wet-asphalt",i.onBeforeCompile=(f,u)=>{e.onBeforeCompile(f,u),Object.assign(f.uniforms,this.uniforms,{bwTile:{value:l},bwArea:{value:h},bwIndoor:{value:t.tunnel?1:0},bwJets:{value:t.jets?1:0}}),f.vertexShader=`varying vec3 bwPosition;
`+f.vertexShader.replace("#include <begin_vertex>",`
         #include <begin_vertex>
         bwPosition=(modelMatrix*vec4(position,1.)).xyz;
       `),f.fragmentShader=`
          uniform mat4 bwMatrix;
          uniform sampler2D bwTile, bwReflection, bwNoise;
          uniform vec4 bwArea,bwCar[5],bwTyre[5];
          uniform vec2 bwSides[5];
          uniform float bwAmount,bwTime,bwIndoor,bwJets;
          varying vec3 bwPosition;
       `+f.fragmentShader.replace("#include <color_fragment>",`
          #include <color_fragment>
          vec2 lane=vMapUv*7.8;
          vec2 maskUV=vec2(.5+(lane.x*bwArea.x),(lane.y-bwArea.z)*bwArea.y+bwArea.w);
          vec2 liquid=texture2D(bwTile,maskUV).rg;
          float rain=liquid.r;
          float pool=smoothstep(.017,.32,liquid.g);
          float sheen=max(.84*rain,pool);
          diffuseColor.rgb*=mix(vec3(1.),vec3(.29,.37,.44),sheen);
       `).replace("#include <metalnessmap_fragment>",`
          #include <metalnessmap_fragment>
          roughnessFactor=mix(roughnessFactor,.327-.199*pool,sheen);
       `).replace("#include <normal_fragment_maps>",`
          #include <normal_fragment_maps>
          normal=normalize(mix(normal,nonPerturbedNormal,.88*sheen));
       `).replace("#include <opaque_fragment>",`
          if(sheen>.002){
             vec2 uv=bwPosition.xz;
             vec2 rip=texture2D(normalMap,uv*vec2(.124,.46)+bwTime*vec2(.01,.052)).xy-.5;
             vec2 crossRip=texture2D(normalMap,uv.yx*vec2(.187,.81)-bwTime*vec2(.06,.083)).xy-.5;
             vec2 waves=(rip+crossRip.yx*.59);
             float distanceM=length(vViewPosition);
             vec2 eddy=texture2D(bwNoise,uv*.084+vec2(.017,-.022)*bwTime).rg-.5;
             vec2 chop=texture2D(bwNoise,uv.yx*vec2(.179,.097)-vec2(.039,.012)*bwTime).rg-.5;
             vec2 ripple=vec2(0.);
             float froth=0.,track=0.,closeUp=1.-smoothstep(15.,48.,distanceM);
             if(closeUp>.001){
                // Each tyre cuts a trough flanked by spreading, irregular
                // bow waves. Use the rear axle and actual velocity, so a
                // sideways slide drags the surface at the matching angle.
                for(int i=0;i<5;i++){
                   vec4 tyre=bwTyre[i];
                   if(tyre.z<.003)continue;
                   vec2 v=bwCar[i].zw,side=vec2(-v.y,v.x);
                   vec2 rel=uv-bwCar[i].xy;
                   float back=-dot(rel,v);
                   if(back<-.52||back>tyre.y)continue;
                   float x=dot(rel,side)-tyre.w*back*back;
                   float t=max(0.,back)/tyre.y;
                   vec2 load=bwSides[i];
                   float power=mix(load.x,load.y,smoothstep(-.24,.24,x))*(1.-smoothstep(.02,1.,t))*smoothstep(-.52,.03,back);
                   float line=abs(x)-tyre.x;
                   float wake=line-back*.255+eddy.g*(.21+.54*t);
                   float crest=1.-smoothstep(.01,.19+t*.62,abs(wake));
                   float trench=1.-smoothstep(.04,.197+t*.58,abs(line+eddy.r*.146));
                   track=max(track,power*trench);
                   froth=max(froth,power*crest*(.64+chop.g));
                   ripple+=side*sign(x)*power*(crest+trench*.3);
                }
                // Concentric rings of falling spray fade before the edges
                // of a cell. The pattern stays fixed in world coordinates.
                if(pool>.01&&bwJets>.5){
                   vec2 cells=uv*1.83;
                   vec2 group=floor(cells);
                   vec2 r=fract(group*vec2(.1031,.11369)+group.yx*vec2(.3461,.3764));
                   r=fract((r+.91)*vec2(32.91,63.7)*(r.yx+.82));
                   vec2 delta=fract(cells)-.5-(r-.5)*.31;
                   float radius=length(delta),age=fract(bwTime*(1.3+1.4*r.y)+r.x);
                   float band=radius-age*.38;
                   float ring=(1.-smoothstep(.006,.054,abs(band)))*(1.-age)*liquid.g*smoothstep(.21,.66,r.y);
                   ripple+=delta/max(.02,radius)*ring*.46;
                   froth+=ring*.38;
                }
             }
             waves+=vec2(eddy.r+.67*chop.r,eddy.g*.6+chop.r)*(.36+.43*pool)+ripple*closeUp;
             vec3 eye=normalize(cameraPosition-bwPosition);
             vec3 up=inverseTransformDirection(nonPerturbedNormal,viewMatrix);
             float ang=clamp(dot(eye,up),.0,1.);
             float viewEdge=pow(1.-ang,3.);
             float fresnel=.34+.58*viewEdge;
             vec4 refPos=bwMatrix*vec4(bwPosition,1.);
             vec2 projected=.5+.5*refPos.xy/max(.01,refPos.w);
             float reflectFade=(1.-smoothstep(25.,100.,distanceM))*bwAmount;
             reflectFade*=smoothstep(.001,.06,min(min(projected.x,1.-projected.x),min(projected.y,1.-projected.y)));
             vec2 grain=texture2D(normalMap,vMapUv).rg-.5;
             vec2 wobble=(waves*vec2(.015,.041)+grain*vec2(.019,.05)*(1.-.83*pool))*(1.-.74*smoothstep(5.,74.,distanceM));
             vec2 tap=clamp(projected+wobble,.002,.998);
             vec3 sky=mix(vec3(.21,.395,.565),vec3(.76,.94,1.06),viewEdge);
             float lights=exp(-.83*pow(abs(abs(lane.x+waves.x*.36)-5.9),2.))*smoothstep(.1,.81,cos((lane.y+waves.y*.93)*.469));
             vec3 ceiling=mix(vec3(.038,.09,.129),vec3(.96,.84,.62),lights);
             vec3 water=mix(sky,ceiling,bwIndoor);
             if(reflectFade>.001){
                vec3 ref=texture2D(bwReflection,tap).rgb;
                vec2 blur=vec2(.0015,.006)*(1.-pool*.77);
                ref=.52*ref+.24*(texture2D(bwReflection,tap+blur).rgb+texture2D(bwReflection,tap-blur).rgb);
                water=mix(water,ref*vec3(.81,.928,1.)+vec3(.019,.04,.061),reflectFade);
             }
             float oil=rain*rain*(.08+.32*viewEdge);
             outgoingLight=mix(outgoingLight,totalDiffuse*.95+min(totalSpecular,vec3(.078))*.36,bwIndoor*sheen);
             float reflection=mix(oil,fresnel*(.7+.25*liquid.g),pool);
             outgoingLight=mix(outgoingLight,water,reflection*(1.-.68*track*closeUp));
             // A thin capillary edge and small glints break up the still mirror.
             float rim=(1.-smoothstep(.0,.043,abs(liquid.g-.048)))*smoothstep(.0,.027,liquid.g);
             float fleck=smoothstep(.414,.74,waves.x+waves.y*.56);
             outgoingLight+=(rim*(.048+.33*fleck)+pool*fleck*.31+froth*closeUp*.67)*vec3(.66,.89,1.)*(1.-.78*bwIndoor);
          }
          #include <opaque_fragment>
       `)},this.materials.set(t,i),i}enable(){let t=this.view;t.sky.layers.enable(1);for(let e of[t.hemi,t.sun,t.lamp])e.layers.enable(1);for(let{g:e}of t.detail)e.traverse(i=>{i.isMesh&&!i.userData.tarmac&&i.layers.enable(1)});for(let e of t.fleet)e.base.traverse(i=>{i.isMesh&&!i.material.transparent&&i.layers.enable(1)})}update(t,e){let i=this.view,{renderer:n,scene:r,camera:o}=i,a=i.race.player,c=e||a.track,l=i.course.roads[c.path],h=c.s,f=l.wetZones.find(I=>h>I.from-108&&h<I.to+64),u=this.uniforms;if(u.bwAmount.value=0,!f||t.phase==="grid")return;for(let I of i.race.grid){let k=u.bwCar.value[I.idx],z=u.bwTyre.value[I.idx],Z=Math.abs(I.v),V=I.v<0?-1:1,O=I.spec.axles[V===1?1:0];k.set(I.x-Math.sin(I.yaw)*O,I.z+Math.cos(I.yaw)*O,V*Math.sin(I.dir),-V*Math.cos(I.dir));let G=I.flight||I.blink>0?0:W(2,34,Z),ct=I.trails,ot=Math.sin(I.dir-I.yaw)*V,gt=G*Math.min(1,(.28*I.water[4]+.75*ct[2]+.28*ct[0])*(1-.66*ot)),Wt=G*Math.min(1,(.28*I.water[6]+.75*ct[3]+.28*ct[1])*(1+.66*ot));u.bwSides.value[I.idx].set(V>0?gt:Wt,V>0?Wt:gt),z.set(I.spec.track*Math.cos(I.dir-I.yaw),Math.min(22,.36*Z+1),Math.max(gt,Wt),ut(.5*I.turn/Math.max(Z,6),-.012,.012))}if(!i.quality||a.flight?.fall)return;let d=W(f.from-108,f.from-33,h)*(1-W(f.to+18,f.to+64,h));u.bwAmount.value=d;let p=i.quality===2&&i.qualityState>.72,x=p?672:448;if(!(t.snap||this.zone!==f||this.last.distanceToSquared(o.position)>5.7*5.7)&&i.t<this.next)return;this.zone=f,this.next=i.t+(p?0:i.qualityState<.8?.051:.03),this.last.copy(o.position),this.target.width!==x&&this.target.setSize(x,x*9/16);let g=ut(h+(t.back?-3:3),0,l.L),y=l.gaps?.find(I=>I.voidAt(g));y&&(g=t.back?y.lip:y.end);let A=l.sample(g,c.lat),_=this.normal.set(A.tz*A.bank-A.tx*A.grade,1,-A.tx*A.bank-A.tz*A.grade).normalize(),M=this.point.set(A.x,A.y+.012,A.z),b=this.camera;b.position.subVectors(o.position,M).reflect(_).add(M),b.up.set(0,1,0).applyQuaternion(o.quaternion).reflect(_),this.ray.set(0,0,-1).applyQuaternion(o.quaternion).reflect(_).add(b.position),b.lookAt(this.ray),b.updateMatrixWorld(),b.projectionMatrix.copy(o.projectionMatrix),u.bwMatrix.value.multiplyMatrices(b.projectionMatrix,b.matrixWorldInverse);let S=this.plane.setFromNormalAndCoplanarPoint(_,M).applyMatrix4(b.matrixWorldInverse),T=this.clip.set(S.normal.x,S.normal.y,S.normal.z,S.constant),w=b.projectionMatrix.elements,v=this.corner.set((Math.sign(T.x)+w[8])/w[0],(Math.sign(T.y)+w[9])/w[5],-1,(1+w[10])/w[14]);T.multiplyScalar(2/T.dot(v)),w[2]=T.x,w[6]=T.y,w[10]=T.z+1-.002,w[14]=T.w,b.projectionMatrixInverse.copy(b.projectionMatrix).invert();let E=n.getRenderTarget(),D=n.shadowMap.autoUpdate,P=[];for(let I of i.detail)I.g.visible&&(I.x-a.x)**2+(I.z-a.z)**2>(I.r>950?520:251)**2&&(I.g.visible=!1,P.push(I.g));n.shadowMap.autoUpdate=!1,i.sky.position.copy(b.position);try{n.setRenderTarget(this.target),n.render(r,b)}finally{n.setRenderTarget(E),n.shadowMap.autoUpdate=D;for(let I of P)I.visible=!0;i.sky.position.copy(o.position)}}};var{cos:vd,sin:Ys,PI:k4,max:O4,min:IA,abs:LA}=Math,_d=5560319,ig=1385523,PA=8951966;function NA(s,t,e,i){let n=e.wall,r=(c,l,h=0)=>rt(e,i*(n+c),l,h);_t(s,t.solid,e,i*(n+.85),.8,0,1.08,1.56,1.42,ig);for(let c of[-.58,.58])_t(s,t.flat,e,i*(n+.255),1.16,c,.065,.728,.107,_d),_t(s,t.solid,e,i*(n+.846),1.431,c,.996,.24,.15,PA);let o=r(.939,.837),a=r(.333,1.58);s.tube(t.solid,[o,a],c=>.345-.139*c,2391995,12,!0);for(let c of[.41,.73,.91])s.tube(c>.8?t.flat:t.solid,[Gi(o,a,c-.06),Gi(o,a,c+.047)],.389-.151*c,c>.8?_d:13557213,12)}function UA(s,t,e){for(let i of t.roads)for(let n of i.wetZones){let r=new Gt,o=i.id,a=n.from-(n.from===101?4:o?17:25),c=i.sample(a);for(let l of[-1,1]){let h=n.tunnel?c.wall-.15:c.wall+.97,f=n.from===101&&l===1?5.52:n.tunnel?2.92:2.447;Vs(r,e,"wet",c,l*h,f,0,o?2.64:3.74,o?1.22:1.73,l*(n.tunnel?.725:.36),!1,!n.tunnel);for(let u=n.from;u<n.to;u+=11.52){if(i.gap?.voidAt(u,1))continue;let d=i.sample(u),p=l*(d.wall+.195);_t(r,e.solid,d,p,1.159,0,.143,.58,.156,ig),_t(r,e.flat,d,p-l*.061,1.317,-.074,.123,.196,.09,_d),_t(r,e.flat,d,p-l*.061,1.106,-.074,.123,.069,.09,16777215);let x=l*(d.w+(o?.48:1.64));if(!o){_t(r,e.solid,d,x,.002,0,.61,.039,1.58,3358281);for(let m=0;m<9;m++)_t(r,e.solid,d,x,.027,m*.166-.664,.497,.011,.069,923940)}}}if(n.jets&&!n.falls&&!n.sea)for(let[l,h]of n.jets)NA(r,e,i.sample(l),h);s.addLocal(i.sample((n.from+n.to)*.5),r,453)}for(let i of[2581,6489]){let n=t.main.sample(i),r=new Gt;for(let o of[-1,1])Vs(r,e,"switch",n,o*(n.wall+1.18),2.345,0,3.8,1.76,o*.344);s.addLocal(n,r,375)}}function kA(s,t,e,i){let n=new Gt,r=new Gt,o=t.main,a=_e(129),c=(p,x,m)=>rt(o.sample(p),x,m),l=33.2,h=o.sample(4747),f=(p,x)=>{let m=1-W(31,82,LA(p-4744)),g=m*(l+4.6*Ys(p*.136)+3.85*vd(p*.321)+4.04),A=23.7+(.27*vd(p*.911)+1.64*Ys(p*.449+.76*x)+1.22*vd(p*.188+1.85*x))+1.41*x+18*W(.94,1,x)+5.3*(1-m);return[...c(p,A,-4+(g+4)*IA(1,x*1.063)-7*W(.942,1,x)),p*.064,x*2.74]};n.grid(e.cliff,112,25,(p,x)=>f(4663+p*164,x),(p,x)=>{let m=.36+.39*x+.095*a();return[m*.815,m*.931,m*1.052]});let u=[[4715,4.7,21],[4722,7,27],[4735,13.8,31.8],[4746,6.3,31.1],[4757,6.1,24.4],[4766,9.3,26.7],[4774,3.3,19.6]],d=new ve({side:De,transparent:!0,depthWrite:!1,forceSinglePass:!0,uniforms:{clock:e.time,foam:{value:i}},vertexShader:`
       uniform float clock;
       varying vec2 falls;
       void main(){
          falls=uv;
          vec3 point=position;
          float flutter=uv.y*(.073*sin(13.*uv.x-17.*uv.y+clock*5.)+.096*sin(56.*uv.x+clock*3.+uv.y));
          point.x+=flutter;point.z-=flutter;
          gl_Position=projectionMatrix*modelViewMatrix*vec4(point,1.);
       }`,fragmentShader:`
       uniform sampler2D foam;
       uniform float clock;
       varying vec2 falls;
       void main(){
         float t=falls.y;
         float u=falls.x;
         vec2 stream=vec2(u*.475,(t-clock*.324)*1.7);
         vec2 wisps=texture2D(foam,stream).rg;
         vec2 streaks=texture2D(foam,stream*vec2(2.31,.39)+vec2(.07,-clock*.278)).rg;
         float bands=texture2D(foam,vec2(u*.829,.27+.06*t-.013*clock)).r;
         float turbulence=.32*wisps.r+.29*bands+.16*wisps.g+.23*streaks.g;
         float breakup=smoothstep(.001,.111,min(u,1.-u)+.047*(wisps.r-.62));
         float density=smoothstep(.18,.53,turbulence)*(.75+.24*t);
         float white=smoothstep(.28,.747,turbulence)+.32*smoothstep(.77,1.,t);
         vec3 col=mix(vec3(.066,.279,.359),vec3(1.31,1.48,1.52),min(1.,white));
         col*=.78+.18*streaks.r+.28*wisps.g;
         gl_FragColor=vec4(col,breakup*density);
         #include <tonemapping_fragment>
         #include <colorspace_fragment>
       }`});for(let[p,x,m]of u){let g=o.sample(p).y+m;n.grid(e.cliff,9,5,(y,A)=>{let _=p+x*1.29*(y-.5),M=o.sample(_),b=21.67+.58*Ys(y*18+p)+3.03*(1-A)**2,S=rt(M,b,0);return S[1]=Q(M.y-2,g+.21,A),[...S,y*.95,A*1.66]},8293261),n.grid(e.cliff,12,4,(y,A)=>{let _=p+x*1.34*(y-.5),M=c(_,21.144+6.22*A,0);return M[1]=g+.18+.419*Ys(11*y+p)*A,[...M,y,.61*A]},11842216);for(let y=0;y<2;y++)r.grid(d,20,32,(A,_)=>{let M=p+x*(A-.5)*(1+_*.154)+_*_*.79+Ys(A*19.16+p)*_*.261,b=o.sample(M),S=21.4-5.78*_+.37*Ys(A*9.27+p)+.15*Ys(_*14+A*9.73)-y*_*.596,T=rt(b,S,0);return T[1]=Q(g+.47,T[1]-.58,_*_)+.019*Ys(p+A*23),[...T,A,_]})}for(let p=0;p<50;p++){let x=4700+a()*91,m=16.61+a()*4.97;n.ball(e.cliff,c(x,m,-.3),[1.156+a()*1.49,.94+a()*3.6,1.64+a()*2.62],9277577,7,5)}s.addLocal(h,n,556,!0),s.addLocal(h,r,516,!1)}function ng(s,t,e,i){UA(s,t,e),kA(s,t,e,i)}var{sin:bi,cos:wn,min:Dr,max:Mn,abs:Xn,atan:OA,PI:Wa,sqrt:aE}=Math;function FA(s,t,e){t.wrapS=si;let i=new ve({depthWrite:!1,depthTest:!0,side:Ai,uniforms:{skyMap:{value:t},sun:{value:e}},vertexShader:"varying vec3 ray;void main(){ray=position;vec4 p=projectionMatrix*modelViewMatrix*vec4(position,1.);gl_Position=p.xyww;}",fragmentShader:`
      varying vec3 ray;uniform vec3 sun;uniform sampler2D skyMap;
      void main(){
        vec3 d=normalize(ray);
        float az=atan(d.z,d.x)-atan(sun.z,sun.x)+.605;
        float el=asin(clamp(d.y,-.995,.995));
        vec2 uv=vec2(.5+az*.159154943,.5+max(0.,el)*.195);
        vec3 col=texture2D(skyMap,uv).rgb;
        float br=dot(col,vec3(.21,.67,.12));
        col=mix(vec3(br),col,1.28);
        col*=vec3(.308,.391,.532);
        float solar=max(0.,dot(d,sun));
        col=mix(vec3(.94,1.012,1.12),col,smoothstep(-.042,.228,d.y));
        col+=vec3(1.,.632,.247)*(pow(solar,8.)*.696+pow(solar,168.)*1.64+pow(solar,3100.)*18.);
        gl_FragColor=vec4(col,1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }
   `}),n=new le(new pa(3550,44,23),i);return n.frustumCulled=!1,n.renderOrder=500,s.add(n),n}var _s=new B,Yn=new B,Qs=new B,rg=new me,Ad=new Dn;function zA(s,t,e){let i=s.soft,n=t.flight,r=n&&Pi(e,t.track.s),o=n&&!n.fall&&(Vn(e,t.track.s)||r?.vault&&t.track.s>=r.end);if(i.material.visible=!n||!!o,o){let a=e.project(t.x,t.z,t.track.s),c=Mn(0,t.y-a.surface);Ad.copy(s.base.quaternion).invert(),i.position.set(0,.055-c,0).applyQuaternion(Ad),_s.set(a.tx,a.grade,a.tz).normalize(),Yn.set(-a.tz,a.bank,a.tx).normalize(),Qs.crossVectors(Yn,_s).normalize(),Yn.crossVectors(_s,Qs),i.quaternion.setFromRotationMatrix(rg.makeBasis(Yn,_s,Qs)).premultiply(Ad),i.material.opacity=.93*(1-W(4,10,c))/(1+.25*c),i.scale.setScalar(1+.07*c)}else n||(i.position.set(0,.038,0),i.rotation.set(-Wa/2,0,0),i.material.opacity=.95,i.scale.setScalar(1))}function sg(s,t){let{grade:e,bank:i}=Da(t);_s.set(-bi(t.yaw),-e,wn(t.yaw)).normalize(),Yn.set(wn(t.yaw),i,bi(t.yaw)).normalize(),Qs.crossVectors(_s,Yn).normalize(),Yn.crossVectors(Qs,_s),s.base.quaternion.setFromRotationMatrix(rg.makeBasis(Yn,Qs,_s)),s.base.position.set(t.x,t.y+.015,t.z)}var Oh=class{constructor(t,e,i,n,r=1){this.canvas=t,this.art=e,this.race=n,this.course=i,this.quality=r,this.renderer=new rh({canvas:t,antialias:!0,powerPreference:"high-performance",alpha:!1,stencil:!1}),this.renderer.toneMapping=xc,this.renderer.toneMappingExposure=.927,this.renderer.shadowMap.type=cc,this.renderer.shadowMap.enabled=!0;let o=ce.shadowmap_pars_fragment;o.includes("float shadowFadeEdge")||(ce.shadowmap_pars_fragment=o.replace("return mix( 1.0, shadow, shadowIntensity );",`
        float shadowFadeEdge = 2.0*max(abs(shadowCoord.x-.5),abs(shadowCoord.y-.5));
        return mix( 1.0, shadow, shadowIntensity*(1.0-smoothstep(.78,.998,shadowFadeEdge)) );`)),this.camera=new Ye(53,1,.092,7400);let a=this.scene=new Ps;a.background=new Zt(15264220),a.environment=e.light,a.environmentIntensity=.706,a.environmentRotation.y=-.52,a.fog=new sa(12176338,.001973);let c=this.sunDir=new B(-.617,.387,-.757).normalize();this.sky=FA(a,e.sky,c),this.sun=new Fn(16768952,2.89),this.sun.castShadow=!0,this.sun.shadow.normalBias=.024,this.sun.shadow.bias=-104e-6,this.sun.shadow.intensity=1,this.sun.shadow.mapSize.set(2048,2048);let l=this.sun.shadow.camera;Object.assign(l,{left:-51,right:51,top:51,bottom:-51,near:2.1,far:284}),l.updateProjectionMatrix(),this.lamp=new Fs(16773071,0,30,2),a.add(this.lamp),this.hemi=new ls(14411775,14003105,.85),a.add(this.sun,this.sun.target,this.hemi),this.t=0,this.mode=0,this.lastY=0,this.shake=0,this.orbit=.759,this.autoDistance=1,this.detail=[],this.yaw=NaN,this.gridIn=0,this.gridTempo=0,this.orbitY=1.56,this.qualityState=1,this.resize()}async create(t=()=>{},e){let i=async c=>{t(c),await new Promise(l=>setTimeout(l,0))},n=this,r=this.art,o=this.course,a=this.scene;this.m=o0(r),this.foam=W0(),this.roadWater=new kh(this),this.land=d0(o,e),p0(a,o,this.land,this.m),this.ocean=m0(a,this.sunDir,r,this.land,this.foam,o),this.waterClock=this.ocean.clock,await i(.16),c0(n,o,this.m),await i(.34),P0(n,o,this.m),D0(n,o,this.land,this.m),w0(n,o,this.m),await i(.57),_0(n,o,this.land,this.m),await i(.81),this.fx=new Rh(a,this.foam),ng(n,o,this.m,this.foam),t0(this);for(let c of o.roads)for(let l of c.wetZones)Dh(n,c,l,this.foam);this.fleet=xi.map(c=>O0(c));for(let c of this.fleet)a.add(c.base);this.roadWater.enable(),this.reflect=new Uh(this),this.ghost=new Ih(this),await i(.96),this.qualityMode(this.quality),this.reset()}addChunk(t,e,i,n,r){let o=new be;for(let a of e.flush(o,!1,!0))a.userData.tarmac=!0;for(let a of i.flush(o,!1,!0))a.userData.tarmac=!0;n.flush(o,!0,!0),r.flush(o,!1,!0),this.scene.add(o),this.detail.push({g:o,x:t.x,z:t.z,r:811,road:!0})}addLocal(t,e,i,n=!0){let r=new be;e.flush(r,n,!0),r.children.length&&(this.scene.add(r),this.detail.push({g:r,x:t.x,z:t.z,r:i}))}reset(){if(this.broadcastRig=null,this.filmSide=void 0,this.clearance=0,this.yaw=NaN,this.shake=0,this.gridIn=0,this.gridTempo=0,this.lastLook=!1,this.camera.fov=50,this.fleet)for(let t of this.fleet)t.base.visible=!0,t.detail(),this.scene.add(t.base);this.inspecting=!1,this.photo=!1,this.revTime=-10,this.renderer.toneMappingExposure=.927,this.fx&&this.fx.reset()}resize(){let t=this.canvas.clientWidth||innerWidth,e=this.canvas.clientHeight||innerHeight,i=Dr(window.devicePixelRatio||1,this.quality===0?1.36:1.65),n=[628e3,156e4,288e4][this.quality],r=Dr(i,Math.sqrt(n/(t*e)))*this.qualityState;this.renderer.setPixelRatio(r),this.renderer.setSize(t,e,!1),this.camera.aspect=t/e,this.camera.updateProjectionMatrix()}qualityMode(t){this.quality=t,this.qualityState=1;let e=[1024,1536,2048][t];this.sun.shadow.mapSize.x!==e&&(this.sun.shadow.map&&(this.sun.shadow.map.dispose(),this.sun.shadow.map=null),this.sun.shadow.mapSize.set(e,e)),this.scene.fog.density=[.00268,.00202,.00182][t],this.resize()}hit(t){this.shake=Math.min(.32,this.shake+t*.009)}carFrame(t,e){let i=this.fleet[t.spec.id],n=(t.x-this.race.player.x)**2+(t.z-this.race.player.z)**2;if(i.base.visible=(t.isPlayer||n<510*510)&&(!t.blink||Math.cos(t.blink*34)<.6),!i.base.visible)return;sg(i,t);let r=[10.5,37,60][this.quality]+(i.near.visible?2.25:0);i.detail(t.isPlayer||n<r*r);let o=Math.sign(t.track.lat),a=W(1,32,Xn(t.v)),c=t.flight,l=t.landing,h=c?W(0,.13,c.age):0,f=l?Math.exp(-7.7*l.age):0,u=l?Math.sin(26*l.age)*f*(.079+.102*l.severity):0,d=l?f*(l.tilt*Math.cos(l.age*19)-.018*Math.sin(l.age*26)):0,p=c?0:a*(t.off*.021*bi(this.t*38.2)+.0031*bi(t.total*.36)+.0016*bi(t.total*.89)),x=t.kerb*(.027+.006*a*bi(t.total*1.8));zA(i,t,this.course.roads[t.track.path]);for(let g of i.wheels){g.shadow.visible=!c;let y=g.side===o?g.axis?t.rearLift:t.frontLift:0;g.knuckle.position.y=t.spec.radius+y*.062-h*.058}let m=c?c.speed*Math.exp(-c.age*.25)*(c.water?.28:1):t.v+(t.burn>.3?t.burn*8:0);i.animate(m,t.steer*.33-t.slip*.43,t.brake>.09||t.lever,t.roll+o*t.kerb*.021+(l?f*l.side:0),t.pitch+d+(t.frontLift-t.rearLift)*.011,t.rebound+p+x-u+h*.012,t.boost,e,this.t)}broadcastFrame(t,e,i){let n=this.camera,r=n.aspect,o=t.track,a=i.rollTime;if(a<1.94||a>4.64||i.phase!=="roll"||!i.broadcast||!i.motion)return!1;let c=this.course.roads[o.path];if(!this.broadcastRig){let _=0,M=-1/0;if(t.lineSpeed>16&&t.v>16&&!o.path&&Xn(Re(t.dir-o.yaw))<.65)for(let b of[1,-1]){let S=o.wall-1.72-b*o.lat;if(S<8)continue;let T=.16*Xn(S-14);for(let w of this.race.grid)if(w!==t){let v=(w.track.lat-o.lat)*b,E=Xn(w.total-t.total);v>.6&&E<27&&(T+=6*(1-W(3,27,E)))}-T>M&&(_=b,M=-T)}this.broadcastRig={side:_,speed:ut(t.v*.65,10,18.5),lift:0}}let l=this.broadcastRig;if(!l.side)return!1;let h=(3.29-a)*l.speed,f=o.s+h,u=c.sample(f,l.side*(c.sample(f).wall-1.76)),d=u.x-t.x,p=u.z-t.z,x=Math.hypot(d,p);if(x<5.4||o.path)return l.side=0,!1;let m=0;for(let _ of this.race.grid)if(_!==t){let M=ut(((_.x-t.x)*d+(_.z-t.z)*p)/(x*x),.12,1),b=Math.hypot(t.x+d*M-_.x,t.z+p*M-_.z);m=Mn(m,(1-W(2.62,5,b))*Dr(6.6,1.1/M))}l.lift=Mn(m,Fe(l.lift,m,2.4,e)),n.position.set(u.x,u.y+1.19+.046*Xn(h)+l.lift,u.z);let g=1-W(.66,1.15,r),y=W(0,27,Xn(h));n.lookAt(t.x,t.y+.86+g*.51,t.z);let A=Mn(6.68/r,4.33)+.95*y+.2*l.lift;return n.fov=ut(360/Wa*OA(.5*A/x),7.4,84),n.updateProjectionMatrix(),this.sky.position.copy(n.position),!0}filmFrame(t,e,i){if(this.broadcastFrame(t,e,i))return;let n=this.camera,r=n.aspect,o=i.rollTime,a=!i.motion,c=t.track,l=this.course.roads[c.path],h=a?1:W(0,1.68,o),f=i.phase==="finish"?a?1:W(0,.86,i.resultTime):0;this.filmSide===void 0&&(this.filmSide=c.lat>4?-1:1);let u=a?.61:.25+.65*W(.18,5.78,o)+.14*bi(o*.395),d=Q(this.mode===1?9.05:7.1,6.36+f*1.49+(a?0:.52*wn(o*.81)),h)+Mn(0,1.25-r)*4.32,p=Q(0,this.filmSide*u,h),x=t.dir+Re(t.yaw-t.dir)*h-p,m=t.x-bi(x)*d,g=t.z+wn(x)*d,y=l.project(m,g,c.s),A=y.lat-ut(y.lat,-y.wall+1.48,y.wall-1.48);m+=y.tz*A,g-=y.tx*A;let _=0;for(let w of this.race.grid){if(w===t)continue;let v=ut(((w.x-t.x)*(m-t.x)+(w.z-t.z)*(g-t.z))/(d*d),.08,1),E=Math.hypot(t.x+(m-t.x)*v-w.x,t.z+(g-t.z)*v-w.z);_=Mn(_,2.75*(1-W(2.5,5.7,E)))}this.clearance=Mn(_,Fe(this.clearance||0,_,2.5,e));let M=Q(this.mode===1?4.18:2.73,1.12+(a?.58:.39*(1+wn(o*.85)))+f*.45,h);n.position.set(m,y.surface-A*y.bank+M+this.clearance,g);let b=1-W(.58,1.1,r),S=1-h;n.lookAt(t.x+bi(t.dir)*5.23*S,t.y+.72+.67*S+.46*b,t.z-wn(t.dir)*5.23*S),n.fov=Q(59,36.8+2.46*f+b*24.5,h);let T=f*W(.96,1.57,r)*.417;n.rotateY(Math.atan(T*r*Math.tan(n.fov*Wa/360))),r<1&&n.rotateX(f*(.123+.048*b)),n.updateProjectionMatrix(),this.sky.position.copy(n.position)}cameraFrame(t,e,i){if(i.phase==="roll"||i.phase==="finish"){this.filmFrame(t,e,i);return}this.filmSide=void 0,this.clearance=0,this.broadcastRig=null;let n=this.camera,r=this.mode,o=i.back,a=i.phase==="grid",c=n.aspect,l=t.track,h=W(9,81,Xn(t.v)),f=r===1,u=Re(l.yaw-t.dir),d=t.dir+t.slip*.236+ut(u,-.302,.302)*.201,p=!Number.isFinite(this.yaw)||o!==this.lastLook||i.snap;this.lastLook=o,p&&(this.yaw=d,this.lastY=t.y),this.yaw=Re(this.yaw+Re(d-this.yaw)*(1-Math.exp(-e*(o?17:9.54)))),this.lastY=Fe(this.lastY,t.y,27,e),a&&i.motion!==!1&&(this.gridTempo+=e);let x=a?1:0,m=(-.146+bi(this.gridTempo*.207)*.042)*x,g=this.yaw+(o?Wa:0)+m,y=6.547+h*.587+(f?1.89:0)+(t.boost?.272:0),A=2.369+(f?1.448:0)+h*.383,_=-.023*t.steer*t.v/68,M=50.5+h*9.6+(t.boost?6.58:0);i.motion===!1&&(_=0,M=54+h*3);let b=0,S=x;S&&(y=Q(y,6.867,S),A=Q(A,2.036,S),M=Q(M,39.25,S));let T=1-W(.5,1.13,c);c<1.22&&(M+=Dr(24,(1.22-c)*34),y+=T*.736);let w=r===2&&!o&&!S;w&&(g=t.yaw,y=-.742,A=1.18,M=69+7*h,_=t.roll*.516,this.fleet[t.spec.id].base.visible=!1);let v=this.course.roads[l.path],E=t.flight,D=Pi(v,E?.edge??l.s),P=Vn(v,l.s),I=D?W(D.lip-50,D.lip-5,l.s)*(1-W(D.end,D.end+44,l.s)):P?W(P.start,P.lip,l.s)*(1-W(P.lip+6,P.lip+72,l.s)):0,k=l.grade*wn(g-l.yaw)+l.bank*bi(g-l.yaw),z=D?.vault&&!o&&!S,Z=E?ut(E.grade,z?-.34:-.15,z?.44:.12)*(o?-1:1):k,V=z&&E&&!w?W(0,1,(t.y-l.surface)/((D.end-D.lip)*.17)):0,O=V*(i.motion===!1?0:1);z&&!w&&(A+=.95*I+V*(f?5.4:4.9),y+=I*1.2+V*3.45,M+=O*5.7);let G=i.motion&&t.landing?Math.sin(23*t.landing.age)*Math.exp(-8.2*t.landing.age)*(.055+.14*t.landing.severity):0;w||(A+=I*(f?1.27:.89),A-=G);let ct=i.motion===!1?0:this.shake+h*.007+t.off*.034+(t.boost?.018:0);this.shake=Fe(this.shake,0,7,e);let ot=Z*(1-I*(z?.48:.6)),gt=t.y+A-y*ot;!S&&!w&&(gt+=ut(this.lastY-t.y,-.191,.266));let Wt=bi(g),qt=-wn(g),et=t.x-Wt*y,ht=t.z-qt*y;n.position.set(et+wn(this.t*106)*ct,gt+bi(this.t*74)*ct,ht);let ft=Q(f?.229:.157,.137,S)+T*Q(.13,.061,S),Rt=w?Z*.7-.077-I*.045-G*.13:ot-ft-I*(f?.109:.079);if(z)if(w)Rt+=I*.11;else{let Tt=O*(D.gate.x<0?-1:1)*4.75;n.position.x-=qt*Tt,n.position.z+=Wt*Tt,Rt-=I*.065+V*.237}if(E?.distress){let Tt=W(0,.46,E.distress),$t=o?-1:1,F=ut(l.s-6*$t,D.lip+2,D.end-2),te=v.sample(F,l.lat+4*$t),Nt=Xn(l.lat)>14||l.s>D.end+4?t.x-6*Wt+4*qt:te.x,St=Xn(l.lat)>14||l.s>D.end+4?t.z-6*qt-4*Wt:te.z;n.position.lerp(_s.set(Nt,Mn(D.sea+.18,t.y)+5.13,St),Tt),Qs.set(t.x+Wt*.42,Mn(D.sea+.28,t.y+.68),t.z+qt*.42),Yn.set(et+Wt*12,gt+12*Rt,ht+qt*12).lerp(Qs,Tt),n.lookAt(Yn),n.fov=Q(M,61+T*14,Tt),n.updateProjectionMatrix(),this.sky.position.copy(n.position),this.fleet[t.spec.id].base.visible=!0;return}n.lookAt(et+Wt*12,gt+12*Rt+b,ht+qt*12),S&&c>1.12&&n.rotateY(S*.17*W(1.12,1.57,c)),n.rotateZ(_);let At=a||p?M:Fe(n.fov,M,6.7,e);Xn(n.fov-At)>.002&&(n.fov=At,n.updateProjectionMatrix()),this.sky.position.copy(n.position)}render(t,e){if(this.t+=t,this.inspecting){this.showGarage(t);return}let i=this.race.player,n=this.course.zones.tunnel,r=i.track.path?0:W(n[0]-10,n[0]+13,i.s)*(1-W(n[1]-21,n[1]+8,i.s));if(this.scene.environmentIntensity=.706-.393*r,r>0){let f=(i.s-n[0])%13.4,u=this.course.main.sample(i.s+6.7-f,i.track.lat*.52+.72);this.lamp.position.set(u.x,u.y+8.9,u.z)}this.lamp.intensity=r*151,this.hemi.intensity=.81-.37*r,this.sun.intensity=3.82-3.2*r,this.renderer.toneMappingExposure=.927+.17*r,this.waterClock.value=this.t,this.m.time.value=this.t;let o=this.ocean.caster.value;if(i.flight&&!i.flight.water){let f=Mn(0,i.y-(Pi(this.course.roads[i.track.path],i.flight.edge)?.sea||0)),u=f/this.sunDir.y;o.set(i.x-this.sunDir.x*u,i.z-this.sunDir.z*u,f,.73*(1-W(1,17,f)))}else o.w=0;let a=[.733,.936,1.12][this.quality];for(let f of this.detail){let u=(i.x-f.x)**2+(i.z-f.z)**2;if(e0(f,u<(f.r*a)**2),f.animate&&f.g.visible&&f.animate(this.t),f.jet&&f.g.visible){let d=Math.max(0,Math.sqrt(u)-f.spread),p=[.46,.84,1][this.quality]*(1-W(36,220*a,d));f.jet.instanceCount=Math.round(f.count*p),f.grain.detail(d,this),f.jet.instanceCount||(f.g.visible=!1)}}for(let f of this.race.grid)this.carFrame(f,t);this.cameraFrame(i,t,e);let c=this.sun.target.position,l=i.x+bi(i.dir)*16,h=i.z-wn(i.dir)*16;c.set(Math.round(l*8)/8,i.y,Math.round(h*8)/8),this.sun.position.copy(c).addScaledVector(this.sunDir,143),this.sun.target.updateMatrixWorld();for(let f=0;f<5;f++)this.bulbs[f].material.color.setHex(e.phase==="grid"?6555652:this.race.go?this.race.time<9?4718470:2306871:16722194);this.fx?.update(t,e,this),this.ghost.active&&(this.ghost.active.base.visible=!1),this.roadWater.uniforms.bwAmount.value=0,this.reflect.update(e,r),this.roadWater.update(e),this.ghost.update(e,sg),this.renderer.render(this.scene,this.camera)}enterGarage(){if(this.reflect.off(),!this.showroom){this.showroom=new Ps;let t=F0(this.art,this.quality>0);this.showroom.add(t),this.showroom.environment=this.art.light,this.showroom.environmentIntensity=.931;let e=new Is(.1,46,new Ls(256,{type:Ii}));e.position.y=.85,t.traverse(i=>{i.isReflector&&(i.visible=!1),i.material?.color?.g>.8&&i.material?.isMeshBasicMaterial&&i.material.color.multiplyScalar(5)}),e.update(this.renderer,this.showroom),t.traverse(i=>{i.isReflector&&(i.visible=!0),i.material?.color?.g>1&&i.material?.isMeshBasicMaterial&&i.material.color.multiplyScalar(.2)}),this.showroom.environment=e.renderTarget.texture,this.showroom.environmentIntensity=1.58}this.inspecting=!0,this.renderer.toneMappingExposure=.883,this.orbit=.807,this.orbitY=1.68,this.garagePick(this.race.selected)}garagePick(t){this.display&&this.scene.add(this.display.base);let e=this.display=this.fleet[t];this.showroom.add(e.base),e.soft.material.visible=!0,e.soft.position.set(0,.038,0),e.soft.rotation.set(-Wa/2,0,0),e.soft.scale.setScalar(1),e.soft.material.opacity=.95;for(let i of e.wheels)i.shadow.visible=!0,i.knuckle.position.y=e.spec.radius;e.detail(),e.base.visible=!0,e.base.position.set(0,0,0),e.base.quaternion.identity(),e.animate(0,0,!1,0,0,0,!1,0,this.t)}showGarage(t){let e=this.camera,i=e.aspect,n=Dr(6.52,6.426*this.autoDistance);e.position.set(n*bi(this.orbit),this.orbitY,n*wn(this.orbit));let r=this.t-this.revTime;if(r<=2.967){let a=W(.031,.437,r)*(1-W(.546,2.578,r));this.display.animate(0,0,!1,.0036*a*bi(r*38),.009*a,.002*a*wn(r*54),!1,t,this.t)}let o=Dr(1.38,i);e.fov=(37.68+Mn(0,1.38-o)*49)*(1+Mn(0,this.autoDistance-1)*.916),e.fov=Dr(103,e.fov+7.83*(1-W(.53,1,i))),e.lookAt(0,.546,0),i>1.14&&!this.photo&&e.rotateY(.142*W(1.14,1.57,i)*W(.505,.87,this.autoDistance)),i<1.1&&e.rotateY(.037*bi(this.orbit*2)*(1-W(.58,1.1,i))),e.updateProjectionMatrix(),this.renderer.render(this.showroom,e)}};var qa="survey",og="current";function ag(s){let t=5977;for(let e of s){if(!ArrayBuffer.isView(e)||e.byteOffset%4!==0)return null;let i=new Uint32Array(e.buffer,e.byteOffset,Math.floor(e.byteLength/4));for(let n=0;n<i.length;n++)t=Math.imul(t^i[n],31)}return t}function lg(){let s=document.currentScript?.src.match(/game\.([0-9a-f]{16})\.js(?:\?|$)/)?.[1];if(!s||!/^https?:$/.test(location.protocol))return null;let t,e=!1,i,n=()=>{e=!0,t?.close(),t=null},r=new Promise(o=>{try{let a=indexedDB.open("breakwater.1.generated",1);a.onupgradeneeded=()=>a.result.createObjectStore(qa),a.onerror=a.onblocked=()=>{n(),o(null)},a.onsuccess=()=>{if(e){a.result.close(),o(null);return}t=a.result,t.onversionchange=n;try{let c=t.transaction(qa).objectStore(qa).get(og);c.onerror=()=>o(null),c.onsuccess=()=>{let l=c.result;l?.stamp===s&&l.ys instanceof Float32Array&&l.dist instanceof Float32Array&&Array.isArray(l.tiles)&&l.tiles.length===10&&l.tiles.every(h=>h instanceof Uint8Array)&&typeof l.sum=="number"&&l.sum===ag([l.ys,l.dist,...l.tiles])&&(i=l,n()),o(i)}}catch{n(),o(null)}}}catch{n(),o(null)}});return{read(){return Promise.race([r,new Promise(o=>setTimeout(o,75))])},save(o,a){if(!t||i){n();return}try{let c=o.roads.flatMap(u=>u.wetZones.map(d=>d.tile.data)),{ys:l,dist:h}=a,f={stamp:s,ys:l,dist:h,tiles:c,sum:ag([l,h,...c])};t.transaction(qa,"readwrite").objectStore(qa).put(f,og)}catch{}finally{n()}}}}function cg(s,t,e){if(!s.ctx)return t(1),async()=>{};let i=Object.keys(s.files).filter(h=>!["Afterburn","Riviera","Slipstream"].includes(h)),n=0,r=!1,o=Promise.all(i.map(h=>s.read(h).then(()=>{r||t(++n/i.length)})));s.prepareEffects();let a=(h,f)=>{let u;return Promise.race([h,new Promise(d=>{u=setTimeout(d,f)})]).finally(()=>clearTimeout(u))},c=a(e,2200).then(()=>s.read("Slipstream")),l=a(o,16e3);return async()=>{await Promise.all([l,a(c,1500)]),r=!0,t(1)}}function hg(s){s.renderer.extensions.has("KHR_parallel_shader_compile")&&s.renderer.compile(s.scene,s.camera)}async function fg(s,t,e){let{renderer:i,scene:n,camera:r}=s,o=i.compileAsync(n,r);if(await Promise.all([t(i),o]),e(.86,"Preparing lighting"),s.quality){let a=s.roadWater.target,c=s.quality===2?672:448;a.setSize(c,c*9/16),i.initRenderTarget(a)}e(.93,"Preparing the grid")}function ug(){let s=['900 56px "Barlow Condensed"','italic 900 82px "Barlow Condensed"',"700 18px Barlow","900 25px Barlow","500 16px Barlow",'700 20px "Barlow Condensed"'],t,e=Promise.allSettled(s.map(i=>document.fonts.load(i)));return Promise.race([e,new Promise(i=>{t=setTimeout(i,6e3)})]).finally(()=>clearTimeout(t))}async function dg(s){let t=s.getContext(),e=t.fenceSync(t.SYNC_GPU_COMMANDS_COMPLETE,0);if(!e)return;t.flush();let i=performance.now()+2600;try{for(;performance.now()<i&&t.clientWaitSync(e,0,0)===t.TIMEOUT_EXPIRED;)await new Promise(requestAnimationFrame)}finally{t.deleteSync(e)}}function pg(s){let t=s.fx,e=[];for(let a of[t?.smoke,t?.spray,t?.spray?.grain,t?.spray?.fans,t?.spray?.fans?.grain,t?.spray?.lens,t?.spray?.ripples]){let c=a?.geo;c?.isInstancedBufferGeometry&&c.instanceCount===0&&(c.instanceCount=1,e.push(c))}let i=t?.treads?.geo,n=t?.sparks?.geo,r=i?.drawRange.count===0,o=n?.drawRange.count===0;r&&i.setDrawRange(0,3),o&&n.setDrawRange(0,2);try{if(s.render(0,{phase:"race",snap:!0,motion:!1}),s.quality){let a=s.course.main,c=a.wetZones[0];c&&s.roadWater.update({phase:"race",snap:!0},{path:0,s:c.from,lat:0})}s.render(.01,{phase:"grid",snap:!0})}finally{for(let a of e)a.instanceCount=0;r&&i.setDrawRange(0,0),o&&n.setDrawRange(0,0)}}var{sin:Qa,cos:Md,min:Co,max:Xa,abs:Ya,hypot:mg}=Math,Rr=["Slipstream","Riviera","Afterburn"],BA={3:[.109,.71],2:[1.076,.702],1:[2.018,.735],0:[3.032,.943],lap2:[4.727,1.27],lap3:[6.752,1.34],lead:[8.931,1.85],fast:[11.5,2.05],win:[14.32,2.18],podium:[17.22,1.639],done:[19.248,1.67]},Nn=(s,t,e,i=.057)=>s.setTargetAtTime(t,e,i);function Qn(s,t,e=1){let i=s.createGain();return i.gain.value=e,i.connect(t),i}function gg(s){if(Array.isArray(s))return Promise.all(s.map(gg)).then(n=>new Blob(n).arrayBuffer());if(!s.startsWith("data:"))return fetch(s,{priority:s.includes("Slipstream")?"low":"auto"}).then(n=>{if(!n.ok)throw Error("Audio unavailable "+n.status);return n.arrayBuffer()});let t=s.slice(s.indexOf(",")+1);if(Uint8Array.fromBase64)return Promise.resolve(Uint8Array.fromBase64(t).buffer);let e=atob(t),i=new Uint8Array(e.length);for(let n=0;n<e.length;n++)i[n]=e.charCodeAt(n);return Promise.resolve(i.buffer)}function VA(s){let t=s.sampleRate,e=s.createBuffer(1,Math.ceil(t*.41),t),i=e.getChannelData(0),n=0,r=33;for(let o=0;o<i.length;o++){let a=o/t;r=Math.imul(1664525,r)+1013904223>>>0,n+=.14*(r/2147483648-1-n);let c=l=>l<0?0:(1-Math.exp(-700*l))*Math.exp(-19*l)*(.46*Qa(327*l+3.2*(1-Math.exp(-73*l)))+.19*Qa(542*l)+n*.95);i[o]=c(a)+.6*c(a-.037)}return e}var Fh=class{constructor(t,e,i){i&&new Audio().canPlayType('audio/ogg; codecs="opus"')&&(this.opening=i),this.options=e,this.files=t,this.buffers={},this.waiting={},this.lastBoost=new Float64Array(5).fill(-10),this.drivers=[],this.musicId=0,this.song=null,this.armed=!1,this.talking=-2;let n=window.AudioContext||window.webkitAudioContext;if(!n)return;let r=this.ctx=new n({latencyHint:"interactive",sampleRate:44100}),o=r.createDynamicsCompressor();o.threshold.value=-10,o.knee.value=9,o.ratio.value=5,o.attack.value=.003,o.release.value=.176,o.connect(r.destination),this.finalMix=o,this.out=Qn(r,o),this.music=Qn(r,this.out,0),this.sfx=Qn(r,this.out),this.voices=Qn(r,this.sfx),this.field=Qn(r,this.sfx,0),this.environment=Qn(r,this.field),this.echo=Qn(r,this.field,0);let a=r.createDelay(.28),c=r.createBiquadFilter(),l=Qn(r,a,.39);a.delayTime.value=.107,c.type="lowpass",c.frequency.value=3550,this.environment.connect(a),a.connect(c),c.connect(l),c.connect(this.echo),this.settings()}settings(){if(!this.ctx)return;let t=this.ctx.currentTime,e=this.options;Nn(this.out.gain,e.mute?0:.867,t,.021),Nn(this.sfx.gain,e.sfx/85,t,.03)}async read(t){if(this.buffers[t])return this.buffers[t];if(this.waiting[t])return this.waiting[t];let e=async()=>{let i=this.files[t],n=t==="Slipstream"&&this.opening;for(let r=0;r<2;r++)try{let o=await this.ctx.decodeAudioData(await gg(!r&&n?n:i));return this.buffers[t]=o,this.armed&&this.loops&&this.restoreLoop(t),o}catch(o){if(r||i.startsWith("data:"))return console.warn("Could not decode",t,o.message),null;n||await new Promise(a=>setTimeout(a,160))}};return this.waiting[t]=e(),this.waiting[t]}async load(){if(!this.ctx)return;let t=Object.keys(this.files).filter(e=>!Rr.includes(e));await Promise.all(t.map(e=>this.read(e))),this.read(Rr[0])}prepareEffects(){if(!this.ctx||this.buffers.air)return;let t=this.ctx.createBuffer(2,2*this.ctx.sampleRate,this.ctx.sampleRate);for(let e=0;e<2;e++){let i=t.getChannelData(e),n=0,r=0;for(let o=0;o<i.length;o++){let a=Math.random()*2-1;n+=(a-n)*.038,r+=(a-r)*.26,i[o]=r-n}}this.buffers.air=t,this.buffers.suspension=VA(this.ctx)}restoreLoop(t){["spray","falls","slide","road","grit","stands"].includes(t)&&!this.loops[t]&&(this.loops[t]=this.voice(t,0,1,0,0,!0,this.environment,["spray","falls"].includes(t)?0:null));for(let e of this.race?.grid||[]){let i=this.drivers[e.idx];i&&(t===e.spec.engine&&!i.engine&&(i.engine=this.voice(t,0,.41,0,0,!0,this.environment,0)),t==="idle"&&!i.idle&&(i.idle=this.voice(t,0,.86,0,0,!0,this.environment,0)))}}arm(){if(this.ctx&&(this.ctx.state!=="running"&&this.ctx.resume().catch(()=>{}),!this.armed)){this.armed=!0,this.loops={},this.prepareEffects(),this.loops.air=this.voice("air",0,1,0,0,!0,this.environment);for(let t of["spray","falls"])this.loops[t]=this.voice(t,0,1,0,0,!0,this.environment,0);for(let t of["slide","road","grit","stands"])this.loops[t]=this.voice(t,0,1,0,0,!0,this.environment);this.race?this.reset(this.race):this.selectSong(this.musicId)}}hide(){this.ctx?.state==="running"&&this.ctx.suspend().catch(()=>{})}async selectSong(t){if(this.musicId=t,!this.ctx||!this.armed||this.song?.index===t||!await this.read(Rr[t])||this.musicId!==t||this.song?.index===t)return;let i=this.ctx.currentTime;if(this.song){let{gain:r,source:o,index:a}=this.song;Nn(r.gain,0,i,.526),o.stop(i+2.55),a!==0&&(delete this.buffers[Rr[a]],delete this.waiting[Rr[a]])}let n=this.song=this.voice(Rr[t],0,1,0,0,!0,this.music);n.index=t,Nn(n.gain.gain,.92,i,.478)}voice(t,e=1,i=1,n=0,r=0,o=!1,a=this.sfx,c=null){let l=this.buffers[t],h=this.ctx;if(!l||!h)return null;let f=h.createBufferSource();f.loop=o,f.buffer=l,f.playbackRate.value=i;let u=Qn(h,a,e),d;if(c!==null&&h.createStereoPanner?(d=h.createStereoPanner(),d.pan.value=ut(c,-1,1),f.connect(d),d.connect(u)):f.connect(u),r>0){let p=Co(l.duration-n,r)/i,x=h.currentTime;u.gain.setValueAtTime(e,x+Xa(.003,p-.068)),u.gain.linearRampToValueAtTime(0,x+p),f.start(x,n,r)}else f.start(0,n);return f.onended=()=>{f.disconnect(),u.disconnect(),d?.disconnect()},{gain:u,source:f,panner:d}}halt(t,e=.026){if(!t||!this.ctx)return;let i=this.ctx.currentTime;t.gain.gain.cancelScheduledValues(i),Nn(t.gain.gain,0,i,e);try{t.source.stop(i+.011+e*5)}catch{}}modulate(t,e,i,n=0,r=.048){if(!t)return;let o=this.ctx.currentTime;Nn(t.gain.gain,e,o,r),Nn(t.source.playbackRate,i,o,.029),t.panner&&Nn(t.panner.pan,ut(n,-.98,.98),o,.047)}reset(t){if(this.race=t,this.lastBoost.fill(-10),!(!this.ctx||!this.armed)){for(let e of this.drivers)this.halt(e.engine),this.halt(e.idle);this.drivers=t.grid.map(e=>({engine:this.voice(e.spec.engine,0,.41,Math.random()*.45,0,!0,this.environment,0),idle:this.voice("idle",0,.86,Math.random()*.68,0,!0,this.environment,0),distance:0})),this.halt(this.cheers,.08),this.halt(this.announcement),this.halt(this.braking),this.halt(this.slide),this.halt(this.reving),this.selectSong(0),this.lastLead=-22,this.lastSkid=-20,this.stopping=!1,this.talking=-2,this.fast=0,this.lastScrape=-22,this.lastWater=-1,this.back=!1,this.dunk=-1}}tell(t,e=!1){if(!this.ctx||!this.options.voice)return;let i=this.ctx.currentTime;if(!e&&this.talking>i)return;this.halt(this.announcement,.009);let[n,r]=BA[t];this.talking=i+r,this.announcement=this.voice("Announcer",1.05,1,n,r,!1,this.voices)}beep(t,e,i,n,r="sine",o=0){let a=this.ctx;if(!a)return;let c=a.currentTime+o,l=a.createOscillator(),h=Qn(a,this.sfx,0);l.type=r,l.frequency.setValueAtTime(t,c),l.frequency.exponentialRampToValueAtTime(e,c+i),h.gain.setValueAtTime(0,c),h.gain.linearRampToValueAtTime(n,c+.004),h.gain.exponentialRampToValueAtTime(1e-4,c+i),l.connect(h),l.start(c),l.stop(c+i+.01),l.onended=()=>{l.disconnect(),h.disconnect()}}green(){this.armed&&(this.tell(0,!0),this.beep(1291,1380,.642,.193),this.voice("Turbo",.374,1.16,6.743,1.719))}ui(t="select"){if(this.armed){if(t==="hover"){this.beep(1500,910,.053,.061,"triangle");return}t==="choose"?(this.voice("Turbo",.59,1.379,.05,.392),this.beep(294,165,.23,.117)):t==="back"?(this.beep(640,338,.188,.136,"triangle"),this.beep(139,88,.164,.123)):t==="start"?(this.beep(731,1088,.131,.097),this.beep(147,73,.257,.21),this.voice("Turbo",.45,1.24,1.5,.507)):t==="warn"?this.beep(854,853,.143,.078):(this.beep(860,987,.086,.104,"triangle"),this.beep(237,116,.155,.151))}}rev(t){this.halt(this.reving),this.reving=this.voice("Rev",.635,t.pitch,0,2.77)}event(t,e){if(!this.ctx)return;let i=t.car,n=i.isPlayer||t.other?.isPlayer,r=e.player,o=this.ctx.currentTime,a=n?1:.31/(1+mg(i.x-r.x,i.z-r.z)*.058),c=r.lookingBack??this.back?-1:1,l=c*ut(((i.x-r.x)*Md(r.dir)+(i.z-r.z)*Qa(r.dir))*.115,-.78,.78),h=(...f)=>this.voice(...f,!1,this.environment,l);if(t.type==="splash"&&this.armed&&a>.091&&(n||o>this.lastWater+.127)){let f=n?c*ut(t.side*.79+t.slip*.31,-.92,.92):l,u=a*(.13+1.12*t.strength),d=1.08-.31*t.depth+.18*Se(Ya(t.v)/76)-.09*Ya(t.slip);this.voice("puddle",u,d,t.strength>.42?.75:0,.54+.17*t.strength,!1,this.environment,f),this.lastWater=o}if(this.armed&&a>.066){if(t.type==="takeoff"&&h("suspension",a*.193,1.84,0,.157),t.type==="land"){let f=i.spec.mass/1500;h("suspension",a*Co(1.16,.23+.112*t.strength)*f,1.09/f,0,.398),h("grit",a*Co(.38,.045*t.strength),1.32,.18,.19)}t.type==="lipHit"&&h("Impacts",a*.89,.81,1.73,.86),t.type==="sea"&&(h("puddle",a*1.24,.56,.75,.74),h("suspension",a*.815,.66,0,.403),h("falls",a*.64,.78,.36,.88),n&&(this.dunk=o+.93))}if(t.type==="contact"||t.type==="wall"){let f=t.strength>13,u=t.strength<4.58;a>.066&&h("Impacts",a*(u?.523:f?1.003:.819),.905+Math.random()*.193,u?.054:f?7.56:1.73,u?.95:1.69),n&&t.type==="wall"&&o>this.lastScrape+.89&&(this.lastScrape=o,h("Scrape",.44,.916+Math.random()*.27,.014,f?2.39:.71))}if(t.type==="shift"&&a>.12&&h("Turbo",a*(i.spec.engine==="Rumble"?.145:.219),.807+Math.random()*.388,[3.439,5.11,11.06,1.535][i.gear%4],.574),t.type==="boost"&&a>.089&&o-this.lastBoost[i.idx]>.5&&(h("Turbo",a*.674,1,6.767,3.64),this.lastBoost[i.idx]=o),!!n)switch(t.type){case"lever":h("Lever",.58,1.092,0,.98);break;case"cut":this.beep(949,1782,.252,.093);break;case"pass":h("Impacts",.507,1.423,4.09,1.529),t.rank===1&&t.time>12&&o-this.lastLead>24&&(this.tell("lead"),this.lastLead=o);break;case"lap":this.tell("lap"+t.lap,!0),this.selectSong(t.lap-1),this.beep(1102,1257,.42,.121),this.fast=i.lapTimes.length>1&&t.split===Co(...i.lapTimes)?o+1.73:0;break;case"finish":this.tell(r.position===1?"win":r.position<4?"podium":"done",!0),this.fast=0,this.cheers=this.voice("stands",.67,1.075,.34,4.42),this.beep(1028,1548,.64,.095),this.beep(1548,2056,.86,.072,"sine",.14);break;case"recover":this.ui("back");break}}update(t,e,i,n){let r=this.ctx;if(!r||!this.armed||!this.loops)return;let o=r.currentTime,a=e.phase,c=e.paused;this.back=!!e.back;let l=a==="roll"||a==="finish",h=a==="race"||l,f=a==="grid";this.fast&&o>=this.fast&&(h&&!c&&this.tell("fast"),this.fast=0);let u=t.player,d=Ya(u.v),p=Se(d/86),x=a==="finish"?.514:a==="roll"?.62:c?.132:h?.538:.327;Nn(this.music.gain,(o<this.dunk?.43:1)*x*this.options.music/53*(o<this.talking?.435:1),o,.118),Nn(this.field.gain,c?0:l?a==="roll"?.66:.365:h?1:f?.77:.052,o,c?.045:.14);let m=!u.track.path&&t.course.inside(u.s,"tunnel");Nn(this.echo.gain,m?.467:0,o,.118);let g=0,y=0,A=0;if(h&&this.song&&this.song.index===u.lap-1&&u.lap<3&&u.s>t.course.L*.76&&u.entered){let k=Rr[u.lap];this.waiting[k]||this.read(k)}for(let k of t.grid){let z=this.drivers[k.idx];if(!z)continue;let Z=k.isPlayer,V=k.x-u.x,O=k.z-u.z,G=mg(V,O),ct=z.distance>0?(z.distance-G)/Xa(i,.003):0;z.distance=G;let ot=(k.flight?.water?.035:k.flight?.fall?.44:1)*(Z?1:.391/(1+G*.048+G*G*.00108)),gt=Z?0:(V*Md(u.dir)+O*Qa(u.dir))/Xa(G,4);e.back&&(gt*=-1);let Wt=k.spec.pitch*ut(1+ct/338,.817,1.242),qt=k.rpm,et=k.gas;h||(qt=.13+.016*Md(o*3.9+k.seed));let ft=((k.spec.engine==="Rumble"?.405:k.spec.engine==="Charge"?.259:.314)+qt*(k.spec.engine==="Charge"?1.014:1.158))*Wt,Rt=W(.11,.63,qt),At=(.423+.425*et+.101*Number(k.boost))*(k.shift>0?.57:1),Tt=(1-Rt*.86)*(.441+.057*et);this.modulate(z.engine,ot*Rt*At*.737,ft,gt,.032),this.modulate(z.idle,ot*Tt,(.67+1.648*qt)*Wt,gt),Z||(g=Xa(g,(k.skid||0)*ot)),!Z&&k.hiss*ot>y&&(y=k.hiss*ot,A=gt)}let _=h?W(22,88,d)*(1-u.draft*.4):0,M=!!u.flight,b=M&&!u.flight.water?.117+.086*p:0;this.modulate(this.loops.air,_*(u.boost?.219:.134)+b,.68+.44*p+(M?.155:0),0,.072);let S=u.kerb*(.15+.08*Qa(u.total*1.797))*W(3,20,d),T=u.track.path===1&&!u.merge?1:u.off,w=h?Xa((u.skid||0)*(1-u.wet*.57),u.burn,.939*g):0;this.modulate(this.loops.slide,w*.447,.77+.497*p),this.modulate(this.loops.road,h&&!M?(.067+.315*p+S)*W(0,17,d)*(1-.48*u.wet):0,.655+.612*p);let v=M?0:u.hiss,E=v>y?u.waterBias*.78*(e.back?-1:1):A;this.modulate(this.loops.spray,h?Co(.84,v+y*.76):0,.71+.47*p+.14*Ya(u.slip)-.09*u.pool,E,.033);let D=0,P=0;if(h){for(let k of t.course.roads[u.track.path].wetZones)if(!(!k.jets||u.track.s<k.from-86||u.track.s>k.to+86))for(let[z,Z]of k.jets){let V=(1-W(4,k.falls?88:43,Ya(u.track.s-z)))*(k.falls?.56:k.sea?.368:.218);V>D&&(D=V,P=Z)}}this.modulate(this.loops.falls,D,D>.39?.848:1.062,P*(e.back?-.53:.53),.12),this.modulate(this.loops.grit,h?T*W(2,37,d)*.556+S*.81:0,.69+.512*p);let I=1-W(24,186,Co(u.s,t.course.L-u.s));this.modulate(this.loops.stands,(f?.131:.357+(u.lap===3&&!u.finish?.18:0))*I,1+.026*p),h&&!c&&((w>.49||u.burn>.57)&&o-this.lastSkid>2.1&&(this.lastSkid=o,this.halt(this.slide),this.slide=this.voice("Drift",.415,.863+Math.random()*.272,.065,0,!1,this.environment)),this.slide&&w<.206&&(this.halt(this.slide,.084),this.slide=null),!M&&u.brake>.29&&d>5.6&&!this.stopping&&(this.stopping=!0,this.halt(this.braking),this.braking=this.voice("Braking",.343+p*.215,1.157-.213*p,.018,0,!1,this.environment)),(M||u.brake<.152||d<2)&&(this.stopping&&this.halt(this.braking,.083),this.stopping=!1,this.braking=null))}};var{PI:Za,abs:yE,cos:wd,sin:bd,min:xg,max:vE,round:_E,hypot:AE}=Math,ja=Za*2,vg="#0b1321",Sd="#fafcf4",zh="#d8ff32",Td="#43eed5",Ir=(s,t,e,i,n,r,o,a)=>{s.beginPath(),s.arc(t,e,i,n,r),s.strokeStyle=o,s.lineWidth=a,s.stroke()};function yg(s,t,e,i,n){s.save(),s.translate(t,e),s.scale(i,i),s.fillStyle=n,s.strokeStyle=vg,s.lineWidth=1.65,s.beginPath(),s.moveTo(0,-11),s.lineTo(8,7),s.lineTo(0,4),s.lineTo(-8,7),s.closePath(),s.fill(),s.stroke(),s.restore()}var Bh=class{constructor(t,e,i){this.course=t,this.m=e.getContext("2d"),this.d=i.getContext("2d"),this.timer=0,this.paths=[],this.wet=[];for(let c of t.roads){let h=[];for(let f=0;f<c.N;f+=32){let u=new Path2D,d=c.get(f),p=c.get(xg(c.N,f+16));u.moveTo(d.x,d.z);for(let x=2;x<=32;x+=2){let m=c.get(f+x);if(u.lineTo(m.x,m.z),f+x>=c.N)break}h.push({x:p.x,z:p.z,path:u})}this.paths.push(h);for(let f of c.wetZones){let{from:u,to:d}=f,p=new Path2D,x=c.sample(u+4),m=c.sample((u+d)*.5);p.moveTo(x.x,x.z);for(let g=u+8;g<d-4;g+=4){let y=c.sample(g);p.lineTo(y.x,y.z)}this.wet.push({path:p,x:m.x,z:m.z,r:(d-u)*.5,width:c.id?2.68:3.9})}}this.background=document.createElement("canvas"),this.background.width=i.width,this.background.height=i.height;let n=this.background.getContext("2d");n.scale(2,2),n.translate(137.5,135);let r=n.createRadialGradient(0,0,25,0,0,130);r.addColorStop(0,"#060e1bac"),r.addColorStop(.67,"#08111a86"),r.addColorStop(.82,"#07102271"),r.addColorStop(1,"#070f1900"),n.fillStyle=r,n.fillRect(-137,-135,275,270);let o=this.from=Za*.815,a=this.span=Za*1.371;Ir(n,0,0,103,o,o+a,"#0a121e6e",13),Ir(n,0,0,103,o,o+a,"#dde3ea6f",9),Ir(n,0,0,111,o+a*.849,o+a,"#ff583b",3);for(let c=0;c<51;c++){let l=o+a*c/50,h=c%5===0?8:3,f=95;n.strokeStyle=c>=43?"#ff603e":c%5===0?Sd:"#b8c3d1",n.lineWidth=c%5===0?2:1,n.beginPath(),n.moveTo(wd(l)*f,bd(l)*f),n.lineTo(wd(l)*(f-h),bd(l)*(f-h)),n.stroke()}}dial(t,e){let i=this.d;i.clearRect(0,0,550,540),i.drawImage(this.background,0,0),i.save(),i.scale(2,2),i.translate(137.5,135);let n=this.from,r=this.span*.856,o=this.span*Se(e);Ir(i,0,0,103,n,n+xg(r,o),t.boost?Td:Sd,9),o>r&&Ir(i,0,0,103,n+r,n+o,"#ff532f",9);let a=n+o;i.rotate(a),i.fillStyle=o>r?"#ff532f":zh,i.fillRect(85,-2,27,4),i.restore()}minimap(t){let e=this.m,i=t.player;e.clearRect(0,0,448,448),e.save(),e.scale(2,2),e.translate(112,112),e.beginPath(),e.arc(0,0,109,0,ja),e.clip();let n=e.createRadialGradient(0,22,21,0,0,118);n.addColorStop(0,"#0a121ec3"),n.addColorStop(.78,"#0a1423ac"),n.addColorStop(1,"#05101c73"),e.fillStyle=n,e.fillRect(-112,-112,224,224);let r=30,o=Q(.718,.438,W(10,79,i.v)),a=bd(i.dir),c=wd(i.dir),l=(d,p)=>[((d-i.x)*c+(p-i.z)*a)*o,((p-i.z)*c-(d-i.x)*a)*o+r];e.save(),e.translate(0,r),e.rotate(-i.dir),e.scale(o,o),e.translate(-i.x,-i.z);let h=(162/o+48)**2;e.lineJoin="round",e.lineCap="round";let f=this.paths.map(d=>d.filter(p=>(p.x-i.x)**2+(p.z-i.z)**2<h));for(let d of[0,1])for(let p=0;p<f.length;p++){e.strokeStyle=d?p===0?"#ecf0f2":this.course.roads[p].bay?"#ffad3d":Td:"#070e19",e.lineWidth=((d?7.75:11.3)-(p===0?0:2))/o;for(let x of f[p])e.stroke(x.path)}e.strokeStyle="#137dd4";for(let d of this.wet)(d.x-i.x)**2+(d.z-i.z)**2>(160/o+d.r)**2||(e.lineWidth=d.width/o,e.stroke(d.path));for(let d of this.course.roads)for(let p of d.gaps||[]){let x=d.list[p.first];if((x.x-i.x)**2+(x.z-i.z)**2>h)continue;let m=(g,y,A,_)=>{e.beginPath(),e.strokeStyle=A,e.lineWidth=_/o;for(let M=g;M<y;M+=3){let b=d.sample(M);e.lineTo(b.x,b.z)}e.stroke()};m(p.padStart,p.padEnd,"#2dffcc",4),m(p.lip,p.end,"#ffad27",8)}let u=this.course.main.list[0];for(let d of this.course.roads)for(let p of d.crests||[]){let x=d.list[p.first];if(!((x.x-i.x)**2+(x.z-i.z)**2>h)){e.beginPath(),e.lineWidth=5/o,e.strokeStyle="#ff6143";for(let m=p.start;m<=p.lip;m+=2){let g=d.sample(m);e.lineTo(g.x,g.z)}e.stroke()}}for(let d of ms){let p=this.course.main.sample(d.s,d.x);(p.x-i.x)**2+(p.z-i.z)**2>h||(e.fillStyle=zh,e.beginPath(),e.arc(p.x,p.z,3/o,0,ja),e.fill())}e.save(),e.translate(u.x,u.z),e.rotate(u.yaw),e.scale(1/o,1/o);for(let d=0;d<6;d++)for(let p=0;p<2;p++)e.fillStyle=(d+p)%2?vg:Sd,e.fillRect((d-3)*3.8,p*3.8-3.8,3.83,3.83);e.restore(),e.restore();for(let d of t.grid){if(d.isPlayer||d.finish)continue;let[p,x]=l(d.x,d.z);if(d.remoteDriver){e.save(),e.translate(p,x),e.rotate(d.yaw-i.dir),yg(e,0,0,1.06,Td),e.restore();continue}e.beginPath(),e.arc(p,x,5.16,0,ja),e.fillStyle=d.spec.hud,e.strokeStyle="#09101c",e.lineWidth=1.64,e.fill(),e.stroke()}e.save(),e.translate(0,r),e.rotate(i.yaw-i.dir),yg(e,0,0,1.23,zh),e.restore(),Ir(e,0,0,108,0,ja,"#e7eef43b",1.45),Ir(e,0,0,107,-Za*.5,-Za*.5+ja*(i.entered?i.s/this.course.L:.001),zh,2.68),e.restore()}update(t,e,i){this.timer-=e,this.dial(t.player,i),(this.timer<=0||!e)&&(this.timer=.044,this.minimap(t))}};var HA={sound:"M3 9h4l5-5v16l-5-5H3z M16 8q3.7 4 0 8m3-11q6.1 7 0 14",mute:"M3 9h4l5-5v16l-5-5H3z M16 9l6 6m0-6-6 6",settings:"M10 2h4l.7 2.5 2 .98L19.4 5l2 3.6-1.76 1.9v3l1.76 2-2 3.5-2.75-.5-1.95 1.1L14 22h-4l-.7-2.4-2-1.1-2.7.5-2-3.5 1.8-2v-3L2.6 8.6 4.7 5l2.6.48 2-.98z M15.4 12a3.4 3.4 0 1 1-6.8 0 3.4 3.4 0 1 1 6.8 0",controls:"M7.3 5.1h9.4c2 0 3.2 1.2 3.7 3.2l2 8.4c.61 3.4-2.02 4.2-4.32 1.8L15.5 16h-7l-2.62 2.5c-2.4 2.25-4.88 1.4-4.19-1.9l1.9-8.3q.7-3.2 3.71-3.2 M5.7 10.7h4.4M7.9 8.5v4.4M15 11.6h.15M17.7 9.1h.15",full:"M3 9V3h6 M15 3h6v6 M21 15v6h-6M9 21H3v-6",flag:"M4 22V3M4 4c5-4.1 10 3.7 16 0v11c-6 3.7-11-4.1-16 0 M4 9c5-4.1 10 3.7 16 0 M10 4v11m5-10v10",level:"M3 19v-4h3v4zm7 0v-9h3v9zm7 0V5h3v14z",down:"M6 9l6 6 6-6",left:"M15.5 4 7.5 12l8 8",right:"M8.5 4l8 8-8 8",fast:"M3 4l8 8-8 8M13 4l8 8-8 8",check:"M3 12l6 6L21 5",tach:"M3.5 18a10 10 0 1 1 17 0H3.5zM12 14l5-6",camera:"M2 7.7h5L9 4h6l2 3.7h5v12H2zM16 13a4 4 0 1 1-8 0 4 4 0 1 1 8 0",orbit:"M18 7.2c6 2.2 6 7.4 0 9.6-6.4 2.4-16 .6-16-4.8 0-2.8 4.1-5.8 10.8-5.8m-2.6-3 3.1 3-3.1 3",back:"M9 4l-7 7 7 7M2 11h12q7 0 7 9",pause:"M7 4h2v16H7zm8 0h2v16h-2z",pin:"M12 22C9 18 4 14 4 9a8 8 0 1 1 16 0c0 5-5 9-8 13zM15 9a3 3 0 1 1-6 0 3 3 0 1 1 6 0",bolt:"M13 1 4 14h7l-1 9 10-14h-7z",turn:"M6 21v-9q0-4 4-4h10M14 2l6 6-6 6",slight:"M6 21v-5l13-13M9.8 3H19v9",hairpin:"M4 21V9a7 7 0 0 1 14 0v11M12.5 14l5.5 6 5-6",warn:"M12 3 1 21h22L12 3zM12 10v4m0 3v.15",brake:"M4 3h16v18H4zM9 8v8m6-8v8",close:"M5 5l14 14M19 5 5 19",restart:"M3 4v6h6M3 10a9.3 9.3 0 1 1 1.1 7"};function Ed(s){let t=["fast","turn","hairpin","left","right","slight"].includes(s)?2.92:1.84;return'<svg viewBox="0 0 24 24" aria-hidden="true" fill="'+(s==="bolt"||s==="pause"?"currentColor":"none")+'" stroke="currentColor" stroke-width="'+t+'" stroke-linecap="round" stroke-linejoin="round"><path d="'+HA[s]+'"/></svg>'}function _g(){for(let s of document.querySelectorAll("[data-icon]"))s.innerHTML=Ed(s.dataset.icon)}var{min:Cd,max:Ag,round:Dd,abs:Ja,ceil:NE,sqrt:UE}=Math,Qt=s=>document.getElementById(s),pe=(s,t)=>{let e=Qt(s);e.textContent!==String(t)&&(e.textContent=t)},Mg=s=>String(s).padStart(2,"0"),wg=s=>s.name+" "+s.badge,bn=(s,t=0)=>Number(s).toFixed(t),GA=["Assisted steering and braking. Slower rivals.","Light steering assist. You control the brakes.","Minimal assist. Rivals take more risks."],Vh=class{constructor(t,e,i){this.race=t,this.p=e,this.audio=i,this.course=t.course,this.game=Qt("game"),_g(),this.gauges=new Bh(this.course,Qt("map"),Qt("dial")),Qt("choices").innerHTML=xi.map(n=>'<button class="choice" data-act="preview" data-id="'+n.id+'" style="--tint:'+n.hud+'"><i></i><span><b>'+n.name+" </b>"+n.badge+"</span></button>").join(""),this.settings(),this.reset()}bindings(t=this.input){if(!t)return;this.input=t;let e=t.device==="pad",i=o=>t.label(o),n=(o,a)=>{document.querySelector(o+" kbd").textContent=a};n("#launch [data-act=start]",e?"A":i("gas")),n("#launch [data-act=garage]",e?"Y":"G"),n("#online-btn",e?"X":"O"),Qt("online-btn").querySelector("kbd").hidden=!e&&["gas","sound","full"].some(o=>t.config.keys[o].includes("KeyO")),n("#boost-label",i("nitro")),n("#wrong",i("reset")),n("#pause-recover",i("reset")),n("#skip-film",e?"A":i("skip")),n("[data-act=again].primary",e?"A":"R");let r=this.game.classList.contains("duel")?"Race menu":"Pause";Qt("pause-btn").title=r+" (Esc / "+i("pause")+")",Qt("pause-btn").setAttribute("aria-label",r),Qt("sound-button").title=(this.p.mute?"Unmute":"Mute")+" ("+i("sound")+")",document.querySelector(".full").title="Full screen ("+i("full")+")",document.querySelector("#top [data-act=controls]").title=e?"Controls (View)":"Controls (H)"}setPhase(t){this.game.dataset.phase=t,this.game.classList.remove("boost","photo"),Qt("flash").style.opacity=0,Qt("toast").hidden=!0}padNotice(){Qt("pad-loss").hidden=!this.input?.lostPad}modal(t){!t&&this.input&&(this.input.lostPad=!1),this.padNotice(),Qt("modal").hidden=!t,Qt("modal").classList.toggle("editing",t==="controls");for(let e of["pause","settings","controls","online"])Qt(e).hidden=e!==t;t&&(Qt("panel").scrollTop=0);for(let e of["gate","top","garage","result","hud","flag"])Qt(e).inert=!!t;if(t==="pause"){let e=this.race.player,i=e.track.path?this.course.roads[e.track.path].name:this.course.getZone(e.s);pe("pause-info",i+"   /   Lap "+e.lap+" of 3   /   "+Hn(this.race.time)),Qt("pause-recover").disabled=e.blink>0}t==="settings"&&this.settings()}settings(){let t=this.p,e=this.game.dataset.phase==="race";Qt("difficulty-option").disabled=e,pe("difficulty-hint",e?"Difficulty can be changed on the grid.":GA[t.level]),pe("level",Pn[t.level]),pe("difficulty",Pn[t.level]),pe("quality",["Performance","Balanced","High"][t.quality]),pe("motion",t.motion?"On":"Off"),pe("voice",t.voice?"On":"Off"),pe("ghost-mode",["Off","Car + delta","Delta only"][t.ghost]),Qt("ghost-note").hidden=!t.ghost,Qt("film-option").disabled=!t.motion,pe("film-mode",t.motion&&t.broadcast?"Broadcast":"Tracking"),pe("unit",t.miles?"MPH":"KM/H"),pe("units",t.miles?"MPH":"KM/H"),pe("distance",bn(this.course.L*(t.miles?621371e-9:.001),2)+(t.miles?" MI":" KM"));for(let i of["music","sfx"])Qt(i).value=t[i],pe(i+"-value",t[i]);Qt("sound-button").innerHTML="<i>"+Ed(t.mute?"mute":"sound")+"</i>",this.bindings(),this.game.classList.toggle("reduced",!t.motion)}speed(t){return Dd(Ja(t)*(this.p.miles?2.23694:3.6))}velocity(t){return this.speed(t)+(this.p.miles?" MPH":" KM/H")}range(t){let e=Ag(0,t);return this.p.miles?Dd(e*3.28084)+" FT":Dd(e)+" M"}preview(t){let e=xi[t];this.game.style.setProperty("--car",e.hud),pe("race-no",Mg(e.number)),pe("race-car",wg(e)),pe("model-index",Mg(t+1)),Qt("model-name").innerHTML=e.name+" <b>"+e.badge+"</b>",pe("model-detail",e.layout+"   \u2022   "+e.drive),pe("power",e.hp),pe("weight",e.mass.toLocaleString("en-US"));let i=[["Top speed",this.velocity(e.max),e.max/100],["Acceleration",bn(e.accel,1)+" m/s\xB2",e.accel/13],["Grip",bn(e.grip/9.81,2)+" g",e.grip/21]];Qt("metrics").innerHTML=i.map(([n,r,o])=>'<div class="metric"><div><span>'+n+"</span><b>"+r+'</b></div><span><b style="width:'+bn(o*100,2)+'%"></b></span></div>').join("");for(let n of Qt("choices").children){let r=+n.dataset.id===t;n.classList.toggle("selected",r),n.setAttribute("aria-pressed",r)}}reset(){this.preview(this.race.selected),this.showUntil=0,this.driftDistance=0,this.clearAt=0,this.impact=0,Qt("banner").hidden=Qt("wrong").hidden=!0,Qt("racers").innerHTML=this.race.grid.map(t=>'<div class="driver '+(t.isPlayer?"me":"")+'" style="--tint:'+t.spec.hud+'"><em></em><i></i>'+t.name+"<small></small></div>").join(""),this.rows=Array.from(Qt("racers").children),pe("bonus",""),this.preferred=0,this.best=1/0,this.list()}toast(t,e=1350){clearTimeout(this.message);let i=Qt("toast");i.textContent=t,i.hidden=!1,this.message=setTimeout(()=>{i.hidden=!0},e)}announce(t,e,i=2.39){pe("banner-text",t),pe("banner-detail",e),Qt("banner").hidden=!1,this.showUntil=this.race.time+i}event(t){if(!t.car.isPlayer&&!t.other?.isPlayer)return;let e=this.race.player;switch(t.type){case"wall":case"contact":this.impact=Se(.091+t.strength*.0157);break;case"cut":this.announce(t.name,t.name===this.course.bay.name?"Coastal route":"Shortcut",1.53);break;case"ring":this.announce("Air ring",t.strength>0?"Nitro  +"+Math.round(t.strength*100)+"%":"Nitro full",1.05);break;case"charge":this.announce(t.side?"Perfect line":"Charge gate",t.strength>0?"Nitro  +"+Math.round(t.strength*100)+"%":"Nitro full",.93);break;case"recover":this.announce("Back on track","Recovery",1.12);break;case"lap":{let i=Cd(this.personal,this.best),n=Number.isFinite(i)?t.split-i:null,r=n===null?"":n<0?"   \u2022   PB  \u2212"+bn(-n,3)+" s":"   \u2022   +"+bn(n,3)+" s";this.announce(t.lap===3?"Final lap":"Lap 2 / 3",Hn(t.split)+r,2.876),this.best=Cd(this.best,t.split);break}case"pass":t.rank===1&&t.time>8&&this.showUntil<t.time&&this.announce("In the lead","P1   /   5",1.475);break}}list(){let t=this.race.player;for(let e of this.race.grid){let i=this.rows[e.idx],n=e.position;+i.dataset.rank!==n&&(i.style.transform="translateY("+(n-1)*1.684+"rem)",i.dataset.rank=n,i.firstElementChild.textContent=n);let r=e.total-t.total,o=e.isPlayer?"":e.finish?"FIN":this.race.go?(r>=0?"+":"\u2212")+this.range(Ja(r)).replace(" ",""):"";i.lastElementChild.textContent!==o&&(i.lastElementChild.textContent=o)}}update(t,e){let i=this.race,n=i.player,r=i.time,o=t.phase==="race";this.impact>0&&(this.impact=Ag(0,this.impact-e*1.18),Qt("flash").style.opacity=this.impact),r>=this.showUntil&&(Qt("banner").hidden=!0);let a=n.rpm;if(this.gauges.update(i,e,a),Qt("gas-held").hidden=!this.input?.latched,pe("speed",this.speed(n.v)),pe("gear",n.v<-.21?"R":n.gear),Qt("gear").classList.toggle("rev",a>.923),pe("lap",n.lap),pe("rank",n.position),pe("lap-time",Hn(r-n.lapStart)),pe("best-time",Hn(this.best)),pe("district",n.track.path?this.course.roads[n.track.path].name:this.course.getZone(n.s)),Qt("nitrous").style.transform="scaleX("+bn(n.nitro,3)+")",this.game.classList.toggle("boost",n.boost),this.preferred-=e,this.preferred<=0||e===0){this.list(),Qt("wrong").hidden=n.wrong<.746,this.preferred=.074;let x=o&&t.ghost&&r>1.3?i.ghost?.delta(i):null,m=Qt("pace-delta");m.hidden=!Number.isFinite(x),m.hidden||(m.querySelector("b").textContent=(x<-.005?"\u2212":"+")+bn(Ja(x),2)+" s",m.classList.toggle("ahead",x<0))}let c="";Ja(n.slip)>.169&&n.v>6&&(r>this.clearAt&&(this.driftDistance=0),this.driftDistance+=n.v*e,this.clearAt=r+.64),n.boost?c="Nitro":this.clearAt>r&&this.driftDistance>2?c="Drift   +"+this.range(this.driftDistance):n.draft>.37&&(c="Slipstream");let l=this.course.roads[n.track.path],h=n.track.s,f=Pi(l,h),u=this.course.cuts.find(x=>x.gap),d=Vn(l,h);if(n.flight)c=n.flight.fall?"Missed jump":f?.vault?this.range(Math.max(0,h-f.lip))+"  /  "+this.range(f.end-f.lip)+"   \u2022   "+bn(n.flight.age,2)+" s":bn(n.flight.age,2)+" s   \u2022   Airtime";else if(n.landing)c=n.landing.clean?"Clean landing   +14% nitro":"Landed";else if(d&&h<d.lip&&n.v>0)c=d.name+"   \u2022   "+this.range(d.lip-h);else if(f&&h<f.lip&&n.v>0){let x=h>=f.padStart&&h<=f.padEnd&&Ja(n.track.lat)<=f.padWidth,m=this.velocity(f.advice/3.6);c=f.vault?f.name+"   \u2022   "+this.range(f.end-f.lip)+" jump   /   "+m+"+":x&&n.boost?"Boost strip   \xBB   "+m+"+":"Jump   "+this.range(f.lip-h)+"   \u2022   "+m+"+"}else u&&!l.id&&h>u.start-185&&h<u.start+16&&(c="Skyline Run   \u2022   Shortcut  \u2197");let p=this.course.bay;if(!n.finish&&n.v>0&&(!l.id&&h>=p.start-215&&h<p.start+16&&(c="\u2196  Siren Bay   \u2022   Long route"),l===p)){let x=Math.round(100*n.track.grade);c=(h<470?"The drop":h<1060?"Sea arches":h<1510?"Summit climb":h<1960?"Windmill ridge":"Merge right  \u2197")+(Math.abs(x)>=10?"   \u2022   "+(x>0?"+":"")+x+"%":n.boost?"   \u2022   Boost":"")}pe("bonus",c)}finish(t,e){let i=this.race,n=i.player;pe("final-mode",Pn[i.level]),pe("final-time",Hn(n.finish)),pe("result-title",["","1st place","2nd place","3rd place","4th place","5th place"][n.position]),Qt("record").hidden=!t,pe("flag-title",n.position===1?"Victory":Qt("result-title").textContent),pe("flag-time",Hn(n.finish)+(t?"   \u2022   Personal best":"")),pe("record",Number.isFinite(e)?"PB   \u2212"+bn(e-n.finish,3)+" s":"Personal best"),this.atLine=0,pe("flag-place","Porto Lume"),pe("final-place","Porto Lume"),this.margin(),this.lastOrder="",this.classify();let{laps:r,stats:o}=i.result;Qt("splits").innerHTML=r.map((a,c)=>'<div class="'+(a===Cd(...r)?"fast":"")+'">Lap 0'+(c+1)+"<b>"+Hn(a)+"</b></div>").join(""),pe("final-stats",this.velocity(o.speed)+" top   \u2022   "+this.range(o.drift)+" drift   \u2022   "+o.cuts+" shortcuts")}margin(){let t=this.race,e=t.winOrder;if(this.atLine===e.length||(this.atLine=e.length,t.player.position>2||e.length<2))return;let n=e[1].finish-e[0].finish;if(n>.5)return;let o="Photo finish   \u2022   "+(n<.001?"< 0.001":bn(n,3))+" s";pe("flag-place",o),pe("final-place",o)}classify(){let t=this.race,e=t.order.map(i=>i.idx).join();if(e===this.lastOrder){if(this.boardFinal)return;for(let i of t.order){let n=Qt("classification").children[i.position-1].lastElementChild,r=i.finish?Hn(i.finish):"\u2212"+this.range(this.course.L*3-i.total);n.textContent!==r&&(n.textContent=r)}this.boardFinal=t.winOrder.length===5;return}this.lastOrder=e,this.boardFinal=t.winOrder.length===5,Qt("classification").innerHTML=t.order.map(i=>{let n=i.finish?Hn(i.finish):"\u2212"+this.range(this.course.L*3-i.total);return'<div class="'+(i.isPlayer?"me":"")+'"><em>'+i.position+'</em><i style="--tint:'+i.spec.hud+'"></i><b>'+i.name+"</b><small>"+wg(i.spec)+"</small><span>"+n+"</span></div>"}).join("")}};var bg="ABCDEFGHJKLMNPQRSTUVWXYZ23456789";function Lr(s=10){return Array.from(crypto.getRandomValues(new Uint8Array(s)),t=>bg[t&31]).join("")}function qh(s){let t=String(s).trim().split("#race=").at(-1).toUpperCase().replace(/[\s-]/g,"");return t.length===10&&[...t].every(e=>bg.includes(e))?t:""}var Do=9,Gh="bw-tide-v"+Do+"-",WA=Gh+"quick",qA="wss://0.peerjs.com/peerjs?key=peerjs",XA=new RegExp("^"+Gh+"g-[A-Z2-9]{16}$"),Hh="Unable to reach the race service. Check your connection and try again.",Wh=class{constructor(t,e,i,n,r){this.mode=t,this.id=e,this.onStatus=i,this.onPair=n,this.onFail=r,this.target=t==="quick"?WA:Gh+"p-"+e,this.retries=0,this.closed=!1,this.pending=[],this.searchUntil=0}open(t=this.mode!=="join"){if(this.closed)return;if(!globalThis.RTCPeerConnection||!globalThis.WebSocket)return this.fail("This browser does not support online racing.");if(this.searchUntil||(this.searchUntil=performance.now()+3e5),performance.now()>=this.searchUntil)return this.fail("Search expired. Try again.");this.host=t,this.stopSignal(),this.remote=t?"":this.target;let e=t?this.target:Gh+"g-"+Lr(16);this.onStatus(this.mode==="quick"?"Looking for a driver\u2026":t?"Creating your room\u2026":"Joining room\u2026"),this.timeout(13e3,Hh);let i;try{let n=qA;this.local=!1,i=this.ws=new WebSocket(n+"&id="+e+"&token="+Lr(22)+"&version=1.5.5")}catch{return this.fail(Hh)}i.onmessage=n=>{if(this.ws!==i||this.closed||typeof n.data!="string"||n.data.length>32768)return;let r;try{r=JSON.parse(n.data)}catch{return}this.receive(r,i).catch(()=>{this.ws===i&&this.fail("Could not connect the two browsers. Try a different network.")})},i.onclose=n=>{this.ws===i&&!this.linked&&this.fail(n.code===1008?"The race service declined this connection. Try later or return to solo.":Hh)},i.onerror=()=>{this.ws===i&&this.fail(Hh)}}timeout(t,e){clearTimeout(this.timer),this.timer=setTimeout(()=>this.fail(e),t)}signal(t,e){this.ws?.readyState===1&&(this.ws.send(JSON.stringify(t==="HEARTBEAT"?{type:t}:{type:t,dst:this.remote,payload:e})),(t==="OFFER"||t==="ANSWER")&&this.afterDescription())}async receive(t,e){if(!t||this.closed||this.linked)return;let{type:i,src:n,payload:r}=t;if(i==="ID-TAKEN"&&this.host&&this.mode==="quick"){this.open(!1);return}if(i==="ID-TAKEN"||i==="ERROR"||i==="INVALID-KEY")return this.fail("Room unavailable. Try again.");if(i==="OPEN"){if(clearInterval(this.beat),this.beat=setInterval(()=>this.signal("HEARTBEAT"),5e3),this.host){this.acceptAfter=performance.now()+(this.mode==="quick"?210:0),this.timeout(this.searchUntil-performance.now(),"Search expired. Try again."),this.onStatus(this.mode==="quick"?"Looking for a driver\u2026":"Room open. Share the code with a friend.",!0);return}if(this.mode==="quick"&&(await new Promise(c=>setTimeout(c,360+Math.random()*150)),this.ws!==e||this.closed))return;this.connectionId="dc_"+Lr(16).toLowerCase();let o=this.makeConnection();this.channel(o.createDataChannel("breakwater",{ordered:!0}));let a=await o.createOffer();if(await o.setLocalDescription(a),this.ws!==e)return;this.signal("OFFER",{sdp:a,type:"data",connectionId:this.connectionId,label:"breakwater",reliable:!0,serialization:"raw"}),this.mode==="quick"&&(this.offerTimer=setTimeout(()=>{this.ws===e&&!this.closed&&!this.linked&&!o.remoteDescription&&this.retry()},2300));return}if(i==="EXPIRE"||i==="LEAVE"&&n===this.remote){if(i==="LEAVE"&&this.pc?.remoteDescription)return;if(this.mode==="quick"){this.retry();return}return this.fail("Room closed or not found. Check the code and try again.")}if(i==="OFFER"&&this.host&&!this.remote&&performance.now()>=this.acceptAfter&&XA.test(n)&&r?.sdp?.type==="offer"){if(typeof r.connectionId!="string"||!/^dc_[a-z0-9]{16}$/.test(r.connectionId))return;this.remote=n,this.connectionId=r.connectionId;let o=this.makeConnection();o.ondatachannel=c=>{this.pc===o?this.channel(c.channel):c.channel.close()},await o.setRemoteDescription(r.sdp);let a=await o.createAnswer();if(await o.setLocalDescription(a),this.ws!==e)return;this.signal("ANSWER",{sdp:a,type:"data",connectionId:this.connectionId})}else{if(!this.pc||n!==this.remote||r?.connectionId!==this.connectionId)return;i==="ANSWER"&&!this.host&&r?.sdp?.type==="answer"?(clearTimeout(this.offerTimer),await this.pc.setRemoteDescription(r.sdp)):i==="CANDIDATE"&&r?.candidate&&this.pending.length<64&&this.pending.push(r.candidate)}if(this.ws===e&&this.pc?.remoteDescription)for(let o of this.pending.splice(0))await this.pc.addIceCandidate(o)}makeConnection(){this.mode==="quick"&&this.host&&this.retries<4?(clearTimeout(this.timer),this.timer=setTimeout(()=>this.retry(),8200)):this.timeout(18500,"No direct connection. Try a different network."),this.onStatus("Connecting drivers\u2026");let t=this.pc=new RTCPeerConnection({iceServers:this.local?[]:[{urls:"stun:stun.l.google.com:19302"}]}),e=[];return t.onicecandidate=({candidate:i})=>{if(!(!i||this.pc!==t)){if(!this.sentDescription){e.push(i);return}this.signal("CANDIDATE",{candidate:i,type:"data",connectionId:this.connectionId})}},this.afterDescription=()=>{this.sentDescription=!0;for(let i of e.splice(0))t.onicecandidate({candidate:i})},t.onconnectionstatechange=()=>{this.pc===t&&["failed","closed"].includes(t.connectionState)&&this.interrupted()},t}channel(t){if(this.closed||this.ch||t.label!=="breakwater"){t.close();return}this.ch=t,t.binaryType="arraybuffer",t.onopen=()=>{this.closed||this.ch!==t||(clearTimeout(this.timer),this.linked=!0,this.stopSignal(),this.onPair(this.host,t))},t.onclose=t.onerror=()=>{this.ch===t&&this.interrupted()}}interrupted(){this.mode==="quick"&&!this.closed&&!this.linked&&this.retries<4?this.retry():this.fail(this.linked?"The other driver disconnected. You can start another race.":"Direct connection failed. Try a hosted private room.")}stopSignal(){clearInterval(this.beat),clearTimeout(this.offerTimer);let t=this.ws;this.ws=null,t&&(t.onmessage=t.onopen=t.onclose=t.onerror=null,t.close())}release(){this.stopSignal(),clearTimeout(this.timer);let t=this.pc,e=this.ch;this.pc=this.ch=null,e&&(e.onopen=e.onmessage=e.onclose=e.onerror=null,e.close()),t?.close(),this.pending=[],this.sentDescription=!1,this.afterDescription=null}retry(){this.release(),this.retries++,this.onStatus("Looking for the next available driver\u2026"),this.timer=setTimeout(()=>this.open(!0),180+Math.random()*Math.min(1200,300*this.retries))}fail(t){this.closed||(this.close(),this.onFail(t))}close(){this.closed=!0,this.release()}};var js=()=>performance.now(),Rd="Private server unavailable. Check your connection or try the latest game link.",YA=new Set(["input","events","ping"]),Xh=class{constructor(t,e,i,n,r){Object.assign(this,{mode:t,id:e,onStatus:i,onPair:n,onFail:r}),this.token=Lr(28),this.host=t==="host",this.outbox=new Map,this.seq=0,this.received=0,this.attempt=0;let o=this;this.ch={readyState:"connecting",get bufferedAmount(){return o.ws?.bufferedAmount||0},send:a=>this.send(a)}}open(){if(!globalThis.WebSocket)return this.fail("This browser does not support private racing.");this.expires=js()+3e5,this.deadline=js()+18e3,this.onStatus(this.host?"Creating your room\u2026":"Joining room\u2026"),this.watch=setInterval(()=>this.check(),500),this.dial()}dial(){if(this.closed)return;let t=new URL("/api/race",location.origin);t.protocol=t.protocol==="https:"?"wss:":"ws:";let e;try{e=this.ws=new WebSocket(t.href)}catch{return this.fail(Rd)}e.binaryType="arraybuffer",this.last=js(),this.registered=!1,e.onopen=()=>{this.ws===e&&e.send(JSON.stringify({op:"enter",v:Do,side:this.mode,room:this.id,token:this.token}))},e.onmessage=i=>{if(!(this.ws!==e||this.closed)){this.last=js();try{this.handle(i.data)}catch{this.fail("Room could not sync. Open the same game link on both devices.")}}},e.onerror=()=>{},e.onclose=()=>{this.ws===e&&this.retry()}}check(){let t=js();if(!this.peer&&this.host&&t>=this.expires)return this.fail("Invite expired. Create a new room.");if(this.deadline&&t>=this.deadline)return this.fail(this.peer?"Could not reconnect to the race. Create a new room.":this.foundService&&!this.host?"Room not found. Check the code and keep the host\u2019s room open.":Rd);if(this.ws){if(t-this.last>(this.registered?10500:6e3))return this.retry();!this.host&&!this.connected&&this.registered&&t-this.probing>1750&&this.retry()}}retry(){this.closed||(this.detach(!1),this.pause(),clearTimeout(this.timer),this.timer=setTimeout(()=>this.dial(),Math.min(1600,220*2**Math.min(3,this.attempt++))+Math.random()*180))}pause(){this.connected=!1,this.reconnecting=!0,this.probing=js(),this.deadline||(this.deadline=js()+17500),this.onStatus(this.peer?"Reconnecting\u2026":this.host?"Restoring private room\u2026":"Finding your friend\u2019s room\u2026")}handle(t){if(t instanceof ArrayBuffer){this.connected&&this.ch.onmessage({data:t});return}let e=JSON.parse(t);if(!Array.isArray(e)){if(e.op==="error")return this.fail({busy:"Room already has two drivers.",version:"Open the same updated game link on both devices.",invalid:"Invalid room code.",expired:"Room expired. Create a new invite."}[e.reason]||Rd);if(e.op==="tick")return;if(e.op==="waiting"){this.sparse=e.sparse===1,this.registered=this.foundService=!0,this.probing=js(),this.host&&!this.peer&&(this.attempt=0,this.deadline=0,this.reconnecting=!1,this.onStatus("Room open. Send the code or invite link.",!0));return}if(e.op==="left")return this.fail("The other driver left the room.");if(e.op==="pause"){this.pause();return}if(e.op!=="pair"||typeof e.peer!="string")throw Error();if(this.peer&&this.peer!==e.peer)return this.fail("Your friend left. Create a new room.");let i=!this.peer;if(this.peer=e.peer,this.connected=!0,this.reconnecting=!1,this.deadline=0,this.attempt=0,i)this.ch.readyState="open",this.onStatus("Drivers connected."),this.onPair(this.host,this.ch);else{for(let n of this.outbox.values())this.raw(n);this.onStatus("Connected.")}return}if(this.connected){if(e[0]==="ack"){this.outbox.delete(e[1]);return}if(e[0]==="seq"){if(!Number.isSafeInteger(e[1])||e[1]>this.received+1)throw Error();if(this.raw(JSON.stringify(["ack",e[1]])),e[1]<=this.received)return;this.received=e[1],t=JSON.stringify(e[2])}this.ch.onmessage({data:t})}}raw(t){this.connected&&this.ws?.readyState===1&&this.ws.send(t)}send(t){if(!this.closed){if(typeof t=="string"){let e=JSON.parse(t);if(!YA.has(e[0])){if(this.outbox.size>=64)throw Error("Too many pending changes");t=JSON.stringify(["seq",++this.seq,e]),this.outbox.set(this.seq,t)}}this.raw(t)}}detach(t){let e=this.ws;this.ws=null,e&&(e.onmessage=e.onopen=e.onclose=e.onerror=null,t&&e.readyState===1&&e.send('{"op":"leave"}'),e.close())}fail(t){this.closed||(this.close(),this.onFail(t))}close(){this.closed||(this.closed=!0,this.ch.readyState="closed",this.ch.onmessage=null,clearTimeout(this.timer),clearInterval(this.watch),this.detach(!0),this.outbox.clear())}};var jh=(s,t)=>t<.886&&!s.stop&&!s.drift&&s.gas!==1?{...s,gas:1}:s,Pr=["x","y","z","yaw","dir"],QA="v turn steer slip gear rpm gas brake roll pitch drift boost skid shift burn off frontLift rearLift kerb rebound track s flight landing".split(" "),Yh=36,Qh=class{constructor(t){this.r=t,this.tick=0,this.acc=0,this.age=0,this.lead=0,this.history=new Array(Yh),this.error=new Float64Array(5);let e=this.sim=Object.create(t);e.grid=t.grid.slice(),e.signal=()=>{},e.player=e.grid[t.player.idx]={},e.resetCar=()=>{this.halted=!0},this.water=new Float32Array(8),this.trails=new Float32Array(4),this.stats={},this.seed()}seed(t){let e=this.sim,i=this.r.player,n=e.player;if(e.time=this.r.time,this.halted=!1,this.water.set(i.water),this.trails.set(i.trails),Object.assign(n,i,{water:this.water,trails:this.trails,stats:Object.assign(this.stats,i.stats),track:{...i.track},flight:i.flight&&{...i.flight},landing:i.landing&&{...i.landing}}),t)for(let r=0;r<Pr.length;r++)n[Pr[r]]=t[r]}drive(t){if(this.halted)return;let e=this.sim,i=jh(t,e.time);e.time+=hi,e.drive(e.player,i,hi)}pause(){this.parked=!0,this.error.fill(0),this.age=1,this.acc=0,this.history.fill(null)}rebase(t,e,i){let n=this.sim.player,r=this.error,o=e<0,a=i||this.age>.32||this.parked||o;for(let l=0;l<Pr.length;l++)r[l]+=n[Pr[l]];this.seed(t);let c=o?0:ut(this.tick-e,0,Yh);for(let l=this.tick-c;l<this.tick;l++){let h=this.history[l%Yh];h&&this.drive(h)}for(let l=0;l<Pr.length;l++)r[l]-=n[Pr[l]],l>2&&(r[l]=Re(r[l]));(a||Math.hypot(r[0],r[1],r[2])>11||Math.abs(r[3])>.72)&&r.fill(0),this.parked=o,this.age=0,this.targetLead=o?0:Math.min(.24,c*hi+.028)}advance(t,e){if(this.age+=t,this.lead=Fe(this.lead,this.targetLead||0,6,t),this.age>.32||this.parked)return;for(this.acc+=t;this.acc+1e-9>=hi;)this.history[this.tick++%Yh]=e,this.drive(e),this.acc-=hi;let i=this.error,n=this.sim.player,r=Math.sin(n.dir),o=-Math.cos(n.dir),a=(i[0]*r+i[2]*o)*(Math.exp(-t*4)-Math.exp(-t*10));for(let c=0;c<Pr.length;c++)i[c]*=Math.exp(-t*(c<3?10:15));i[0]+=a*r,i[2]+=a*o}render(t){let e=this.sim.player,i=this.error,n=(e.flight?.recoil??e.v)*this.acc;t.x=e.x+i[0]+Math.sin(e.dir)*n,t.y=e.y+i[1]+(e.flight?.vy||0)*this.acc,t.z=e.z+i[2]-Math.cos(e.dir)*n,t.yaw=Re(e.yaw+i[3]),t.dir=Re(e.dir+i[4]);for(let r of QA)t[r]=e[r]}};var Ro="x y z yaw dir v turn steer slip gear rpm gas brake wet pool hydro wake lastDepth kerb frontLift rearLift drift burn roll pitch rebound nitro boost draft shift off touch wrong blink s total lap position lever skid merge cut slipTime wallSide lineSpeed lineGas lineBrake runLane entered waterBias hiss lead".split(" "),Ld=["speed","drift","cuts","passes","contacts","nitro","air","jumps","misses"],Id=["wall","contact","recover","cut","lever","boost","shift","lap","finish","splash","takeoff","land","lipHit","sea","pass","charge","ring"],$a="age vy grade bank speed distress direction spin".split(" "),Sg="age s rate severity tilt side clean".split(" "),tl="x y z yaw dir v slip side left right axle strength depth path s gx gz".split(" "),Tg="x y z dir speed drop".split(" "),Zh=5,jA=Ro.length+Ld.length+8+4+2+2+$a.length+tl.length,el=32,Pd=el*8+(jA*5+8)*4,As=Pd,$h=()=>({gas:.11,stop:1,steer:0,drift:!1,nitro:!1}),Ka=(s,t,e)=>Number.isFinite(s)&&s>=t&&s<=e,Oi=(s,t)=>Number.isInteger(s)&&s>=0&&s<t,ki=s=>{if(!s)throw Error("Invalid online race data")};function Eg(s,t=!1){return[s.gas||0,s.stop||0,s.steer||0,s.sensitivity??1,+!!s.nitro,+!!s.drift,+!!t]}function ZA(s){return ki(Array.isArray(s)&&s.length===7&&s.every(Number.isFinite)),{gas:ut(s[0],0,1),stop:ut(s[1],0,1),steer:ut(s[2],-1,1),sensitivity:ut(s[3],.6,1.55),nitro:s[4]===1,drift:s[5]===1,reset:s[6]===1}}function Cg(s,t,e,i,n,r,o=!1){ki(Oi(i,5)&&Oi(n,5)&&i!==n&&Oi(r,3)&&Oi(e,1e9)),s.reset(i,r,e);let a=s.grid,c=a.find(l=>l.spec.id===n);[a[1].spec,c.spec]=[c.spec,a[1].spec],s.player=a[t?0:1],s.selected=s.player.spec.id;for(let l=0;l<5;l++){let h=a[l];if(h.isPlayer=h===s.player,h.remoteDriver=l<2&&!h.isPlayer,h.name=h.isPlayer?"YOU":h.remoteDriver?"RIVAL":h.spec.driver,l>=2)continue;let f=l?2.75:-2.75,u=s.course.main.sample(-30,f);h.x=u.x,h.z=u.z,h.y=u.y,h.dir=h.yaw=u.yaw,h.total=-30,h.track=s.course.main.project(h.x,h.z,u.s),h.s=h.track.s,h.targetLane=h.waterLine=f}s.order.sort((l,h)=>h.total-l.total||l.idx-h.idx),s.order.forEach((l,h)=>l.position=h+1),o||s.launch(1)}function JA(s,t=s.frame){let e=new ArrayBuffer(Pd),i=new Float64Array(e,0,el),n=new Float32Array(e,el*8),r=0,o=0;i[r++]=s.time,i[r++]=t+1;for(let l of s.grid){i[r++]=l.finish||0,i[r++]=l.lapStart;for(let m=0;m<3;m++)i[r++]=l.lapTimes[m]||0;n[o++]=l.track.path,n[o++]=l.track.s;for(let m of Ro)n[o++]=Number(l[m])||0;for(let m of Ld)n[o++]=l.stats[m]||0;n.set(l.water,o),o+=8,n.set(l.trails,o),o+=4;let h=l.flight,f=l.landing;n[o++]=h?h.water?3:h.fall?2:1:f?4:0;let u=h||f,d=h?$a:Sg;if(u)for(let m=0;m<d.length;m++)n[o+m]=u[d[m]]||0;o+=$a.length;let p=l.seaHit||l.strike,x=l.seaHit?Tg:tl;if(i[r++]=p?.time||0,n[o++]=l.seaHit?2:l.strike?1:0,p)for(let m=0;m<x.length;m++)n[o+m]=p[x[m]]||0;o+=tl.length}let a=s.grid[1],c=a.flight;return n.set([a.revWait||0,a.stuck,a.splashDelay,a.wallCd,c?.origin||0,c?.edge||0,c?.recoil||0,c?.since||0],o),e}var Jh=class{constructor(t,e=!1){e&&(this.local=new Qh(t)),this.r=t,this.pose=t.grid.map(i=>Ro.slice(0,Zh).map(n=>i[n])),this.velocity=t.grid.map(()=>new Float64Array(Zh)),this.clock=null,this.fresh=!1}receive(t){ki(t instanceof ArrayBuffer&&t.byteLength===Pd);let e=this.r,i=new Float64Array(t,0,el),n=new Float32Array(t,el*8);ki(i.every(h=>Ka(h,0,1e6))&&n.every(h=>Ka(h,-1e6,1e6))&&i[0]>=e.time);let r=i[0]-e.time,o=0,a=0;e.time=i[o++],e.frame=Math.round(e.time/hi),this.ack=i[o++]-1,ki(Number.isInteger(this.ack));let c=new Set;for(let h of e.grid){h.finish=i[o++]||null,h.lapStart=i[o++],h.lapTimes.length=0;for(let T=0;T<3;T++){let w=i[o++];w&&h.lapTimes.push(w)}let f=n[a++],u=n[a++],d=e.course.roads[f];ki(Oi(f,e.course.roads.length)&&u>=-.01&&u<=d.L+.01);let p=this.pose[h.idx],x=this.velocity[h.idx],m=h.blink,g=r>.2||Math.hypot(p[0]-n[a],p[2]-n[a+2])>22;for(let T=0;T<Ro.length;T++){let w=n[a++];if(T<Zh){let v=w-p[T],E=T<3?126:3.6;r>0&&(x[T]=ut((T<3?v:Re(v))/r,-E,E)),p[T]=w}else h[Ro[T]]=w}ki(Oi(h.position-1,5)&&Oi(h.lap-1,3)&&Oi(h.gear,9)&&(!h.finish||h.lapTimes.length===3)),ki(h.entered===0||h.entered===1),h.entered=!!h.entered,c.add(h.position);for(let T of Ld)h.stats[T]=n[a++];for(let T=0;T<8;T++)h.water[T]=n[a++];for(let T=0;T<4;T++)h.trails[T]=n[a++];let y=n[a++];ki(Oi(y,5));let A=y>0&&y<4;h.flight=A?h.flight||{}:null,h.landing=y===4?h.landing||{}:null;let _=h.flight||h.landing,M=A?$a:Sg;if(_)for(let T=0;T<M.length;T++)_[M[T]]=n[a+T];A&&(h.flight.water=y===3,h.flight.fall=y>=2,h.flight.water&&x.fill(0)),a+=$a.length;let b=i[o++],S=n[a++];if(ki(Oi(S,3)&&b<=e.time+1e-4),S!==1&&(h.strike=null),S!==2&&(h.seaHit=null),S){let T=S===2?"seaHit":"strike",w=S===2?Tg:tl;if(h[T]?.time!==b){let v=h[T]={time:b};for(let E=0;E<w.length;E++)v[w[E]]=n[a+E];S===1&&ki(Oi(v.path,e.course.roads.length)&&Oi(v.axle,2)&&Ka(v.strength,0,1)&&Ka(v.depth,0,1))}}a+=tl.length,h.track=d.project(p[0],p[2],u),(g||h.blink>m+.25)&&(x.fill(0),h.isPlayer&&(this.snap=!0))}let l=e.grid[1];if(l.revWait=n[a++],l.stuck=n[a++],l.splashDelay=n[a++],l.wallCd=n[a++],l.flight&&Object.assign(l.flight,{origin:n[a],edge:n[a+1],recoil:n[a+2]||void 0,since:n[a+3]}),ki(c.size===5),this.fresh=!0,e.order.sort((h,f)=>h.position-f.position),e.winOrder=e.order.filter(h=>h.finish),!e.complete&&e.player.finish){let h=e.player;e.complete=!0,e.result=Object.freeze({time:h.finish,position:h.position,laps:Object.freeze([...h.lapTimes]),stats:Object.freeze({...h.stats})})}}interpolate(t,e){let i=this.r.time;this.clock===null||i-this.clock>.2?this.clock=i:(this.clock+=t,this.fresh&&(this.clock+=ut((i-.028-this.clock)*.065,-t*.09,t*.09)));let n=this.local,r=this.r.player;n&&e&&!r.finish&&(this.fresh&&n.rebase(this.pose[r.idx],this.ack,this.snap),n.advance(t,e)),this.fresh=!1,this.clock=ut(this.clock,i-.085,i+.06);let o=this.clock-i+(n?.lead||0);for(let a of this.r.grid){if(a===r&&n&&e&&!a.finish&&!n.parked){n.render(a);continue}let c=this.pose[a.idx],l=this.velocity[a.idx],h=a.touch>0||a.blink>0?Math.min(.02,o):o;for(let f=0;f<Zh;f++){let u=c[f]+h*l[f];a[Ro[f]]=f<3?u:Re(u)}}}events(t){ki(Array.isArray(t)&&t.length<=128);for(let e of t){ki(Array.isArray(e)&&e.length===12&&e.every(A=>Ka(A,-1e6,1e6)));let[i,n,r,o,a,c,l,h,f,u,d,p]=e,x=Id[i],m=this.r,g=m.grid[n];ki(Oi(i,Id.length)&&Oi(n,5)&&(r===-1||Oi(r,5))&&(x!=="contact"||r!==-1));let y={type:x,car:g,other:m.grid[r],strength:o,side:a,lap:c,split:l,time:h,rank:f,station:u,speed:d,air:p};x==="splash"&&Object.assign(y,g.strike||{slip:g.slip,v:g.v,depth:g.pool}),x==="sea"&&g.seaHit&&Object.assign(y,g.seaHit),x==="cut"&&(y.name=m.course.roads[g.track.path]?.name||"Shortcut"),x==="recover"&&g.isPlayer&&(this.snap=!0),m.events.push(y)}}},Kh=class{constructor(t,e){this.r=t,this.send=e,this.remote={},this.acc=0,this.reset=!1,this.lastPass=-1/0,this.queue=[],this.ack=0,this.lastTick=-1,this.nextAt=0;let i=t.computer,n=t.drive,r=t.grid[1];t.computer=(o,a,...c)=>o===r&&!o.finish?jh(this.remote,t.time-hi):i.call(t,o,a,...c),t.drive=(o,a,c)=>{if(o!==r||o.finish)return n.call(t,o,a,c);o.isPlayer=!0;try{return n.call(t,o,a,c)}finally{o.isPlayer=!1}},this.restore=()=>{t.computer=i,t.drive=n}}input(t,e=this.r.frame){let i=ZA(t),n=this.r.frame;if(ki(Oi(e,99e4)),e<this.lastTick)return;this.reset||=i.reset;let r=this.queue;if(i.gas===.11&&i.stop===1&&!i.steer||n===0||this.lastTick<0)r.length=0,this.nextAt=n;else{let a=r[r.length-1],c=a?.cmd;if(c&&c.gas===i.gas&&c.stop===i.stop&&c.steer===i.steer&&c.drift===i.drift&&c.nitro===i.nitro&&c.sensitivity===i.sensitivity){a.tick=this.lastTick=e;return}r.length>=4&&r.shift(),this.nextAt=ut(this.nextAt+(e-this.lastTick),n+r.length,n+3);let l=this.nextAt;for(let h=r.length-1;h>=0;h--)l=r[h].at=Math.min(r[h].at,l-1)}r.push({at:this.nextAt,tick:e,cmd:i}),this.lastTick=e}park(){this.remote=$h(),this.reset=!1,this.queue.length=0,this.ack=-1,this.lastTick=-1}advance(t,e){let i=this.r,n=i.grid[1];this.reset&&!n.finish&&!n.blink&&i.resetCar(n),this.reset=!1,this.acc+=t;let r=i.frame;for(;this.acc+1e-9>=hi;){for(;this.queue.length&&this.queue[0].at<=i.frame;){let a=this.queue.shift();this.remote=a.cmd,this.ack=a.tick}let o=n.position;i.tick(jh(e,i.time)),this.acc-=hi,this.ack>=0&&this.ack++,n.position<o&&i.time>1&&!n.finish&&(n.stats.passes+=o-n.position,i.time-this.lastPass>1.4&&(i.signal("pass",n,{rank:n.position}),this.lastPass=i.time))}if(this.pacer?this.pacer.due(i.frame,i.events.length):i.events.length||Math.floor(r/4)!==Math.floor(i.frame/4)){this.send(JA(i,this.ack));let o=[];for(let a of i.events){let c=Id.indexOf(a.type);c!==-1&&o.push([c,a.car.idx,a.other?.idx??-1,a.strength||0,a.side||0,a.lap||0,a.split||0,a.time,a.rank||0,a.station||0,a.speed||0,a.air||0])}o.length&&this.send(["events",o])}}};var tf=As/4,KA=Math.ceil(tf/8),Nr=3+KA;function Dg(s){if(!(s instanceof ArrayBuffer)||s.byteLength!==As)throw Error("Invalid race frame");let t=new Uint32Array(s),e=new ArrayBuffer(As),i=new Uint8Array(e,0,Nr),n=new Uint32Array(e,Nr);i.set([66,87,1]);let r=0;for(let o=0;o<tf;o++){let a=t[o];if(a){if(r+1>=n.length)return s;i[3+(o>>3)]|=1<<(o&7),n[r++]=a}}return e.slice(0,Nr+r*4)}function Rg(s){if(!(s instanceof ArrayBuffer))throw Error("Invalid race frame");if(s.byteLength===As)return s;if(s.byteLength<Nr||s.byteLength>As||s.byteLength%4)throw Error("Bad packet size");let t=new Uint8Array(s,0,Nr);if(t[0]!==66||t[1]!==87||t[2]!==1||t[Nr-1]>>6)throw Error("Bad race header");let e=new Uint32Array(s,Nr),i=new Uint32Array(tf),n=0;for(let r=0;r<tf;r++)t[3+(r>>3)]&1<<(r&7)&&(i[r]=e[n++]);if(n!==e.length)throw Error("Incomplete race update");return i.buffer}var ef=class{constructor(){this.received=0,this.last=-100}confirm(t,e){Number.isSafeInteger(t)&&t>this.received&&t<=e&&(this.received=t)}due(t,e){let i=t-this.received,n=i>90?16:i>55?10:i>30?7:5;return!e&&t-this.last<n?!1:(this.last=t,!0)}};var Nd=new Map;function $A(s,t){let e=s.renderer,i=new Ps,n=new Ye(15,2.25,.1,32),r=s.fleet[t].near.clone(!0);r.visible=!0,i.add(r),i.environment=s.scene.environment,i.environmentIntensity=.63,i.environmentRotation.y=-.65;let o=new Fn(16774372,2.15),a=new Fn(9822207,2.5);o.position.set(4,7,-5),a.position.set(-3,4,4),i.add(o,a,new ls(14872575,11910091,.62)),n.position.set(-7.74,2.96,-5.44),n.lookAt(0,.64,0);let c=540,l=240,h=document.createElement("canvas");h.width=c,h.height=l;let f=new Ri(c,l,{colorSpace:oi,samples:2}),u=e.getRenderTarget(),d=e.getClearColor(new Zt),p=e.getClearAlpha();try{e.setRenderTarget(f),e.setClearColor(0,0),e.render(i,n);let x=new Uint8Array(c*l*4);e.readRenderTargetPixels(f,0,0,c,l,x);let m=h.getContext("2d"),g=m.createImageData(c,l);for(let y=0;y<l;y++)g.data.set(x.subarray(y*c*4,(y+1)*c*4),(l-1-y)*c*4);return m.putImageData(g,0,0),h}finally{e.setRenderTarget(u),e.setClearColor(d,p),f.dispose(),r.traverse(x=>{x.isInstancedMesh&&x.dispose()})}}function Ig(s,t,e){let i=t.querySelector("canvas");if(i.dataset.car!==String(e.id)){t.querySelector("small").textContent=e.hp+" HP  /  "+e.drive;try{Nd.has(e.id)||Nd.set(e.id,$A(s,e.id));let n=i.getContext("2d");n.clearRect(0,0,i.width,i.height),n.drawImage(Nd.get(e.id),0,0),i.dataset.car=e.id,i.hidden=!1,matchMedia("(prefers-reduced-motion: reduce)").matches||i.animate([{opacity:.45,transform:"translateX(5%)"},{opacity:1,transform:"none"}],{duration:190,easing:"ease-out"})}catch(n){i.hidden=!0,console.warn("Car preview unavailable",n)}}}var Ze=s=>document.getElementById(s),Sn=(s,t)=>{Ze(s).textContent=t},sf=(s,t)=>document.querySelector(s+' [data-act="'+t+'"]'),nf=s=>Number.isInteger(s)&&s>=0&&s<xi.length,Ud=s=>s.slice(0,5)+"-"+s.slice(5),Io=(s,t,e)=>sf(s,t).querySelector("span").textContent=e,nn=()=>performance.now(),rf=class{constructor(t){this.g=t,this.active=!1;let e=t.act.bind(t);t.act=(n,r)=>{if(!this.action(n))return e(n,r)},Ze("room-code").addEventListener("click",n=>n.target.select()),Ze("room-input").addEventListener("input",()=>Sn("online-status",""));let i=()=>{if(!location.hash.startsWith("#race=")||this.room)return;let n=qh(location.hash);if(!(!n||t.state.phase!=="grid")){Ze("room-input").value=Ud(n),this.menu("Invite received. Choose Join to connect.");try{history.replaceState(null,"",location.pathname+location.search)}catch{}}};queueMicrotask(i),window.addEventListener("hashchange",i),window.addEventListener("pagehide",()=>{this.room&&(this.leave(),t.state.modal==="online"&&t.modal(""))}),document.addEventListener("visibilitychange",()=>{this.active&&(document.hidden&&!this.host&&this.controls($h(),!0),document.hidden||(t.state.snap=!0,this.sent=-1/0))})}menu(t=""){this.g.modal("online"),this.panel("choice"),Sn("online-status",t)}panel(t){for(let e of["choice","search","pair"])Ze("online-"+e).hidden=e!==t;Ze("share-room").hidden=!0,Ze("panel").scrollTop=0,this.g.input?.device==="pad"&&queueMicrotask(()=>{this.g.state.modal==="online"&&this.defaultButton()?.focus({preventScroll:!0})})}defaultButton(){return this.hello?this.meReady?sf("#online-pair","cancel-match"):Ze("online-ready"):this.room?sf("#online-search","cancel-match"):sf("#online-choice",qh(Ze("room-input").value)?"join":"quick")}accept(){if(this.hello){this.ready();return}this.room||this.defaultButton()?.focus()}action(t){let e=this.g,i=e.state;return t==="online"&&i.phase==="grid"&&!i.modal?(e.audio.ui(),this.menu(),!0):i.modal==="online"?t==="back"?(this.leave(),e.modal(""),!0):t==="cancel-match"?(this.leave(),this.menu(),!0):t==="copy"?(this.copy(),!0):t==="ready"?(this.ready(),!0):t==="duel-prev"||t==="duel-next"?(this.pick(t==="duel-next"?1:-1),!0):["host","quick","join"].includes(t)?(this.connect(t),!0):!["sound","full"].includes(t):this.active?t==="grid"||t==="back"&&i.phase==="finish"&&!i.modal?(this.leave(),!0):t==="again"?(i.phase==="finish"&&!this.wants&&(this.wants=!0,this.send(["again"]),this.rematch()),!0):t==="reset"&&this.startAt?!0:t==="reset"&&!this.host?(e.racing&&!e.race.player.blink&&(this.recover=!0),!0):t==="ghost"||t==="difficulty"||t==="start":!1}async copy(){let t=this.room;if(!t||t.mode!=="host")return;let e=/^https?:$/.test(location.protocol),i=e?location.origin+location.pathname+"#race="+t.id:Ud(t.id);try{await navigator.clipboard.writeText(i),this.room===t&&Sn("online-status",e?"Invite link copied.":"Room code copied.")}catch{if(this.room!==t)return;Ze("room-code").select(),Sn("online-status","Select and copy the room code above.")}}connect(t){if(this.room)return;let e=t==="join"?qh(Ze("room-input").value):Lr();if(!e){Sn("online-status","Enter a 10-character room code or paste an invite link."),Ze("room-input").focus();return}if(!navigator.onLine){Sn("online-status","You\u2019re offline. Reconnect or return to the grid for a solo race.");return}this.panel("search"),this.meReady=this.otherReady=this.pendingCar=!1;let i=t!=="quick"?Xh:Wh,n=this.room=new i(t,e,(r,o)=>{if(this.room===n){if(this.hello){this.active||this.lobby(),n.reconnecting||(this.sent=-1/0,this.probe());return}Sn("online-status",r),t==="host"&&o&&(Ze("room-code").value=Ud(e),Ze("share-room").hidden=!1,Sn("copy-label",location.protocol==="file:"?"Copy room code":"Copy invite link"))}},(r,o)=>this.pair(r,o),r=>{this.room===n&&this.leave(r)});n.open()}send(t){let e=this.ch;if(!(!e||e.readyState!=="open")){if(e.bufferedAmount>262144){this.failLater("Connection too slow. Try another network.");return}try{e.send(t instanceof ArrayBuffer?t:JSON.stringify(t))}catch{this.failLater("The connection was lost.")}}}failLater(t){let e=this.room;e&&queueMicrotask(()=>{this.room===e&&this.leave(t)})}pair(t,e){this.host=t,this.ch=e,this.last=nn(),this.lastInput=nn(),this.hello=!1,this.mine=this.g.p.id,this.level=this.g.p.level,this.opened=this.window=nn(),this.count=0,this.samples=[],this.skew=null,this.rtt=0,this.beat=setInterval(()=>{nn()-this.last>24e3?this.leave("The other driver stopped responding."):!this.hello&&nn()-this.opened>1e4?this.leave("Incompatible version. Update both games."):this.probe()},2500),e.onmessage=({data:i})=>{if(e!==this.ch)return;let n=nn();if(n-this.window>1e3&&(this.window=n,this.count=0),++this.count>280)return this.leave("Unexpected connection traffic.");this.last=n;try{if(i instanceof ArrayBuffer){if(!this.active||t)throw Error();this.remote.receive(this.sparse?Rg(i):i),this.lastFrame=n;return}if(typeof i!="string"||i.length>8192)throw Error();let r=JSON.parse(i);if(!Array.isArray(r))throw Error();this.message(r)}catch{this.leave("Incompatible race data. Use the same build on both devices.")}},this.send(["hello",this.mine,this.level,As,Do,this.room.sparse?1:0]),this.probe()}probe(){this.send(["ping",nn()])}message([t,e,i,n,r,o]){if(t==="ping"){if(!Number.isFinite(e))return;let a=nn();if(i===void 0){this.send(["ping",e,a]);return}if(!Number.isFinite(i)||e>a||a-e>4e3)return;this.samples.push({rtt:a-e,offset:i-(e+a)*.5}),this.samples.length>6&&this.samples.shift();let c=this.samples.reduce((l,h)=>l.rtt<h.rtt?l:h);this.skew=c.offset,this.rtt=c.rtt;return}if(t==="hello"){if(this.hello||!nf(e)||!Number.isInteger(i)||!Pn[i]||n!==As||r!==Do)throw Error();this.sparse=!!this.room.sparse&&o===1,this.hello=!0,this.first=this.host?this.mine:e,this.second=this.host?e:this.mine,this.conflict=this.second===this.first,this.conflict&&(this.second=(this.first+1)%xi.length),this.level=this.room.mode==="quick"?1:this.host?this.level:i,this.panel("pair"),this.lobby(),this.probe();return}if(!this.hello)throw Error();if(t==="pick"&&!this.active&&this.host&&!this.otherReady&&nf(e)){this.first!==e&&(this.second=e),this.send(["cars",this.first,this.second,!0]),this.lobby();return}if(t==="cars"&&!this.active&&!this.host&&nf(e)&&nf(i)&&e!==i){if(this.meReady&&i!==this.second)throw Error();this.first=e,this.second=i,n===!0&&(this.pendingCar=!1,this.conflict=!1),this.lobby();return}if(t==="ready"&&!this.active){this.otherReady=!0,this.lobby(),this.tryStart();return}if(t==="go"&&!this.host&&this.meReady&&this.otherReady&&!this.active){this.begin(e,i,n);return}if(!this.active)throw Error();if(t==="input"&&this.host){n===this.g.race.seed&&(this.engine.input(e,i),this.lastInput=nn(),this.engine.pacer?.confirm(r,this.g.race.frame));return}if(t==="events"&&!this.host){this.remote.events(e);return}if(t==="again"){this.theyWant=!0,this.rematch();return}if(t==="next"&&this.wants&&this.theyWant&&!this.host&&this.g.state.phase==="finish"){this.begin(e,i,n);return}throw Error()}pick(t){if(!this.hello||this.active||this.meReady||this.pendingCar)return;let e=this.host?this.second:this.first,i=this.host?this.first:this.second;do i=(i+t+xi.length)%xi.length;while(i===e);this.host?(this.first=i,this.send(["cars",this.first,this.second,!1])):(this.pendingCar=!0,this.send(["pick",i])),this.g.audio.ui("choose"),this.lobby()}lobby(){for(let r of[!0,!1]){let o=xi[r===this.host?this.first:this.second],a=Ze(r?"duel-you":"duel-rival");a.querySelector("b").textContent=o.name+" "+o.badge,a.style.setProperty("--tint",o.hud),Ig(this.g.view,a,o),a.querySelector("em").textContent=(r?this.meReady:this.otherReady)?"Ready":"\u2026"}let t=this.room.mode!=="quick",e=t&&this.host,i=this.meReady||this.pendingCar||this.room.reconnecting;for(let r of document.querySelectorAll("#duel-you button"))r.disabled=!!i;Ze("online-ready").disabled=!!i||e&&!this.otherReady,Io("#online-pair","ready",e?"Start race":this.meReady?"Ready":"Ready to race"),document.querySelector("#duel-you span").textContent=e?"Host":"You",document.querySelector("#duel-rival span").textContent=t&&!this.host?"Host":"Rival";let n=this.room.reconnecting?"Reconnecting\u2026":e?this.otherReady?"Your friend is ready. Start the race.":"Waiting for your friend to get ready\u2026":this.meReady?t?"Ready. Waiting for the host to start\u2026":"Waiting for the other driver\u2026":!this.host&&this.conflict?"Same car selected. Pick another or keep the "+xi[this.second].name+".":t?"Choose a car and get ready. The host starts.":"Both drivers must be ready.";Sn("online-status",Pn[this.level]+"  /  "+n)}ready(){!this.hello||this.meReady||this.pendingCar||this.room.reconnecting||this.host&&this.room.mode!=="quick"&&!this.otherReady||(this.meReady=!0,this.send(["ready"]),this.lobby(),this.tryStart())}tryStart(){this.host&&this.meReady&&this.otherReady&&this.launch("go")}launch(t){let e=Math.floor(Math.random()*1e8),i=this.room.mode==="quick"?0:nn()+3e3+Math.min(950,Math.max(240,this.rtt*.7+90));this.send([t,e,i,this.skew===null?null:i+this.skew]),this.begin(e,i)}begin(t,e,i){let n=this.g,r=n.race,o=n.state;this.engine?.restore(),this.active||(this.oldAdvance=n.advance,this.oldModal=n.modal,n.advance=(h,f)=>this.advance(h,f),n.modal=h=>{this.oldModal.call(n,h),o.paused=!1}),this.active=!0,this.theyWant=this.wants=this.recover=!1,this.lastFrame=this.lastInput=nn(),this.sent=-1/0,this.lastPacket=null;let a=nn(),c=this.room.mode!=="quick",l=this.host?e:i??(this.skew===null?a+3e3:e-this.skew);this.startAt=c&&Number.isFinite(l)?Math.max(a,Math.min(a+4050,l)):0,this.fadeAt=0,this.light=null,Cg(r,this.host,t,this.first,this.second,this.level,c),this.host?(this.engine=new Kh(r,h=>this.send(this.sparse&&h instanceof ArrayBuffer?Dg(h):h)),this.sparse&&(this.engine.pacer=new ef)):this.remote=new Jh(r,!0),n.view.reset(),n.audio.reset(r),n.ui.reset(),n.acc=0,n.input.clear(),n.ui.game.classList.add("duel"),Ze("online-live").hidden=!1,n.ui.bindings(),n.ui.rows[this.host?1:0].classList.add("remote"),document.querySelector("#pause h2").textContent="Online",Io("#result","again","Rematch"),Io("#pause","grid","Leave race"),o.rollTime=o.resultTime=0,n.phase("race"),o.ghost=0,n.ui.personal=1/0,n.ui.update(o,0),c?this.lights(a):(n.audio.green(),n.ui.toast("Online  /  "+Pn[this.level]+"  /  "+r.player.spec.name,1900))}lights(t){let e=this.g,i=Ze("duel-lights"),n=Math.min(3,Math.max(0,Math.ceil((this.startAt-t)/1e3)));if(n!==this.light){if(this.light=n,i.hidden=!1,i.dataset.step=n,Sn("duel-count",n||"GO"),n){e.audio.armed&&(e.audio.tell(n,!0),e.audio.beep(690,640,.19,.14));return}e.race.launch(1),this.remote?.local.seed(),this.fadeAt=t+780,this.startAt=0,this.lastFrame=this.lastInput=t,e.audio.green()}}controls(t,e=!1){let i=nn(),n=Eg(t,this.recover),r=this.lastPacket,o=!r||n.some((c,l)=>c!==r[l]),a=!r||n.some((c,l)=>Math.sign(c)!==Math.sign(r[l]));(e||this.recover||a||i-this.sent>=40||o&&i-this.sent>=10)&&(this.send(["input",n,this.remote.local.tick,this.g.race.seed,this.g.race.frame]),this.sent=i,this.recover=!1,this.lastPacket=n)}advance(t,e){let i=this.g,n=i.race,r=i.state,o=nn(),a=r.modal||!i.focused?$h():e;if(this.startAt&&!this.room.reconnecting){let h=(o-this.startAt)*.001;if(this.lights(o),this.startAt){this.host||this.controls(a);return}t=Math.min(.105,Math.max(0,h))}this.fadeAt&&o>=this.fadeAt&&(Ze("duel-lights").hidden=!0,this.fadeAt=0);let c=o-(this.host?this.lastInput:this.lastFrame);if(c>2e4){this.failLater("The race stopped responding. Try another connection.");return}let l=this.room.reconnecting||c>1100;if(l!==this.waiting&&(this.waiting=l,Ze("connection-status").hidden=!l,l?Sn("connection-status",this.room.reconnecting?"Reconnecting\u2026":this.host?"Rival connection interrupted":"Waiting for host\u2026"):this.host||(r.snap=!0)),this.room.reconnecting){this.host?this.engine.park():this.remote.local.pause();return}if(this.host?(c>320&&this.engine.park(),this.engine.advance(t,a)):(this.controls(a),n.player.lookingBack=!!a.back,this.remote.interpolate(t,a),this.remote.snap&&(r.snap=!0,this.remote.snap=!1)),i.dispatch(),i.racing){if(r.back=a.back,n.complete){i.phase("roll"),r.rollTime=0,i.ui.finish(!1,1/0),Sn("final-mode","Online  /  "+Pn[this.level]);return}i.ui.update(r,t);return}if(r.rollTime+=t,i.ui.margin(),r.phase==="roll"&&r.rollTime>=6.4&&i.results(),r.phase==="finish"){let h=r.resultTime;r.resultTime+=t,Math.floor(h*6)!==Math.floor(r.resultTime*6)&&i.ui.classify()}}rematch(){this.wants&&this.theyWant&&this.host&&this.g.state.phase==="finish"?this.launch("next"):Io("#result","again",this.wants?"Waiting\u2026":"Accept rematch")}leave(t=""){clearInterval(this.beat),this.ch=null,this.startAt=this.fadeAt=0,Ze("duel-lights").hidden=!0,this.waiting=!1,Ze("connection-status").hidden=!0,this.room?.close(),this.room=null,this.hello=!1;let e=this.g;this.active&&(this.active=!1,this.engine?.restore(),this.engine=this.remote=null,e.advance=this.oldAdvance,e.modal=this.oldModal,e.state.ghost=e.p.ghost,e.ui.game.classList.remove("duel"),Ze("online-live").hidden=!0,document.querySelector("#pause h2").textContent="Paused",Io("#result","again","Race again"),Io("#pause","grid","Return to grid"),e.input.clear(),e.showGrid(),e.ui.settings()),t&&this.menu(t)}};var Ae=s=>document.getElementById(s),Pg="breakwater.1.controls",Po=[["gas","Accelerate","KeyW","ArrowUp",7],["stop","Brake / reverse","KeyS","ArrowDown",6],["left","Steer left","KeyA","ArrowLeft",14],["right","Steer right","KeyD","ArrowRight",15],["drift","Handbrake / drift","Space",null,0],["nitro","Nitro","ShiftLeft","ShiftRight",2],["camera","Camera","KeyC",null,3],["back","Look back","KeyQ",null,1],["reset","Recover car","KeyR",null,4],["pause","Pause","KeyP",null,9],["sound","Mute","KeyM",null,null],["full","Full screen","KeyF",null,null],["skip","Skip to results","Enter",null,8]],tM=["A","B","X","Y","LB","RB","LT","RT","View","Start","LS","RS","D-pad \u2191","D-pad \u2193","D-pad \u2190","D-pad \u2192","Home"],Ng={ArrowLeft:"\u2190",ArrowRight:"\u2192",ArrowUp:"\u2191",ArrowDown:"\u2193",ShiftLeft:"L Shift",ShiftRight:"R Shift",Equal:"=",Minus:"\u2212",BracketLeft:"[",BracketRight:"]",Semicolon:";",Comma:",",Period:".",Slash:"/",Backquote:"`",Quote:"'",Backslash:"\\",CapsLock:"Caps lock",Backspace:"Backspace",PageDown:"PgDn",PageUp:"PgUp"},eM={left:"\u2039",right:"\u203A",drift:"Drift",gas:"Throttle",stop:"Brake",nitro:"\u26A1",camera:"Camera",pause:"\u2161",reset:"Recover"},kd=s=>typeof s=="string"&&(/^Key[A-Z]$|^Digit[0-9]$|^Numpad(\d|Add|Subtract|Decimal|Multiply|Divide|Enter)$|^F([1-9]|1[0-2])$/.test(s)||Object.hasOwn(Ng,s)||["Space","Enter","Home","End","Insert","Delete","IntlBackslash","IntlRo","IntlYen"].includes(s)),Lo=s=>s?Ng[s]||s.replace(/^(Key|Digit)/,"").replace("Numpad","Num "):"\uFF0B",il=s=>s==null?"\uFF0B":tM[s]||"Button "+(s+1),Lg=s=>Po.find(t=>t[0]===s)[1],Ug=()=>({keys:Object.fromEntries(Po.map(([s,,t,e])=>[s,[t,e]])),pad:Object.fromEntries(Po.map(([s,,,,t])=>[s,t])),toggleGas:!1,sensitivity:100,dead:12.2,size:100,inset:3,lift:4}),Od={sensitivity:[60,155,5,"Steering response"],dead:[0,35,.1,"Stick dead zone"],size:[85,125,5,"Button size"],inset:[1,10,1,"Side inset"],lift:[1,12,1,"Height above edge"]};function kg(){let s=Ug();try{let t=JSON.parse(localStorage.getItem(Pg));if(!t||typeof t!="object")return s;s.toggleGas=t.toggleGas===!0;for(let[e,[i,n]]of Object.entries(Od))Number.isFinite(t[e])&&(s[e]=ut(t[e],i,n));for(let e of["keys","pad"]){let i=new Set,n={},r=!0;for(let[o]of Po){let a=t[e]?.[o];if(e==="keys"&&(!Array.isArray(a)||a.length!==2||!kd(a[0]))){r=!1;break}for(let c of e==="keys"?a:[a])if(c!==null){if(i.has(c)||(e==="keys"?!kd(c):!Number.isInteger(c)||c<0||c>63)){r=!1;break}i.add(c)}n[o]=a}r&&(s[e]=n)}}catch{}return s}function Fd(s,t,e,i=!1){if(t==="touch")return eM[e]||"";if(t==="pad"){if(e==="left"||e==="right"){let r="Stick "+(e==="left"?"\u2190":"\u2192");return i&&s.pad[e]!=null&&s.pad[e]!==(e==="left"?14:15)?r+" / "+il(s.pad[e]):r}if(s.pad[e]!=null)return il(s.pad[e])}let n=s.keys[e];return e==="nitro"&&n[0]==="ShiftLeft"&&n[1]==="ShiftRight"?"Shift":i?n.filter(Boolean).map(Lo).join(" / "):Lo(n[0])}var of=class{constructor(t){this.input=t,Ae("controls").addEventListener("click",e=>{let i=e.target.closest("button");if(i){if(i.dataset.tab){this.tab=i.dataset.tab,this.render();return}if(i.dataset.bind){this.capture(i.dataset.bind,Number(i.dataset.slot));return}switch(i.id){case"gas-mode":this.draft.toggleGas=!this.draft.toggleGas,this.throttleNote();break;case"restore":this.draft=Ug(),this.render(),this.notice("Defaults ready. Apply to save.");break;case"bind-cancel":this.dismiss();break;case"bind-clear":this.assign(null);break;case"bind-swap":this.commit(this.conflict);break;case"apply-controls":{t.config=this.draft;let n=!0;try{localStorage.setItem(Pg,JSON.stringify(t.config))}catch{n=!1}t.refresh(),t.game.act("back"),t.game.ui.toast(n?"Controls saved":"Applied for this session");break}}}}),Ae("tuning").addEventListener("input",e=>{let i=e.target.name;Object.hasOwn(Od,i)&&(this.draft[i]=+e.target.value,Ae("out-"+i).textContent=e.target.value+"%",this.preview())})}open(){this.draft=structuredClone(this.input.config),this.tab=this.input.device,this.render(),this.connection()}close(){this.dismiss(!1),this.draft=null,this.input.layout(this.input.config)}notice(t){Ae("control-note").textContent=t}connection(){Ae("pad-state").textContent=this.input.pad?"Connected":this.input.padUnavailable||!navigator.getGamepads?"Controller access unavailable. Use keyboard or touch.":"Connect a controller and press a button",!this.input.pad&&this.waiting&&this.tab==="pad"&&this.dismiss()}throttleNote(){let t=this.draft,e=t.toggleGas,i=Fd(t,"keys","gas",!0),n=Ae("gas-mode");n.querySelector("b").textContent=e?"Tap to toggle":"Hold",n.setAttribute("aria-pressed",e);let r=t.keys.stop[1]&&[t.keys.gas[0],t.keys.stop[1],t.keys.left[0],t.keys.right[0]].map(Lo);this.notice(e?"Tap "+i+" once to accelerate. Hold brake and steer, then release brake to speed up. Tap again to coast or reverse. Pausing releases the throttle.":"Select a key to change it. Esc always goes back or pauses. If your keyboard misses a third key, try "+(r?r[0]+" + "+r[1]+" + "+r[2]+" or "+r[3]+", or switch to Tap to toggle.":"Tap to toggle."))}render(){let t=this.tab==="keys",e=this.tab==="touch",i=this.draft;for(let r of document.querySelectorAll("[data-tab]"))r.setAttribute("aria-pressed",r.dataset.tab===this.tab);Ae("pad-state").hidden=this.tab!=="pad",Ae("bindings").hidden=e,Ae("touch-preview").hidden=!e,Ae("bindings").innerHTML=e?"":'<div class="bind-head"><span>Action</span><span>'+(t?"Primary":"Button")+"</span>"+(t?"<span>Alternate</span>":"")+"</div>"+Po.map(([r,o])=>{let a=(c,l)=>'<button data-bind="'+r+'" data-slot="'+c+'" aria-label="'+o+", "+(t?c?"alternate":"primary":"gamepad")+" "+l+'">'+l+"</button>";return"<div><span>"+o+"</span>"+(t?i.keys[r].map((c,l)=>a(l,Lo(c))).join(""):a(0,il(i.pad[r])))+"</div>"}).join(""),Ae("bindings").classList.toggle("pad-bind",!t);let n=e?["size","inset","lift","sensitivity"]:t?["sensitivity"]:["sensitivity","dead"];Ae("tuning").innerHTML=n.map(r=>{let[o,a,c,l]=Od[r];return'<label class="row">'+l+'<input type="range" name="'+r+'" min="'+o+'" max="'+a+'" step="'+c+'" value="'+i[r]+'"><b id="out-'+r+'">'+i[r]+"%</b></label>"}).join(""),t?(Ae("tuning").insertAdjacentHTML("afterbegin",'<button type="button" class="row" id="gas-mode"><span>Keyboard throttle</span><b></b></button>'),this.throttleNote()):this.notice(e?"Use the left arrows to steer and the right pedals to drive. Tap Drift while turning. The lightning bolt activates nitro.":"The left stick always steers. Triggers keep analog pressure. Use the D-pad to navigate menus, A to select and B to go back."),Ae("control-scroll").scrollTop=0,this.preview()}preview(){let t=this.draft;this.input.layout(t);let e=Ae("touch-preview");e.style.setProperty("--sz",t.size*.01),e.style.setProperty("--side",t.inset+"%"),e.style.setProperty("--lift",t.lift+"%")}capture(t,e){this.waiting={id:t,slot:e},this.conflict=null;let i=this.tab==="keys";Ae("bind-question").textContent=Lg(t),Ae("bind-message").textContent=i?"Press a key. Esc cancels.":"Press a controller button.",Ae("bind-clear").hidden=i?!e:!1,Ae("bind-swap").hidden=!0,Ae("bind-dialog").hidden=!1,Ae("control-body").inert=!0,Ae("bind-cancel").focus({preventScroll:!0})}dismiss(t=!0){let e=this.waiting;this.waiting=this.conflict=null,Ae("bind-dialog").hidden=!0,Ae("control-body").inert=!1,e&&t&&document.querySelector('[data-bind="'+e.id+'"][data-slot="'+e.slot+'"]')?.focus({preventScroll:!0})}key(t){if(t==="Escape"){this.dismiss();return}if(this.conflict){(t==="Enter"||t==="Space")&&(document.activeElement===Ae("bind-cancel")?this.dismiss():this.commit(this.conflict));return}if((t==="Enter"||t==="Space")&&document.activeElement===Ae("bind-clear")&&!Ae("bind-clear").hidden){this.assign(null);return}if(this.tab==="keys"){if(!kd(t)){Ae("bind-message").textContent="That key is reserved. Choose another.";return}this.assign(t)}}button(t){this.conflict?(t===0&&this.commit(this.conflict),t===1&&this.dismiss()):this.tab==="pad"?this.assign(t):t===1&&this.dismiss()}assign(t){let{id:e,slot:i}=this.waiting,n=this.tab==="keys",r=this.draft[this.tab],o=(a,c)=>n?r[a][c]:r[a];if(o(e,i)===t){this.dismiss();return}if(t!==null)for(let[a]of Po)for(let c=0;c<(n?2:1);c++){if(o(a,c)!==t)continue;let l=o(e,i)??(n&&a!==e&&!c&&!r[a][1]?r[e][0]:null);this.conflict={code:t,other:a,index:c};let h=n?Lo(t):il(t),f=l==null?"":" with "+(n?Lo(l):il(l));Ae("bind-message").textContent=h+" is assigned to "+Lg(a)+". Swap"+f+"?",Ae("bind-clear").hidden=!0,Ae("bind-swap").hidden=!1,Ae("bind-swap").focus();return}this.commit({code:t})}commit({code:t,other:e,index:i}){let{id:n,slot:r}=this.waiting,o=this.tab==="keys",a=this.draft[this.tab];o?(e&&e!==n&&r===1&&!a[n][1]&&!i&&!a[e][1]&&(r=0),e&&(a[e][i]=a[n][r]),a[n][r]=t,e&&!a[e][0]&&a[e].reverse()):(e&&(a[e]=a[n]),a[n]=t);let c=Ae("control-scroll").scrollTop;this.render(),Ae("control-scroll").scrollTop=c,this.dismiss()}live(){let t=this.input.read(this.draft);for(let[e,i]of[["gas",t.gas],["stop",t.stop],["left",-t.steer],["right",t.steer],["drift",+t.drift],["nitro",+t.nitro]]){let n=Ae("meter-"+e),r=Math.max(0,Math.round(i*100));n.dataset.value!==String(r)&&(n.dataset.value=r,n.classList.toggle("on",r>0),n.style.setProperty("--level",r+"%"))}}};var{max:iM,min:c5,abs:nl,sign:nM,hypot:Og}=Math,zd=.05,af=class{constructor(t){this.game=t,this.latched=!1,this.stickBusy=!1,this.triggerBusy=!1,this.keys=new Set,this.touches=new Map,this.drag=new Map,this.previous=[],this.pad=null,this.blockedPad=new Set,this.stickBlocked=!1,this.recheckFocus=!1,this.padUnavailable=!1,this.lostPad=!1,this.waitForPad=!1,this.device=t.ui.game.classList.contains("touch")?"touch":"keys",this.config=kg(),this.editor=new of(this),this.refresh(),this.online=new rf(t);let e=t.view.canvas,i=t.state,n=(l,h)=>{if(l==="reset"&&i.modal==="pause"){if(document.getElementById("pause-recover").disabled)return;t.act("resume")}t.act(l,h)},r=()=>t.audio.arm();document.addEventListener("keydown",l=>{if(l.isComposing||l.ctrlKey||l.metaKey||l.altKey)return;r();let h=l.code,f=l.target?.matches("button:focus-visible");if(i.modal==="online"&&l.target?.matches("input")&&h!=="Escape"){h==="Enter"&&l.target.id==="room-input"&&(l.preventDefault(),l.repeat||n("join"));return}let u=p=>this.config.keys[p].includes(h),d=()=>{u("gas")&&this.config.toggleGas&&!this.keys.has(h)&&(this.latched=!this.latched),this.keys.add(h)};if(this.editor.waiting){if(h==="Tab"){l.preventDefault(),this.menuFocus(l.shiftKey?-1:1);return}l.preventDefault(),l.repeat||this.editor.key(h);return}if(i.modal&&l.target?.matches("input")&&h.startsWith("Arrow")){i.modal==="controls"&&(this.keys.add(h),this.editor.live());return}if(!(h==="Tab"&&(i.modal||!t.racing&&i.phase!=="garage"))){if((h==="Enter"||h==="Space")&&f&&(i.modal||!t.racing)){l.repeat&&l.preventDefault();return}if((h==="Escape"||h==="Tab"||h==="Enter"||h==="Space"||h.startsWith("Arrow")||Object.values(this.config.keys).some(p=>p.includes(h)))&&l.preventDefault(),!l.repeat){if(this.setDevice("keys"),h==="Escape")return n("back");if(i.modal){if(i.modal==="controls"){this.keys.add(h),this.editor.live();return}if(i.modal==="online"){if(this.online.hello&&(h==="ArrowLeft"||h==="ArrowRight"))return n(h==="ArrowLeft"?"duel-prev":"duel-next");if(h==="Enter"||h==="Space")return this.online.accept();(h==="ArrowUp"||h==="ArrowDown")&&this.menuFocus(h==="ArrowUp"?-1:1);return}if(u("sound"))return n("sound");if(u("full"))return n("full");if(u("pause")&&i.modal==="pause")return n("resume");if(u("reset")&&i.modal==="pause")return n("reset");h==="Enter"&&n(i.modal==="pause"?"resume":"back"),(h==="ArrowUp"||h==="ArrowDown")&&this.menuFocus(h==="ArrowUp"?-1:1);return}if(i.phase==="roll"){if(["Enter","Space","KeyR"].includes(h)||u("skip"))return n("results")}else if(i.phase==="finish"){if(["KeyR","Enter","Space"].includes(h))return n("again");if(h==="KeyG")return n("grid")}else if(t.racing){if(u("pause"))return n("pause");if(u("reset"))return n("reset");if(u("camera"))return n("camera");d()}else if(i.phase==="grid"||i.phase==="garage"){if(i.phase==="grid"&&u("gas"))return d(),n("start");if(h==="ArrowLeft"||h==="KeyA")return n("prev");if(h==="ArrowRight"||h==="KeyD")return n("next");if(i.phase==="garage"){if(["Enter","Space","KeyG"].includes(h))return n("pick");if(h==="KeyR")return n("rev");if(h==="Tab")return n("photo")}else{if(h==="KeyH")return n("controls");if(h==="KeyG")return n("garage");if(h==="KeyO"&&!u("full")&&!u("sound"))return n("online");if(h==="Enter"||h==="Space")return n("start")}}if(u("sound"))return n("sound");if(u("full"))return n("full")}}}),document.addEventListener("keyup",l=>{this.keys.delete(l.code),this.editor.draft&&this.editor.live()}),document.addEventListener("pointerdown",l=>{if(r(),l.pointerType==="touch"?this.setDevice("touch"):l.pointerType==="mouse"&&this.device==="pad"&&this.setDevice("keys"),l.pointerType==="touch"&&l.isPrimary&&i.phase==="grid"&&!i.modal&&l.target.closest('#launch [data-act="start"]')){l.preventDefault(),n("start");return}let h=l.target.closest("[data-pad]");h&&!i.modal&&(l.preventDefault(),h.setPointerCapture(l.pointerId),this.touches.set(l.pointerId,h),h.classList.add("held"))},{capture:!0});let o=l=>{l.target?.matches("input[type=range]")&&l.type==="pointerup"&&l.target.blur(),this.drag.delete(l.pointerId);let h=this.touches.get(l.pointerId);h&&(this.touches.delete(l.pointerId),[...this.touches.values()].includes(h)||h.classList.remove("held"))};for(let l of["pointerup","pointercancel","lostpointercapture"])document.addEventListener(l,o);document.addEventListener("click",l=>{let h=l.target.closest("[data-act]");!h||h.disabled||h.dataset.act==="start"&&i.phase!=="grid"||(l.detail>0&&h.blur(),r(),n(h.dataset.act,h.dataset.id))});let a=-100;document.addEventListener("pointerover",l=>{if(l.pointerType==="touch"||performance.now()-a<64)return;let h=l.target.closest("button[data-act]");h&&!h.contains(l.relatedTarget)&&(t.audio.ui("hover"),a=performance.now())});for(let l of["sfx","music"]){let h=document.getElementById(l);h.addEventListener("input",()=>n(l,Number(h.value))),h.addEventListener("change",()=>t.audio.ui())}e.addEventListener("pointerdown",l=>{i.modal||i.phase!=="garage"||(e.setPointerCapture(l.pointerId),this.drag.set(l.pointerId,[l.clientX,l.clientY]))}),e.addEventListener("pointermove",l=>{let h=this.drag.get(l.pointerId);if(!h||i.phase!=="garage")return;let f=t.view,u=h[0]-l.clientX,d=l.clientY-h[1];if(this.drag.size===1)f.orbit-=u*7.126/e.clientWidth,f.orbitY=ut(f.orbitY+d*6/e.clientHeight,.385,4.476);else{let p=Array.from(this.drag.values()).find(x=>x!==h);p&&this.zoom((Og(p[0]-h[0],p[1]-h[1])-Og(p[0]-l.clientX,p[1]-l.clientY))*.004)}h[0]=l.clientX,h[1]=l.clientY}),e.addEventListener("wheel",l=>{i.phase==="garage"&&(l.preventDefault(),this.zoom(l.deltaY*986e-6))},{passive:!1}),document.addEventListener("contextmenu",l=>{l.target.closest("canvas,button")&&l.preventDefault()});let c=()=>{this.recheckFocus=!0,this.clear(),t.focus(!1)};window.addEventListener("blur",c),window.addEventListener("focus",()=>t.focus(!0)),window.addEventListener("gamepadconnected",()=>{this.padUnavailable=!1}),document.addEventListener("visibilitychange",()=>{document.hidden?c():t.focus(!0)})}setDevice(t){t!==this.device&&(t!=="keys"&&(this.latched=!1),this.device=t,this.refresh())}label(t,e=!1){return Fd(this.config,this.device,t,e)}refresh(){this.game.ui.game.classList.toggle("touch",this.device==="touch"),this.game.ui.bindings(this),this.layout(this.config)}layout(t){let e=this.game.ui.game.style;e.setProperty("--pad-size",t.size*.01),e.setProperty("--pad-side",t.inset+"vw"),e.setProperty("--pad-lift",t.lift+"vh")}zoom(t){let e=this.game.view;e.autoDistance=ut(e.autoDistance+t,.505,1.27)}clear(){this.latched=!1;for(let t of this.touches.values())t.classList.remove("held");this.touches.clear(),this.drag.clear(),this.keys.clear(),this.blockHeld()}blockHeld(){this.pad?.buttons.forEach((t,e)=>{(t.value>zd||t.pressed)&&this.blockedPad.add(e)}),this.stickBlocked=nl(this.pad?.axes[0]||0)>this.config.dead/100}menuFocus(t){let e=this.editor.waiting?"#bind-dialog":"#modal",i=Array.from(document.querySelector(e).querySelectorAll("button:not(:disabled),input")).filter(r=>!r.closest("[inert]")&&r.getClientRects().length);if(!i.length)return;let n=i.indexOf(document.activeElement);i[n<0?Math.min(1,i.length-1):(n+t+i.length)%i.length].focus({preventScroll:!1})}poll(){if(!this.game.focused||document.hidden||this.padUnavailable)return;let t=this.pad,e=this.editor,i;try{let p=navigator.getGamepads?.();if(p){for(let x of p)if(x?.connected&&x.buttons.length>=12&&(i||(i=x),t&&x.index===t.index&&x.id===t.id)){i=x;break}}}catch{this.padUnavailable=!0}if(this.pad=i,t?.index!==i?.index||t?.id!==i?.id){let p=t&&(this.device==="pad"||this.stickBusy||this.triggerBusy);this.previous=[],this.blockedPad.clear(),this.stickBusy=this.triggerBusy=this.stickBlocked=!1,t&&(this.waitForPad=!0),t&&e.waiting&&e.tab==="pad"&&e.dismiss(),p&&(this.setDevice(matchMedia("(pointer:coarse)").matches?"touch":"keys"),this.game.racing&&(this.lostPad=!0,this.game.state.modal?this.game.ui.padNotice():this.game.act("pause"))),i&&this.waitForPad&&(this.blockHeld(),this.waitForPad=!1),e.connection()}if(this.recheckFocus&&(this.blockHeld(),this.recheckFocus=!1),!i){e.draft&&e.live();return}let n=i.buttons.map(p=>p.pressed||p.value>.54);for(let p of this.blockedPad)!n[p]&&!(i.buttons[p]?.value>zd)&&this.blockedPad.delete(p);nl(i.axes[0]||0)<=this.config.dead/100&&(this.stickBlocked=!1),e.draft&&e.live();let r=this.previous,o=p=>p!=null&&n[p]&&!r[p]&&!this.blockedPad.has(p);this.previous=n;let a=n.findIndex((p,x)=>o(x)),c=this.game,l=c.state,h=p=>c.act(p),f=p=>o(this.config.pad[p]);a>=0&&(c.audio.arm(),this.setDevice("pad"));let u=!this.stickBlocked&&nl(i.axes[0])>iM(.24,this.config.dead/100),d=i.buttons.some((p,x)=>!this.blockedPad.has(x)&&p.value>.14);if((u&&!this.stickBusy||d&&!this.triggerBusy)&&this.setDevice("pad"),this.stickBusy=u,this.triggerBusy=d,e.waiting){a>=0&&e.button(a);return}if(l.modal){if(o(1)||o(9))h("back");else if(l.modal==="pause"&&f("reset")&&!o(0)&&!o(12)&&!o(13))document.getElementById("pause-recover").click();else if(o(12)||o(13))this.menuFocus(o(12)?-1:1);else if(o(0))document.activeElement?.closest("#modal")?document.activeElement.click():l.modal==="online"?this.online.accept():h("back");else if(o(14)||o(15)){let p=document.activeElement;if(l.modal==="online"&&this.online.hello)return h(o(14)?"duel-prev":"duel-next");if(p?.matches("input[type=range]")){let x=p.name==="dead"?10:p.name?1:5;o(14)?p.stepDown(x):p.stepUp(x),p.dispatchEvent(new Event("input",{bubbles:!0}))}else this.menuFocus(o(14)?-1:1)}}else if(l.phase==="garage"||l.phase==="grid")o(14)||o(4)?h("prev"):o(15)||o(5)?h("next"):o(0)||o(9)?(this.blockedPad.add(a),h(l.phase==="garage"?"pick":"start")):o(1)?h("back"):l.phase==="grid"&&o(2)?h("online"):o(3)?h(l.phase==="grid"?"garage":"photo"):o(8)&&l.phase==="grid"&&h("controls"),l.phase==="garage"&&!this.stickBlocked&&nl(i.axes[0])>this.config.dead/100&&(c.view.orbit+=i.axes[0]*.033);else if(l.phase==="roll")(o(0)||o(9)||o(1)||f("skip"))&&h("results");else if(l.phase==="finish")o(0)?h("again"):o(1)&&h("grid");else for(let p of["pause","reset","camera","sound","full"])if(f(p)){h(p);break}}read(t=this.config){let e=this.keys,i=this.game.focused&&!this.recheckFocus?this.pad:null,n={};for(let u of this.touches.values())n[u.dataset.pad]=1;let r=u=>n[u]||(u==="gas"&&t.toggleGas&&!this.editor.draft?this.latched:t.keys[u].some(d=>e.has(d))),o=u=>{if(r(u))return 1;let d=t.pad[u];if(d==null||this.blockedPad.has(d))return 0;let p=i?.buttons[d];return p&&p.value>zd?p.value:0},a=+!!r("left"),c=+!!r("right"),l=this.stickBlocked?0:i?.axes[0]||0,h=t.dead/100,f=nM(l)*ut((nl(l)-h)/(1-h),0,1)**1.267;return{gas:o("gas"),stop:o("stop"),steer:a||c?c-a:ut(f+o("right")-o("left"),-1,1),sensitivity:t.sensitivity/100,nitro:o("nitro")>.52,drift:o("drift")>.5,back:o("back")>.5}}};var Zs={options:"breakwater.1.options",times:"breakwater.1.records"},Fg=s=>"tides-siren-"+s.level+"-"+s.player.spec.id;function zg(s,t){try{return JSON.parse(localStorage.getItem(s))||t}catch{return t}}function No(s,t){try{localStorage.setItem(s,JSON.stringify(t))}catch{}}var lf=()=>new Promise(s=>requestAnimationFrame(s)),Bg=matchMedia("(pointer:coarse)").matches;function sM(){let s=zg(Zs.options,{}),t={quality:Bg?0:1,level:1,id:0,voice:!0,motion:!matchMedia("(prefers-reduced-motion: reduce)").matches,mute:!1,sfx:84,music:52,miles:!1,ghost:0,broadcast:!1};for(let e of Object.keys(t))typeof t[e]==typeof s[e]&&(t[e]=s[e]);for(let[e,i]of[["id",4],["level",2],["ghost",2],["sfx",100],["music",100],["quality",2]])t[e]=ut(Math.round(t[e]),0,i);return t}function Ur(s,t){Qt("load-fill").style.transform="scaleX("+s+")",Qt("stage").textContent=t,Qt("percent").textContent=Math.floor(s*100)+"%"}function Vg(s){console.error(s.stack||s),Qt("game").dataset.phase="boot",Qt("stage").textContent="Start interrupted",Qt("percent").textContent="";let t=Qt("boot-error");t.hidden=!1,t.innerHTML="This game needs a browser with WebGL 2 and hardware acceleration. Reopen in a current browser if the graphics device is unavailable.<button>Try again</button>",t.querySelector("button").onclick=()=>location.reload()}var Bd=class{constructor(t,e,i,n){this.p=t,this.race=i,this.audio=n,this.view=e,this.selected=t.id,this.records=zg(Zs.times,{}),(typeof this.records!="object"||Array.isArray(this.records))&&(this.records={}),this.state={phase:"boot",modal:"",paused:!1,back:!1,snap:!1,motion:t.motion,ghost:t.ghost,broadcast:t.broadcast,rollTime:0,resultTime:0},Bg&&Qt("game").classList.add("touch"),document.fullscreenEnabled||(document.querySelector(".full").hidden=!0),this.ui=new Vh(i,t,n),this.input=new af(this),this.last=0,this.acc=0,this.focused=!0,this.budget=new Lh,this.drawn=!1,this.qualityGrace=0,this.run=this.run.bind(this),this.showGrid(!1),this.ui.gauges.update(i,0,i.player.rpm),window.addEventListener("resize",()=>{e.resize(),this.drawn=!1,this.state.snap=!0,this.qualityGrace=1}),e.canvas.addEventListener("webglcontextlost",r=>{r.preventDefault(),this.focus(!1),Vg(new Error("Graphics context lost"))}),requestAnimationFrame(this.run)}phase(t){this.state.phase=t,this.state.snap=!0,this.state.back=!1,this.ui.setPhase(t),document.activeElement?.blur(),this.modal(""),this.qualityGrace=1.037}modal(t){let e=this.state.modal;e==="controls"&&this.input.editor.close(),this.state.modal=t,this.state.paused=!!t,this.ui.modal(t),this.drawn=!1,this.last=performance.now(),this.qualityGrace=.98,(t||e||!this.racing)&&this.input.clear(),document.activeElement?.blur(),t==="controls"&&this.input.editor.open()}focus(t){this.focused=t,t?(this.audio.armed&&this.audio.arm(),this.last=performance.now()):(!this.state.modal&&this.racing&&this.modal("pause"),document.hidden&&this.audio.hide())}get racing(){return this.state.phase==="race"}showGrid(t=!0){this.state.rollTime=this.state.resultTime=0,t&&this.race.reset(this.p.id,this.p.level),this.selected=this.p.id,this.view.reset(),this.audio.reset(this.race),this.ui.reset(),this.phase("grid"),this.acc=0,this.state.back=!1}start(t=performance.now()){this.state.phase!=="grid"&&(this.showGrid(),t=performance.now()),this.phase("race"),this.race.launch(1),this.launchAssist=.886,this.acc=0;let e=this.records[Fg(this.race)]?.best;this.ui.personal=Number.isFinite(e)&&e>0?e:1/0,this.race.ghost=this.p.ghost?new Ga(this.race):null,this.audio.green(),this.last=performance.now();let i=ut((this.last-t)*.001,0,.105);i>=hi?this.advance(i,this.input.read()):(this.acc=i,this.ui.update(this.state,0))}end(){if(this.state.phase!=="race")return;let{result:t}=this.race,e=Fg(this.race),i=this.records[e],n=Number.isFinite(i?.time)&&i.time>0?i.time:1/0,r=Math.min(...t.laps,this.ui.personal);this.records[e]={best:r,time:Math.min(n,t.time)},No(Zs.times,this.records),this.phase("roll"),this.state.rollTime=0,this.ui.finish(t.time<n,n),this.p.ghost&&this.race.ghost?.save()===!1&&this.ui.toast("Ghost storage unavailable")}results(){this.state.phase==="roll"&&(this.phase("finish"),this.state.resultTime=0,this.ui.classify())}act(t,e){let i=this.state,n=this.p,r=this.view,o=this.ui,a=this.audio,c=i.phase==="garage";if(t==="results"||t==="back"&&i.phase==="roll"){this.results();return}if(t==="back")if(o.game.classList.contains("photo"))t="photo";else if(i.modal==="pause")t="resume";else if(i.modal){a.ui("back"),this.modal(this.racing?"pause":"");return}else if(this.racing)t="pause";else if(c||i.phase==="finish")t="grid";else return;if(t==="sound"){n.mute=!n.mute,a.settings(),o.settings(),o.toast(n.mute?"Sound off":"Sound on"),No(Zs.options,n),n.mute||a.ui();return}if(t==="full"){a.ui(),(document.fullscreenElement?document.exitFullscreen?.():document.documentElement.requestFullscreen?.())?.catch(()=>o.toast("Full screen unavailable"));return}if(t==="music"||t==="sfx"){n[t]=e,n.mute=!1,a.settings(),o.settings(),No(Zs.options,n);return}if(["quality","difficulty","units","voice","motion","ghost","broadcast"].includes(t)){t==="quality"&&(n.quality=(n.quality+1)%3,r.qualityMode(n.quality),this.drawn=!1),t==="difficulty"&&!this.racing&&(n.level=(n.level+1)%Pn.length,this.race.reset(n.id,n.level,this.race.seed),a.reset(this.race),o.reset(),i.modal||o.toast(["Club  /  Assisted braking","Sport  /  Manual braking","Expert  /  Quickest rivals"][n.level])),t==="ghost"&&(i.ghost=n.ghost=(n.ghost+1)%3,n.ghost?this.racing&&!this.race.ghost&&(this.race.ghost=new Ga(this.race)):this.race.ghost=null),t==="broadcast"&&n.motion&&(i.broadcast=n.broadcast=!n.broadcast),t==="units"&&(n.miles=!n.miles),t==="voice"&&(n.voice=!n.voice),t==="motion"&&(i.motion=n.motion=!n.motion),a.ui("choose"),o.settings(),No(Zs.options,n);return}switch(t){case"start":case"again":{let l=performance.now();a.ui("start"),this.start(l);break}case"grid":a.ui("back"),this.showGrid();break;case"pause":this.racing&&(a.ui("back"),this.modal("pause"));break;case"resume":a.ui("start"),this.modal("");break;case"settings":case"controls":a.ui(),this.modal(t);break;case"garage":if(i.phase!=="grid")return;a.ui("choose"),r.autoDistance=1,r.enterGarage(),this.phase("garage"),o.preview(this.selected);break;case"pick":n.id=this.selected,No(Zs.options,n),a.ui("choose"),this.showGrid();break;case"prev":case"next":case"preview":if(!c&&i.phase!=="grid")return;this.selected=t==="preview"?Number(e):_o(this.selected+(t==="prev"?-1:1),xi.length),c?(r.garagePick(this.selected),o.preview(this.selected)):(n.id=this.selected,No(Zs.options,n),this.race.reset(n.id,n.level,this.race.seed),r.reset(),a.reset(this.race),o.reset(),i.snap=!0),a.ui("choose");break;case"photo":c&&(o.game.classList.toggle("photo"),r.photo=o.game.classList.contains("photo"),a.ui());break;case"rev":c&&(a.rev(xi[this.selected]),r.revTime=r.t);break;case"camera":if(!this.racing)return;r.mode=(r.mode+1)%3,i.snap=!0,a.ui("choose"),o.toast(["Chase","Wide chase","Bumper"][r.mode],900);break;case"reset":i.phase==="race"&&!this.race.player.blink&&(this.race.resetCar(),i.snap=!0);break}}dispatch(){for(let t of this.race.events)this.audio.event(t,this.race),this.ui.event(t),(t.type==="wall"||t.type==="contact")&&(this.view.fx.impact(t),(t.car.isPlayer||t.other?.isPlayer)&&this.view.hit(t.strength));this.race.events.length=0}advance(t,e){let i=this.state,n=this.race;if(i.phase==="race"){for(i.back=e.back,this.acc+=t,this.launchAssist>0&&(this.launchAssist-=t,!e.stop&&!e.drift&&(e.gas=1));this.acc>=hi&&!n.complete;)n.tick(e),this.acc-=hi;if(this.dispatch(),n.complete){this.end();return}}else if(i.phase==="roll"||i.phase==="finish"){for(i.rollTime+=t,this.acc+=t;this.acc>=hi;)n.tick(),this.acc-=hi;if(this.dispatch(),this.ui.margin(),i.phase==="roll"&&i.rollTime>=6.4&&this.results(),i.phase==="finish"){let r=i.resultTime;i.resultTime+=t,Math.floor(r*6)!==Math.floor(i.resultTime*6)&&this.ui.classify()}}this.racing&&this.ui.update(i,t)}adapt(t){if(this.qualityGrace>0){this.qualityGrace-=t,this.budget.reset();return}!this.focused||!this.racing||this.budget.update(t,this.view)&&(this.qualityGrace=1.46)}run(t){let e=this.state;if(document.hidden){requestAnimationFrame(this.run);return}this.input.poll(),(t<this.last||this.racing&&this.race.frame===0)&&(t=performance.now());let i=this.last===0?.016:(t-this.last)*.001,n=ut(i,0,.105);this.last=t;let r=this.input.read();e.paused||this.advance(n,r),this.audio.update(this.race,e,n,r),(!e.paused||!this.drawn)&&(this.view.render(e.paused?0:n,e),this.drawn=!0,e.snap=!1),e.paused||this.adapt(i),requestAnimationFrame(this.run)}};function rM(s){let t=document.currentScript?.src;if(s===2||!t)return!1;let e=navigator.connection,i=performance.getEntriesByName(t).at(-1),n=e?.saveData||["slow-2g","2g","3g"].includes(e?.effectiveType)||i?.transferSize>0&&i.duration>1800;try{let r="breakwater.1.lightDownload";if(!i?.transferSize)return!!n||sessionStorage.getItem(r)==="1";sessionStorage.setItem(r,n?"1":"0")}catch{}return!!n}async function oM(){let s=lg(),t=sM(),e=rM(t.quality);Ur(.02,"Unpacking race data"),await lf();let i=Qt("content"),n=JSON.parse(i.textContent);i.remove();let r=new Fh(n.sound,t,n.opening);Ur(.057,"Preparing Porto Lume");let o=0,a=0,c=0,l=!1,h=()=>!l&&Ur(.06+.41*o+.21*a+.12*c,o===0?"Surveying the circuit":o<.45?"Building the track":o<.83?"Opening the harbor":a<1?"Loading the coast":c<1?"Preparing race audio":"Preparing the cars"),f=ug(),{art:u,ready:d,upload:p}=r0(e?{...n.art,...n.compact}:n.art,t.quality,M=>{a=M,h()},n.compact),x=cg(r,M=>{c=M,h()},d);await lf();let m=await s?.read(),g=Zm(m?.tiles),y=new uh(g,t.id,t.level,1+Math.floor(Math.random()*34056)),A=new Oh(Qt("world"),u,g,y,t.quality);await f,await A.create(M=>{o<.34&&M>=.34&&hg(A),o=M,h()},m),s?.save(g,A.land),await fg(A,p,(M,b)=>{l=!0,Ur(M,b)}),await lf(),pg(A),Ur(.98,"Finishing the first frame"),await dg(A.renderer),Ur(.99,"Preparing race audio"),await x(),Ur(1,"Ready to race"),await lf();let _=new Bd(t,A,y,r)}oM().catch(Vg);})();
