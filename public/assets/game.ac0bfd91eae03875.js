(()=>{/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var tp=0,Ou=1,ep=2;var Fu=1,Kl=2,Un=3,ts=0,Ai=1,Ee=2,rs=0,tr=1,ks=2,zu=3,Bu=4,ip=5,Es=100,np=101,sp=102,rp=103,op=104,ap=200,lp=201,cp=202,hp=203,bl=204,Sl=205,up=206,fp=207,dp=208,pp=209,mp=210,gp=211,xp=212,yp=213,vp=214,$l=0,tc=1,ec=2,es=3,ic=4,nc=5,sc=6,rc=7,Vu=0,_p=1,Ap=2,os=0,Mp=1,wp=2,bp=3,oc=4,Sp=5,Tp=6,Ep=7;var Hu=300,sr=301,rr=302,no=303,ac=304,or=306,ii=1e3,Ss=1001,Tl=1002,Yi=1003,Cp=1004;var fa=1005;var Ye=1006,lc=1007;var Qi=1008;var mi=1009,Gu=1010,Wu=1011,so=1012,cc=1013,as=1014,rn=1015,Ri=1016,hc=1017,uc=1018,ro=1020,qu=35902,Xu=35899,Yu=1021,Qu=1022,di=1023,Qr=1026,oo=1027,fc=1028,da=1029,ls=1030,dc=1031;var pc=1033,pa=33776,ma=33777,ga=33778,xa=33779,mc=35840,gc=35841,xc=35842,yc=35843,vc=36196,_c=37492,Ac=37496,Mc=37808,wc=37809,bc=37810,Sc=37811,Tc=37812,Ec=37813,Cc=37814,Dc=37815,Rc=37816,Ic=37817,Lc=37818,Pc=37819,Nc=37820,Uc=37821,kc=36492,Oc=36494,Fc=36495,zc=36283,Bc=36284,Vc=36285,Hc=36286;var Ho=2300,El=2301,wl=2302,Du=2400,Ru=2401,Iu=2402;var Dp=3200,Rp=3201;var Zu=0,Ip=1,cs="",si="srgb",is="srgb-linear",Go="linear",Ie="srgb";var $s=7680;var Lu=519,Lp=512,Pp=513,Np=514,ju=515,Up=516,kp=517,Op=518,Fp=519,Cl=35044,hs=35048;var Ju="300 es",Xi=2e3,Wo=2001;var ns=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let n=i[t];if(n!==void 0){let r=n.indexOf(e);r!==-1&&n.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let n=i.slice(0);for(let r=0,o=n.length;r<o;r++)n[r].call(this,t);t.target=null}}},Si=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Jh=Math.PI/180,Dl=180/Math.PI;function Ts(){let s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Si[s&255]+Si[s>>8&255]+Si[s>>16&255]+Si[s>>24&255]+"-"+Si[t&255]+Si[t>>8&255]+"-"+Si[t>>16&15|64]+Si[t>>24&255]+"-"+Si[e&63|128]+Si[e>>8&255]+"-"+Si[e>>16&255]+Si[e>>24&255]+Si[i&255]+Si[i>>8&255]+Si[i>>16&255]+Si[i>>24&255]).toLowerCase()}function me(s,t,e){return Math.max(t,Math.min(e,s))}function vg(s,t){return(s%t+t)%t}function Kh(s,t,e){return(1-e)*s+e*t}function In(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function Ne(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}var ee=class s{constructor(t=0,e=0){s.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,n=t.elements;return this.x=n[0]*e+n[3]*i+n[6],this.y=n[1]*e+n[4]*i+n[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=me(this.x,t.x,e.x),this.y=me(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=me(this.x,t,e),this.y=me(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(me(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(me(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),n=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*n+t.x,this.y=r*n+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Sn=class{constructor(t=0,e=0,i=0,n=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=n}static slerpFlat(t,e,i,n,r,o,a){let c=i[n+0],l=i[n+1],h=i[n+2],u=i[n+3],f=r[o+0],d=r[o+1],p=r[o+2],x=r[o+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=f,t[e+1]=d,t[e+2]=p,t[e+3]=x;return}if(u!==x||c!==f||l!==d||h!==p){let g=1-a,m=c*f+l*d+h*p+u*x,y=m>=0?1:-1,A=1-m*m;if(A>Number.EPSILON){let M=Math.sqrt(A),b=Math.atan2(M,m*y);g=Math.sin(g*b)/M,a=Math.sin(a*b)/M}let _=a*y;if(c=c*g+f*_,l=l*g+d*_,h=h*g+p*_,u=u*g+x*_,g===1-a){let M=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=M,l*=M,h*=M,u*=M}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,n,r,o){let a=i[n],c=i[n+1],l=i[n+2],h=i[n+3],u=r[o],f=r[o+1],d=r[o+2],p=r[o+3];return t[e]=a*p+h*u+c*d-l*f,t[e+1]=c*p+h*f+l*u-a*d,t[e+2]=l*p+h*d+a*f-c*u,t[e+3]=h*p-a*u-c*f-l*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,n){return this._x=t,this._y=e,this._z=i,this._w=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,n=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(i/2),h=a(n/2),u=a(r/2),f=c(i/2),d=c(n/2),p=c(r/2);switch(o){case"XYZ":this._x=f*h*u+l*d*p,this._y=l*d*u-f*h*p,this._z=l*h*p+f*d*u,this._w=l*h*u-f*d*p;break;case"YXZ":this._x=f*h*u+l*d*p,this._y=l*d*u-f*h*p,this._z=l*h*p-f*d*u,this._w=l*h*u+f*d*p;break;case"ZXY":this._x=f*h*u-l*d*p,this._y=l*d*u+f*h*p,this._z=l*h*p+f*d*u,this._w=l*h*u-f*d*p;break;case"ZYX":this._x=f*h*u-l*d*p,this._y=l*d*u+f*h*p,this._z=l*h*p-f*d*u,this._w=l*h*u+f*d*p;break;case"YZX":this._x=f*h*u+l*d*p,this._y=l*d*u+f*h*p,this._z=l*h*p-f*d*u,this._w=l*h*u-f*d*p;break;case"XZY":this._x=f*h*u-l*d*p,this._y=l*d*u-f*h*p,this._z=l*h*p+f*d*u,this._w=l*h*u+f*d*p;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,n=Math.sin(i);return this._x=t.x*n,this._y=t.y*n,this._z=t.z*n,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],n=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],h=e[6],u=e[10],f=i+a+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-c)*d,this._y=(r-l)*d,this._z=(o-n)*d}else if(i>a&&i>u){let d=2*Math.sqrt(1+i-a-u);this._w=(h-c)/d,this._x=.25*d,this._y=(n+o)/d,this._z=(r+l)/d}else if(a>u){let d=2*Math.sqrt(1+a-i-u);this._w=(r-l)/d,this._x=(n+o)/d,this._y=.25*d,this._z=(c+h)/d}else{let d=2*Math.sqrt(1+u-i-a);this._w=(o-n)/d,this._x=(r+l)/d,this._y=(c+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(me(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let n=Math.min(1,e/i);return this.slerp(t,n),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,n=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,h=e._w;return this._x=i*h+o*a+n*l-r*c,this._y=n*h+o*c+r*a-i*l,this._z=r*h+o*l+i*c-n*a,this._w=o*h-i*a-n*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let i=this._x,n=this._y,r=this._z,o=this._w,a=o*t._w+i*t._x+n*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=i,this._y=n,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let d=1-e;return this._w=d*o+e*this._w,this._x=d*i+e*this._x,this._y=d*n+e*this._y,this._z=d*r+e*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,a),u=Math.sin((1-e)*h)/l,f=Math.sin(e*h)/l;return this._w=o*u+this._w*f,this._x=i*u+this._x*f,this._y=n*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),n=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(n*Math.sin(t),n*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},B=class s{constructor(t=0,e=0,i=0){s.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(bd.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(bd.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,n=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*n,this.y=r[1]*e+r[4]*i+r[7]*n,this.z=r[2]*e+r[5]*i+r[8]*n,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,n=this.z,r=t.elements,o=1/(r[3]*e+r[7]*i+r[11]*n+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*n+r[12])*o,this.y=(r[1]*e+r[5]*i+r[9]*n+r[13])*o,this.z=(r[2]*e+r[6]*i+r[10]*n+r[14])*o,this}applyQuaternion(t){let e=this.x,i=this.y,n=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*n-a*i),h=2*(a*e-r*n),u=2*(r*i-o*e);return this.x=e+c*l+o*u-a*h,this.y=i+c*h+a*l-r*u,this.z=n+c*u+r*h-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,n=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*n,this.y=r[1]*e+r[5]*i+r[9]*n,this.z=r[2]*e+r[6]*i+r[10]*n,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=me(this.x,t.x,e.x),this.y=me(this.y,t.y,e.y),this.z=me(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=me(this.x,t,e),this.y=me(this.y,t,e),this.z=me(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(me(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,n=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=n*c-r*a,this.y=r*o-i*c,this.z=i*a-n*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return $h.copy(this).projectOnVector(t),this.sub($h)}reflect(t){return this.sub($h.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(me(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,n=this.z-t.z;return e*e+i*i+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let n=Math.sin(e)*t;return this.x=n*Math.sin(i),this.y=Math.cos(e)*t,this.z=n*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),n=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=n,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},$h=new B,bd=new Sn,de=class s{constructor(t,e,i,n,r,o,a,c,l){s.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,n,r,o,a,c,l)}set(t,e,i,n,r,o,a,c,l){let h=this.elements;return h[0]=t,h[1]=n,h[2]=a,h[3]=e,h[4]=r,h[5]=c,h[6]=i,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,n=e.elements,r=this.elements,o=i[0],a=i[3],c=i[6],l=i[1],h=i[4],u=i[7],f=i[2],d=i[5],p=i[8],x=n[0],g=n[3],m=n[6],y=n[1],A=n[4],_=n[7],M=n[2],b=n[5],S=n[8];return r[0]=o*x+a*y+c*M,r[3]=o*g+a*A+c*b,r[6]=o*m+a*_+c*S,r[1]=l*x+h*y+u*M,r[4]=l*g+h*A+u*b,r[7]=l*m+h*_+u*S,r[2]=f*x+d*y+p*M,r[5]=f*g+d*A+p*b,r[8]=f*m+d*_+p*S,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],n=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8];return e*o*h-e*a*l-i*r*h+i*a*c+n*r*l-n*o*c}invert(){let t=this.elements,e=t[0],i=t[1],n=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=h*o-a*l,f=a*c-h*r,d=l*r-o*c,p=e*u+i*f+n*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/p;return t[0]=u*x,t[1]=(n*l-h*i)*x,t[2]=(a*i-n*o)*x,t[3]=f*x,t[4]=(h*e-n*c)*x,t[5]=(n*r-a*e)*x,t[6]=d*x,t[7]=(i*c-l*e)*x,t[8]=(o*e-i*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,n,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(i*c,i*l,-i*(c*o+l*a)+o+t,-n*l,n*c,-n*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(tu.makeScale(t,e)),this}rotate(t){return this.premultiply(tu.makeRotation(-t)),this}translate(t,e){return this.premultiply(tu.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let n=0;n<9;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},tu=new de;function Ku(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function qo(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function zp(){let s=qo("canvas");return s.style.display="block",s}var Sd={};function Zr(s){s in Sd||(Sd[s]=!0,console.warn(s))}function Bp(s,t,e){return new Promise(function(i,n){function r(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:n();break;case s.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var Td=new de().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ed=new de().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function _g(){let s={enabled:!0,workingColorSpace:is,spaces:{},convert:function(n,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Ie&&(n.r=$n(n.r),n.g=$n(n.g),n.b=$n(n.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(n.applyMatrix3(this.spaces[r].toXYZ),n.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Ie&&(n.r=Yr(n.r),n.g=Yr(n.g),n.b=Yr(n.b))),n},workingToColorSpace:function(n,r){return this.convert(n,this.workingColorSpace,r)},colorSpaceToWorking:function(n,r){return this.convert(n,r,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===cs?Go:this.spaces[n].transfer},getToneMappingMode:function(n){return this.spaces[n].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(n,r=this.workingColorSpace){return n.fromArray(this.spaces[r].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,r,o){return n.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(n,r){return Zr("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),s.workingToColorSpace(n,r)},toWorkingColorSpace:function(n,r){return Zr("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),s.colorSpaceToWorking(n,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return s.define({[is]:{primaries:t,whitePoint:i,transfer:Go,toXYZ:Td,fromXYZ:Ed,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:si},outputColorSpaceConfig:{drawingBufferColorSpace:si}},[si]:{primaries:t,whitePoint:i,transfer:Ie,toXYZ:Td,fromXYZ:Ed,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:si}}}),s}var _e=_g();function $n(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Yr(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var Rr,Rl=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{Rr===void 0&&(Rr=qo("canvas")),Rr.width=t.width,Rr.height=t.height;let n=Rr.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),i=Rr}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=qo("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let n=i.getImageData(0,0,t.width,t.height),r=n.data;for(let o=0;o<r.length;o++)r[o]=$n(r[o]/255)*255;return i.putImageData(n,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor($n(e[i]/255)*255):e[i]=$n(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Ag=0,jr=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Ag++}),this.uuid=Ts(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},n=this.data;if(n!==null){let r;if(Array.isArray(n)){r=[];for(let o=0,a=n.length;o<a;o++)n[o].isDataTexture?r.push(eu(n[o].image)):r.push(eu(n[o]))}else r=eu(n);i.url=r}return e||(t.images[this.uuid]=i),i}};function eu(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Rl.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Mg=0,iu=new B,_i=class s extends ns{constructor(t=s.DEFAULT_IMAGE,e=s.DEFAULT_MAPPING,i=Ss,n=Ss,r=Ye,o=Qi,a=di,c=mi,l=s.DEFAULT_ANISOTROPY,h=cs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Mg++}),this.uuid=Ts(),this.name="",this.source=new jr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=n,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new ee(0,0),this.repeat=new ee(1,1),this.center=new ee(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new de,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(iu).x}get height(){return this.source.getSize(iu).y}get depth(){return this.source.getSize(iu).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let n=this[e];if(n===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}n&&i&&n.isVector2&&i.isVector2||n&&i&&n.isVector3&&i.isVector3||n&&i&&n.isMatrix3&&i.isMatrix3?n.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Hu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ii:t.x=t.x-Math.floor(t.x);break;case Ss:t.x=t.x<0?0:1;break;case Tl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ii:t.y=t.y-Math.floor(t.y);break;case Ss:t.y=t.y<0?0:1;break;case Tl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};_i.DEFAULT_IMAGE=null;_i.DEFAULT_MAPPING=Hu;_i.DEFAULT_ANISOTROPY=1;var fe=class s{constructor(t=0,e=0,i=0,n=1){s.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=n}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,n){return this.x=t,this.y=e,this.z=i,this.w=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,n=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*n+o[12]*r,this.y=o[1]*e+o[5]*i+o[9]*n+o[13]*r,this.z=o[2]*e+o[6]*i+o[10]*n+o[14]*r,this.w=o[3]*e+o[7]*i+o[11]*n+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,n,r,c=t.elements,l=c[0],h=c[4],u=c[8],f=c[1],d=c[5],p=c[9],x=c[2],g=c[6],m=c[10];if(Math.abs(h-f)<.01&&Math.abs(u-x)<.01&&Math.abs(p-g)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+x)<.1&&Math.abs(p+g)<.1&&Math.abs(l+d+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let A=(l+1)/2,_=(d+1)/2,M=(m+1)/2,b=(h+f)/4,S=(u+x)/4,E=(p+g)/4;return A>_&&A>M?A<.01?(i=0,n=.707106781,r=.707106781):(i=Math.sqrt(A),n=b/i,r=S/i):_>M?_<.01?(i=.707106781,n=0,r=.707106781):(n=Math.sqrt(_),i=b/n,r=E/n):M<.01?(i=.707106781,n=.707106781,r=0):(r=Math.sqrt(M),i=S/r,n=E/r),this.set(i,n,r,e),this}let y=Math.sqrt((g-p)*(g-p)+(u-x)*(u-x)+(f-h)*(f-h));return Math.abs(y)<.001&&(y=1),this.x=(g-p)/y,this.y=(u-x)/y,this.z=(f-h)/y,this.w=Math.acos((l+d+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=me(this.x,t.x,e.x),this.y=me(this.y,t.y,e.y),this.z=me(this.z,t.z,e.z),this.w=me(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=me(this.x,t,e),this.y=me(this.y,t,e),this.z=me(this.z,t,e),this.w=me(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(me(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Il=class extends ns{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ye,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new fe(0,0,t,e),this.scissorTest=!1,this.viewport=new fe(0,0,t,e);let n={width:t,height:e,depth:i.depth},r=new _i(n);this.textures=[];let o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(t={}){let e={minFilter:Ye,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let n=0,r=this.textures.length;n<r;n++)this.textures[n].image.width=t,this.textures[n].image.height=e,this.textures[n].image.depth=i,this.textures[n].isArrayTexture=this.textures[n].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let n=Object.assign({},t.textures[e].image);this.textures[e].source=new jr(n)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Di=class extends Il{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},Xo=class extends _i{constructor(t=null,e=1,i=1,n=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=Yi,this.minFilter=Yi,this.wrapR=Ss,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ll=class extends _i{constructor(t=null,e=1,i=1,n=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=Yi,this.minFilter=Yi,this.wrapR=Ss,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ci=class{constructor(t=new B(1/0,1/0,1/0),e=new B(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Mn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Mn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=Mn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Mn):Mn.fromBufferAttribute(r,o),Mn.applyMatrix4(t.matrixWorld),this.expandByPoint(Mn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ja.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),ja.copy(i.boundingBox)),ja.applyMatrix4(t.matrixWorld),this.union(ja)}let n=t.children;for(let r=0,o=n.length;r<o;r++)this.expandByObject(n[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Mn),Mn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Ro),Ja.subVectors(this.max,Ro),Ir.subVectors(t.a,Ro),Lr.subVectors(t.b,Ro),Pr.subVectors(t.c,Ro),vs.subVectors(Lr,Ir),_s.subVectors(Pr,Lr),Ys.subVectors(Ir,Pr);let e=[0,-vs.z,vs.y,0,-_s.z,_s.y,0,-Ys.z,Ys.y,vs.z,0,-vs.x,_s.z,0,-_s.x,Ys.z,0,-Ys.x,-vs.y,vs.x,0,-_s.y,_s.x,0,-Ys.y,Ys.x,0];return!nu(e,Ir,Lr,Pr,Ja)||(e=[1,0,0,0,1,0,0,0,1],!nu(e,Ir,Lr,Pr,Ja))?!1:(Ka.crossVectors(vs,_s),e=[Ka.x,Ka.y,Ka.z],nu(e,Ir,Lr,Pr,Ja))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Mn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Mn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Xn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Xn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Xn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Xn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Xn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Xn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Xn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Xn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Xn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Xn=[new B,new B,new B,new B,new B,new B,new B,new B],Mn=new B,ja=new Ci,Ir=new B,Lr=new B,Pr=new B,vs=new B,_s=new B,Ys=new B,Ro=new B,Ja=new B,Ka=new B,Qs=new B;function nu(s,t,e,i,n){for(let r=0,o=s.length-3;r<=o;r+=3){Qs.fromArray(s,r);let a=n.x*Math.abs(Qs.x)+n.y*Math.abs(Qs.y)+n.z*Math.abs(Qs.z),c=t.dot(Qs),l=e.dot(Qs),h=i.dot(Qs);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var wg=new Ci,Io=new B,su=new B,$e=class{constructor(t=new B,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):wg.setFromPoints(t).getCenter(i);let n=0;for(let r=0,o=t.length;r<o;r++)n=Math.max(n,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(n),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Io.subVectors(t,this.center);let e=Io.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),n=(i-this.radius)*.5;this.center.addScaledVector(Io,n/i),this.radius+=n}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(su.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Io.copy(t.center).add(su)),this.expandByPoint(Io.copy(t.center).sub(su))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Yn=new B,ru=new B,$a=new B,As=new B,ou=new B,tl=new B,au=new B,Yo=class{constructor(t=new B,e=new B(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Yn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Yn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Yn.copy(this.origin).addScaledVector(this.direction,e),Yn.distanceToSquared(t))}distanceSqToSegment(t,e,i,n){ru.copy(t).add(e).multiplyScalar(.5),$a.copy(e).sub(t).normalize(),As.copy(this.origin).sub(ru);let r=t.distanceTo(e)*.5,o=-this.direction.dot($a),a=As.dot(this.direction),c=-As.dot($a),l=As.lengthSq(),h=Math.abs(1-o*o),u,f,d,p;if(h>0)if(u=o*c-a,f=o*a-c,p=r*h,u>=0)if(f>=-p)if(f<=p){let x=1/h;u*=x,f*=x,d=u*(u+o*f+2*a)+f*(o*u+f+2*c)+l}else f=r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;else f=-r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;else f<=-p?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+l):f<=p?(u=0,f=Math.min(Math.max(-r,-c),r),d=f*(f+2*c)+l):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+l);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,u),n&&n.copy(ru).addScaledVector($a,f),d}intersectSphere(t,e){Yn.subVectors(t.center,this.origin);let i=Yn.dot(this.direction),n=Yn.dot(Yn)-i*i,r=t.radius*t.radius;if(n>r)return null;let o=Math.sqrt(r-n),a=i-o,c=i+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,n,r,o,a,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return l>=0?(i=(t.min.x-f.x)*l,n=(t.max.x-f.x)*l):(i=(t.max.x-f.x)*l,n=(t.min.x-f.x)*l),h>=0?(r=(t.min.y-f.y)*h,o=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,o=(t.min.y-f.y)*h),i>o||r>n||((r>i||isNaN(i))&&(i=r),(o<n||isNaN(n))&&(n=o),u>=0?(a=(t.min.z-f.z)*u,c=(t.max.z-f.z)*u):(a=(t.max.z-f.z)*u,c=(t.min.z-f.z)*u),i>c||a>n)||((a>i||i!==i)&&(i=a),(c<n||n!==n)&&(n=c),n<0)?null:this.at(i>=0?i:n,e)}intersectsBox(t){return this.intersectBox(t,Yn)!==null}intersectTriangle(t,e,i,n,r){ou.subVectors(e,t),tl.subVectors(i,t),au.crossVectors(ou,tl);let o=this.direction.dot(au),a;if(o>0){if(n)return null;a=1}else if(o<0)a=-1,o=-o;else return null;As.subVectors(this.origin,t);let c=a*this.direction.dot(tl.crossVectors(As,tl));if(c<0)return null;let l=a*this.direction.dot(ou.cross(As));if(l<0||c+l>o)return null;let h=-a*As.dot(au);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ge=class s{constructor(t,e,i,n,r,o,a,c,l,h,u,f,d,p,x,g){s.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,n,r,o,a,c,l,h,u,f,d,p,x,g)}set(t,e,i,n,r,o,a,c,l,h,u,f,d,p,x,g){let m=this.elements;return m[0]=t,m[4]=e,m[8]=i,m[12]=n,m[1]=r,m[5]=o,m[9]=a,m[13]=c,m[2]=l,m[6]=h,m[10]=u,m[14]=f,m[3]=d,m[7]=p,m[11]=x,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,i=t.elements,n=1/Nr.setFromMatrixColumn(t,0).length(),r=1/Nr.setFromMatrixColumn(t,1).length(),o=1/Nr.setFromMatrixColumn(t,2).length();return e[0]=i[0]*n,e[1]=i[1]*n,e[2]=i[2]*n,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,n=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),c=Math.cos(n),l=Math.sin(n),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let f=o*h,d=o*u,p=a*h,x=a*u;e[0]=c*h,e[4]=-c*u,e[8]=l,e[1]=d+p*l,e[5]=f-x*l,e[9]=-a*c,e[2]=x-f*l,e[6]=p+d*l,e[10]=o*c}else if(t.order==="YXZ"){let f=c*h,d=c*u,p=l*h,x=l*u;e[0]=f+x*a,e[4]=p*a-d,e[8]=o*l,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=d*a-p,e[6]=x+f*a,e[10]=o*c}else if(t.order==="ZXY"){let f=c*h,d=c*u,p=l*h,x=l*u;e[0]=f-x*a,e[4]=-o*u,e[8]=p+d*a,e[1]=d+p*a,e[5]=o*h,e[9]=x-f*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){let f=o*h,d=o*u,p=a*h,x=a*u;e[0]=c*h,e[4]=p*l-d,e[8]=f*l+x,e[1]=c*u,e[5]=x*l+f,e[9]=d*l-p,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){let f=o*c,d=o*l,p=a*c,x=a*l;e[0]=c*h,e[4]=x-f*u,e[8]=p*u+d,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-l*h,e[6]=d*u+p,e[10]=f-x*u}else if(t.order==="XZY"){let f=o*c,d=o*l,p=a*c,x=a*l;e[0]=c*h,e[4]=-u,e[8]=l*h,e[1]=f*u+x,e[5]=o*h,e[9]=d*u-p,e[2]=p*u-d,e[6]=a*h,e[10]=x*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(bg,t,Sg)}lookAt(t,e,i){let n=this.elements;return nn.subVectors(t,e),nn.lengthSq()===0&&(nn.z=1),nn.normalize(),Ms.crossVectors(i,nn),Ms.lengthSq()===0&&(Math.abs(i.z)===1?nn.x+=1e-4:nn.z+=1e-4,nn.normalize(),Ms.crossVectors(i,nn)),Ms.normalize(),el.crossVectors(nn,Ms),n[0]=Ms.x,n[4]=el.x,n[8]=nn.x,n[1]=Ms.y,n[5]=el.y,n[9]=nn.y,n[2]=Ms.z,n[6]=el.z,n[10]=nn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,n=e.elements,r=this.elements,o=i[0],a=i[4],c=i[8],l=i[12],h=i[1],u=i[5],f=i[9],d=i[13],p=i[2],x=i[6],g=i[10],m=i[14],y=i[3],A=i[7],_=i[11],M=i[15],b=n[0],S=n[4],E=n[8],w=n[12],v=n[1],T=n[5],C=n[9],N=n[13],L=n[2],k=n[6],z=n[10],j=n[14],V=n[3],O=n[7],G=n[11],ct=n[15];return r[0]=o*b+a*v+c*L+l*V,r[4]=o*S+a*T+c*k+l*O,r[8]=o*E+a*C+c*z+l*G,r[12]=o*w+a*N+c*j+l*ct,r[1]=h*b+u*v+f*L+d*V,r[5]=h*S+u*T+f*k+d*O,r[9]=h*E+u*C+f*z+d*G,r[13]=h*w+u*N+f*j+d*ct,r[2]=p*b+x*v+g*L+m*V,r[6]=p*S+x*T+g*k+m*O,r[10]=p*E+x*C+g*z+m*G,r[14]=p*w+x*N+g*j+m*ct,r[3]=y*b+A*v+_*L+M*V,r[7]=y*S+A*T+_*k+M*O,r[11]=y*E+A*C+_*z+M*G,r[15]=y*w+A*N+_*j+M*ct,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],n=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],h=t[2],u=t[6],f=t[10],d=t[14],p=t[3],x=t[7],g=t[11],m=t[15];return p*(+r*c*u-n*l*u-r*a*f+i*l*f+n*a*d-i*c*d)+x*(+e*c*d-e*l*f+r*o*f-n*o*d+n*l*h-r*c*h)+g*(+e*l*u-e*a*d-r*o*u+i*o*d+r*a*h-i*l*h)+m*(-n*a*h-e*c*u+e*a*f+n*o*u-i*o*f+i*c*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let n=this.elements;return t.isVector3?(n[12]=t.x,n[13]=t.y,n[14]=t.z):(n[12]=t,n[13]=e,n[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],n=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=t[9],f=t[10],d=t[11],p=t[12],x=t[13],g=t[14],m=t[15],y=u*g*l-x*f*l+x*c*d-a*g*d-u*c*m+a*f*m,A=p*f*l-h*g*l-p*c*d+o*g*d+h*c*m-o*f*m,_=h*x*l-p*u*l+p*a*d-o*x*d-h*a*m+o*u*m,M=p*u*c-h*x*c-p*a*f+o*x*f+h*a*g-o*u*g,b=e*y+i*A+n*_+r*M;if(b===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let S=1/b;return t[0]=y*S,t[1]=(x*f*r-u*g*r-x*n*d+i*g*d+u*n*m-i*f*m)*S,t[2]=(a*g*r-x*c*r+x*n*l-i*g*l-a*n*m+i*c*m)*S,t[3]=(u*c*r-a*f*r-u*n*l+i*f*l+a*n*d-i*c*d)*S,t[4]=A*S,t[5]=(h*g*r-p*f*r+p*n*d-e*g*d-h*n*m+e*f*m)*S,t[6]=(p*c*r-o*g*r-p*n*l+e*g*l+o*n*m-e*c*m)*S,t[7]=(o*f*r-h*c*r+h*n*l-e*f*l-o*n*d+e*c*d)*S,t[8]=_*S,t[9]=(p*u*r-h*x*r-p*i*d+e*x*d+h*i*m-e*u*m)*S,t[10]=(o*x*r-p*a*r+p*i*l-e*x*l-o*i*m+e*a*m)*S,t[11]=(h*a*r-o*u*r-h*i*l+e*u*l+o*i*d-e*a*d)*S,t[12]=M*S,t[13]=(h*x*n-p*u*n+p*i*f-e*x*f-h*i*g+e*u*g)*S,t[14]=(p*a*n-o*x*n-p*i*c+e*x*c+o*i*g-e*a*g)*S,t[15]=(o*u*n-h*a*n+h*i*c-e*u*c-o*i*f+e*a*f)*S,this}scale(t){let e=this.elements,i=t.x,n=t.y,r=t.z;return e[0]*=i,e[4]*=n,e[8]*=r,e[1]*=i,e[5]*=n,e[9]*=r,e[2]*=i,e[6]*=n,e[10]*=r,e[3]*=i,e[7]*=n,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],n=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,n))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),n=Math.sin(e),r=1-i,o=t.x,a=t.y,c=t.z,l=r*o,h=r*a;return this.set(l*o+i,l*a-n*c,l*c+n*a,0,l*a+n*c,h*a+i,h*c-n*o,0,l*c-n*a,h*c+n*o,r*c*c+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,n,r,o){return this.set(1,i,r,0,t,1,o,0,e,n,1,0,0,0,0,1),this}compose(t,e,i){let n=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,h=o+o,u=a+a,f=r*l,d=r*h,p=r*u,x=o*h,g=o*u,m=a*u,y=c*l,A=c*h,_=c*u,M=i.x,b=i.y,S=i.z;return n[0]=(1-(x+m))*M,n[1]=(d+_)*M,n[2]=(p-A)*M,n[3]=0,n[4]=(d-_)*b,n[5]=(1-(f+m))*b,n[6]=(g+y)*b,n[7]=0,n[8]=(p+A)*S,n[9]=(g-y)*S,n[10]=(1-(f+x))*S,n[11]=0,n[12]=t.x,n[13]=t.y,n[14]=t.z,n[15]=1,this}decompose(t,e,i){let n=this.elements,r=Nr.set(n[0],n[1],n[2]).length(),o=Nr.set(n[4],n[5],n[6]).length(),a=Nr.set(n[8],n[9],n[10]).length();this.determinant()<0&&(r=-r),t.x=n[12],t.y=n[13],t.z=n[14],wn.copy(this);let l=1/r,h=1/o,u=1/a;return wn.elements[0]*=l,wn.elements[1]*=l,wn.elements[2]*=l,wn.elements[4]*=h,wn.elements[5]*=h,wn.elements[6]*=h,wn.elements[8]*=u,wn.elements[9]*=u,wn.elements[10]*=u,e.setFromRotationMatrix(wn),i.x=r,i.y=o,i.z=a,this}makePerspective(t,e,i,n,r,o,a=Xi,c=!1){let l=this.elements,h=2*r/(e-t),u=2*r/(i-n),f=(e+t)/(e-t),d=(i+n)/(i-n),p,x;if(c)p=r/(o-r),x=o*r/(o-r);else if(a===Xi)p=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===Wo)p=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=u,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,i,n,r,o,a=Xi,c=!1){let l=this.elements,h=2/(e-t),u=2/(i-n),f=-(e+t)/(e-t),d=-(i+n)/(i-n),p,x;if(c)p=1/(o-r),x=o/(o-r);else if(a===Xi)p=-2/(o-r),x=-(o+r)/(o-r);else if(a===Wo)p=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=0,l[12]=f,l[1]=0,l[5]=u,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=p,l[14]=x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let n=0;n<16;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},Nr=new B,wn=new ge,bg=new B(0,0,0),Sg=new B(1,1,1),Ms=new B,el=new B,nn=new B,Cd=new ge,Dd=new Sn,on=class s{constructor(t=0,e=0,i=0,n=s.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=n}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,n=this._order){return this._x=t,this._y=e,this._z=i,this._order=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let n=t.elements,r=n[0],o=n[4],a=n[8],c=n[1],l=n[5],h=n[9],u=n[2],f=n[6],d=n[10];switch(e){case"XYZ":this._y=Math.asin(me(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-me(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(me(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-me(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(me(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-me(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Cd.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Cd,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Dd.setFromEuler(this),this.setFromQuaternion(Dd,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};on.DEFAULT_ORDER="XYZ";var Qo=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Tg=0,Rd=new B,Ur=new Sn,Qn=new ge,il=new B,Lo=new B,Eg=new B,Cg=new Sn,Id=new B(1,0,0),Ld=new B(0,1,0),Pd=new B(0,0,1),Nd={type:"added"},Dg={type:"removed"},kr={type:"childadded",child:null},lu={type:"childremoved",child:null},pi=class s extends ns{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Tg++}),this.uuid=Ts(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let t=new B,e=new on,i=new Sn,n=new B(1,1,1);function r(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:n},modelViewMatrix:{value:new ge},normalMatrix:{value:new de}}),this.matrix=new ge,this.matrixWorld=new ge,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Qo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ur.setFromAxisAngle(t,e),this.quaternion.multiply(Ur),this}rotateOnWorldAxis(t,e){return Ur.setFromAxisAngle(t,e),this.quaternion.premultiply(Ur),this}rotateX(t){return this.rotateOnAxis(Id,t)}rotateY(t){return this.rotateOnAxis(Ld,t)}rotateZ(t){return this.rotateOnAxis(Pd,t)}translateOnAxis(t,e){return Rd.copy(t).applyQuaternion(this.quaternion),this.position.add(Rd.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Id,t)}translateY(t){return this.translateOnAxis(Ld,t)}translateZ(t){return this.translateOnAxis(Pd,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Qn.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?il.copy(t):il.set(t,e,i);let n=this.parent;this.updateWorldMatrix(!0,!1),Lo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Qn.lookAt(Lo,il,this.up):Qn.lookAt(il,Lo,this.up),this.quaternion.setFromRotationMatrix(Qn),n&&(Qn.extractRotation(n.matrixWorld),Ur.setFromRotationMatrix(Qn),this.quaternion.premultiply(Ur.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Nd),kr.child=t,this.dispatchEvent(kr),kr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Dg),lu.child=t,this.dispatchEvent(lu),lu.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Qn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Qn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Qn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Nd),kr.child=t,this.dispatchEvent(kr),kr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,n=this.children.length;i<n;i++){let o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let n=this.children;for(let r=0,o=n.length;r<o;r++)n[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Lo,t,Eg),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Lo,Cg,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let n=this.children;for(let r=0,o=n.length;r<o;r++)n[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let n={};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.castShadow===!0&&(n.castShadow=!0),this.receiveShadow===!0&&(n.receiveShadow=!0),this.visible===!1&&(n.visible=!1),this.frustumCulled===!1&&(n.frustumCulled=!1),this.renderOrder!==0&&(n.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(n.userData=this.userData),n.layers=this.layers.mask,n.matrix=this.matrix.toArray(),n.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(n.matrixAutoUpdate=!1),this.isInstancedMesh&&(n.type="InstancedMesh",n.count=this.count,n.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(n.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(n.type="BatchedMesh",n.perObjectFrustumCulled=this.perObjectFrustumCulled,n.sortObjects=this.sortObjects,n.drawRanges=this._drawRanges,n.reservedRanges=this._reservedRanges,n.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),n.instanceInfo=this._instanceInfo.map(a=>({...a})),n.availableInstanceIds=this._availableInstanceIds.slice(),n.availableGeometryIds=this._availableGeometryIds.slice(),n.nextIndexStart=this._nextIndexStart,n.nextVertexStart=this._nextVertexStart,n.geometryCount=this._geometryCount,n.maxInstanceCount=this._maxInstanceCount,n.maxVertexCount=this._maxVertexCount,n.maxIndexCount=this._maxIndexCount,n.geometryInitialized=this._geometryInitialized,n.matricesTexture=this._matricesTexture.toJSON(t),n.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(n.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(n.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(n.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?n.background=this.background.toJSON():this.background.isTexture&&(n.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(n.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){n.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(t.shapes,u)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(n.bindMode=this.bindMode,n.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),n.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));n.material=a}else n.material=r(t.materials,this.material);if(this.children.length>0){n.children=[];for(let a=0;a<this.children.length;a++)n.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){n.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];n.animations.push(r(t.animations,c))}}if(e){let a=o(t.geometries),c=o(t.materials),l=o(t.textures),h=o(t.images),u=o(t.shapes),f=o(t.skeletons),d=o(t.animations),p=o(t.nodes);a.length>0&&(i.geometries=a),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),f.length>0&&(i.skeletons=f),d.length>0&&(i.animations=d),p.length>0&&(i.nodes=p)}return i.object=n,i;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let n=t.children[i];this.add(n.clone())}return this}};pi.DEFAULT_UP=new B(0,1,0);pi.DEFAULT_MATRIX_AUTO_UPDATE=!0;pi.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var bn=new B,Zn=new B,cu=new B,jn=new B,Or=new B,Fr=new B,Ud=new B,hu=new B,uu=new B,fu=new B,du=new fe,pu=new fe,mu=new fe,Jn=class s{constructor(t=new B,e=new B,i=new B){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,n){n.subVectors(i,e),bn.subVectors(t,e),n.cross(bn);let r=n.lengthSq();return r>0?n.multiplyScalar(1/Math.sqrt(r)):n.set(0,0,0)}static getBarycoord(t,e,i,n,r){bn.subVectors(n,e),Zn.subVectors(i,e),cu.subVectors(t,e);let o=bn.dot(bn),a=bn.dot(Zn),c=bn.dot(cu),l=Zn.dot(Zn),h=Zn.dot(cu),u=o*l-a*a;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(l*c-a*h)*f,p=(o*h-a*c)*f;return r.set(1-d-p,p,d)}static containsPoint(t,e,i,n){return this.getBarycoord(t,e,i,n,jn)===null?!1:jn.x>=0&&jn.y>=0&&jn.x+jn.y<=1}static getInterpolation(t,e,i,n,r,o,a,c){return this.getBarycoord(t,e,i,n,jn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,jn.x),c.addScaledVector(o,jn.y),c.addScaledVector(a,jn.z),c)}static getInterpolatedAttribute(t,e,i,n,r,o){return du.setScalar(0),pu.setScalar(0),mu.setScalar(0),du.fromBufferAttribute(t,e),pu.fromBufferAttribute(t,i),mu.fromBufferAttribute(t,n),o.setScalar(0),o.addScaledVector(du,r.x),o.addScaledVector(pu,r.y),o.addScaledVector(mu,r.z),o}static isFrontFacing(t,e,i,n){return bn.subVectors(i,e),Zn.subVectors(t,e),bn.cross(Zn).dot(n)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,n){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[n]),this}setFromAttributeAndIndices(t,e,i,n){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,n),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return bn.subVectors(this.c,this.b),Zn.subVectors(this.a,this.b),bn.cross(Zn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return s.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return s.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,n,r){return s.getInterpolation(t,this.a,this.b,this.c,e,i,n,r)}containsPoint(t){return s.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return s.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,n=this.b,r=this.c,o,a;Or.subVectors(n,i),Fr.subVectors(r,i),hu.subVectors(t,i);let c=Or.dot(hu),l=Fr.dot(hu);if(c<=0&&l<=0)return e.copy(i);uu.subVectors(t,n);let h=Or.dot(uu),u=Fr.dot(uu);if(h>=0&&u<=h)return e.copy(n);let f=c*u-h*l;if(f<=0&&c>=0&&h<=0)return o=c/(c-h),e.copy(i).addScaledVector(Or,o);fu.subVectors(t,r);let d=Or.dot(fu),p=Fr.dot(fu);if(p>=0&&d<=p)return e.copy(r);let x=d*l-c*p;if(x<=0&&l>=0&&p<=0)return a=l/(l-p),e.copy(i).addScaledVector(Fr,a);let g=h*p-d*u;if(g<=0&&u-h>=0&&d-p>=0)return Ud.subVectors(r,n),a=(u-h)/(u-h+(d-p)),e.copy(n).addScaledVector(Ud,a);let m=1/(g+x+f);return o=x*m,a=f*m,e.copy(i).addScaledVector(Or,o).addScaledVector(Fr,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Vp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ws={h:0,s:0,l:0},nl={h:0,s:0,l:0};function gu(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}var jt=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let n=t;n&&n.isColor?this.copy(n):typeof n=="number"?this.setHex(n):typeof n=="string"&&this.setStyle(n)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=si){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,_e.colorSpaceToWorking(this,e),this}setRGB(t,e,i,n=_e.workingColorSpace){return this.r=t,this.g=e,this.b=i,_e.colorSpaceToWorking(this,n),this}setHSL(t,e,i,n=_e.workingColorSpace){if(t=vg(t,1),e=me(e,0,1),i=me(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,o=2*i-r;this.r=gu(o,r,t+1/3),this.g=gu(o,r,t),this.b=gu(o,r,t-1/3)}return _e.colorSpaceToWorking(this,n),this}setStyle(t,e=si){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let n;if(n=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=n[1],a=n[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(n=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=n[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=si){let i=Vp[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=$n(t.r),this.g=$n(t.g),this.b=$n(t.b),this}copyLinearToSRGB(t){return this.r=Yr(t.r),this.g=Yr(t.g),this.b=Yr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=si){return _e.workingToColorSpace(Ti.copy(this),t),Math.round(me(Ti.r*255,0,255))*65536+Math.round(me(Ti.g*255,0,255))*256+Math.round(me(Ti.b*255,0,255))}getHexString(t=si){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=_e.workingColorSpace){_e.workingToColorSpace(Ti.copy(this),e);let i=Ti.r,n=Ti.g,r=Ti.b,o=Math.max(i,n,r),a=Math.min(i,n,r),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let u=o-a;switch(l=h<=.5?u/(o+a):u/(2-o-a),o){case i:c=(n-r)/u+(n<r?6:0);break;case n:c=(r-i)/u+2;break;case r:c=(i-n)/u+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=_e.workingColorSpace){return _e.workingToColorSpace(Ti.copy(this),e),t.r=Ti.r,t.g=Ti.g,t.b=Ti.b,t}getStyle(t=si){_e.workingToColorSpace(Ti.copy(this),t);let e=Ti.r,i=Ti.g,n=Ti.b;return t!==si?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${n.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(n*255)})`}offsetHSL(t,e,i){return this.getHSL(ws),this.setHSL(ws.h+t,ws.s+e,ws.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(ws),t.getHSL(nl);let i=Kh(ws.h,nl.h,e),n=Kh(ws.s,nl.s,e),r=Kh(ws.l,nl.l,e);return this.setHSL(i,n,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,n=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*n,this.g=r[1]*e+r[4]*i+r[7]*n,this.b=r[2]*e+r[5]*i+r[8]*n,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ti=new jt;jt.NAMES=Vp;var Rg=0,Ln=class extends ns{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Rg++}),this.uuid=Ts(),this.name="",this.type="Material",this.blending=tr,this.side=ts,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=bl,this.blendDst=Sl,this.blendEquation=Es,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new jt(0,0,0),this.blendAlpha=0,this.depthFunc=es,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Lu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=$s,this.stencilZFail=$s,this.stencilZPass=$s,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let n=this[e];if(n===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}n&&n.isColor?n.set(i):n&&n.isVector3&&i&&i.isVector3?n.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==tr&&(i.blending=this.blending),this.side!==ts&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==bl&&(i.blendSrc=this.blendSrc),this.blendDst!==Sl&&(i.blendDst=this.blendDst),this.blendEquation!==Es&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==es&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Lu&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==$s&&(i.stencilFail=this.stencilFail),this.stencilZFail!==$s&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==$s&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function n(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(e){let r=n(t.textures),o=n(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let n=e.length;i=new Array(n);for(let r=0;r!==n;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},mn=class extends Ln{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new jt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new on,this.combine=Vu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Kn=Ig();function Ig(){let s=new ArrayBuffer(4),t=new Float32Array(s),e=new Uint32Array(s),i=new Uint32Array(512),n=new Uint32Array(512);for(let c=0;c<256;++c){let l=c-127;l<-27?(i[c]=0,i[c|256]=32768,n[c]=24,n[c|256]=24):l<-14?(i[c]=1024>>-l-14,i[c|256]=1024>>-l-14|32768,n[c]=-l-1,n[c|256]=-l-1):l<=15?(i[c]=l+15<<10,i[c|256]=l+15<<10|32768,n[c]=13,n[c|256]=13):l<128?(i[c]=31744,i[c|256]=64512,n[c]=24,n[c|256]=24):(i[c]=31744,i[c|256]=64512,n[c]=13,n[c|256]=13)}let r=new Uint32Array(2048),o=new Uint32Array(64),a=new Uint32Array(64);for(let c=1;c<1024;++c){let l=c<<13,h=0;for(;(l&8388608)===0;)l<<=1,h-=8388608;l&=-8388609,h+=947912704,r[c]=l|h}for(let c=1024;c<2048;++c)r[c]=939524096+(c-1024<<13);for(let c=1;c<31;++c)o[c]=c<<23;o[31]=1199570944,o[32]=2147483648;for(let c=33;c<63;++c)o[c]=2147483648+(c-32<<23);o[63]=3347054592;for(let c=1;c<64;++c)c!==32&&(a[c]=1024);return{floatView:t,uint32View:e,baseTable:i,shiftTable:n,mantissaTable:r,exponentTable:o,offsetTable:a}}function Lg(s){Math.abs(s)>65504&&console.warn("THREE.DataUtils.toHalfFloat(): Value out of range."),s=me(s,-65504,65504),Kn.floatView[0]=s;let t=Kn.uint32View[0],e=t>>23&511;return Kn.baseTable[e]+((t&8388607)>>Kn.shiftTable[e])}function Pg(s){let t=s>>10;return Kn.uint32View[0]=Kn.mantissaTable[Kn.offsetTable[t]+(s&1023)]+Kn.exponentTable[t],Kn.floatView[0]}var Jr=class{static toHalfFloat(t){return Lg(t)}static fromHalfFloat(t){return Pg(t)}},ei=new B,sl=new ee,Ng=0,Xe=class{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Ng++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Cl,this.updateRanges=[],this.gpuType=rn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let n=0,r=this.itemSize;n<r;n++)this.array[t+n]=e.array[i+n];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)sl.fromBufferAttribute(this,e),sl.applyMatrix3(t),this.setXY(e,sl.x,sl.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)ei.fromBufferAttribute(this,e),ei.applyMatrix3(t),this.setXYZ(e,ei.x,ei.y,ei.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)ei.fromBufferAttribute(this,e),ei.applyMatrix4(t),this.setXYZ(e,ei.x,ei.y,ei.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)ei.fromBufferAttribute(this,e),ei.applyNormalMatrix(t),this.setXYZ(e,ei.x,ei.y,ei.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)ei.fromBufferAttribute(this,e),ei.transformDirection(t),this.setXYZ(e,ei.x,ei.y,ei.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=In(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=Ne(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=In(e,this.array)),e}setX(t,e){return this.normalized&&(e=Ne(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=In(e,this.array)),e}setY(t,e){return this.normalized&&(e=Ne(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=In(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Ne(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=In(e,this.array)),e}setW(t,e){return this.normalized&&(e=Ne(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=Ne(e,this.array),i=Ne(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,n){return t*=this.itemSize,this.normalized&&(e=Ne(e,this.array),i=Ne(i,this.array),n=Ne(n,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this}setXYZW(t,e,i,n,r){return t*=this.itemSize,this.normalized&&(e=Ne(e,this.array),i=Ne(i,this.array),n=Ne(n,this.array),r=Ne(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Cl&&(t.usage=this.usage),t}};var Zo=class extends Xe{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var jo=class extends Xe{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var Ve=class extends Xe{constructor(t,e,i){super(new Float32Array(t),e,i)}},Ug=0,pn=new ge,xu=new pi,zr=new B,sn=new Ci,Po=new Ci,fi=new B,je=class s extends ns{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Ug++}),this.uuid=Ts(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Ku(t)?jo:Zo)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new de().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let n=this.attributes.tangent;return n!==void 0&&(n.transformDirection(t),n.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return pn.makeRotationFromQuaternion(t),this.applyMatrix4(pn),this}rotateX(t){return pn.makeRotationX(t),this.applyMatrix4(pn),this}rotateY(t){return pn.makeRotationY(t),this.applyMatrix4(pn),this}rotateZ(t){return pn.makeRotationZ(t),this.applyMatrix4(pn),this}translate(t,e,i){return pn.makeTranslation(t,e,i),this.applyMatrix4(pn),this}scale(t,e,i){return pn.makeScale(t,e,i),this.applyMatrix4(pn),this}lookAt(t){return xu.lookAt(t),xu.updateMatrix(),this.applyMatrix4(xu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(zr).negate(),this.translate(zr.x,zr.y,zr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let n=0,r=t.length;n<r;n++){let o=t[n];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Ve(i,3))}else{let i=Math.min(t.length,e.count);for(let n=0;n<i;n++){let r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ci);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new B(-1/0,-1/0,-1/0),new B(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,n=e.length;i<n;i++){let r=e[i];sn.setFromBufferAttribute(r),this.morphTargetsRelative?(fi.addVectors(this.boundingBox.min,sn.min),this.boundingBox.expandByPoint(fi),fi.addVectors(this.boundingBox.max,sn.max),this.boundingBox.expandByPoint(fi)):(this.boundingBox.expandByPoint(sn.min),this.boundingBox.expandByPoint(sn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new $e);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new B,1/0);return}if(t){let i=this.boundingSphere.center;if(sn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Po.setFromBufferAttribute(a),this.morphTargetsRelative?(fi.addVectors(sn.min,Po.min),sn.expandByPoint(fi),fi.addVectors(sn.max,Po.max),sn.expandByPoint(fi)):(sn.expandByPoint(Po.min),sn.expandByPoint(Po.max))}sn.getCenter(i);let n=0;for(let r=0,o=t.count;r<o;r++)fi.fromBufferAttribute(t,r),n=Math.max(n,i.distanceToSquared(fi));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)fi.fromBufferAttribute(a,l),c&&(zr.fromBufferAttribute(t,l),fi.add(zr)),n=Math.max(n,i.distanceToSquared(fi))}this.boundingSphere.radius=Math.sqrt(n),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,n=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Xe(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let E=0;E<i.count;E++)a[E]=new B,c[E]=new B;let l=new B,h=new B,u=new B,f=new ee,d=new ee,p=new ee,x=new B,g=new B;function m(E,w,v){l.fromBufferAttribute(i,E),h.fromBufferAttribute(i,w),u.fromBufferAttribute(i,v),f.fromBufferAttribute(r,E),d.fromBufferAttribute(r,w),p.fromBufferAttribute(r,v),h.sub(l),u.sub(l),d.sub(f),p.sub(f);let T=1/(d.x*p.y-p.x*d.y);isFinite(T)&&(x.copy(h).multiplyScalar(p.y).addScaledVector(u,-d.y).multiplyScalar(T),g.copy(u).multiplyScalar(d.x).addScaledVector(h,-p.x).multiplyScalar(T),a[E].add(x),a[w].add(x),a[v].add(x),c[E].add(g),c[w].add(g),c[v].add(g))}let y=this.groups;y.length===0&&(y=[{start:0,count:t.count}]);for(let E=0,w=y.length;E<w;++E){let v=y[E],T=v.start,C=v.count;for(let N=T,L=T+C;N<L;N+=3)m(t.getX(N+0),t.getX(N+1),t.getX(N+2))}let A=new B,_=new B,M=new B,b=new B;function S(E){M.fromBufferAttribute(n,E),b.copy(M);let w=a[E];A.copy(w),A.sub(M.multiplyScalar(M.dot(w))).normalize(),_.crossVectors(b,w);let T=_.dot(c[E])<0?-1:1;o.setXYZW(E,A.x,A.y,A.z,T)}for(let E=0,w=y.length;E<w;++E){let v=y[E],T=v.start,C=v.count;for(let N=T,L=T+C;N<L;N+=3)S(t.getX(N+0)),S(t.getX(N+1)),S(t.getX(N+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Xe(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let f=0,d=i.count;f<d;f++)i.setXYZ(f,0,0,0);let n=new B,r=new B,o=new B,a=new B,c=new B,l=new B,h=new B,u=new B;if(t)for(let f=0,d=t.count;f<d;f+=3){let p=t.getX(f+0),x=t.getX(f+1),g=t.getX(f+2);n.fromBufferAttribute(e,p),r.fromBufferAttribute(e,x),o.fromBufferAttribute(e,g),h.subVectors(o,r),u.subVectors(n,r),h.cross(u),a.fromBufferAttribute(i,p),c.fromBufferAttribute(i,x),l.fromBufferAttribute(i,g),a.add(h),c.add(h),l.add(h),i.setXYZ(p,a.x,a.y,a.z),i.setXYZ(x,c.x,c.y,c.z),i.setXYZ(g,l.x,l.y,l.z)}else for(let f=0,d=e.count;f<d;f+=3)n.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),h.subVectors(o,r),u.subVectors(n,r),h.cross(u),i.setXYZ(f+0,h.x,h.y,h.z),i.setXYZ(f+1,h.x,h.y,h.z),i.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)fi.fromBufferAttribute(t,e),fi.normalize(),t.setXYZ(e,fi.x,fi.y,fi.z)}toNonIndexed(){function t(a,c){let l=a.array,h=a.itemSize,u=a.normalized,f=new l.constructor(c.length*h),d=0,p=0;for(let x=0,g=c.length;x<g;x++){a.isInterleavedBufferAttribute?d=c[x]*a.data.stride+a.offset:d=c[x]*h;for(let m=0;m<h;m++)f[p++]=l[d++]}return new Xe(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new s,i=this.index.array,n=this.attributes;for(let a in n){let c=n[a],l=t(c,i);e.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let h=0,u=l.length;h<u;h++){let f=l[h],d=t(f,i);c.push(d)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let c in i){let l=i[c];t.data.attributes[c]=l.toJSON(t.data)}let n={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,f=l.length;u<f;u++){let d=l[u];h.push(d.toJSON(t.data))}h.length>0&&(n[c]=h,r=!0)}r&&(t.data.morphAttributes=n,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let n=t.attributes;for(let l in n){let h=n[l];this.setAttribute(l,h.clone(e))}let r=t.morphAttributes;for(let l in r){let h=[],u=r[l];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let l=0,h=o.length;l<h;l++){let u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},kd=new ge,Zs=new Yo,rl=new $e,Od=new B,ol=new B,al=new B,ll=new B,yu=new B,cl=new B,Fd=new B,hl=new B,le=class extends pi{constructor(t=new je,e=new mn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=n.length;r<o;r++){let a=n[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let i=this.geometry,n=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;e.fromBufferAttribute(n,t);let a=this.morphTargetInfluences;if(r&&a){cl.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=a[c],u=r[c];h!==0&&(yu.fromBufferAttribute(u,t),o?cl.addScaledVector(yu,h):cl.addScaledVector(yu.sub(e),h))}e.add(cl)}return e}raycast(t,e){let i=this.geometry,n=this.material,r=this.matrixWorld;n!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),rl.copy(i.boundingSphere),rl.applyMatrix4(r),Zs.copy(t.ray).recast(t.near),!(rl.containsPoint(Zs.origin)===!1&&(Zs.intersectSphere(rl,Od)===null||Zs.origin.distanceToSquared(Od)>(t.far-t.near)**2))&&(kd.copy(r).invert(),Zs.copy(t.ray).applyMatrix4(kd),!(i.boundingBox!==null&&Zs.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Zs)))}_computeIntersections(t,e,i){let n,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,x=f.length;p<x;p++){let g=f[p],m=o[g.materialIndex],y=Math.max(g.start,d.start),A=Math.min(a.count,Math.min(g.start+g.count,d.start+d.count));for(let _=y,M=A;_<M;_+=3){let b=a.getX(_),S=a.getX(_+1),E=a.getX(_+2);n=ul(this,m,t,i,l,h,u,b,S,E),n&&(n.faceIndex=Math.floor(_/3),n.face.materialIndex=g.materialIndex,e.push(n))}}else{let p=Math.max(0,d.start),x=Math.min(a.count,d.start+d.count);for(let g=p,m=x;g<m;g+=3){let y=a.getX(g),A=a.getX(g+1),_=a.getX(g+2);n=ul(this,o,t,i,l,h,u,y,A,_),n&&(n.faceIndex=Math.floor(g/3),e.push(n))}}else if(c!==void 0)if(Array.isArray(o))for(let p=0,x=f.length;p<x;p++){let g=f[p],m=o[g.materialIndex],y=Math.max(g.start,d.start),A=Math.min(c.count,Math.min(g.start+g.count,d.start+d.count));for(let _=y,M=A;_<M;_+=3){let b=_,S=_+1,E=_+2;n=ul(this,m,t,i,l,h,u,b,S,E),n&&(n.faceIndex=Math.floor(_/3),n.face.materialIndex=g.materialIndex,e.push(n))}}else{let p=Math.max(0,d.start),x=Math.min(c.count,d.start+d.count);for(let g=p,m=x;g<m;g+=3){let y=g,A=g+1,_=g+2;n=ul(this,o,t,i,l,h,u,y,A,_),n&&(n.faceIndex=Math.floor(g/3),e.push(n))}}}};function kg(s,t,e,i,n,r,o,a){let c;if(t.side===Ai?c=i.intersectTriangle(o,r,n,!0,a):c=i.intersectTriangle(n,r,o,t.side===ts,a),c===null)return null;hl.copy(a),hl.applyMatrix4(s.matrixWorld);let l=e.ray.origin.distanceTo(hl);return l<e.near||l>e.far?null:{distance:l,point:hl.clone(),object:s}}function ul(s,t,e,i,n,r,o,a,c,l){s.getVertexPosition(a,ol),s.getVertexPosition(c,al),s.getVertexPosition(l,ll);let h=kg(s,t,e,i,ol,al,ll,Fd);if(h){let u=new B;Jn.getBarycoord(Fd,ol,al,ll,u),n&&(h.uv=Jn.getInterpolatedAttribute(n,a,c,l,u,new ee)),r&&(h.uv1=Jn.getInterpolatedAttribute(r,a,c,l,u,new ee)),o&&(h.normal=Jn.getInterpolatedAttribute(o,a,c,l,u,new B),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:c,c:l,normal:new B,materialIndex:0};Jn.getNormal(ol,al,ll,f.normal),h.face=f,h.barycoord=u}return h}var Kr=class s extends je{constructor(t=1,e=1,i=1,n=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:n,heightSegments:r,depthSegments:o};let a=this;n=Math.floor(n),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],h=[],u=[],f=0,d=0;p("z","y","x",-1,-1,i,e,t,o,r,0),p("z","y","x",1,-1,i,e,-t,o,r,1),p("x","z","y",1,1,t,i,e,n,o,2),p("x","z","y",1,-1,t,i,-e,n,o,3),p("x","y","z",1,-1,t,e,i,n,r,4),p("x","y","z",-1,-1,t,e,-i,n,r,5),this.setIndex(c),this.setAttribute("position",new Ve(l,3)),this.setAttribute("normal",new Ve(h,3)),this.setAttribute("uv",new Ve(u,2));function p(x,g,m,y,A,_,M,b,S,E,w){let v=_/S,T=M/E,C=_/2,N=M/2,L=b/2,k=S+1,z=E+1,j=0,V=0,O=new B;for(let G=0;G<z;G++){let ct=G*T-N;for(let lt=0;lt<k;lt++){let At=lt*v-C;O[x]=At*y,O[g]=ct*A,O[m]=L,l.push(O.x,O.y,O.z),O[x]=0,O[g]=0,O[m]=b>0?1:-1,h.push(O.x,O.y,O.z),u.push(lt/S),u.push(1-G/E),j+=1}}for(let G=0;G<E;G++)for(let ct=0;ct<S;ct++){let lt=f+ct+k*G,At=f+ct+k*(G+1),Xt=f+(ct+1)+k*(G+1),Nt=f+(ct+1)+k*G;c.push(lt,At,Nt),c.push(At,Xt,Nt),V+=6}a.addGroup(d,V,w),d+=V,f+=j}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function ar(s){let t={};for(let e in s){t[e]={};for(let i in s[e]){let n=s[e][i];n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)?n.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=n.clone():Array.isArray(n)?t[e][i]=n.slice():t[e][i]=n}}return t}function Ii(s){let t={};for(let e=0;e<s.length;e++){let i=ar(s[e]);for(let n in i)t[n]=i[n]}return t}function Og(s){let t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function $u(s){let t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:_e.workingColorSpace}var Gc={clone:ar,merge:Ii},Fg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,zg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ae=class extends Ln{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Fg,this.fragmentShader=zg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ar(t.uniforms),this.uniformsGroups=Og(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let n in this.uniforms){let o=this.uniforms[n].value;o&&o.isTexture?e.uniforms[n]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[n]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[n]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[n]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[n]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[n]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[n]={type:"m4",value:o.toArray()}:e.uniforms[n]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let n in this.extensions)this.extensions[n]===!0&&(i[n]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}},Jo=class extends pi{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ge,this.projectionMatrix=new ge,this.projectionMatrixInverse=new ge,this.coordinateSystem=Xi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},bs=new B,zd=new ee,Bd=new ee,qe=class extends Jo{constructor(t=50,e=1,i=.1,n=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=n,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Dl*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Jh*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Dl*2*Math.atan(Math.tan(Jh*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){bs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(bs.x,bs.y).multiplyScalar(-t/bs.z),bs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(bs.x,bs.y).multiplyScalar(-t/bs.z)}getViewSize(t,e){return this.getViewBounds(t,zd,Bd),e.subVectors(Bd,zd)}setViewOffset(t,e,i,n,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Jh*.5*this.fov)/this.zoom,i=2*e,n=this.aspect*i,r=-.5*n,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*n/c,e-=o.offsetY*i/l,n*=o.width/c,i*=o.height/l}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+n,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Br=-90,Vr=1,Cs=class extends pi{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let n=new qe(Br,Vr,t,e);n.layers=this.layers,this.add(n);let r=new qe(Br,Vr,t,e);r.layers=this.layers,this.add(r);let o=new qe(Br,Vr,t,e);o.layers=this.layers,this.add(o);let a=new qe(Br,Vr,t,e);a.layers=this.layers,this.add(a);let c=new qe(Br,Vr,t,e);c.layers=this.layers,this.add(c);let l=new qe(Br,Vr,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,n,r,o,a,c]=e;for(let l of e)this.remove(l);if(t===Xi)i.up.set(0,1,0),i.lookAt(1,0,0),n.up.set(0,1,0),n.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Wo)i.up.set(0,-1,0),i.lookAt(-1,0,0),n.up.set(0,-1,0),n.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:n}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let x=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,n),t.render(e,r),t.setRenderTarget(i,1,n),t.render(e,o),t.setRenderTarget(i,2,n),t.render(e,a),t.setRenderTarget(i,3,n),t.render(e,c),t.setRenderTarget(i,4,n),t.render(e,l),i.texture.generateMipmaps=x,t.setRenderTarget(i,5,n),t.render(e,h),t.setRenderTarget(u,f,d),t.xr.enabled=p,i.texture.needsPMREMUpdate=!0}},Ko=class extends _i{constructor(t=[],e=sr,i,n,r,o,a,c,l,h){super(t,e,i,n,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Ds=class extends Di{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},n=[i,i,i,i,i,i];this.texture=new Ko(n),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},n=new Kr(5,5,5),r=new Ae({name:"CubemapFromEquirect",uniforms:ar(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Ai,blending:rs});r.uniforms.tEquirect.value=e;let o=new le(n,r),a=e.minFilter;return e.minFilter===Qi&&(e.minFilter=Ye),new Cs(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,i=!0,n=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,n);t.setRenderTarget(r)}},Re=class extends pi{constructor(){super(),this.isGroup=!0,this.type="Group"}},Bg={type:"move"},$r=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Re,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Re,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new B,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new B),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Re,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new B,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new B),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let n=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(let x of t.hand.values()){let g=e.getJointPose(x,i),m=this._getHandJoint(l,x);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,p=.005;l.inputState.pinching&&f>d+p?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&f<=d-p&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(n=e.getPose(t.targetRaySpace,i),n===null&&r!==null&&(n=r),n!==null&&(a.matrix.fromArray(n.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,n.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(n.linearVelocity)):a.hasLinearVelocity=!1,n.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(n.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Bg)))}return a!==null&&(a.visible=n!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new Re;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},$o=class s{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new jt(t),this.density=e}clone(){return new s(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Rs=class extends pi{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new on,this.environmentIntensity=1,this.environmentRotation=new on,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}},Pl=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Cl,this.updateRanges=[],this.version=0,this.uuid=Ts()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let n=0,r=this.stride;n<r;n++)this.array[t+n]=e.array[i+n];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ts()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(e,this.stride);return i.setUsage(this.usage),i}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ts()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Fi=new B,ta=class s{constructor(t,e,i,n=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=n}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)Fi.fromBufferAttribute(this,e),Fi.applyMatrix4(t),this.setXYZ(e,Fi.x,Fi.y,Fi.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Fi.fromBufferAttribute(this,e),Fi.applyNormalMatrix(t),this.setXYZ(e,Fi.x,Fi.y,Fi.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Fi.fromBufferAttribute(this,e),Fi.transformDirection(t),this.setXYZ(e,Fi.x,Fi.y,Fi.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=In(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=Ne(i,this.array)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=Ne(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=Ne(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=Ne(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=Ne(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=In(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=In(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=In(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=In(e,this.array)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=Ne(e,this.array),i=Ne(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=Ne(e,this.array),i=Ne(i,this.array),n=Ne(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=n,this}setXYZW(t,e,i,n,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=Ne(e,this.array),i=Ne(i,this.array),n=Ne(n,this.array),r=Ne(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=n,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let n=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[n+r])}return new Xe(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new s(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let n=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[n+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},er=class extends Ln{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new jt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Hr,No=new B,Gr=new B,Wr=new B,qr=new ee,Uo=new ee,Hp=new ge,fl=new B,ko=new B,dl=new B,Vd=new ee,vu=new ee,Hd=new ee,to=class extends pi{constructor(t=new er){if(super(),this.isSprite=!0,this.type="Sprite",Hr===void 0){Hr=new je;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new Pl(e,5);Hr.setIndex([0,1,2,0,2,3]),Hr.setAttribute("position",new ta(i,3,0,!1)),Hr.setAttribute("uv",new ta(i,2,3,!1))}this.geometry=Hr,this.material=t,this.center=new ee(.5,.5),this.count=1}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Gr.setFromMatrixScale(this.matrixWorld),Hp.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Wr.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Gr.multiplyScalar(-Wr.z);let i=this.material.rotation,n,r;i!==0&&(r=Math.cos(i),n=Math.sin(i));let o=this.center;pl(fl.set(-.5,-.5,0),Wr,o,Gr,n,r),pl(ko.set(.5,-.5,0),Wr,o,Gr,n,r),pl(dl.set(.5,.5,0),Wr,o,Gr,n,r),Vd.set(0,0),vu.set(1,0),Hd.set(1,1);let a=t.ray.intersectTriangle(fl,ko,dl,!1,No);if(a===null&&(pl(ko.set(-.5,.5,0),Wr,o,Gr,n,r),vu.set(0,1),a=t.ray.intersectTriangle(fl,dl,ko,!1,No),a===null))return;let c=t.ray.origin.distanceTo(No);c<t.near||c>t.far||e.push({distance:c,point:No.clone(),uv:Jn.getInterpolation(No,fl,ko,dl,Vd,vu,Hd,new ee),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}};function pl(s,t,e,i,n,r){qr.subVectors(s,e).addScalar(.5).multiply(i),n!==void 0?(Uo.x=r*qr.x-n*qr.y,Uo.y=n*qr.x+r*qr.y):Uo.copy(qr),s.copy(t),s.x+=Uo.x,s.y+=Uo.y,s.applyMatrix4(Hp)}var zi=class extends _i{constructor(t=null,e=1,i=1,n,r,o,a,c,l=Yi,h=Yi,u,f){super(null,o,a,c,l,h,n,r,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var an=class extends Xe{constructor(t,e,i,n=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=n}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Xr=new ge,Gd=new ge,ml=[],Wd=new Ci,Vg=new ge,Oo=new le,Fo=new $e,ea=class extends le{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new an(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let n=0;n<i;n++)this.setMatrixAt(n,Vg)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Ci),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Xr),Wd.copy(t.boundingBox).applyMatrix4(Xr),this.boundingBox.union(Wd)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new $e),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Xr),Fo.copy(t.boundingSphere).applyMatrix4(Xr),this.boundingSphere.union(Fo)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,n=this.morphTexture.source.data.data,r=i.length+1,o=t*r+1;for(let a=0;a<i.length;a++)i[a]=n[o+a]}raycast(t,e){let i=this.matrixWorld,n=this.count;if(Oo.geometry=this.geometry,Oo.material=this.material,Oo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Fo.copy(this.boundingSphere),Fo.applyMatrix4(i),t.ray.intersectsSphere(Fo)!==!1))for(let r=0;r<n;r++){this.getMatrixAt(r,Xr),Gd.multiplyMatrices(i,Xr),Oo.matrixWorld=Gd,Oo.raycast(t,ml);for(let o=0,a=ml.length;o<a;o++){let c=ml[o];c.instanceId=r,c.object=this,e.push(c)}ml.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new an(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let i=e.morphTargetInfluences,n=i.length+1;this.morphTexture===null&&(this.morphTexture=new zi(new Float32Array(n*this.count),n,this.count,fc,rn));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<i.length;l++)o+=i[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=n*t;r[c]=a,r.set(i,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},_u=new B,Hg=new B,Gg=new de,qi=class{constructor(t=new B(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,n){return this.normal.set(t,e,i),this.constant=n,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let n=_u.subVectors(i,e).cross(Hg.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(n,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let i=t.delta(_u),n=this.normal.dot(i);if(n===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/n;return r<0||r>1?null:e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||Gg.getNormalMatrix(t),n=this.coplanarPoint(_u).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-n.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},js=new $e,Wg=new ee(.5,.5),gl=new B,Is=class{constructor(t=new qi,e=new qi,i=new qi,n=new qi,r=new qi,o=new qi){this.planes=[t,e,i,n,r,o]}set(t,e,i,n,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(n),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Xi,i=!1){let n=this.planes,r=t.elements,o=r[0],a=r[1],c=r[2],l=r[3],h=r[4],u=r[5],f=r[6],d=r[7],p=r[8],x=r[9],g=r[10],m=r[11],y=r[12],A=r[13],_=r[14],M=r[15];if(n[0].setComponents(l-o,d-h,m-p,M-y).normalize(),n[1].setComponents(l+o,d+h,m+p,M+y).normalize(),n[2].setComponents(l+a,d+u,m+x,M+A).normalize(),n[3].setComponents(l-a,d-u,m-x,M-A).normalize(),i)n[4].setComponents(c,f,g,_).normalize(),n[5].setComponents(l-c,d-f,m-g,M-_).normalize();else if(n[4].setComponents(l-c,d-f,m-g,M-_).normalize(),e===Xi)n[5].setComponents(l+c,d+f,m+g,M+_).normalize();else if(e===Wo)n[5].setComponents(c,f,g,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),js.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),js.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(js)}intersectsSprite(t){js.center.set(0,0,0);let e=Wg.distanceTo(t.center);return js.radius=.7071067811865476+e,js.applyMatrix4(t.matrixWorld),this.intersectsSphere(js)}intersectsSphere(t){let e=this.planes,i=t.center,n=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<n)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let n=e[i];if(gl.x=n.normal.x>0?t.max.x:t.min.x,gl.y=n.normal.y>0?t.max.y:t.min.y,gl.z=n.normal.z>0?t.max.z:t.min.z,n.distanceToPoint(gl)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Dn=new ge,Rn=new Is,Nl=class s{constructor(){this.coordinateSystem=Xi}intersectsObject(t,e){if(!e.isArrayCamera||e.cameras.length===0)return!1;for(let i=0;i<e.cameras.length;i++){let n=e.cameras[i];if(Dn.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),Rn.setFromProjectionMatrix(Dn,n.coordinateSystem,n.reversedDepth),Rn.intersectsObject(t))return!0}return!1}intersectsSprite(t,e){if(!e||!e.cameras||e.cameras.length===0)return!1;for(let i=0;i<e.cameras.length;i++){let n=e.cameras[i];if(Dn.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),Rn.setFromProjectionMatrix(Dn,n.coordinateSystem,n.reversedDepth),Rn.intersectsSprite(t))return!0}return!1}intersectsSphere(t,e){if(!e||!e.cameras||e.cameras.length===0)return!1;for(let i=0;i<e.cameras.length;i++){let n=e.cameras[i];if(Dn.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),Rn.setFromProjectionMatrix(Dn,n.coordinateSystem,n.reversedDepth),Rn.intersectsSphere(t))return!0}return!1}intersectsBox(t,e){if(!e||!e.cameras||e.cameras.length===0)return!1;for(let i=0;i<e.cameras.length;i++){let n=e.cameras[i];if(Dn.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),Rn.setFromProjectionMatrix(Dn,n.coordinateSystem,n.reversedDepth),Rn.intersectsBox(t))return!0}return!1}containsPoint(t,e){if(!e||!e.cameras||e.cameras.length===0)return!1;for(let i=0;i<e.cameras.length;i++){let n=e.cameras[i];if(Dn.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),Rn.setFromProjectionMatrix(Dn,n.coordinateSystem,n.reversedDepth),Rn.containsPoint(t))return!0}return!1}clone(){return new s}};function Au(s,t){return s-t}function qg(s,t){return s.z-t.z}function Xg(s,t){return t.z-s.z}var Pu=class{constructor(){this.index=0,this.pool=[],this.list=[]}push(t,e,i,n){let r=this.pool,o=this.list;this.index>=r.length&&r.push({start:-1,count:-1,z:-1,index:-1});let a=r[this.index];o.push(a),this.index++,a.start=t,a.count=e,a.z=i,a.index=n}reset(){this.list.length=0,this.index=0}},Wi=new ge,Yg=new jt(1,1,1),qd=new Is,Qg=new Nl,xl=new Ci,Js=new $e,zo=new B,Xd=new B,Zg=new B,Mu=new Pu,Ei=new le,yl=[];function jg(s,t,e=0){let i=t.itemSize;if(s.isInterleavedBufferAttribute||s.array.constructor!==t.array.constructor){let n=s.count;for(let r=0;r<n;r++)for(let o=0;o<i;o++)t.setComponent(r+e,o,s.getComponent(r,o))}else t.array.set(s.array,e*i);t.needsUpdate=!0}function Ks(s,t){if(s.constructor!==t.constructor){let e=Math.min(s.length,t.length);for(let i=0;i<e;i++)t[i]=s[i]}else{let e=Math.min(s.length,t.length);t.set(new s.constructor(s.buffer,0,e))}}var ia=class extends le{constructor(t,e,i=e*2,n){super(new je,n),this.isBatchedMesh=!0,this.perObjectFrustumCulled=!0,this.sortObjects=!0,this.boundingBox=null,this.boundingSphere=null,this.customSort=null,this._instanceInfo=[],this._geometryInfo=[],this._availableInstanceIds=[],this._availableGeometryIds=[],this._nextIndexStart=0,this._nextVertexStart=0,this._geometryCount=0,this._visibilityChanged=!0,this._geometryInitialized=!1,this._maxInstanceCount=t,this._maxVertexCount=e,this._maxIndexCount=i,this._multiDrawCounts=new Int32Array(t),this._multiDrawStarts=new Int32Array(t),this._multiDrawCount=0,this._multiDrawInstances=null,this._matricesTexture=null,this._indirectTexture=null,this._colorsTexture=null,this._initMatricesTexture(),this._initIndirectTexture()}get maxInstanceCount(){return this._maxInstanceCount}get instanceCount(){return this._instanceInfo.length-this._availableInstanceIds.length}get unusedVertexCount(){return this._maxVertexCount-this._nextVertexStart}get unusedIndexCount(){return this._maxIndexCount-this._nextIndexStart}_initMatricesTexture(){let t=Math.sqrt(this._maxInstanceCount*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4),i=new zi(e,t,t,di,rn);this._matricesTexture=i}_initIndirectTexture(){let t=Math.sqrt(this._maxInstanceCount);t=Math.ceil(t);let e=new Uint32Array(t*t),i=new zi(e,t,t,da,as);this._indirectTexture=i}_initColorsTexture(){let t=Math.sqrt(this._maxInstanceCount);t=Math.ceil(t);let e=new Float32Array(t*t*4).fill(1),i=new zi(e,t,t,di,rn);i.colorSpace=_e.workingColorSpace,this._colorsTexture=i}_initializeGeometry(t){let e=this.geometry,i=this._maxVertexCount,n=this._maxIndexCount;if(this._geometryInitialized===!1){for(let r in t.attributes){let o=t.getAttribute(r),{array:a,itemSize:c,normalized:l}=o,h=new a.constructor(i*c),u=new Xe(h,c,l);e.setAttribute(r,u)}if(t.getIndex()!==null){let r=i>65535?new Uint32Array(n):new Uint16Array(n);e.setIndex(new Xe(r,1))}this._geometryInitialized=!0}}_validateGeometry(t){let e=this.geometry;if(!!t.getIndex()!=!!e.getIndex())throw new Error('THREE.BatchedMesh: All geometries must consistently have "index".');for(let i in e.attributes){if(!t.hasAttribute(i))throw new Error(`THREE.BatchedMesh: Added geometry missing "${i}". All geometries must have consistent attributes.`);let n=t.getAttribute(i),r=e.getAttribute(i);if(n.itemSize!==r.itemSize||n.normalized!==r.normalized)throw new Error("THREE.BatchedMesh: All attributes must have a consistent itemSize and normalized value.")}}validateInstanceId(t){let e=this._instanceInfo;if(t<0||t>=e.length||e[t].active===!1)throw new Error(`THREE.BatchedMesh: Invalid instanceId ${t}. Instance is either out of range or has been deleted.`)}validateGeometryId(t){let e=this._geometryInfo;if(t<0||t>=e.length||e[t].active===!1)throw new Error(`THREE.BatchedMesh: Invalid geometryId ${t}. Geometry is either out of range or has been deleted.`)}setCustomSort(t){return this.customSort=t,this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ci);let t=this.boundingBox,e=this._instanceInfo;t.makeEmpty();for(let i=0,n=e.length;i<n;i++){if(e[i].active===!1)continue;let r=e[i].geometryIndex;this.getMatrixAt(i,Wi),this.getBoundingBoxAt(r,xl).applyMatrix4(Wi),t.union(xl)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new $e);let t=this.boundingSphere,e=this._instanceInfo;t.makeEmpty();for(let i=0,n=e.length;i<n;i++){if(e[i].active===!1)continue;let r=e[i].geometryIndex;this.getMatrixAt(i,Wi),this.getBoundingSphereAt(r,Js).applyMatrix4(Wi),t.union(Js)}}addInstance(t){if(this._instanceInfo.length>=this.maxInstanceCount&&this._availableInstanceIds.length===0)throw new Error("THREE.BatchedMesh: Maximum item count reached.");let i={visible:!0,active:!0,geometryIndex:t},n=null;this._availableInstanceIds.length>0?(this._availableInstanceIds.sort(Au),n=this._availableInstanceIds.shift(),this._instanceInfo[n]=i):(n=this._instanceInfo.length,this._instanceInfo.push(i));let r=this._matricesTexture;Wi.identity().toArray(r.image.data,n*16),r.needsUpdate=!0;let o=this._colorsTexture;return o&&(Yg.toArray(o.image.data,n*4),o.needsUpdate=!0),this._visibilityChanged=!0,n}addGeometry(t,e=-1,i=-1){this._initializeGeometry(t),this._validateGeometry(t);let n={vertexStart:-1,vertexCount:-1,reservedVertexCount:-1,indexStart:-1,indexCount:-1,reservedIndexCount:-1,start:-1,count:-1,boundingBox:null,boundingSphere:null,active:!0},r=this._geometryInfo;n.vertexStart=this._nextVertexStart,n.reservedVertexCount=e===-1?t.getAttribute("position").count:e;let o=t.getIndex();if(o!==null&&(n.indexStart=this._nextIndexStart,n.reservedIndexCount=i===-1?o.count:i),n.indexStart!==-1&&n.indexStart+n.reservedIndexCount>this._maxIndexCount||n.vertexStart+n.reservedVertexCount>this._maxVertexCount)throw new Error("THREE.BatchedMesh: Reserved space request exceeds the maximum buffer size.");let c;return this._availableGeometryIds.length>0?(this._availableGeometryIds.sort(Au),c=this._availableGeometryIds.shift(),r[c]=n):(c=this._geometryCount,this._geometryCount++,r.push(n)),this.setGeometryAt(c,t),this._nextIndexStart=n.indexStart+n.reservedIndexCount,this._nextVertexStart=n.vertexStart+n.reservedVertexCount,c}setGeometryAt(t,e){if(t>=this._geometryCount)throw new Error("THREE.BatchedMesh: Maximum geometry count reached.");this._validateGeometry(e);let i=this.geometry,n=i.getIndex()!==null,r=i.getIndex(),o=e.getIndex(),a=this._geometryInfo[t];if(n&&o.count>a.reservedIndexCount||e.attributes.position.count>a.reservedVertexCount)throw new Error("THREE.BatchedMesh: Reserved space not large enough for provided geometry.");let c=a.vertexStart,l=a.reservedVertexCount;a.vertexCount=e.getAttribute("position").count;for(let h in i.attributes){let u=e.getAttribute(h),f=i.getAttribute(h);jg(u,f,c);let d=u.itemSize;for(let p=u.count,x=l;p<x;p++){let g=c+p;for(let m=0;m<d;m++)f.setComponent(g,m,0)}f.needsUpdate=!0,f.addUpdateRange(c*d,l*d)}if(n){let h=a.indexStart,u=a.reservedIndexCount;a.indexCount=e.getIndex().count;for(let f=0;f<o.count;f++)r.setX(h+f,c+o.getX(f));for(let f=o.count,d=u;f<d;f++)r.setX(h+f,c);r.needsUpdate=!0,r.addUpdateRange(h,a.reservedIndexCount)}return a.start=n?a.indexStart:a.vertexStart,a.count=n?a.indexCount:a.vertexCount,a.boundingBox=null,e.boundingBox!==null&&(a.boundingBox=e.boundingBox.clone()),a.boundingSphere=null,e.boundingSphere!==null&&(a.boundingSphere=e.boundingSphere.clone()),this._visibilityChanged=!0,t}deleteGeometry(t){let e=this._geometryInfo;if(t>=e.length||e[t].active===!1)return this;let i=this._instanceInfo;for(let n=0,r=i.length;n<r;n++)i[n].active&&i[n].geometryIndex===t&&this.deleteInstance(n);return e[t].active=!1,this._availableGeometryIds.push(t),this._visibilityChanged=!0,this}deleteInstance(t){return this.validateInstanceId(t),this._instanceInfo[t].active=!1,this._availableInstanceIds.push(t),this._visibilityChanged=!0,this}optimize(){let t=0,e=0,i=this._geometryInfo,n=i.map((o,a)=>a).sort((o,a)=>i[o].vertexStart-i[a].vertexStart),r=this.geometry;for(let o=0,a=i.length;o<a;o++){let c=n[o],l=i[c];if(l.active!==!1){if(r.index!==null){if(l.indexStart!==e){let{indexStart:h,vertexStart:u,reservedIndexCount:f}=l,d=r.index,p=d.array,x=t-u;for(let g=h;g<h+f;g++)p[g]=p[g]+x;d.array.copyWithin(e,h,h+f),d.addUpdateRange(e,f),l.indexStart=e}e+=l.reservedIndexCount}if(l.vertexStart!==t){let{vertexStart:h,reservedVertexCount:u}=l,f=r.attributes;for(let d in f){let p=f[d],{array:x,itemSize:g}=p;x.copyWithin(t*g,h*g,(h+u)*g),p.addUpdateRange(t*g,u*g)}l.vertexStart=t}t+=l.reservedVertexCount,l.start=r.index?l.indexStart:l.vertexStart,this._nextIndexStart=r.index?l.indexStart+l.reservedIndexCount:0,this._nextVertexStart=l.vertexStart+l.reservedVertexCount}}return this}getBoundingBoxAt(t,e){if(t>=this._geometryCount)return null;let i=this.geometry,n=this._geometryInfo[t];if(n.boundingBox===null){let r=new Ci,o=i.index,a=i.attributes.position;for(let c=n.start,l=n.start+n.count;c<l;c++){let h=c;o&&(h=o.getX(h)),r.expandByPoint(zo.fromBufferAttribute(a,h))}n.boundingBox=r}return e.copy(n.boundingBox),e}getBoundingSphereAt(t,e){if(t>=this._geometryCount)return null;let i=this.geometry,n=this._geometryInfo[t];if(n.boundingSphere===null){let r=new $e;this.getBoundingBoxAt(t,xl),xl.getCenter(r.center);let o=i.index,a=i.attributes.position,c=0;for(let l=n.start,h=n.start+n.count;l<h;l++){let u=l;o&&(u=o.getX(u)),zo.fromBufferAttribute(a,u),c=Math.max(c,r.center.distanceToSquared(zo))}r.radius=Math.sqrt(c),n.boundingSphere=r}return e.copy(n.boundingSphere),e}setMatrixAt(t,e){this.validateInstanceId(t);let i=this._matricesTexture,n=this._matricesTexture.image.data;return e.toArray(n,t*16),i.needsUpdate=!0,this}getMatrixAt(t,e){return this.validateInstanceId(t),e.fromArray(this._matricesTexture.image.data,t*16)}setColorAt(t,e){return this.validateInstanceId(t),this._colorsTexture===null&&this._initColorsTexture(),e.toArray(this._colorsTexture.image.data,t*4),this._colorsTexture.needsUpdate=!0,this}getColorAt(t,e){return this.validateInstanceId(t),e.fromArray(this._colorsTexture.image.data,t*4)}setVisibleAt(t,e){return this.validateInstanceId(t),this._instanceInfo[t].visible===e?this:(this._instanceInfo[t].visible=e,this._visibilityChanged=!0,this)}getVisibleAt(t){return this.validateInstanceId(t),this._instanceInfo[t].visible}setGeometryIdAt(t,e){return this.validateInstanceId(t),this.validateGeometryId(e),this._instanceInfo[t].geometryIndex=e,this}getGeometryIdAt(t){return this.validateInstanceId(t),this._instanceInfo[t].geometryIndex}getGeometryRangeAt(t,e={}){this.validateGeometryId(t);let i=this._geometryInfo[t];return e.vertexStart=i.vertexStart,e.vertexCount=i.vertexCount,e.reservedVertexCount=i.reservedVertexCount,e.indexStart=i.indexStart,e.indexCount=i.indexCount,e.reservedIndexCount=i.reservedIndexCount,e.start=i.start,e.count=i.count,e}setInstanceCount(t){let e=this._availableInstanceIds,i=this._instanceInfo;for(e.sort(Au);e[e.length-1]===i.length-1;)i.pop(),e.pop();if(t<i.length)throw new Error(`BatchedMesh: Instance ids outside the range ${t} are being used. Cannot shrink instance count.`);let n=new Int32Array(t),r=new Int32Array(t);Ks(this._multiDrawCounts,n),Ks(this._multiDrawStarts,r),this._multiDrawCounts=n,this._multiDrawStarts=r,this._maxInstanceCount=t;let o=this._indirectTexture,a=this._matricesTexture,c=this._colorsTexture;o.dispose(),this._initIndirectTexture(),Ks(o.image.data,this._indirectTexture.image.data),a.dispose(),this._initMatricesTexture(),Ks(a.image.data,this._matricesTexture.image.data),c&&(c.dispose(),this._initColorsTexture(),Ks(c.image.data,this._colorsTexture.image.data))}setGeometrySize(t,e){let i=[...this._geometryInfo].filter(a=>a.active);if(Math.max(...i.map(a=>a.vertexStart+a.reservedVertexCount))>t)throw new Error(`BatchedMesh: Geometry vertex values are being used outside the range ${e}. Cannot shrink further.`);if(this.geometry.index&&Math.max(...i.map(c=>c.indexStart+c.reservedIndexCount))>e)throw new Error(`BatchedMesh: Geometry index values are being used outside the range ${e}. Cannot shrink further.`);let r=this.geometry;r.dispose(),this._maxVertexCount=t,this._maxIndexCount=e,this._geometryInitialized&&(this._geometryInitialized=!1,this.geometry=new je,this._initializeGeometry(r));let o=this.geometry;r.index&&Ks(r.index.array,o.index.array);for(let a in r.attributes)Ks(r.attributes[a].array,o.attributes[a].array)}raycast(t,e){let i=this._instanceInfo,n=this._geometryInfo,r=this.matrixWorld,o=this.geometry;Ei.material=this.material,Ei.geometry.index=o.index,Ei.geometry.attributes=o.attributes,Ei.geometry.boundingBox===null&&(Ei.geometry.boundingBox=new Ci),Ei.geometry.boundingSphere===null&&(Ei.geometry.boundingSphere=new $e);for(let a=0,c=i.length;a<c;a++){if(!i[a].visible||!i[a].active)continue;let l=i[a].geometryIndex,h=n[l];Ei.geometry.setDrawRange(h.start,h.count),this.getMatrixAt(a,Ei.matrixWorld).premultiply(r),this.getBoundingBoxAt(l,Ei.geometry.boundingBox),this.getBoundingSphereAt(l,Ei.geometry.boundingSphere),Ei.raycast(t,yl);for(let u=0,f=yl.length;u<f;u++){let d=yl[u];d.object=this,d.batchId=a,e.push(d)}yl.length=0}Ei.material=null,Ei.geometry.index=null,Ei.geometry.attributes={},Ei.geometry.setDrawRange(0,1/0)}copy(t){return super.copy(t),this.geometry=t.geometry.clone(),this.perObjectFrustumCulled=t.perObjectFrustumCulled,this.sortObjects=t.sortObjects,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this._geometryInfo=t._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox!==null?e.boundingBox.clone():null,boundingSphere:e.boundingSphere!==null?e.boundingSphere.clone():null})),this._instanceInfo=t._instanceInfo.map(e=>({...e})),this._availableInstanceIds=t._availableInstanceIds.slice(),this._availableGeometryIds=t._availableGeometryIds.slice(),this._nextIndexStart=t._nextIndexStart,this._nextVertexStart=t._nextVertexStart,this._geometryCount=t._geometryCount,this._maxInstanceCount=t._maxInstanceCount,this._maxVertexCount=t._maxVertexCount,this._maxIndexCount=t._maxIndexCount,this._geometryInitialized=t._geometryInitialized,this._multiDrawCounts=t._multiDrawCounts.slice(),this._multiDrawStarts=t._multiDrawStarts.slice(),this._indirectTexture=t._indirectTexture.clone(),this._indirectTexture.image.data=this._indirectTexture.image.data.slice(),this._matricesTexture=t._matricesTexture.clone(),this._matricesTexture.image.data=this._matricesTexture.image.data.slice(),this._colorsTexture!==null&&(this._colorsTexture=t._colorsTexture.clone(),this._colorsTexture.image.data=this._colorsTexture.image.data.slice()),this}dispose(){this.geometry.dispose(),this._matricesTexture.dispose(),this._matricesTexture=null,this._indirectTexture.dispose(),this._indirectTexture=null,this._colorsTexture!==null&&(this._colorsTexture.dispose(),this._colorsTexture=null)}onBeforeRender(t,e,i,n,r){if(!this._visibilityChanged&&!this.perObjectFrustumCulled&&!this.sortObjects)return;let o=n.getIndex(),a=o===null?1:o.array.BYTES_PER_ELEMENT,c=this._instanceInfo,l=this._multiDrawStarts,h=this._multiDrawCounts,u=this._geometryInfo,f=this.perObjectFrustumCulled,d=this._indirectTexture,p=d.image.data,x=i.isArrayCamera?Qg:qd;f&&!i.isArrayCamera&&(Wi.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse).multiply(this.matrixWorld),qd.setFromProjectionMatrix(Wi,i.coordinateSystem,i.reversedDepth));let g=0;if(this.sortObjects){Wi.copy(this.matrixWorld).invert(),zo.setFromMatrixPosition(i.matrixWorld).applyMatrix4(Wi),Xd.set(0,0,-1).transformDirection(i.matrixWorld).transformDirection(Wi);for(let A=0,_=c.length;A<_;A++)if(c[A].visible&&c[A].active){let M=c[A].geometryIndex;this.getMatrixAt(A,Wi),this.getBoundingSphereAt(M,Js).applyMatrix4(Wi);let b=!1;if(f&&(b=!x.intersectsSphere(Js,i)),!b){let S=u[M],E=Zg.subVectors(Js.center,zo).dot(Xd);Mu.push(S.start,S.count,E,A)}}let m=Mu.list,y=this.customSort;y===null?m.sort(r.transparent?Xg:qg):y.call(this,m,i);for(let A=0,_=m.length;A<_;A++){let M=m[A];l[g]=M.start*a,h[g]=M.count,p[g]=M.index,g++}Mu.reset()}else for(let m=0,y=c.length;m<y;m++)if(c[m].visible&&c[m].active){let A=c[m].geometryIndex,_=!1;if(f&&(this.getMatrixAt(m,Wi),this.getBoundingSphereAt(A,Js).applyMatrix4(Wi),_=!x.intersectsSphere(Js,i)),!_){let M=u[A];l[g]=M.start*a,h[g]=M.count,p[g]=m,g++}}d.needsUpdate=!0,this._multiDrawCount=g,this._visibilityChanged=!1}onBeforeShadow(t,e,i,n,r,o){this.onBeforeRender(t,null,n,r,o)}},eo=class extends Ln{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new jt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Ul=new B,kl=new B,Yd=new ge,Bo=new Yo,vl=new $e,wu=new B,Qd=new B,Ol=class extends pi{constructor(t=new je,e=new eo){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[0];for(let n=1,r=e.count;n<r;n++)Ul.fromBufferAttribute(e,n-1),kl.fromBufferAttribute(e,n),i[n]=i[n-1],i[n]+=Ul.distanceTo(kl);t.setAttribute("lineDistance",new Ve(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){let i=this.geometry,n=this.matrixWorld,r=t.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),vl.copy(i.boundingSphere),vl.applyMatrix4(n),vl.radius+=r,t.ray.intersectsSphere(vl)===!1)return;Yd.copy(n).invert(),Bo.copy(t.ray).applyMatrix4(Yd);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,h=i.index,f=i.attributes.position;if(h!==null){let d=Math.max(0,o.start),p=Math.min(h.count,o.start+o.count);for(let x=d,g=p-1;x<g;x+=l){let m=h.getX(x),y=h.getX(x+1),A=_l(this,t,Bo,c,m,y,x);A&&e.push(A)}if(this.isLineLoop){let x=h.getX(p-1),g=h.getX(d),m=_l(this,t,Bo,c,x,g,p-1);m&&e.push(m)}}else{let d=Math.max(0,o.start),p=Math.min(f.count,o.start+o.count);for(let x=d,g=p-1;x<g;x+=l){let m=_l(this,t,Bo,c,x,x+1,x);m&&e.push(m)}if(this.isLineLoop){let x=_l(this,t,Bo,c,p-1,d,p-1);x&&e.push(x)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=n.length;r<o;r++){let a=n[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function _l(s,t,e,i,n,r,o){let a=s.geometry.attributes.position;if(Ul.fromBufferAttribute(a,n),kl.fromBufferAttribute(a,r),e.distanceSqToSegment(Ul,kl,wu,Qd)>i)return;wu.applyMatrix4(s.matrixWorld);let l=t.ray.origin.distanceTo(wu);if(!(l<t.near||l>t.far))return{distance:l,point:Qd.clone().applyMatrix4(s.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:s}}var Zd=new B,jd=new B,na=class extends Ol{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[];for(let n=0,r=e.count;n<r;n+=2)Zd.fromBufferAttribute(e,n),jd.fromBufferAttribute(e,n+1),i[n]=n===0?0:i[n-1],i[n+1]=i[n]+Zd.distanceTo(jd);t.setAttribute("lineDistance",new Ve(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var sa=class extends _i{constructor(t,e,i,n,r,o,a,c,l){super(t,e,i,n,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},ra=class extends _i{constructor(t,e,i=as,n,r,o,a=Yi,c=Yi,l,h=Qr,u=1){if(h!==Qr&&h!==oo)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:u};super(f,n,r,o,a,c,h,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new jr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},oa=class extends _i{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}};var aa=class s extends je{constructor(t=1,e=32,i=0,n=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:n},e=Math.max(3,e);let r=[],o=[],a=[],c=[],l=new B,h=new ee;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let u=0,f=3;u<=e;u++,f+=3){let d=i+u/e*n;l.x=t*Math.cos(d),l.y=t*Math.sin(d),o.push(l.x,l.y,l.z),a.push(0,0,1),h.x=(o[f]/t+1)/2,h.y=(o[f+1]/t+1)/2,c.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Ve(o,3)),this.setAttribute("normal",new Ve(a,3)),this.setAttribute("uv",new Ve(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.segments,t.thetaStart,t.thetaLength)}};var Fl=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,n=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)i=this.getPoint(o/t),r+=i.distanceTo(n),e.push(r),n=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let i=this.getLengths(),n=0,r=i.length,o;e?o=e:o=t*i[r-1];let a=0,c=r-1,l;for(;a<=c;)if(n=Math.floor(a+(c-a)/2),l=i[n]-o,l<0)a=n+1;else if(l>0)c=n-1;else{c=n;break}if(n=c,i[n]===o)return n/(r-1);let h=i[n],f=i[n+1]-h,d=(o-h)/f;return(n+d)/(r-1)}getTangent(t,e){let n=t-1e-4,r=t+1e-4;n<0&&(n=0),r>1&&(r=1);let o=this.getPoint(n),a=this.getPoint(r),c=e||(o.isVector2?new ee:new B);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){let i=new B,n=[],r=[],o=[],a=new B,c=new ge;for(let d=0;d<=t;d++){let p=d/t;n[d]=this.getTangentAt(p,new B)}r[0]=new B,o[0]=new B;let l=Number.MAX_VALUE,h=Math.abs(n[0].x),u=Math.abs(n[0].y),f=Math.abs(n[0].z);h<=l&&(l=h,i.set(1,0,0)),u<=l&&(l=u,i.set(0,1,0)),f<=l&&i.set(0,0,1),a.crossVectors(n[0],i).normalize(),r[0].crossVectors(n[0],a),o[0].crossVectors(n[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(n[d-1],n[d]),a.length()>Number.EPSILON){a.normalize();let p=Math.acos(me(n[d-1].dot(n[d]),-1,1));r[d].applyMatrix4(c.makeRotationAxis(a,p))}o[d].crossVectors(n[d],r[d])}if(e===!0){let d=Math.acos(me(r[0].dot(r[t]),-1,1));d/=t,n[0].dot(a.crossVectors(r[0],r[t]))>0&&(d=-d);for(let p=1;p<=t;p++)r[p].applyMatrix4(c.makeRotationAxis(n[p],d*p)),o[p].crossVectors(n[p],r[p])}return{tangents:n,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}};function tf(){let s=0,t=0,e=0,i=0;function n(r,o,a,c){s=r,t=a,e=-3*r+3*o-2*a-c,i=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){n(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,h,u){let f=(o-r)/l-(a-r)/(l+h)+(a-o)/h,d=(a-o)/h-(c-o)/(h+u)+(c-a)/u;f*=h,d*=h,n(o,a,f,d)},calc:function(r){let o=r*r,a=o*r;return s+t*r+e*o+i*a}}}var Al=new B,bu=new tf,Su=new tf,Tu=new tf,ir=class extends Fl{constructor(t=[],e=!1,i="centripetal",n=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=n}getPoint(t,e=new B){let i=e,n=this.points,r=n.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,h;this.closed||a>0?l=n[(a-1)%r]:(Al.subVectors(n[0],n[1]).add(n[0]),l=Al);let u=n[a%r],f=n[(a+1)%r];if(this.closed||a+2<r?h=n[(a+2)%r]:(Al.subVectors(n[r-1],n[r-2]).add(n[r-1]),h=Al),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,p=Math.pow(l.distanceToSquared(u),d),x=Math.pow(u.distanceToSquared(f),d),g=Math.pow(f.distanceToSquared(h),d);x<1e-4&&(x=1),p<1e-4&&(p=x),g<1e-4&&(g=x),bu.initNonuniformCatmullRom(l.x,u.x,f.x,h.x,p,x,g),Su.initNonuniformCatmullRom(l.y,u.y,f.y,h.y,p,x,g),Tu.initNonuniformCatmullRom(l.z,u.z,f.z,h.z,p,x,g)}else this.curveType==="catmullrom"&&(bu.initCatmullRom(l.x,u.x,f.x,h.x,this.tension),Su.initCatmullRom(l.y,u.y,f.y,h.y,this.tension),Tu.initCatmullRom(l.z,u.z,f.z,h.z,this.tension));return i.set(bu.calc(c),Su.calc(c),Tu.calc(c)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let n=t.points[e];this.points.push(n.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let n=this.points[e];t.points.push(n.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let n=t.points[e];this.points.push(new B().fromArray(n))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};var ti=class s extends je{constructor(t=1,e=1,i=1,n=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:n};let r=t/2,o=e/2,a=Math.floor(i),c=Math.floor(n),l=a+1,h=c+1,u=t/a,f=e/c,d=[],p=[],x=[],g=[];for(let m=0;m<h;m++){let y=m*f-o;for(let A=0;A<l;A++){let _=A*u-r;p.push(_,-y,0),x.push(0,0,1),g.push(A/a),g.push(1-m/c)}}for(let m=0;m<c;m++)for(let y=0;y<a;y++){let A=y+l*m,_=y+l*(m+1),M=y+1+l*(m+1),b=y+1+l*m;d.push(A,_,b),d.push(_,M,b)}this.setIndex(d),this.setAttribute("position",new Ve(p,3)),this.setAttribute("normal",new Ve(x,3)),this.setAttribute("uv",new Ve(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.widthSegments,t.heightSegments)}};var la=class s extends je{constructor(t=1,e=32,i=16,n=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:n,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let c=Math.min(o+a,Math.PI),l=0,h=[],u=new B,f=new B,d=[],p=[],x=[],g=[];for(let m=0;m<=i;m++){let y=[],A=m/i,_=0;m===0&&o===0?_=.5/e:m===i&&c===Math.PI&&(_=-.5/e);for(let M=0;M<=e;M++){let b=M/e;u.x=-t*Math.cos(n+b*r)*Math.sin(o+A*a),u.y=t*Math.cos(o+A*a),u.z=t*Math.sin(n+b*r)*Math.sin(o+A*a),p.push(u.x,u.y,u.z),f.copy(u).normalize(),x.push(f.x,f.y,f.z),g.push(b+_,1-A),y.push(l++)}h.push(y)}for(let m=0;m<i;m++)for(let y=0;y<e;y++){let A=h[m][y+1],_=h[m][y],M=h[m+1][y],b=h[m+1][y+1];(m!==0||o>0)&&d.push(A,_,b),(m!==i-1||c<Math.PI)&&d.push(_,M,b)}this.setIndex(d),this.setAttribute("position",new Ve(p,3)),this.setAttribute("normal",new Ve(x,3)),this.setAttribute("uv",new Ve(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Ls=class extends Ln{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new jt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new jt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Zu,this.normalScale=new ee(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new on,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},ca=class extends Ls{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ee(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return me(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new jt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new jt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new jt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};var zl=class extends Ln{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Dp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Bl=class extends Ln{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Ml(s,t){return!s||s.constructor===t?s:typeof t.BYTES_PER_ELEMENT=="number"?new t(s):Array.prototype.slice.call(s)}function Jg(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}var nr=class{constructor(t,e,i,n){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=n!==void 0?n:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,n=e[i],r=e[i-1];i:{t:{let o;e:{n:if(!(t<n)){for(let a=i+2;;){if(n===void 0){if(t<r)break n;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=n,n=e[++i],t<n)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(i=2,r=a);for(let c=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(n=r,r=e[--i-1],t>=r)break t}o=i,i=0;break e}break i}for(;i<o;){let a=i+o>>>1;t<e[a]?o=a:i=a+1}if(n=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,n)}return this.interpolate_(i,r,t,n)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,n=this.valueSize,r=t*n;for(let o=0;o!==n;++o)e[o]=i[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Vl=class extends nr{constructor(t,e,i,n){super(t,e,i,n),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Du,endingEnd:Du}}intervalChanged_(t,e,i){let n=this.parameterPositions,r=t-2,o=t+1,a=n[r],c=n[o];if(a===void 0)switch(this.getSettings_().endingStart){case Ru:r=t,a=2*e-i;break;case Iu:r=n.length-2,a=e+n[r]-n[r+1];break;default:r=t,a=i}if(c===void 0)switch(this.getSettings_().endingEnd){case Ru:o=t,c=2*i-e;break;case Iu:o=1,c=i+n[1]-n[0];break;default:o=t-1,c=e}let l=(i-e)*.5,h=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(c-i),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,i,n){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,p=(i-e)/(n-e),x=p*p,g=x*p,m=-f*g+2*f*x-f*p,y=(1+f)*g+(-1.5-2*f)*x+(-.5+f)*p+1,A=(-1-d)*g+(1.5+d)*x+.5*p,_=d*g-d*x;for(let M=0;M!==a;++M)r[M]=m*o[h+M]+y*o[l+M]+A*o[c+M]+_*o[u+M];return r}},Hl=class extends nr{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t,e,i,n){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=(i-e)/(n-e),u=1-h;for(let f=0;f!==a;++f)r[f]=o[l+f]*u+o[c+f]*h;return r}},Gl=class extends nr{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t){return this.copySampleValue_(t-1)}},ln=class{constructor(t,e,i,n){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Ml(e,this.TimeBufferType),this.values=Ml(i,this.ValueBufferType),this.setInterpolation(n||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:Ml(t.times,Array),values:Ml(t.values,Array)};let n=t.getInterpolation();n!==t.DefaultInterpolation&&(i.interpolation=n)}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new Gl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Hl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Vl(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Ho:e=this.InterpolantFactoryMethodDiscrete;break;case El:e=this.InterpolantFactoryMethodLinear;break;case wl:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ho;case this.InterpolantFactoryMethodLinear:return El;case this.InterpolantFactoryMethodSmooth:return wl}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,n=e.length;i!==n;++i)e[i]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,n=e.length;i!==n;++i)e[i]*=t}return this}trim(t,e){let i=this.times,n=i.length,r=0,o=n-1;for(;r!==n&&i[r]<t;)++r;for(;o!==-1&&i[o]>e;)--o;if(++o,r!==0||o!==n){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,n=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let c=i[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(n!==void 0&&Jg(n))for(let a=0,c=n.length;a!==c;++a){let l=n[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),n=this.getInterpolation()===wl,r=t.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=t[a],h=t[a+1];if(l!==h&&(a!==1||l!==t[0]))if(n)c=!0;else{let u=a*i,f=u-i,d=u+i;for(let p=0;p!==i;++p){let x=e[u+p];if(x!==e[f+p]||x!==e[d+p]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];let u=a*i,f=o*i;for(let d=0;d!==i;++d)e[f+d]=e[u+d]}++o}}if(r>0){t[o]=t[r];for(let a=r*i,c=o*i,l=0;l!==i;++l)e[c+l]=e[a+l];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,n=new i(this.name,t,e);return n.createInterpolant=this.createInterpolant,n}};ln.prototype.ValueTypeName="";ln.prototype.TimeBufferType=Float32Array;ln.prototype.ValueBufferType=Float32Array;ln.prototype.DefaultInterpolation=El;var Ps=class extends ln{constructor(t,e,i){super(t,e,i)}};Ps.prototype.ValueTypeName="bool";Ps.prototype.ValueBufferType=Array;Ps.prototype.DefaultInterpolation=Ho;Ps.prototype.InterpolantFactoryMethodLinear=void 0;Ps.prototype.InterpolantFactoryMethodSmooth=void 0;var Wl=class extends ln{constructor(t,e,i,n){super(t,e,i,n)}};Wl.prototype.ValueTypeName="color";var ql=class extends ln{constructor(t,e,i,n){super(t,e,i,n)}};ql.prototype.ValueTypeName="number";var Xl=class extends nr{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t,e,i,n){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(i-e)/(n-e),l=t*a;for(let h=l+a;l!==h;l+=4)Sn.slerpFlat(r,0,o,l-a,o,l,c);return r}},ha=class extends ln{constructor(t,e,i,n){super(t,e,i,n)}InterpolantFactoryMethodLinear(t){return new Xl(this.times,this.values,this.getValueSize(),t)}};ha.prototype.ValueTypeName="quaternion";ha.prototype.InterpolantFactoryMethodSmooth=void 0;var Ns=class extends ln{constructor(t,e,i){super(t,e,i)}};Ns.prototype.ValueTypeName="string";Ns.prototype.ValueBufferType=Array;Ns.prototype.DefaultInterpolation=Ho;Ns.prototype.InterpolantFactoryMethodLinear=void 0;Ns.prototype.InterpolantFactoryMethodSmooth=void 0;var Yl=class extends ln{constructor(t,e,i,n){super(t,e,i,n)}};Yl.prototype.ValueTypeName="vector";var Ql=class{constructor(t,e,i){let n=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.abortController=new AbortController,this.itemStart=function(h){a++,r===!1&&n.onStart!==void 0&&n.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,n.onProgress!==void 0&&n.onProgress(h,o,a),o===a&&(r=!1,n.onLoad!==void 0&&n.onLoad())},this.itemError=function(h){n.onError!==void 0&&n.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=l.length;u<f;u+=2){let d=l[u],p=l[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},Gp=new Ql,Zl=class{constructor(t){this.manager=t!==void 0?t:Gp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let i=this;return new Promise(function(n,r){i.load(t,n,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};Zl.DEFAULT_MATERIAL_NAME="__DEFAULT";var io=class extends pi{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new jt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},ss=class extends io{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(pi.DEFAULT_UP),this.updateMatrix(),this.groundColor=new jt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},Eu=new ge,Jd=new B,Kd=new B,jl=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ee(512,512),this.mapType=mi,this.map=null,this.mapPass=null,this.matrix=new ge,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Is,this._frameExtents=new ee(1,1),this._viewportCount=1,this._viewports=[new fe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,i=this.matrix;Jd.setFromMatrixPosition(t.matrixWorld),e.position.copy(Jd),Kd.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Kd),e.updateMatrixWorld(),Eu.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Eu,e.coordinateSystem,e.reversedDepth),e.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Eu)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var $d=new ge,Vo=new B,Cu=new B,Nu=class extends jl{constructor(){super(new qe(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new ee(4,2),this._viewportCount=6,this._viewports=[new fe(2,1,1,1),new fe(0,1,1,1),new fe(3,1,1,1),new fe(1,1,1,1),new fe(3,0,1,1),new fe(1,0,1,1)],this._cubeDirections=[new B(1,0,0),new B(-1,0,0),new B(0,0,1),new B(0,0,-1),new B(0,1,0),new B(0,-1,0)],this._cubeUps=[new B(0,1,0),new B(0,1,0),new B(0,1,0),new B(0,1,0),new B(0,0,1),new B(0,0,-1)]}updateMatrices(t,e=0){let i=this.camera,n=this.matrix,r=t.distance||i.far;r!==i.far&&(i.far=r,i.updateProjectionMatrix()),Vo.setFromMatrixPosition(t.matrixWorld),i.position.copy(Vo),Cu.copy(i.position),Cu.add(this._cubeDirections[e]),i.up.copy(this._cubeUps[e]),i.lookAt(Cu),i.updateMatrixWorld(),n.makeTranslation(-Vo.x,-Vo.y,-Vo.z),$d.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix($d,i.coordinateSystem,i.reversedDepth)}},Us=class extends io{constructor(t,e,i=0,n=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=n,this.shadow=new Nu}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},ua=class extends Jo{constructor(t=-1,e=1,i=1,n=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=n,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,n,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,n=(this.top+this.bottom)/2,r=i-t,o=i+t,a=n+e,c=n-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Uu=class extends jl{constructor(){super(new ua(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Pn=class extends io{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(pi.DEFAULT_UP),this.updateMatrix(),this.target=new pi,this.shadow=new Uu}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var Nn=class extends je{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var Jl=class extends qe{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var ef="\\[\\]\\.:\\/",Kg=new RegExp("["+ef+"]","g"),nf="[^"+ef+"]",$g="[^"+ef.replace("\\.","")+"]",t1=/((?:WC+[\/:])*)/.source.replace("WC",nf),e1=/(WCOD+)?/.source.replace("WCOD",$g),i1=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",nf),n1=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",nf),s1=new RegExp("^"+t1+e1+i1+n1+"$"),r1=["material","materials","bones","map"],ku=class{constructor(t,e,i){let n=i||Be.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,n)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,n=this._bindings[i];n!==void 0&&n.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let n=this._targetGroup.nCachedObjects_,r=i.length;n!==r;++n)i[n].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},Be=class s{constructor(t,e,i){this.path=e,this.parsedPath=i||s.parseTrackName(e),this.node=s.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new s.Composite(t,e,i):new s(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Kg,"")}static parseTrackName(t){let e=s1.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},n=i.nodeName&&i.nodeName.lastIndexOf(".");if(n!==void 0&&n!==-1){let r=i.nodeName.substring(n+1);r1.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,n),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let c=i(a.children);if(c)return c}return null},n=i(t.children);if(n)return n}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)t[e++]=i[n]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,n=e.propertyName,r=e.propertyIndex;if(t||(t=s.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let l=e.objectIndex;switch(i){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(l!==void 0){if(t[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let o=t[n];if(o===void 0){let l=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+n+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(n==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=n;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Be.Composite=ku;Be.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Be.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Be.prototype.GetterByBindingType=[Be.prototype._getValue_direct,Be.prototype._getValue_array,Be.prototype._getValue_arrayElement,Be.prototype._getValue_toArray];Be.prototype.SetterByBindingTypeAndVersioning=[[Be.prototype._setValue_direct,Be.prototype._setValue_direct_setNeedsUpdate,Be.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Be.prototype._setValue_array,Be.prototype._setValue_array_setNeedsUpdate,Be.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Be.prototype._setValue_arrayElement,Be.prototype._setValue_arrayElement_setNeedsUpdate,Be.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Be.prototype._setValue_fromArray,Be.prototype._setValue_fromArray_setNeedsUpdate,Be.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var TA=new Float32Array(1);function sf(s,t,e,i){let n=o1(i);switch(e){case Yu:return s*t;case fc:return s*t/n.components*n.byteLength;case da:return s*t/n.components*n.byteLength;case ls:return s*t*2/n.components*n.byteLength;case dc:return s*t*2/n.components*n.byteLength;case Qu:return s*t*3/n.components*n.byteLength;case di:return s*t*4/n.components*n.byteLength;case pc:return s*t*4/n.components*n.byteLength;case pa:case ma:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case ga:case xa:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case gc:case yc:return Math.max(s,16)*Math.max(t,8)/4;case mc:case xc:return Math.max(s,8)*Math.max(t,8)/2;case vc:case _c:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Ac:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Mc:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case wc:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case bc:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case Sc:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case Tc:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case Ec:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case Cc:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case Dc:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case Rc:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case Ic:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case Lc:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case Pc:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case Nc:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case Uc:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case kc:case Oc:case Fc:return Math.ceil(s/4)*Math.ceil(t/4)*16;case zc:case Bc:return Math.ceil(s/4)*Math.ceil(t/4)*8;case Vc:case Hc:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function o1(s){switch(s){case mi:case Gu:return{byteLength:1,components:1};case so:case Wu:case Ri:return{byteLength:2,components:1};case hc:case uc:return{byteLength:2,components:4};case as:case cc:case rn:return{byteLength:4,components:1};case qu:case Xu:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function dm(){let s=null,t=!1,e=null,i=null;function n(r,o){e(r,o),i=s.requestAnimationFrame(n)}return{start:function(){t!==!0&&e!==null&&(i=s.requestAnimationFrame(n),t=!0)},stop:function(){s.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function l1(s){let t=new WeakMap;function e(a,c){let l=a.array,h=a.usage,u=l.byteLength,f=s.createBuffer();s.bindBuffer(c,f),s.bufferData(c,l,h),a.onUploadCallback();let d;if(l instanceof Float32Array)d=s.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)d=s.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?d=s.HALF_FLOAT:d=s.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=s.SHORT;else if(l instanceof Uint32Array)d=s.UNSIGNED_INT;else if(l instanceof Int32Array)d=s.INT;else if(l instanceof Int8Array)d=s.BYTE;else if(l instanceof Uint8Array)d=s.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:u}}function i(a,c,l){let h=c.array,u=c.updateRanges;if(s.bindBuffer(l,a),u.length===0)s.bufferSubData(l,0,h);else{u.sort((d,p)=>d.start-p.start);let f=0;for(let d=1;d<u.length;d++){let p=u[f],x=u[d];x.start<=p.start+p.count+1?p.count=Math.max(p.count,x.start+x.count-p.start):(++f,u[f]=x)}u.length=f+1;for(let d=0,p=u.length;d<p;d++){let x=u[d];s.bufferSubData(l,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function n(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=t.get(a);c&&(s.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,a,c),l.version=a.version}}return{get:n,remove:r,update:o}}var c1=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,h1=`#ifdef USE_ALPHAHASH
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
#endif`,u1=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,f1=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,d1=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,p1=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,m1=`#ifdef USE_AOMAP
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
#endif`,g1=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,x1=`#ifdef USE_BATCHING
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
#endif`,y1=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,v1=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,_1=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,A1=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,M1=`#ifdef USE_IRIDESCENCE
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
#endif`,w1=`#ifdef USE_BUMPMAP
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
#endif`,b1=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,S1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,T1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,E1=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,C1=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,D1=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,R1=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,I1=`#if defined( USE_COLOR_ALPHA )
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
#endif`,L1=`#define PI 3.141592653589793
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
} // validated`,P1=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,N1=`vec3 transformedNormal = objectNormal;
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
#endif`,U1=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,k1=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,O1=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,F1=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,z1="gl_FragColor = linearToOutputTexel( gl_FragColor );",B1=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,V1=`#ifdef USE_ENVMAP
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
#endif`,H1=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,G1=`#ifdef USE_ENVMAP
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
#endif`,W1=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,q1=`#ifdef USE_ENVMAP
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
#endif`,X1=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Y1=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Q1=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Z1=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,j1=`#ifdef USE_GRADIENTMAP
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
}`,J1=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,K1=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,$1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,tx=`uniform bool receiveShadow;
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
#endif`,ex=`#ifdef USE_ENVMAP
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
#endif`,ix=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,nx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,sx=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,rx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,ox=`PhysicalMaterial material;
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
#endif`,ax=`struct PhysicalMaterial {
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
}`,lx=`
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
#endif`,cx=`#if defined( RE_IndirectDiffuse )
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
#endif`,hx=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,ux=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,fx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,dx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,px=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,mx=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,gx=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,xx=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,yx=`#if defined( USE_POINTS_UV )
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
#endif`,vx=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,_x=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Ax=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Mx=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,wx=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,bx=`#ifdef USE_MORPHTARGETS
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
#endif`,Sx=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Tx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Ex=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Cx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Dx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Rx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Ix=`#ifdef USE_NORMALMAP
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
#endif`,Lx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Px=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Nx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Ux=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,kx=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Ox=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Fx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,zx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Bx=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Vx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Hx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Gx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Wx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,qx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Xx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Yx=`float getShadowMask() {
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
}`,Qx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Zx=`#ifdef USE_SKINNING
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
#endif`,jx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Jx=`#ifdef USE_SKINNING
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
#endif`,Kx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,$x=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,ty=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,ey=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,iy=`#ifdef USE_TRANSMISSION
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
#endif`,ny=`#ifdef USE_TRANSMISSION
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
#endif`,sy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ry=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,oy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ay=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,ly=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,cy=`uniform sampler2D t2D;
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
}`,hy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,uy=`#ifdef ENVMAP_TYPE_CUBE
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
}`,fy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,dy=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,py=`#include <common>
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
}`,my=`#if DEPTH_PACKING == 3200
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
}`,gy=`#define DISTANCE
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
}`,xy=`#define DISTANCE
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
}`,yy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,vy=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,_y=`uniform float scale;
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
}`,Ay=`uniform vec3 diffuse;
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
}`,My=`#include <common>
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
}`,wy=`uniform vec3 diffuse;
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
}`,by=`#define LAMBERT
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
}`,Sy=`#define LAMBERT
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
}`,Ty=`#define MATCAP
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
}`,Ey=`#define MATCAP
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
}`,Cy=`#define NORMAL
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
}`,Dy=`#define NORMAL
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
}`,Ry=`#define PHONG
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
}`,Iy=`#define PHONG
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
}`,Ly=`#define STANDARD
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
}`,Py=`#define STANDARD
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
}`,Ny=`#define TOON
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
}`,Uy=`#define TOON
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
}`,ky=`uniform float size;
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
}`,Oy=`uniform vec3 diffuse;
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
}`,Fy=`#include <common>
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
}`,zy=`uniform vec3 color;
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
}`,By=`uniform float rotation;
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
}`,Vy=`uniform vec3 diffuse;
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
}`,ce={alphahash_fragment:c1,alphahash_pars_fragment:h1,alphamap_fragment:u1,alphamap_pars_fragment:f1,alphatest_fragment:d1,alphatest_pars_fragment:p1,aomap_fragment:m1,aomap_pars_fragment:g1,batching_pars_vertex:x1,batching_vertex:y1,begin_vertex:v1,beginnormal_vertex:_1,bsdfs:A1,iridescence_fragment:M1,bumpmap_pars_fragment:w1,clipping_planes_fragment:b1,clipping_planes_pars_fragment:S1,clipping_planes_pars_vertex:T1,clipping_planes_vertex:E1,color_fragment:C1,color_pars_fragment:D1,color_pars_vertex:R1,color_vertex:I1,common:L1,cube_uv_reflection_fragment:P1,defaultnormal_vertex:N1,displacementmap_pars_vertex:U1,displacementmap_vertex:k1,emissivemap_fragment:O1,emissivemap_pars_fragment:F1,colorspace_fragment:z1,colorspace_pars_fragment:B1,envmap_fragment:V1,envmap_common_pars_fragment:H1,envmap_pars_fragment:G1,envmap_pars_vertex:W1,envmap_physical_pars_fragment:ex,envmap_vertex:q1,fog_vertex:X1,fog_pars_vertex:Y1,fog_fragment:Q1,fog_pars_fragment:Z1,gradientmap_pars_fragment:j1,lightmap_pars_fragment:J1,lights_lambert_fragment:K1,lights_lambert_pars_fragment:$1,lights_pars_begin:tx,lights_toon_fragment:ix,lights_toon_pars_fragment:nx,lights_phong_fragment:sx,lights_phong_pars_fragment:rx,lights_physical_fragment:ox,lights_physical_pars_fragment:ax,lights_fragment_begin:lx,lights_fragment_maps:cx,lights_fragment_end:hx,logdepthbuf_fragment:ux,logdepthbuf_pars_fragment:fx,logdepthbuf_pars_vertex:dx,logdepthbuf_vertex:px,map_fragment:mx,map_pars_fragment:gx,map_particle_fragment:xx,map_particle_pars_fragment:yx,metalnessmap_fragment:vx,metalnessmap_pars_fragment:_x,morphinstance_vertex:Ax,morphcolor_vertex:Mx,morphnormal_vertex:wx,morphtarget_pars_vertex:bx,morphtarget_vertex:Sx,normal_fragment_begin:Tx,normal_fragment_maps:Ex,normal_pars_fragment:Cx,normal_pars_vertex:Dx,normal_vertex:Rx,normalmap_pars_fragment:Ix,clearcoat_normal_fragment_begin:Lx,clearcoat_normal_fragment_maps:Px,clearcoat_pars_fragment:Nx,iridescence_pars_fragment:Ux,opaque_fragment:kx,packing:Ox,premultiplied_alpha_fragment:Fx,project_vertex:zx,dithering_fragment:Bx,dithering_pars_fragment:Vx,roughnessmap_fragment:Hx,roughnessmap_pars_fragment:Gx,shadowmap_pars_fragment:Wx,shadowmap_pars_vertex:qx,shadowmap_vertex:Xx,shadowmask_pars_fragment:Yx,skinbase_vertex:Qx,skinning_pars_vertex:Zx,skinning_vertex:jx,skinnormal_vertex:Jx,specularmap_fragment:Kx,specularmap_pars_fragment:$x,tonemapping_fragment:ty,tonemapping_pars_fragment:ey,transmission_fragment:iy,transmission_pars_fragment:ny,uv_pars_fragment:sy,uv_pars_vertex:ry,uv_vertex:oy,worldpos_vertex:ay,background_vert:ly,background_frag:cy,backgroundCube_vert:hy,backgroundCube_frag:uy,cube_vert:fy,cube_frag:dy,depth_vert:py,depth_frag:my,distanceRGBA_vert:gy,distanceRGBA_frag:xy,equirect_vert:yy,equirect_frag:vy,linedashed_vert:_y,linedashed_frag:Ay,meshbasic_vert:My,meshbasic_frag:wy,meshlambert_vert:by,meshlambert_frag:Sy,meshmatcap_vert:Ty,meshmatcap_frag:Ey,meshnormal_vert:Cy,meshnormal_frag:Dy,meshphong_vert:Ry,meshphong_frag:Iy,meshphysical_vert:Ly,meshphysical_frag:Py,meshtoon_vert:Ny,meshtoon_frag:Uy,points_vert:ky,points_frag:Oy,shadow_vert:Fy,shadow_frag:zy,sprite_vert:By,sprite_frag:Vy},bt={common:{diffuse:{value:new jt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new de},alphaMap:{value:null},alphaMapTransform:{value:new de},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new de}},envmap:{envMap:{value:null},envMapRotation:{value:new de},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new de}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new de}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new de},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new de},normalScale:{value:new ee(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new de},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new de}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new de}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new de}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new jt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new jt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new de},alphaTest:{value:0},uvTransform:{value:new de}},sprite:{diffuse:{value:new jt(16777215)},opacity:{value:1},center:{value:new ee(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new de},alphaMap:{value:null},alphaMapTransform:{value:new de},alphaTest:{value:0}}},kn={basic:{uniforms:Ii([bt.common,bt.specularmap,bt.envmap,bt.aomap,bt.lightmap,bt.fog]),vertexShader:ce.meshbasic_vert,fragmentShader:ce.meshbasic_frag},lambert:{uniforms:Ii([bt.common,bt.specularmap,bt.envmap,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.fog,bt.lights,{emissive:{value:new jt(0)}}]),vertexShader:ce.meshlambert_vert,fragmentShader:ce.meshlambert_frag},phong:{uniforms:Ii([bt.common,bt.specularmap,bt.envmap,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.fog,bt.lights,{emissive:{value:new jt(0)},specular:{value:new jt(1118481)},shininess:{value:30}}]),vertexShader:ce.meshphong_vert,fragmentShader:ce.meshphong_frag},standard:{uniforms:Ii([bt.common,bt.envmap,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.roughnessmap,bt.metalnessmap,bt.fog,bt.lights,{emissive:{value:new jt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ce.meshphysical_vert,fragmentShader:ce.meshphysical_frag},toon:{uniforms:Ii([bt.common,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.gradientmap,bt.fog,bt.lights,{emissive:{value:new jt(0)}}]),vertexShader:ce.meshtoon_vert,fragmentShader:ce.meshtoon_frag},matcap:{uniforms:Ii([bt.common,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.fog,{matcap:{value:null}}]),vertexShader:ce.meshmatcap_vert,fragmentShader:ce.meshmatcap_frag},points:{uniforms:Ii([bt.points,bt.fog]),vertexShader:ce.points_vert,fragmentShader:ce.points_frag},dashed:{uniforms:Ii([bt.common,bt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ce.linedashed_vert,fragmentShader:ce.linedashed_frag},depth:{uniforms:Ii([bt.common,bt.displacementmap]),vertexShader:ce.depth_vert,fragmentShader:ce.depth_frag},normal:{uniforms:Ii([bt.common,bt.bumpmap,bt.normalmap,bt.displacementmap,{opacity:{value:1}}]),vertexShader:ce.meshnormal_vert,fragmentShader:ce.meshnormal_frag},sprite:{uniforms:Ii([bt.sprite,bt.fog]),vertexShader:ce.sprite_vert,fragmentShader:ce.sprite_frag},background:{uniforms:{uvTransform:{value:new de},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ce.background_vert,fragmentShader:ce.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new de}},vertexShader:ce.backgroundCube_vert,fragmentShader:ce.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ce.cube_vert,fragmentShader:ce.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ce.equirect_vert,fragmentShader:ce.equirect_frag},distanceRGBA:{uniforms:Ii([bt.common,bt.displacementmap,{referencePosition:{value:new B},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ce.distanceRGBA_vert,fragmentShader:ce.distanceRGBA_frag},shadow:{uniforms:Ii([bt.lights,bt.fog,{color:{value:new jt(0)},opacity:{value:1}}]),vertexShader:ce.shadow_vert,fragmentShader:ce.shadow_frag}};kn.physical={uniforms:Ii([kn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new de},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new de},clearcoatNormalScale:{value:new ee(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new de},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new de},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new de},sheen:{value:0},sheenColor:{value:new jt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new de},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new de},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new de},transmissionSamplerSize:{value:new ee},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new de},attenuationDistance:{value:0},attenuationColor:{value:new jt(0)},specularColor:{value:new jt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new de},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new de},anisotropyVector:{value:new ee},anisotropyMap:{value:null},anisotropyMapTransform:{value:new de}}]),vertexShader:ce.meshphysical_vert,fragmentShader:ce.meshphysical_frag};var Wc={r:0,b:0,g:0},lr=new on,Hy=new ge;function Gy(s,t,e,i,n,r,o){let a=new jt(0),c=r===!0?0:1,l,h,u=null,f=0,d=null;function p(A){let _=A.isScene===!0?A.background:null;return _&&_.isTexture&&(_=(A.backgroundBlurriness>0?e:t).get(_)),_}function x(A){let _=!1,M=p(A);M===null?m(a,c):M&&M.isColor&&(m(M,1),_=!0);let b=s.xr.getEnvironmentBlendMode();b==="additive"?i.buffers.color.setClear(0,0,0,1,o):b==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(s.autoClear||_)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function g(A,_){let M=p(_);M&&(M.isCubeTexture||M.mapping===or)?(h===void 0&&(h=new le(new Kr(1,1,1),new Ae({name:"BackgroundCubeMaterial",uniforms:ar(kn.backgroundCube.uniforms),vertexShader:kn.backgroundCube.vertexShader,fragmentShader:kn.backgroundCube.fragmentShader,side:Ai,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(b,S,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(h)),lr.copy(_.backgroundRotation),lr.x*=-1,lr.y*=-1,lr.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(lr.y*=-1,lr.z*=-1),h.material.uniforms.envMap.value=M,h.material.uniforms.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Hy.makeRotationFromEuler(lr)),h.material.toneMapped=_e.getTransfer(M.colorSpace)!==Ie,(u!==M||f!==M.version||d!==s.toneMapping)&&(h.material.needsUpdate=!0,u=M,f=M.version,d=s.toneMapping),h.layers.enableAll(),A.unshift(h,h.geometry,h.material,0,0,null)):M&&M.isTexture&&(l===void 0&&(l=new le(new ti(2,2),new Ae({name:"BackgroundMaterial",uniforms:ar(kn.background.uniforms),vertexShader:kn.background.vertexShader,fragmentShader:kn.background.fragmentShader,side:ts,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=M,l.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,l.material.toneMapped=_e.getTransfer(M.colorSpace)!==Ie,M.matrixAutoUpdate===!0&&M.updateMatrix(),l.material.uniforms.uvTransform.value.copy(M.matrix),(u!==M||f!==M.version||d!==s.toneMapping)&&(l.material.needsUpdate=!0,u=M,f=M.version,d=s.toneMapping),l.layers.enableAll(),A.unshift(l,l.geometry,l.material,0,0,null))}function m(A,_){A.getRGB(Wc,$u(s)),i.buffers.color.setClear(Wc.r,Wc.g,Wc.b,_,o)}function y(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(A,_=1){a.set(A),c=_,m(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(A){c=A,m(a,c)},render:x,addToRenderList:g,dispose:y}}function Wy(s,t){let e=s.getParameter(s.MAX_VERTEX_ATTRIBS),i={},n=f(null),r=n,o=!1;function a(v,T,C,N,L){let k=!1,z=u(N,C,T);r!==z&&(r=z,l(r.object)),k=d(v,N,C,L),k&&p(v,N,C,L),L!==null&&t.update(L,s.ELEMENT_ARRAY_BUFFER),(k||o)&&(o=!1,_(v,T,C,N),L!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(L).buffer))}function c(){return s.createVertexArray()}function l(v){return s.bindVertexArray(v)}function h(v){return s.deleteVertexArray(v)}function u(v,T,C){let N=C.wireframe===!0,L=i[v.id];L===void 0&&(L={},i[v.id]=L);let k=L[T.id];k===void 0&&(k={},L[T.id]=k);let z=k[N];return z===void 0&&(z=f(c()),k[N]=z),z}function f(v){let T=[],C=[],N=[];for(let L=0;L<e;L++)T[L]=0,C[L]=0,N[L]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:T,enabledAttributes:C,attributeDivisors:N,object:v,attributes:{},index:null}}function d(v,T,C,N){let L=r.attributes,k=T.attributes,z=0,j=C.getAttributes();for(let V in j)if(j[V].location>=0){let G=L[V],ct=k[V];if(ct===void 0&&(V==="instanceMatrix"&&v.instanceMatrix&&(ct=v.instanceMatrix),V==="instanceColor"&&v.instanceColor&&(ct=v.instanceColor)),G===void 0||G.attribute!==ct||ct&&G.data!==ct.data)return!0;z++}return r.attributesNum!==z||r.index!==N}function p(v,T,C,N){let L={},k=T.attributes,z=0,j=C.getAttributes();for(let V in j)if(j[V].location>=0){let G=k[V];G===void 0&&(V==="instanceMatrix"&&v.instanceMatrix&&(G=v.instanceMatrix),V==="instanceColor"&&v.instanceColor&&(G=v.instanceColor));let ct={};ct.attribute=G,G&&G.data&&(ct.data=G.data),L[V]=ct,z++}r.attributes=L,r.attributesNum=z,r.index=N}function x(){let v=r.newAttributes;for(let T=0,C=v.length;T<C;T++)v[T]=0}function g(v){m(v,0)}function m(v,T){let C=r.newAttributes,N=r.enabledAttributes,L=r.attributeDivisors;C[v]=1,N[v]===0&&(s.enableVertexAttribArray(v),N[v]=1),L[v]!==T&&(s.vertexAttribDivisor(v,T),L[v]=T)}function y(){let v=r.newAttributes,T=r.enabledAttributes;for(let C=0,N=T.length;C<N;C++)T[C]!==v[C]&&(s.disableVertexAttribArray(C),T[C]=0)}function A(v,T,C,N,L,k,z){z===!0?s.vertexAttribIPointer(v,T,C,L,k):s.vertexAttribPointer(v,T,C,N,L,k)}function _(v,T,C,N){x();let L=N.attributes,k=C.getAttributes(),z=T.defaultAttributeValues;for(let j in k){let V=k[j];if(V.location>=0){let O=L[j];if(O===void 0&&(j==="instanceMatrix"&&v.instanceMatrix&&(O=v.instanceMatrix),j==="instanceColor"&&v.instanceColor&&(O=v.instanceColor)),O!==void 0){let G=O.normalized,ct=O.itemSize,lt=t.get(O);if(lt===void 0)continue;let At=lt.buffer,Xt=lt.type,Nt=lt.bytesPerElement,st=Xt===s.INT||Xt===s.UNSIGNED_INT||O.gpuType===cc;if(O.isInterleavedBufferAttribute){let ht=O.data,ut=ht.stride,Dt=O.offset;if(ht.isInstancedInterleavedBuffer){for(let vt=0;vt<V.locationSize;vt++)m(V.location+vt,ht.meshPerAttribute);v.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=ht.meshPerAttribute*ht.count)}else for(let vt=0;vt<V.locationSize;vt++)g(V.location+vt);s.bindBuffer(s.ARRAY_BUFFER,At);for(let vt=0;vt<V.locationSize;vt++)A(V.location+vt,ct/V.locationSize,Xt,G,ut*Nt,(Dt+ct/V.locationSize*vt)*Nt,st)}else{if(O.isInstancedBufferAttribute){for(let ht=0;ht<V.locationSize;ht++)m(V.location+ht,O.meshPerAttribute);v.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=O.meshPerAttribute*O.count)}else for(let ht=0;ht<V.locationSize;ht++)g(V.location+ht);s.bindBuffer(s.ARRAY_BUFFER,At);for(let ht=0;ht<V.locationSize;ht++)A(V.location+ht,ct/V.locationSize,Xt,G,ct*Nt,ct/V.locationSize*ht*Nt,st)}}else if(z!==void 0){let G=z[j];if(G!==void 0)switch(G.length){case 2:s.vertexAttrib2fv(V.location,G);break;case 3:s.vertexAttrib3fv(V.location,G);break;case 4:s.vertexAttrib4fv(V.location,G);break;default:s.vertexAttrib1fv(V.location,G)}}}}y()}function M(){E();for(let v in i){let T=i[v];for(let C in T){let N=T[C];for(let L in N)h(N[L].object),delete N[L];delete T[C]}delete i[v]}}function b(v){if(i[v.id]===void 0)return;let T=i[v.id];for(let C in T){let N=T[C];for(let L in N)h(N[L].object),delete N[L];delete T[C]}delete i[v.id]}function S(v){for(let T in i){let C=i[T];if(C[v.id]===void 0)continue;let N=C[v.id];for(let L in N)h(N[L].object),delete N[L];delete C[v.id]}}function E(){w(),o=!0,r!==n&&(r=n,l(r.object))}function w(){n.geometry=null,n.program=null,n.wireframe=!1}return{setup:a,reset:E,resetDefaultState:w,dispose:M,releaseStatesOfGeometry:b,releaseStatesOfProgram:S,initAttributes:x,enableAttribute:g,disableUnusedAttributes:y}}function qy(s,t,e){let i;function n(l){i=l}function r(l,h){s.drawArrays(i,l,h),e.update(h,i,1)}function o(l,h,u){u!==0&&(s.drawArraysInstanced(i,l,h,u),e.update(h,i,u))}function a(l,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,h,0,u);let d=0;for(let p=0;p<u;p++)d+=h[p];e.update(d,i,1)}function c(l,h,u,f){if(u===0)return;let d=t.get("WEBGL_multi_draw");if(d===null)for(let p=0;p<l.length;p++)o(l[p],h[p],f[p]);else{d.multiDrawArraysInstancedWEBGL(i,l,0,h,0,f,0,u);let p=0;for(let x=0;x<u;x++)p+=h[x]*f[x];e.update(p,i,1)}}this.setMode=n,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function Xy(s,t,e,i){let n;function r(){if(n!==void 0)return n;if(t.has("EXT_texture_filter_anisotropic")===!0){let S=t.get("EXT_texture_filter_anisotropic");n=s.getParameter(S.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function o(S){return!(S!==di&&i.convert(S)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(S){let E=S===Ri&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(S!==mi&&i.convert(S)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&S!==rn&&!E)}function c(S){if(S==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";S="mediump"}return S==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=e.logarithmicDepthBuffer===!0,f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),p=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=s.getParameter(s.MAX_TEXTURE_SIZE),g=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),m=s.getParameter(s.MAX_VERTEX_ATTRIBS),y=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),A=s.getParameter(s.MAX_VARYING_VECTORS),_=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),M=p>0,b=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:p,maxTextureSize:x,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:y,maxVaryings:A,maxFragmentUniforms:_,vertexTextures:M,maxSamples:b}}function Yy(s){let t=this,e=null,i=0,n=!1,r=!1,o=new qi,a=new de,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||i!==0||n;return n=f,i=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,d){let p=u.clippingPlanes,x=u.clipIntersection,g=u.clipShadows,m=s.get(u);if(!n||p===null||p.length===0||r&&!g)r?h(null):l();else{let y=r?0:i,A=y*4,_=m.clippingState||null;c.value=_,_=h(p,f,A,d);for(let M=0;M!==A;++M)_[M]=e[M];m.clippingState=_,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=y}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(u,f,d,p){let x=u!==null?u.length:0,g=null;if(x!==0){if(g=c.value,p!==!0||g===null){let m=d+x*4,y=f.matrixWorldInverse;a.getNormalMatrix(y),(g===null||g.length<m)&&(g=new Float32Array(m));for(let A=0,_=d;A!==x;++A,_+=4)o.copy(u[A]).applyMatrix4(y,a),o.normal.toArray(g,_),g[_+3]=o.constant}c.value=g,c.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,g}}function Qy(s){let t=new WeakMap;function e(o,a){return a===no?o.mapping=sr:a===ac&&(o.mapping=rr),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===no||a===ac)if(t.has(o)){let c=t.get(o).texture;return e(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new Ds(c.height);return l.fromEquirectangularTexture(s,o),t.set(o,l),o.addEventListener("dispose",n),e(l.texture,o.mapping)}else return null}}return o}function n(o){let a=o.target;a.removeEventListener("dispose",n);let c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function r(){t=new WeakMap}return{get:i,dispose:r}}var lo=4,Wp=[.125,.215,.35,.446,.526,.582],ur=20,rf=new ua,qp=new jt,of=null,af=0,lf=0,cf=!1,hr=(1+Math.sqrt(5))/2,ao=1/hr,Xp=[new B(-hr,ao,0),new B(hr,ao,0),new B(-ao,0,hr),new B(ao,0,hr),new B(0,hr,-ao),new B(0,hr,ao),new B(-1,1,-1),new B(1,1,-1),new B(-1,1,1),new B(1,1,1)],Zy=new B,Yc=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,n=100,r={}){let{size:o=256,position:a=Zy}=r;of=this._renderer.getRenderTarget(),af=this._renderer.getActiveCubeFace(),lf=this._renderer.getActiveMipmapLevel(),cf=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(t,i,n,c,a),e>0&&this._blur(c,0,0,e),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Zp(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Qp(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(of,af,lf),this._renderer.xr.enabled=cf,t.scissorTest=!1,qc(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===sr||t.mapping===rr?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),of=this._renderer.getRenderTarget(),af=this._renderer.getActiveCubeFace(),lf=this._renderer.getActiveMipmapLevel(),cf=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:Ye,minFilter:Ye,generateMipmaps:!1,type:Ri,format:di,colorSpace:is,depthBuffer:!1},n=Yp(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Yp(t,e,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=jy(r)),this._blurMaterial=Jy(r,t,e)}return n}_compileMaterial(t){let e=new le(this._lodPlanes[0],t);this._renderer.compile(e,rf)}_sceneToCubeUV(t,e,i,n,r){let c=new qe(90,1,e,i),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,d=u.toneMapping;u.getClearColor(qp),u.toneMapping=os,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(n),u.clearDepth(),u.setRenderTarget(null));let x=new mn({name:"PMREM.Background",side:Ai,depthWrite:!1,depthTest:!1}),g=new le(new Kr,x),m=!1,y=t.background;y?y.isColor&&(x.color.copy(y),t.background=null,m=!0):(x.color.copy(qp),m=!0);for(let A=0;A<6;A++){let _=A%3;_===0?(c.up.set(0,l[A],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+h[A],r.y,r.z)):_===1?(c.up.set(0,0,l[A]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+h[A],r.z)):(c.up.set(0,l[A],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+h[A]));let M=this._cubeSize;qc(n,_*M,A>2?M:0,M,M),u.setRenderTarget(n),m&&u.render(g,c),u.render(t,c)}g.geometry.dispose(),g.material.dispose(),u.toneMapping=d,u.autoClear=f,t.background=y}_textureToCubeUV(t,e){let i=this._renderer,n=t.mapping===sr||t.mapping===rr;n?(this._cubemapMaterial===null&&(this._cubemapMaterial=Zp()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Qp());let r=n?this._cubemapMaterial:this._equirectMaterial,o=new le(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let c=this._cubeSize;qc(e,0,0,3*c,2*c),i.setRenderTarget(e),i.render(o,rf)}_applyPMREM(t){let e=this._renderer,i=e.autoClear;e.autoClear=!1;let n=this._lodPlanes.length;for(let r=1;r<n;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Xp[(n-r-1)%Xp.length];this._blur(t,r-1,r,o,a)}e.autoClear=i}_blur(t,e,i,n,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,i,n,"latitudinal",r),this._halfBlur(o,t,i,i,n,"longitudinal",r)}_halfBlur(t,e,i,n,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new le(this._lodPlanes[n],l),f=l.uniforms,d=this._sizeLods[i]-1,p=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*ur-1),x=r/p,g=isFinite(r)?1+Math.floor(h*x):ur;g>ur&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${ur}`);let m=[],y=0;for(let S=0;S<ur;++S){let E=S/x,w=Math.exp(-E*E/2);m.push(w),S===0?y+=w:S<g&&(y+=2*w)}for(let S=0;S<m.length;S++)m[S]=m[S]/y;f.envMap.value=t.texture,f.samples.value=g,f.weights.value=m,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:A}=this;f.dTheta.value=p,f.mipInt.value=A-i;let _=this._sizeLods[n],M=3*_*(n>A-lo?n-A+lo:0),b=4*(this._cubeSize-_);qc(e,M,b,3*_,2*_),c.setRenderTarget(e),c.render(u,rf)}};function jy(s){let t=[],e=[],i=[],n=s,r=s-lo+1+Wp.length;for(let o=0;o<r;o++){let a=Math.pow(2,n);e.push(a);let c=1/a;o>s-lo?c=Wp[o-s+lo-1]:o===0&&(c=0),i.push(c);let l=1/(a-2),h=-l,u=1+l,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,p=6,x=3,g=2,m=1,y=new Float32Array(x*p*d),A=new Float32Array(g*p*d),_=new Float32Array(m*p*d);for(let b=0;b<d;b++){let S=b%3*2/3-1,E=b>2?0:-1,w=[S,E,0,S+2/3,E,0,S+2/3,E+1,0,S,E,0,S+2/3,E+1,0,S,E+1,0];y.set(w,x*p*b),A.set(f,g*p*b);let v=[b,b,b,b,b,b];_.set(v,m*p*b)}let M=new je;M.setAttribute("position",new Xe(y,x)),M.setAttribute("uv",new Xe(A,g)),M.setAttribute("faceIndex",new Xe(_,m)),t.push(M),n>lo&&n--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function Yp(s,t,e){let i=new Di(s,t,e);return i.texture.mapping=or,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function qc(s,t,e,i,n){s.viewport.set(t,e,i,n),s.scissor.set(t,e,i,n)}function Jy(s,t,e){let i=new Float32Array(ur),n=new B(0,1,0);return new Ae({name:"SphericalGaussianBlur",defines:{n:ur,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:n}},vertexShader:vf(),fragmentShader:`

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
		`,blending:rs,depthTest:!1,depthWrite:!1})}function Qp(){return new Ae({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:vf(),fragmentShader:`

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
		`,blending:rs,depthTest:!1,depthWrite:!1})}function Zp(){return new Ae({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:vf(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:rs,depthTest:!1,depthWrite:!1})}function vf(){return`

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
	`}function Ky(s){let t=new WeakMap,e=null;function i(a){if(a&&a.isTexture){let c=a.mapping,l=c===no||c===ac,h=c===sr||c===rr;if(l||h){let u=t.get(a),f=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return e===null&&(e=new Yc(s)),u=l?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{let d=a.image;return l&&d&&d.height>0||h&&d&&n(d)?(e===null&&(e=new Yc(s)),u=l?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function n(a){let c=0,l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:o}}function $y(s){let t={};function e(i){if(t[i]!==void 0)return t[i];let n;switch(i){case"WEBGL_depth_texture":n=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":n=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":n=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":n=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:n=s.getExtension(i)}return t[i]=n,n}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let n=e(i);return n===null&&Zr("THREE.WebGLRenderer: "+i+" extension not supported."),n}}}function tv(s,t,e,i){let n={},r=new WeakMap;function o(u){let f=u.target;f.index!==null&&t.remove(f.index);for(let p in f.attributes)t.remove(f.attributes[p]);f.removeEventListener("dispose",o),delete n[f.id];let d=r.get(f);d&&(t.remove(d),r.delete(f)),i.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function a(u,f){return n[f.id]===!0||(f.addEventListener("dispose",o),n[f.id]=!0,e.memory.geometries++),f}function c(u){let f=u.attributes;for(let d in f)t.update(f[d],s.ARRAY_BUFFER)}function l(u){let f=[],d=u.index,p=u.attributes.position,x=0;if(d!==null){let y=d.array;x=d.version;for(let A=0,_=y.length;A<_;A+=3){let M=y[A+0],b=y[A+1],S=y[A+2];f.push(M,b,b,S,S,M)}}else if(p!==void 0){let y=p.array;x=p.version;for(let A=0,_=y.length/3-1;A<_;A+=3){let M=A+0,b=A+1,S=A+2;f.push(M,b,b,S,S,M)}}else return;let g=new(Ku(f)?jo:Zo)(f,1);g.version=x;let m=r.get(u);m&&t.remove(m),r.set(u,g)}function h(u){let f=r.get(u);if(f){let d=u.index;d!==null&&f.version<d.version&&l(u)}else l(u);return r.get(u)}return{get:a,update:c,getWireframeAttribute:h}}function ev(s,t,e){let i;function n(f){i=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function c(f,d){s.drawElements(i,d,r,f*o),e.update(d,i,1)}function l(f,d,p){p!==0&&(s.drawElementsInstanced(i,d,r,f*o,p),e.update(d,i,p))}function h(f,d,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,f,0,p);let g=0;for(let m=0;m<p;m++)g+=d[m];e.update(g,i,1)}function u(f,d,p,x){if(p===0)return;let g=t.get("WEBGL_multi_draw");if(g===null)for(let m=0;m<f.length;m++)l(f[m]/o,d[m],x[m]);else{g.multiDrawElementsInstancedWEBGL(i,d,0,r,f,0,x,0,p);let m=0;for(let y=0;y<p;y++)m+=d[y]*x[y];e.update(m,i,1)}}this.setMode=n,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function iv(s){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(e.calls++,o){case s.TRIANGLES:e.triangles+=a*(r/3);break;case s.LINES:e.lines+=a*(r/2);break;case s.LINE_STRIP:e.lines+=a*(r-1);break;case s.LINE_LOOP:e.lines+=a*r;break;case s.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function n(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:n,update:i}}function nv(s,t,e){let i=new WeakMap,n=new fe;function r(o,a,c){let l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,f=i.get(a);if(f===void 0||f.count!==u){let w=function(){S.dispose(),i.delete(a),a.removeEventListener("dispose",w)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],y=a.morphAttributes.color||[],A=0;d===!0&&(A=1),p===!0&&(A=2),x===!0&&(A=3);let _=a.attributes.position.count*A,M=1;_>t.maxTextureSize&&(M=Math.ceil(_/t.maxTextureSize),_=t.maxTextureSize);let b=new Float32Array(_*M*4*u),S=new Xo(b,_,M,u);S.type=rn,S.needsUpdate=!0;let E=A*4;for(let v=0;v<u;v++){let T=g[v],C=m[v],N=y[v],L=_*M*4*v;for(let k=0;k<T.count;k++){let z=k*E;d===!0&&(n.fromBufferAttribute(T,k),b[L+z+0]=n.x,b[L+z+1]=n.y,b[L+z+2]=n.z,b[L+z+3]=0),p===!0&&(n.fromBufferAttribute(C,k),b[L+z+4]=n.x,b[L+z+5]=n.y,b[L+z+6]=n.z,b[L+z+7]=0),x===!0&&(n.fromBufferAttribute(N,k),b[L+z+8]=n.x,b[L+z+9]=n.y,b[L+z+10]=n.z,b[L+z+11]=N.itemSize===4?n.w:1)}}f={count:u,texture:S,size:new ee(_,M)},i.set(a,f),a.addEventListener("dispose",w)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(s,"morphTexture",o.morphTexture,e);else{let d=0;for(let x=0;x<l.length;x++)d+=l[x];let p=a.morphTargetsRelative?1:1-d;c.getUniforms().setValue(s,"morphTargetBaseInfluence",p),c.getUniforms().setValue(s,"morphTargetInfluences",l)}c.getUniforms().setValue(s,"morphTargetsTexture",f.texture,e),c.getUniforms().setValue(s,"morphTargetsTextureSize",f.size)}return{update:r}}function sv(s,t,e,i){let n=new WeakMap;function r(c){let l=i.render.frame,h=c.geometry,u=t.get(c,h);if(n.get(u)!==l&&(t.update(u),n.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),n.get(c)!==l&&(e.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,s.ARRAY_BUFFER),n.set(c,l))),c.isSkinnedMesh){let f=c.skeleton;n.get(f)!==l&&(f.update(),n.set(f,l))}return u}function o(){n=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:o}}var pm=new _i,jp=new ra(1,1),mm=new Xo,gm=new Ll,xm=new Ko,Jp=[],Kp=[],$p=new Float32Array(16),tm=new Float32Array(9),em=new Float32Array(4);function ho(s,t,e){let i=s[0];if(i<=0||i>0)return s;let n=t*e,r=Jp[n];if(r===void 0&&(r=new Float32Array(n),Jp[n]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,s[o].toArray(r,a)}return r}function ri(s,t){if(s.length!==t.length)return!1;for(let e=0,i=s.length;e<i;e++)if(s[e]!==t[e])return!1;return!0}function oi(s,t){for(let e=0,i=t.length;e<i;e++)s[e]=t[e]}function Zc(s,t){let e=Kp[t];e===void 0&&(e=new Int32Array(t),Kp[t]=e);for(let i=0;i!==t;++i)e[i]=s.allocateTextureUnit();return e}function rv(s,t){let e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function ov(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ri(e,t))return;s.uniform2fv(this.addr,t),oi(e,t)}}function av(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(ri(e,t))return;s.uniform3fv(this.addr,t),oi(e,t)}}function lv(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ri(e,t))return;s.uniform4fv(this.addr,t),oi(e,t)}}function cv(s,t){let e=this.cache,i=t.elements;if(i===void 0){if(ri(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),oi(e,t)}else{if(ri(e,i))return;em.set(i),s.uniformMatrix2fv(this.addr,!1,em),oi(e,i)}}function hv(s,t){let e=this.cache,i=t.elements;if(i===void 0){if(ri(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),oi(e,t)}else{if(ri(e,i))return;tm.set(i),s.uniformMatrix3fv(this.addr,!1,tm),oi(e,i)}}function uv(s,t){let e=this.cache,i=t.elements;if(i===void 0){if(ri(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),oi(e,t)}else{if(ri(e,i))return;$p.set(i),s.uniformMatrix4fv(this.addr,!1,$p),oi(e,i)}}function fv(s,t){let e=this.cache;e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function dv(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ri(e,t))return;s.uniform2iv(this.addr,t),oi(e,t)}}function pv(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ri(e,t))return;s.uniform3iv(this.addr,t),oi(e,t)}}function mv(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ri(e,t))return;s.uniform4iv(this.addr,t),oi(e,t)}}function gv(s,t){let e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function xv(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ri(e,t))return;s.uniform2uiv(this.addr,t),oi(e,t)}}function yv(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ri(e,t))return;s.uniform3uiv(this.addr,t),oi(e,t)}}function vv(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ri(e,t))return;s.uniform4uiv(this.addr,t),oi(e,t)}}function _v(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n);let r;this.type===s.SAMPLER_2D_SHADOW?(jp.compareFunction=ju,r=jp):r=pm,e.setTexture2D(t||r,n)}function Av(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),e.setTexture3D(t||gm,n)}function Mv(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),e.setTextureCube(t||xm,n)}function wv(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),e.setTexture2DArray(t||mm,n)}function bv(s){switch(s){case 5126:return rv;case 35664:return ov;case 35665:return av;case 35666:return lv;case 35674:return cv;case 35675:return hv;case 35676:return uv;case 5124:case 35670:return fv;case 35667:case 35671:return dv;case 35668:case 35672:return pv;case 35669:case 35673:return mv;case 5125:return gv;case 36294:return xv;case 36295:return yv;case 36296:return vv;case 35678:case 36198:case 36298:case 36306:case 35682:return _v;case 35679:case 36299:case 36307:return Av;case 35680:case 36300:case 36308:case 36293:return Mv;case 36289:case 36303:case 36311:case 36292:return wv}}function Sv(s,t){s.uniform1fv(this.addr,t)}function Tv(s,t){let e=ho(t,this.size,2);s.uniform2fv(this.addr,e)}function Ev(s,t){let e=ho(t,this.size,3);s.uniform3fv(this.addr,e)}function Cv(s,t){let e=ho(t,this.size,4);s.uniform4fv(this.addr,e)}function Dv(s,t){let e=ho(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function Rv(s,t){let e=ho(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function Iv(s,t){let e=ho(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function Lv(s,t){s.uniform1iv(this.addr,t)}function Pv(s,t){s.uniform2iv(this.addr,t)}function Nv(s,t){s.uniform3iv(this.addr,t)}function Uv(s,t){s.uniform4iv(this.addr,t)}function kv(s,t){s.uniform1uiv(this.addr,t)}function Ov(s,t){s.uniform2uiv(this.addr,t)}function Fv(s,t){s.uniform3uiv(this.addr,t)}function zv(s,t){s.uniform4uiv(this.addr,t)}function Bv(s,t,e){let i=this.cache,n=t.length,r=Zc(e,n);ri(i,r)||(s.uniform1iv(this.addr,r),oi(i,r));for(let o=0;o!==n;++o)e.setTexture2D(t[o]||pm,r[o])}function Vv(s,t,e){let i=this.cache,n=t.length,r=Zc(e,n);ri(i,r)||(s.uniform1iv(this.addr,r),oi(i,r));for(let o=0;o!==n;++o)e.setTexture3D(t[o]||gm,r[o])}function Hv(s,t,e){let i=this.cache,n=t.length,r=Zc(e,n);ri(i,r)||(s.uniform1iv(this.addr,r),oi(i,r));for(let o=0;o!==n;++o)e.setTextureCube(t[o]||xm,r[o])}function Gv(s,t,e){let i=this.cache,n=t.length,r=Zc(e,n);ri(i,r)||(s.uniform1iv(this.addr,r),oi(i,r));for(let o=0;o!==n;++o)e.setTexture2DArray(t[o]||mm,r[o])}function Wv(s){switch(s){case 5126:return Sv;case 35664:return Tv;case 35665:return Ev;case 35666:return Cv;case 35674:return Dv;case 35675:return Rv;case 35676:return Iv;case 5124:case 35670:return Lv;case 35667:case 35671:return Pv;case 35668:case 35672:return Nv;case 35669:case 35673:return Uv;case 5125:return kv;case 36294:return Ov;case 36295:return Fv;case 36296:return zv;case 35678:case 36198:case 36298:case 36306:case 35682:return Bv;case 35679:case 36299:case 36307:return Vv;case 35680:case 36300:case 36308:case 36293:return Hv;case 36289:case 36303:case 36311:case 36292:return Gv}}var uf=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=bv(e.type)}},ff=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Wv(e.type)}},df=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let n=this.seq;for(let r=0,o=n.length;r!==o;++r){let a=n[r];a.setValue(t,e[a.id],i)}}},hf=/(\w+)(\])?(\[|\.)?/g;function im(s,t){s.seq.push(t),s.map[t.id]=t}function qv(s,t,e){let i=s.name,n=i.length;for(hf.lastIndex=0;;){let r=hf.exec(i),o=hf.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===n){im(e,l===void 0?new uf(a,s,t):new ff(a,s,t));break}else{let u=e.map[a];u===void 0&&(u=new df(a),im(e,u)),e=u}}}var co=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let n=0;n<i;++n){let r=t.getActiveUniform(e,n),o=t.getUniformLocation(e,r.name);qv(r,o,this)}}setValue(t,e,i,n){let r=this.map[e];r!==void 0&&r.setValue(t,i,n)}setOptional(t,e,i){let n=e[i];n!==void 0&&this.setValue(t,i,n)}static upload(t,e,i,n){for(let r=0,o=e.length;r!==o;++r){let a=e[r],c=i[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,n)}}static seqWithValue(t,e){let i=[];for(let n=0,r=t.length;n!==r;++n){let o=t[n];o.id in e&&i.push(o)}return i}};function nm(s,t,e){let i=s.createShader(t);return s.shaderSource(i,e),s.compileShader(i),i}var Xv=37297,Yv=0;function Qv(s,t){let e=s.split(`
`),i=[],n=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=n;o<r;o++){let a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}var sm=new de;function Zv(s){_e._getMatrix(sm,_e.workingColorSpace,s);let t=`mat3( ${sm.elements.map(e=>e.toFixed(4))} )`;switch(_e.getTransfer(s)){case Go:return[t,"LinearTransferOETF"];case Ie:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function rm(s,t,e){let i=s.getShaderParameter(t,s.COMPILE_STATUS),r=(s.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+Qv(s.getShaderSource(t),a)}else return r}function jv(s,t){let e=Zv(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Jv(s,t){let e;switch(t){case Mp:e="Linear";break;case wp:e="Reinhard";break;case bp:e="Cineon";break;case oc:e="ACESFilmic";break;case Tp:e="AgX";break;case Ep:e="Neutral";break;case Sp:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Xc=new B;function Kv(){_e.getLuminanceCoefficients(Xc);let s=Xc.x.toFixed(4),t=Xc.y.toFixed(4),e=Xc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function $v(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ya).join(`
`)}function t2(s){let t=[];for(let e in s){let i=s[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function e2(s,t){let e={},i=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let n=0;n<i;n++){let r=s.getActiveAttrib(t,n),o=r.name,a=1;r.type===s.FLOAT_MAT2&&(a=2),r.type===s.FLOAT_MAT3&&(a=3),r.type===s.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:s.getAttribLocation(t,o),locationSize:a}}return e}function ya(s){return s!==""}function om(s,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function am(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var i2=/^[ \t]*#include +<([\w\d./]+)>/gm;function pf(s){return s.replace(i2,s2)}var n2=new Map;function s2(s,t){let e=ce[t];if(e===void 0){let i=n2.get(t);if(i!==void 0)e=ce[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return pf(e)}var r2=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function lm(s){return s.replace(r2,o2)}function o2(s,t,e,i){let n="";for(let r=parseInt(t);r<parseInt(e);r++)n+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return n}function cm(s){let t=`precision ${s.precision} float;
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
#define LOW_PRECISION`),t}function a2(s){let t="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===Fu?t="SHADOWMAP_TYPE_PCF":s.shadowMapType===Kl?t="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===Un&&(t="SHADOWMAP_TYPE_VSM"),t}function l2(s){let t="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case sr:case rr:t="ENVMAP_TYPE_CUBE";break;case or:t="ENVMAP_TYPE_CUBE_UV";break}return t}function c2(s){let t="ENVMAP_MODE_REFLECTION";return s.envMap&&s.envMapMode===rr&&(t="ENVMAP_MODE_REFRACTION"),t}function h2(s){let t="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case Vu:t="ENVMAP_BLENDING_MULTIPLY";break;case _p:t="ENVMAP_BLENDING_MIX";break;case Ap:t="ENVMAP_BLENDING_ADD";break}return t}function u2(s){let t=s.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function f2(s,t,e,i){let n=s.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,c=a2(e),l=l2(e),h=c2(e),u=h2(e),f=u2(e),d=$v(e),p=t2(r),x=n.createProgram(),g,m,y=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(ya).join(`
`),g.length>0&&(g+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(ya).join(`
`),m.length>0&&(m+=`
`)):(g=[cm(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ya).join(`
`),m=[cm(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==os?"#define TONE_MAPPING":"",e.toneMapping!==os?ce.tonemapping_pars_fragment:"",e.toneMapping!==os?Jv("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ce.colorspace_pars_fragment,jv("linearToOutputTexel",e.outputColorSpace),Kv(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ya).join(`
`)),o=pf(o),o=om(o,e),o=am(o,e),a=pf(a),a=om(a,e),a=am(a,e),o=lm(o),a=lm(a),e.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,g=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,m=["#define varying in",e.glslVersion===Ju?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Ju?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let A=y+g+o,_=y+m+a,M=nm(n,n.VERTEX_SHADER,A),b=nm(n,n.FRAGMENT_SHADER,_);n.attachShader(x,M),n.attachShader(x,b),e.index0AttributeName!==void 0?n.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&n.bindAttribLocation(x,0,"position"),n.linkProgram(x);function S(T){if(s.debug.checkShaderErrors){let C=n.getProgramInfoLog(x)||"",N=n.getShaderInfoLog(M)||"",L=n.getShaderInfoLog(b)||"",k=C.trim(),z=N.trim(),j=L.trim(),V=!0,O=!0;if(n.getProgramParameter(x,n.LINK_STATUS)===!1)if(V=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(n,x,M,b);else{let G=rm(n,M,"vertex"),ct=rm(n,b,"fragment");console.error("THREE.WebGLProgram: Shader Error "+n.getError()+" - VALIDATE_STATUS "+n.getProgramParameter(x,n.VALIDATE_STATUS)+`

Material Name: `+T.name+`
Material Type: `+T.type+`

Program Info Log: `+k+`
`+G+`
`+ct)}else k!==""?console.warn("THREE.WebGLProgram: Program Info Log:",k):(z===""||j==="")&&(O=!1);O&&(T.diagnostics={runnable:V,programLog:k,vertexShader:{log:z,prefix:g},fragmentShader:{log:j,prefix:m}})}n.deleteShader(M),n.deleteShader(b),E=new co(n,x),w=e2(n,x)}let E;this.getUniforms=function(){return E===void 0&&S(this),E};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let v=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return v===!1&&(v=n.getProgramParameter(x,Xv)),v},this.destroy=function(){i.releaseStatesOfProgram(this),n.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Yv++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=M,this.fragmentShader=b,this}var d2=0,mf=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,i=t.fragmentShader,n=this._getShaderStage(e),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(t);return o.has(n)===!1&&(o.add(n),n.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new gf(t),e.set(t,i)),i}},gf=class{constructor(t){this.id=d2++,this.code=t,this.usedTimes=0}};function p2(s,t,e,i,n,r,o){let a=new Qo,c=new mf,l=new Set,h=[],u=n.logarithmicDepthBuffer,f=n.vertexTextures,d=n.precision,p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(w){return l.add(w),w===0?"uv":`uv${w}`}function g(w,v,T,C,N){let L=C.fog,k=N.geometry,z=w.isMeshStandardMaterial?C.environment:null,j=(w.isMeshStandardMaterial?e:t).get(w.envMap||z),V=j&&j.mapping===or?j.image.height:null,O=p[w.type];w.precision!==null&&(d=n.getMaxPrecision(w.precision),d!==w.precision&&console.warn("THREE.WebGLProgram.getParameters:",w.precision,"not supported, using",d,"instead."));let G=k.morphAttributes.position||k.morphAttributes.normal||k.morphAttributes.color,ct=G!==void 0?G.length:0,lt=0;k.morphAttributes.position!==void 0&&(lt=1),k.morphAttributes.normal!==void 0&&(lt=2),k.morphAttributes.color!==void 0&&(lt=3);let At,Xt,Nt,st;if(O){let tt=kn[O];At=tt.vertexShader,Xt=tt.fragmentShader}else At=w.vertexShader,Xt=w.fragmentShader,c.update(w),Nt=c.getVertexShaderID(w),st=c.getFragmentShaderID(w);let ht=s.getRenderTarget(),ut=s.state.buffers.depth.getReversed(),Dt=N.isInstancedMesh===!0,vt=N.isBatchedMesh===!0,yt=!!w.map,te=!!w.matcap,F=!!j,se=!!w.aoMap,Ut=!!w.lightMap,Ct=!!w.bumpMap,Rt=!!w.normalMap,qt=!!w.displacementMap,It=!!w.emissiveMap,ie=!!w.metalnessMap,He=!!w.roughnessMap,_t=w.anisotropy>0,U=w.clearcoat>0,D=w.dispersion>0,X=w.iridescence>0,Z=w.sheen>0,ot=w.transmission>0,nt=_t&&!!w.anisotropyMap,kt=U&&!!w.clearcoatMap,gt=U&&!!w.clearcoatNormalMap,Vt=U&&!!w.clearcoatRoughnessMap,Ot=X&&!!w.iridescenceMap,dt=X&&!!w.iridescenceThicknessMap,Mt=Z&&!!w.sheenColorMap,Qt=Z&&!!w.sheenRoughnessMap,Ht=!!w.specularMap,wt=!!w.specularColorMap,re=!!w.specularIntensityMap,H=ot&&!!w.transmissionMap,pt=ot&&!!w.thicknessMap,xt=!!w.gradientMap,Ft=!!w.alphaMap,R=w.alphaTest>0,P=!!w.alphaHash,Y=!!w.extensions,J=os;w.toneMapped&&(ht===null||ht.isXRRenderTarget===!0)&&(J=s.toneMapping);let at={shaderID:O,shaderType:w.type,shaderName:w.name,vertexShader:At,fragmentShader:Xt,defines:w.defines,customVertexShaderID:Nt,customFragmentShaderID:st,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:d,batching:vt,batchingColor:vt&&N._colorsTexture!==null,instancing:Dt,instancingColor:Dt&&N.instanceColor!==null,instancingMorph:Dt&&N.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:ht===null?s.outputColorSpace:ht.isXRRenderTarget===!0?ht.texture.colorSpace:is,alphaToCoverage:!!w.alphaToCoverage,map:yt,matcap:te,envMap:F,envMapMode:F&&j.mapping,envMapCubeUVHeight:V,aoMap:se,lightMap:Ut,bumpMap:Ct,normalMap:Rt,displacementMap:f&&qt,emissiveMap:It,normalMapObjectSpace:Rt&&w.normalMapType===Ip,normalMapTangentSpace:Rt&&w.normalMapType===Zu,metalnessMap:ie,roughnessMap:He,anisotropy:_t,anisotropyMap:nt,clearcoat:U,clearcoatMap:kt,clearcoatNormalMap:gt,clearcoatRoughnessMap:Vt,dispersion:D,iridescence:X,iridescenceMap:Ot,iridescenceThicknessMap:dt,sheen:Z,sheenColorMap:Mt,sheenRoughnessMap:Qt,specularMap:Ht,specularColorMap:wt,specularIntensityMap:re,transmission:ot,transmissionMap:H,thicknessMap:pt,gradientMap:xt,opaque:w.transparent===!1&&w.blending===tr&&w.alphaToCoverage===!1,alphaMap:Ft,alphaTest:R,alphaHash:P,combine:w.combine,mapUv:yt&&x(w.map.channel),aoMapUv:se&&x(w.aoMap.channel),lightMapUv:Ut&&x(w.lightMap.channel),bumpMapUv:Ct&&x(w.bumpMap.channel),normalMapUv:Rt&&x(w.normalMap.channel),displacementMapUv:qt&&x(w.displacementMap.channel),emissiveMapUv:It&&x(w.emissiveMap.channel),metalnessMapUv:ie&&x(w.metalnessMap.channel),roughnessMapUv:He&&x(w.roughnessMap.channel),anisotropyMapUv:nt&&x(w.anisotropyMap.channel),clearcoatMapUv:kt&&x(w.clearcoatMap.channel),clearcoatNormalMapUv:gt&&x(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Vt&&x(w.clearcoatRoughnessMap.channel),iridescenceMapUv:Ot&&x(w.iridescenceMap.channel),iridescenceThicknessMapUv:dt&&x(w.iridescenceThicknessMap.channel),sheenColorMapUv:Mt&&x(w.sheenColorMap.channel),sheenRoughnessMapUv:Qt&&x(w.sheenRoughnessMap.channel),specularMapUv:Ht&&x(w.specularMap.channel),specularColorMapUv:wt&&x(w.specularColorMap.channel),specularIntensityMapUv:re&&x(w.specularIntensityMap.channel),transmissionMapUv:H&&x(w.transmissionMap.channel),thicknessMapUv:pt&&x(w.thicknessMap.channel),alphaMapUv:Ft&&x(w.alphaMap.channel),vertexTangents:!!k.attributes.tangent&&(Rt||_t),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!k.attributes.color&&k.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!k.attributes.uv&&(yt||Ft),fog:!!L,useFog:w.fog===!0,fogExp2:!!L&&L.isFogExp2,flatShading:w.flatShading===!0&&w.wireframe===!1,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:ut,skinning:N.isSkinnedMesh===!0,morphTargets:k.morphAttributes.position!==void 0,morphNormals:k.morphAttributes.normal!==void 0,morphColors:k.morphAttributes.color!==void 0,morphTargetsCount:ct,morphTextureStride:lt,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbes:v.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:w.dithering,shadowMapEnabled:s.shadowMap.enabled&&T.length>0,shadowMapType:s.shadowMap.type,toneMapping:J,decodeVideoTexture:yt&&w.map.isVideoTexture===!0&&_e.getTransfer(w.map.colorSpace)===Ie,decodeVideoTextureEmissive:It&&w.emissiveMap.isVideoTexture===!0&&_e.getTransfer(w.emissiveMap.colorSpace)===Ie,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===Ee,flipSided:w.side===Ai,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:Y&&w.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Y&&w.extensions.multiDraw===!0||vt)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return at.vertexUv1s=l.has(1),at.vertexUv2s=l.has(2),at.vertexUv3s=l.has(3),l.clear(),at}function m(w){let v=[];if(w.shaderID?v.push(w.shaderID):(v.push(w.customVertexShaderID),v.push(w.customFragmentShaderID)),w.defines!==void 0)for(let T in w.defines)v.push(T),v.push(w.defines[T]);return w.isRawShaderMaterial===!1&&(y(v,w),A(v,w),v.push(s.outputColorSpace)),v.push(w.customProgramCacheKey),v.join()}function y(w,v){w.push(v.precision),w.push(v.outputColorSpace),w.push(v.envMapMode),w.push(v.envMapCubeUVHeight),w.push(v.mapUv),w.push(v.alphaMapUv),w.push(v.lightMapUv),w.push(v.aoMapUv),w.push(v.bumpMapUv),w.push(v.normalMapUv),w.push(v.displacementMapUv),w.push(v.emissiveMapUv),w.push(v.metalnessMapUv),w.push(v.roughnessMapUv),w.push(v.anisotropyMapUv),w.push(v.clearcoatMapUv),w.push(v.clearcoatNormalMapUv),w.push(v.clearcoatRoughnessMapUv),w.push(v.iridescenceMapUv),w.push(v.iridescenceThicknessMapUv),w.push(v.sheenColorMapUv),w.push(v.sheenRoughnessMapUv),w.push(v.specularMapUv),w.push(v.specularColorMapUv),w.push(v.specularIntensityMapUv),w.push(v.transmissionMapUv),w.push(v.thicknessMapUv),w.push(v.combine),w.push(v.fogExp2),w.push(v.sizeAttenuation),w.push(v.morphTargetsCount),w.push(v.morphAttributeCount),w.push(v.numDirLights),w.push(v.numPointLights),w.push(v.numSpotLights),w.push(v.numSpotLightMaps),w.push(v.numHemiLights),w.push(v.numRectAreaLights),w.push(v.numDirLightShadows),w.push(v.numPointLightShadows),w.push(v.numSpotLightShadows),w.push(v.numSpotLightShadowsWithMaps),w.push(v.numLightProbes),w.push(v.shadowMapType),w.push(v.toneMapping),w.push(v.numClippingPlanes),w.push(v.numClipIntersection),w.push(v.depthPacking)}function A(w,v){a.disableAll(),v.supportsVertexTextures&&a.enable(0),v.instancing&&a.enable(1),v.instancingColor&&a.enable(2),v.instancingMorph&&a.enable(3),v.matcap&&a.enable(4),v.envMap&&a.enable(5),v.normalMapObjectSpace&&a.enable(6),v.normalMapTangentSpace&&a.enable(7),v.clearcoat&&a.enable(8),v.iridescence&&a.enable(9),v.alphaTest&&a.enable(10),v.vertexColors&&a.enable(11),v.vertexAlphas&&a.enable(12),v.vertexUv1s&&a.enable(13),v.vertexUv2s&&a.enable(14),v.vertexUv3s&&a.enable(15),v.vertexTangents&&a.enable(16),v.anisotropy&&a.enable(17),v.alphaHash&&a.enable(18),v.batching&&a.enable(19),v.dispersion&&a.enable(20),v.batchingColor&&a.enable(21),v.gradientMap&&a.enable(22),w.push(a.mask),a.disableAll(),v.fog&&a.enable(0),v.useFog&&a.enable(1),v.flatShading&&a.enable(2),v.logarithmicDepthBuffer&&a.enable(3),v.reversedDepthBuffer&&a.enable(4),v.skinning&&a.enable(5),v.morphTargets&&a.enable(6),v.morphNormals&&a.enable(7),v.morphColors&&a.enable(8),v.premultipliedAlpha&&a.enable(9),v.shadowMapEnabled&&a.enable(10),v.doubleSided&&a.enable(11),v.flipSided&&a.enable(12),v.useDepthPacking&&a.enable(13),v.dithering&&a.enable(14),v.transmission&&a.enable(15),v.sheen&&a.enable(16),v.opaque&&a.enable(17),v.pointsUvs&&a.enable(18),v.decodeVideoTexture&&a.enable(19),v.decodeVideoTextureEmissive&&a.enable(20),v.alphaToCoverage&&a.enable(21),w.push(a.mask)}function _(w){let v=p[w.type],T;if(v){let C=kn[v];T=Gc.clone(C.uniforms)}else T=w.uniforms;return T}function M(w,v){let T;for(let C=0,N=h.length;C<N;C++){let L=h[C];if(L.cacheKey===v){T=L,++T.usedTimes;break}}return T===void 0&&(T=new f2(s,v,w,r),h.push(T)),T}function b(w){if(--w.usedTimes===0){let v=h.indexOf(w);h[v]=h[h.length-1],h.pop(),w.destroy()}}function S(w){c.remove(w)}function E(){c.dispose()}return{getParameters:g,getProgramCacheKey:m,getUniforms:_,acquireProgram:M,releaseProgram:b,releaseShaderCache:S,programs:h,dispose:E}}function m2(){let s=new WeakMap;function t(o){return s.has(o)}function e(o){let a=s.get(o);return a===void 0&&(a={},s.set(o,a)),a}function i(o){s.delete(o)}function n(o,a,c){s.get(o)[a]=c}function r(){s=new WeakMap}return{has:t,get:e,remove:i,update:n,dispose:r}}function g2(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.z!==t.z?s.z-t.z:s.id-t.id}function hm(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function um(){let s=[],t=0,e=[],i=[],n=[];function r(){t=0,e.length=0,i.length=0,n.length=0}function o(u,f,d,p,x,g){let m=s[t];return m===void 0?(m={id:u.id,object:u,geometry:f,material:d,groupOrder:p,renderOrder:u.renderOrder,z:x,group:g},s[t]=m):(m.id=u.id,m.object=u,m.geometry=f,m.material=d,m.groupOrder=p,m.renderOrder=u.renderOrder,m.z=x,m.group=g),t++,m}function a(u,f,d,p,x,g){let m=o(u,f,d,p,x,g);d.transmission>0?i.push(m):d.transparent===!0?n.push(m):e.push(m)}function c(u,f,d,p,x,g){let m=o(u,f,d,p,x,g);d.transmission>0?i.unshift(m):d.transparent===!0?n.unshift(m):e.unshift(m)}function l(u,f){e.length>1&&e.sort(u||g2),i.length>1&&i.sort(f||hm),n.length>1&&n.sort(f||hm)}function h(){for(let u=t,f=s.length;u<f;u++){let d=s[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:i,transparent:n,init:r,push:a,unshift:c,finish:h,sort:l}}function x2(){let s=new WeakMap;function t(i,n){let r=s.get(i),o;return r===void 0?(o=new um,s.set(i,[o])):n>=r.length?(o=new um,r.push(o)):o=r[n],o}function e(){s=new WeakMap}return{get:t,dispose:e}}function y2(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new B,color:new jt};break;case"SpotLight":e={position:new B,direction:new B,color:new jt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new B,color:new jt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new B,skyColor:new jt,groundColor:new jt};break;case"RectAreaLight":e={color:new jt,position:new B,halfWidth:new B,halfHeight:new B};break}return s[t.id]=e,e}}}function v2(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ee};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ee};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ee,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}var _2=0;function A2(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function M2(s){let t=new y2,e=v2(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new B);let n=new B,r=new ge,o=new ge;function a(l){let h=0,u=0,f=0;for(let w=0;w<9;w++)i.probe[w].set(0,0,0);let d=0,p=0,x=0,g=0,m=0,y=0,A=0,_=0,M=0,b=0,S=0;l.sort(A2);for(let w=0,v=l.length;w<v;w++){let T=l[w],C=T.color,N=T.intensity,L=T.distance,k=T.shadow&&T.shadow.map?T.shadow.map.texture:null;if(T.isAmbientLight)h+=C.r*N,u+=C.g*N,f+=C.b*N;else if(T.isLightProbe){for(let z=0;z<9;z++)i.probe[z].addScaledVector(T.sh.coefficients[z],N);S++}else if(T.isDirectionalLight){let z=t.get(T);if(z.color.copy(T.color).multiplyScalar(T.intensity),T.castShadow){let j=T.shadow,V=e.get(T);V.shadowIntensity=j.intensity,V.shadowBias=j.bias,V.shadowNormalBias=j.normalBias,V.shadowRadius=j.radius,V.shadowMapSize=j.mapSize,i.directionalShadow[d]=V,i.directionalShadowMap[d]=k,i.directionalShadowMatrix[d]=T.shadow.matrix,y++}i.directional[d]=z,d++}else if(T.isSpotLight){let z=t.get(T);z.position.setFromMatrixPosition(T.matrixWorld),z.color.copy(C).multiplyScalar(N),z.distance=L,z.coneCos=Math.cos(T.angle),z.penumbraCos=Math.cos(T.angle*(1-T.penumbra)),z.decay=T.decay,i.spot[x]=z;let j=T.shadow;if(T.map&&(i.spotLightMap[M]=T.map,M++,j.updateMatrices(T),T.castShadow&&b++),i.spotLightMatrix[x]=j.matrix,T.castShadow){let V=e.get(T);V.shadowIntensity=j.intensity,V.shadowBias=j.bias,V.shadowNormalBias=j.normalBias,V.shadowRadius=j.radius,V.shadowMapSize=j.mapSize,i.spotShadow[x]=V,i.spotShadowMap[x]=k,_++}x++}else if(T.isRectAreaLight){let z=t.get(T);z.color.copy(C).multiplyScalar(N),z.halfWidth.set(T.width*.5,0,0),z.halfHeight.set(0,T.height*.5,0),i.rectArea[g]=z,g++}else if(T.isPointLight){let z=t.get(T);if(z.color.copy(T.color).multiplyScalar(T.intensity),z.distance=T.distance,z.decay=T.decay,T.castShadow){let j=T.shadow,V=e.get(T);V.shadowIntensity=j.intensity,V.shadowBias=j.bias,V.shadowNormalBias=j.normalBias,V.shadowRadius=j.radius,V.shadowMapSize=j.mapSize,V.shadowCameraNear=j.camera.near,V.shadowCameraFar=j.camera.far,i.pointShadow[p]=V,i.pointShadowMap[p]=k,i.pointShadowMatrix[p]=T.shadow.matrix,A++}i.point[p]=z,p++}else if(T.isHemisphereLight){let z=t.get(T);z.skyColor.copy(T.color).multiplyScalar(N),z.groundColor.copy(T.groundColor).multiplyScalar(N),i.hemi[m]=z,m++}}g>0&&(s.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=bt.LTC_FLOAT_1,i.rectAreaLTC2=bt.LTC_FLOAT_2):(i.rectAreaLTC1=bt.LTC_HALF_1,i.rectAreaLTC2=bt.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=f;let E=i.hash;(E.directionalLength!==d||E.pointLength!==p||E.spotLength!==x||E.rectAreaLength!==g||E.hemiLength!==m||E.numDirectionalShadows!==y||E.numPointShadows!==A||E.numSpotShadows!==_||E.numSpotMaps!==M||E.numLightProbes!==S)&&(i.directional.length=d,i.spot.length=x,i.rectArea.length=g,i.point.length=p,i.hemi.length=m,i.directionalShadow.length=y,i.directionalShadowMap.length=y,i.pointShadow.length=A,i.pointShadowMap.length=A,i.spotShadow.length=_,i.spotShadowMap.length=_,i.directionalShadowMatrix.length=y,i.pointShadowMatrix.length=A,i.spotLightMatrix.length=_+M-b,i.spotLightMap.length=M,i.numSpotLightShadowsWithMaps=b,i.numLightProbes=S,E.directionalLength=d,E.pointLength=p,E.spotLength=x,E.rectAreaLength=g,E.hemiLength=m,E.numDirectionalShadows=y,E.numPointShadows=A,E.numSpotShadows=_,E.numSpotMaps=M,E.numLightProbes=S,i.version=_2++)}function c(l,h){let u=0,f=0,d=0,p=0,x=0,g=h.matrixWorldInverse;for(let m=0,y=l.length;m<y;m++){let A=l[m];if(A.isDirectionalLight){let _=i.directional[u];_.direction.setFromMatrixPosition(A.matrixWorld),n.setFromMatrixPosition(A.target.matrixWorld),_.direction.sub(n),_.direction.transformDirection(g),u++}else if(A.isSpotLight){let _=i.spot[d];_.position.setFromMatrixPosition(A.matrixWorld),_.position.applyMatrix4(g),_.direction.setFromMatrixPosition(A.matrixWorld),n.setFromMatrixPosition(A.target.matrixWorld),_.direction.sub(n),_.direction.transformDirection(g),d++}else if(A.isRectAreaLight){let _=i.rectArea[p];_.position.setFromMatrixPosition(A.matrixWorld),_.position.applyMatrix4(g),o.identity(),r.copy(A.matrixWorld),r.premultiply(g),o.extractRotation(r),_.halfWidth.set(A.width*.5,0,0),_.halfHeight.set(0,A.height*.5,0),_.halfWidth.applyMatrix4(o),_.halfHeight.applyMatrix4(o),p++}else if(A.isPointLight){let _=i.point[f];_.position.setFromMatrixPosition(A.matrixWorld),_.position.applyMatrix4(g),f++}else if(A.isHemisphereLight){let _=i.hemi[x];_.direction.setFromMatrixPosition(A.matrixWorld),_.direction.transformDirection(g),x++}}}return{setup:a,setupView:c,state:i}}function fm(s){let t=new M2(s),e=[],i=[];function n(h){l.camera=h,e.length=0,i.length=0}function r(h){e.push(h)}function o(h){i.push(h)}function a(){t.setup(e)}function c(h){t.setupView(e,h)}let l={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:n,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function w2(s){let t=new WeakMap;function e(n,r=0){let o=t.get(n),a;return o===void 0?(a=new fm(s),t.set(n,[a])):r>=o.length?(a=new fm(s),o.push(a)):a=o[r],a}function i(){t=new WeakMap}return{get:e,dispose:i}}var b2=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,S2=`uniform sampler2D shadow_pass;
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
}`;function T2(s,t,e){let i=new Is,n=new ee,r=new ee,o=new fe,a=new zl({depthPacking:Rp}),c=new Bl,l={},h=e.maxTextureSize,u={[ts]:Ai,[Ai]:ts,[Ee]:Ee},f=new Ae({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ee},radius:{value:4}},vertexShader:b2,fragmentShader:S2}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let p=new je;p.setAttribute("position",new Xe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new le(p,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Fu;let m=this.type;this.render=function(b,S,E){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||b.length===0)return;let w=s.getRenderTarget(),v=s.getActiveCubeFace(),T=s.getActiveMipmapLevel(),C=s.state;C.setBlending(rs),C.buffers.depth.getReversed()===!0?C.buffers.color.setClear(0,0,0,0):C.buffers.color.setClear(1,1,1,1),C.buffers.depth.setTest(!0),C.setScissorTest(!1);let N=m!==Un&&this.type===Un,L=m===Un&&this.type!==Un;for(let k=0,z=b.length;k<z;k++){let j=b[k],V=j.shadow;if(V===void 0){console.warn("THREE.WebGLShadowMap:",j,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;n.copy(V.mapSize);let O=V.getFrameExtents();if(n.multiply(O),r.copy(V.mapSize),(n.x>h||n.y>h)&&(n.x>h&&(r.x=Math.floor(h/O.x),n.x=r.x*O.x,V.mapSize.x=r.x),n.y>h&&(r.y=Math.floor(h/O.y),n.y=r.y*O.y,V.mapSize.y=r.y)),V.map===null||N===!0||L===!0){let ct=this.type!==Un?{minFilter:Yi,magFilter:Yi}:{};V.map!==null&&V.map.dispose(),V.map=new Di(n.x,n.y,ct),V.map.texture.name=j.name+".shadowMap",V.camera.updateProjectionMatrix()}s.setRenderTarget(V.map),s.clear();let G=V.getViewportCount();for(let ct=0;ct<G;ct++){let lt=V.getViewport(ct);o.set(r.x*lt.x,r.y*lt.y,r.x*lt.z,r.y*lt.w),C.viewport(o),V.updateMatrices(j,ct),i=V.getFrustum(),_(S,E,V.camera,j,this.type)}V.isPointLightShadow!==!0&&this.type===Un&&y(V,E),V.needsUpdate=!1}m=this.type,g.needsUpdate=!1,s.setRenderTarget(w,v,T)};function y(b,S){let E=t.update(x);f.defines.VSM_SAMPLES!==b.blurSamples&&(f.defines.VSM_SAMPLES=b.blurSamples,d.defines.VSM_SAMPLES=b.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),b.mapPass===null&&(b.mapPass=new Di(n.x,n.y)),f.uniforms.shadow_pass.value=b.map.texture,f.uniforms.resolution.value=b.mapSize,f.uniforms.radius.value=b.radius,s.setRenderTarget(b.mapPass),s.clear(),s.renderBufferDirect(S,null,E,f,x,null),d.uniforms.shadow_pass.value=b.mapPass.texture,d.uniforms.resolution.value=b.mapSize,d.uniforms.radius.value=b.radius,s.setRenderTarget(b.map),s.clear(),s.renderBufferDirect(S,null,E,d,x,null)}function A(b,S,E,w){let v=null,T=E.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(T!==void 0)v=T;else if(v=E.isPointLight===!0?c:a,s.localClippingEnabled&&S.clipShadows===!0&&Array.isArray(S.clippingPlanes)&&S.clippingPlanes.length!==0||S.displacementMap&&S.displacementScale!==0||S.alphaMap&&S.alphaTest>0||S.map&&S.alphaTest>0||S.alphaToCoverage===!0){let C=v.uuid,N=S.uuid,L=l[C];L===void 0&&(L={},l[C]=L);let k=L[N];k===void 0&&(k=v.clone(),L[N]=k,S.addEventListener("dispose",M)),v=k}if(v.visible=S.visible,v.wireframe=S.wireframe,w===Un?v.side=S.shadowSide!==null?S.shadowSide:S.side:v.side=S.shadowSide!==null?S.shadowSide:u[S.side],v.alphaMap=S.alphaMap,v.alphaTest=S.alphaToCoverage===!0?.5:S.alphaTest,v.map=S.map,v.clipShadows=S.clipShadows,v.clippingPlanes=S.clippingPlanes,v.clipIntersection=S.clipIntersection,v.displacementMap=S.displacementMap,v.displacementScale=S.displacementScale,v.displacementBias=S.displacementBias,v.wireframeLinewidth=S.wireframeLinewidth,v.linewidth=S.linewidth,E.isPointLight===!0&&v.isMeshDistanceMaterial===!0){let C=s.properties.get(v);C.light=E}return v}function _(b,S,E,w,v){if(b.visible===!1)return;if(b.layers.test(S.layers)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&v===Un)&&(!b.frustumCulled||i.intersectsObject(b))){b.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,b.matrixWorld);let N=t.update(b),L=b.material;if(Array.isArray(L)){let k=N.groups;for(let z=0,j=k.length;z<j;z++){let V=k[z],O=L[V.materialIndex];if(O&&O.visible){let G=A(b,O,w,v);b.onBeforeShadow(s,b,S,E,N,G,V),s.renderBufferDirect(E,null,N,G,b,V),b.onAfterShadow(s,b,S,E,N,G,V)}}}else if(L.visible){let k=A(b,L,w,v);b.onBeforeShadow(s,b,S,E,N,k,null),s.renderBufferDirect(E,null,N,k,b,null),b.onAfterShadow(s,b,S,E,N,k,null)}}let C=b.children;for(let N=0,L=C.length;N<L;N++)_(C[N],S,E,w,v)}function M(b){b.target.removeEventListener("dispose",M);for(let E in l){let w=l[E],v=b.target.uuid;v in w&&(w[v].dispose(),delete w[v])}}}var E2={[$l]:tc,[ec]:sc,[ic]:rc,[es]:nc,[tc]:$l,[sc]:ec,[rc]:ic,[nc]:es};function C2(s,t){function e(){let H=!1,pt=new fe,xt=null,Ft=new fe(0,0,0,0);return{setMask:function(R){xt!==R&&!H&&(s.colorMask(R,R,R,R),xt=R)},setLocked:function(R){H=R},setClear:function(R,P,Y,J,at){at===!0&&(R*=J,P*=J,Y*=J),pt.set(R,P,Y,J),Ft.equals(pt)===!1&&(s.clearColor(R,P,Y,J),Ft.copy(pt))},reset:function(){H=!1,xt=null,Ft.set(-1,0,0,0)}}}function i(){let H=!1,pt=!1,xt=null,Ft=null,R=null;return{setReversed:function(P){if(pt!==P){let Y=t.get("EXT_clip_control");P?Y.clipControlEXT(Y.LOWER_LEFT_EXT,Y.ZERO_TO_ONE_EXT):Y.clipControlEXT(Y.LOWER_LEFT_EXT,Y.NEGATIVE_ONE_TO_ONE_EXT),pt=P;let J=R;R=null,this.setClear(J)}},getReversed:function(){return pt},setTest:function(P){P?ht(s.DEPTH_TEST):ut(s.DEPTH_TEST)},setMask:function(P){xt!==P&&!H&&(s.depthMask(P),xt=P)},setFunc:function(P){if(pt&&(P=E2[P]),Ft!==P){switch(P){case $l:s.depthFunc(s.NEVER);break;case tc:s.depthFunc(s.ALWAYS);break;case ec:s.depthFunc(s.LESS);break;case es:s.depthFunc(s.LEQUAL);break;case ic:s.depthFunc(s.EQUAL);break;case nc:s.depthFunc(s.GEQUAL);break;case sc:s.depthFunc(s.GREATER);break;case rc:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}Ft=P}},setLocked:function(P){H=P},setClear:function(P){R!==P&&(pt&&(P=1-P),s.clearDepth(P),R=P)},reset:function(){H=!1,xt=null,Ft=null,R=null,pt=!1}}}function n(){let H=!1,pt=null,xt=null,Ft=null,R=null,P=null,Y=null,J=null,at=null;return{setTest:function(tt){H||(tt?ht(s.STENCIL_TEST):ut(s.STENCIL_TEST))},setMask:function(tt){pt!==tt&&!H&&(s.stencilMask(tt),pt=tt)},setFunc:function(tt,$,Lt){(xt!==tt||Ft!==$||R!==Lt)&&(s.stencilFunc(tt,$,Lt),xt=tt,Ft=$,R=Lt)},setOp:function(tt,$,Lt){(P!==tt||Y!==$||J!==Lt)&&(s.stencilOp(tt,$,Lt),P=tt,Y=$,J=Lt)},setLocked:function(tt){H=tt},setClear:function(tt){at!==tt&&(s.clearStencil(tt),at=tt)},reset:function(){H=!1,pt=null,xt=null,Ft=null,R=null,P=null,Y=null,J=null,at=null}}}let r=new e,o=new i,a=new n,c=new WeakMap,l=new WeakMap,h={},u={},f=new WeakMap,d=[],p=null,x=!1,g=null,m=null,y=null,A=null,_=null,M=null,b=null,S=new jt(0,0,0),E=0,w=!1,v=null,T=null,C=null,N=null,L=null,k=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),z=!1,j=0,V=s.getParameter(s.VERSION);V.indexOf("WebGL")!==-1?(j=parseFloat(/^WebGL (\d)/.exec(V)[1]),z=j>=1):V.indexOf("OpenGL ES")!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),z=j>=2);let O=null,G={},ct=s.getParameter(s.SCISSOR_BOX),lt=s.getParameter(s.VIEWPORT),At=new fe().fromArray(ct),Xt=new fe().fromArray(lt);function Nt(H,pt,xt,Ft){let R=new Uint8Array(4),P=s.createTexture();s.bindTexture(H,P),s.texParameteri(H,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(H,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Y=0;Y<xt;Y++)H===s.TEXTURE_3D||H===s.TEXTURE_2D_ARRAY?s.texImage3D(pt,0,s.RGBA,1,1,Ft,0,s.RGBA,s.UNSIGNED_BYTE,R):s.texImage2D(pt+Y,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,R);return P}let st={};st[s.TEXTURE_2D]=Nt(s.TEXTURE_2D,s.TEXTURE_2D,1),st[s.TEXTURE_CUBE_MAP]=Nt(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),st[s.TEXTURE_2D_ARRAY]=Nt(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),st[s.TEXTURE_3D]=Nt(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ht(s.DEPTH_TEST),o.setFunc(es),Ct(!1),Rt(Ou),ht(s.CULL_FACE),se(rs);function ht(H){h[H]!==!0&&(s.enable(H),h[H]=!0)}function ut(H){h[H]!==!1&&(s.disable(H),h[H]=!1)}function Dt(H,pt){return u[H]!==pt?(s.bindFramebuffer(H,pt),u[H]=pt,H===s.DRAW_FRAMEBUFFER&&(u[s.FRAMEBUFFER]=pt),H===s.FRAMEBUFFER&&(u[s.DRAW_FRAMEBUFFER]=pt),!0):!1}function vt(H,pt){let xt=d,Ft=!1;if(H){xt=f.get(pt),xt===void 0&&(xt=[],f.set(pt,xt));let R=H.textures;if(xt.length!==R.length||xt[0]!==s.COLOR_ATTACHMENT0){for(let P=0,Y=R.length;P<Y;P++)xt[P]=s.COLOR_ATTACHMENT0+P;xt.length=R.length,Ft=!0}}else xt[0]!==s.BACK&&(xt[0]=s.BACK,Ft=!0);Ft&&s.drawBuffers(xt)}function yt(H){return p!==H?(s.useProgram(H),p=H,!0):!1}let te={[Es]:s.FUNC_ADD,[np]:s.FUNC_SUBTRACT,[sp]:s.FUNC_REVERSE_SUBTRACT};te[rp]=s.MIN,te[op]=s.MAX;let F={[ap]:s.ZERO,[lp]:s.ONE,[cp]:s.SRC_COLOR,[bl]:s.SRC_ALPHA,[mp]:s.SRC_ALPHA_SATURATE,[dp]:s.DST_COLOR,[up]:s.DST_ALPHA,[hp]:s.ONE_MINUS_SRC_COLOR,[Sl]:s.ONE_MINUS_SRC_ALPHA,[pp]:s.ONE_MINUS_DST_COLOR,[fp]:s.ONE_MINUS_DST_ALPHA,[gp]:s.CONSTANT_COLOR,[xp]:s.ONE_MINUS_CONSTANT_COLOR,[yp]:s.CONSTANT_ALPHA,[vp]:s.ONE_MINUS_CONSTANT_ALPHA};function se(H,pt,xt,Ft,R,P,Y,J,at,tt){if(H===rs){x===!0&&(ut(s.BLEND),x=!1);return}if(x===!1&&(ht(s.BLEND),x=!0),H!==ip){if(H!==g||tt!==w){if((m!==Es||_!==Es)&&(s.blendEquation(s.FUNC_ADD),m=Es,_=Es),tt)switch(H){case tr:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case ks:s.blendFunc(s.ONE,s.ONE);break;case zu:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Bu:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",H);break}else switch(H){case tr:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case ks:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case zu:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Bu:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",H);break}y=null,A=null,M=null,b=null,S.set(0,0,0),E=0,g=H,w=tt}return}R=R||pt,P=P||xt,Y=Y||Ft,(pt!==m||R!==_)&&(s.blendEquationSeparate(te[pt],te[R]),m=pt,_=R),(xt!==y||Ft!==A||P!==M||Y!==b)&&(s.blendFuncSeparate(F[xt],F[Ft],F[P],F[Y]),y=xt,A=Ft,M=P,b=Y),(J.equals(S)===!1||at!==E)&&(s.blendColor(J.r,J.g,J.b,at),S.copy(J),E=at),g=H,w=!1}function Ut(H,pt){H.side===Ee?ut(s.CULL_FACE):ht(s.CULL_FACE);let xt=H.side===Ai;pt&&(xt=!xt),Ct(xt),H.blending===tr&&H.transparent===!1?se(rs):se(H.blending,H.blendEquation,H.blendSrc,H.blendDst,H.blendEquationAlpha,H.blendSrcAlpha,H.blendDstAlpha,H.blendColor,H.blendAlpha,H.premultipliedAlpha),o.setFunc(H.depthFunc),o.setTest(H.depthTest),o.setMask(H.depthWrite),r.setMask(H.colorWrite);let Ft=H.stencilWrite;a.setTest(Ft),Ft&&(a.setMask(H.stencilWriteMask),a.setFunc(H.stencilFunc,H.stencilRef,H.stencilFuncMask),a.setOp(H.stencilFail,H.stencilZFail,H.stencilZPass)),It(H.polygonOffset,H.polygonOffsetFactor,H.polygonOffsetUnits),H.alphaToCoverage===!0?ht(s.SAMPLE_ALPHA_TO_COVERAGE):ut(s.SAMPLE_ALPHA_TO_COVERAGE)}function Ct(H){v!==H&&(H?s.frontFace(s.CW):s.frontFace(s.CCW),v=H)}function Rt(H){H!==tp?(ht(s.CULL_FACE),H!==T&&(H===Ou?s.cullFace(s.BACK):H===ep?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):ut(s.CULL_FACE),T=H}function qt(H){H!==C&&(z&&s.lineWidth(H),C=H)}function It(H,pt,xt){H?(ht(s.POLYGON_OFFSET_FILL),(N!==pt||L!==xt)&&(s.polygonOffset(pt,xt),N=pt,L=xt)):ut(s.POLYGON_OFFSET_FILL)}function ie(H){H?ht(s.SCISSOR_TEST):ut(s.SCISSOR_TEST)}function He(H){H===void 0&&(H=s.TEXTURE0+k-1),O!==H&&(s.activeTexture(H),O=H)}function _t(H,pt,xt){xt===void 0&&(O===null?xt=s.TEXTURE0+k-1:xt=O);let Ft=G[xt];Ft===void 0&&(Ft={type:void 0,texture:void 0},G[xt]=Ft),(Ft.type!==H||Ft.texture!==pt)&&(O!==xt&&(s.activeTexture(xt),O=xt),s.bindTexture(H,pt||st[H]),Ft.type=H,Ft.texture=pt)}function U(){let H=G[O];H!==void 0&&H.type!==void 0&&(s.bindTexture(H.type,null),H.type=void 0,H.texture=void 0)}function D(){try{s.compressedTexImage2D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function X(){try{s.compressedTexImage3D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Z(){try{s.texSubImage2D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function ot(){try{s.texSubImage3D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function nt(){try{s.compressedTexSubImage2D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function kt(){try{s.compressedTexSubImage3D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function gt(){try{s.texStorage2D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Vt(){try{s.texStorage3D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Ot(){try{s.texImage2D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function dt(){try{s.texImage3D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Mt(H){At.equals(H)===!1&&(s.scissor(H.x,H.y,H.z,H.w),At.copy(H))}function Qt(H){Xt.equals(H)===!1&&(s.viewport(H.x,H.y,H.z,H.w),Xt.copy(H))}function Ht(H,pt){let xt=l.get(pt);xt===void 0&&(xt=new WeakMap,l.set(pt,xt));let Ft=xt.get(H);Ft===void 0&&(Ft=s.getUniformBlockIndex(pt,H.name),xt.set(H,Ft))}function wt(H,pt){let Ft=l.get(pt).get(H);c.get(pt)!==Ft&&(s.uniformBlockBinding(pt,Ft,H.__bindingPointIndex),c.set(pt,Ft))}function re(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),o.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),h={},O=null,G={},u={},f=new WeakMap,d=[],p=null,x=!1,g=null,m=null,y=null,A=null,_=null,M=null,b=null,S=new jt(0,0,0),E=0,w=!1,v=null,T=null,C=null,N=null,L=null,At.set(0,0,s.canvas.width,s.canvas.height),Xt.set(0,0,s.canvas.width,s.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:ht,disable:ut,bindFramebuffer:Dt,drawBuffers:vt,useProgram:yt,setBlending:se,setMaterial:Ut,setFlipSided:Ct,setCullFace:Rt,setLineWidth:qt,setPolygonOffset:It,setScissorTest:ie,activeTexture:He,bindTexture:_t,unbindTexture:U,compressedTexImage2D:D,compressedTexImage3D:X,texImage2D:Ot,texImage3D:dt,updateUBOMapping:Ht,uniformBlockBinding:wt,texStorage2D:gt,texStorage3D:Vt,texSubImage2D:Z,texSubImage3D:ot,compressedTexSubImage2D:nt,compressedTexSubImage3D:kt,scissor:Mt,viewport:Qt,reset:re}}function D2(s,t,e,i,n,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new ee,h=new WeakMap,u,f=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(U,D){return d?new OffscreenCanvas(U,D):qo("canvas")}function x(U,D,X){let Z=1,ot=_t(U);if((ot.width>X||ot.height>X)&&(Z=X/Math.max(ot.width,ot.height)),Z<1)if(typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&U instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&U instanceof ImageBitmap||typeof VideoFrame<"u"&&U instanceof VideoFrame){let nt=Math.floor(Z*ot.width),kt=Math.floor(Z*ot.height);u===void 0&&(u=p(nt,kt));let gt=D?p(nt,kt):u;return gt.width=nt,gt.height=kt,gt.getContext("2d").drawImage(U,0,0,nt,kt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ot.width+"x"+ot.height+") to ("+nt+"x"+kt+")."),gt}else return"data"in U&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ot.width+"x"+ot.height+")."),U;return U}function g(U){return U.generateMipmaps}function m(U){s.generateMipmap(U)}function y(U){return U.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:U.isWebGL3DRenderTarget?s.TEXTURE_3D:U.isWebGLArrayRenderTarget||U.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function A(U,D,X,Z,ot=!1){if(U!==null){if(s[U]!==void 0)return s[U];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+U+"'")}let nt=D;if(D===s.RED&&(X===s.FLOAT&&(nt=s.R32F),X===s.HALF_FLOAT&&(nt=s.R16F),X===s.UNSIGNED_BYTE&&(nt=s.R8)),D===s.RED_INTEGER&&(X===s.UNSIGNED_BYTE&&(nt=s.R8UI),X===s.UNSIGNED_SHORT&&(nt=s.R16UI),X===s.UNSIGNED_INT&&(nt=s.R32UI),X===s.BYTE&&(nt=s.R8I),X===s.SHORT&&(nt=s.R16I),X===s.INT&&(nt=s.R32I)),D===s.RG&&(X===s.FLOAT&&(nt=s.RG32F),X===s.HALF_FLOAT&&(nt=s.RG16F),X===s.UNSIGNED_BYTE&&(nt=s.RG8)),D===s.RG_INTEGER&&(X===s.UNSIGNED_BYTE&&(nt=s.RG8UI),X===s.UNSIGNED_SHORT&&(nt=s.RG16UI),X===s.UNSIGNED_INT&&(nt=s.RG32UI),X===s.BYTE&&(nt=s.RG8I),X===s.SHORT&&(nt=s.RG16I),X===s.INT&&(nt=s.RG32I)),D===s.RGB_INTEGER&&(X===s.UNSIGNED_BYTE&&(nt=s.RGB8UI),X===s.UNSIGNED_SHORT&&(nt=s.RGB16UI),X===s.UNSIGNED_INT&&(nt=s.RGB32UI),X===s.BYTE&&(nt=s.RGB8I),X===s.SHORT&&(nt=s.RGB16I),X===s.INT&&(nt=s.RGB32I)),D===s.RGBA_INTEGER&&(X===s.UNSIGNED_BYTE&&(nt=s.RGBA8UI),X===s.UNSIGNED_SHORT&&(nt=s.RGBA16UI),X===s.UNSIGNED_INT&&(nt=s.RGBA32UI),X===s.BYTE&&(nt=s.RGBA8I),X===s.SHORT&&(nt=s.RGBA16I),X===s.INT&&(nt=s.RGBA32I)),D===s.RGB&&(X===s.UNSIGNED_INT_5_9_9_9_REV&&(nt=s.RGB9_E5),X===s.UNSIGNED_INT_10F_11F_11F_REV&&(nt=s.R11F_G11F_B10F)),D===s.RGBA){let kt=ot?Go:_e.getTransfer(Z);X===s.FLOAT&&(nt=s.RGBA32F),X===s.HALF_FLOAT&&(nt=s.RGBA16F),X===s.UNSIGNED_BYTE&&(nt=kt===Ie?s.SRGB8_ALPHA8:s.RGBA8),X===s.UNSIGNED_SHORT_4_4_4_4&&(nt=s.RGBA4),X===s.UNSIGNED_SHORT_5_5_5_1&&(nt=s.RGB5_A1)}return(nt===s.R16F||nt===s.R32F||nt===s.RG16F||nt===s.RG32F||nt===s.RGBA16F||nt===s.RGBA32F)&&t.get("EXT_color_buffer_float"),nt}function _(U,D){let X;return U?D===null||D===as||D===ro?X=s.DEPTH24_STENCIL8:D===rn?X=s.DEPTH32F_STENCIL8:D===so&&(X=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):D===null||D===as||D===ro?X=s.DEPTH_COMPONENT24:D===rn?X=s.DEPTH_COMPONENT32F:D===so&&(X=s.DEPTH_COMPONENT16),X}function M(U,D){return g(U)===!0||U.isFramebufferTexture&&U.minFilter!==Yi&&U.minFilter!==Ye?Math.log2(Math.max(D.width,D.height))+1:U.mipmaps!==void 0&&U.mipmaps.length>0?U.mipmaps.length:U.isCompressedTexture&&Array.isArray(U.image)?D.mipmaps.length:1}function b(U){let D=U.target;D.removeEventListener("dispose",b),E(D),D.isVideoTexture&&h.delete(D)}function S(U){let D=U.target;D.removeEventListener("dispose",S),v(D)}function E(U){let D=i.get(U);if(D.__webglInit===void 0)return;let X=U.source,Z=f.get(X);if(Z){let ot=Z[D.__cacheKey];ot.usedTimes--,ot.usedTimes===0&&w(U),Object.keys(Z).length===0&&f.delete(X)}i.remove(U)}function w(U){let D=i.get(U);s.deleteTexture(D.__webglTexture);let X=U.source,Z=f.get(X);delete Z[D.__cacheKey],o.memory.textures--}function v(U){let D=i.get(U);if(U.depthTexture&&(U.depthTexture.dispose(),i.remove(U.depthTexture)),U.isWebGLCubeRenderTarget)for(let Z=0;Z<6;Z++){if(Array.isArray(D.__webglFramebuffer[Z]))for(let ot=0;ot<D.__webglFramebuffer[Z].length;ot++)s.deleteFramebuffer(D.__webglFramebuffer[Z][ot]);else s.deleteFramebuffer(D.__webglFramebuffer[Z]);D.__webglDepthbuffer&&s.deleteRenderbuffer(D.__webglDepthbuffer[Z])}else{if(Array.isArray(D.__webglFramebuffer))for(let Z=0;Z<D.__webglFramebuffer.length;Z++)s.deleteFramebuffer(D.__webglFramebuffer[Z]);else s.deleteFramebuffer(D.__webglFramebuffer);if(D.__webglDepthbuffer&&s.deleteRenderbuffer(D.__webglDepthbuffer),D.__webglMultisampledFramebuffer&&s.deleteFramebuffer(D.__webglMultisampledFramebuffer),D.__webglColorRenderbuffer)for(let Z=0;Z<D.__webglColorRenderbuffer.length;Z++)D.__webglColorRenderbuffer[Z]&&s.deleteRenderbuffer(D.__webglColorRenderbuffer[Z]);D.__webglDepthRenderbuffer&&s.deleteRenderbuffer(D.__webglDepthRenderbuffer)}let X=U.textures;for(let Z=0,ot=X.length;Z<ot;Z++){let nt=i.get(X[Z]);nt.__webglTexture&&(s.deleteTexture(nt.__webglTexture),o.memory.textures--),i.remove(X[Z])}i.remove(U)}let T=0;function C(){T=0}function N(){let U=T;return U>=n.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+U+" texture units while this GPU supports only "+n.maxTextures),T+=1,U}function L(U){let D=[];return D.push(U.wrapS),D.push(U.wrapT),D.push(U.wrapR||0),D.push(U.magFilter),D.push(U.minFilter),D.push(U.anisotropy),D.push(U.internalFormat),D.push(U.format),D.push(U.type),D.push(U.generateMipmaps),D.push(U.premultiplyAlpha),D.push(U.flipY),D.push(U.unpackAlignment),D.push(U.colorSpace),D.join()}function k(U,D){let X=i.get(U);if(U.isVideoTexture&&ie(U),U.isRenderTargetTexture===!1&&U.isExternalTexture!==!0&&U.version>0&&X.__version!==U.version){let Z=U.image;if(Z===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Z.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{st(X,U,D);return}}else U.isExternalTexture&&(X.__webglTexture=U.sourceTexture?U.sourceTexture:null);e.bindTexture(s.TEXTURE_2D,X.__webglTexture,s.TEXTURE0+D)}function z(U,D){let X=i.get(U);if(U.isRenderTargetTexture===!1&&U.version>0&&X.__version!==U.version){st(X,U,D);return}e.bindTexture(s.TEXTURE_2D_ARRAY,X.__webglTexture,s.TEXTURE0+D)}function j(U,D){let X=i.get(U);if(U.isRenderTargetTexture===!1&&U.version>0&&X.__version!==U.version){st(X,U,D);return}e.bindTexture(s.TEXTURE_3D,X.__webglTexture,s.TEXTURE0+D)}function V(U,D){let X=i.get(U);if(U.version>0&&X.__version!==U.version){ht(X,U,D);return}e.bindTexture(s.TEXTURE_CUBE_MAP,X.__webglTexture,s.TEXTURE0+D)}let O={[ii]:s.REPEAT,[Ss]:s.CLAMP_TO_EDGE,[Tl]:s.MIRRORED_REPEAT},G={[Yi]:s.NEAREST,[Cp]:s.NEAREST_MIPMAP_NEAREST,[fa]:s.NEAREST_MIPMAP_LINEAR,[Ye]:s.LINEAR,[lc]:s.LINEAR_MIPMAP_NEAREST,[Qi]:s.LINEAR_MIPMAP_LINEAR},ct={[Lp]:s.NEVER,[Fp]:s.ALWAYS,[Pp]:s.LESS,[ju]:s.LEQUAL,[Np]:s.EQUAL,[Op]:s.GEQUAL,[Up]:s.GREATER,[kp]:s.NOTEQUAL};function lt(U,D){if(D.type===rn&&t.has("OES_texture_float_linear")===!1&&(D.magFilter===Ye||D.magFilter===lc||D.magFilter===fa||D.magFilter===Qi||D.minFilter===Ye||D.minFilter===lc||D.minFilter===fa||D.minFilter===Qi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(U,s.TEXTURE_WRAP_S,O[D.wrapS]),s.texParameteri(U,s.TEXTURE_WRAP_T,O[D.wrapT]),(U===s.TEXTURE_3D||U===s.TEXTURE_2D_ARRAY)&&s.texParameteri(U,s.TEXTURE_WRAP_R,O[D.wrapR]),s.texParameteri(U,s.TEXTURE_MAG_FILTER,G[D.magFilter]),s.texParameteri(U,s.TEXTURE_MIN_FILTER,G[D.minFilter]),D.compareFunction&&(s.texParameteri(U,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(U,s.TEXTURE_COMPARE_FUNC,ct[D.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(D.magFilter===Yi||D.minFilter!==fa&&D.minFilter!==Qi||D.type===rn&&t.has("OES_texture_float_linear")===!1)return;if(D.anisotropy>1||i.get(D).__currentAnisotropy){let X=t.get("EXT_texture_filter_anisotropic");s.texParameterf(U,X.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(D.anisotropy,n.getMaxAnisotropy())),i.get(D).__currentAnisotropy=D.anisotropy}}}function At(U,D){let X=!1;U.__webglInit===void 0&&(U.__webglInit=!0,D.addEventListener("dispose",b));let Z=D.source,ot=f.get(Z);ot===void 0&&(ot={},f.set(Z,ot));let nt=L(D);if(nt!==U.__cacheKey){ot[nt]===void 0&&(ot[nt]={texture:s.createTexture(),usedTimes:0},o.memory.textures++,X=!0),ot[nt].usedTimes++;let kt=ot[U.__cacheKey];kt!==void 0&&(ot[U.__cacheKey].usedTimes--,kt.usedTimes===0&&w(D)),U.__cacheKey=nt,U.__webglTexture=ot[nt].texture}return X}function Xt(U,D,X){return Math.floor(Math.floor(U/X)/D)}function Nt(U,D,X,Z){let nt=U.updateRanges;if(nt.length===0)e.texSubImage2D(s.TEXTURE_2D,0,0,0,D.width,D.height,X,Z,D.data);else{nt.sort((dt,Mt)=>dt.start-Mt.start);let kt=0;for(let dt=1;dt<nt.length;dt++){let Mt=nt[kt],Qt=nt[dt],Ht=Mt.start+Mt.count,wt=Xt(Qt.start,D.width,4),re=Xt(Mt.start,D.width,4);Qt.start<=Ht+1&&wt===re&&Xt(Qt.start+Qt.count-1,D.width,4)===wt?Mt.count=Math.max(Mt.count,Qt.start+Qt.count-Mt.start):(++kt,nt[kt]=Qt)}nt.length=kt+1;let gt=s.getParameter(s.UNPACK_ROW_LENGTH),Vt=s.getParameter(s.UNPACK_SKIP_PIXELS),Ot=s.getParameter(s.UNPACK_SKIP_ROWS);s.pixelStorei(s.UNPACK_ROW_LENGTH,D.width);for(let dt=0,Mt=nt.length;dt<Mt;dt++){let Qt=nt[dt],Ht=Math.floor(Qt.start/4),wt=Math.ceil(Qt.count/4),re=Ht%D.width,H=Math.floor(Ht/D.width),pt=wt,xt=1;s.pixelStorei(s.UNPACK_SKIP_PIXELS,re),s.pixelStorei(s.UNPACK_SKIP_ROWS,H),e.texSubImage2D(s.TEXTURE_2D,0,re,H,pt,xt,X,Z,D.data)}U.clearUpdateRanges(),s.pixelStorei(s.UNPACK_ROW_LENGTH,gt),s.pixelStorei(s.UNPACK_SKIP_PIXELS,Vt),s.pixelStorei(s.UNPACK_SKIP_ROWS,Ot)}}function st(U,D,X){let Z=s.TEXTURE_2D;(D.isDataArrayTexture||D.isCompressedArrayTexture)&&(Z=s.TEXTURE_2D_ARRAY),D.isData3DTexture&&(Z=s.TEXTURE_3D);let ot=At(U,D),nt=D.source;e.bindTexture(Z,U.__webglTexture,s.TEXTURE0+X);let kt=i.get(nt);if(nt.version!==kt.__version||ot===!0){e.activeTexture(s.TEXTURE0+X);let gt=_e.getPrimaries(_e.workingColorSpace),Vt=D.colorSpace===cs?null:_e.getPrimaries(D.colorSpace),Ot=D.colorSpace===cs||gt===Vt?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,D.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,D.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,D.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ot);let dt=x(D.image,!1,n.maxTextureSize);dt=He(D,dt);let Mt=r.convert(D.format,D.colorSpace),Qt=r.convert(D.type),Ht=A(D.internalFormat,Mt,Qt,D.colorSpace,D.isVideoTexture);lt(Z,D);let wt,re=D.mipmaps,H=D.isVideoTexture!==!0,pt=kt.__version===void 0||ot===!0,xt=nt.dataReady,Ft=M(D,dt);if(D.isDepthTexture)Ht=_(D.format===oo,D.type),pt&&(H?e.texStorage2D(s.TEXTURE_2D,1,Ht,dt.width,dt.height):e.texImage2D(s.TEXTURE_2D,0,Ht,dt.width,dt.height,0,Mt,Qt,null));else if(D.isDataTexture)if(re.length>0){H&&pt&&e.texStorage2D(s.TEXTURE_2D,Ft,Ht,re[0].width,re[0].height);for(let R=0,P=re.length;R<P;R++)wt=re[R],H?xt&&e.texSubImage2D(s.TEXTURE_2D,R,0,0,wt.width,wt.height,Mt,Qt,wt.data):e.texImage2D(s.TEXTURE_2D,R,Ht,wt.width,wt.height,0,Mt,Qt,wt.data);D.generateMipmaps=!1}else H?(pt&&e.texStorage2D(s.TEXTURE_2D,Ft,Ht,dt.width,dt.height),xt&&Nt(D,dt,Mt,Qt)):e.texImage2D(s.TEXTURE_2D,0,Ht,dt.width,dt.height,0,Mt,Qt,dt.data);else if(D.isCompressedTexture)if(D.isCompressedArrayTexture){H&&pt&&e.texStorage3D(s.TEXTURE_2D_ARRAY,Ft,Ht,re[0].width,re[0].height,dt.depth);for(let R=0,P=re.length;R<P;R++)if(wt=re[R],D.format!==di)if(Mt!==null)if(H){if(xt)if(D.layerUpdates.size>0){let Y=sf(wt.width,wt.height,D.format,D.type);for(let J of D.layerUpdates){let at=wt.data.subarray(J*Y/wt.data.BYTES_PER_ELEMENT,(J+1)*Y/wt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,R,0,0,J,wt.width,wt.height,1,Mt,at)}D.clearLayerUpdates()}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,R,0,0,0,wt.width,wt.height,dt.depth,Mt,wt.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,R,Ht,wt.width,wt.height,dt.depth,0,wt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else H?xt&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,R,0,0,0,wt.width,wt.height,dt.depth,Mt,Qt,wt.data):e.texImage3D(s.TEXTURE_2D_ARRAY,R,Ht,wt.width,wt.height,dt.depth,0,Mt,Qt,wt.data)}else{H&&pt&&e.texStorage2D(s.TEXTURE_2D,Ft,Ht,re[0].width,re[0].height);for(let R=0,P=re.length;R<P;R++)wt=re[R],D.format!==di?Mt!==null?H?xt&&e.compressedTexSubImage2D(s.TEXTURE_2D,R,0,0,wt.width,wt.height,Mt,wt.data):e.compressedTexImage2D(s.TEXTURE_2D,R,Ht,wt.width,wt.height,0,wt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):H?xt&&e.texSubImage2D(s.TEXTURE_2D,R,0,0,wt.width,wt.height,Mt,Qt,wt.data):e.texImage2D(s.TEXTURE_2D,R,Ht,wt.width,wt.height,0,Mt,Qt,wt.data)}else if(D.isDataArrayTexture)if(H){if(pt&&e.texStorage3D(s.TEXTURE_2D_ARRAY,Ft,Ht,dt.width,dt.height,dt.depth),xt)if(D.layerUpdates.size>0){let R=sf(dt.width,dt.height,D.format,D.type);for(let P of D.layerUpdates){let Y=dt.data.subarray(P*R/dt.data.BYTES_PER_ELEMENT,(P+1)*R/dt.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,P,dt.width,dt.height,1,Mt,Qt,Y)}D.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,dt.width,dt.height,dt.depth,Mt,Qt,dt.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,Ht,dt.width,dt.height,dt.depth,0,Mt,Qt,dt.data);else if(D.isData3DTexture)H?(pt&&e.texStorage3D(s.TEXTURE_3D,Ft,Ht,dt.width,dt.height,dt.depth),xt&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,dt.width,dt.height,dt.depth,Mt,Qt,dt.data)):e.texImage3D(s.TEXTURE_3D,0,Ht,dt.width,dt.height,dt.depth,0,Mt,Qt,dt.data);else if(D.isFramebufferTexture){if(pt)if(H)e.texStorage2D(s.TEXTURE_2D,Ft,Ht,dt.width,dt.height);else{let R=dt.width,P=dt.height;for(let Y=0;Y<Ft;Y++)e.texImage2D(s.TEXTURE_2D,Y,Ht,R,P,0,Mt,Qt,null),R>>=1,P>>=1}}else if(re.length>0){if(H&&pt){let R=_t(re[0]);e.texStorage2D(s.TEXTURE_2D,Ft,Ht,R.width,R.height)}for(let R=0,P=re.length;R<P;R++)wt=re[R],H?xt&&e.texSubImage2D(s.TEXTURE_2D,R,0,0,Mt,Qt,wt):e.texImage2D(s.TEXTURE_2D,R,Ht,Mt,Qt,wt);D.generateMipmaps=!1}else if(H){if(pt){let R=_t(dt);e.texStorage2D(s.TEXTURE_2D,Ft,Ht,R.width,R.height)}xt&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,Mt,Qt,dt)}else e.texImage2D(s.TEXTURE_2D,0,Ht,Mt,Qt,dt);g(D)&&m(Z),kt.__version=nt.version,D.onUpdate&&D.onUpdate(D)}U.__version=D.version}function ht(U,D,X){if(D.image.length!==6)return;let Z=At(U,D),ot=D.source;e.bindTexture(s.TEXTURE_CUBE_MAP,U.__webglTexture,s.TEXTURE0+X);let nt=i.get(ot);if(ot.version!==nt.__version||Z===!0){e.activeTexture(s.TEXTURE0+X);let kt=_e.getPrimaries(_e.workingColorSpace),gt=D.colorSpace===cs?null:_e.getPrimaries(D.colorSpace),Vt=D.colorSpace===cs||kt===gt?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,D.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,D.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,D.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Vt);let Ot=D.isCompressedTexture||D.image[0].isCompressedTexture,dt=D.image[0]&&D.image[0].isDataTexture,Mt=[];for(let P=0;P<6;P++)!Ot&&!dt?Mt[P]=x(D.image[P],!0,n.maxCubemapSize):Mt[P]=dt?D.image[P].image:D.image[P],Mt[P]=He(D,Mt[P]);let Qt=Mt[0],Ht=r.convert(D.format,D.colorSpace),wt=r.convert(D.type),re=A(D.internalFormat,Ht,wt,D.colorSpace),H=D.isVideoTexture!==!0,pt=nt.__version===void 0||Z===!0,xt=ot.dataReady,Ft=M(D,Qt);lt(s.TEXTURE_CUBE_MAP,D);let R;if(Ot){H&&pt&&e.texStorage2D(s.TEXTURE_CUBE_MAP,Ft,re,Qt.width,Qt.height);for(let P=0;P<6;P++){R=Mt[P].mipmaps;for(let Y=0;Y<R.length;Y++){let J=R[Y];D.format!==di?Ht!==null?H?xt&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+P,Y,0,0,J.width,J.height,Ht,J.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+P,Y,re,J.width,J.height,0,J.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):H?xt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+P,Y,0,0,J.width,J.height,Ht,wt,J.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+P,Y,re,J.width,J.height,0,Ht,wt,J.data)}}}else{if(R=D.mipmaps,H&&pt){R.length>0&&Ft++;let P=_t(Mt[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,Ft,re,P.width,P.height)}for(let P=0;P<6;P++)if(dt){H?xt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+P,0,0,0,Mt[P].width,Mt[P].height,Ht,wt,Mt[P].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+P,0,re,Mt[P].width,Mt[P].height,0,Ht,wt,Mt[P].data);for(let Y=0;Y<R.length;Y++){let at=R[Y].image[P].image;H?xt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+P,Y+1,0,0,at.width,at.height,Ht,wt,at.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+P,Y+1,re,at.width,at.height,0,Ht,wt,at.data)}}else{H?xt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+P,0,0,0,Ht,wt,Mt[P]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+P,0,re,Ht,wt,Mt[P]);for(let Y=0;Y<R.length;Y++){let J=R[Y];H?xt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+P,Y+1,0,0,Ht,wt,J.image[P]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+P,Y+1,re,Ht,wt,J.image[P])}}}g(D)&&m(s.TEXTURE_CUBE_MAP),nt.__version=ot.version,D.onUpdate&&D.onUpdate(D)}U.__version=D.version}function ut(U,D,X,Z,ot,nt){let kt=r.convert(X.format,X.colorSpace),gt=r.convert(X.type),Vt=A(X.internalFormat,kt,gt,X.colorSpace),Ot=i.get(D),dt=i.get(X);if(dt.__renderTarget=D,!Ot.__hasExternalTextures){let Mt=Math.max(1,D.width>>nt),Qt=Math.max(1,D.height>>nt);ot===s.TEXTURE_3D||ot===s.TEXTURE_2D_ARRAY?e.texImage3D(ot,nt,Vt,Mt,Qt,D.depth,0,kt,gt,null):e.texImage2D(ot,nt,Vt,Mt,Qt,0,kt,gt,null)}e.bindFramebuffer(s.FRAMEBUFFER,U),It(D)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,Z,ot,dt.__webglTexture,0,qt(D)):(ot===s.TEXTURE_2D||ot>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&ot<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,Z,ot,dt.__webglTexture,nt),e.bindFramebuffer(s.FRAMEBUFFER,null)}function Dt(U,D,X){if(s.bindRenderbuffer(s.RENDERBUFFER,U),D.depthBuffer){let Z=D.depthTexture,ot=Z&&Z.isDepthTexture?Z.type:null,nt=_(D.stencilBuffer,ot),kt=D.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,gt=qt(D);It(D)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,gt,nt,D.width,D.height):X?s.renderbufferStorageMultisample(s.RENDERBUFFER,gt,nt,D.width,D.height):s.renderbufferStorage(s.RENDERBUFFER,nt,D.width,D.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,kt,s.RENDERBUFFER,U)}else{let Z=D.textures;for(let ot=0;ot<Z.length;ot++){let nt=Z[ot],kt=r.convert(nt.format,nt.colorSpace),gt=r.convert(nt.type),Vt=A(nt.internalFormat,kt,gt,nt.colorSpace),Ot=qt(D);X&&It(D)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,Ot,Vt,D.width,D.height):It(D)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Ot,Vt,D.width,D.height):s.renderbufferStorage(s.RENDERBUFFER,Vt,D.width,D.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function vt(U,D){if(D&&D.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(s.FRAMEBUFFER,U),!(D.depthTexture&&D.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let Z=i.get(D.depthTexture);Z.__renderTarget=D,(!Z.__webglTexture||D.depthTexture.image.width!==D.width||D.depthTexture.image.height!==D.height)&&(D.depthTexture.image.width=D.width,D.depthTexture.image.height=D.height,D.depthTexture.needsUpdate=!0),k(D.depthTexture,0);let ot=Z.__webglTexture,nt=qt(D);if(D.depthTexture.format===Qr)It(D)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,ot,0,nt):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,ot,0);else if(D.depthTexture.format===oo)It(D)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,ot,0,nt):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,ot,0);else throw new Error("Unknown depthTexture format")}function yt(U){let D=i.get(U),X=U.isWebGLCubeRenderTarget===!0;if(D.__boundDepthTexture!==U.depthTexture){let Z=U.depthTexture;if(D.__depthDisposeCallback&&D.__depthDisposeCallback(),Z){let ot=()=>{delete D.__boundDepthTexture,delete D.__depthDisposeCallback,Z.removeEventListener("dispose",ot)};Z.addEventListener("dispose",ot),D.__depthDisposeCallback=ot}D.__boundDepthTexture=Z}if(U.depthTexture&&!D.__autoAllocateDepthBuffer){if(X)throw new Error("target.depthTexture not supported in Cube render targets");let Z=U.texture.mipmaps;Z&&Z.length>0?vt(D.__webglFramebuffer[0],U):vt(D.__webglFramebuffer,U)}else if(X){D.__webglDepthbuffer=[];for(let Z=0;Z<6;Z++)if(e.bindFramebuffer(s.FRAMEBUFFER,D.__webglFramebuffer[Z]),D.__webglDepthbuffer[Z]===void 0)D.__webglDepthbuffer[Z]=s.createRenderbuffer(),Dt(D.__webglDepthbuffer[Z],U,!1);else{let ot=U.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,nt=D.__webglDepthbuffer[Z];s.bindRenderbuffer(s.RENDERBUFFER,nt),s.framebufferRenderbuffer(s.FRAMEBUFFER,ot,s.RENDERBUFFER,nt)}}else{let Z=U.texture.mipmaps;if(Z&&Z.length>0?e.bindFramebuffer(s.FRAMEBUFFER,D.__webglFramebuffer[0]):e.bindFramebuffer(s.FRAMEBUFFER,D.__webglFramebuffer),D.__webglDepthbuffer===void 0)D.__webglDepthbuffer=s.createRenderbuffer(),Dt(D.__webglDepthbuffer,U,!1);else{let ot=U.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,nt=D.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,nt),s.framebufferRenderbuffer(s.FRAMEBUFFER,ot,s.RENDERBUFFER,nt)}}e.bindFramebuffer(s.FRAMEBUFFER,null)}function te(U,D,X){let Z=i.get(U);D!==void 0&&ut(Z.__webglFramebuffer,U,U.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),X!==void 0&&yt(U)}function F(U){let D=U.texture,X=i.get(U),Z=i.get(D);U.addEventListener("dispose",S);let ot=U.textures,nt=U.isWebGLCubeRenderTarget===!0,kt=ot.length>1;if(kt||(Z.__webglTexture===void 0&&(Z.__webglTexture=s.createTexture()),Z.__version=D.version,o.memory.textures++),nt){X.__webglFramebuffer=[];for(let gt=0;gt<6;gt++)if(D.mipmaps&&D.mipmaps.length>0){X.__webglFramebuffer[gt]=[];for(let Vt=0;Vt<D.mipmaps.length;Vt++)X.__webglFramebuffer[gt][Vt]=s.createFramebuffer()}else X.__webglFramebuffer[gt]=s.createFramebuffer()}else{if(D.mipmaps&&D.mipmaps.length>0){X.__webglFramebuffer=[];for(let gt=0;gt<D.mipmaps.length;gt++)X.__webglFramebuffer[gt]=s.createFramebuffer()}else X.__webglFramebuffer=s.createFramebuffer();if(kt)for(let gt=0,Vt=ot.length;gt<Vt;gt++){let Ot=i.get(ot[gt]);Ot.__webglTexture===void 0&&(Ot.__webglTexture=s.createTexture(),o.memory.textures++)}if(U.samples>0&&It(U)===!1){X.__webglMultisampledFramebuffer=s.createFramebuffer(),X.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,X.__webglMultisampledFramebuffer);for(let gt=0;gt<ot.length;gt++){let Vt=ot[gt];X.__webglColorRenderbuffer[gt]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,X.__webglColorRenderbuffer[gt]);let Ot=r.convert(Vt.format,Vt.colorSpace),dt=r.convert(Vt.type),Mt=A(Vt.internalFormat,Ot,dt,Vt.colorSpace,U.isXRRenderTarget===!0),Qt=qt(U);s.renderbufferStorageMultisample(s.RENDERBUFFER,Qt,Mt,U.width,U.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+gt,s.RENDERBUFFER,X.__webglColorRenderbuffer[gt])}s.bindRenderbuffer(s.RENDERBUFFER,null),U.depthBuffer&&(X.__webglDepthRenderbuffer=s.createRenderbuffer(),Dt(X.__webglDepthRenderbuffer,U,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(nt){e.bindTexture(s.TEXTURE_CUBE_MAP,Z.__webglTexture),lt(s.TEXTURE_CUBE_MAP,D);for(let gt=0;gt<6;gt++)if(D.mipmaps&&D.mipmaps.length>0)for(let Vt=0;Vt<D.mipmaps.length;Vt++)ut(X.__webglFramebuffer[gt][Vt],U,D,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+gt,Vt);else ut(X.__webglFramebuffer[gt],U,D,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0);g(D)&&m(s.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(kt){for(let gt=0,Vt=ot.length;gt<Vt;gt++){let Ot=ot[gt],dt=i.get(Ot),Mt=s.TEXTURE_2D;(U.isWebGL3DRenderTarget||U.isWebGLArrayRenderTarget)&&(Mt=U.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(Mt,dt.__webglTexture),lt(Mt,Ot),ut(X.__webglFramebuffer,U,Ot,s.COLOR_ATTACHMENT0+gt,Mt,0),g(Ot)&&m(Mt)}e.unbindTexture()}else{let gt=s.TEXTURE_2D;if((U.isWebGL3DRenderTarget||U.isWebGLArrayRenderTarget)&&(gt=U.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(gt,Z.__webglTexture),lt(gt,D),D.mipmaps&&D.mipmaps.length>0)for(let Vt=0;Vt<D.mipmaps.length;Vt++)ut(X.__webglFramebuffer[Vt],U,D,s.COLOR_ATTACHMENT0,gt,Vt);else ut(X.__webglFramebuffer,U,D,s.COLOR_ATTACHMENT0,gt,0);g(D)&&m(gt),e.unbindTexture()}U.depthBuffer&&yt(U)}function se(U){let D=U.textures;for(let X=0,Z=D.length;X<Z;X++){let ot=D[X];if(g(ot)){let nt=y(U),kt=i.get(ot).__webglTexture;e.bindTexture(nt,kt),m(nt),e.unbindTexture()}}}let Ut=[],Ct=[];function Rt(U){if(U.samples>0){if(It(U)===!1){let D=U.textures,X=U.width,Z=U.height,ot=s.COLOR_BUFFER_BIT,nt=U.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,kt=i.get(U),gt=D.length>1;if(gt)for(let Ot=0;Ot<D.length;Ot++)e.bindFramebuffer(s.FRAMEBUFFER,kt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ot,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,kt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ot,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,kt.__webglMultisampledFramebuffer);let Vt=U.texture.mipmaps;Vt&&Vt.length>0?e.bindFramebuffer(s.DRAW_FRAMEBUFFER,kt.__webglFramebuffer[0]):e.bindFramebuffer(s.DRAW_FRAMEBUFFER,kt.__webglFramebuffer);for(let Ot=0;Ot<D.length;Ot++){if(U.resolveDepthBuffer&&(U.depthBuffer&&(ot|=s.DEPTH_BUFFER_BIT),U.stencilBuffer&&U.resolveStencilBuffer&&(ot|=s.STENCIL_BUFFER_BIT)),gt){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,kt.__webglColorRenderbuffer[Ot]);let dt=i.get(D[Ot]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,dt,0)}s.blitFramebuffer(0,0,X,Z,0,0,X,Z,ot,s.NEAREST),c===!0&&(Ut.length=0,Ct.length=0,Ut.push(s.COLOR_ATTACHMENT0+Ot),U.depthBuffer&&U.resolveDepthBuffer===!1&&(Ut.push(nt),Ct.push(nt),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,Ct)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,Ut))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),gt)for(let Ot=0;Ot<D.length;Ot++){e.bindFramebuffer(s.FRAMEBUFFER,kt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ot,s.RENDERBUFFER,kt.__webglColorRenderbuffer[Ot]);let dt=i.get(D[Ot]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,kt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ot,s.TEXTURE_2D,dt,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,kt.__webglMultisampledFramebuffer)}else if(U.depthBuffer&&U.resolveDepthBuffer===!1&&c){let D=U.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[D])}}}function qt(U){return Math.min(n.maxSamples,U.samples)}function It(U){let D=i.get(U);return U.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&D.__useRenderToTexture!==!1}function ie(U){let D=o.render.frame;h.get(U)!==D&&(h.set(U,D),U.update())}function He(U,D){let X=U.colorSpace,Z=U.format,ot=U.type;return U.isCompressedTexture===!0||U.isVideoTexture===!0||X!==is&&X!==cs&&(_e.getTransfer(X)===Ie?(Z!==di||ot!==mi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",X)),D}function _t(U){return typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement?(l.width=U.naturalWidth||U.width,l.height=U.naturalHeight||U.height):typeof VideoFrame<"u"&&U instanceof VideoFrame?(l.width=U.displayWidth,l.height=U.displayHeight):(l.width=U.width,l.height=U.height),l}this.allocateTextureUnit=N,this.resetTextureUnits=C,this.setTexture2D=k,this.setTexture2DArray=z,this.setTexture3D=j,this.setTextureCube=V,this.rebindTextures=te,this.setupRenderTarget=F,this.updateRenderTargetMipmap=se,this.updateMultisampleRenderTarget=Rt,this.setupDepthRenderbuffer=yt,this.setupFrameBufferTexture=ut,this.useMultisampledRTT=It}function R2(s,t){function e(i,n=cs){let r,o=_e.getTransfer(n);if(i===mi)return s.UNSIGNED_BYTE;if(i===hc)return s.UNSIGNED_SHORT_4_4_4_4;if(i===uc)return s.UNSIGNED_SHORT_5_5_5_1;if(i===qu)return s.UNSIGNED_INT_5_9_9_9_REV;if(i===Xu)return s.UNSIGNED_INT_10F_11F_11F_REV;if(i===Gu)return s.BYTE;if(i===Wu)return s.SHORT;if(i===so)return s.UNSIGNED_SHORT;if(i===cc)return s.INT;if(i===as)return s.UNSIGNED_INT;if(i===rn)return s.FLOAT;if(i===Ri)return s.HALF_FLOAT;if(i===Yu)return s.ALPHA;if(i===Qu)return s.RGB;if(i===di)return s.RGBA;if(i===Qr)return s.DEPTH_COMPONENT;if(i===oo)return s.DEPTH_STENCIL;if(i===fc)return s.RED;if(i===da)return s.RED_INTEGER;if(i===ls)return s.RG;if(i===dc)return s.RG_INTEGER;if(i===pc)return s.RGBA_INTEGER;if(i===pa||i===ma||i===ga||i===xa)if(o===Ie)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===pa)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===ma)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===ga)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===xa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===pa)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===ma)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===ga)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===xa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===mc||i===gc||i===xc||i===yc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===mc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===gc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===xc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===yc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===vc||i===_c||i===Ac)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===vc||i===_c)return o===Ie?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Ac)return o===Ie?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Mc||i===wc||i===bc||i===Sc||i===Tc||i===Ec||i===Cc||i===Dc||i===Rc||i===Ic||i===Lc||i===Pc||i===Nc||i===Uc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Mc)return o===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===wc)return o===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===bc)return o===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Sc)return o===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Tc)return o===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Ec)return o===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Cc)return o===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Dc)return o===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Rc)return o===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Ic)return o===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Lc)return o===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Pc)return o===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Nc)return o===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Uc)return o===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===kc||i===Oc||i===Fc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===kc)return o===Ie?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Oc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Fc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===zc||i===Bc||i===Vc||i===Hc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===zc)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Bc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Vc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Hc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===ro?s.UNSIGNED_INT_24_8:s[i]!==void 0?s[i]:null}return{convert:e}}var I2=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,L2=`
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

}`,xf=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new oa(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new Ae({vertexShader:I2,fragmentShader:L2,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new le(new ti(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},yf=class extends ns{constructor(t,e){super();let i=this,n=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,u=null,f=null,d=null,p=null,x=typeof XRWebGLBinding<"u",g=new xf,m={},y=e.getContextAttributes(),A=null,_=null,M=[],b=[],S=new ee,E=null,w=new qe;w.viewport=new fe;let v=new qe;v.viewport=new fe;let T=[w,v],C=new Jl,N=null,L=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(st){let ht=M[st];return ht===void 0&&(ht=new $r,M[st]=ht),ht.getTargetRaySpace()},this.getControllerGrip=function(st){let ht=M[st];return ht===void 0&&(ht=new $r,M[st]=ht),ht.getGripSpace()},this.getHand=function(st){let ht=M[st];return ht===void 0&&(ht=new $r,M[st]=ht),ht.getHandSpace()};function k(st){let ht=b.indexOf(st.inputSource);if(ht===-1)return;let ut=M[ht];ut!==void 0&&(ut.update(st.inputSource,st.frame,l||o),ut.dispatchEvent({type:st.type,data:st.inputSource}))}function z(){n.removeEventListener("select",k),n.removeEventListener("selectstart",k),n.removeEventListener("selectend",k),n.removeEventListener("squeeze",k),n.removeEventListener("squeezestart",k),n.removeEventListener("squeezeend",k),n.removeEventListener("end",z),n.removeEventListener("inputsourceschange",j);for(let st=0;st<M.length;st++){let ht=b[st];ht!==null&&(b[st]=null,M[st].disconnect(ht))}N=null,L=null,g.reset();for(let st in m)delete m[st];t.setRenderTarget(A),d=null,f=null,u=null,n=null,_=null,Nt.stop(),i.isPresenting=!1,t.setPixelRatio(E),t.setSize(S.width,S.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(st){r=st,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(st){a=st,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(st){l=st},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(n,e)),u},this.getFrame=function(){return p},this.getSession=function(){return n},this.setSession=async function(st){if(n=st,n!==null){if(A=t.getRenderTarget(),n.addEventListener("select",k),n.addEventListener("selectstart",k),n.addEventListener("selectend",k),n.addEventListener("squeeze",k),n.addEventListener("squeezestart",k),n.addEventListener("squeezeend",k),n.addEventListener("end",z),n.addEventListener("inputsourceschange",j),y.xrCompatible!==!0&&await e.makeXRCompatible(),E=t.getPixelRatio(),t.getSize(S),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let ut=null,Dt=null,vt=null;y.depth&&(vt=y.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,ut=y.stencil?oo:Qr,Dt=y.stencil?ro:as);let yt={colorFormat:e.RGBA8,depthFormat:vt,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(yt),n.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),_=new Di(f.textureWidth,f.textureHeight,{format:di,type:mi,depthTexture:new ra(f.textureWidth,f.textureHeight,Dt,void 0,void 0,void 0,void 0,void 0,void 0,ut),stencilBuffer:y.stencil,colorSpace:t.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{let ut={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(n,e,ut),n.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),_=new Di(d.framebufferWidth,d.framebufferHeight,{format:di,type:mi,colorSpace:t.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await n.requestReferenceSpace(a),Nt.setContext(n),Nt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(n!==null)return n.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function j(st){for(let ht=0;ht<st.removed.length;ht++){let ut=st.removed[ht],Dt=b.indexOf(ut);Dt>=0&&(b[Dt]=null,M[Dt].disconnect(ut))}for(let ht=0;ht<st.added.length;ht++){let ut=st.added[ht],Dt=b.indexOf(ut);if(Dt===-1){for(let yt=0;yt<M.length;yt++)if(yt>=b.length){b.push(ut),Dt=yt;break}else if(b[yt]===null){b[yt]=ut,Dt=yt;break}if(Dt===-1)break}let vt=M[Dt];vt&&vt.connect(ut)}}let V=new B,O=new B;function G(st,ht,ut){V.setFromMatrixPosition(ht.matrixWorld),O.setFromMatrixPosition(ut.matrixWorld);let Dt=V.distanceTo(O),vt=ht.projectionMatrix.elements,yt=ut.projectionMatrix.elements,te=vt[14]/(vt[10]-1),F=vt[14]/(vt[10]+1),se=(vt[9]+1)/vt[5],Ut=(vt[9]-1)/vt[5],Ct=(vt[8]-1)/vt[0],Rt=(yt[8]+1)/yt[0],qt=te*Ct,It=te*Rt,ie=Dt/(-Ct+Rt),He=ie*-Ct;if(ht.matrixWorld.decompose(st.position,st.quaternion,st.scale),st.translateX(He),st.translateZ(ie),st.matrixWorld.compose(st.position,st.quaternion,st.scale),st.matrixWorldInverse.copy(st.matrixWorld).invert(),vt[10]===-1)st.projectionMatrix.copy(ht.projectionMatrix),st.projectionMatrixInverse.copy(ht.projectionMatrixInverse);else{let _t=te+ie,U=F+ie,D=qt-He,X=It+(Dt-He),Z=se*F/U*_t,ot=Ut*F/U*_t;st.projectionMatrix.makePerspective(D,X,Z,ot,_t,U),st.projectionMatrixInverse.copy(st.projectionMatrix).invert()}}function ct(st,ht){ht===null?st.matrixWorld.copy(st.matrix):st.matrixWorld.multiplyMatrices(ht.matrixWorld,st.matrix),st.matrixWorldInverse.copy(st.matrixWorld).invert()}this.updateCamera=function(st){if(n===null)return;let ht=st.near,ut=st.far;g.texture!==null&&(g.depthNear>0&&(ht=g.depthNear),g.depthFar>0&&(ut=g.depthFar)),C.near=v.near=w.near=ht,C.far=v.far=w.far=ut,(N!==C.near||L!==C.far)&&(n.updateRenderState({depthNear:C.near,depthFar:C.far}),N=C.near,L=C.far),C.layers.mask=st.layers.mask|6,w.layers.mask=C.layers.mask&3,v.layers.mask=C.layers.mask&5;let Dt=st.parent,vt=C.cameras;ct(C,Dt);for(let yt=0;yt<vt.length;yt++)ct(vt[yt],Dt);vt.length===2?G(C,w,v):C.projectionMatrix.copy(w.projectionMatrix),lt(st,C,Dt)};function lt(st,ht,ut){ut===null?st.matrix.copy(ht.matrixWorld):(st.matrix.copy(ut.matrixWorld),st.matrix.invert(),st.matrix.multiply(ht.matrixWorld)),st.matrix.decompose(st.position,st.quaternion,st.scale),st.updateMatrixWorld(!0),st.projectionMatrix.copy(ht.projectionMatrix),st.projectionMatrixInverse.copy(ht.projectionMatrixInverse),st.isPerspectiveCamera&&(st.fov=Dl*2*Math.atan(1/st.projectionMatrix.elements[5]),st.zoom=1)}this.getCamera=function(){return C},this.getFoveation=function(){if(!(f===null&&d===null))return c},this.setFoveation=function(st){c=st,f!==null&&(f.fixedFoveation=st),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=st)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(C)},this.getCameraTexture=function(st){return m[st]};let At=null;function Xt(st,ht){if(h=ht.getViewerPose(l||o),p=ht,h!==null){let ut=h.views;d!==null&&(t.setRenderTargetFramebuffer(_,d.framebuffer),t.setRenderTarget(_));let Dt=!1;ut.length!==C.cameras.length&&(C.cameras.length=0,Dt=!0);for(let F=0;F<ut.length;F++){let se=ut[F],Ut=null;if(d!==null)Ut=d.getViewport(se);else{let Rt=u.getViewSubImage(f,se);Ut=Rt.viewport,F===0&&(t.setRenderTargetTextures(_,Rt.colorTexture,Rt.depthStencilTexture),t.setRenderTarget(_))}let Ct=T[F];Ct===void 0&&(Ct=new qe,Ct.layers.enable(F),Ct.viewport=new fe,T[F]=Ct),Ct.matrix.fromArray(se.transform.matrix),Ct.matrix.decompose(Ct.position,Ct.quaternion,Ct.scale),Ct.projectionMatrix.fromArray(se.projectionMatrix),Ct.projectionMatrixInverse.copy(Ct.projectionMatrix).invert(),Ct.viewport.set(Ut.x,Ut.y,Ut.width,Ut.height),F===0&&(C.matrix.copy(Ct.matrix),C.matrix.decompose(C.position,C.quaternion,C.scale)),Dt===!0&&C.cameras.push(Ct)}let vt=n.enabledFeatures;if(vt&&vt.includes("depth-sensing")&&n.depthUsage=="gpu-optimized"&&x){u=i.getBinding();let F=u.getDepthInformation(ut[0]);F&&F.isValid&&F.texture&&g.init(F,n.renderState)}if(vt&&vt.includes("camera-access")&&x){t.state.unbindTexture(),u=i.getBinding();for(let F=0;F<ut.length;F++){let se=ut[F].camera;if(se){let Ut=m[se];Ut||(Ut=new oa,m[se]=Ut);let Ct=u.getCameraImage(se);Ut.sourceTexture=Ct}}}}for(let ut=0;ut<M.length;ut++){let Dt=b[ut],vt=M[ut];Dt!==null&&vt!==void 0&&vt.update(Dt,ht,l||o)}At&&At(st,ht),ht.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ht}),p=null}let Nt=new dm;Nt.setAnimationLoop(Xt),this.setAnimationLoop=function(st){At=st},this.dispose=function(){}}},cr=new on,P2=new ge;function N2(s,t){function e(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function i(g,m){m.color.getRGB(g.fogColor.value,$u(s)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function n(g,m,y,A,_){m.isMeshBasicMaterial||m.isMeshLambertMaterial?r(g,m):m.isMeshToonMaterial?(r(g,m),u(g,m)):m.isMeshPhongMaterial?(r(g,m),h(g,m)):m.isMeshStandardMaterial?(r(g,m),f(g,m),m.isMeshPhysicalMaterial&&d(g,m,_)):m.isMeshMatcapMaterial?(r(g,m),p(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),x(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(o(g,m),m.isLineDashedMaterial&&a(g,m)):m.isPointsMaterial?c(g,m,y,A):m.isSpriteMaterial?l(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,e(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===Ai&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,e(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===Ai&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,e(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,e(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let y=t.get(m),A=y.envMap,_=y.envMapRotation;A&&(g.envMap.value=A,cr.copy(_),cr.x*=-1,cr.y*=-1,cr.z*=-1,A.isCubeTexture&&A.isRenderTargetTexture===!1&&(cr.y*=-1,cr.z*=-1),g.envMapRotation.value.setFromMatrix4(P2.makeRotationFromEuler(cr)),g.flipEnvMap.value=A.isCubeTexture&&A.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,g.aoMapTransform))}function o(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform))}function a(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function c(g,m,y,A){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*y,g.scale.value=A*.5,m.map&&(g.map.value=m.map,e(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function l(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function h(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function u(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function f(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function d(g,m,y){g.ior.value=m.ior,m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Ai&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=y.texture,g.transmissionSamplerSize.value.set(y.width,y.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,m){m.matcap&&(g.matcap.value=m.matcap)}function x(g,m){let y=t.get(m).light;g.referencePosition.value.setFromMatrixPosition(y.matrixWorld),g.nearDistance.value=y.shadow.camera.near,g.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:n}}function U2(s,t,e,i){let n={},r={},o=[],a=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function c(y,A){let _=A.program;i.uniformBlockBinding(y,_)}function l(y,A){let _=n[y.id];_===void 0&&(p(y),_=h(y),n[y.id]=_,y.addEventListener("dispose",g));let M=A.program;i.updateUBOMapping(y,M);let b=t.render.frame;r[y.id]!==b&&(f(y),r[y.id]=b)}function h(y){let A=u();y.__bindingPointIndex=A;let _=s.createBuffer(),M=y.__size,b=y.usage;return s.bindBuffer(s.UNIFORM_BUFFER,_),s.bufferData(s.UNIFORM_BUFFER,M,b),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,A,_),_}function u(){for(let y=0;y<a;y++)if(o.indexOf(y)===-1)return o.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(y){let A=n[y.id],_=y.uniforms,M=y.__cache;s.bindBuffer(s.UNIFORM_BUFFER,A);for(let b=0,S=_.length;b<S;b++){let E=Array.isArray(_[b])?_[b]:[_[b]];for(let w=0,v=E.length;w<v;w++){let T=E[w];if(d(T,b,w,M)===!0){let C=T.__offset,N=Array.isArray(T.value)?T.value:[T.value],L=0;for(let k=0;k<N.length;k++){let z=N[k],j=x(z);typeof z=="number"||typeof z=="boolean"?(T.__data[0]=z,s.bufferSubData(s.UNIFORM_BUFFER,C+L,T.__data)):z.isMatrix3?(T.__data[0]=z.elements[0],T.__data[1]=z.elements[1],T.__data[2]=z.elements[2],T.__data[3]=0,T.__data[4]=z.elements[3],T.__data[5]=z.elements[4],T.__data[6]=z.elements[5],T.__data[7]=0,T.__data[8]=z.elements[6],T.__data[9]=z.elements[7],T.__data[10]=z.elements[8],T.__data[11]=0):(z.toArray(T.__data,L),L+=j.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,C,T.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function d(y,A,_,M){let b=y.value,S=A+"_"+_;if(M[S]===void 0)return typeof b=="number"||typeof b=="boolean"?M[S]=b:M[S]=b.clone(),!0;{let E=M[S];if(typeof b=="number"||typeof b=="boolean"){if(E!==b)return M[S]=b,!0}else if(E.equals(b)===!1)return E.copy(b),!0}return!1}function p(y){let A=y.uniforms,_=0,M=16;for(let S=0,E=A.length;S<E;S++){let w=Array.isArray(A[S])?A[S]:[A[S]];for(let v=0,T=w.length;v<T;v++){let C=w[v],N=Array.isArray(C.value)?C.value:[C.value];for(let L=0,k=N.length;L<k;L++){let z=N[L],j=x(z),V=_%M,O=V%j.boundary,G=V+O;_+=O,G!==0&&M-G<j.storage&&(_+=M-G),C.__data=new Float32Array(j.storage/Float32Array.BYTES_PER_ELEMENT),C.__offset=_,_+=j.storage}}}let b=_%M;return b>0&&(_+=M-b),y.__size=_,y.__cache={},this}function x(y){let A={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(A.boundary=4,A.storage=4):y.isVector2?(A.boundary=8,A.storage=8):y.isVector3||y.isColor?(A.boundary=16,A.storage=12):y.isVector4?(A.boundary=16,A.storage=16):y.isMatrix3?(A.boundary=48,A.storage=48):y.isMatrix4?(A.boundary=64,A.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),A}function g(y){let A=y.target;A.removeEventListener("dispose",g);let _=o.indexOf(A.__bindingPointIndex);o.splice(_,1),s.deleteBuffer(n[A.id]),delete n[A.id],delete r[A.id]}function m(){for(let y in n)s.deleteBuffer(n[y]);o=[],n={},r={}}return{bind:c,update:l,dispose:m}}var Qc=class{constructor(t={}){let{canvas:e=zp(),context:i=null,depth:n=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let d;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=i.getContextAttributes().alpha}else d=o;let p=new Uint32Array(4),x=new Int32Array(4),g=null,m=null,y=[],A=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=os,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let _=this,M=!1;this._outputColorSpace=si;let b=0,S=0,E=null,w=-1,v=null,T=new fe,C=new fe,N=null,L=new jt(0),k=0,z=e.width,j=e.height,V=1,O=null,G=null,ct=new fe(0,0,z,j),lt=new fe(0,0,z,j),At=!1,Xt=new Is,Nt=!1,st=!1,ht=new ge,ut=new B,Dt=new fe,vt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},yt=!1;function te(){return E===null?V:1}let F=i;function se(I,W){return e.getContext(I,W)}try{let I={alpha:!0,depth:n,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"180"}`),e.addEventListener("webglcontextlost",xt,!1),e.addEventListener("webglcontextrestored",Ft,!1),e.addEventListener("webglcontextcreationerror",R,!1),F===null){let W="webgl2";if(F=se(W,I),F===null)throw se(W)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(I){throw console.error("THREE.WebGLRenderer: "+I.message),I}let Ut,Ct,Rt,qt,It,ie,He,_t,U,D,X,Z,ot,nt,kt,gt,Vt,Ot,dt,Mt,Qt,Ht,wt,re;function H(){Ut=new $y(F),Ut.init(),Ht=new R2(F,Ut),Ct=new Xy(F,Ut,t,Ht),Rt=new C2(F,Ut),Ct.reversedDepthBuffer&&f&&Rt.buffers.depth.setReversed(!0),qt=new iv(F),It=new m2,ie=new D2(F,Ut,Rt,It,Ct,Ht,qt),He=new Qy(_),_t=new Ky(_),U=new l1(F),wt=new Wy(F,U),D=new tv(F,U,qt,wt),X=new sv(F,D,U,qt),dt=new nv(F,Ct,ie),gt=new Yy(It),Z=new p2(_,He,_t,Ut,Ct,wt,gt),ot=new N2(_,It),nt=new x2,kt=new w2(Ut),Ot=new Gy(_,He,_t,Rt,X,d,c),Vt=new T2(_,X,Ct),re=new U2(F,qt,Ct,Rt),Mt=new qy(F,Ut,qt),Qt=new ev(F,Ut,qt),qt.programs=Z.programs,_.capabilities=Ct,_.extensions=Ut,_.properties=It,_.renderLists=nt,_.shadowMap=Vt,_.state=Rt,_.info=qt}H();let pt=new yf(_,F);this.xr=pt,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){let I=Ut.get("WEBGL_lose_context");I&&I.loseContext()},this.forceContextRestore=function(){let I=Ut.get("WEBGL_lose_context");I&&I.restoreContext()},this.getPixelRatio=function(){return V},this.setPixelRatio=function(I){I!==void 0&&(V=I,this.setSize(z,j,!1))},this.getSize=function(I){return I.set(z,j)},this.setSize=function(I,W,et=!0){if(pt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}z=I,j=W,e.width=Math.floor(I*V),e.height=Math.floor(W*V),et===!0&&(e.style.width=I+"px",e.style.height=W+"px"),this.setViewport(0,0,I,W)},this.getDrawingBufferSize=function(I){return I.set(z*V,j*V).floor()},this.setDrawingBufferSize=function(I,W,et){z=I,j=W,V=et,e.width=Math.floor(I*et),e.height=Math.floor(W*et),this.setViewport(0,0,I,W)},this.getCurrentViewport=function(I){return I.copy(T)},this.getViewport=function(I){return I.copy(ct)},this.setViewport=function(I,W,et,it){I.isVector4?ct.set(I.x,I.y,I.z,I.w):ct.set(I,W,et,it),Rt.viewport(T.copy(ct).multiplyScalar(V).round())},this.getScissor=function(I){return I.copy(lt)},this.setScissor=function(I,W,et,it){I.isVector4?lt.set(I.x,I.y,I.z,I.w):lt.set(I,W,et,it),Rt.scissor(C.copy(lt).multiplyScalar(V).round())},this.getScissorTest=function(){return At},this.setScissorTest=function(I){Rt.setScissorTest(At=I)},this.setOpaqueSort=function(I){O=I},this.setTransparentSort=function(I){G=I},this.getClearColor=function(I){return I.copy(Ot.getClearColor())},this.setClearColor=function(){Ot.setClearColor(...arguments)},this.getClearAlpha=function(){return Ot.getClearAlpha()},this.setClearAlpha=function(){Ot.setClearAlpha(...arguments)},this.clear=function(I=!0,W=!0,et=!0){let it=0;if(I){let q=!1;if(E!==null){let mt=E.texture.format;q=mt===pc||mt===dc||mt===da}if(q){let mt=E.texture.type,Et=mt===mi||mt===as||mt===so||mt===ro||mt===hc||mt===uc,Gt=Ot.getClearColor(),zt=Ot.getClearAlpha(),ne=Gt.r,oe=Gt.g,Zt=Gt.b;Et?(p[0]=ne,p[1]=oe,p[2]=Zt,p[3]=zt,F.clearBufferuiv(F.COLOR,0,p)):(x[0]=ne,x[1]=oe,x[2]=Zt,x[3]=zt,F.clearBufferiv(F.COLOR,0,x))}else it|=F.COLOR_BUFFER_BIT}W&&(it|=F.DEPTH_BUFFER_BIT),et&&(it|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),F.clear(it)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",xt,!1),e.removeEventListener("webglcontextrestored",Ft,!1),e.removeEventListener("webglcontextcreationerror",R,!1),Ot.dispose(),nt.dispose(),kt.dispose(),It.dispose(),He.dispose(),_t.dispose(),X.dispose(),wt.dispose(),re.dispose(),Z.dispose(),pt.dispose(),pt.removeEventListener("sessionstart",Lt),pt.removeEventListener("sessionend",ue),Tt.stop()};function xt(I){I.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),M=!0}function Ft(){console.log("THREE.WebGLRenderer: Context Restored."),M=!1;let I=qt.autoReset,W=Vt.enabled,et=Vt.autoUpdate,it=Vt.needsUpdate,q=Vt.type;H(),qt.autoReset=I,Vt.enabled=W,Vt.autoUpdate=et,Vt.needsUpdate=it,Vt.type=q}function R(I){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",I.statusMessage)}function P(I){let W=I.target;W.removeEventListener("dispose",P),Y(W)}function Y(I){J(I),It.remove(I)}function J(I){let W=It.get(I).programs;W!==void 0&&(W.forEach(function(et){Z.releaseProgram(et)}),I.isShaderMaterial&&Z.releaseShaderCache(I))}this.renderBufferDirect=function(I,W,et,it,q,mt){W===null&&(W=vt);let Et=q.isMesh&&q.matrixWorld.determinant()<0,Gt=$i(I,W,et,it,q);Rt.setMaterial(it,Et);let zt=et.index,ne=1;if(it.wireframe===!0){if(zt=D.getWireframeAttribute(et),zt===void 0)return;ne=2}let oe=et.drawRange,Zt=et.attributes.position,xe=oe.start*ne,Pe=(oe.start+oe.count)*ne;mt!==null&&(xe=Math.max(xe,mt.start*ne),Pe=Math.min(Pe,(mt.start+mt.count)*ne)),zt!==null?(xe=Math.max(xe,0),Pe=Math.min(Pe,zt.count)):Zt!=null&&(xe=Math.max(xe,0),Pe=Math.min(Pe,Zt.count));let Ze=Pe-xe;if(Ze<0||Ze===1/0)return;wt.setup(q,it,Gt,et,zt);let ze,ke=Mt;if(zt!==null&&(ze=U.get(zt),ke=Qt,ke.setIndex(ze)),q.isMesh)it.wireframe===!0?(Rt.setLineWidth(it.wireframeLinewidth*te()),ke.setMode(F.LINES)):ke.setMode(F.TRIANGLES);else if(q.isLine){let Kt=it.linewidth;Kt===void 0&&(Kt=1),Rt.setLineWidth(Kt*te()),q.isLineSegments?ke.setMode(F.LINES):q.isLineLoop?ke.setMode(F.LINE_LOOP):ke.setMode(F.LINE_STRIP)}else q.isPoints?ke.setMode(F.POINTS):q.isSprite&&ke.setMode(F.TRIANGLES);if(q.isBatchedMesh)if(q._multiDrawInstances!==null)Zr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),ke.renderMultiDrawInstances(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount,q._multiDrawInstances);else if(Ut.get("WEBGL_multi_draw"))ke.renderMultiDraw(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount);else{let Kt=q._multiDrawStarts,Ge=q._multiDrawCounts,be=q._multiDrawCount,tn=zt?U.get(zt).bytesPerElement:1,Dr=It.get(it).currentProgram.getUniforms();for(let en=0;en<be;en++)Dr.setValue(F,"_gl_DrawID",en),ke.render(Kt[en]/tn,Ge[en])}else if(q.isInstancedMesh)ke.renderInstances(xe,Ze,q.count);else if(et.isInstancedBufferGeometry){let Kt=et._maxInstanceCount!==void 0?et._maxInstanceCount:1/0,Ge=Math.min(et.instanceCount,Kt);ke.renderInstances(xe,Ze,Ge)}else ke.render(xe,Ze)};function at(I,W,et){I.transparent===!0&&I.side===Ee&&I.forceSinglePass===!1?(I.side=Ai,I.needsUpdate=!0,qn(I,W,et),I.side=ts,I.needsUpdate=!0,qn(I,W,et),I.side=Ee):qn(I,W,et)}this.compile=function(I,W,et=null){et===null&&(et=I),m=kt.get(et),m.init(W),A.push(m),et.traverseVisible(function(q){q.isLight&&q.layers.test(W.layers)&&(m.pushLight(q),q.castShadow&&m.pushShadow(q))}),I!==et&&I.traverseVisible(function(q){q.isLight&&q.layers.test(W.layers)&&(m.pushLight(q),q.castShadow&&m.pushShadow(q))}),m.setupLights();let it=new Set;return I.traverse(function(q){if(!(q.isMesh||q.isPoints||q.isLine||q.isSprite))return;let mt=q.material;if(mt)if(Array.isArray(mt))for(let Et=0;Et<mt.length;Et++){let Gt=mt[Et];at(Gt,et,q),it.add(Gt)}else at(mt,et,q),it.add(mt)}),m=A.pop(),it},this.compileAsync=function(I,W,et=null){let it=this.compile(I,W,et);return new Promise(q=>{function mt(){if(it.forEach(function(Et){It.get(Et).currentProgram.isReady()&&it.delete(Et)}),it.size===0){q(I);return}setTimeout(mt,10)}Ut.get("KHR_parallel_shader_compile")!==null?mt():setTimeout(mt,10)})};let tt=null;function $(I){tt&&tt(I)}function Lt(){Tt.stop()}function ue(){Tt.start()}let Tt=new dm;Tt.setAnimationLoop($),typeof self<"u"&&Tt.setContext(self),this.setAnimationLoop=function(I){tt=I,pt.setAnimationLoop(I),I===null?Tt.stop():Tt.start()},pt.addEventListener("sessionstart",Lt),pt.addEventListener("sessionend",ue),this.render=function(I,W){if(W!==void 0&&W.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(M===!0)return;if(I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),W.parent===null&&W.matrixWorldAutoUpdate===!0&&W.updateMatrixWorld(),pt.enabled===!0&&pt.isPresenting===!0&&(pt.cameraAutoUpdate===!0&&pt.updateCamera(W),W=pt.getCamera()),I.isScene===!0&&I.onBeforeRender(_,I,W,E),m=kt.get(I,A.length),m.init(W),A.push(m),ht.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),Xt.setFromProjectionMatrix(ht,Xi,W.reversedDepth),st=this.localClippingEnabled,Nt=gt.init(this.clippingPlanes,st),g=nt.get(I,y.length),g.init(),y.push(g),pt.enabled===!0&&pt.isPresenting===!0){let mt=_.xr.getDepthSensingMesh();mt!==null&&Te(mt,W,-1/0,_.sortObjects)}Te(I,W,0,_.sortObjects),g.finish(),_.sortObjects===!0&&g.sort(O,G),yt=pt.enabled===!1||pt.isPresenting===!1||pt.hasDepthSensing()===!1,yt&&Ot.addToRenderList(g,I),this.info.render.frame++,Nt===!0&&gt.beginShadows();let et=m.state.shadowsArray;Vt.render(et,I,W),Nt===!0&&gt.endShadows(),this.info.autoReset===!0&&this.info.reset();let it=g.opaque,q=g.transmissive;if(m.setupLights(),W.isArrayCamera){let mt=W.cameras;if(q.length>0)for(let Et=0,Gt=mt.length;Et<Gt;Et++){let zt=mt[Et];ui(it,q,I,zt)}yt&&Ot.render(I);for(let Et=0,Gt=mt.length;Et<Gt;Et++){let zt=mt[Et];De(g,I,zt,zt.viewport)}}else q.length>0&&ui(it,q,I,W),yt&&Ot.render(I),De(g,I,W);E!==null&&S===0&&(ie.updateMultisampleRenderTarget(E),ie.updateRenderTargetMipmap(E)),I.isScene===!0&&I.onAfterRender(_,I,W),wt.resetDefaultState(),w=-1,v=null,A.pop(),A.length>0?(m=A[A.length-1],Nt===!0&&gt.setGlobalState(_.clippingPlanes,m.state.camera)):m=null,y.pop(),y.length>0?g=y[y.length-1]:g=null};function Te(I,W,et,it){if(I.visible===!1)return;if(I.layers.test(W.layers)){if(I.isGroup)et=I.renderOrder;else if(I.isLOD)I.autoUpdate===!0&&I.update(W);else if(I.isLight)m.pushLight(I),I.castShadow&&m.pushShadow(I);else if(I.isSprite){if(!I.frustumCulled||Xt.intersectsSprite(I)){it&&Dt.setFromMatrixPosition(I.matrixWorld).applyMatrix4(ht);let Et=X.update(I),Gt=I.material;Gt.visible&&g.push(I,Et,Gt,et,Dt.z,null)}}else if((I.isMesh||I.isLine||I.isPoints)&&(!I.frustumCulled||Xt.intersectsObject(I))){let Et=X.update(I),Gt=I.material;if(it&&(I.boundingSphere!==void 0?(I.boundingSphere===null&&I.computeBoundingSphere(),Dt.copy(I.boundingSphere.center)):(Et.boundingSphere===null&&Et.computeBoundingSphere(),Dt.copy(Et.boundingSphere.center)),Dt.applyMatrix4(I.matrixWorld).applyMatrix4(ht)),Array.isArray(Gt)){let zt=Et.groups;for(let ne=0,oe=zt.length;ne<oe;ne++){let Zt=zt[ne],xe=Gt[Zt.materialIndex];xe&&xe.visible&&g.push(I,Et,xe,et,Dt.z,Zt)}}else Gt.visible&&g.push(I,Et,Gt,et,Dt.z,null)}}let mt=I.children;for(let Et=0,Gt=mt.length;Et<Gt;Et++)Te(mt[Et],W,et,it)}function De(I,W,et,it){let q=I.opaque,mt=I.transmissive,Et=I.transparent;m.setupLightsView(et),Nt===!0&&gt.setGlobalState(_.clippingPlanes,et),it&&Rt.viewport(T.copy(it)),q.length>0&&Hi(q,W,et),mt.length>0&&Hi(mt,W,et),Et.length>0&&Hi(Et,W,et),Rt.buffers.depth.setTest(!0),Rt.buffers.depth.setMask(!0),Rt.buffers.color.setMask(!0),Rt.setPolygonOffset(!1)}function ui(I,W,et,it){if((et.isScene===!0?et.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[it.id]===void 0&&(m.state.transmissionRenderTarget[it.id]=new Di(1,1,{generateMipmaps:!0,type:Ut.has("EXT_color_buffer_half_float")||Ut.has("EXT_color_buffer_float")?Ri:mi,minFilter:Qi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:_e.workingColorSpace}));let mt=m.state.transmissionRenderTarget[it.id],Et=it.viewport||T;mt.setSize(Et.z*_.transmissionResolutionScale,Et.w*_.transmissionResolutionScale);let Gt=_.getRenderTarget(),zt=_.getActiveCubeFace(),ne=_.getActiveMipmapLevel();_.setRenderTarget(mt),_.getClearColor(L),k=_.getClearAlpha(),k<1&&_.setClearColor(16777215,.5),_.clear(),yt&&Ot.render(et);let oe=_.toneMapping;_.toneMapping=os;let Zt=it.viewport;if(it.viewport!==void 0&&(it.viewport=void 0),m.setupLightsView(it),Nt===!0&&gt.setGlobalState(_.clippingPlanes,it),Hi(I,et,it),ie.updateMultisampleRenderTarget(mt),ie.updateRenderTargetMipmap(mt),Ut.has("WEBGL_multisampled_render_to_texture")===!1){let xe=!1;for(let Pe=0,Ze=W.length;Pe<Ze;Pe++){let ze=W[Pe],ke=ze.object,Kt=ze.geometry,Ge=ze.material,be=ze.group;if(Ge.side===Ee&&ke.layers.test(it.layers)){let tn=Ge.side;Ge.side=Ai,Ge.needsUpdate=!0,bi(ke,et,it,Kt,Ge,be),Ge.side=tn,Ge.needsUpdate=!0,xe=!0}}xe===!0&&(ie.updateMultisampleRenderTarget(mt),ie.updateRenderTargetMipmap(mt))}_.setRenderTarget(Gt,zt,ne),_.setClearColor(L,k),Zt!==void 0&&(it.viewport=Zt),_.toneMapping=oe}function Hi(I,W,et){let it=W.isScene===!0?W.overrideMaterial:null;for(let q=0,mt=I.length;q<mt;q++){let Et=I[q],Gt=Et.object,zt=Et.geometry,ne=Et.group,oe=Et.material;oe.allowOverride===!0&&it!==null&&(oe=it),Gt.layers.test(et.layers)&&bi(Gt,W,et,zt,oe,ne)}}function bi(I,W,et,it,q,mt){I.onBeforeRender(_,W,et,it,q,mt),I.modelViewMatrix.multiplyMatrices(et.matrixWorldInverse,I.matrixWorld),I.normalMatrix.getNormalMatrix(I.modelViewMatrix),q.onBeforeRender(_,W,et,it,I,mt),q.transparent===!0&&q.side===Ee&&q.forceSinglePass===!1?(q.side=Ai,q.needsUpdate=!0,_.renderBufferDirect(et,W,it,q,I,mt),q.side=ts,q.needsUpdate=!0,_.renderBufferDirect(et,W,it,q,I,mt),q.side=Ee):_.renderBufferDirect(et,W,it,q,I,mt),I.onAfterRender(_,W,et,it,q,mt)}function qn(I,W,et){W.isScene!==!0&&(W=vt);let it=It.get(I),q=m.state.lights,mt=m.state.shadowsArray,Et=q.state.version,Gt=Z.getParameters(I,q.state,mt,W,et),zt=Z.getProgramCacheKey(Gt),ne=it.programs;it.environment=I.isMeshStandardMaterial?W.environment:null,it.fog=W.fog,it.envMap=(I.isMeshStandardMaterial?_t:He).get(I.envMap||it.environment),it.envMapRotation=it.environment!==null&&I.envMap===null?W.environmentRotation:I.envMapRotation,ne===void 0&&(I.addEventListener("dispose",P),ne=new Map,it.programs=ne);let oe=ne.get(zt);if(oe!==void 0){if(it.currentProgram===oe&&it.lightsStateVersion===Et)return Me(I,Gt),oe}else Gt.uniforms=Z.getUniforms(I),I.onBeforeCompile(Gt,_),oe=Z.acquireProgram(Gt,zt),ne.set(zt,oe),it.uniforms=Gt.uniforms;let Zt=it.uniforms;return(!I.isShaderMaterial&&!I.isRawShaderMaterial||I.clipping===!0)&&(Zt.clippingPlanes=gt.uniform),Me(I,Gt),it.needsLights=vi(I),it.lightsStateVersion=Et,it.needsLights&&(Zt.ambientLightColor.value=q.state.ambient,Zt.lightProbe.value=q.state.probe,Zt.directionalLights.value=q.state.directional,Zt.directionalLightShadows.value=q.state.directionalShadow,Zt.spotLights.value=q.state.spot,Zt.spotLightShadows.value=q.state.spotShadow,Zt.rectAreaLights.value=q.state.rectArea,Zt.ltc_1.value=q.state.rectAreaLTC1,Zt.ltc_2.value=q.state.rectAreaLTC2,Zt.pointLights.value=q.state.point,Zt.pointLightShadows.value=q.state.pointShadow,Zt.hemisphereLights.value=q.state.hemi,Zt.directionalShadowMap.value=q.state.directionalShadowMap,Zt.directionalShadowMatrix.value=q.state.directionalShadowMatrix,Zt.spotShadowMap.value=q.state.spotShadowMap,Zt.spotLightMatrix.value=q.state.spotLightMatrix,Zt.spotLightMap.value=q.state.spotLightMap,Zt.pointShadowMap.value=q.state.pointShadowMap,Zt.pointShadowMatrix.value=q.state.pointShadowMatrix),it.currentProgram=oe,it.uniformsList=null,oe}function Pt(I){if(I.uniformsList===null){let W=I.currentProgram.getUniforms();I.uniformsList=co.seqWithValue(W.seq,I.uniforms)}return I.uniformsList}function Me(I,W){let et=It.get(I);et.outputColorSpace=W.outputColorSpace,et.batching=W.batching,et.batchingColor=W.batchingColor,et.instancing=W.instancing,et.instancingColor=W.instancingColor,et.instancingMorph=W.instancingMorph,et.skinning=W.skinning,et.morphTargets=W.morphTargets,et.morphNormals=W.morphNormals,et.morphColors=W.morphColors,et.morphTargetsCount=W.morphTargetsCount,et.numClippingPlanes=W.numClippingPlanes,et.numIntersection=W.numClipIntersection,et.vertexAlphas=W.vertexAlphas,et.vertexTangents=W.vertexTangents,et.toneMapping=W.toneMapping}function $i(I,W,et,it,q){W.isScene!==!0&&(W=vt),ie.resetTextureUnits();let mt=W.fog,Et=it.isMeshStandardMaterial?W.environment:null,Gt=E===null?_.outputColorSpace:E.isXRRenderTarget===!0?E.texture.colorSpace:is,zt=(it.isMeshStandardMaterial?_t:He).get(it.envMap||Et),ne=it.vertexColors===!0&&!!et.attributes.color&&et.attributes.color.itemSize===4,oe=!!et.attributes.tangent&&(!!it.normalMap||it.anisotropy>0),Zt=!!et.morphAttributes.position,xe=!!et.morphAttributes.normal,Pe=!!et.morphAttributes.color,Ze=os;it.toneMapped&&(E===null||E.isXRRenderTarget===!0)&&(Ze=_.toneMapping);let ze=et.morphAttributes.position||et.morphAttributes.normal||et.morphAttributes.color,ke=ze!==void 0?ze.length:0,Kt=It.get(it),Ge=m.state.lights;if(Nt===!0&&(st===!0||I!==v)){let Oi=I===v&&it.id===w;gt.setState(it,I,Oi)}let be=!1;it.version===Kt.__version?(Kt.needsLights&&Kt.lightsStateVersion!==Ge.state.version||Kt.outputColorSpace!==Gt||q.isBatchedMesh&&Kt.batching===!1||!q.isBatchedMesh&&Kt.batching===!0||q.isBatchedMesh&&Kt.batchingColor===!0&&q.colorTexture===null||q.isBatchedMesh&&Kt.batchingColor===!1&&q.colorTexture!==null||q.isInstancedMesh&&Kt.instancing===!1||!q.isInstancedMesh&&Kt.instancing===!0||q.isSkinnedMesh&&Kt.skinning===!1||!q.isSkinnedMesh&&Kt.skinning===!0||q.isInstancedMesh&&Kt.instancingColor===!0&&q.instanceColor===null||q.isInstancedMesh&&Kt.instancingColor===!1&&q.instanceColor!==null||q.isInstancedMesh&&Kt.instancingMorph===!0&&q.morphTexture===null||q.isInstancedMesh&&Kt.instancingMorph===!1&&q.morphTexture!==null||Kt.envMap!==zt||it.fog===!0&&Kt.fog!==mt||Kt.numClippingPlanes!==void 0&&(Kt.numClippingPlanes!==gt.numPlanes||Kt.numIntersection!==gt.numIntersection)||Kt.vertexAlphas!==ne||Kt.vertexTangents!==oe||Kt.morphTargets!==Zt||Kt.morphNormals!==xe||Kt.morphColors!==Pe||Kt.toneMapping!==Ze||Kt.morphTargetsCount!==ke)&&(be=!0):(be=!0,Kt.__version=it.version);let tn=Kt.currentProgram;be===!0&&(tn=qn(it,W,q));let Dr=!1,en=!1,Do=!1,We=tn.getUniforms(),fn=Kt.uniforms;if(Rt.useProgram(tn.program)&&(Dr=!0,en=!0,Do=!0),it.id!==w&&(w=it.id,en=!0),Dr||v!==I){Rt.buffers.depth.getReversed()&&I.reversedDepth!==!0&&(I._reversedDepth=!0,I.updateProjectionMatrix()),We.setValue(F,"projectionMatrix",I.projectionMatrix),We.setValue(F,"viewMatrix",I.matrixWorldInverse);let Gi=We.map.cameraPosition;Gi!==void 0&&Gi.setValue(F,ut.setFromMatrixPosition(I.matrixWorld)),Ct.logarithmicDepthBuffer&&We.setValue(F,"logDepthBufFC",2/(Math.log(I.far+1)/Math.LN2)),(it.isMeshPhongMaterial||it.isMeshToonMaterial||it.isMeshLambertMaterial||it.isMeshBasicMaterial||it.isMeshStandardMaterial||it.isShaderMaterial)&&We.setValue(F,"isOrthographic",I.isOrthographicCamera===!0),v!==I&&(v=I,en=!0,Do=!0)}if(q.isSkinnedMesh){We.setOptional(F,q,"bindMatrix"),We.setOptional(F,q,"bindMatrixInverse");let Oi=q.skeleton;Oi&&(Oi.boneTexture===null&&Oi.computeBoneTexture(),We.setValue(F,"boneTexture",Oi.boneTexture,ie))}q.isBatchedMesh&&(We.setOptional(F,q,"batchingTexture"),We.setValue(F,"batchingTexture",q._matricesTexture,ie),We.setOptional(F,q,"batchingIdTexture"),We.setValue(F,"batchingIdTexture",q._indirectTexture,ie),We.setOptional(F,q,"batchingColorTexture"),q._colorsTexture!==null&&We.setValue(F,"batchingColorTexture",q._colorsTexture,ie));let dn=et.morphAttributes;if((dn.position!==void 0||dn.normal!==void 0||dn.color!==void 0)&&dt.update(q,et,tn),(en||Kt.receiveShadow!==q.receiveShadow)&&(Kt.receiveShadow=q.receiveShadow,We.setValue(F,"receiveShadow",q.receiveShadow)),it.isMeshGouraudMaterial&&it.envMap!==null&&(fn.envMap.value=zt,fn.flipEnvMap.value=zt.isCubeTexture&&zt.isRenderTargetTexture===!1?-1:1),it.isMeshStandardMaterial&&it.envMap===null&&W.environment!==null&&(fn.envMapIntensity.value=W.environmentIntensity),en&&(We.setValue(F,"toneMappingExposure",_.toneMappingExposure),Kt.needsLights&&Ke(fn,Do),mt&&it.fog===!0&&ot.refreshFogUniforms(fn,mt),ot.refreshMaterialUniforms(fn,it,V,j,m.state.transmissionRenderTarget[I.id]),co.upload(F,Pt(Kt),fn,ie)),it.isShaderMaterial&&it.uniformsNeedUpdate===!0&&(co.upload(F,Pt(Kt),fn,ie),it.uniformsNeedUpdate=!1),it.isSpriteMaterial&&We.setValue(F,"center",q.center),We.setValue(F,"modelViewMatrix",q.modelViewMatrix),We.setValue(F,"normalMatrix",q.normalMatrix),We.setValue(F,"modelMatrix",q.matrixWorld),it.isShaderMaterial||it.isRawShaderMaterial){let Oi=it.uniformsGroups;for(let Gi=0,jh=Oi.length;Gi<jh;Gi++){let Xs=Oi[Gi];re.update(Xs,tn),re.bind(Xs,tn)}}return tn}function Ke(I,W){I.ambientLightColor.needsUpdate=W,I.lightProbe.needsUpdate=W,I.directionalLights.needsUpdate=W,I.directionalLightShadows.needsUpdate=W,I.pointLights.needsUpdate=W,I.pointLightShadows.needsUpdate=W,I.spotLights.needsUpdate=W,I.spotLightShadows.needsUpdate=W,I.rectAreaLights.needsUpdate=W,I.hemisphereLights.needsUpdate=W}function vi(I){return I.isMeshLambertMaterial||I.isMeshToonMaterial||I.isMeshPhongMaterial||I.isMeshStandardMaterial||I.isShadowMaterial||I.isShaderMaterial&&I.lights===!0}this.getActiveCubeFace=function(){return b},this.getActiveMipmapLevel=function(){return S},this.getRenderTarget=function(){return E},this.setRenderTargetTextures=function(I,W,et){let it=It.get(I);it.__autoAllocateDepthBuffer=I.resolveDepthBuffer===!1,it.__autoAllocateDepthBuffer===!1&&(it.__useRenderToTexture=!1),It.get(I.texture).__webglTexture=W,It.get(I.depthTexture).__webglTexture=it.__autoAllocateDepthBuffer?void 0:et,it.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(I,W){let et=It.get(I);et.__webglFramebuffer=W,et.__useDefaultFramebuffer=W===void 0};let qs=F.createFramebuffer();this.setRenderTarget=function(I,W=0,et=0){E=I,b=W,S=et;let it=!0,q=null,mt=!1,Et=!1;if(I){let zt=It.get(I);if(zt.__useDefaultFramebuffer!==void 0)Rt.bindFramebuffer(F.FRAMEBUFFER,null),it=!1;else if(zt.__webglFramebuffer===void 0)ie.setupRenderTarget(I);else if(zt.__hasExternalTextures)ie.rebindTextures(I,It.get(I.texture).__webglTexture,It.get(I.depthTexture).__webglTexture);else if(I.depthBuffer){let Zt=I.depthTexture;if(zt.__boundDepthTexture!==Zt){if(Zt!==null&&It.has(Zt)&&(I.width!==Zt.image.width||I.height!==Zt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");ie.setupDepthRenderbuffer(I)}}let ne=I.texture;(ne.isData3DTexture||ne.isDataArrayTexture||ne.isCompressedArrayTexture)&&(Et=!0);let oe=It.get(I).__webglFramebuffer;I.isWebGLCubeRenderTarget?(Array.isArray(oe[W])?q=oe[W][et]:q=oe[W],mt=!0):I.samples>0&&ie.useMultisampledRTT(I)===!1?q=It.get(I).__webglMultisampledFramebuffer:Array.isArray(oe)?q=oe[et]:q=oe,T.copy(I.viewport),C.copy(I.scissor),N=I.scissorTest}else T.copy(ct).multiplyScalar(V).floor(),C.copy(lt).multiplyScalar(V).floor(),N=At;if(et!==0&&(q=qs),Rt.bindFramebuffer(F.FRAMEBUFFER,q)&&it&&Rt.drawBuffers(I,q),Rt.viewport(T),Rt.scissor(C),Rt.setScissorTest(N),mt){let zt=It.get(I.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+W,zt.__webglTexture,et)}else if(Et){let zt=W;for(let ne=0;ne<I.textures.length;ne++){let oe=It.get(I.textures[ne]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+ne,oe.__webglTexture,et,zt)}}else if(I!==null&&et!==0){let zt=It.get(I.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,zt.__webglTexture,et)}w=-1},this.readRenderTargetPixels=function(I,W,et,it,q,mt,Et,Gt=0){if(!(I&&I.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let zt=It.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&Et!==void 0&&(zt=zt[Et]),zt){Rt.bindFramebuffer(F.FRAMEBUFFER,zt);try{let ne=I.textures[Gt],oe=ne.format,Zt=ne.type;if(!Ct.textureFormatReadable(oe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ct.textureTypeReadable(Zt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}W>=0&&W<=I.width-it&&et>=0&&et<=I.height-q&&(I.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+Gt),F.readPixels(W,et,it,q,Ht.convert(oe),Ht.convert(Zt),mt))}finally{let ne=E!==null?It.get(E).__webglFramebuffer:null;Rt.bindFramebuffer(F.FRAMEBUFFER,ne)}}},this.readRenderTargetPixelsAsync=async function(I,W,et,it,q,mt,Et,Gt=0){if(!(I&&I.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let zt=It.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&Et!==void 0&&(zt=zt[Et]),zt)if(W>=0&&W<=I.width-it&&et>=0&&et<=I.height-q){Rt.bindFramebuffer(F.FRAMEBUFFER,zt);let ne=I.textures[Gt],oe=ne.format,Zt=ne.type;if(!Ct.textureFormatReadable(oe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ct.textureTypeReadable(Zt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let xe=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,xe),F.bufferData(F.PIXEL_PACK_BUFFER,mt.byteLength,F.STREAM_READ),I.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+Gt),F.readPixels(W,et,it,q,Ht.convert(oe),Ht.convert(Zt),0);let Pe=E!==null?It.get(E).__webglFramebuffer:null;Rt.bindFramebuffer(F.FRAMEBUFFER,Pe);let Ze=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await Bp(F,Ze,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,xe),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,mt),F.deleteBuffer(xe),F.deleteSync(Ze),mt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(I,W=null,et=0){let it=Math.pow(2,-et),q=Math.floor(I.image.width*it),mt=Math.floor(I.image.height*it),Et=W!==null?W.x:0,Gt=W!==null?W.y:0;ie.setTexture2D(I,0),F.copyTexSubImage2D(F.TEXTURE_2D,et,0,0,Et,Gt,q,mt),Rt.unbindTexture()};let xg=F.createFramebuffer(),yg=F.createFramebuffer();this.copyTextureToTexture=function(I,W,et=null,it=null,q=0,mt=null){mt===null&&(q!==0?(Zr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),mt=q,q=0):mt=0);let Et,Gt,zt,ne,oe,Zt,xe,Pe,Ze,ze=I.isCompressedTexture?I.mipmaps[mt]:I.image;if(et!==null)Et=et.max.x-et.min.x,Gt=et.max.y-et.min.y,zt=et.isBox3?et.max.z-et.min.z:1,ne=et.min.x,oe=et.min.y,Zt=et.isBox3?et.min.z:0;else{let dn=Math.pow(2,-q);Et=Math.floor(ze.width*dn),Gt=Math.floor(ze.height*dn),I.isDataArrayTexture?zt=ze.depth:I.isData3DTexture?zt=Math.floor(ze.depth*dn):zt=1,ne=0,oe=0,Zt=0}it!==null?(xe=it.x,Pe=it.y,Ze=it.z):(xe=0,Pe=0,Ze=0);let ke=Ht.convert(W.format),Kt=Ht.convert(W.type),Ge;W.isData3DTexture?(ie.setTexture3D(W,0),Ge=F.TEXTURE_3D):W.isDataArrayTexture||W.isCompressedArrayTexture?(ie.setTexture2DArray(W,0),Ge=F.TEXTURE_2D_ARRAY):(ie.setTexture2D(W,0),Ge=F.TEXTURE_2D),F.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,W.flipY),F.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,W.premultiplyAlpha),F.pixelStorei(F.UNPACK_ALIGNMENT,W.unpackAlignment);let be=F.getParameter(F.UNPACK_ROW_LENGTH),tn=F.getParameter(F.UNPACK_IMAGE_HEIGHT),Dr=F.getParameter(F.UNPACK_SKIP_PIXELS),en=F.getParameter(F.UNPACK_SKIP_ROWS),Do=F.getParameter(F.UNPACK_SKIP_IMAGES);F.pixelStorei(F.UNPACK_ROW_LENGTH,ze.width),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,ze.height),F.pixelStorei(F.UNPACK_SKIP_PIXELS,ne),F.pixelStorei(F.UNPACK_SKIP_ROWS,oe),F.pixelStorei(F.UNPACK_SKIP_IMAGES,Zt);let We=I.isDataArrayTexture||I.isData3DTexture,fn=W.isDataArrayTexture||W.isData3DTexture;if(I.isDepthTexture){let dn=It.get(I),Oi=It.get(W),Gi=It.get(dn.__renderTarget),jh=It.get(Oi.__renderTarget);Rt.bindFramebuffer(F.READ_FRAMEBUFFER,Gi.__webglFramebuffer),Rt.bindFramebuffer(F.DRAW_FRAMEBUFFER,jh.__webglFramebuffer);for(let Xs=0;Xs<zt;Xs++)We&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,It.get(I).__webglTexture,q,Zt+Xs),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,It.get(W).__webglTexture,mt,Ze+Xs)),F.blitFramebuffer(ne,oe,Et,Gt,xe,Pe,Et,Gt,F.DEPTH_BUFFER_BIT,F.NEAREST);Rt.bindFramebuffer(F.READ_FRAMEBUFFER,null),Rt.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(q!==0||I.isRenderTargetTexture||It.has(I)){let dn=It.get(I),Oi=It.get(W);Rt.bindFramebuffer(F.READ_FRAMEBUFFER,xg),Rt.bindFramebuffer(F.DRAW_FRAMEBUFFER,yg);for(let Gi=0;Gi<zt;Gi++)We?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,dn.__webglTexture,q,Zt+Gi):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,dn.__webglTexture,q),fn?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Oi.__webglTexture,mt,Ze+Gi):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Oi.__webglTexture,mt),q!==0?F.blitFramebuffer(ne,oe,Et,Gt,xe,Pe,Et,Gt,F.COLOR_BUFFER_BIT,F.NEAREST):fn?F.copyTexSubImage3D(Ge,mt,xe,Pe,Ze+Gi,ne,oe,Et,Gt):F.copyTexSubImage2D(Ge,mt,xe,Pe,ne,oe,Et,Gt);Rt.bindFramebuffer(F.READ_FRAMEBUFFER,null),Rt.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else fn?I.isDataTexture||I.isData3DTexture?F.texSubImage3D(Ge,mt,xe,Pe,Ze,Et,Gt,zt,ke,Kt,ze.data):W.isCompressedArrayTexture?F.compressedTexSubImage3D(Ge,mt,xe,Pe,Ze,Et,Gt,zt,ke,ze.data):F.texSubImage3D(Ge,mt,xe,Pe,Ze,Et,Gt,zt,ke,Kt,ze):I.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,mt,xe,Pe,Et,Gt,ke,Kt,ze.data):I.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,mt,xe,Pe,ze.width,ze.height,ke,ze.data):F.texSubImage2D(F.TEXTURE_2D,mt,xe,Pe,Et,Gt,ke,Kt,ze);F.pixelStorei(F.UNPACK_ROW_LENGTH,be),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,tn),F.pixelStorei(F.UNPACK_SKIP_PIXELS,Dr),F.pixelStorei(F.UNPACK_SKIP_ROWS,en),F.pixelStorei(F.UNPACK_SKIP_IMAGES,Do),mt===0&&W.generateMipmaps&&F.generateMipmap(Ge),Rt.unbindTexture()},this.initRenderTarget=function(I){It.get(I).__webglFramebuffer===void 0&&ie.setupRenderTarget(I)},this.initTexture=function(I){I.isCubeTexture?ie.setTextureCube(I,0):I.isData3DTexture?ie.setTexture3D(I,0):I.isDataArrayTexture||I.isCompressedArrayTexture?ie.setTexture2DArray(I,0):ie.setTexture2D(I,0),Rt.unbindTexture()},this.resetState=function(){b=0,S=0,E=null,Rt.reset(),wt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Xi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=_e._getDrawingBufferColorSpace(t),e.unpackColorSpace=_e._getUnpackColorSpace()}};var k2=[{name:"Harbour",path:0,from:101,to:232,film:.86,jets:[[142,-1,14.4,5.6],[148,1,14.2,5.7],[188,-1,19.5,6.5],[194,1,19,6.1]],pools:[[121,-7,13,3,.12,.57],[142,-2.1,14,6.1,.19,.84],[149,4.4,10,3.9,-.07,.62],[166,-8.7,22,1.5,-.03,.5],[191,3.4,16,6.7,-.31,.79],[194,-4.1,12,4.8,.05,.68],[216,8.2,10,2.5,-.1,.45]]},{name:"Lighthouse",path:0,from:397,to:601,film:.62,sea:!0,jets:[[434,-1,12.8,4.2],[439,-1,16.7,5.4],[444,-1,10.8,3.8],[560,-1,14.6,5.8],[572,-1,13.4,4.2]],pools:[[421,-7.1,17,3.8,.13,.61],[442,-3.3,15,6.6,.17,.98],[430,-8.4,15,2,-.04,.56],[560,-4.7,14,5.3,-.17,.78],[550,5.4,10,3,-.1,.46],[577,-8,11,2.2,.1,.48]]},{name:"Quarry run-off",path:0,from:1088,to:1234,film:.48,pools:[[1118,7.4,25,3.1,.04,.72],[1157,4.4,14,4.7,.18,.96],[1177,8.8,22,1.7,.04,.69],[1204,-3.4,13,3.6,-.3,.71]]},{name:"Gravel pools",path:1,from:246,to:414,film:.53,pools:[[270,-2.7,16,2.1,.06,.7],[309,.64,14,3.9,-.088,.91],[338,3.3,18,1.8,.062,.56],[380,-2.1,24,2.5,-.114,.85]]},{name:"Galleria",path:0,from:3324,to:3506,film:.79,tunnel:!0,pools:[[3352,6.7,20,3.8,.11,.73],[3387,4.2,27,4.9,-.14,.65],[3424,-2.6,11,6,.32,.87],[3447,-7.9,22,2,-.02,.71],[3474,2.7,19,2.2,.22,.55]]},{name:"Spillway",path:2,from:131,to:307,film:1,jets:[[168,1,7.6,3.8],[185,1,9.5,4.3],[223,1,7.7,4.1]],pools:[[153,3,15,1.86,.07,.72],[172,.61,12,4.1,-.08,.97],[190,-2.8,15,2.1,.01,.8],[225,1.62,20,3.1,.063,.93],[252,3,19,1.7,.04,.67],[283,-1.9,12,2.8,.1,.72]]},{name:"La Cascata",path:0,from:4595,to:4865,film:.94,falls:!0,jets:[[4732,1,14.1,4.4],[4739,1,19.7,5.1],[4745,1,12.3,4],[4766,1,16.2,4.3],[4770,1,11,3.4]],pools:[[4624,7.6,18,3.2,.03,.68],[4659,-6.7,20,3.8,-.04,.76],[4681,-2.8,17,3.9,.21,.91],[4717,6.3,20,3.84,-.11,.72],[4738,1.8,17,7.6,-.23,1],[4744,-5.6,16,3.9,.04,.9],[4768,4.6,14,5.8,.17,.98],[4787,9,25,1.5,-.04,.49],[4810,-3.6,15,5.1,.16,.91],[4837,3.8,14,4.4,-.1,.69]]},{name:"Sol Viaduct",path:0,from:5847,to:6115,film:.89,sea:!0,jets:[[5892,-1,13,5.7],[5896,-1,21,6.6],[5900,-1,17,5],[5979,1,15.8,6.3],[5985,1,12.3,5.1],[6052,-1,19.6,7.8],[6058,1,19.6,7.8]],pools:[[5876,-8.2,22,2,.06,.51],[5896,-3.2,13,6.92,.32,.87],[5910,4.3,16,4,.16,.76],[5940,-6.4,19,3.6,-.04,.84],[5983,3.6,17,6.1,-.15,.98],[6004,8.5,16,2,.03,.65],[6037,-7,22,3.3,.083,.62],[6057,-1.8,12,7.1,-.1,1],[6060,5.2,15,4.3,-.12,.84],[6090,3.4,12,2.1,.16,.49]]},{name:"Marina esses",path:0,from:6542,to:6838,film:.72,jets:[[6602,-1,12,4.9],[6679,1,12.1,5.6],[6774,-1,13.4,5.6]],pools:[[6578,-5.3,21,2.4,.08,.59],[6605,-1.7,13,4,.21,.86],[6645,4.4,19,3.9,-.17,.92],[6682,2.1,12,4.7,-.11,.86],[6710,6.4,22,1.6,.02,.61],[6750,-4.6,22,3.4,.081,.97],[6775,-1.23,10,4.4,.16,.77],[6811,5.8,16,1.8,-.07,.64]]}],{max:Tn,min:va,abs:vm,floor:ym}=Math,us=s=>s<=0?0:s>=1?1:s*s*(3-2*s);function _a(s,t){let e=Math.imul(s,1597334677)^Math.imul(t,3812015801);return e=Math.imul(e^e>>>16,2146121005),((e^e>>>15)>>>0)/4294967296}function _f(s,t){let e=ym(s),i=ym(t),n=us(s-e),r=us(t-i);return(1-r)*((1-n)*_a(e,i)+n*_a(e+1,i))+r*((1-n)*_a(e,i+1)+n*_a(e+1,i+1))}function O2(s,t){let e=s.path?96:192,i=8,n=4,r=(s.to-s.from)*n+1;if(t instanceof Uint8Array&&t.length===e*r*2)return{data:t,width:e,height:r,across:i,lengthwise:n};let o=new Uint8Array(e*r*2);for(let a=0;a<r;a++){let c=s.from+a/n,l=us(va(c-s.from,s.to-c)/18);if(!l)continue;let h=[];for(let[u,f,d,p,x,g]of s.pools){let m=c-u;vm(m)<d*1.67&&h.push([f+m*x,1/(p*p),m*m/(d*d),g])}for(let u=0,f=a*e*2;u<e;u++,f+=2){let d=(u-(e-1)*.5)/i,p=_f(d*.39,c*.192)-.5,x=_f(d*1.67,c*1.23)-.5,g=.48*p+.21*x+.077*(_a(u,a)-.5),m=0,y=0;for(let M=0;M<h.length;M++){let b=h[M],S=(d-b[0])**2*b[1]+b[2]+g;m=Tn(m,b[3]*us((1.02-S)*2.81)*(1-.31*Tn(0,S))),y=Tn(y,us((2.36-S)*.71))}let A=_f(d*.151+82,c*.067),_=us(.25+A*.98+g*1.22)*s.film;o[f]=Math.round(255*l*Tn(_*(.72+.28*y),y*(.89+.21*p))),o[f+1]=Math.round(255*m*l)}}return{data:o,width:e,height:r,across:i,lengthwise:n}}function _m(s,t){let e=0;for(let i of s){let n=i.wetZones=[],r=[];for(let o of k2)if(o.path===i.id){o.tile??=O2(o,t?.[e]),e++,n.push(o);for(let a=o.from-3;a<=o.to+3;a++)r[a]=o}i.wetAt=o=>i.gap?.voidAt(o)?void 0:r[Math.floor(o)]}}function fr(s,t,e,i,n=0){if(!s||t<=s.from||t>=s.to){i[n]=i[n+1]=0;return}let{width:r,across:o,lengthwise:a,data:c}=s.tile,l=e*o+(r-1)*.5,h=(t-s.from)*a;if(l<0||l>=r-1){i[n]=i[n+1]=0;return}let u=l|0,f=h|0,d=l-u,p=h-f,x=(u+f*r)*2,g=x+2*r;for(let m=0;m<2;m++,x++,g++)i[n+m]=((1-p)*(c[x]+(c[x+2]-c[x])*d)+p*(c[g]+(c[g+2]-c[g])*d))/255}function Aa(s){s.water.fill(0),s.trails.fill(0),s.wet=s.pool=s.hydro=s.wake=s.splashDelay=s.lastDepth=s.waterBias=s.hiss=0,s.strike=null,s.lead=0}function Am(s,t,e,i){if(s.flight)return Aa(s),!1;let n=s.track,r=t.wetAt(n.s),o=s.water;if(!r&&!s.wet&&!s.wake&&!s.splashDelay)return!1;let a=0,c=0;if(r){let k=s.yaw-n.yaw,z=Math.sin(k),j=Math.cos(k),V=1/Tn(.55,1-n.k*n.lat);for(let O=0;O<4;O++){let G=(O%2?1:-1)*s.spec.track,ct=s.spec.axles[O>>1],lt=n.s+(-ct*j-G*z)*V,At=n.lat+G*j-ct*z;fr(t.gap?.voidAt(lt)?null:r,lt,At,o,2*O),a+=o[2*O]*.25,c+=o[2*O+1]*.25}}else(s.wet||s.pool)&&o.fill(0);s.wet=a,s.pool=c;let l=us((e-10)/56);s.hydro=a*(.058+.048*l)+c*(.069+.16*l);let h=s.trails,u=i*(1.48+.007*e);for(let k=0;k<4;k++)h[k]=Tn(0,h[k]-u,o[2*k+1],o[2*k]*.125);s.wake=Tn(0,s.wake-i*1.71,c,a*.27);let f=s.v<0,d=f?1:0,p=d*4,x=o[p+1],g=o[p+3],m=Tn(x,g),y=Math.sin(s.dir-s.yaw)*(f?-1:1),A=va(1,vm(y)*2.65),_=.062*(o[0]+o[4])+.49*(o[1]+o[5])+.52*x,M=.062*(o[2]+o[6])+.49*(o[3]+o[7])+.52*g;s.waterBias=Tn(-1,va(1,(M-_)/(.05+_+M)+y*.58)),s.hiss=va(.94,(.14*a+.4*c+.17*m+.12*s.wake)*(1+.41*A)*us((e-1)/40)),s.splashDelay=Tn(0,s.splashDelay-i),s.lead!==d&&(s.lead=d,s.lastDepth=0);let b=s.splashDelay===0&&e>4&&m>.31&&s.lastDepth<=.31;if(s.lastDepth=m,!b)return!1;s.splashDelay=.31;let S=(g-x)/Tn(.001,x+g),E=va(1,(.15+.85*us((e-3)/58))*(.19+.81*Math.sqrt(m))*(1+.33*A)),w=s.spec.track*S,v=s.spec.axles[d],T=Math.sin(s.yaw),C=Math.cos(s.yaw),N=C*w-T*v,L=T*w+C*v;return s.strike={x:s.x+N,y:s.y+n.grade*(N*n.tx+L*n.tz)+n.bank*(L*n.tx-N*n.tz),z:s.z+L,yaw:s.yaw,dir:s.dir,v:s.v,slip:y,side:S,left:x,right:g,axle:d,strength:E,depth:m,path:n.path,s:n.s,gx:n.grade*n.tx-n.bank*n.tz,gz:n.grade*n.tz+n.bank*n.tx},!0}var jc=s=>s<=0?0:s>=1?1:s*s*(3-2*s);function Mm(s,t){let e=(i,n,r,o,a,c,l,h)=>{let u=Math.round(r/i.ds),f=i.get(u).s,d=Math.ceil(o/i.ds),p=Math.ceil(c/i.ds);for(let g=-d;g<=p;g++){let m=i.get(u+g),y=g<0?1+g/d:g/p;m.y+=a*(g<0?y*y:1-jc(y)),m.bank*=jc((Math.abs(g*i.ds)-5)/23)}for(let g=u-d;g<=u+p;g++)i.get(g).grade=(i.get(g+1).y-i.get(g-1).y)/(2*i.ds);let x=i.get(u);return x.grade=(x.y-i.get(u-1).y)/i.ds,{name:n,first:u,lip:f,start:f-d*i.ds,end:f+p*i.ds,speed:l/3.6,downforce:h,runup:f-o-90}};s.crests=[],t.crests=[e(t,"Gravel Kick",176,28,1.68,62,78,.0059)];for(let i of s.list){if(i.s<3870||i.s>4280)continue;let n=jc((i.s-3870)/83)*jc((4280-i.s)/98);i.bank-=Math.max(-1,Math.min(1,i.k*86))*.091*n;let r=n*(1.3+1.35*Math.sin((i.s-3870)*Math.PI/180)**2);i.wall-=r,i.w-=r}}function On(s,t){if(s.crests){for(let e of s.crests)if(t>=e.runup&&t<=e.end+20)return e}}var fs=[{s:3288,x:-4.4},{s:3402,x:4.4},{s:3515,x:-4.4}],ds=2.65;function wm(s,t,e,i){if(!(t.finish||t.v<7||i.path||e.path||i.s<3288||i.s>3518||i.s<=e.s))for(let n=0;n<fs.length;n++){let r=fs[n];if(e.s>=r.s||i.s<r.s)continue;let o=e.lat+(i.lat-e.lat)*(r.s-e.s)/(i.s-e.s);if(Math.abs(o-r.x)>ds)continue;let a=1<<n+3*(t.lap-1);if(t.gateMask&a)return;t.gateMask=(t.gateMask||0)|a;let c=(t.gateMask>>3*(t.lap-1)&7)===7,l=Math.min(1-t.nitro,c?.22:.09);t.nitro+=l,s.signal("charge",t,{station:r.s,rank:c?3:n+1,strength:l,side:+c})}}var{abs:Zi,min:dr,max:cn,sin:gn,cos:ps,sqrt:Kc,atan2:Em,sign:Cm}=Math,Af=9.81,gi=(s,t,e)=>dr(e,cn(t,s)),ji=(s,t,e)=>s+(t-s)*e;function $c(s,t,e){let i=t.s-s.s,n=(e-s.s)/i;return ji(s.y,t.y,n*n*(3-2*n))+i*n*(1-n)*((1-n)*s.grade-n*t.grade)}function Li(s,t){if(s.gaps){for(let e of s.gaps)if(t>=e.warning-4&&t<=e.end+165)return e}}function Dm(s,t){let e=Ma(s,"Cape Verde",451,76,.62,133,0,0,1504732),i=Ma(s,"Falcon Rise",2266,84,.69,129,84,-3.2,16742719),n=Ma(s,"Cliff Drop",5480,110,.73,148,0,3.5,16758321),r=bm(s,"Sol Viaduct",6009,21,.106,.8,160,.054),o=bm(s,"Marina Vista",6450,22.75,.119,.94,165,.078),a=Ma(s,"Harbour Flyover",7358,130,.76,161,0,0,2880767);return s.gaps=[e,i,n,r,o,a],s.gap={...r,voidAt:(c,l=0)=>s.gaps.some(h=>h.voidAt(c,l))},t.gap=Ma(t,"High Reservoir",556,98,.72,144,77,1.5,12227071),t.gaps=[t.gap],s.gap}function Ma(s,t,e,i,n,r,o,a,c){let{ds:l,list:h}=s,u=Math.round(e/l),f=u+Math.round(i/l),d=h[u].s,p=h[f].s,x=32,g=Math.min(Math.floor(108/l),h.length-f-4),m=h[u-x],y=h[f+g],A=d-m.s,_=h[u].y+A*n*.37,M=_-1,b=-.19,S={s:d-6,y:_-6*n,grade:n},E={s:p+22,y:M+22*b,grade:b};for(let T=u-x+1;T<f+g;T++){let C=h[T],N=C.s;N<S.s?C.y=$c(m,S,N):T<=u?C.y=_+(N-d)*n:T<f?C.y=ji(_,M,(N-d)/(p-d)):C.y=N<E.s?M+b*(N-p):$c(E,y,N);let L=gi(cn(d-14-N,N-p-34)/36,0,1);C.bank*=L*L*(3-2*L)}for(let T=u-x;T<=f+g;T++)h[T].grade=T===u?n:T===f?b:(h[T+1].y-h[T-1].y)/(2*l);let w=(T,C=0)=>T>d-C&&T<p+C,v={s:d+(p-d)*.56,x:a,y:_+(p-d+18)*n*.25+.45,r:6.65};return Object.freeze({vault:!0,custom:!0,name:t,first:u,last:f,lip:d,end:p,slope:n,launchY:_,receiveY:M,voidAt:w,gate:v,tint:c,start:m.s,runup:d-202,warning:d-222,advice:r,pace:r/3.6+6,sea:o,padStart:d-110,padEnd:d-62,padWidth:s.id?3.74:6.32,catcher:2.04,catchLength:dr(83,y.s-p)})}function bm(s,t,e,i,n,r,o,a){let c=e!==6009,l=c?86:142,{ds:h,list:u}=s,f=Math.round(e/h),d=f+Math.round(i/h),p=u[f].s,x=u[d].s,g=u[f].y+1.02,m=g+r,y=u[f-20],A=u[d+l],_={s:p-6,y:g-n*6,grade:n},M=c?66:96,b={s:x+M,y:m+M*a,grade:a};for(let E=f-19;E<d+l;E++){let w=u[E],v=w.s;v<_.s?w.y=$c(y,_,v):E<=f?w.y=g+(v-p)*n:E<d?w.y=ji(g,m,(v-p)/(x-p)):v<=b.s?w.y=m+(v-x)*b.grade:w.y=$c(b,A,v);let T=gi(cn(p-6-v,v-x-8)/24,0,1);w.bank*=T*T*(3-2*T)}for(let E=f-20;E<=d+l;E++)u[E].grade=E===f?n:E===d?b.grade:(u[E+1].y-u[E-1].y)/(2*h);return Object.freeze({name:t,custom:c,first:f,last:d,lip:p,end:x,slope:n,launchY:g,receiveY:m,voidAt:(E,w=0)=>E>p-w&&E<x+w,runup:p-202,warning:p-222,advice:o,pace:o/3.6+2.6,sea:s.id?g-15:0,padStart:p-96,padEnd:p-48,padWidth:s.id?2.55:3.62,catcher:2.04,catchLength:98})}function wa(s){if(s.flight)return s.flight;let t=s.track,e=s.yaw-t.yaw,i=gn(e),n=ps(e);return{grade:t.grade*n+t.bank*i,bank:t.bank*n-t.grade*i}}function Mf(s,t,e,i,n,r){let o=s.course.roads[i.path],a=r||Li(o,i.s),c=!r&&e.s>=a.end?-1:1,l=c===1?a.lip:a.end,h=o.sample(l),u=i.s-e.s,f=u?gi((l-e.s)/u,0,1):1,d=ji(e.lat,i.lat,f),p=h.grade*ps(t.dir-h.yaw)+h.bank*gn(t.dir-h.yaw),x=t.v,g=x/Kc(1+p*p);t.x=h.x-h.tz*d,t.z=h.z+h.tx*d,t.y=h.y+h.bank*d,t.track=o.project(t.x,t.z,l);let m=o.id?o.base(l):l;t.total+=m-t.s,t.s=m,t.v=g;let y=wa(t);t.flight={age:0,vy:g*p,grade:y.grade,bank:y.bank,direction:c,origin:t.total,edge:l,spin:gi(t.turn,-.38,.38),speed:Zi(x),fall:!1,water:!1},Aa(t),t.draft=t.off=0,t.boost=t.lever=!1,t.kerb=t.frontLift=t.rearLift=t.skid=t.burn=t.touch=t.slipTime=t.drift=t.turn=t.rebound=0,t.landing=null,s.signal("takeoff",t,{speed:Zi(x),station:l}),wf(s,t,n*(1-f))}function Jc(s,t,e,i){e.fall=!0;let n=Li(s.course.roads[t.track.path],e.edge);if(n.custom&&!i&&(t.v=gi(t.v,-10,10)),i){let r=e.direction>0?n.receiveY:n.launchY;if(t.y<r-3.12){n.vault&&(t.v=gi(t.v,-5,5)),t.total=e.origin;return}e.recoil=-Cm(t.v)*dr(6,Zi(t.v)*.17),t.v=Zi(e.recoil),e.vy=dr(e.vy,-2.1),e.spin+=gi(t.track.lat*.04,-.27,.27),s.signal("lipHit",t,{strength:e.speed})}t.total=e.origin}function Sm(s,t,e,i,n,r,o){let a=Math.abs(gn(t.dir-i.yaw)),c=Math.abs(gn(t.yaw-t.dir)),l=gi((n-1.5)/7+.62*c,0,1);t.flight=null,t.y=i.surface,t.landing={age:o,s:r,rate:n,severity:l,tilt:gi(e.grade-i.grade,-.14,.08),side:gi(e.bank-i.bank,-.08,.08)},Li(s.course.roads[i.path],e.edge)?.vault&&e.direction===1&&(t.v=ji(t.v,e.speed,.62)),t.v*=1-dr(.29,.007+.045*l**2+.16*c+.11*a**2),t.slip=Em(gn(t.yaw-t.dir),ps(t.yaw-t.dir)),t.turn=0,t.pitch=0,t.steer*=.28,t.finish||(t.stats.jumps++,t.stats.air-=o,e.direction>0&&Zi(i.lat)<i.w*.44&&a<.12&&c<.12&&(t.nitro=dr(1,t.nitro+.14),t.landing.clean=!0)),s.signal("land",t,{strength:n,speed:Zi(t.v),air:e.age,station:r}),s.wall(t)}function F2(s,t){let e=s.advice/3.6,i=s.end-s.lip+6+gi((t-e)*.94,0,27),n=cn(t,e*.94);return cn(Af,2*n*n*s.slope/((1+s.slope*s.slope)*i))}var Tm=s=>Em(gn(s),ps(s));function z2(s,t,e,i){let n=s.flight,r=e.yaw,o=Tm(s.dir-r),a=s.steer*gi(n.age*3,0,1),c=gi(o,-.2,.2),l=e.lat+gn(c)*s.v*i,h=e.s+ps(c)*s.v*i,u=t.sample(h,l),f=ji(o,a*.15,1-Math.exp(-1.84*i));s.x=u.x,s.z=u.z,s.dir=u.yaw+f,s.yaw+=Tm(s.dir-s.yaw)*(1-Math.exp(-5.4*i))}function wf(s,t,e){let i=t.flight,n=s.course.roads[t.track.path],r=Li(n,i.edge),o=!r&&On(n,i.edge),a=r?.vault&&i.direction===1,c=a?F2(r,i.speed):o?Af+o.downforce*i.speed*i.speed:Af;if(r&&(i.distress||i.fall||(a?t.track.s<r.end&&t.y<r.receiveY-.23:t.y<r.launchY-.23))&&(i.distress=(i.distress||0)+e),i.water){i.since+=e,t.y=cn(r.sea-2.1,t.y-e*3.8),i.since>=1.03&&s.resetCar(t);return}let l=t.track,h=t.x,u=t.z,f=t.y,d=i.vy;i.age+=e,t.finish||(t.stats.air+=e),i.fall&&!i.recoil&&(t.v/=1+.005*Zi(t.v)*e);let p=i.recoil??t.v;a&&!i.fall?z2(t,n,l,e):(t.x+=gn(t.dir)*p*e,t.z-=ps(t.dir)*p*e),t.y+=i.vy*e-.5*c*e*e,i.vy-=c*e,t.yaw+=i.spin*e,i.spin*=Math.exp(-e*2.7),t.pitch*=Math.exp(-e*6),t.roll*=Math.exp(-e*3.5),t.rpm=ji(t.rpm,.28+.69*t.gas,1-Math.exp(-e*4));let x=gi(i.vy/cn(12,Zi(t.v)),a?-.44:-.26,a?.64:.16)*Cm(t.v||1);i.grade=ji(i.grade,i.fall?-.54:x,1-Math.exp(-e*(i.fall?3.7:9))),i.bank=ji(i.bank,i.fall?.18*gn(i.age*4+t.idx):a?-.155*t.steer:.031*i.spin,1-Math.exp(-e*3));let g=n.project(t.x,t.z,l.s);if(t.s=s.course.toMain(g),t.track=g,o){if(t.total=i.origin+t.s-(n.id?n.base(i.edge):i.edge),t.y<=g.surface&&e>0){let m=d-(g.surface-l.surface)/e,y=gi((m+Kc(cn(0,m*m+2*c*(f-l.surface))))/c,0,e);i.age-=e-y,Sm(s,t,i,g,cn(0,c*y-m),ji(l.s,g.s,y/e),e-y)}else s.wall(t);return}if(!i.fall){let m=i.direction,y=m>0?r.end:r.lip,A=m*(g.s-l.s),_=m*(y-g.s);t.total=i.origin+t.s-(n.id?n.base(i.edge):i.edge);let M=Zi(g.lat),b=t.yaw-g.yaw,S=.48*(t.spec.width*Zi(ps(b))+t.spec.len*Zi(gn(b))),E=.5*(t.spec.len*Zi(ps(b))+t.spec.width*Zi(gn(b)));if(a&&l.s<r.gate.s&&g.s>=r.gate.s&&!t.finish){let w=r.gate,v=(w.s-l.s)/A;if(Math.hypot(ji(l.lat,g.lat,v)-w.x,ji(f,t.y,v)+.7-w.y)<w.r-.65){let C=dr(.28,1-t.nitro);t.nitro+=C,s.signal("ring",t,{station:w.s,strength:C,air:i.age})}}if(A<0||i.age>(a?6:3)||M>g.wall+S+.6||r.custom&&M+S>g.wall&&(!a||_>0))Jc(s,t,i,!1);else if(_>0&&_<=E&&A>1e-6){let w=_*e/A,v=Zi(g.lat+(g.lat-l.lat)*_/A),T=t.y+i.vy*w-.5*c*w*w<(m>0?r.receiveY:r.launchY);v<g.wall+S+.6&&(T||v+S>g.wall+.12)&&Jc(s,t,i,!0)}else if(_<=0){let w=A>1e-7?gi(1+_/A,0,1):0,v=w>0?m>0?r.receiveY:r.launchY:l.surface,T=f+d*e*w-.5*c*(e*w)**2;if(T<v-1e-5||w>0&&M>g.wall)Jc(s,t,i,M<g.wall+S+.6&&w>0);else if(t.y<=g.surface){let C=(g.surface-v)/cn(1e-8,e*(1-w)),N=d-c*e*w-C,L=gi((N+Kc(cn(0,N*N+2*c*(T-v))))/c,0,e*(1-w)),k=w*e+L,z=n.project(ji(h,t.x,k/e),ji(u,t.z,k/e),g.s);i.age-=e-k,Sm(s,t,i,g,cn(0,c*k-d+C),z.s,e-k);return}else M+S>g.wall&&s.wall(t)}}if(t.y<=r.sea){i.fall||Jc(s,t,i,!1);let m=gi((d+Kc(cn(0,d*d+2*c*(f-r.sea))))/c,0,e);i.water=!0,i.since=e-m,t.y=r.sea,t.x=h+gn(t.dir)*p*m,t.z=u-ps(t.dir)*p*m,i.vy=d-c*m,t.finish||(t.stats.air-=e-m),t.seaHit={time:s.time-i.since,x:t.x,y:t.y,z:t.z,dir:t.dir,speed:p,drop:-i.vy},t.v=0,t.rpm=.1,t.gas=t.brake=0,t.finish||t.stats.misses++,s.signal("sea",t,{strength:-i.vy,...t.seaHit})}}var ft=(s,t,e)=>Math.max(t,Math.min(e,s)),Q=(s,t,e)=>s+(t-s)*e,we=s=>ft(s,0,1),K=(s,t,e)=>{let i=we((e-s)/(t-s));return i*i*(3-2*i)},uo=(s,t)=>(s%t+t)%t,Ce=s=>uo(s+Math.PI,Math.PI*2)-Math.PI,Fe=(s,t,e,i)=>Q(s,t,1-Math.exp(-e*i)),Le=(s=1)=>()=>{s=s+1831565813|0;let t=Math.imul(s^s>>>15,1|s);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296},B2=[[0,500,12],[0,235,12],[34,100,15],[121,-47,23],[150,-174,36],[95,-292,43],[35,-442,49],[82,-596,51],[230,-678,53],[410,-685,57],[544,-803,67],[629,-952,82],[777,-1022,97],[858,-989,106],[874,-904,111],[821,-819,117],[753,-732,130],[778,-664,136],[885,-644,142],[1162,-698,162],[1324,-631,172],[1398,-517,169],[1402,-285,153],[1452,-173,138],[1618,-108,118],[1746,-134,112],[1833,-82,112],[1842,50,105],[1765,180,90],[1634,222,76],[1502,207,64],[1412,266,56],[1389,409,54],[1443,534,58],[1582,659,65],[1590,737,61],[1540,795,55],[1402,775,46],[1214,671,29],[1087,677,23],[1e3,782,17],[908,1050,13],[795,1125,15],[605,1120,20],[344,1037,24],[180,1006,20],[58,940,15],[0,800,12]];function V2(s,t,e){let i=(h,u,f,d)=>{let p=we((h-u)/(f-u)),x=Math.PI*p;return 3.08*d*Math.sin(x)**3*Math.cos(x)},n=[0],r=[];for(let h=0;h<s.length;h++){let u=s[h],f=s[Math.max(h-1,0)],d=s[Math.min(h+1,s.length-1)],p=d.x-f.x,x=d.z-f.z,g=u.s,m=i(g,2612,2892,10.6),y=i(g,6518,6868,-13.2),A=(m+y)/Math.hypot(p,x),_=Math.sin(Math.PI*we((g-2612)/280))**4,M={x:u.x-x*A,z:u.z+p*A,y:u.y+2.7*_};h&&(n[h]=n[h-1]+Math.hypot(M.x-r[h-1].x,M.z-r[h-1].z)),r.push(M)}let o=n.at(-1),a=Math.ceil(o/1.75),c=o/a;for(let h=0;h<t.length;h++){let u=t[h]/e,f=Math.floor(u);t[h]=Q(n[f],n[f+1],u-f)}let l=[];for(let h=0,u=0,f=0;h<=a;h++){let d=h*c;for(;u+1<n.length-1&&n[u+1]<d;)u++;for(;f<t.length-1&&t[f+1]<d;)f++;let p=r[u],x=r[u+1],g=(d-n[u])/(n[u+1]-n[u]);l.push({s:d,section:f,x:Q(p.x,x.x,g),y:Q(p.y,x.y,g),z:Q(p.z,x.z,g)})}return{list:l,L:o,N:a,ds:c}}function Rm(s,t=!1,e=0){let i=new ir(s.map(([b,S,E])=>new B(b,0,S)),t,"centripetal"),n=s.length-(t?0:1),r=n*240;i.arcLengthDivisions=r;let o=i.getLengths(r),a=s.map((b,S)=>o[S*240]),c=o[r],l=Math.ceil(c/1.75),h=c/l,u=[],f=b=>t?uo(b,s.length):ft(b,0,s.length-1),d=b=>t?a[f(b)]+Math.floor(b/s.length)*c:a[f(b)],p=b=>s[f(b)][2];function x(b){return(p(b+1)-p(b-1))/(d(b+1)-d(b-1))}let g=0;for(let b=0;b<=l;b++){let S=b*h;for(;g<n-1&&S>d(g+1);)g++;let E=g,w=d(E+1)-d(E),v=(S-d(E))/w,T=Q(p(E),p(E+1),v*v*(3-2*v))+w*v*(1-v)*((1-v)*x(E)-v*x(E+1)),C=i.getPointAt(b/l);u.push({x:C.x,z:C.z,y:T,s:S,section:g})}t&&({list:u,L:c,N:l,ds:h}=V2(u,a,h));let m=b=>u[t?uo(b,l):ft(b,0,l)];for(let b=0;b<=l;b++){let S=m(b-1),E=m(b+1),w=u[b],v=E.x-S.x,T=E.z-S.z,C=Math.hypot(v,T);w.tx=v/C,w.tz=T/C,w.grade=(E.y-S.y)/C,w.yaw=Math.atan2(v,-T)}for(let b=0;b<=l;b++){let S=u[b],E=w=>Ce(m(b+w).yaw-m(b-w).yaw)/(w*h*2);if(S.k=E(2),S.bank=e?0:-ft(E(20)*5,-.064,.064),S.w=e?5.1:10.8+1.25*(1-K(100,480,Math.min(S.s,c-S.s)))+K(.007,.016,Math.abs(E(15)))*1.12,!e){let w=(v,T,C)=>K(v,v+C,S.s)*(1-K(T-C,T,S.s));S.w-=2.81*w(2570,2950,86)+2.25*w(5050,5430,95)+2.92*w(6480,6930,95)}S.wall=S.w+(e?1.05:2.9)}let y=b=>t?uo(b,c):ft(b,0,c);function A(b,S=0){b=y(b);let E=Math.min(l-1,Math.floor(b/h)),w=u[E],v=u[E+1],T=b/h-E,C=Q(w.tx,v.tx,T),N=Q(w.tz,v.tz,T),L=Q(w.bank,v.bank,T);return{x:Q(w.x,v.x,T)-N*S,z:Q(w.z,v.z,T)+C*S,y:Q(w.y,v.y,T)+L*S,tx:C,tz:N,yaw:Math.atan2(C,-N),k:Q(w.k,v.k,T),bank:L,grade:Q(w.grade,v.grade,T),w:Q(w.w,v.w,T),wall:Q(w.wall,v.wall,T),s:b,section:w.section}}function _(b,S,E,w=3){for(let N=0;N<w;N++){let L=A(E),k=b-L.x,z=S-L.z,j=-k*L.tz+z*L.tx,V=ft((k*L.tx+z*L.tz)/Math.max(.44,1-j*L.k),-38,38);if(E=y(E+V),Math.abs(V)<.015)break}let v=A(E),T=b-v.x,C=S-v.z;return v.lat=-T*v.tz+C*v.tx,v.along=T*v.tx+C*v.tz,v.distance=Math.hypot(v.along,v.lat),v.surface=v.y+v.bank*v.lat,v.path=e,v}function M(b,S){let E=0,w=1e20;for(let v=0;v<=l;v+=6){let T=u[v].x-b,C=u[v].z-S,N=T*T+C*C;N<w&&(E=v,w=N)}return _(b,S,E*h,6)}return{sample:A,project:_,closest:M,list:u,get:m,ds:h,L:c,N:l,loop:t,id:e,knots:a,norm:y}}function Im(s){let t=Rm(B2,!0),{knots:e,L:i}=t,n=[t];function r(p,x,g,m,y){let A=t.sample(x,m*8.6),_=t.sample(g,m*8.6),M=v=>[v.x,v.z,v.y-.035],b=Rm([M(A),...y,M(_)],!1,n.length),S=g-x-b.L,E=v=>x+v+S*K(.16,.84,v/b.L);function w(v){let T=0,C=b.L;for(let N=0;N<11;N++){let L=(T+C)/2;E(L)>v?C=L:T=L}return(T+C)*.5}Object.assign(b,{start:x,end:g,side:m,name:p,base:E,local:w});for(let v of b.list){if(Math.min(v.s,b.L-v.s)>144)continue;let T=t.project(v.x,v.z,E(v.s),7),C=1-K(18,43,T.distance),N=v.tx*T.tx+v.tz*T.tz;v.y=Q(v.y,T.surface-.068,C),v.bank=Q(0,T.bank*N+T.grade*(-v.tz*T.tx+v.tx*T.tz),C)}for(let v=0;v<=b.N;v++){let T=b.get(v-1),C=b.get(v+1);b.get(v).grade=(C.y-T.y)/(C.s-T.s)}n.push(b)}r("QUARRY CUT",e[5]-6,e[9]+6,1,[[80,-368,46],[117,-490,49],[255,-609,53],[337,-654,55.8]]),r("AQUEDUCT",e[24]-17,e[29]+16,1,[[1680,-86,113],[1732,-25,107],[1769,53,99],[1758,125,90],[1713,183,83],[1662,205,78]]),r("SKYLINE RUN",1755,3080,1,[[622,-870,75],[667,-831,79],[682,-750,83],[688,-644,87],[726,-548,92],[803,-508,97],[874,-499,100],[948,-490,103],[1022,-481,107],[1090,-499,117],[1170,-578,141],[1237,-629,159],[1285,-636,168]]);let o=Dm(t,n[3]);Mm(t,n[1]),_m(n,s);let a=n.slice(1),c=[[0,"PORTO LUME"],[e[2]-30,"CAPE VERDE"],[e[5]-90,"THE QUARRY"],[e[9]+30,"SERPENT PASS"],[e[17]+35,"ALTO RIDGE"],[e[21]-35,"GALLERIA"],[e[23]+45,"EAST GARDENS"],[e[29]+62,"LA CASCATA"],[e[33]-80,"THE NEEDLE"],[e[37]+80,"SOL VIADUCT"],[e[41]+50,"MARINA VISTA"],[e[45]+30,"PORTO LUME"]],l={bridge:[e[38]-18,e[41]+28],tunnel:[e[21]+16,e[23]-24],viaduct:[e[17]+84,e[19]-35]};function h(p){let x=c.length-1;for(;x>0&&p<c[x][0];)x--;return c[x][1]}function u(p,x,g=0){let[m,y]=l[x];return p>=m-g&&p<=y+g}function f(p){return p.path?n[p.path].base(p.s):p.s}function d(p,x,g,m,y,A=0){if(p.gap?.voidAt(x,A))return!0;if(p.id){if(x>110&&x<p.L-110)return!1;let _=t.project(m,y,p.base(x),7);return _.distance<_.wall+A}for(let _ of a){if(g!==_.side||x<_.start-20||x>_.end+20||Math.min(Math.abs(x-_.start),Math.abs(x-_.end))>110)continue;let M=_.project(m,y,_.local(x),7);if(M.distance<M.wall+A)return!0}return!1}return{main:t,T:e,L:i,gap:o,roads:n,cuts:a,sectors:c,getZone:h,inside:u,zones:l,toMain:f,open:d}}var xi=[{name:"Vesper",badge:"VX",id:0,number:7,paint:"#e9200e",hud:"#ff5232",layout:"MID V8",drive:"RWD",hp:672,mass:1390,max:86.8,accel:11.2,grip:18.65,braking:20.7,response:1,slide:1,len:4.59,width:2.01,axles:[-1.38,1.31],radius:.353,tire:.333,rim:"#656570",spokes:5,duo:1,engine:"Veloce",pitch:1,driver:"SERRA",shape:[[-1,.79,.4,.46],[-.966,.883,.515,.58],[-.87,.951,.6,.692],[-.73,.987,.646,.792],[-.59,1,.69,.823],[-.43,.978,.745,.788],[-.23,.947,.79,.754],[.04,.946,.802,.76],[.27,.971,.811,.797],[.55,1.022,.842,.937],[.72,1.033,.844,.931],[.91,.991,.851,.882],[.982,.956,.842,.829],[1,.926,.839,.811]],roof:[[-.491,.709,.734],[-.35,.697,.944],[-.178,.665,1.128],[-.061,.638,1.196],[.106,.634,1.207],[.243,.654,1.164],[.411,.693,1.038],[.6,.714,.908],[.71,.692,.85]],glass:[-.47,-.08,.215,.625],rear:.83,track:.837},{name:"Kairo",badge:"RS",id:1,number:23,paint:"#1264ff",hud:"#499cff",layout:"TWIN TURBO I6",drive:"AWD",hp:617,mass:1480,max:83.5,accel:11.8,grip:19.5,braking:21.4,response:1.03,slide:.88,len:4.56,width:1.96,axles:[-1.355,1.31],radius:.354,tire:.319,rim:"#cca068",spokes:6,duo:0,engine:"Charge",pitch:.95,driver:"KATO",shape:[[-1,.83,.496,.521],[-.986,.907,.597,.614],[-.934,.969,.672,.672],[-.79,.985,.74,.758],[-.61,1,.785,.847],[-.42,.986,.808,.83],[-.23,.948,.841,.818],[.16,.939,.856,.85],[.37,.973,.876,.887],[.56,1.011,.914,.925],[.74,.998,.946,.917],[.948,.974,.957,.926],[1,.91,.919,.89]],roof:[[-.369,.765,.813],[-.239,.727,1.032],[-.09,.682,1.249],[.014,.656,1.312],[.256,.65,1.319],[.389,.681,1.27],[.551,.72,1.073],[.68,.739,.959],[.741,.76,.93]],glass:[-.35,-.04,.362,.689],rear:.93,track:.814},{name:"Sola",badge:"LM",id:2,number:12,paint:"#ffbd09",hud:"#ffc933",layout:"MID V12",drive:"AWD",hp:814,mass:1515,max:92,accel:10.92,grip:18.05,braking:19.8,response:.95,slide:.94,len:4.81,width:2.08,axles:[-1.39,1.37],radius:.362,tire:.347,rim:"#505156",spokes:5,duo:2,engine:"Veloce",pitch:1.13,driver:"VELA",shape:[[-1,.744,.39,.373],[-.96,.889,.48,.524],[-.885,.958,.522,.6],[-.698,.996,.608,.797],[-.58,1,.655,.847],[-.41,.96,.699,.763],[-.14,.942,.731,.735],[.163,.945,.761,.802],[.405,.987,.785,.904],[.59,1.019,.82,.954],[.82,1,.847,.921],[.954,.969,.84,.861],[1,.854,.836,.821]],roof:[[-.57,.776,.64],[-.404,.707,.862],[-.157,.619,1.107],[-.048,.598,1.16],[.19,.62,1.143],[.298,.645,1.07],[.473,.681,.939],[.645,.677,.851],[.697,.69,.815]],glass:[-.548,-.108,.18,.638],rear:.846,track:.872},{name:"Montara",badge:"GT",id:3,number:56,paint:"#0c9a87",hud:"#28dfb7",layout:"FRONT V10",drive:"RWD",hp:701,mass:1580,max:89,accel:10.75,grip:18.15,braking:20.35,response:.975,slide:1.13,len:4.82,width:1.99,axles:[-1.46,1.38],radius:.362,tire:.32,rim:"#d0d0c8",spokes:10,duo:1,engine:"Charge",pitch:1.09,driver:"VALE",shape:[[-1,.777,.506,.485],[-.97,.871,.63,.629],[-.895,.942,.681,.712],[-.761,.978,.754,.812],[-.59,1,.801,.887],[-.393,.961,.825,.83],[-.19,.92,.858,.797],[.061,.923,.846,.773],[.331,.962,.854,.814],[.547,1.012,.902,.947],[.718,.995,.947,.949],[.881,.935,.936,.911],[.98,.864,.876,.832],[1,.78,.814,.767]],roof:[[-.295,.722,.816],[-.169,.71,1.02],[.018,.652,1.261],[.18,.616,1.322],[.346,.623,1.292],[.502,.67,1.149],[.676,.706,.979],[.785,.724,.921]],glass:[-.269,.047,.379,.736],rear:.883,track:.833},{name:"Bison",badge:"427",id:4,number:81,paint:"#e6edf4",hud:"#e9edf7",layout:"SUPERCHARGED V8",drive:"RWD",hp:739,mass:1655,max:85,accel:12.25,grip:17.4,braking:19.4,response:.948,slide:1.21,len:4.91,width:2.025,axles:[-1.43,1.44],radius:.371,tire:.347,rim:"#424750",spokes:5,duo:0,engine:"Rumble",pitch:.92,driver:"CROSS",shape:[[-1,.886,.603,.597],[-.987,.934,.687,.663],[-.957,.96,.726,.699],[-.76,.987,.794,.793],[-.56,1,.836,.868],[-.365,.973,.851,.858],[-.165,.94,.865,.849],[.06,.949,.868,.865],[.347,.984,.949,.931],[.59,1.01,1.003,.987],[.767,.993,1.001,.973],[.949,.966,.964,.943],[1,.915,.924,.892]],roof:[[-.336,.798,.82],[-.16,.742,1.138],[-.05,.697,1.312],[.041,.683,1.358],[.368,.689,1.34],[.475,.724,1.26],[.641,.769,1.026],[.716,.778,.975]],glass:[-.314,-.011,.407,.666],rear:.952,track:.84}];var{sin:yi,cos:Pi,atan2:th,abs:Bt,min:Ue,max:Jt,sqrt:fo,hypot:Lm,sign:pr,PI:H2}=Math,ai=1/100,Pm=3,Nm={gas:0,stop:0,steer:0,drift:0,nitro:0},bf=[.205,.322,.465,.608,.763,.897,1.018],En=["Club","Sport","Expert"],G2=[{pace:.824,corner:.787,branch:.218,guide:.45,brake:.72},{pace:.982,corner:.934,branch:.614,guide:.205,brake:0},{pace:1,corner:.995,branch:.844,guide:.085,brake:0}],W2=[{apex:1,lead:.232,tow:.62,reserve:.21,fork:.02,wet:.86},{apex:.976,lead:.28,tow:.39,reserve:.26,fork:-.09,wet:.59},{apex:1.008,lead:.207,tow:.9,reserve:.16,fork:.05,wet:1.15},{apex:1.009,lead:.224,tow:.72,reserve:.25,fork:.1,wet:.95},{apex:1.014,lead:.216,tow:.43,reserve:.17,fork:.05,wet:1.23}],Fn=s=>{if(s==null||!Number.isFinite(s))return"\u2013:\u2013\u2013.\u2013\u2013\u2013";let t=Math.max(0,Math.floor(s*1e3+1e-5));return Math.floor(t/6e4)+":"+String(Math.floor(t/1e3)%60).padStart(2,"0")+"."+String(t%1e3).padStart(3,"0")};function q2(s,t,e,i){let n=[[-0,0],[-8,-3.4],[-11,3.4],[-18,-3.4],[-21,3.4]],[r,o]=t?n[t]:[-30,0],a=e.main.sample(r,o);return{spec:s,idx:t,isPlayer:t===0,name:t?s.driver:"YOU",position:t||5,x:a.x,z:a.z,y:a.y,yaw:a.yaw,dir:a.yaw,turn:0,steer:0,slip:0,v:0,gear:1,rpm:.12,gas:0,brake:0,water:new Float32Array(8),trails:new Float32Array(4),lead:0,strike:null,hiss:0,waterBias:0,wet:0,pool:0,hydro:0,wake:0,splashDelay:0,lastDepth:0,slipTime:0,kerb:0,frontLift:0,rearLift:0,drift:0,burn:0,roll:0,pitch:0,rebound:0,nitro:.62,boost:!1,draft:0,track:e.main.project(a.x,a.z,a.s),s:a.s,total:r,lap:1,lapStart:0,lapTimes:[],finish:null,entered:!1,shift:0,wallCd:0,hitCd:0,off:0,touch:0,wrong:0,stuck:0,blink:0,cut:0,steeringErr:0,personal:1-i()*.045,seed:i()*100,plan:0,choice:0,targetLane:o,avoid:0,aggression:.83+.17*i(),relax:i()*.2,waterLine:o,scanAt:0,scanPath:-1,probe:new Float32Array(2),flight:null,landing:null,seaHit:null,stats:{speed:0,drift:0,cuts:0,passes:0,contacts:0,nitro:0,air:0,jumps:0,misses:0},willBoost:!1}}function X2(s){let{N:t,ds:e,L:i,loop:n,get:r}=s,o=[],a=new Float32Array(t+1),c=new Float32Array(t+1),l=new Float32Array(t+1),h=new Float32Array(2);for(let u=0;u<=t;u++){let f=r(u-5),d=r(u+5),p=Ce(d.yaw-f.yaw)/(10*e);c[u]=p;let x=r(u),g=s.wetAt(x.s);if(g)for(let m of[-3.6,-1.8,0,1.8,3.6])fr(g,x.s,m,h),l[u]+=h[0]*.018+h[1]*.037;a[u]=Ue(108,fo((18.8+Math.min(2.5,Math.abs(x.bank)*22.5))*(1-l[u])/Jt(.001,Bt(p))))}for(let u=0;u<2;u++)for(let f=t-1;f>=0;f--)a[f]=Ue(a[f],fo(a[f+1]**2+2*e*16.6*(1-l[f])));n&&(a[t]=a[0]);for(let u=12;u<t-12;u++){let f=c[u],d=r(u);if(Bt(f)<.0059)continue;let p=!0;for(let m=-24;m<=24;m++)if(u+m>=0&&u+m<=t&&Bt(c[u+m])>Bt(f)){p=!1;break}if(!p)continue;let x={s:d.s,sign:pr(f),k:f,v:a[u]},g=o.at(-1);g&&g.sign===x.sign&&d.s-g.s<116?Bt(g.k)<Bt(f)&&(o[o.length-1]=x):o.push(x)}s.peaks=o,s.limit=u=>a[ft(Math.round(s.norm(u)/e),0,t)],s.turnAhead=(u,f=250)=>{for(let d of o)if(d.s>u-13&&d.s<u+f)return d;return null}}var eh=class{constructor(t,e=0,i=1,n=81){this.course=t;for(let r of t.roads)r.limit||X2(r);this.reset(e,i,n)}reset(t=this.selected,e=this.level,i=this.seed+197){let n=this.rng=Le(i);this.time=0,this.level=e,this.config=G2[e],this.selected=t,this.seed=i;let r=xi.filter(o=>o.id!==t);for(let o=r.length-1;o>0;o--){let a=Math.floor(n()*(o+1));[r[o],r[a]]=[r[a],r[o]]}this.grid=[xi[t],...r].map((o,a)=>q2(o,a,this.course,n)),this.player=this.grid[0],this.order=this.grid.slice().sort((o,a)=>a.total-o.total),this.events=[],this.go=!1,this.complete=!1,this.result=null,this.ghost=null,this.winOrder=[],this.firstChange=-999,this.frame=0,this.contactCount=0}signal(t,e,i={}){this.events.push({type:t,car:e,time:this.time,...i})}launch(t=1){if(!this.go){this.go=!0;for(let e of this.grid)e.burn=e.idx?1:t,e.rpm=.4+.42*e.burn,e.v=0}}project(t,e=!1,i=ai){if(t.flight){let f=this.course.roads[t.track.path],d=f.project(t.x,t.z,t.track.s);t.s=this.course.toMain(d),t.track=d,t.flight.fall||(t.total=t.flight.origin+t.s-(f.id?f.base(t.flight.edge):t.flight.edge));return}let{roads:n,main:r,cuts:o,L:a}=this.course,c=t.track,l=n[c.path].project(t.x,t.z,c.s);if(t.merge=!1,l.path){let f=n[l.path];if(l.s<123||l.s>f.L-123){let d=r.project(t.x,t.z,f.base(l.s),5);d.distance<d.wall+6&&(t.merge=!0),(l.s<.01||l.s>f.L-.01||d.wall-d.distance>l.wall-l.distance+.27)&&(l=d)}}else for(let f of o){if(l.s<f.start-10||l.s>f.end+10||Ue(Bt(l.s-f.start),Bt(l.s-f.end))>132)continue;let d=f.project(t.x,t.z,f.local(l.s),5);if(d.distance<d.wall+4&&(t.merge=!0),d.s>.25&&d.s<f.L-.25&&d.wall-d.distance>l.wall-l.distance+.29){l=d;break}}if(l.path===c.path&&n[l.path].gap?.voidAt(l.s)){Mf(this,t,c,l,e?0:i);return}if(!e&&l.path===c.path){let f=On(n[l.path],l.s);if(f&&c.s<f.lip&&l.s>=f.lip&&t.v*Pi(t.dir-l.yaw)>=f.speed){Mf(this,t,c,l,i,f);return}wm(this,t,c,l)}let h=this.course.toMain(l),u=h-t.s;if(u<-a*.5&&(u+=a),u>a*.5&&(u-=a),t.s=h,t.total+=u,t.track=l,t.y=l.surface,l.path){let f=n[l.path];!t.finish&&l.s>98&&l.s<f.L-95&&t.cut!==f.id&&(t.cut=l.path,t.stats.cuts++,this.signal("cut",t,{name:f.name}))}else!t.merge&&t.cut&&(t.cut=0);e||this.wall(t)}wall(t){let e=t.track,i=pr(e.lat)||1;if(t.flight){let l=Li(this.course.roads[e.path],t.flight.edge);if(l){if(t.flight.fall||e.s<l.end)return;let h=e.s<=l.end+l.catchLength?l.catcher:1.058;if(t.y>e.surface+h)return}}let n=Ce(t.yaw-e.yaw),r=Bt(Pi(n))*t.spec.width*.48+Bt(yi(n))*t.spec.len*.476,o=Bt(e.lat)+r-e.wall;if(o<=0)return;t.x+=i*e.tz*(o+.004),t.z-=i*e.tx*(o+.004),e.lat-=i*(o+.004);let a=Pi(t.dir-e.yaw)*t.v,c=yi(t.dir-e.yaw)*t.v*i;if(c>0){let l=c,h=pr(t.v)||1;a*=.994-.058*we(c/8),c=-Ue(7.5,c*.26+.08);let u=th(i*c*h,a*h);t.dir=e.yaw+u,t.v=h*Lm(a,c),t.yaw=e.yaw+ft(Ce(t.yaw-e.yaw),u-.15,u+.15),t.turn=-i*Ue(.44,.026*l),t.steer*=.12,t.drift*=.33,t.touch=.135,t.wallSide=i,t.rebound+=Ue(.043,l*.003),t.wallCd<=0&&l>1.38&&(t.finish||t.stats.contacts++,this.signal("wall",t,{strength:l,side:i}),t.wallCd=.42)}}resetCar(t=this.player){let e=this.course.roads[t.track.path],i=Li(e,t.flight?.edge??t.track.s),n=i&&(t.flight||i.voidAt(t.track.s,1.2)),r=n?i.runup:t.track.s;if(n){let a=t.flight?t.flight.origin-(e.id?e.base(t.flight.edge):t.flight.edge):t.total-t.s;t.s=e.id?e.base(r):r,t.total=a+t.s,t.targetLane=0,t.passHold=0,t.scanPath=-1}let o=e.sample(r,0);t.flight=t.landing=t.seaHit=null,t.boost=t.lever=!1,t.shift=t.skid=t.burn=t.off=t.slipTime=t.draft=0,t.x=o.x,t.y=o.y,t.z=o.z,t.dir=t.yaw=o.yaw,t.track=e.project(o.x,o.z,o.s),t.v=Ue(12,Jt(0,t.v*.6)),t.frontLift=t.rearLift=t.kerb=t.turn=t.slip=t.steer=t.drift=t.touch=t.rebound=t.stuck=t.wrong=t.roll=t.pitch=0,Aa(t),t.blink=1.45,this.signal("recover",t)}drive(t,e,i){if(t.isPlayer&&(t.lookingBack=e.back),t.flight){t.wallCd=Jt(0,t.wallCd-i),t.hitCd=Jt(0,t.hitCd-i),t.touch=Jt(0,t.touch-i),t.blink=Jt(0,t.blink-i),t.gas=Fe(t.gas,e.gas||0,12,i),t.brake=Fe(t.brake,e.stop||0,14,i),t.steer=Fe(t.steer,e.steer||0,7,i),t.shift=Jt(0,t.shift-i),wf(this,t,i);return}t.landing&&(t.landing.age+=i)>.84&&(t.landing=null);let n=t.track,r=t.spec,o=this.course.roads[n.path],a=t.v,c=Bt(t.v),l=Ce(t.dir-n.yaw);t.off=K(n.w+.04,n.wall-.35,Bt(n.lat))*(t.merge?0:1);let h=Bt(n.lat)+r.track-n.w,u=h>-.85&&h<2.1&&!n.path&&!t.merge&&Bt(n.k)>.0042&&n.s>303&&n.s<this.course.L-481&&!this.course.inside(n.s,"tunnel")&&!this.course.inside(n.s,"bridge")&&!this.course.inside(n.s,"viaduct"),f=yi(t.yaw-n.yaw)*pr(n.lat),d=yt=>u?K(-.08,.24,yt)*(1-K(1.01,1.24,yt)):0;t.frontLift=Fe(t.frontLift,d(h-r.axles[0]*f),27,i),t.rearLift=Fe(t.rearLift,d(h-r.axles[1]*f),27,i),t.kerb=(t.frontLift+t.rearLift)*.5,Am(t,o,c,i)&&(t.strike.time=this.time,this.signal("splash",t,t.strike));let p=n.path===1&&!t.merge?.12:0,x=(1-p-.45*t.off)*(1-t.hydro),g=o.limit(n.s+c*.23),m=t.isPlayer&&!t.finish,y=e.gas>.1&&e.stop>.1,A=e.stop||0,_=e.gas||0,M=e.steer||0;m&&this.config.brake>0&&_&&c>g*.985&&!e.drift&&!e.nitro&&(A=Jt(A,we((c-g*.95)*.145)*this.config.brake),_*=1-we(A*2));let b=(r.grip*(.935+.07*K(13,58,c))+Ue(.95,Bt(n.bank)*17))*x,S=Jt(.001,Ue(c*.184,1.39,b*1.073/Jt(6,c)));if(m&&c>8&&Bt(l)<1.46&&!e.drift&&!e.freeSteer){let yt=-l*1.8-n.lat*.043,te=this.config.guide,F=we(1-Bt(M))*te*(t.merge?.27:1);M+=ft((n.k*c+yt)/S,-1,1)*F}let E=m&&!e.freeSteer&&!e.drift&&t.slipTime<=0&&Bt(e.steer)>.01,w=E&&y&&t.v>0,v=E?8.2*(e.sensitivity??1)*(w?1.32:1.08):8.2;t.steer=Fe(t.steer,ft(M,-1,1),(Bt(M)<.13?12.3:v)*r.response,i),t.gas=Fe(t.gas,_,14,i),t.brake=Fe(t.brake,A,20,i),e.drift&&!t.lever&&c>2&&this.signal("lever",t),t.lever=!!e.drift;let T=e.drift&&c>11&&Bt(t.steer)>.08;t.slipTime=T?.26:Jt(0,t.slipTime-i);let C=t.slipTime>0&&c>8;t.drift=Fe(t.drift,C?1:0,C?6:4.7,i);let N=t.drift*r.slide,L=t.steer*S*(1+.4*N);t.v<0&&(L*=-1),t.turn=c<.05?0:Fe(t.turn,L,w?t.turn*M<0?19:13.6:10.5,i);let k=b*(1+.24*N),z=ft(t.turn,-k/Jt(1,c),k/Jt(1,c));t.dir=Ce(t.dir+z*i);let j=t.steer*K(5,21,c)*(.047+N*.607+t.off*.066+t.hydro*.206);t.v<0&&(j=0);let V=Ce(t.yaw-t.dir);t.slip=Q(V,j,1-Math.exp(-i*(C?6.8:9.7))),t.yaw=Ce(t.dir+t.slip),t.roll=Fe(t.roll,ft(z*c*.00255,-.069,.069),6.7,i),t.skid=we(Bt(t.slip)*2.17+(e.drift?.3:0)+Jt(0,t.brake-.816)*K(19,41,c)+t.burn*.89),!t.finish&&Bt(t.slip)>.184&&(t.stats.drift+=c*i),t.burn=Jt(0,t.burn-i*1.32),t.rebound=Fe(t.rebound,0,11,i);let O=0;for(let yt of this.grid)if(yt!==t&&yt.v>17&&!yt.finish){let te=yt.x-t.x,F=yt.z-t.z,se=te*yi(t.dir)-F*Pi(t.dir),Ut=te*Pi(t.dir)+F*yi(t.dir);se>2&&se<39&&Bt(Ut)<3.36&&Bt(t.y-yt.y)<5&&(O=Jt(O,(1-K(14,39,se))*(1-K(.82,3.36,Bt(Ut)))))}t.draft=Fe(t.draft,O,3.5,i);let G=Li(o,n.s),ct=G&&n.s>=G.padStart&&n.s<=G.padEnd&&Bt(n.lat)<=G.padWidth&&Bt(l)<.4&&e.gas>.2&&!e.stop&&!e.drift,lt=(!!ct||!!e.nitro&&t.nitro>.007)&&t.v>6&&t.gas>.22&&A<.22&&!t.lever;lt&&!t.boost&&this.signal("boost",t),t.boost=lt,lt&&!ct?(t.nitro=Jt(0,t.nitro-i*.246),t.stats.nitro+=i):e.nitro||(t.nitro=Ue(1,t.nitro+i*(t.drift*.143+t.draft*.094+.004*K(15,55,c))));let At=.211+.0095*c+c*c*.00101,Xt=r.accel*(1-.38*K(12,73,c))*(1-.89*K(r.max*.86,r.max*1.11,c)),Nt=0;t.shift=Jt(0,t.shift-i),y?(Nt=-pr(t.v)*r.braking*A*x,t.revWait=.36):A>.1&&t.v>1?(Nt=-r.braking*A*x,t.revWait=.36):A>.1&&_<.1&&t.v<=1?(t.revWait=Jt(0,(t.revWait||0)-i),t.revWait>0?t.v=0:Nt=t.v>-13?-6.8*A:0):t.v<-.2&&_>.05?Nt=r.braking*_:(t.revWait=0,Nt=_*Xt*(t.shift>0?.32:1)*x,t.v>0&&(Nt+=t.draft*1.4),lt&&(Nt+=(ct?18.6:13.4)*(1-t.hydro))),(c>.22||_>.2||A>.2)&&(Nt-=9.81*n.grade*Pi(l));let st=At+Bt(t.steer)**2*.83+t.off*(3.1+c*.11)+p*7.3+N*1.7,ht=t.pool*Ue(10,.00205*c*c)+.15*t.wet*K(5,27,c),ut=st+ht+(e.drift?6.85:0)+(!_&&!A?.84:0),Dt=t.v+Nt*i;t.v=pr(Dt)*Jt(0,Bt(Dt)-ut*i),y&&(c<.08||a*t.v<=0)&&(t.v=0),e.drift&&c<.2&&(t.v=0),t.v<0&&(t.v=Jt(-13,t.v)),t.v>r.max+11&&(t.v=r.max+11),t.pitch=Fe(t.pitch,ft((t.v-a)*.002/i,-.047,.04),7.45,i);let vt=t.gear;t.shift===0&&(t.gear<7&&c>r.max*bf[vt-1]*.985?t.gear++:vt>1&&c<r.max*bf[vt-2]*.825&&t.gear--),t.gear!==vt&&(t.shift=.083,t.pitch-=.009,t.gear>vt&&this.signal("shift",t)),t.rpm=Fe(t.rpm,ft(c/(r.max*bf[t.gear-1])+t.drift*.087,.113+t.gas*.18+t.burn*.31,1.035),17,i),t.x+=yi(t.dir)*t.v*i,t.z-=Pi(t.dir)*t.v*i,t.finish||(t.stats.speed=Jt(t.stats.speed,t.v)),t.wallCd=Jt(0,t.wallCd-i),t.hitCd=Jt(0,t.hitCd-i),t.touch=Jt(0,t.touch-i),t.blink=Jt(0,t.blink-i),t.wrong=Pi(l)*t.v<-2?t.wrong+i:Jt(0,t.wrong-i*4),t.stuck=c<1.25&&_>.1&&A<=.1&&!e.drift?t.stuck+i:0,this.project(t,!1,i),!t.finish&&(t.stuck>2.6||!m&&t.wrong>1.5)&&this.resetCar(t)}collide(t,e){if(t.blink>0||e.blink>0||t.finish||e.finish||t.flight?.fall||e.flight?.fall||Bt(t.y-e.y)>(t.flight||e.flight?1.17:2.1))return;let i=e.x-t.x,n=e.z-t.z;if(i*i+n*n>29)return;let r=yi(t.yaw),o=-Pi(t.yaw),a=yi(e.yaw),c=-Pi(e.yaw),l=999,h=0,u=1;for(let[y,A]of[[r,o],[-o,r],[a,c],[-c,a]]){let _=Bt(y*r+A*o)*t.spec.len*.478+Bt(A*r-y*o)*t.spec.width*.484,M=Bt(y*a+A*c)*e.spec.len*.478+Bt(A*a-y*c)*e.spec.width*.484,b=i*y+n*A,S=_+M-Bt(b);if(S<=0)return;S<l&&(h=y*(b<0?-1:1),u=A*(b<0?-1:1),l=S)}let f=t.spec.mass,d=e.spec.mass,p=d/(f+d);l+=.015,t.x-=h*l*p,t.z-=u*l*p,e.x+=h*l*(1-p),e.z+=u*l*(1-p);let x=yi(t.dir)*t.v-yi(e.dir)*e.v,g=-Pi(t.dir)*t.v+Pi(e.dir)*e.v,m=x*h+g*u;if(m>0){let b=function(S,E){let w=yi(S.dir)*S.v+_*E,v=-Pi(S.dir)*S.v+M*E,T=th(w,-v),C=Pi(T-S.dir)>0;S.v=Lm(w,v)*(C?1:-1),S.dir=Ce(S.dir+ft(Ce(T-S.dir+(C?0:H2)),-.54,.54)),S.yaw=Ce(S.yaw+ft((_*Pi(S.yaw)+M*yi(S.yaw))*E*.007,-.12,.12)),S.rebound+=Ue(.032,.002*m)},y=m*1.25,A=ft(x*u-g*h,-.14*y,.14*y),_=h*y+u*A,M=u*y-h*A;b(t,-p),b(e,1-p),Jt(t.hitCd,e.hitCd)<=0&&m>1&&(t.stats.contacts++,e.stats.contacts++,this.contactCount++,this.signal("contact",t,{other:e,strength:m}),t.hitCd=e.hitCd=.29)}this.project(t,!0),this.project(e,!0),this.wall(t),this.wall(e)}line(t,e,i=0){let{roads:n,main:r}=this.course,o=t.track,a=n[o.path],c=o.s+e,l=t.plan?n[t.plan]:null;o.path&&c>a.L?(c=a.end+c-a.L,a=r,l=null):!o.path&&l&&c>=l.start&&o.s<l.start+90&&(a=l,c=c-l.start);let h=a.sample(c),u=i;if(a.id)u=ft(o.path?u:t.cutLane,-2.63,2.63);else{l&&c>l.start-140&&c<l.start&&(u=Q(u,8.55*l.side+t.cutLane,K(l.start-135,l.start,c)));for(let f of this.course.cuts)if(t.lastBranch===f.id&&c>f.end-83&&c<f.end+100){let d=t.joined??8.55*f.side+(t.exitLane??t.cutLane??0);u=Q(d,u,K(t.joinAt??f.end-9,f.end+97,c))}}return u=ft(u,-h.w+1.3,h.w-1.3),h.x-=h.tz*u,h.z+=h.tx*u,h.limit=a.limit(c),h.path=a.id,h}planWater(t,e,i,n,r){let o=t.track,a=o.s+i,c=e.wetAt(a+13)||e.wetAt(a-3)||e.wetAt(a+35);if(!c)return t.scanPath=-1,n;if(this.time>=t.scanAt||t.scanPath!==e.id){t.scanAt=this.time+.124;let h=e.id?2.38:Math.min(o.w-2.3,6.8),u=h/3,f=t.probe,d=t.spec.track,p=t.scanPath===e.id?t.waterLine:t.targetLane,x=1/0,g=n;for(let m=-3;m<=3;m++){let y=m*u;if(Math.abs(y-o.lat)>(e.id?1.68:4.4))continue;let A=0;for(let M=0;M<=4;M++){let b=a-6+M*10,S=M===0?.16:M===1?.3:M===2?.26:M===3?.18:.1;fr(c,b,y-d,f);let E=f[1]+.18*f[0];fr(c,b,y+d,f),A+=S*(E+f[1]+.18*f[0])*.5}let _=A*r.wet+.021*(y-n)**2+.029*Math.abs(y-p)+.012*Math.abs(y-o.lat);_<x&&(x=_,g=y)}t.waterLine=g,t.scanPath=e.id}let l=K(c.from-36,c.from+3,a)*(1-K(c.to-24,c.to+6,a));return Q(n,t.waterLine,l*(this.level===2?.87:.67))}coolDown(t,e){let i=Jt(0,t.v),n=this.time-t.finish,r=t.track,o=this.course.roads[r.path],a=ft(9+i*.52,12,42),c=ft(t.runLane,-r.w+2.4,r.w-2.4),l=o.sample(r.s+a,c),h=Ce(th(l.x-t.x,t.z-l.z)-t.dir),u=Ue(Jt(2,i)*.184,1.39,t.spec.grip*1.057*(1-t.hydro)/Jt(6,i)),f=ft(2*Jt(4,i)*yi(h)/(a*u),-1,1),d=Li(o,r.s),x=d&&r.s>d.runup&&r.s<d.lip?d.pace:Ue(30,o.limit(r.s+i*.49)*.79),g=Jt(x,t.lineSpeed-6.3*n),m=0;for(let _ of this.winOrder){if(_===t)continue;let M=_.total-t.total,b=Bt(_.track.lat-r.lat);if(M<=0||M>=32||b>=3.25)continue;g=Ue(g,Jt(10,_.v+(M-10)*.9));let S=M-(t.spec.len+_.spec.len)*.5-.48,E=Jt(0,i-_.v),w=E*E/(2*Jt(.13,S)),v=we((7-S)*.25),T=(w+v*(E*1.94+Jt(0,2-S)*2.9+_.brake*_.spec.braking*.48))/t.spec.braking;m=Jt(m,(1-K(2.14,3.25,b))*we(T))}let y=K(0,.83,n);return{gas:m>.04?0:Q(t.lineGas,we((g-i)*.18+.137),y),stop:i<2?0:Jt(m,Q(t.lineBrake,ft((i-g)*.066,0,.46),y)),steer:f,freeSteer:!0}}computer(t,e,i=null){if(t.flight)return{gas:1,steer:0,freeSteer:!0};if(this.time<t.relax)return Nm;if(t.finish)return this.coolDown(t,e);let n=this.config,r=Jt(0,t.v),o=t.track,a=t.s,c=W2[t.spec.id],l=this.level>0;if(!o.path&&t.lastBranch){let _t=this.course.roads[t.lastBranch].end;a>_t+115?t.lastBranch=0:t.joined===void 0&&(t.joined=ft(o.lat,-9.8,9.8),t.joinAt=Ue(_t,a),t.targetLane=o.lat,t.passHold=0)}if(!o.path)for(let _t of this.course.cuts){if(!(t.lastBranch&&a<=this.course.roads[t.lastBranch].end+5)&&a>_t.start-255&&a<_t.start-131&&t.choice!==t.lap*10+_t.id){t.choice=t.lap*10+_t.id,t.cutLane=(t.track.lat>1?1:-1)*1.71;let D=this.grid.some(Z=>Z!==t&&!Z.finish&&Z.plan===_t.id&&Bt(Z.total-t.total)<14&&Z.cutLane===t.cutLane),X=n.branch+c.fork+.05*(t.lap-2)-(D?.33:0);t.plan=this.rng()<X?_t.id:0,t.forceCuts!==void 0&&(t.plan=t.forceCuts?_t.id:0)}t.plan===_t.id&&a>_t.start+94&&(t.plan=0),t.plan===_t.id&&!t.forceCuts&&a>_t.start-181&&a<_t.start-102&&this.grid.some(D=>D!==t&&!D.finish&&!D.blink&&D.plan!==_t.id&&D.track.path===0&&Bt(D.total-t.total)<8.5&&D.track.lat>o.lat+1.1&&D.track.lat<9)&&(t.plan=0)}o.path&&(t.lastBranch!==o.path&&(t.targetLane=o.lat,t.cutLane??=o.lat>0?1.72:-1.72,t.joined=t.joinAt=t.exitLane=void 0,t.passHold=0),t.plan=o.path,t.lastBranch=o.path);let h=(i??n.pace)*t.personal,u=(t.aggression-.915)*.102,f=(i??n.corner)*(l?c.apex+u:.985)*fo(t.spec.grip/18.65),d=ft(9+r*.445,10,38),p=[.06,-3.91,3.9,-1.51,1.62][t.idx],x=o.path?3.146:Ue(8.24,o.w-2.16),g=this.course.roads[o.path],m=g.get(Math.floor((o.s+d)/g.ds)).k,y=g.get(Math.floor((o.s+d+r*1.13)/g.ds)).k,A=l?ft(y*211,-2.46,2.46)*(1-K(.002,.008,Bt(m))):0,_=1-(l?.49:0)*K(.002,.008,Bt(m)),M=o.path?t.cutLane:p*_+yi(t.seed+a*.00347)*.79+ft(m*203,-3.31,3.31)-A,b=1/0,S=null,E=0,w=0,v=-x,T=x,C=1e3,N=o.lat,L=r*yi(t.dir-o.yaw),k=t.plan?this.course.roads[t.plan]:null,z=k&&!o.path&&a>k.start-178&&a<k.start+97,j=o.path&&g.L-o.s<106,V=!o.path&&(a>2605&&a<2867||a>6508&&a<6840);z&&(M=Q(M,6.94+t.cutLane*.59,K(k.start-190,k.start-71,a))),j&&(t.exitLane===void 0&&(t.exitLane=ft(o.lat,-2.33,2.33)),M=t.exitLane);for(let _t of this.grid){if(t===_t||_t.blink>0||_t.finish||_t.flight?.fall)continue;let U=_t.x-t.x,D=_t.z-t.z;if(U*U+D*D>68**2||Bt(t.y-_t.y)>4.5)continue;let X=o.path===_t.track.path,Z=U*o.tx+D*o.tz,ot=-U*o.tz+D*o.tx;if(X&&Bt(_t.track.s-o.s)<76&&(Z=_t.track.s-o.s,ot=_t.track.lat-N),Z<-19||Bt(ot)>16||Pi(_t.dir-t.dir)<.52)continue;let nt=_t.v*yi(_t.dir-_t.track.yaw),kt=r-_t.v,gt=ft(18+kt*1.59,15,49),Vt=N+ot+(X?ft(nt*.313,-1.48,1.48):0);Z>0&&Z<b&&Bt(ot)<3.46&&(S=_t,E=Vt,b=Z);let Ot=Bt(ot);if(Z>1.6&&Ot<4.4&&Z<gt){let Qt=5.69+r*.067,Ht=Bt(ot+(nt-L)*.372);(Ot<2.61||Ht<2.87)&&Z<Qt+Jt(0,kt)*1.06+2.61&&(C=Ue(C,Jt(0,_t.v+(Z-Qt)*.87)))}if(z&&Z>1.13&&Z<24&&_t.plan===t.plan&&Bt((_t.cutLane||0)-t.cutLane)<2.8&&(C=Ue(C,Jt(13,_t.v+(Z-9.86)*.646))),Z>gt||Z<-16||Ot<1.14&&Bt(Z)>5.03)continue;let dt=Bt(Z)<9.48||Z>0&&kt>0&&Z<6.67+kt*1.37||Z<0&&kt<0&&-Z<6.67-kt*.84,Mt=(o.path?3.22:V?4.21:3.81)*(dt?1:.884);(ot>0&&Z<13.51||ot>0&&dt)&&(T=Ue(T,Vt-Mt)),(ot<=0&&Z<13.51||ot<=0&&dt)&&(v=Jt(v,Vt+Mt)),Bt(Z)<15.16&&w++}if(t.passHold=Jt(0,(t.passHold||0)-e),S&&b<ft(17+(r-S.v)*2.05,13,49)&&!z&&!j&&Bt(E-N)<3.34){let _t=o.path?3.22:3.956;if(t.passHold<=0){let U=E-_t,D=E+_t,X=Z=>Bt(Z-N)+Bt(Z-M)*.48+Bt(Z-t.targetLane)*.46+5.6*Bt(Z-ft(Z,v,T));t.passSide=X(U)<X(D)?-1:1,t.passHold=1.48}t.passTarget=ft(E+_t*t.passSide,-x,x),t.passHold=Jt(t.passHold,.657)}t.passHold>0&&t.passTarget!==void 0&&!z&&!j?M=t.passTarget:l&&S&&!z&&!o.path&&b>19&&b<39&&Bt(m)<.003&&(M=Q(M,E,c.tow*K(19,27,b)*(1-K(33,39,b)))),l&&!z&&!t.merge&&!w&&t.passHold<=0&&b>20&&Bt(m)<.013&&(M=this.planWater(t,g,d,M,c)),w&&(M=Q(M,t.targetLane,.293),z||(M=Q(M,N,V?.74:o.path?.47:.317)));let O=Li(g,o.s),G=On(g,o.s);if(G&&o.s<G.lip&&!z&&!j){let _t=K(G.start-42,G.lip-16,o.s),U=g.id===1&&!w?1.95:ft(t.targetLane,-1.8,1.8);M=Q(M,U,_t)}if(!o.path&&l&&!w&&t.nitro<.94&&a>3180&&a<3516){let _t=fs.find(U=>U.s>=a);_t&&(M=Q(M,_t.x,K(118,55,_t.s-a)))}let ct=O&&o.s>O.runup&&o.s<O.lip;if(ct){let _t=K(O.lip-116,O.lip-54,o.s);M=Q(M,ft(t.targetLane,o.path?-1.25:-3,o.path?1.25:3),_t)}v<=T?M=ft(M,v,T):M=ft((v+T)*.5,-x,x),t.targetLane=Fe(t.targetLane,ft(M,-x,x),w?3.47:2.03,e),j&&(t.exitLane=Fe(t.exitLane,ft(t.targetLane,-2.33,2.33),4,e));let lt=this.line(t,d,t.targetLane),At=Ce(th(lt.x-t.x,t.z-lt.z)-t.dir),Xt=2*Jt(r,4)*yi(At)/d,Nt=Ue(Jt(2,r)*.184,1.39,t.spec.grip*1.057*(1-t.hydro)/Jt(6,r)),st=Xt/Nt;Bt(At)>1.32&&(st=pr(At));let ht=.991+.012*yi(a*.032+t.seed),ut=Ue(t.spec.max*h,o.path&&o.path===1?53:125),Dt=g,vt=(l?c.lead*20.7/t.spec.braking:.29)+(w?.066:0),yt=Dt.limit(o.s+r*vt),te=w?K(.001,.009,Jt(Bt(m),Bt(y)))*(V?.079:.032):0,F=o.path===2?K(138,196,o.s)*(1-K(271,336,o.s))*.06:0;if(ut=Ue(ut,yt*f*ht*(1-te-F)),t.plan&&!o.path&&a>this.course.roads[t.plan].start-180){let _t=this.course.roads[t.plan],U=Jt(0,_t.start-a);ut=Ue(ut,fo((_t.limit(7)*f)**2+2*U*14.6),fo(42**2+2*U*15))}if(o.path){let _t=Dt.L-o.s;_t<165&&(ut=Ue(ut,fo((this.course.main.limit(Dt.end)*f)**2+2*_t*14)))}ct&&(!o.path||o.s>O.lip-112)&&(ut=Jt(ut,O.pace)),ut=Ue(ut,C),Bt(At)>.57&&(ut*=.75),t.off>.2&&(ut=Ue(ut,35));let se=a>this.course.L-415&&a<this.course.L-12,Ut=ct&&o.s>O.lip-112,Ct=Ut&&o.s>O.lip-12||t.landing&&t.landing.age<.19,Rt=se?t.lap===Pm?.008:.022:Ut&&r<O.pace?.045:c.reserve,qt=Dt.limit(o.s+r*.97),It=l&&!Ct&&!z&&r>21&&C>r+5&&b>14&&Bt(st)<.47&&t.pool<.37;t.willBoost=It&&(t.willBoost?t.nitro>.018&&ut>r+3&&qt>r+3:t.nitro>Rt&&ut>r+(se?4:9)&&qt>r+10);let ie=t.willBoost;return{gas:we((ut-r)*.39+(l?.39:.31)),stop:we((r-ut-.7)*.32),steer:ft(st,-1,1),nitro:ie,freeSteer:!0}}checkLap(t,e,i){if(!(t.finish||t.flight)&&(t.total>=0&&(t.entered=!0),t.total>=t.lap*this.course.L)){let n=this.time-i*we((t.total-t.lap*this.course.L)/Jt(1e-9,t.total-e)),r=n-t.lapStart;if(t.lapTimes.push(r),t.lapStart=n,t.lap===Pm){t.finish=n,t.lineSpeed=t.v,t.lineGas=t.gas,t.lineBrake=t.brake;let o=[0,-3.65,3.65,-7.3,7.3];t.runLane=o.filter(a=>!this.winOrder.some(c=>c.runLane===a)).sort((a,c)=>Bt(a-t.track.lat)-Bt(c-t.track.lat))[0],this.winOrder.push(t),this.signal("finish",t,{time:n}),t.isPlayer&&(this.complete=!0)}else t.lap++,t.nitro=Ue(1,t.nitro+.29),this.signal("lap",t,{lap:t.lap,split:r})}}tick(t=Nm,e=ai){if(!this.go)return;this.frame++,this.time+=e;let i=this.grid.map(n=>n.isPlayer&&!n.finish?typeof t=="function"?t(n):t:this.computer(n,e));for(let n=0;n<this.grid.length;n++){let r=this.grid[n];r.lastTotal=r.total,this.drive(r,i[n],e)}for(let n=0;n<5;n++)for(let r=0;r<n;r++)this.collide(this.grid[r],this.grid[n]);for(let n of this.grid)this.checkLap(n,n.lastTotal,e);this.winOrder.length>1&&this.winOrder.sort((n,r)=>n.finish-r.finish||n.position-r.position),this.order.sort((n,r)=>n.finish||r.finish?(n.finish||1/0)-(r.finish||1/0):r.total-n.total);for(let n=0;n<this.order.length;n++){let r=this.order[n];r.position>n+1&&this.time>1&&r.isPlayer&&!r.finish&&(r.stats.passes+=r.position-n-1,this.time-this.firstChange>1.4&&(this.signal("pass",r,{rank:n+1}),this.firstChange=this.time)),r.position=n+1}if(this.ghost?.tick(this),this.complete&&!this.result){let n=this.player;this.result=Object.freeze({time:n.finish,position:n.position,laps:Object.freeze([...n.lapTimes]),stats:Object.freeze({...n.stats})})}}};function Um(s){if(!s.renderer.extensions.has("WEBGL_multi_draw"))return;let t=new Map,e=s.m,i=new Set([e.solid,e.flat,e.tree,e.field,e.road,e.wall,e.stripe,e.sign]),n=o=>o.scale.x===1&&o.scale.y===1&&o.scale.z===1&&o.position.lengthSq()===0&&Math.abs(o.quaternion.w)===1;function r(o,a){let c=o.material,l=o.geometry;if(!i.has(c)||!o.isMesh||!o.visible||!n(o)||c.transparent||o.isInstancedMesh||!l.index||!l.boundingSphere||l.groups.length||o.renderOrder)return;let h=c.id*4+Number(o.castShadow)+2*Number(o.receiveShadow),u=t.get(h);u||t.set(h,u=[]),u.push({o,cell:a})}for(let o of s.scene.children)o.material===e.field&&r(o,null);for(let o of s.detail)if(!(o.animate||o.jet||!n(o.g)))for(let a of o.g.children)r(a,o);for(let o of t.values()){if(o.length<24)continue;let a=o[0].o,c=o.reduce((u,f)=>u+f.o.geometry.attributes.position.count,0),l=o.reduce((u,f)=>u+f.o.geometry.index.count,0),h=new ia(o.length,c,l,a.material);h.sortObjects=!1,h.frustumCulled=!1,h.castShadow=a.castShadow,h.receiveShadow=a.receiveShadow,h.matrixAutoUpdate=!1,h.matrixWorldAutoUpdate=!1;for(let{o:u,cell:f}of o){let d=u.geometry,p=h.addGeometry(d),x=h.addInstance(p),g=h.getGeometryRangeAt(p),m=new je;m.setIndex(h.geometry.index);for(let[y,A]of Object.entries(h.geometry.attributes))m.setAttribute(y,A);m.setDrawRange(g.start,g.count),m.boundingSphere=d.boundingSphere,u.geometry=m,u.layers.disable(0),f&&(f.batches??=[]).push({batch:h,instance:x})}s.scene.add(h)}}function km(s,t){if(s.g.visible!==t&&(s.g.visible=t,s.batches))for(let{batch:e,instance:i}of s.batches)e.setVisibleAt(i,t)}function Om(s){let t=s==="light",e=new zi(null,t?768:1024,t?1024:512,di,Ri);return e.mapping=t?or:no,e.colorSpace=is,e.minFilter=e.magFilter=Ye,e.generateMipmaps=!1,e.flipY=!t,e}function Sf(s,t,e){let{width:i,height:n}=s.image,r=e==="light"?12:3,o=Uint16Array.from({length:256},(c,l)=>Jr.toHalfFloat((2**(l*7/255)-1)/r)),a=new Uint16Array(i*n*4);if(t){if(i!==t.width||n!==t.height)throw Error("Unexpected "+e+" resolution");let c=document.createElement("canvas");c.width=i,c.height=n;let l=c.getContext("2d",{willReadFrequently:!0});l.drawImage(t,0,0);let h=l.getImageData(0,0,i,n).data;for(let u=0;u<h.length;u+=4)a[u]=o[h[u]],a[u+1]=o[h[u+1]],a[u+2]=o[h[u+2]],a[u+3]=15360;c.width=c.height=1}else{let l=Uint16Array.from(e==="light"?[.62,.68,.79,1]:[1.18,1.58,2.16,1],Jr.toHalfFloat);a.set(l);for(let h=4;h<a.length;h*=2)a.copyWithin(h,0,h)}s.image.data=a,s.needsUpdate=!0}var ye=Math.PI*2;function Ta(s){return[s.x,s.y,s.z]}function Fm(s){return new B(...s)}var Se=(s,t)=>[s[0]+t[0],s[1]+t[1],s[2]+t[2]],Sa=(s,t)=>[s[0]-t[0],s[1]-t[1],s[2]-t[2]],Bi=(s,t)=>[s[0]*t,s[1]*t,s[2]*t],Vi=(s,t,e)=>s.map((i,n)=>Q(i,t[n],e)),ba=(s,t)=>[s[1]*t[2]-s[2]*t[1],s[2]*t[0]-s[0]*t[2],s[0]*t[1]-s[1]*t[0]],mr=s=>Bi(s,1/(Math.hypot(...s)||1)),Ef=s=>typeof s=="number"||typeof s=="string"?new jt(s).toArray():s,Os=[1,1,1];function zn(s,t,e=1){let i=s.length-1,n=0;for(;n<i-1&&s[n+1][0]<t;)n++;let r=s[n],o=s[n+1],a=s[Math.max(0,n-1)],c=s[Math.min(n+2,i)],l=o[0]-r[0],h=ft((t-r[0])/l,0,1),u=(o[e]-a[e])/(o[0]-a[0]),f=(c[e]-r[e])/(c[0]-r[0]);return Q(r[e],o[e],h*h*(3-2*h))+l*h*(1-h)*(u*(1-h)-f*h)}var Wt=(s,t)=>Array.from({length:s},(e,i)=>t(i/(s-1),i));function Cf(s,t=20,e=!1){return new ir(s.map(Fm),e).getPoints(t).map(Ta)}function li(s,t,e,i=!0){let n=document.createElement("canvas");n.width=s,n.height=t;let r=n.getContext("2d");e(r,s,t);let o=new sa(n);return i&&(o.colorSpace=si),o.anisotropy=4,o}function po(s){return li(128,128,(t,e,i)=>{let n=t.createRadialGradient(64,64,0,64,64,64);for(let[r,o]of s)n.addColorStop(r,"rgba(255,255,255,"+o+")");t.fillStyle=n,t.fillRect(0,0,e,i)})}var Tf=new Map;function ih(s){if(typeof s!="number")return Ef(s);let t=Tf.get(s);return t||(t=Ef(s),Tf.size<1024&&Tf.set(s,t)),t}function Y2(s){let t=new je,e=new Float32Array(s.p),i=e.length>65535*3?new Uint32Array(s.i):new Uint16Array(s.i),n=new Float32Array(e.length),r=1/0,o=1/0,a=1/0,c=-1/0,l=-1/0,h=-1/0;for(let x=0;x<i.length;x+=3){let g=i[x]*3,m=i[x+1]*3,y=i[x+2]*3,A=e[g]-e[m],_=e[g+1]-e[m+1],M=e[g+2]-e[m+2],b=e[y]-e[m],S=e[y+1]-e[m+1],E=e[y+2]-e[m+2],w=S*M-E*_,v=E*A-b*M,T=b*_-S*A;n[g]+=w,n[g+1]+=v,n[g+2]+=T,n[m]+=w,n[m+1]+=v,n[m+2]+=T,n[y]+=w,n[y+1]+=v,n[y+2]+=T}for(let x=0;x<e.length;x+=3){let g=n[x],m=n[x+1],y=n[x+2],A=1/(Math.sqrt(g*g+m*m+y*y)||1);n[x]=g*A,n[x+1]=m*A,n[x+2]=y*A;let _=e[x],M=e[x+1],b=e[x+2];r=Math.min(r,_),c=Math.max(c,_),o=Math.min(o,M),l=Math.max(l,M),a=Math.min(a,b),h=Math.max(h,b)}let u=(r+c)*.5,f=(o+l)*.5,d=(a+h)*.5,p=0;for(let x=0;x<e.length;x+=3){let g=e[x]-u,m=e[x+1]-f,y=e[x+2]-d;p=Math.max(p,g*g+m*m+y*y)}return t.boundingSphere=new $e(new B(u,f,d),Math.sqrt(p)),t.setIndex(new Xe(i,1)),t.setAttribute("normal",new Xe(n,3)),t.setAttribute("position",new Xe(e,3)),t}var Q2=[[4,5,6,7],[1,0,3,2],[5,1,2,6],[0,4,7,3],[7,6,2,3],[0,1,5,4]],$t=class{constructor(){this.groups=new Map}group(t){let e=this.groups.get(t);return e||(e={p:[],c:[],u:[],i:[]},this.groups.set(t,e)),e}grid(t,e,i,n,r=Os,o=!1){let a=this.group(t),c=a.p.length/3,l=typeof r=="function"?null:ih(r);for(let h=0;h<=i;h++)for(let u=0;u<=e;u++){let f=u/e,d=h/i,p=n(f,d,u,h),x=l||ih(r(f,d,u,h));if(a.p.push(p[0],p[1],p[2]),a.c.push(x[0],x[1],x[2]),a.u.push(p[3]??f,p[4]??d),h<i&&u<e){let g=c+h*(e+1)+u,m=g+1,y=g+e+1,A=y+1;o?a.i.push(g,y,m,m,y,A):a.i.push(g,m,y,m,A,y)}}}quad(t,e,i,n,r,o=Os,a=null,c=!1){let l=this.group(t),h=l.p.length/3,u=ih(o);l.p.push(e[0],e[1],e[2],i[0],i[1],i[2],n[0],n[1],n[2],r[0],r[1],r[2]),u.length===4&&Array.isArray(u[0])?l.c.push(...u[0],...u[1],...u[2],...u[3]):l.c.push(u[0],u[1],u[2],u[0],u[1],u[2],u[0],u[1],u[2],u[0],u[1],u[2]),a?l.u.push(...a):l.u.push(0,0,1,0,1,1,0,1),c?l.i.push(h,h+2,h+1,h,h+3,h+2):l.i.push(h,h+1,h+2,h,h+2,h+3)}tri(t,e,i,n,r=Os){let o=this.group(t),a=o.p.length/3,c=Ef(r);o.p.push(...e,...i,...n),o.c.push(...c,...c,...c),o.u.push(0,0,1,0,.5,1),o.i.push(a,a+1,a+2)}face(t,e,i=Os){for(let n=1;n<e.length-1;n++)this.tri(t,e[0],e[n],e[n+1],i)}box(t,e,i,n=Os,r=0,o=0,a=0){let c,l,h;if(Array.isArray(r))[c,l,h]=r;else if(o||a){let p=new on(o,r,a,"YXZ");[c,l,h]=[[1,0,0],[0,1,0],[0,0,1]].map(x=>Ta(Fm(x).applyEuler(p)))}else{let p=Math.cos(r),x=Math.sin(r);c=[p,0,-x],l=[0,1,0],h=[x,0,p]}c=Bi(c,i[0]*.5),l=Bi(l,i[1]*.5),h=Bi(h,i[2]*.5);let u=(p,x,g)=>[e[0]+c[0]*p+l[0]*x+h[0]*g,e[1]+c[1]*p+l[1]*x+h[1]*g,e[2]+c[2]*p+l[2]*x+h[2]*g],f=[u(-1,-1,-1),u(1,-1,-1),u(1,1,-1),u(-1,1,-1),u(-1,-1,1),u(1,-1,1),u(1,1,1),u(-1,1,1)],d=ih(n);for(let p of Q2)this.quad(t,f[p[0]],f[p[1]],f[p[2]],f[p[3]],d)}beam(t,e,i,n,r,o=Os,a=[0,1,0]){let c=Sa(i,e),l=mr(c);Math.abs(l[1])>.999&&(a=[0,0,1]);let h=mr(ba(a,l)),u=ba(l,h);this.box(t,Vi(e,i,.5),[n,r,Math.hypot(...c)],o,[h,u,l])}tube(t,e,i,n=Os,r=7,o=!1){let a=mr(Sa(e[1],e[0])),c=mr(ba(a,Math.abs(a[1])<.93?[0,1,0]:[0,0,1])),l=e.map((h,u)=>{a=mr(Sa(e[Math.min(u+1,e.length-1)],e[Math.max(u-1,0)]));let f=mr(ba(a,c));c=mr(ba(f,a));let d=typeof i=="function"?i(u/(e.length-1)):i;return Wt(r+1,p=>Se(h,Se(Bi(c,Math.cos(p*ye)*d),Bi(f,Math.sin(p*ye)*d))))});this.grid(t,r,e.length-1,(h,u,f,d)=>l[d][f],n),o&&(this.face(t,l[0].slice(0,-1).reverse(),n),this.face(t,l.at(-1).slice(0,-1),n))}ball(t,e,i,n=Os,r=14,o=8){this.grid(t,r,o,(a,c)=>[e[0]+i[0]*Math.sin(c*Math.PI)*Math.cos(a*ye),e[1]+i[1]*Math.cos(c*Math.PI),e[2]+i[2]*Math.sin(c*Math.PI)*Math.sin(a*ye)],n)}flush(t,e=!0,i=e){let n=[];for(let[r,o]of this.groups){if(!o.i.length)continue;let a=Y2(o);r.vertexColors&&a.setAttribute("color",new Ve(o.c,3)),a.setAttribute("uv",new Ve(o.u,2));let c=new le(a,r);c.castShadow=e&&!r.transparent&&(!r.isMeshBasicMaterial||r.alphaTest>.1),c.receiveShadow=i&&!r.isMeshBasicMaterial,n.push(c),t.add(c)}return this.groups.clear(),n}},he=(s,t=.5,e=0,i={})=>new Ls({color:s,roughness:t,metalness:e,vertexColors:!0,side:Ee,...i}),ci=(s,t={})=>new mn({color:s,vertexColors:!0,side:Ee,toneMapped:!1,...t});async function zm(s,t=26e3,e="auto"){let i=new Image;i.decoding="async",i.fetchPriority=e;let n;try{return await Promise.race([new Promise((r,o)=>{i.onerror=()=>o(Error("Image download failed")),i.onload=()=>{i.decode?i.decode().then(()=>r(i),()=>i.naturalWidth?r(i):o(Error("Image decode failed"))):r(i)},i.src=s}),new Promise((r,o)=>{n=setTimeout(()=>o(Error("Image timeout")),t)})])}finally{clearTimeout(n),i.onload=i.onerror=null,i.complete||i.removeAttribute("src")}}function Z2(s){let t=document.createElement("canvas");t.width=t.height=2;let e=t.getContext("2d");return["trees","crowd"].includes(s)||(e.fillStyle={normal:"#8080ff",grass:"#818454",asphalt:"#828083",range:"#868f9a"}[s]||"#b6a793",e.fillRect(0,0,2,2)),t}function Bm(s,t,e,i){let n=Object.entries(s),r={},o=0,a=n.map(async([l,h])=>{let u=l==="light"||l==="sky",f=r[l]=u?Om(l):new _i;u||(["normal","ocean"].includes(l)||(f.colorSpace=si),f.wrapS=f.wrapT=ii,f.anisotropy=l==="asphalt"||l==="normal"?[4,8,8][t]:[2,4,4][t]);let d;try{try{d=await zm(h,15e3,u?"high":"auto")}catch(p){if(h.startsWith("data:"))throw p;await new Promise(m=>setTimeout(m,150));let x=p.message==="Image timeout",g=x&&i?.[l]!==h&&i?.[l]||h;d=await zm(g===h&&x?h+"?retry=1":g,x?10850:15e3,"high")}u?Sf(f,d,l):(f.image=d,f.needsUpdate=!0)}catch(p){console.warn("Using texture fallback",l,p.message),u?Sf(f,null,l):(f.image=Z2(l),f.needsUpdate=!0)}return e?.(++o/n.length),f});function c(l){let h=performance.now(),u=Promise.resolve();return Promise.all(a.map(f=>f.then(d=>(u=u.then(async()=>{l.initTexture(d),performance.now()-h>35&&(await new Promise(requestAnimationFrame),h=performance.now())}),u))))}return{art:r,ready:Promise.all(a),upload:c}}function Vm(s){let t=he(10133673,.626,.08,{map:s.asphalt,normalMap:s.normal,normalScale:new ee(.24,.24),envMapIntensity:.28});t.onBeforeCompile=T=>{T.fragmentShader=T.fragmentShader.replace("#include <map_fragment>",`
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
   `)};let e=he(14403507,.85,.025,{map:s.asphalt,normalMap:s.normal,normalScale:new ee(.47,.47)}),i=he(14868184,.93,.01,{map:s.rock,envMapIntensity:.17}),n=he(16777215,1,0,{map:s.grass,envMapIntensity:.14});n.onBeforeCompile=T=>{T.uniforms.cliffs={value:s.cliff},T.uniforms.rocks={value:s.rock},T.vertexShader=`varying vec3 land;varying vec3 rise;
`+T.vertexShader.replace("#include <begin_vertex>",`
      #include <begin_vertex>
      land=position;rise=normal;
   `),T.fragmentShader=`varying vec3 land;varying vec3 rise;uniform sampler2D cliffs;uniform sampler2D rocks;
`+T.fragmentShader.replace("#include <map_fragment>",`
      vec3 up=abs(normalize(rise));
      vec3 moss=texture2D(map,land.xz*.022).rgb;
      vec3 stone=texture2D(rocks,land.xz*.058+vec2(land.y*.009)).rgb;
      float scale=clamp(up.x/(up.x+up.z+.0001),0.,1.);
      vec3 cliffsRGB=mix(texture2D(cliffs,land.xy*.047).rgb,texture2D(cliffs,land.zy*.046).rgb,scale);
      float angle=1.-smoothstep(.541,.961,up.y+.217*(moss.g-.213));
      float heightDarkening=.89+.14*sin(land.y*.075+land.x*.007);
      vec3 heather=vec3(.81,1.118,1.16)*moss*(.671+stone*1.75);
      diffuseColor.rgb*=mix(heather,cliffsRGB*vec3(.725,.833,.918)*(.743+stone*1.16),angle)*heightDarkening;
   `)};let r=he(16777215,.86,.04,{map:s.cliff,envMapIntensity:.18}),o=he(16250871,.86,.05,{map:s.concrete,envMapIntensity:.32}),a=he(16777215,.61,.23,{envMapIntensity:.34}),c=ci(16777215),l=he(16777215,.75,0,{polygonOffset:!0,polygonOffsetFactor:-1.4,polygonOffsetUnits:-1.5,envMapIntensity:.45}),h=ci(16777215,{map:s.trees,alphaTest:.385}),u=ci(16777215,{map:s.crowd,alphaTest:.43}),f=po([[0,1],[.08,.75],[.24,.354],[.48,.077],[1,0]]),d=he(16775147,.87,.01,{map:s.asphalt}),p=he(16777215,.169,.46,{envMapIntensity:1.38}),x=j2(),g=he(11189985,.29,.476,{map:x,envMapIntensity:.852}),m={value:0},y=(T,C)=>{T.customProgramCacheKey=()=>C,T.onBeforeCompile=N=>{N.uniforms.worldClock=m;let L=C==="trees"?`
          float tip=smoothstep(.54,1.,uv.y);
          transformed.x+=.107*tip*sin(worldClock*1.246+position.z*.214+position.y*.66);
          transformed.z+=.079*tip*sin(worldClock*1.627+position.x*.174+position.y*.72);
       `:C==="pennants"?`
          float d=sin(worldClock*3.12+position.z*1.49+position.x*2.047);
          transformed.x+=.079*d;transformed.z+=.112*d;
       `:`
          float rise=smoothstep(.06,.93,uv.y);
          transformed.y+=.076*rise*sin(worldClock*3.4+position.x*2.3+position.z*.79);
          transformed.x+=.036*rise*sin(worldClock*2.59+position.z*.417);
       `;N.vertexShader=`uniform float worldClock;
`+N.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
`+L)}};y(h,"trees"),y(u,"crowd");let A=ci(854810,{map:po([[0,1],[.58,.717],[1,0]]),transparent:!0,depthWrite:!1,opacity:.57}),_=li(128,128,(T,C,N)=>{T.lineWidth=4,T.strokeStyle="#9aa6ab";for(let L=-4;L<=8;L++)T.beginPath(),T.moveTo(C*L/4,0),T.lineTo(C*L/4+C,N),T.stroke(),T.beginPath(),T.moveTo(C*L/4,N),T.lineTo(C*L/4+C,0),T.stroke()});_.wrapS=_.wrapT=ii;let M=he(6909292,.47,.25,{map:_,alphaTest:.34}),b=K2(),S=ci(16777215,{map:b.map}),E=S.clone();y(E,"pennants");let w=J2(),v=he(16184041,.8,.02,{map:w,envMapIntensity:.24});return{range:s.range,facade:g,time:m,pennant:E,road:t,sand:e,stone:i,field:n,cliff:r,wall:o,solid:a,flat:c,stripe:l,tree:h,crowd:u,glow:f,shade:d,glass:p,shadow:A,wire:M,sign:S,atlas:b,house:v}}function j2(){let s=Le(1549),t=li(1024,768,(e,i,n)=>{e.fillStyle="#152b38",e.fillRect(0,0,i,n);for(let r=0;r<4;r++)for(let o=0;o<6;o++){let a=o*i/6,c=r*n/4,l=i/6-5,h=n/4-5,u=s()<.17,f=e.createLinearGradient(a,c,a+l*.22,c+h);f.addColorStop(0,u?"#57493b":"#1b303e"),f.addColorStop(.45,u?"#b68f60":"#75a0b0"),f.addColorStop(.71,u?"#c9b085":"#526877"),f.addColorStop(1,"#182736"),e.fillStyle=f,e.fillRect(a,c,l,h);let d=s()*.74;if(e.fillStyle="rgba(224,215,190,"+(.12+s()*.36)+")",e.fillRect(a,c,d*l,h),e.fillStyle="#253d48",e.fillRect(a+l*.474,c,4,h),s()<.393){e.fillStyle="rgba(178,169,148,.54)",e.fillRect(a,c,l,h*.3),e.fillStyle="rgba(222,226,211,.52)";for(let p=0;p<7;p++)e.fillRect(a,c+p*7,l,2)}e.fillStyle="rgba(0,6,19,.447)",e.fillRect(a,c,l,h*.083),e.fillStyle="rgba(177,214,218,.24)",e.fillRect(a,c+h*.674,l,h*.315),e.fillStyle="#acc2c4",e.fillRect(a,c+h*.674,l,3),e.fillStyle="#465557",e.fillRect(a,c+h*.692,l,3)}});return t.wrapS=t.wrapT=ii,t}function J2(){let s=Le(9917+Math.imul(45e4,1831565813)),t=li(1024,1024,(e,i,n)=>{let r=document.createElement("canvas");r.width=r.height=256;let o=r.getContext("2d");o.fillStyle="#f9eddc",o.fillRect(0,0,256,256);let a=Le(981);for(let c=0;c<5625;c++)o.fillStyle="rgba(70,57,35,"+a()*.071+")",o.fillRect(a()*256,a()*256,a()*6,a()*8);e.fillStyle=e.createPattern(r,"repeat"),e.fillRect(0,0,i,n);for(let c=0;c<4;c++)for(let l=0;l<4;l++){e.save(),e.translate(l*256,c*256);let h=["#56716b","#565c5a","#475858","#3c5955"][c];e.fillStyle="#d2c2ac",e.fillRect(70,30,118,176),e.fillStyle="#fff7ec",e.fillRect(68,31,116,165);let u=e.createLinearGradient(0,32,0,204);u.addColorStop(0,"#162427"),u.addColorStop(1,["#5d6c70","#a9947d","#485663","#263637"][Math.floor(s()*4)]),e.fillStyle=u,e.fillRect(79,43,94,148),e.fillStyle="#988c7c",e.fillRect(122,41,6,160),e.fillRect(78,93,100,6),s()<.29&&(e.fillStyle="rgba(244,230,207,.61)",e.fillRect(80,44,22+s()*12,142));let f=s()<.165;for(let d of f?[74,126]:[18,183]){e.fillStyle="rgba(52,44,28,.23)",e.fillRect(d+6,43,56,160),e.fillStyle=h,e.fillRect(d,36,51,158),e.fillStyle="rgba(9,25,23,.42)";for(let p=0;p<24;p++)e.fillRect(d+4,46+p*5.8,41,2)}if(e.fillStyle="#9c8d77",e.fillRect(59,195,136,13),e.fillStyle="#fbf2e1",e.fillRect(57,191,140,9),e.fillStyle="rgba(92,68,41,.15)",e.fillRect(0,231,256,7),s()<.37){e.fillStyle="#764d37",e.fillRect(73,174,111,19);for(let d=0;d<60;d++)e.fillStyle=s()<.16?"#c33644":"#41532a",e.beginPath(),e.arc(70+s()*110,152+s()*26,3+s()*9,0,6.29),e.fill()}e.restore()}});return t.wrapS=t.wrapT=ii,t}function K2(){let s="#f6f7ee",t="#d8ff32",e="#101721",i="#fa4b20",n="#2c6ffd",r={},o=li(2048,2048,(c,l,h)=>{let u=(g,m,y,A,_,M,b)=>{r[g]=[m/l,(h-y-_)/h,A/l,_/h],c.save(),c.translate(m,y),c.beginPath(),c.rect(0,0,A,_),c.clip(),c.fillStyle=M,c.fillRect(0,0,A,_),b(A,_),c.restore()},f=(g,m,y,A,_,M,b=900,S=.16,E="center",w="Barlow Condensed")=>{c.save(),c.translate(m,y),c.transform(1,0,-S,1,0,0),c.textBaseline="middle",c.textAlign=E,c.fillStyle=_,c.font=b+" "+A+'px "'+w+'",Arial,sans-serif',c.fillText(g,0,0,M),c.restore()},d=(g,m,y,A,_)=>{c.fillStyle=_,c.beginPath();for(let[M,b]of[[0,0],[.485,0],[1,.5],[.485,1],[0,1],[.5,.5]])c.lineTo(g+M*y,m+b*A);c.closePath(),c.fill()};function p(g,m,y,A,_,M){c.save(),c.translate(g,m),c.transform(1,0,-.265,1,0,0);for(let b=0;b<3;b++)c.fillStyle=b<2?M:_,c.fillRect(-y*.445+b*y*.036,-A*.306,y*.028,A*.612);c.restore(),f("BREAKWATER",g+y*.058,m,A*.915,_,y*.761,900,.218)}u("start",0,0,2048,256,e,(g,m)=>{for(let y=0;y<8;y++)for(let A=-1;A<6;A++)c.fillStyle=(y+A)%2?"#232e38":"#1a222c",c.fillRect(A*61-y*12,y*32,61,32),c.fillRect(g-311+A*61-y*12,y*32,61,32);p(g/2,m/2,1376,218,s,t)}),u("brand",0,256,1024,224,t,(g,m)=>p(g*.5,m*.51,g*.92,m*.89,e,s)),u("track",1024,256,1024,224,e,(g,m)=>{f("PORTO LUME",512,98,162,s,884,900,.185),c.fillStyle=i,c.fillRect(68,179,888,9)}),u("stratos",0,480,768,150,i,(g,m)=>{f("STRATOS",400,78,136,s,533);for(let y=0;y<3;y++)d(27+y*36,31,58,89,e)}),u("volta",768,480,768,150,"#2545d5",()=>f("V O L T A",374,78,101,s,644,800,.09,"center","Barlow")),u("arrow",1536,480,256,224,e,()=>d(30,19,194,184,t)),u("arrow2",1792,480,256,224,i,()=>d(30,19,194,184,s)),u("cut",0,630,768,172,"#07d2bb",()=>{d(24,23,107,126,e),f("SHORTCUT",421,89,130,e,517,900,.08)}),u("line",768,630,768,172,e,()=>{f("APEX   /   MOTOR OIL",387,88,105,t,665,800,.16)});for(let g=0;g<3;g++)u("d"+g,1536,704+g*133,250,133,s,()=>f(String((g+1)*50),125,64,124,e,211,800,0));u("check",1792,704,256,256,s,()=>{c.fillStyle=e;for(let g=0;g<8;g++)for(let m=0;m<8;m++)(m+g)%2&&c.fillRect(m*32,g*32,32,32)});for(let g=0;g<3;g++)u("flag"+g,g*224,802,224,1140,[t,i,e][g],(m,y)=>{c.save(),c.translate(m*.53,y*.52),c.rotate(-Math.PI*.5),g===2?f("PORTO LUME",0,0,143,s,927,900,0):p(0,0,y*.919,m*.82,e,s),c.restore()});let x=["SERPENT PASS","ALTO RIDGE","GALLERIA","MARINA VISTA","EAST GARDENS","SOL VIADUCT","PORTO LUME"];for(let g=0;g<x.length;g++)u("district"+g,672,804+172*g,860,172,e,(m,y)=>{c.fillStyle=t,c.fillRect(0,0,147,y),f("0"+(g+1),72,86,97,e,120,900,.01),f(x[g],494,87,114,s,615,800,.15)});for(let g=0;g<5;g++)u("grid"+g,1536,1110+g*181,240,181,e,(m,y)=>f("0"+(g+1),121,93,156,s,201,900,0));u("wet",1780,1110,268,124,"#087ccb",(g,m)=>{c.fillStyle=e,c.fillRect(5,5,g-10,m-10),c.strokeStyle="#5ddaff",c.lineWidth=7;for(let y=0;y<3;y++){c.beginPath();for(let A=0;A<=80;A++)c.lineTo(15+A,42+y*21+5*Math.sin(A*.128));c.stroke()}f("WET",177,60,93,s,130,900,.09)}),u("switch",1780,1240,268,124,"#ff9531",(g,m)=>{c.fillStyle=e,c.fillRect(5,5,g-10,m-10),c.strokeStyle="#ffad3b",c.lineWidth=10,c.beginPath(),c.moveTo(43,104),c.bezierCurveTo(114,68,1,62,56,28),c.stroke(),c.beginPath(),c.moveTo(29,27),c.lineTo(59,22),c.lineTo(65,48),c.stroke(),f("ESSES",168,59,81,s,140,900,.08)})});o.anisotropy=8;function a(c,l=!1,h=1){let[u,f,d,p]=r[c],x=.0017,g=u+x,m=u+d-x;return l&&([g,m]=[m,g]),[g,f+x,m,f+x,m,f+p-x,g,f+p-x]}return{map:o,uv:a}}var{sin:Lf,cos:Gm,max:$2,min:Df,abs:Rf,PI:t_,sqrt:v3,floor:nh,ceil:_3}=Math,rt=(s,t,e=0,i=0)=>[s.x-s.tz*t+s.tx*i,s.y+s.bank*t+e+s.grade*i,s.z+s.tx*t+s.tz*i],Wm=s=>[[-s.tz,s.bank,s.tx],[s.bank*s.tz-s.grade*s.tx,1,-s.bank*s.tx-s.grade*s.tz],[-s.tx,-s.grade,-s.tz]],St=(s,t,e,i,n,r,o,a,c,l=16777215)=>s.box(t,rt(e,i,n,r),[o,a,c],l,Wm(e));function Hm(s,t,e,i,n,r,o,a,c=null){s.quad(t,rt(e,n,o),rt(e,r,o),rt(i,r,o),rt(i,n,o),a,c)}function Mi(s,t,e,i,n,r,o,a,c,l,h=16777215,u=null){s.quad(t,rt(e,n,c),rt(e,r,l),rt(i,a,l),rt(i,o,c),h,u)}function mo(s,t,e,i,n,r,o,a,c,l=0,h=!1){let u=Gm(l)*a*.5,f=Lf(l)*a*.5,d=(p,x)=>rt(i,n+p*u,r+x*c*.5,o+p*f);s.quad(t.sign,d(-1,-1),d(1,-1),d(1,1),d(-1,1),16777215,t.atlas.uv(e,h))}function Fs(s,t,e,i,n,r,o,a,c,l=0,h=!1,u=!0){let f=Lf(l),d=Gm(l),p=(m,y,A)=>rt(i,n+d*m-f*A,r+y,o+f*m+d*A),x=Wm(i),g=[Se(Bi(x[0],d),Bi(x[2],-f)),x[1],Se(Bi(x[2],d),Bi(x[0],f))];if(s.box(t.solid,p(0,0,.077),[a+.075,c+.07,.12],2700087,g),u)for(let m of[-1,1])s.beam(t.solid,p(m*a*.324,-r-.29,.18),p(m*a*.324,.32*c,.18),.129,.129,7567739);mo(s,t,e,i,n,r,o,a,c,l,h)}function If(s,t,e,i,n=0){let[r,,o]=rt(e,i*e.wall);return!t.open(s,e.s,i,r,o,n)}var Pf=(s,t)=>s>t-481||s<303;function qm(s,t,e){let i=Le(323);for(let n of t.roads){let{ds:r,L:o,loop:a,id:c}=n,l=u=>c?n.base(u.s):u.s,h=104;for(let u=0;u<n.N;u+=h){let f=Df(u+h,n.N),d=u*r,p=f*r,x=n.sample((d+p)*.5),g=new $t,m=new $t,y=new $t,A=new $t,_=c?10:20,M=n.wetZones.find(w=>w.to>d&&w.from<p),b=s.roadWater.surface(M,c===1?e.sand:e.road),S=n.gaps?.find(w=>d<w.end&&p>w.lip),E=S&&d<S.end&&p>S.lip?[[u,Df(f,S.first)],[$2(u,S.last),f]]:[[u,f]];for(let[w,v]of E)v>w&&g.grid(b,_,v-w,(T,C,N,L)=>{let k=n.list[w+L],z=(2*T-1)*(k.w+.09);return[...rt(k,z,0),z/7.8,k.s/7.8]},(T,C,N,L)=>{let k=n.list[w+L],z=l(k),j=ft(k.k*156,-3.3,3.3),V=(2*T-1)*(k.w+.09),O=V-j,G=c===2?.73:!c&&t.inside(z,"tunnel")?.421:1,ct=1-.19*Math.exp(-((Rf(O)-1.2)**2)/1.78)-.06*Math.exp(-(O**2)/18),lt=(.907+i()*.04)*G*ct*(.867+.133*K(1,.85,Rf(2*T-1)));return[lt,lt,lt]});for(let w=u;w<f;w++){if(S&&w>=S.first&&w<S.last)continue;let v=n.list[w],T=n.list[w+1],C=(w+.5)*r,N=l(v),L=!c&&Pf(N,t.L),k=!c&&(t.inside(N,"bridge")||t.inside(N,"viaduct"))||c===2||c===3||n.gaps?.some(O=>O.custom&&C>O.lip-80&&C<O.end+84),z=!c&&t.inside(N,"tunnel"),j=Rf(v.k)>.0042,V=L&&Df(N,t.L-N)<109;if(!c&&w%7<2&&!V){Hm(m,e.stripe,v,T,-.077,.077,.011,14078920);for(let O of[-5.35,5.35])Hm(m,e.stripe,v,T,O-.048,O+.048,.011,11710628)}for(let O of[-1,1]){let G=v.w*O,ct=T.w*O,lt=v.wall*O,At=T.wall*O,Xt=!If(n,t,v,O,1.22),Nt=nh(w/2)%2?14959650:15855588,st=3272906,ht=12104616,ut=j&&!L&&!k&&!c&&!z;if(Xt)(c&&O===1||!c&&w%3===0)&&Mi(m,e.stripe,v,T,G-O*.26,G-O*.12,ct-O*.26,ct-O*.12,.012,.012,c?st:12381153);else{Mi(m,e.stripe,v,T,G-O*.36,G-O*.19,ct-O*.36,ct-O*.19,.01,.01,c?st:15723744),c||Mi(m,e.stripe,v,T,G-O*.474,G-O*.452,ct-O*.474,ct-O*.452,.009,.009,11709088);let yt=ut?1.06:c?.282:.423,te=ut?.072:.015;Mi(m,e.solid,v,T,G,G+O*.213,ct,ct+O*.213,.002,te,ut?Nt:8947840),Mi(m,e.solid,v,T,G+O*.213,G+O*yt,ct+O*.213,ct+O*yt,te,te,ut?Nt:c?st:11578276),Mi(m,e.solid,v,T,G+O*yt,G+O*(yt+.1),ct+O*yt,ct+O*(yt+.1),te,-.01,ut?Nt:6777187),(L||k||ut)&&Mi(m,e.stripe,v,T,G+O*(yt+.13),G+O*(yt+.32),ct+O*(yt+.13),ct+O*(yt+.32),.005,.005,L?14219830:15786948)}if(Mi(g,c?e.sand:e.road,v,T,G+O*.021,lt+.37*O,ct+O*.021,At+.37*O,-.024,-.024,Xt?16182759:L||k?12763321:ut?11840935:14535354,[0,C/6,.5,C/6,.5,(C+r)/6,0,(C+r)/6]),Xt)continue;if(L||z||k||c||N>6367||N>3700&&N<4432){let yt=k?.588:z?.91:1.044;if(Mi(y,e.wall,v,T,lt,lt+.18*O,At,At+.18*O,-.108,yt,ht,[C/5,0,C/5,.46,(C+r)/5,.46,(C+r)/5,0]),Mi(y,e.solid,v,T,lt+.18*O,lt+.614*O,At+.18*O,At+.614*O,yt,yt,15131871),Mi(y,e.solid,v,T,lt+.614*O,lt+.59*O,At+.614*O,At+.59*O,yt,-.33,7763057),Mi(y,e.solid,v,T,lt+.037*O,lt+.041*O,At+.037*O,At+.041*O,.26,.306,L?2238767:c?1749912:14651426),k&&(Mi(y,e.solid,v,T,lt+.25*O,lt+.25*O,At+.25*O,At+.25*O,.963,1.058,8952218),w%2===0&&St(y,e.solid,v,lt+.273*O,.817,0,.142,.51,.15,9674658)),(L||N>6485)&&nh(w/5)%5!==0&&nh(w/5)*5+5<=n.N){let te=["brand","track","stratos","volta","line"][nh(w/25)%5],F=w%5,se=e.atlas.uv(te,O>0),Ut=(se[2]-se[0])/5,Ct=se[1],Rt=se[5],qt=se[0]+Ut*F,It=qt+Ut;Mi(A,e.sign,v,T,lt+.008*O,lt+.12*O,At+.008*O,At+.12*O,.109,.948,15987700,[qt,Ct,qt,Rt,It,Rt,It,Ct])}}else{for(let[yt,te,F,se,Ut]of[[.337,.456,7567224,.096,.015],[.455,.537,9673371,.015,.095],[.534,.648,9211017,.095,.016],[.646,.748,12568001,.016,.087]])Mi(y,e.solid,v,T,lt+se*O,lt+Ut*O,At+se*O,At+Ut*O,yt,te,F);w%3===0&&(St(y,e.solid,v,lt+.187*O,.267,0,.15,1.12,.115,6712431),w%9===0&&St(y,e.flat,v,lt+.147*O,.829,0,.111,.092,.09,O>0?16772064:16736307))}let vt=O*.592;Mi(y,e.wall,v,T,lt+vt,lt+vt,At+vt,At+vt,-.024,k?-1.786:-1.34,9603192,[C/5,.32,C/5,0,(C+r)/5,0,(C+r)/5,.32])}k&&Mi(y,e.solid,v,T,-v.wall-.55,v.wall+.55,-T.wall-.55,T.wall+.55,-1.754,-1.754,9277838)}for(let w of n.peaks)if(!(w.s<d-168||w.s>p+70)){for(let v=0;v<7;v++){let T=w.s+(v-3)*15;if(T<d||T>=p||w.v>53&&v%2===0||S?.voidAt(T,2))continue;let C=n.sample(T),N=-w.sign;if(!If(n,t,C,N,2))continue;let L=C.wall+.78;Fs(A,e,w.k*N<-.012?"arrow2":"arrow",C,N*L,1.82,0,1.84,1.46,.88*N,w.sign<0)}if(w.v<44&&!c)for(let v=1;v<=3;v++){let T=w.s-53*v-36;if(T<d||T>=p||S?.voidAt(T,2))continue;let C=n.sample(T),N=-w.sign;If(n,t,C,N,2)&&Fs(A,e,"d"+(v-1),C,N*(C.wall+.687),1.934,0,2.25,1.19,.417*N)}}for(let w of n.peaks)if(!(w.s<d||w.s>=p||w.v>47))for(let v=0;v<7;v++){let T=w.s-36-i()*72,C=i()*6-3,N=i()*52+11;if(!n.gaps?.some(L=>T<L.end&&T+N>L.lip)&&!n.wetZones.some(L=>T<L.to&&T+N>L.from))for(let L of[-1,1])m.grid(e.stripe,1,10,(k,z)=>{let j=n.sample(T+z*N);return rt(j,C+L*.848+w.sign*z*z*.757+.169*k,.01)},(k,z)=>{let j=.052-.019*Lf(z*t_);return[j,j,j*1.04]})}s.addChunk(x,g,m,y,A)}}}var Xm="BgMGAwQDAwMDAwQDBAMEAwUDBAMEAwQDBAMEAwQDBAMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAgMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAgMCAwIDAwMDAwIDAgMDAwMDAgMCAwIDAwMCAwMDAgMCAwIDAgMCAwIDAgMCAwIDAgMDAwIDAgMCAwIDAgMDAwIDAgMCAwIDAwMDAwMDAwMDAwMDAwMDAwQDAwMDAwQDBAMEAwQDBAMEAwUDBQMEAwUDBQMEAwQDBQMFAwUDBAMEAwUDBQMFAwYDBgMFAwUDBgMGAwYDBgMGAwcDBgMGAwcDBwMIAwcDBwMIAwcDBwMHAwgDCAMIAwkDCAMIAwgDCQMIAwgDCAMIAwkDCQMJAwkDCQMJAwkDCQMJAwoDCQMKAwkDCQMKAwoDCgMKAwoDCgMKAwoDCgMKAwoDCgMKAwoDCwMKAwoDCwMLAwsDCgMKAwsDCwMKAwsDCwMKAwoDCwMLAwsDDAMLAwsDDAMLAwoDCgMLAwsDCwMLAwwDCwMMAwsDDAMMAwwDDAMMAwwDDAMMAwwDDAMMAw0DDQMNAw4DDQMNAw0DDgMOAw0DDgMOAw0DDQMOAw8DDgMOAw4DDwMPAw4DDgMPAxADDwMQAxADEAMQAxEDEQMRAxEDEgMSAxMDFAMUAxQDEwMTAxUDFQMWAxUDFQMVAxYDFgMWAxYDGAMUAxgDFgMUAxUDFwMYAxYDFwMYAxcDGAMaAxoDGQMaAx0DGQMZAxkDGAMZAxoDGwMbAxsDGwMcAxwDHQMcAxwDHQMeAx4DHwMfAx8DHgMfAyADHwMgAyEDIgMiAyMDIwMkAyUDJAMmAygDKAMpAycDKAMqAykDKgMqAysDKgMrAywDLAMsAywDKwMrAysDLAMsAywDLAMtAy0DLQMuAy8DLwMwAzADMQMyAzQDNAMyAzIDNAM2AzYDNQM2AzcDNgM1AzUDNgM3AzcDNgM2AzgDOQM6AzoDOgM6AzsDOgM7AzwDPQM/Az8DPwM+Az0DPwM+Az0DPwNAA0ADQQNBA0IDQANBA0IDQwNDA0MDRANEA0MDQwNEA0UDRgNGA0gDSgNIA0cDRwNUA1QDVANUA1MDUwNSA1MDTgNPA08DTgNPA1EDUQNPA1IDUQNSA1MDUgNUA1MDVANUA1UDVgNUA1IDVANVA1gDWANYA1oDWgNaA1oDXQNaA14DXQNbA1oDWgNcA2ADYANfA18DYANcA1wDXANeA2ADZQNoA2gDaQNmA2UDZQNmA2UDZQNmA2YDZwNlA2YDZwNsA2YDZANjA2gDaANoA2UDZANlA2YDZwNmA2YDZwNnA2YDZANmA2YDZgNjA2ADYANiA2MDYQNjA2MDYQNjA2IDYQNgA2ADYQNiA2ADXQNZA1kDWwNcA1oDWwNcA1sDWwNbA1wDWwNbA1wDXANcA1sDXANdA1wDWwNcA14DXwNfA2ADXgNeA2ADYANgA18DXQNcA1sDXQNeA2ADYANeA14DXgNdA10DXwNfA14DYQNgA10DXANbA1wDXgNeA18DXwNcA1wDYANfA2ADYANfA14DXgNdA10DYANhA2ADXgNhA14DXgNfA18DXwNeA18DXgNgA2EDYANgA18DYwNpA2YDaANmA2YDYQNkA2YDZgNkA2MDYwNhA2EDYwNgA2MDYwNiA2IDZANnA2QDZgNiA2MDaANoA2gDaANnA2gDaQNrA2sDaQNpA2oDagNsA2wDbQNrA20DcANtA24DbwNuA24DbwNvA24DcgNvA3ADcgNyA24DcgNwA3IDcgN0A3MDcwNzA3EDdAN2A3QDcQN0A3QDcgN0A3IDcQNyA3IDcgNyA3IDcgNyA3MDcwNzA3MDdAN0A3QDdQN1A3UDdQN0A3UDdQN1A3UDdQN1A3UDdQN1A3UDdQN1A3YDdgN2A3YDdgN2A3YDdgN2A3YDdwN3A3gDeAN4A3gDeQN5A3kDegN6A3oDewN7A3sDewN7A3sDewN7A3sDewN7A3sDewN7A3sDewN7A3sDewN7A3sDewN7A3sDewN7A3sDewN8A3wDfAN8A30DfQN9A30DfQN9A34DfgN+A34DfgN+A38DfwN/A38DfwOAA4EDgAOBA4EDgQOBA4EDgQOBA4EDgQOBA4IDggOCA4IDggODA4MDgwOEA4QDhQOFA4UDhQOGA4YDhgOGA4YDhgOGA4YDhwOGA4YDhgOHA4cDiAOHA4gDiAOJA4kDiQOKA4oDigOIA4oDigOLA4sDiwOKA4kDiQOLA4sDigOLA4sDjAOLA4oDgwOEA4MDgwOEA4QDhAOFA4UDhQOJA4kDiAOIA5EDiwOLA4sDiwOLA4gDiwOLA4sDiwOPA4gDjQOJA4gDiAOKA4oDiQOJA4gDiAOIA4kDiAOJA4sDiwOMA4sDiwOLA4wDjAONA40DjQONA40DjQOOA44DjwORA5EDkQOSA5IDkgOSA5EDkgOTA5EDkQORA5EDkQORA5EDkQOSA5EDkgOSA5EDkgOSA5IDkgOSA5IDkgOTA5MDkwOUA5QDlAOUA5QDlAOUA5QDlQOWA5YDlgOVA5UDlQOVA5UDlQOWA5UDlgOWA5cDlwOYA5gDlwOXA5cDmAOYA5cDmAOdA5gDlwOXA5cDlwOXA5cDlwOXA5cDlwOYA5gDmQOZA5sDmgObA6ADogOfA54DngOeA58DoAOgA6IDogOkA6QDogOiA6IDogOjA6QDpAOkA6QDpgOmA6UDpgOmA6YDpwOnA6cDqAOoA6gDqAOpA6gDqQOpA6kDqQOpA6kDqQOpA6kDqQOpA6kDqQOqA6oDqgOqA6oDqwOsA64DrwOvA7ADsQOyA7IDtQO1A7UDtgO3A7YDtwO3A7gDuAO3A7cDuAO4A7kDuQO5A7oDugO6A7sDuwO8A70DvQO9A74DvgO+A74DvwO/A8ADwAPAA8EDwgPEA8UDxgPGA8cDxwPJA8oDygPLA8wDzAPOA84DzwPQA9AD0gPSA9ID0wPTA9UD1QPXA9cD2APYA9kD2QPXA8wDygPHA8kDyAPHA8cDxgPJA8YDywPLA8oDzQPLA8sDywPKA8oDyQPJA8gDxwPHA8YDxgPFA8UDxQPFA8QDxAPEA8MDwwPDA8MDwgPCA8EDwQPBA8IDwgPCA8IDwQPAA8ADvwO+A74DvQO9A7wDvAO9A7sDuwO7A7sDuAO3A7YDtgO1A7UDtAO0A7QDswOzA7MDswOyA7EDsQOwA7ADrwOvA68DrgOuA64DrgOtA60DrQOtA60DrAOrA6sDqwOrA6sDqwOrA6oDqgOuA6wDrQOtA6wDrAOrA6sDqgOrA6oDqgOqA6oDqgOqA6oDqgOrA6oDqgOqA6oDqwOpA6kDqQOoA6gDqAOnA6cDpwOmA6YDpgOlA6UDpQOlA6UDpQOlA6QDpAOkA6cDpwOkA6QDpAOkA6MDowOiA6IDoQOhA6EDoAOgA58DngOdA50DnQOcA5sDmgOaA5kDmQOZA5kDmgOZA5kDmQOYA5gDmAOXA5cDlgOWA5UDlQOVA5UDlAOTA5IDkgORA5ADjwOOA40DiwOLA4oDigOJA4kDiAOIA4YDhgOFA4UDhQOFA4UDhQOEA4QDhQOEA4QDgwODA4MDgwODA4MDggOCA4IDggOCA4IDgQOBA4ADfwN/A38DfgN+A34DfgN/A38DfwN+A34DfgN+A3wDfAN8A3wDewN6A3kDeQN5A3kDeQN5A3kDeQN5A3kDeQN5A3kDeQN5A3kDeQN5A3kDeAN4A3gDeAN3A3cDdwN2A3YDdgN2A3YDdQN1A3YDdQN1A3YDdgN2A3YDdgN2A3UDdgN2A3UDdANzA3IDcQNvA28DbQNtA20DagNqA2oDaANoA2UDZgNkA2MDYgNhA2ADXwNeA14DXANbA1oDWQNZA1gDVwNXA1UDVANTA1EDTwNPA04DTANIA0UDRANAAz8DNgM1AzQDMwMyAzEDMAMuAy4DLAMsAyoDKQMpAycDJgMlAyQDJAMjAyMDIQMgAx8DHgMfAx0DHAMcAxwDHAMaAxkDGAMYAxkDFwMXAxcDFgMVAxUDFAMUAxQDFAMVAxUDEwMTAxMDEwMSAxIDEgMSAxEDEQMRAxEDEAMQAw8DDwMPAw8DDwMQAxADDwMPAw0DDgMOAw4DDgMPAw8DDwMPAw8DDwMPAw8DDgMOAw4DDgMOAw0DDgMOAw0DDQMNAwwDDQMMAwwDDQMNAwwDDAMMAwoDCgMLAwsDCwMMAwoDCgMJAwkDCQMJAwkDCAMIAwkDCQMIAwgDCAMIAwcDBgMGAwUDBQMEAwMDAwMCAwIDAgMBAwEDAQMAAwED/wL+Av0C/QL9Av0C/QL9Av4C/QL9Av0C/QL8AvwC+wL6AvoC+gL6AvkC+QL4AvgC+AL4AvgC+AL3AvcC9wL3AvcC+AL3AvcC9gL1AvUC9QLzAvMC8wLyAvIC8gLyAvEC8QLwAvAC7wLuAu4C7gLuAu8C8QLxAvAC8QLyAvIC8gLyAvMC8wL0AvQC9AL0AvUC9QL0AvQC9ALzAvMC8wLzAvIC8gLxAvEC8QLxAvAC9gLwAvAC8ALwAvAC8ALwAvIC8gLuAu4C7gLuAu0C7QLtAuwC7ALsAuwC7ALtAuwC8QLwAuwC7ALsAuwC6wLrAusC6gLqAuoC6wLrAusC6wLrAuoC6gLrAusC6gLqAukC6QLoAugC5wLmAuQC4wLjAuQC4wLjAuMC4wLjAuEC4QLhAuEC5ALhAuIC4gLgAuAC4wLjAuEC4QLiAuMC4gLeAt4C3wLfAt0C3ALcAtwC2wLbAtsC2wLaAtkC2QLaAt4C2wLZAtwC3ALZAtsC2wLaAtkC2wLaAtoC2gLaAtkC2QLaAtoC2wLbAtsC3ALcAtwC3ALcAt4C3gLgAt8C3gLeAtsC3QLdAt0C3gLfAuAC3gLdAt0C3QLeAt4C3gLcAtwC3ALfAt8C3gLeAt4C3QLdAt4C3QLdAt0C3gLeAt0C4ALeAuAC3wLfAt4C3gLfAt0C3gLfAt8C3wLgAt8C3wLfAt8C3wLeAt8C4ALfAuAC4ALgAuAC4ALgAuAC4ALhAuEC4QLiAuIC4gLiAuIC4gLjAuMC5ALkAuQC5ALlAuUC5QLmAuYC5gLmAuYC5wLoAugC6ALoAuYC5wLnAucC5gLmAuYC5QLlAuQC5ALjAuMC4wLjAuMC4wLjAuMC4wLkAuQC4wLkAuQC5QLkAuIC4gLiAuIC4wLjAuEC4QLhAuAC4QLgAuEC4QLhAuAC4QLiAuIC4wLjAuQC5ALkAuQC5ALlAuUC5QLlAuYC5wLnAucC5wLoAugC6ALoAucC5wLmAuYC5wLnAugC6ALpAucC6QLqAuoC6QLpAukC6QLqAuoC6wLrAusC6wLsAuwC7ALtAu0C7gLuAu4C7gLuAu8C8ALwAu8C8ALwAvEC8QLxAvIC8QLxAvMC8wLyAvMC9AL0AvQC9AL1AvUC9gL2AvcC9wL2AvYC9wL3AvgC+AL4AvgC9wL3AvkC+AL4AvkC+gL6AvkC+QL5AvcC9wL3AvcC9AL0AvcC9QL0AvgC9wLzAu8C8AL4AvYC8wLzAvQC8wLyAvIC8gLvAu8C7QLrAvEC8QLtAu0C6wLsAusC7ALqAugC6ALpAukC5wLnAugC6ALmAuwC7ALqAuoC6ALoAugC5gLmAuYC5wLmAuYC5gLlAuYC5QLlAusC5QLmAuYC6wLrAuoC6QLmAuUC5ALkAuYC5gLiAuIC4wLjAuMC4QLkAuIC4QLiAuAC3wLfAt4C3gLeAt4C3gLdAt0C3gLeAt4C3ALcAt0C3QLdAtwC3ALeAt4C2wLaAtsC2gLaAtkC2QLZAtkC2QLXAtcC1wLXAtcC2QLcAtgC1wLXAtYC1QLXAtgC1ALVAtYC2ALTAtMC1ALSAtIC0wLVAtUC1QLTAtYC1gLVAtEC0gLUAtQC1ALTAtIC0gLRAtEC0QLRAtEC0ALRAs8CzwLPAtEC0QLRAtACzwLOAs8CzQLNAs4CzgLNAs0CzQLNAssCywLMAssCywLLAssCzALLAsoCzALKAssCygLKAsoCygLKAsoCygLLAssCygLKAsoCyQLKAsoCzALKAsoCyQLKAskCygLKAssCygLLAssCywLLAssCzALMAswCywLLAssCygLJAskCyQLJAskCyALIAskCyALIAsgCyALHAsgCyALIAsgCyALHAsgCyALHAscCxwLHAscCxwLHAscCxwLGAsYCxwLHAsYCxgLGAsYCxgLFAsYCxQLFAsUCxQLFAsUCxQLFAsUCxQLFAsUCxQLEAsQCxQLFAsUCxALEAsUCxQLFAsYCxQLGAsYCxgLGAsYCxgLHAsgCyALIAsgCyALJAskCyQLJAsoCywLMAswCzQLNAs0CzQLNAs0CzQLNAs4CzQLOAs4CzwLQAtAC0QLSAtIC0wLTAtMC1ALUAtQC1ALVAtUC1gLWAtYC1wLWAtYC1gLWAtYC1QLVAtUC1QLWAtYC1gLWAtYC1gLWAtgC1wLXAtcC1wLXAtcC1wLXAuIC4gLiAuIC4gLiAtoC2gLaAtoC2gLaAtsC2ALbAtUC1ALUAtQC0wLTAtIC0gLSAtIC0gLSAtIC0gLRAtEC0QLRAtEC0QLRAtIC0wLTAtMC1ALUAtQC1ALUAtQC1ALUAtMC0wLSAtIC0QLRAtEC0gLSAtEC0QLSAtIC0gLSAtMC0wLTAtIC0gLSAtMC0wLVAtUC1QLWAtcC2ALYAtgC2QLaAtkC2wLbAt8C4ALiAuMC5gLoAukC6QLrAu0C7gLuAu4C8ALxAvEC8gLyAvMC9AL0AvQC9AL1AvUC9gL2AvcC+AL4AvkC+QL+Av4C/QL9Av0C/QL8AvwC/QL9Av4C/wL+Av4C/gL/Av8CAAMCAwIDBQMFAwUDCAMEAwYDBgMIAwYDBwMHAwgDCQMKAwoDCgMKAwcDCgMJAwoDCgMJAwoDCgMKAwoDCwMLAwsDDAMMAw0DDQMOAw4DDgMPAxADEAMQAxADEQMRAxEDEQMRAxEDEgMSAxMDFAMUAxUDFgMWAxcDGAMZAxoDGgMbAxwDHAMdAx0DHgMfAx8DIAMhAyIDIgMjAyQDJAMkAyUDJQMnAycDKAMlAyUDKAMnAycDKAMpAyUDJQMmAyYDJwMmAycDJwMoAykDKQMqAyoDKwMrAywDLAMsAy0DLgMtAy4DLgMuAy8DLwMwAzEDMQMyAzIDMwMzAzQDNQM1AzUDNQM2AzUDNQM2AzYDNgM2AzcDNwM4AzkDOQM5AzoDOgM6AzsDOwM8AzwDPQM8Az0DPQM+Az0DPQM+Az4DPgM+Az8DPwM/Az8DPwNAA0EDQANBA0EDQQNCA0IDQgNDA0MDQwNDA0QDRANEA0QDRQNFA0UDRQNFA0YDRgNHA0cDSANIA0kDSQNKA0sDSwNLA0wDTANNA00DTQNNA00DTgNOA04DTwNPA08DTwNQA1ADUQNRA1EDUQNSA1IDUwNTA1MDVANUA1UDVQNWA1YDVgNWA1cDVwNXA1gDWANZA1kDWQNaA1oDWwNbA1sDWwNcA1wDXQNdA10DXgNeA14DXgNfA18DXwNfA2ADYANhA2EDYgNiA2MDZANlA2UDZgNnA2cDaANoA2kDaQNqA2sDbANsA20DbgNuA28DbwNwA3EDcQNyA3MDcwN0A3UDdgN2A3YDdgN3A3cDdwN4A3gDeAN5A3kDeQN6A3oDegN6A3sDfAN8A3wDfAN9A30DfgN+A38DfwOAA4ADgAOBA4EDggODA4IDggOCA4IDgwOEA4QDhAOEA4QDhAOEA4QDhQOEA4UDhQOFA4UDhgOGA4YDhwOHA4cDhwOHA4gDiAOJA4kDiQOJA4kDigOKA4oDiwOLA4wDjAOMA4wDjgOOA44DjwOPA48DkAORA5IDkgORA5IDkgOTA5IDkQORA5IDkgOSA5EDkQORA5EDkAOQA5ADjwOQA5ADkAOQA5ADkAOQA5ADkAOQA48DkAOPA48DkAOPA48DjwOPA48DkAOQA5ADkAOQA5EDkQORA5EDkQORA5IDkgOTA5MDkwOTA5MDkwOVA5UDlQOWA5YDlgOXA5cDmAOYA5kDmgOaA5oDmwOcA50DnQOeA54DnwOgA6ADogOjA6QDpAOlA6UDpgOmA6UDpAOlA6UDpQOlA6UDpQOlA6UDpAOkA6QDpAOkA6QDpAOkA6QDpAOkA6QDpAOkA6QDpAOlA6UDpQOlA6UDpgOmA6UDpgOmA6YDpgOlA6UDpQOlA6QDpAOkA6QDpAOjA6MDowOjA6IDogOhA6EDoQOhA6EDoQOgA6ADoAOfA6ADoAOfA58DnQOfA58DnwOfA58DnwOfA58DnwOfA58DnwOfA50DnwOcA54DnAOdA5sDmwOdA50DnAOcA5oDmgOaA5gDmgOZA5kDoQOkA6QDowOlA6UDpAOdA6MDpAOaA5oDmgOhA5kDngOaA5wDnQOdA50DngOeA50DnQOeA50DnQOdA50DnQOcA58DpAOkA6QDpwOkA6QDpAOkA6MDoAOiA6MDowOfA6IDoAOhA6YDpQOlA6UDowOhA5sDmwOcA50DnQOeA58DoAOhA6EDogOiA6MDowOiA6MDpAOkA6QDpAOmA6cDpwOnA6cDqAOoA6kDqQOpA6YDpgOkA6MDowOiA6EDoQOhA6ADnwOfA54DnQOdA5wDmwObA5oDmgOZA5gDmAOYA5cDlwOXA5cDlwOWA5UDkwOTA5EDkAOPA40DjAOLA4oDiQOJA4gDhwOHA4YDhQOFA4UDhAOEA4QDgwODA4IDggOBA4ADgAN/A34DfgN9A3wDfAN8A3sDegN5A3kDeAN3A3cDdwN2A3YDdQN2A3UDdQN0A3QDdAN0A3QDdAN0A3QDdAN0A3QDdAN0A3MDcwNxA3EDcANvA24DbQNtA2wDawNrA2sDawNrA2oDagNqA2oDagNpA2oDaQNpA2kDaQNpA2kDaANoA2gDZwNnA2YDZgNmA2UDZgNlA2UDZANkA2QDZANkA2QDZANkA2QDZANkA2QDZANkA2QDZANkA2MDYwNjA2IDYgNiA2EDYQNhA2EDYQNhA2EDYQNhA2EDYQNgA2ADYANgA18DXwNfA18DXgNeA14DXgNeA14DXgNdA10DXQNdA10DXQNdA1wDXANcA1wDXANcA1wDXANcA1wDXANcA1wDXANcA1wDXANcA1wDXANcA1sDXANcA1wDXANcA1wDXANcA1sDWwNcA1sDWwNcA1wDWwNaA1kDWQNZA1gDWANZA1kDWQNZA1kDWgNaA1oDWQNZA1kDWQNZA1gDWANYA1gDVwNXA1cDVgNWA1YDVgNWA1YDVQNVA1UDVQNVA1QDUwNTA1MDUgNSA1IDUgNSA1EDUQNRA1EDUANQA1ADUANPA08DTwNPA08DTwNOA04DTgNOA04DTwNPA04DTgNOA04DTQNOA04DTgNNA00DTQNNA00DTgNOA0wDTQNOA0wDTQNNA00DTQNNA0wDTANMA0wDTQNMA0wDTANMA0wDTANNA00DTQNNA00DTQNKA00DTQNNA04DSwNLA0sDSwNOA00DTQNNA00DSgNMA0oDSANLA0sDSwNFA0kDSQNJA0QDRANFA0oDTANEA0cDSANIA0UDSANIA0UDRQNFA0gDSANIA0UDSgNFA0QDRwNFA0QDRANHA0cDRgNIA0gDQQNBA0MDQwNGA0YDQwNCA0cDSANIA0cDRQM/Az8DQQM+Az4DPgM+Az0DPAM8AzwDPAM7AzsDQANCA0IDQgNCA0EDPAM8Az8DPQM8AzwDQgNCAzsDOwM+A0EDPwM+Az0DOwM8AzwDPAM8Az4DPAM8AzwDPAM8AzwDOwM7AzsDOwM6AzoDOQM5AzoDOQM5AzkDOQM5AzgDOAM4AzgDNwM3AzcDNgM2AzYDNgM2AzYDNgM2AzUDNQM1AzUDNAM0AzQDNAM0AzQDNAM0AzQDNAMzAzIDMgMyAzIDMgMyAzIDMgMyAzEDMAMwAzADMAMwAzADLwMuAy8DLgMuAy0DLQMtAy0DLQMtAywDLAMsAysDLAMsAysDKwMrAyoDKgMqAyoDKgMqAysDKgMqAyoDKQMqAyoDKgMpAykDKAMoAygDKAMoAycDJwMnAycDJgMmAyYDJgMmAyYDJQMlAyQDJQMmAyQDJAMkAyMDIwMiAyEDIQMhAyIDIgMhAyADIQMfAx8DIAMfAx8DHgMeAx4DHgMeAx4DHgMhAx8DHwMeAx4DHQMeAx0DHQMdAxwDHAMcAxwDHQMcAx0DHQMcAxwDHQMeAx0DHQMdAx0DHAMcAx0DHQMcAxwDHAMbAxsDGwMbAxoDGgMaAxoDGgMaAxoDGQMaAxoDGgMaAxoDGQMZAxkDGQMZAxkDGQMZAxgDGAMXAxcDGAMWAxUDFgMSAxUDFAMSAxQDEwMSAxIDEQMQAxADEAMRAxADEAMPAw8DDgMOAw4DDQMNAw0DCwMKAwoDCQMJAwkDCAMHAwcDBwMHAwYDBgMGAwUDBAMEAwQDBAMCAwMDAwMCAwIDAgMBAwEDAQMBAwEDAAMAA/8C/gL+Av4C/gL9Av0C/gL9Av4C/gL+Av4CAAP/Av8C/gL/Av8C/QL+Av4C/gL9Av0C/gL+Av4C/gL+Av8CAAMAAwADAAMAAwMDAwMDAwQDAgMFAwoDBAMEAwMDAwMEAwQDBAMEAwQDBQMFAwUDBQMEAwQDBQMEAwQDBAMFAwUDBgMGAwYDBAMFAwUDBQMFAwQDAwMEAwQDBgMFAwYDBgMGAwcDBwMGAwYDBgMHAwcDBgMHAwcDBwMJAwgDCAMHAwYDBgMGAwcDBwMFAwUDBQMGAwcDBwMHAwcDBgMHAwgDCAMIAwgDCAMIAwgDCAMIAwcDBwMIAwgDCAMHAwcDCAMIAwcDBwMGAwcDCAMIAwgDCAMIAwgDBwMGAwYDBgMFAwQDBQMGAwYDBgM=";var sh=`
 vec3 solSwell(vec2 p,float time){
   vec2 u=vec2(.091,.037),v=vec2(-.029,.138);
   float a=dot(p,u)-1.14*time,b=dot(p,v)-1.46*time;
   vec2 grad=.113*cos(a)*u+.062*cos(b)*v;
   return vec3(.113*sin(a)+.062*sin(b),grad);
 }
`;function Ym(s,t,e){let{N:i,M:n,ys:r,st:o,dx:a,dz:c}=s,l=new Uint8Array(r.length*2);for(let p=0;p<r.length;p++)l[2*p]=Math.max(0,Math.min(255,Math.round(179+r[p]*8)));let[h,u]=t.zones.bridge;for(let p=h;p<u;p+=2.4){if(t.gap.voidAt(p))continue;let x=t.main.sample(p),g=x.x-x.y*e.x/e.y,m=x.z-x.y*e.z/e.y,y=Math.round((g-a)/o),A=Math.round((m-c)/o);for(let _=A-4;_<=A+4;_++)for(let M=y-4;M<=y+4;M++){let b=a+o*M-g,S=c+o*_-m,E=2*(_*(i+1)+M)+1,w=Math.abs(S*x.tx-b*x.tz),v=Math.abs(b*x.tx+S*x.tz),T=Math.min(1,(x.wall+3-w)*.23,(4.76-v)*.36);T>0&&(l[E]=Math.max(l[E],Math.round(255*T)))}}let f=new zi(l,i+1,n+1,ls,mi);f.minFilter=f.magFilter=Ye,f.needsUpdate=!0;let d=new fe(a-.5*o,c-.5*o,1/((i+1)*o),1/((n+1)*o));return{coast:{value:f},bounds:{value:d}}}var rh=class{constructor(t){this.world=t,this.boats=new $t,this.origins=new Map,this.breakers=new $t,this.edge=new Ae({uniforms:{foam:{value:t.foam},clock:t.m.time},transparent:!0,depthWrite:!1,side:Ee,forceSinglePass:!0,vertexColors:!0,vertexShader:sh+`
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
       }`})}moor(t,e,i,n,r,o,a=!1){let c=Math.sin(r),l=Math.cos(r);this.breakers.grid(this.edge,2,n>12?5:2,(h,u)=>{let f=i*(h*2-1),d=n*(u*2-1);return[t+l*f+c*d,0,e-c*f+l*d]},[a?1:0,o,0])}anchor(t,e,i,n,r){for(let[o,a]of this.boats.groups){let c=this.origins.get(o)||[];for(let l=c.length/2;l<a.p.length/3;l++)c.push(t,e);this.origins.set(o,c)}this.moor(t,e,i,n,r,.55)}finish(){let{scene:t,m:e}=this.world;for(let i of this.boats.flush(t,!1,!1)){let n=this.origins.get(i.material);i.geometry.setAttribute("mooring",new Ve(n,2));let r=i.material=i.material.clone();r.customProgramCacheKey=()=>"sol-buoyancy",r.onBeforeCompile=o=>{o.uniforms.tide=e.time,o.vertexShader=`uniform float tide;attribute vec2 mooring;
`+sh+o.vertexShader.replace("#include <begin_vertex>",`
         #include <begin_vertex>
         vec3 a=solSwell(mooring,tide);
         vec2 offset=position.xz-mooring;
         transformed.y+=a.x+dot(offset,a.yz);
         transformed.xz-=a.yz*position.y;
       `)}}this.breakers.flush(t,!1,!1),this.origins.clear()}};var{min:zs,max:gr,abs:ah,sin:e_,cos:i_,exp:n_,sqrt:s_,floor:lh,hypot:k3}=Math,oh=(s,t)=>{let e=Math.imul(s,16369)^Math.imul(t,72467);return e=Math.imul(e^e>>>13,1274126177),((e^e>>>16)>>>0)/2147483648-1};function go(s,t){let e=lh(s),i=lh(t),n=K(0,1,s-e),r=K(0,1,t-i);return Q(Q(oh(e,i),oh(e+1,i),n),Q(oh(e,i+1),oh(e+1,i+1),n),r)}function Uf(s,t){return go(.006*s,.006*t)*.56+go(.019*s,.019*t)*.25+go(.039*s,.039*t)*.133+go(.083*s,.083*t)*.057}function Nf(s,t,e,i,n,r){return r*n_(-(((s-e)**2+(t-i)**2)/(n*n)))}function r_(s,t){let e=Uf(s,t),i=gr(0,(1e3-t)*.089)+Nf(s,t,836,-180,369,195)+Nf(s,t,1520,-618,321,153)+Nf(s,t,527,210,271,121),n=1;return n*=K(-80,258,s+41*e),n*=1-K(1680,2190,s+120*e),n*=1-K(752,1080,t+146*e),-46+n*(i+37+e*(.53*i+38))}function Zm(s,t){if(t?.ys?.length===192237&&t?.dist?.length===192237)return Qm(t.ys,t.dist,416,460,-376,-1510,6.5);let c=new Float32Array(192237).fill(290*290),l=new Array(192237),h=new Float32Array(192237),u=new Float32Array(192237),{inside:f}=s;for(let d of s.roads)for(let p=0;p<=d.N;p+=4){let x=d.list[p];x.roadId=d.id;let g=Math.round((x.x- -376)/6.5),m=Math.round((x.z- -1510)/6.5);for(let y=gr(0,m-44);y<=zs(460,m+44);y++){let A=-1510+y*6.5,_=(x.z-A)**2;for(let M=gr(0,g-44),b=y*417+M;M<=zs(416,g+44);M++,b++){let S=-376+M*6.5,E=(S-x.x)**2+_;E<c[b]&&(c[b]=E,l[b]=x)}}}for(let d=0,p=0;d<=460;d++)for(let x=0;x<=416;x++,p++){let g=-376+x*6.5,m=-1510+d*6.5,y=l[p],A=r_(g,m);if(c[p]=s_(c[p]),y){let _=g-y.x,M=m-y.z,b=M*y.tx-_*y.tz,S=c[p],E=b>0?1:-1,w=y.s+y.tx*_+y.tz*M,v=Uf(g*1.18,m*1.18),T=y.y+ft(w-y.s,-7,7)*y.grade+ft(b,-18,18)*y.bank,C=y.roadId;C&&(w=s.roads[C].base(y.s));let N=w<348||w>6360||w>3650&&w<4535,L=T-.415,z=E<0&&!C&&(w<1470||w>4570),j=N?33:17;if(w>4890&&w<5403&&(j=19),z){let V=j+5+v*8,O=K(V,V+(N?19:39),S);L=Q(L,-18+9*v,O),(g<200||m>900||g>1650)&&S>85&&(A=zs(A,-10))}else{let V=K(19,N?93:78,S),O=N?gr(0,v*33+3):gr(-38,11+76*v);E>0&&w>361&&w<835&&(O+=57),!C&&f(w,"tunnel",73)&&(O+=39),L+=O*V}if(C){if(C===2){let V=y.s/o_(s,C);L-=K(.13,.29,V)*(1-K(.74,.9,V))*31}}else for(let V of["bridge","viaduct"]){let[O,G]=s.zones[V];if(w>=O-45&&w<=G+45){let ct=K(55,148,S),lt=K(O-37,O+23,w)*(1-K(G-24,G+36,w)),At=V==="bridge"?-15:58+22*v;L=Q(L,At,lt*(1-ct)),V==="bridge"&&S>50&&S<132&&(A=zs(A,At))}}if(A=Q(L,A,K(86,267,S)),!C&&b>88&&b<219){let{lip:V,end:O}=s.gap,G=K(V-57,V-6,w)*(1-K(O+130,O+178,w))*K(88,113,b)*(1-K(170,219,b));A=Q(A,zs(A,-5+1.5*v),G)}}u[p]=A}for(let d=0,p=0;d<=460;d++)for(let x=0;x<=416;x++,p++){let g=u[p],m=K(19,56,c[p]);if(m>0&&x>2&&x<414&&d>2&&d<458){let y=0;for(let A=-2;A<=2;A++)for(let _=-2;_<=2;_++)y+=u[p+A*417+_];g=Q(g,y*.04,m*.756)}h[p]=g}for(let d of s.roads)for(let p of d.gaps||[]){if(!p.custom)continue;let x=d.sample((p.lip+p.end)/2),g=Math.round((x.x- -376)/6.5),m=Math.round((x.z- -1510)/6.5),y=(p.end-p.lip)*.5,A=Math.ceil((y+108)/6.5);for(let _=m-A;_<=m+A;_++)for(let M=g-A;M<=g+A;M++){if(M<0||M>416||_<0||_>460)continue;let b=-376+M*6.5,S=-1510+_*6.5,E=_*417+M,w=p.vault?ft((b-x.x)*x.tx+(S-x.z)*x.tz,-y,y):0,v=Math.hypot(b-x.x-w*x.tx,S-x.z-w*x.tz)+4*go(b*.05,S*.05);p.sea&&(h[E]=Q(h[E],gr(h[E],p.sea+4),1-K(79,95,v))),h[E]=Q(zs(h[E],p.sea-7),h[E],K(43,67,v))}}return Qm(h,c,416,460,-376,-1510,6.5)}function Qm(s,t,e,i,n,r,o){function a(c,l,h){let u=ft((l-n)/o,1e-5,e-.001),f=ft((h-r)/o,1e-5,i-.001),d=lh(u),p=lh(f),x=p*(e+1)+d;return Q(Q(c[x],c[x+1],u-d),Q(c[x+e+1],c[x+e+2],u-d),f-p)}return{y:(c,l)=>a(s,c,l),distance:(c,l)=>a(t,c,l),ys:s,dist:t,N:e,M:i,dx:n,dz:r,st:o}}function o_(s,t){return s.roads[t].L}function jm(s,t,e,i){let{ys:n,N:r,M:o,dx:a,dz:c,st:l}=e,h=54;for(let m=0;m<o;m+=h)for(let y=0;y<r;y+=h){let A=zs(r-y,h),_=zs(o-m,h),M=!1;for(let S=m;!M&&S<=m+_;S++){let E=S*(r+1)+y;for(let w=E;w<=E+A;w++)if(n[w]>-.1){M=!0;break}}if(!M)continue;let b=new $t;b.grid(i.field,A,_,(S,E,w,v)=>{let T=(m+v)*(r+1)+y+w,C=a+(y+w)*l,N=c+(m+v)*l;return[C,n[T],N,C/54,N/54]},(S,E,w,v)=>{let T=(m+v)*(r+1)+y+w,C=n[T],N=ah(C-n[T+(w?-1:1)])+ah(C-n[T+(v?-r-1:r+1)]),L=a+(y+w)*l,k=c+(m+v)*l,z=Uf(L*.6,k*.6),j=K(3,12,N-.9+z*2),V=.89+.64*z;return C<2?[1.65,1.31,1.04]:[Q(.61*V,1.13,j),Q(.82*V,1.07,j),Q(.69*V,1.2,j)]},!0),b.flush(s,!1,!0)}let u=new Uint16Array(Uint8Array.from(atob(Xm),m=>m.charCodeAt(0)).buffer),f=ci(16777215,{fog:!1,map:i.range});f.onBeforeCompile=m=>{m.fragmentShader=m.fragmentShader.replace("#include <map_fragment>",`
       vec3 mineral=texture2D(map,vMapUv).rgb;
       float slope=smoothstep(.522,.659,vMapUv.y);
       float mist=vColor.g;
       vec3 haze=mix(vec3(.576,.672,.729),vec3(.133,.218,.313),mist);
       vec3 vegetation=mix(mineral,vec3(dot(vec3(.22,.68,.10),mineral)),.33);
       diffuseColor.rgb=vegetation*(.414+.664*slope)+haze;
     `).replace("#include <color_fragment>","")};let d=new $t,p=u.length,x=(m,y)=>{let A=-2.252+(.599-m)*ye,_=i_(A),M=e_(A),b=4173+213*go(_*11,M*11),S=1-(u[y%p]+1.62)/2048,E=K(-.62,.673,-M+.57*_),w=gr(29,(S-.541)*b*1.983)*(.297+.697*E);return{x:_,z:M,depth:b,h:w,v:S,inland:E}};d.grid(f,p,6,(m,y,A,_)=>{let M=x(m,A),b=M.depth-165*(1-y);return[865+M.x*b,-32+y*(M.h+32),M.z*b,m,Q(.547,M.v,y)]},(m,y,A,_)=>{let M=x(m,A);return[1,(.25+.74*y)*(.57+.42*M.inland),1]}),d.flush(s,!1,!1);let g=new $t;for(let m of[-1,1])for(let y of[!1,!0])g.grid(i.field,y?r:o,1,(A,_,M)=>{let b=y?M:m<0?0:r,S=y?m<0?0:o:M,E=a+b*l,w=c+S*l;return[E+(y?0:m*(1-_)*167),Q(-63,n[S*(r+1)+b],_),w+(y?m*(1-_)*167:0),A*55,_*4]},8095342);g.flush(s,!1,!1)}function Jm(s,t,e,i,n,r){let o=new Ae({uniforms:{clock:{value:0},sunDir:{value:t},mapN:{value:e.normal},foam:{value:n},caster:{value:new fe},...Ym(i,r,t)},vertexShader:sh+`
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
 }`}),a=new ti(2700,3e3,110,112),c=a.attributes.position;for(let h=0;h<c.count;h++){let u=c.getX(h),f=c.getY(h);c.setXY(h,ah(u)>1349?Math.sign(u)*8e3:u,ah(f)>1499?Math.sign(f)*8e3:f)}let l=new le(a,o);l.position.x=826,l.rotation.x=-Math.PI/2,s.add(l);for(let h of r.roads)for(let u of h.gaps||[])if(u.sea){let f=h.sample((u.lip+u.end)/2),d=u.vault?(u.end-u.lip)*.5:0,p=new ti(150,2*d+150,36,54),x=p.attributes.position;for(let m=0;m<x.count;m++){let y=x.getX(m),A=x.getY(m),_=ft(A,-d,d),M=Math.min(1,75/Math.max(.01,Math.hypot(y,A-_))),b=y*M,S=_+M*(A-_);x.setXYZ(m,-f.tz*b+f.tx*S,0,f.tx*b+f.tz*S)}p.computeVertexNormals();let g=new le(p,o);g.position.set(f.x,u.sea,f.z),s.add(g)}return o.uniforms}var kf=309;function Km(s,t,e){let i=t.roads[1],n=i.sample(kf),r=Le(301),o=3424585,a=14981923,c=15128244,l=7896701,h=new $t,u=(m,y,A)=>rt(n,m,y,A),f=(m,y,A,_,M,b,S)=>St(h,e.solid,n,m,y,A,_,M,b,S),d=(m,y,A,_,M,b,S,E)=>h.beam(e.solid,u(m,y,A),u(_,M,b),S,S,E);for(let m of[-1,1]){let y=m*8.15;f(y,.26,0,2.77,3.2,7.18,8945518),f(y,10.12,0,2.43,.52,6.88,o);for(let A of[-1,1]){let _=A*2.95;f(y,5.46,_,.71,9.82,.57,a);for(let M of[-1,1])f(y+.38*M,5.46,_,.12,9.82,.72,a);for(let M=0;M<5;M++){let b=1.88+M*1.54;f(y,b,_,.88,.186,.76,o),M<4&&d(y,b,_,y,b+1.54,0,.127,l)}d(y,7,_,y-m*2.95,10.03,_,.235,a);for(let M=0;M<6;M++)f(y-m*.493,2+M*.415,_,.054,.218,.61,o);St(h,e.flat,n,y,10.92,_,.165,.341,.178,16744486)}for(let A=0;A<2;A++){let _=2.36+A*3.87;d(y,_,-2.95,y,_+3.75,2.95,.211,o),d(y,_,2.95,y,_+3.75,-2.95,.211,o)}for(let A=0;A<3;A++){let _=[];for(let M=0;M<=18;M++){let b=i.sample(n.s-48+M*5.33);_.push(rt(b,m*(b.wall+.68),1.31+A*.49))}h.tube(e.solid,_,.212,A===1?4355699:10855320,7,!0);for(let M=0;M<_.length;M+=2){let b=i.sample(n.s-48+M*5.33);St(h,e.solid,b,m*(b.wall+.68),1.31+A*.49,0,.48,.48,.147,o)}}for(let A=0;A<9;A++){let _=i.sample(n.s-48+A*10.66);St(h,e.solid,_,m*(_.wall+.88),.73,0,.39,3.71,.38,l),St(h,e.flat,_,m*(_.wall+.65),2.49,0,.167,.137,.27,16563029)}}for(let m of[-1,1]){let y=2.94*m;f(0,10.11,y,19.31,.567,.412,a),f(0,11.59,y,19.31,.182,.246,o);for(let A=-9;A<=9;A++)d(A,10.24,y,A+.5,11.54,y,.104,a),d(A+.5,11.54,y,A+1,10.24,y,.104,a)}for(let m=-3;m<=3;m++)f(m*2.92,10.14,0,.22,.291,6.56,o);f(0,9.76,0,17.04,.42,.561,o);for(let m of[-8,8])f(m,9.79,0,2.31,.26,5.8,l),St(h,e.flat,n,m,9.58,-1.57,1.23,.148,.335,16774339);s.addLocal(n,h,357);let p=new $t,x=new Re,g=new Re;for(let m of[-1,1]){p.box(e.solid,[0,0,m*.38],[2.42,.61,.19],o);for(let y of[-1,1])p.beam(e.solid,[m*.95,0,y*.25],[m*1.36,-1.45,y*.82],.084,.084,l),p.box(e.solid,[m*1.45,-2.12,y*.93],[.146,1.66,.16],o);p.box(e.solid,[0,-2.12,m*.965],[2.9,1.36,.13],a),p.box(e.solid,[m*1.43,-2.12,0],[.166,1.36,1.97],a);for(let y=-2;y<=2;y++)p.beam(e.solid,[y*.528+.105,-2.43,m*1.043],[y*.528-.125,-2.76,m*1.043],.185,.084,o);p.box(e.solid,[0,-1.48,m*1.012],[3.23,.135,.129],o)}p.box(e.solid,[0,-2.89,0],[2.95,.21,1.96],o);for(let m=0;m<19;m++)p.ball(e.solid,[(r()-.5)*2.26,-1.46+r()*.167,(r()-.5)*1.39],[.37+r()*.25,.29+r()*.29,.36],r()>.48?c:9406846,6,4);p.flush(x,!0,!0),g.position.set(...u(0,9.57,0)),g.rotation.y=-n.yaw,g.add(x),s.scene.add(g),s.detail.push({g,x:n.x,z:n.z,r:300,animate:m=>{x.position.x=6.88*Math.sin(m*.649+.38),x.rotation.z=.047*Math.sin(m*.649-.37)+.013*Math.cos(m*1.881)}})}var{cos:t0,sin:Of,min:e0,max:J3,abs:a_,floor:l_}=Math;function xo(s,t,e,i,n,r,o=0,a=!1,c=!0){let l=[257,796,1345][r],h=[.584,.962,.304][r]*i*(.886+n()*.241),u=(n()-.5)*.153,f=c?2:1,d=n()<.5?-1:1,p=r===0?.77:r===1?.777:.88,x=.625+n()*.4,g=[x*(.97+n()*.18),x,x*(1.031+n()*.17)];for(let m=0;m<f;m++){let y=o+m*1.57,A=t0(y),_=Of(y),M=a?i*1.142:i,b=c?5:3;s.grid(t.tree,1,b,(S,E)=>{let w=Q(a?433:994,2,E),v=r===0?0:r===1?w<290?476:493:w<309?1269:1197,T=r===0?475:r===1?w<307?1266:1209:1516,C=Q(v,T,S),N=(C-l)/(r===0?482:r===1?791:304)*h*d,L=e[0]+A*N+u*M*E,k=e[2]+_*N;return[L,e[1]+E*M,k,C/1536,1-w/1024]},(S,E)=>{let w=p+.21*E;return[g[0]*w,g[1]*w,g[2]*w]})}}function $m(s,t,e,i,n,r,o){let a=7+l_(o()*3),c=o()*6,l=i*(o()-.5)*.67,h=(i+n)*.042,u=Wt(a+1,d=>.719+o()*.455);u[a]=u[0];let f=.656+o()*.465;s.grid(t.cliff,a,6,(d,p,x,g)=>{let m=d*ye+c,y=[.87,1.061,1.036,.974,.917,.72,1e-4][g]*u[x],A=t0(m)*y*i,_=Of(m)*y*r,M=[-.47,-.16,.233,.499,.762,.886,.944][g]+.082*Of(m*2+c+g*.47)*e0(1,(1-p)*5);return[e[0]+A+l*p,e[1]+n*M,e[2]+_,d*h*2.52+.08*p,M*h*.886]},(d,p)=>{let x=f*Q(.317,.94,p);return[x*.873,x*.937,x*1.043]})}function i0(s,t,e,i){let n=Le(9345),{main:r,L:o,inside:a}=t,c=(h,u,f,d)=>{let p=r.project(f.x,f.z,h.base(u),7),x=h.project(f.x,f.z,u,7);return p.distance>p.wall+d&&x.distance>x.wall+d};for(let h=0;h<o;h+=122){let u=new $t,f=new $t;for(let d=0;d<11;d++){let p=h+11.09*d;if(p>=o||r.gap.voidAt(p,61)||a(p,"bridge",8)||a(p,"viaduct",12))continue;let x=p<355||p>o-449||p>6464&&p<6895;for(let g of[-1,1]){let m=r.sample(p);if(g===1&&p>4689&&p<4798)continue;let y=g===1&&p>346&&p<855||p>1450&&p<2557&&g<0||p>2690&&p<3690||g===1&&p>4759&&p<5482,A=g<0&&!(p>1500&&p<4698);if(!x&&(y||n()>.626)&&!A){let _=y?5.66+n()*12:3.5+n()*3.704,M=r.sample(p,g*(m.wall+6.55+_)),b=e.y(M.x,M.z);b>2&&e.distance(M.x,M.z)>_+17&&$m(u,i,[M.x,b-1,M.z],_,y?9.9+_*.78+n()*18.8:3.51+n()*6.43,_*.84,n)}if(!a(p,"tunnel",23)){if(x){if(d%2===0||n()>.62){let _=g===1&&e0(p,o-p)<141||g===-1&&(p>o-105||p>45&&p<99),M=r.sample(p,g*(m.wall+(_?12.6:4.1)+n()*2.05));e.distance(M.x,M.z)>m.wall+2&&xo(u,i,[M.x,M.y-.94,M.z],11+n()*6,n,0,m.yaw+.125,!1,!0)}}else for(let _=0;_<7;_++){let M=r.sample(p+(n()-.5)*10,g*(m.wall+3+n()*(_&&_!==5?48:9))),b=e.y(M.x,M.z);if(e.distance(M.x,M.z)<17.67||b<.54||y&&_===0&&n()>.38)continue;let E=_===1||_===3||_===5,w=E?1:n()<(p<1688?.126:.56)?2:1,v=E?1.587+n()*2.689:w===1?6.743+n()*7.51:7.181+n()*10.38;xo(u,i,[M.x,b-(E?.63:1.429),M.z],v,n,w,m.yaw+n()*.918,E,!0)}for(let _=0;_<3;_++){let M=r.sample(p+(n()-.5)*51,g*(61+n()*158)),b=e.y(M.x,M.z);e.distance(M.x,M.z)<55||b<2.71||xo(f,i,[M.x,b-4,M.z],13.7+n()*18,n,n()<.23?2:1,m.yaw+n()*1.52,!1,!1)}}}}s.addLocal(r.sample(h+61),u,542),s.addLocal(r.sample(h+61),f,837,!1)}let l=Le(24543);for(let h=-1440;h<1250;h+=246)for(let u=-198;u<2170;u+=246){let f=new $t;for(let d=0;d<12;d++){let p=u+l()*246,x=h+l()*246,g=e.y(p,x);if(g<4||g>249||e.distance(p,x)>307)continue;let m=l()>.36?1:2,y=5+Math.floor(14*l());for(let A=0;A<y;A++){let _=p+(l()+l()-1)*74,M=x+(l()+l()-1)*74,b=e.y(_,M);b<2||e.distance(_,M)<63||a_(e.y(_+4,M+3)-b)>8||xo(f,i,[_,b-2.2,M],7.1+l()*13.75,l,m,l()*3.13,!1,!1)}}s.addLocal({x:u+123,z:h+123},f,917,!1)}for(let h of t.cuts){let u=new $t;for(let f=92;f<h.L-103;f+=4.36)for(let d of[-1,1]){let p=h.sample(f,d*(10.6+n()*5.969)),x=e.distance(p.x,p.z);if(h.gap?.voidAt(f,61)||x<8.22||!c(h,f,p,2.22))continue;let g=e.y(p.x,p.z);if(h.id===1){if(Math.abs(f-kf)<8)continue;f%57<14&&c(h,f,p,5.33)&&$m(u,i,[p.x,g,p.z],3.07+n(),4.14+n()*10,3.58,n),n()<.783&&xo(u,i,[p.x,g-1.61,p.z],n()*10+6,n,1,p.yaw)}else n()<.23&&xo(u,i,[p.x,g-2,p.z],n()*14+14,n,2,p.yaw)}s.addLocal(h.sample(h.L/2),u,770)}}function c_(s){let t="#111b23",e="#ffc432",i="#fffcef",n=li(1024,160,(r,o,a)=>{r.fillStyle=t,r.fillRect(0,0,o,a),r.lineWidth=4,r.strokeStyle=e,r.strokeRect(6,6,o-12,a-12),r.fillStyle=e,r.fillRect(12,12,186,a-24),r.fillStyle=t,r.beginPath(),r.moveTo(27,122),r.lineTo(95,93),r.lineTo(95,132),r.lineTo(27,132),r.fill(),r.fillRect(149,102,34,30),r.lineWidth=8,r.strokeStyle=t,r.setLineDash([10,7]),r.beginPath(),r.moveTo(38,98),r.quadraticCurveTo(119,18,174,82),r.stroke(),r.setLineDash([]),r.beginPath(),r.moveTo(174,60),r.lineTo(176,86),r.lineTo(150,84),r.stroke(),r.textBaseline="middle",r.textAlign="center",r.font='900 128px "Barlow Condensed", Impact, sans-serif',r.fillStyle=i,r.fillText(s.vault?Math.round(s.end-s.lip)+" M":"JUMP",360,74,262),r.fillStyle=e,r.fillRect(516,24,4,112),r.font='900 146px "Barlow Condensed", Impact, sans-serif',r.fillText(s.advice+"+",686,74,284),r.textAlign="left",r.fillStyle=i,r.font='900 59px "Barlow Condensed", Impact, sans-serif',r.fillText("KM/H",851,53,143),r.font='800 39px "Barlow Condensed", Impact, sans-serif',r.fillText(Math.ceil(s.advice/1.609344)+" MPH",852,105,143)});return ci(16777215,{map:n})}var xn=1779246,Ea=16757279,n0=11958321,ms=6648186;function Ff(s,t,e,i){let n=t.wall+.53,r=5.35,o=7.76;for(let c of[-1,1]){let l=n*c;St(s,e.solid,t,l,3.67,0,.53,8.19,.62,ms),St(s,e.solid,t,l,.65,0,.96,1.72,.96,xn);for(let h=0;h<3;h++)St(s,e.flat,t,l,1.84+.49*h,0,.557,.22,.646,Ea);s.beam(e.solid,rt(t,l,3.72),rt(t,l-c*2.12,5.62),.168,.23,ms)}for(let c of[r+.34,o-.52])St(s,e.solid,t,0,c,0,2*n,.253,.57,xn);for(let c=-10;c<10;c++)s.beam(e.solid,rt(t,c*n*.1,c%2?o-.52:r+.34),rt(t,(c+1)*n*.1,c%2?r+.34:o-.52),.098,.114,ms);let a=Math.min(7.43,n-.42);St(s,e.solid,t,0,(o+r)*.5,-.38,2*a+.13,o-r+.13,.26,xn),s.quad(i,rt(t,-a,r,-.68),rt(t,a,r,-.68),rt(t,a,o,-.68),rt(t,-a,o,-.68));for(let c of[-1,1])for(let l=0;l<(n>11?3:0);l++){let h=c*(a+1+l*1.26);for(let u of[-1,1])s.beam(e.flat,rt(t,h,6.47,-.41),rt(t,h+u*.46,5.67,-.41),.193,.21,Ea),s.beam(e.flat,rt(t,h,7.19,-.41),rt(t,h+u*.46,6.39,-.41),.193,.21,Ea)}}function s0(s,t,e,i,n){let r=e.wall+.57,o=(l,h,u)=>rt(e,l,h,i*u),a=l=>[o(l,0,0),o(l,-.15,.06*n()),o(l,-.35-n()*.48,.62*n()),o(l,-1.12-n()*.44,n()*.35),o(l,-1.76,0)],c=a(-r);for(let l=1;l<=64;l++){let h=r*(l/32-1),u=a(h);for(let f=0;f<4;f++){let d=.21+n()*.15;s.quad(t.solid,c[f],u[f],u[f+1],c[f+1],f===0?3553852:[d,d*.937,d*.855])}if(l%2===1){let f=.43+n()*.74;for(let d of[0,1]){let p=-.36-d*.98,x=o(h,p,.35+f*.42);s.beam(t.solid,o(h,p,-.18),x,.046,.046,6501919),s.beam(t.solid,x,o(h+n()*.42-.21,p-.08-n()*.52,f+.62),.043,.043,n0)}}l%8===4&&(St(s,t.solid,e,h,-.906,i*.46,1.24,.811,.42,xn),St(s,t.solid,e,h,-.875,i*.69,1.06,.11,.086,n0)),c=u}for(let l of[-1,1]){let h=l*(e.wall+.32);St(s,t.solid,e,h,.17,0,.63,.81,.094,9079168),s.beam(t.solid,o(h,1,-.34),o(h+l*.45,.56,.91),.074,.12,ms),s.beam(t.solid,o(h+l*.45,.56,.91),o(h+l*.66,-.53,1.46),.074,.12,ms)}}function r0(s,t,e){for(let i of t.roads)for(let n of i.gaps||[])h_(s,i,n,e);for(let i of t.roads)for(let n of i.crests||[])f_(s,i,n,e);d_(s,t.main,e)}function h_(s,t,e,i){let n=new $t,r=Le(e.first+6077),o=c_(e);Ff(n,t.sample(e.warning),i,o),Ff(n,t.sample(e.lip-85),i,o),e.vault&&u_(n,t,e,i),s0(n,i,t.sample(e.lip),1,r),s0(n,i,t.sample(e.end),-1,r);let a=(l,h,u)=>rt(t.sample(l),h,u),c=e.padWidth;for(let l=0;l<32;l++){let h=e.padStart+1.5*l,u=(f,d,p,x,g)=>n.quad(g,a(h,f,p),a(h,d,p),a(h+1.5,d,p),a(h+1.5,f,p),x);u(-c,c,.048,346198,i.flat);for(let f of[-1,1]){let d=f*c;if(u(d-.092,d+.092,.065,3538916,i.flat),l%4===0){let p=h+4.84;n.quad(i.flat,a(p,0,.079),a(p-1.37,0,.079),a(p-4.15,d*.86,.079),a(p-2.78,d*.86,.079),l%8?3735515:15073269)}}}if(e.custom)for(let l of[e.lip-27,e.end+29]){let h=t.sample(l),u=h.y-e.sea;if(e.vault){let f={...h,grade:0,bank:0},d=h.wall*.65,p=u+2,x=t.sample(l<e.lip?e.lip-2:e.end+2);St(n,i.solid,f,0,-2.68,0,2*h.wall,2.54,5.42,7764603);for(let g of[-1,1]){let m=rt(f,g*d,-p),y=rt(f,g*d,-1.7);n.tube(i.solid,[m,y],A=>2.12+1.45*A**6,7632762,10),St(n,i.solid,f,g*d,-u+.29,0,6.34,2.72,8.4,5330781),St(n,i.flat,f,g*d,-u+1.25,0,6.42,.53,8.44,e.tint),n.beam(i.solid,rt(f,d*g,-u*.74),rt(x,g*d,-1.9),1.65,1.85,5463139),n.beam(i.solid,rt(f,d*g,-1.82),rt(x,g*d,-1.9),1.4,2.3,4278862),u>19&&n.beam(i.solid,rt(f,d*g,-u*.63),rt(f,0,-3),1.23,1.45,6779259)}continue}St(n,i.solid,h,0,-2.23,0,2*h.wall,1.37,3.7,7962236);for(let f of[-1,1])St(n,i.solid,h,f*h.wall*.62,-u*.5-2,0,2.16,u,3.35,6909803)}for(let l of[-1,1]){for(let f of e.vault?[]:[40,27,16,8])for(let d of[0,1]){let p=e.lip-f-1.87*d,x=l*.12,g=l*3.24;n.quad(i.stripe,a(p,x,.042),a(p-1.035,x,.042),a(p-3.41,g,.042),a(p-2.375,g,.042),d?16757788:16769921)}for(let f=0;f<29;f++){let d=e.lip-1.98-f*2.45,p=(t.id?4.03:10.07-.044*Math.max(0,49-f*2.45))*l,x=t.sample(d),g=(m,y,A=0)=>{let _=t.sample(m);return rt(_,l*(_.wall+.18*y-.042-A),y)};n.quad(i.solid,g(d,.03),g(d-2.47,.03),g(d-2.47,.61),g(d,.61),xn);for(let m=0;m<2;m++){let y=d-.41-1.225*m;n.quad(i.flat,g(y,.04,.019),g(y-.58,.04,.019),g(y-.96,.576,.019),g(y-.38,.576,.019),Ea)}f<19&&!e.vault&&(n.quad(i.stripe,rt(x,p,.026),rt(x,p+l*.88,.026,-.72),rt(x,p+l*.88,.026,-1.47),rt(x,p,.026,-.75),15113763),f%2===0&&St(n,i.flat,x,l*(x.wall+.234),.886,0,.163,.54,.2,16756018))}for(let f of[!0,!1]){let d=t.sample(f?e.lip-1.22:e.end+1.04),p=l*(d.wall+.36);St(n,i.solid,d,p,1.92,0,.59,3.84,.55,xn);for(let x=0;x<4;x++)St(n,i.flat,d,p,.83+x*.84,0,.62,.416,.588,f?Ea:9041628);St(n,i.flat,d,p,4.02,0,.372,.34,.373,16770723)}let h=28,u=(f,d)=>{let p=t.sample(e.end+.66+f*(e.catchLength-.66)/h);return rt(p,l*(p.wall+.21),d)};for(let f=0;f<=h;f++)if(n.beam(i.solid,u(f,.56),u(f,e.catcher+.04),.102,.105,ms),f%3===0&&n.beam(i.flat,u(f,e.catcher-.21),u(f,e.catcher+.08),.144,.148,8710864),f)for(let d of[1.5,e.catcher])n.beam(i.solid,u(f-1,d),u(f,d),.077,.068,ms);for(let f=0;f<4;f++){let d=e.end+1+f*3.27,p=a(d,l*(t.id?3:8.32),.024),x=a(d,l*(t.id?4.85:10.14),.024);n.quad(i.stripe,p,x,a(d+1.4,l*(t.id?4.85:10.14),.024),a(d+1.4,l*(t.id?3:8.32),.024),15393997)}}s.addLocal(t.sample(e.lip-86),n,537)}function u_(s,t,e,i){let n=e.gate,r=t.sample(n.s,n.x),o=e.tint;r.y=n.y,r.grade=r.bank=0;let a=(f,d,p=0)=>rt(r,d*Math.cos(f),d*Math.sin(f),p),c=(f,d,p,x,g,m,y=i.flat)=>{let A=Array.from({length:11},(_,M)=>a(f+d*M/10,p,x));s.tube(y,A,g,m,7,!0)},l=Math.PI/4;for(let f=0;f<8;f++){let d=f*l;c(d+.025,l-.05,7.07,0,.52,xn,i.solid),c(d+.035,l-.07,7.02,-.48,.25,o),c(d+.063,l-.126,6.6,-.23,.073,16776931),c(d+.09,l-.18,7.56,0,.098,o),c(d+.064,.084,7.04,-.68,.118,16777197);for(let p=0;p<3;p++){let x=7.67+p*.4;for(let g of[-1,1])s.beam(i.flat,a(d,x,-.04),a(d+g*.049,x+.28,-.04),.11,.09,o)}}let h=(f,d,p)=>rt(t.sample(f),d,p),u=t.id?4.65:9.54;for(let f=e.first-30;f<e.first;f++){let d=t.get(f),p=t.get(f+1),x=(g,m,y,A,_)=>s.quad(_,rt(d,g,y),rt(d,m,y),rt(p,m,y),rt(p,g,y),A);x(-u,u,.041,f%2?2107702:2371387,i.flat);for(let g of[-1,1]){let m=u*g;if(x(m-.14,m+.14,.056,o,i.flat),x(m+.26*g,m+.67*g,.052,(e.first-f)%4<2?16710634:o,i.flat),f%3===0){let y=d.wall+.44;St(s,i.solid,d,g*y,1.19,0,.24,2.6,.36,xn),St(s,i.flat,d,g*y,1.78,0,.27,1.32,.39,o)}}}for(let f=0;f<7;f++){let d=e.lip-1.4-f*7.05;for(let p of[-1,1]){let x=p*u*.88;s.quad(i.flat,h(d,0,.095),h(d-1.93,0,.095),h(d-5.38,x,.095),h(d-3.45,x,.095),f<2?16776173:o)}}for(let f of[-1,1]){let d=t.sample(e.end+.6),p=f*(d.wall+.9);St(s,i.solid,d,p,4.84,0,.74,10.4,.85,xn);for(let x=0;x<6;x++)St(s,i.flat,d,p,3.7+x*1.13,0,.8,.77,.93,x%2?o:16318449);for(let x=0;x<13;x++){let g=e.end+1+x*4.75,m=f*(t.id?3.47:6.4);if(s.quad(i.flat,h(g,m,.06),h(g,m+f*.49,.06),h(g+3.25,m+f*.49,.06),h(g+3.25,m,.06),x%3?5569751:16776937),x%3===1){let y=m-f*.34;s.quad(i.flat,h(g,y,.08),h(g+.65,y,.08),h(g+2.42,y-f*1.63,.08),h(g+1.77,y-f*1.63,.08),5700832)}}}}function f_(s,t,e,i){let n=new $t,r=16729895,o=16775135,a=li(1024,160,u=>{u.fillStyle="#101922",u.fillRect(0,0,1024,160),u.fillStyle="#ff4926",u.fillRect(6,6,205,148),u.fillStyle="#fff9e9",u.beginPath(),u.moveTo(22,128),u.lineTo(149,57),u.lineTo(149,128),u.fill(),u.lineWidth=10,u.strokeStyle="#fff9e9",u.beginPath(),u.moveTo(66,76),u.lineTo(157,26),u.lineTo(139,20),u.moveTo(157,26),u.lineTo(147,49),u.stroke(),u.font='900 108px "Barlow Condensed", Impact, sans-serif',u.textAlign="center",u.textBaseline="middle",u.fillText(e.name.toUpperCase(),617,75,749),u.fillStyle="#ff4926",u.fillRect(211,148,807,6)});Ff(n,t.sample(e.start-24),i,ci(16777215,{map:a}));let c=(u,f,d)=>rt(t.sample(u),f,d),l=(u,f,d,p,x,g)=>n.quad(i.flat,c(u,d,x),c(u,p,x),c(f,p,x),c(f,d,x),g),h=t.id?3.62:6.85;for(let u=e.first-1;u>=0&&t.get(u).s>=e.start-.01;u--){let f=t.get(u).s,d=t.get(u+1).s;l(f,d,-h,h,.031,2698036),u%2===0&&l(f,f+.085,-h,h,.04,5394778);for(let p of[-1,1]){let x=h*p;l(f,d,x-.16,x+.16,.049,r),l(f,d,x+.38*p,x+.58*p,.052,u%4<2?o:r)}}for(let u=e.lip-1;u>e.start+4;u-=6.15)for(let f of[-1,1]){let d=f*h*.85;n.quad(i.flat,c(u,0,.087),c(u-1.45,0,.087),c(u-4.9,d,.087),c(u-3.45,d,.087),u>e.lip-15?o:r)}l(e.lip-.55,e.lip,-h,h,.065,r);for(let u of[-1,1]){let f=(d,p)=>{let x=t.sample(d);return rt(x,u*(x.wall+.35),p)};for(let d=-8;d<15;d++){let p=e.lip+d*6,x=d<0?1.5+2*(1+d/8):3.5;if(n.beam(i.solid,f(p,.5),f(p,x),.13,.19,xn),n.beam(i.flat,f(p,x-.64),f(p,x),.165,.2,d<0?r:o),d>=0){for(let g of[1.45,2.26,3.12])n.beam(i.solid,f(p,g),f(p+6,g),.065,.066,ms);n.beam(i.flat,f(p,1.1),f(p+6,1.1),.12,.12,d%2?o:r)}}for(let d=0;d<9;d++){let p=e.lip+20+d*5,x=u*(t.id?3.3:4.42);l(p,p+2.8,x-.16,x+.16,.042,5242837)}}s.addLocal(t.sample(e.lip),n,480)}function d_(s,t,e){let i=new $t,n=13565736,r=16187341;for(let{s:o,x:a}of fs){let c=t.sample(o),l=(u,f,d=0)=>rt(c,a+u,f,d);for(let u of[-1,1]){let f=u*ds;i.beam(e.solid,l(f,5),l(f,10.16),.125,.15,ms),i.beam(e.flat,l(f,5.05),l(f,3.55),.23,.28,n);for(let d=0;d<10;d++){let p=o-d*2.75,x=(g,m)=>rt(t.sample(g),a+f+m,.056);i.quad(e.flat,x(p,-.1),x(p,.1),x(p-1.8,.1),x(p-1.8,-.1),d%3?n:r)}}St(i,e.solid,c,a,5.15,0,ds*2+.4,.64,.35,xn),St(i,e.flat,c,a,5.1,-.2,ds*2+.18,.15,.12,n),St(i,e.solid,c,a,5.25,-.26,2.18,2.17,.15,xn);let h=(u,f)=>l(u,f,-.36);i.quad(e.flat,h(-.66,5),h(.08,5),h(.47,6.12),h(-.15,6.12),n),i.tri(e.flat,h(-.23,4.32),h(.63,5.49),h(-.05,5.49),n);for(let u=0;u<3;u++){let f=-u*1.6;i.quad(e.flat,l(-ds,.065,f-.72),l(ds,.065,f-.72),l(ds,.065,f),l(-ds,.065,f),u===0?r:n)}}s.addLocal(t.sample(fs[1].s),i,353)}var{sin:xr,cos:yr,max:wS,min:p_,abs:bS,PI:l0,sqrt:SS,floor:zf,ceil:m_}=Math,Bf=1712682;var g_=13883090,ch=4804175,yo=15527143;function o0(s,t,e,i,n,r,o,a=!1){let c=[16308907,16772821,15378809,11914954,14652794,14863533,15842702][zf(o()*7)],l=[16774364,15788765,15127726][zf(o()*3)],h=[9782057,12674111,8865333,11886914][zf(o()*4)],u=Math.ceil(a?i/3.33:i/3.82),f=[0,1,0],d=e.yaw,p=[xr(d),0,-yr(d)],x=[yr(d),0,xr(d)],g=[0,1,0],m=(b,S,E)=>Se(Se(Se(Ta(e),Bi(p,E)),Bi(x,b)),Bi(g,S)),y=(b,S,E,w,v,T,C,N)=>s.box(b,m(S,E,w),[v,T,C],N,-d),A=Math.max(.25,Math.round(n/3.08)/4),_=u/4,M=Math.max(.25,Math.round(r/3.25)/4);for(let b of[-1,1])s.quad(t.house,m(b*n*.5,0,-b*r*.5),m(-b*n*.5,0,-b*r*.5),m(-b*n*.5,i,-b*r*.5),m(b*n*.5,i,-b*r*.5),c,[0,0,A,0,A,_,0,_]),s.quad(t.house,m(b*n*.5,0,b*r*.5),m(b*n*.5,0,-b*r*.5),m(b*n*.5,i,-b*r*.5),m(b*n*.5,i,b*r*.5),c,[0,0,M,0,M,_,0,_]);if(y(t.solid,0,-2.98,0,n+.071,6.15,r+.071,11705473),y(t.solid,0,i-.11,0,n+.657,.32,r+.657,l),a||o()<.63){let b=i+p_(3.7,n*.204),S=n*.22;for(let E of[-1,1]){let w=m(-n*.5-.43,i,r*E*.5+.43*E),v=m(n*.5+.43,i,r*E*.5+.43*E);s.quad(t.solid,w,v,m(S,b,0),m(-S,b,0),h),s.tri(t.solid,m((n*.5+.43)*E,i,r*.5+.43),m((n*.5+.43)*E,i,-r*.5-.43),m(S*E,b,0),h)}y(t.solid,0,b,.01,2*S+.193,.162,.22,h),y(t.solid,n*.236,b-.32,-.67,.73,2.42,.79,l)}else y(t.solid,0,i+.142,0,n-.123,.22,r-.119,12685426),y(t.solid,-n*.27,i+.57,r*.17,n*.2,.83,1.74,g_);if(a){for(let S=1;S<u;S++){let E=i*S/u;if(y(t.solid,0,E,0,n+.207,.124,r+.207,l),o()>.65)continue;let w=n*(o()>.5?.225:-.225);for(let v of[-1,1]){y(t.solid,w,E+.07,v*(r*.5+.53),n*.46,.202,1.371,l),y(t.solid,w,E+1.055,v*(r*.5+1.08),n*.42,.064,.12,ch);for(let T=-4;T<=4;T++)y(t.solid,w+T*n*.052,E+.61,v*(r*.5+1.08),.044,.909,.067,ch)}}let b=o()<.4?12077094:2645336;for(let S of[-1,1]){y(t.solid,0,2.96,S*(r*.5+.742),n*.917,.24,1.73,b),y(t.solid,0,2.811,S*(r*.5+1.493),n*.921,.29,.181,b);for(let E=-2;E<=2;E++)y(t.solid,n*.179*E,2.963,S*(r*.5+.75),n*.078,.244,1.781,l)}}}function x_(s,t,e,i,n,r,o){let a=o()<.65?15526107:13747630,c=Ta(e),l=(g,m,y,A,_,M,b,S=t.solid)=>{let E=xr(-e.yaw),w=yr(-e.yaw);s.box(S,Se(c,[g*w+y*E,m,y*w-g*E]),[A,_,M],b,-e.yaw)},h=o(),u=h<.75?12241356:12954003,f=m_(r/3.8),d=(g,m,y)=>[c[0]+g*yr(e.yaw)-y*xr(e.yaw),c[1]+m,c[2]+y*yr(e.yaw)+g*xr(e.yaw)];l(0,-5.89,0,i+.788,12,n+.63,6645610),l(0,r+.116,0,i+1.99,.372,n+1.81,a);let p=()=>(x=Math.imul(x,1664525)+1013904223>>>0,x/4294967296),x=Math.floor(h*1e6);for(let g of[-1,1]){let m=g*i*.5,y=g*n*.5,A=p();s.quad(t.facade,d(-m,0,y),d(m,0,y),d(m,r,y),d(-m,r,y),u,[A,0,A+1,0,A+1,f/4,A,f/4]),s.quad(t.facade,d(m,0,y),d(m,0,-y),d(m,r,-y),d(m,r,y),u,[A,.5,A+1,.5,A+1,f/4+.5,A,f/4+.5]),l(i*.464*g,r*.5,0,.49,r,n+1.85,a),l(0,r*.5,g*n*.441,i+1.69,r,.49,a);for(let _=-2;_<=2;_++)l(_*i/6,r*.5,y+.16*g,.093,r,.297,12960438),l(m+.18*g,r*.5,_*n/6,.298,r,.089,8031634)}for(let g=0;g<f;g++){let m=r*g/f;if(l(0,m+.099,0,i+1.57,.258,n+1.61,a),g!==0){l(0,m+1.082,0,i+1.391,.065,n+1.375,5400181);for(let y of[-1,1]){let A=y*.494*i,_=n*.5*y;for(let M of[-1,1])if(l(A*M*.438,m+.596,_+y*.663,.056,1.04,.051,7372928),p()<.345){let b=A*M*.522;l(b,m+.527,_+y*.353,i*.218,.707,.32,4740184);for(let S=0;S<3;S++)s.ball(t.solid,d(b+(S-1)*i*.077,m+.984,_+y*.343),[.821,.426,.411],S===0?3099445:5203772,6,3)}}}else{l(0,3.13,0,i+2.896,.427,n+2.457,3555142);for(let y of[-1,1])l(0,3.01,(n*.5+1.269)*y,i+2.696,.061,.087,16763265,t.flat)}}l(-i*.22,r+1.218,0,i*.347,2.448,n*.792,13748407);for(let g=0;g<3;g++)l(i*.187,r+.62,-n*.226+g*2.36,i*.203,1.04,1.91,7831684)}function y_(s,t,e,i){r0(s,t,e);let[n,r]=t.zones.bridge,o=r-n,a=new $t,c=t.main,l=d=>c.sample(Q(n,r,d)),h=13713694;for(let d of[.18,.82]){let p=l(d),x=p.wall+2.42;for(let g of[-1,1]){let m=x*g,y=rt(p,m,-.15),A=rt(p,m,70);y[1]=-2,A[1]=p.y+73.5,a.beam(e.solid,y,A,3.68,3.11,h),a.box(e.solid,[y[0],1.9,y[2]],[7.58,9.45,8.4],11051913,-p.yaw),a.box(e.solid,[y[0],-.85,y[2]],[7.86,3.26,8.73],4411213,-p.yaw),a.box(e.solid,[y[0],5.94,y[2]],[7.96,.83,8.87],6645867,-p.yaw),i.moor(y[0],y[2],9,9.9,-p.yaw,1.16,!0);for(let _ of[-1,1]){let M=rt(p,m+1.58*_,0,-1.62);a.box(e.solid,[M[0],p.y+36.11,M[2]],[.251,73.77,.277],15888187,-p.yaw)}a.box(e.solid,[A[0],A[1]+.24,A[2]],[3.955,.64,3.58],Bf,-p.yaw),a.ball(e.flat,[A[0],A[1]+.76,A[2]],[.24,.4,.24],16730657,8,5)}for(let g of[13.7,36.1,57.8,70.1]){let m=(y,A,_)=>{let M=rt(p,y,0,_);return M[1]=p.y+A,M};if(a.beam(e.solid,m(-x,g,0),m(x,g,0),2.144,2.677,h),g<60)for(let y of[-1,1])a.beam(e.solid,m(x*y,g+.7,0),m(-x*y,g+19.6,0),.916,.9,h)}}for(let d of[-1,1]){let p=g=>{let m=l(g),y=g<.18?Q(1,68,(g/.18)**1.6):g>.82?Q(1,68,((1-g)/.18)**1.6):8.3+59.7*((g-.5)/.32)**2,A=rt(m,d*(m.wall+1.45),0);return A[1]=m.y+y,A},x=Wt(113,p);a.tube(e.solid,x,.273,12139556,7);for(let g=1;g<59;g++){let m=g/59,y=l(m);if(t.gap.voidAt(y.s,1.3))continue;let A=rt(y,d*(y.wall+1.07),-.78);a.beam(e.solid,A,p(m),.139,.139,11027504),g%3===0&&a.box(e.solid,A,[2.774,.751,1.512],4673878,-y.yaw)}}s.addLocal(l(.5),a,1581);let[u,f]=t.zones.viaduct;for(let[d,p,x]of[[c,u,f],[t.roads[2],82,t.roads[2].L-83]]){let g=new $t,m=Math.floor((x-p)/29);for(let y=0;y<m;y++){let A=d.sample(Q(p,x,y/m)),_=d.sample(Q(p,x,(y+1)/m));for(let M of[-1,1]){let S=rt(A,(A.wall-.792)*M);g.box(e.solid,[S[0],S[1]-29.061,S[2]],[2.768,55.6,3.332],14072975,-A.yaw),g.grid(e.wall,13,1,(E,w)=>[...Vi(rt(A,M*(A.wall-.263),-1.29),rt(_,M*(_.wall-.263),-1.29),E).map((v,T)=>T===1?v-w*(17.2-13.47*Math.sin(E*l0)**.58):v),E*4,w*2],14072975)}}s.addLocal(d.sample((p+x)/2),g,900)}}function a0(s,t,e,i,n,r,o){let a=yr(n),c=xr(n),l=(f,d,p)=>[e[0]+(f*a+p*c)*i,e[1]+d*i,e[2]+(-f*c+p*a)*i],h=(f,d,p,x,g,m,y,A)=>s.box(f,l(d,p,x),[g*i,m*i,y*i],A,n),u=r()>.35?15657696:1587028;for(let f of[-1,1])s.grid(t.solid,6,2,(d,p)=>l(.159*f*(1-.407*(1-p))*(1-(1-d)**3),Q(-.021,.145,p)+.038*(1-d)**3,Q(-.5,.476,d)),u),s.grid(t.solid,6,1,(d,p)=>l(.16*f*p*(1-(1-d)**3),.149+.038*(1-d)**3,Q(-.5,.476,d)),15327699),s.tube(t.solid,Wt(8,d=>l(.154*f*(1-(1-d)**3),.1+.036*(1-d)**3,Q(-.5,.473,d))),i*.008,3423812,4);o?(h(t.solid,0,.176,.07,.185,.066,.414,yo),h(t.solid,0,.568,0,.008,.898,.01,ch),s.tri(t.solid,l(.005,.269,.408),l(.01,.943,.018),l(0,.276,.024),yo),s.tri(t.solid,l(0,.206,-.419),l(.006,.874,-.018),l(0,.216,-.034),r()<.3?16017971:15725553)):(h(t.solid,0,.168,.05,.226,.104,.657,yo),h(t.glass,0,.227,.067,.219,.062,.544,2638418),h(t.solid,0,.271,.084,.25,.034,.6,yo),h(t.glass,0,.302,.074,.163,.031,.356,1782596),h(t.solid,0,.338,.049,.195,.035,.381,yo),h(t.solid,0,.396,.095,.014,.134,.024,ch),s.ball(t.solid,l(.063,.405,.051),[i*.027,i*.026,i*.027],yo,7,4))}function v_(s,t,e){let[i,n,r]=e;for(let o=0;o<6;o++)s.tube(t.solid,[[i,n+o*4,r],[i,n+(o+1)*4,r]],a=>5.116-(o+a)*.443,o%2?16510946:13976349,18,!0);s.tube(t.solid,[[i,n+24,r],[i,n+24.66,r]],3.8,Bf,20,!0),s.tube(t.flat,[[i,n+24.66,r],[i,n+28.1,r]],1.87,16774857,16,!0),s.tube(t.solid,[[i,n+28,r],[i,n+30.67,r]],o=>2.8-o*2.732,12003363,20);for(let o=0;o<8;o++){let a=ye*o/8;s.box(t.solid,[i+1.93*yr(a),n+26.32,r+1.93*xr(a)],[.16,3.7,.16],Bf)}}function c0(s,t,e,i){Km(s,t,i);let n=Le(630),{L:r,main:o,T:a}=t;for(let f=0;f<r;f+=135){let d=new $t;for(let p=0;p<6;p++){let x=f+22.5*p;if(x>=r)break;let g=x<411||x>r-370||x>6430&&x<6910,m=x>1458&&x<1918||x>3683&&x<4473||x>6028&&x<6358;if(!g&&!m)continue;let y=x>3660&&x<4476||x>6e3&&x<6400?-1:1;for(let A=0;A<3;A++){if(A===0&&x<=169||n()<.19)continue;let _=(g&&x>r-270?41:29)+A*31+n()*5,M=o.sample(x,y*_);if(e.distance(M.x,M.z)<23.1||(M.y=e.y(M.x,M.z)-1.95,M.y<1.1))continue;M.yaw+=l0*.5*y;let b=(g?16:10)+n()*(g?25:8);g&&(n()<.42||x<257)?x_(d,i,M,14+n()*6,14.865,b,n):o0(d,i,M,b,13+n()*6.7,11+n()*5,n,A===0)}}s.addLocal(o.sample(f+55),d,788)}for(let[f,d,p]of[[451,364,156],[1037,-790,242],[747,858,293],[1526,-311,197],[310,804,183],[1630,337,190]]){let x=new $t;for(let g=0;g<62;g++){let m=f+(n()-.5)*p*2,y=d+(n()-.5)*p*2,A=e.y(m,y);A<4||e.distance(m,y)<76||o0(x,i,{x:m,y:A-4,z:y,yaw:n()*.713},8+n()*21,12+n()*9,11+n()*9,n)}s.addLocal({x:f,z:d},x,972)}let c=new $t,l=new rh(s);for(let f=0;f<91;f++){let d=f<46?r-320+n()*979:6150+n()*605,p=-77-n()*298,x=o.sample(d,p);if(e.y(x.x,x.z)>-3||e.distance(x.x,x.z)<60)continue;let g=9+n()*32,m=n()*4;a0(l.boats,i,[x.x,0,x.z],g,m,n,f%3!==0),l.anchor(x.x,x.z,.336*g,g,m)}let h=Le(9721);for(let f of o.gaps)if(f.vault&&!f.sea){let d=(f.lip+f.end)/2;for(let p of[-1,1]){let x=o.sample(d+p*9,p*29),g=p<0?24:15,m=-x.yaw+.26*p;e.y(x.x,x.z)>-1||(a0(l.boats,i,[x.x,0,x.z],g,m,h,p>0),l.anchor(x.x,x.z,.336*g,g,m))}}for(let f of[-1,1]){let d=o.sample(t.gap.end+10,f*21),p=f===1?439440:14698016,x=l.boats;x.tube(i.solid,[[d.x,-.46,d.z],[d.x,.78,d.z]],g=>1.37-.47*g,p,14,!0),x.tube(i.solid,[[d.x,.78,d.z],[d.x,1.31,d.z]],.72,15068910,12,!0);for(let g of[-1,1])x.beam(i.solid,[d.x+g*.58,1.29,d.z],[d.x+g*.16,2.87,d.z],.15,.14,p);x.ball(i.flat,[d.x,2.95,d.z],[.24,.29,.24],p,8,6),l.anchor(d.x,d.z,2.61,2.61,0)}for(let f of[23,135,242]){let d=o.sample(f,-42);if(e.y(d.x,d.z)<-.3){l.moor(d.x,d.z,65,5.7,0,1.04,!0),c.box(i.solid,[d.x,1.042,d.z],[63,1.682,4.352],7364954);for(let p=-3;p<=3;p++)c.box(i.solid,[d.x+10*p,1.32,d.z],[.372,4.482,.415],4406585)}}let u=o.sample(539,-62);c.tube(i.cliff,[[u.x,-16,u.z],[u.x,15,u.z]],f=>38-f*24,12493447,15,!0),v_(c,i,[u.x,14.5,u.z]),c.flush(s.scene,!1,!1),y_(s,t,i,l),l.finish()}var{sin:Ca,cos:__,max:BS,min:h0,abs:A_,PI:Da,sqrt:VS,floor:HS,ceil:M_}=Math,gs=1712682,hh=14286636,u0=16730645,Hf=13883090,Bs=4804175,f0=15527143;function w_(s,t,e,i,n,r,o=8,a=Bs){let c=Sa(i,e),l=Math.hypot(...c),h=[-c[2]/l*r,0,c[0]/l*r],u=(f,d,p)=>Se(Vi(e,i,f),[p*h[0],d*n,p*h[2]]);for(let f of[-.5,.5]){for(let d of[0,1])s.beam(t,u(0,d,f),u(1,d,f),.086,.087,a);for(let d=0;d<o;d++)s.beam(t,u(d/o,d%2,f),u((d+1)/o,(d+1)%2,f),.063,.067,a)}for(let f of[0,.5,1])s.beam(t,u(f,1,-.5),u(f,1,.5),.114,.115,a)}function Vf(s,t,e,i,n=6.84){let r=e.wall+1.19;for(let o of[-1,1]){let a=r*o;St(s,t.solid,e,a,n*.512,0,1.07,n+1.17,1.24,gs),St(s,t.solid,e,a-o*.613,n*.581,0,.226,n*.97,.706,Hf),St(s,t.flat,e,a-o*.577,n*.325,-.696,.164,n*.732,.061,hh),St(s,t.solid,e,a,1.045,0,1.753,2.4,2.116,Bs);for(let c=0;c<3;c++)St(s,t.flat,e,a,1.074+.31*c,-1.067,1.674,.111,.044,c===0?u0:hh);s.beam(t.solid,rt(e,a,1.3,3.87),rt(e,a,n*.923,-.11),.264,.23,Bs)}w_(s,t.solid,rt(e,-r,n),rt(e,r,n),1.49,1.45,33,Bs),St(s,t.solid,e,0,n+1.01,0,2*r+1.2,2.08,1.706,gs),St(s,t.flat,e,0,n-.046,-.794,r*2+1.12,.091,.136,hh),St(s,t.solid,e,0,n+2.125,0,2*r+1.361,.162,1.92,Hf);for(let o of[-1,1])mo(s,t,i,e,0,n+1.012,o*.866,r*2+.911,2.011,0,o>0);for(let o=-r+1.95;o<r;o+=3.6)St(s,t.flat,e,o,n-.087,0,1.92,.053,.26,16775388)}function Gf(s,t,e,i,n,r,o,a,c,l=1){let h=rt(e,i,n,r-o/2),u=rt(e,i,n,r+o/2),f=c?1:0,d=1-f;s.grid(t.crowd,26,1,(p,x)=>[...Se(Vi(h,u,p),[0,a*x,0]),Q(f,d,p),x],(p,x)=>{let g=l*(.816+.153*Ca(p*71.33+r*.717+e.x+.137*e.z)+.166*x);return[g,g,g]})}function b_(s,t,e,i,n,r=6,o=!0){let a=i*(e.wall+3.1),c=12.1;for(let l=0;l<r;l++){let h=a+l*i*1.24,u=.75+l*.724;St(s,t.solid,e,h,u-.247,0,1.239,.426,c,l%2?6711664:8619653),Gf(s,t,e,h,u-.115,(n()-.5)*1.31,11.09+n()*1.064,2.52+n()*.376,n()>.53,.69+n()*.18)}for(let l of[-c/2,c/2])s.beam(t.solid,rt(e,a,.041,l),rt(e,a+i*(r*1.24),r*.72,l),.173,.3,Bs),St(s,t.solid,e,a+i*r*1.24,4.6,l,.229,9.2,.226,Hf);if(o){let l=a-i*1.465,h=a+i*r*1.3,u=3.482+r*.733;for(let f of[-c/2+.261,c/2-.261])s.beam(t.solid,rt(e,l,u+.831,f),rt(e,h,u,f),.27,.194,Bs),s.beam(t.solid,rt(e,l+i*2.25,u+.651,f),rt(e,h,u-1.316,f),.12,.144,Bs);for(let f=0;f<2;f++){let d=f*c/2-c/2;s.grid(t.solid,2,6,(p,x)=>rt(e,Q(l,h,p),u+1.155-p*.817+.738*Ca(x*Da),d+c/2*x),16249832)}St(s,t.solid,e,l,u+.956,0,.241,.413,c,gs),mo(s,t,"brand",e,l-i*.146,u+.812,0,11.96,.721,i*Da*.5,!0)}}function S_(s,t,e,i,n=!1){let r=i*(e.wall+.897),o=n?9.1:6.42;St(s,t.solid,e,r,o/2,0,.134,o+.35,.134,Bs),St(s,t.solid,e,r,.528,0,.225,1.724,.225,3159616),s.beam(t.solid,rt(e,r,o,0),rt(e,r-i*2.29,o+.38,0),.121,.114,7239553),St(s,t.solid,e,r-i*2.497,o+.36,0,1.371,.166,.579,gs),St(s,t.flat,e,r-i*2.497,o+.267,0,.941,.075,.417,16775638)}function T_(s,t,e,i,n,r=0,o=1){let a=Math.sign(i),c=6.64*o;St(s,t.solid,e,i,r+c*.5,0,.064,c,.064,4277843);let l=t.atlas.uv(n,a>0);s.grid(t.pennant,3,7,(h,u)=>{let f=o*h*(.856+.187*Ca(u*Da));return[...rt(e,i+f*.5*a,r+c*(.231+.755*u)-f*u**7*.448,f+Ca(u*6.27)*h*.14),Q(l[0],l[2],h),Q(l[1],l[5],u)]})}function E_(s,t,e,i,n=12){let r=i*(e.wall+.63),o=2.881;for(let a of[-n*.5,0,n*.5])St(s,t.solid,e,r,o*.5+.554,a,.083,o,.082,3357243),s.beam(t.solid,rt(e,r,o+.535,a),rt(e,r-i*.42,o+1.043,a),.078,.079,3357243);s.quad(t.wire,rt(e,r,1,-n*.5),rt(e,r,1,n*.5),rt(e,r,o+.535,n*.5),rt(e,r,o+.535,-n*.5),f0,[0,0,n*1.29,0,n*1.29,3.15,0,3.15]);for(let a of[1.074,o+.54])St(s,t.solid,e,r,a,0,.106,.073,n,gs)}function C_(s,t,e,i,n){let r=M_((n-i)/3.36),o=(l,h,u=0)=>{let f=h*Da;return rt(l,(l.wall+.78+u)*__(f),1.93+(8.15+u)*Ca(f))},a=l=>e.sample(Q(i,n,l)),c=Wt(r+1,a);s.grid(t.wall,24,r,(l,h,u,f)=>[...o(c[f],l),l*7,h*38],(l,h)=>{let u=.132+.214*(1-K(0,.09,h0(h,1-h)));return[u*.82,u*.92,u]});for(let l of[-1,1])for(let h=0;h<r;h++){let u=c[h],f=c[h+1],d=l*(u.wall+.76),p=l*(f.wall+.76);s.quad(t.solid,rt(u,d,0),rt(f,p,0),rt(f,p,2.2),rt(u,d,2.2),3028286);for(let g of[1.43,1.73])s.quad(t.flat,rt(u,d*.99,g),rt(f,p*.99,g),rt(f,p*.99,g+.092),rt(u,d*.99,g+.092),l>0?3791359:16746560);let x=l*6.15;h%4!==0&&(s.beam(t.flat,rt(u,x,8.83),rt(f,x,8.83),.42,.099,16774089),s.beam(t.flat,rt(u,l*11.7,6.24),rt(f,l*11.7,6.24),.121,.117,16750669)),h%11===3&&mo(s,t,"arrow",u,d*.946,2.401,0,1.454,1.372,l*1.12,l===1)}for(let l=0;l<=r;l+=4){let h=c[l];s.tube(t.solid,Wt(25,u=>o(h,u,-.17)),.179,5396578,5)}for(let l=0;l<2;l++){let h=c[l*r];s.grid(t.wall,28,2,(u,f)=>[...o(h,u,7.5*f),u*6,f],6515048),s.grid(t.wall,28,5,(u,f)=>[...o(a(l===0?.21*f:1-.21*f),u,7.5),u*7,f*4],5461843),s.tube(t.flat,Wt(31,u=>o(h,u,.2)),.115,l?hh:16749358,6);for(let u of[-1,1]){St(s,t.wall,h,u*(h.wall+6.31),3.1,0,10.16,8.2,5.11,7830134);for(let f=0;f<4;f++)St(s,t.flat,h,u*(h.wall+2.063),1.22+f*1.42,l?2.66:-2.66,1.314,.574,.111,f%2?gs:u0)}Fs(s,t,"district2",h,0,12.63,l?2.3:-2.3,13.73,2.76,l?Da:0,!1,!1)}}function d0(s,t,e){let{main:i,roads:n,L:r,T:o,inside:a,zones:c,open:l}=t,h=Le(27354),u=new $t,f=i.sample(0);Vf(u,e,f,"start",6.53);for(let x=-16;x<16;x++)for(let g=0;g<3;g++){let m=x*.75;u.quad(e.stripe,rt(f,m,.016,g*.728),rt(f,m+.75,.016,g*.728),rt(f,m+.75,.016,(g+1)*.728),rt(f,m,.016,(g+1)*.728),(g+x)%2?gs:f0)}for(let[x,g]of[[-8,-3.4],[-11,3.4],[-18,-3.4],[-21,3.4],[-30,0],[-38,-3.4],[-41,3.4],[-48,-3.4],[-51,3.4]]){let m=i.sample(x);for(let y of[-1,1])St(u,e.stripe,m,g+y*1.58,.016,1.733,.133,.006,1.447,15330016),St(u,e.stripe,m,g+y*1.58,.016,-1.877,.133,.006,1.042,13355708);St(u,e.stripe,m,g,.016,2.487,3.279,.008,.141,16052970),St(u,e.stripe,m,g,.016,-2.421,1.325,.008,.137,15774005)}St(u,e.solid,f,0,5.947,-.433,6.073,1.09,.564,922137);let d=[];for(let x=-2;x<=2;x++){let g=x*1.12;u.ball(e.solid,rt(f,g,5.947,-.752),[.463,.463,.13],329483,12,6);let m=new le(new aa(.345,24),new mn({color:7476758,toneMapped:!1}));m.position.set(...rt(f,g,5.947,-.89)),m.rotation.y=-f.yaw,d.push(m),s.scene.add(m)}s.bulbs=d;for(let x of[16,184,840,1612,2678,3661,4632,5524,6525,7132]){let g=i.sample(x),m=new $t;x>300&&x!==840&&x!==5524&&Vf(m,e,g,"district"+([1612,2678,0,6525,3661,5524,7132].indexOf(x)>=0?[1612,2678,0,6525,3661,5524,7132].indexOf(x):6),7.21),x===184&&Vf(m,e,g,"track",7.428),s.addLocal(g,m,575)}for(let x of t.cuts){let g=new $t,m=i.sample(x.start-43);Fs(g,e,"cut",m,x.side*(m.wall+1.7),3.04,0,6.428,1.64,x.side*.29);let y=x.sample(89);for(let A of[-1,1])St(g,e.solid,y,A*(y.wall+.35),3.05,0,.347,6.21,.387,gs),St(g,e.flat,y,A*(y.wall+.336),2.99,0,.435,5.853,.171,2293211);St(g,e.solid,y,0,6.366,.169,2*y.wall+1.16,1.51,.348,gs),mo(g,e,"cut",y,0,6.37,-.025,6.127,1.425);for(let A=0;A<4;A++){let _=i.sample(x.start-6+11*A),M=8.514*x.side;for(let b of[-1,1]){let S=M+b*.714;g.quad(e.stripe,rt(_,S,.018,-.763),rt(_,S+.39,.018,-.763),rt(_,M+.53,.018,1.12),rt(_,M+.14,.018,1.12),1239491)}}s.addLocal(m,g,540)}s.addLocal(f,u,825);let p=new $t;C_(p,e,i,...c.tunnel),s.addLocal(i.sample((c.tunnel[0]+c.tunnel[1])*.5),p,716);for(let x=0;x<r;x+=108){let g=new $t;for(let m=0;m<9&&x+12*m<r;m++){let y=x+12*m,A=i.sample(y),_=Pf(y,r),M=y<103||y>r-138,b=y>6410&&y<6854||y>3750&&y<4221;if(!(i.gap.voidAt(y,47)||a(y,"tunnel",11)))for(let S of[-1,1]){let[E,,w]=rt(A,S*A.wall);if(l(i,y,S,E,w,4))continue;let v=(y>6520&&y<6607||y>3900&&y<3980)&&S<0;(M&&A_(A.k)<.004&&Math.min(y,r-y)>8&&(S===1||y>r-95||y>45&&y<90)||v)&&(b_(g,e,A,S,h,S===1?6:4,S===1||v),E_(g,e,A,S)),(_&&m%2===0||b&&m%3===0||m===3&&x%3===0&&h()<.34)&&h0(y,r-y)>7&&T_(g,e,A,S*(A.wall+1.32),"flag"+(S>0?0:2),0,_?1.17:.97),!M&&(_||b||m%3===0&&h()>.742||a(y,"bridge"))&&m%3===0&&S_(g,e,A,S,_||b||a(y,"bridge")),b&&S===1&&m%3!==0&&Gf(g,e,A,S*(A.wall+2.48),-.233,0,10.1,2.73,m%2===0,.9),_&&!M&&m%2===0&&S===-1&&Gf(g,e,A,S*(A.wall+1.73),.007,0,9.27,2.636,m%4===0,.84)}}s.addLocal(i.sample(x+54),g,514)}}function uh(s,t,e,i,n=null){let r=t.geometry,o=r.attributes.position.array,a=r.attributes.color?.array,c=s.group(e),l=c.p.length/3,h=new Map,u=[],f=new Uint32Array(o.length/3);for(let p=0,x=0;p<o.length;p+=3,x++){let g=o[p],m=o[p+1],y=o[p+2],A=i?((Math.round(g/i)+100)*256+Math.round(m/i))*512+Math.round(y/i):x,_=h.get(A),M=(a?.[p]??1)*(n?.[0]??1),b=(a?.[p+1]??1)*(n?.[1]??1),S=(a?.[p+2]??1)*(n?.[2]??1);if(_===void 0)_=c.p.length/3,h.set(A,_),c.p.push(g,m,y),c.c.push(M,b,S),c.u.push(0,0),u.push(1);else{let E=_*3;c.p[E]+=g,c.p[E+1]+=m,c.p[E+2]+=y,c.c[E]+=M,c.c[E+1]+=b,c.c[E+2]+=S,u[_-l]++}f[x]=_}for(let p=0;p<u.length;p++){if(u[p]===1)continue;let x=1/u[p];for(let g=(p+l)*3;g<(p+l)*3+3;g++)c.p[g]*=x,c.c[g]*=x}let d=r.index.array;for(let p=0;p<d.length;p+=3){let x=f[d[p]],g=f[d[p+1]],m=f[d[p+2]];x!==g&&x!==m&&g!==m&&c.i.push(x,g,m)}}function p0(s,t,e,i,n,r,o,a){let c=new Re,l=new $t,h=he(16777215,.401,.352,{envMapIntensity:.771});for(let u of t.children){if(!u.isMesh||u.isSprite)continue;let f=u.material;if(f===e||f===r)uh(l,u,f===e?e:o.glass,.043);else if(f===i||f===n||f===o.white)uh(l,u,f,.0139);else if(f===o.black||f===o.glass)uh(l,u,o.glass,.049);else if(!f.transparent){let d=f.color.toArray();f===o.grille&&(d=[.016,.022,.031]),f.map&&f!==o.grille&&(d=[.014,.014,.022]),uh(l,u,h,.051,d)}}for(let u of[-1,1])for(let f of s.axles){let d=(m,y,A)=>[u*(s.track+s.tire*A),s.radius*(1+y*Math.sin(m*ye)),f+s.radius*y*Math.cos(m*ye)],p=s.id===1?9859908:s.id===3?7368823:3750723,x=[[.964,-.44],[.998,.353],[.921,.455],[.791,.5],[.737,.488],[.646,.474],[.461,.474],[.31,.475],[0,.452]],g=[1513242,1579036,1973794,1908e3,p,3486779,3158067,p,p];l.grid(h,20,x.length-1,(m,y,A,_)=>d(m,...x[_]),(m,y,A,_)=>g[_])}return l.flush(c,!0,!0),c.add(a.clone()),c.visible=!1,c}var{min:$S,max:tT,sin:vo,cos:fh,PI:eT,abs:iT}=Math;function m0(s,t,e,i,n){let{matte:r,black:o,rubber:a,chrome:c,glass:l,silver:h,dark:u}=n,[f,d,p,x]=t.glass,g=Q(d,p,.554),m=zn(t.roof,g,2),y=e*g,A=m-.38,_=.347,M=m-.202,b=he(16777215,.478,.12,{envMapIntensity:.477}),S=t.paint;s.box(r,[0,A-.193,y-.094],[1.367,.112,1.46]);let E=e*f+.354;s.ball(a,[0,A-.11,E],[.717,.17,.35],9212578,23,8),s.ball(o,[-_,A-.025,E+.139],[.264,.147,.222],7829888,20,8),s.box(r,[0,A-.161,y-.234],[.221,.18,.91]),s.box(a,[0,A-.174,y+.305],[1.339,.423,.156]);for(let C of[-1,1]){let N=_*C;s.ball(r,[N,A-.033,y+.159],[.224,.296,.088],11053224,15,9),s.ball(u,[N,M-.023,y+.167],[.144,.142,.072],6515061,16,8),s.box(o,[N,M-.123,y+.154],[.222,.237,.063],6316128,0,-.033);for(let k of[-1,1])s.ball(a,[N+.173*k,A-.056,y+.077],[.061,.19,.126],7632762,11,8),s.beam(b,[N+.106*k,A+.074,y+.096],[N+.074*k,A-.188,y+.051],.035,.014,S),s.box(o,[N+.073*k,A+.065,y+.074],[.068,.034,.019]);s.tube(r,[[C*.596,A-.228,y+.35],[C*.577,m-.165,y+.299],[C*.467,m-.114,y+.294],[C*.031,m-.098,y+.276]],.03,9346214),s.beam(o,[C*.558,A-.088,y+.246],[.054*C,m-.099,y+.288],.03,.047),s.box(r,[C*.691,A-.187,y-.062],[.077,.227,1.147]);let L=k=>{let z=.714-.693*k,j=f+.028+.014*vo(k*2.1);return i(j,z,C,.011)};s.tube(r,Wt(19,L),.008,11579568,5),s.tube(o,[i(f+.008,.551,C,.014),L(.59)],.007,10066329,5)}let w=[-_,M,y-.026];s.ball(b,w,[.129,.14,.157],12436936,26,15),s.grid(o,17,4,(C,N)=>{let L=(C-.5)*2.958,k=1-.05*(2*N-1)**2;return Se(w,[.134*vo(L)*k,-.046+N*.083,-.161*fh(L)*k])},9081243),s.tube(b,Wt(21,C=>Se(w,[.135*vo((C-.5)*4.85),.039,-.156*fh((C-.5)*4.85)])),.008,S,6),s.tube(b,Wt(17,C=>Se(w,[0,.14*fh((C-.5)*2.41),.156*vo((C-.5)*2.41)])),.012,2304567,5),s.ball(r,[-_,A-.1,y-.024],[.212,.181,.147]);let v=[-_,A-.013,y-.374];s.tube(a,Wt(29,C=>Se(v,[.157*fh(C*ye),.148*vo(C*ye),-.046*vo(C*ye)])),.022),s.ball(r,v,[.064,.052,.029]);for(let C of[-1,1]){let N=Se(v,[C*.144,.044,-.018]);s.beam(u,[-_+C*.161,A-.056,y-.073],N,.087,.081),s.ball(r,N,[.038,.052,.058]),s.beam(o,v,N,.034,.022)}let T=i(d-.036,0,1,-.049);s.box(r,T,[.215,.066,.041]),s.box(l,Se(T,[0,0,.022]),[.193,.048,.006]),s.beam(o,T,Se(T,[0,.044,-.027]),.028,.022)}function g0(){let s=he(596006,.101,.418,{envMapIntensity:1.428,transparent:!0,opacity:.558,depthWrite:!1});return s.forceSinglePass=!0,s.onBeforeCompile=t=>{t.fragmentShader=t.fragmentShader.replace("#include <opaque_fragment>",`
       float grazing=1.-max(dot(normal,normalize(vViewPosition)),0.);
       diffuseColor.a=clamp(diffuseColor.a+.40*pow(grazing,2.)+.22*smoothstep(.38,1.4,length(outgoingLight)),0.,.974);
       #include <opaque_fragment>
    `)},s}var ae=[1,1,1],Ni=s=>[s,s,s];var{sin:Oe,cos:Ji,max:Ra,min:Wf,abs:hi,PI:ni,sqrt:D_}=Math,dh;function Ia(){if(dh)return dh;let s=li(256,256,t=>{t.fillStyle="#424751",t.fillRect(0,0,256,256);for(let e=-1;e<=17;e++)for(let i=-1;i<=14;i++){let n=e*16+i%2*8,r=i*256/14;t.beginPath();for(let o=0;o<6;o++)t.lineTo(n+7.7*Oe(o*ni/3),r+8.2*Ji(o*ni/3));t.closePath(),t.fillStyle="#06080b",t.fill(),t.strokeStyle="#24282d",t.lineWidth=1.2,t.stroke()}});return s.wrapS=s.wrapT=ii,dh={dark:he(1514016,.34,.48),matte:he(790033,.49,.12),rubber:he(1842722,.72,.08),chrome:he(12962255,.213,.89),silver:he(7831431,.27,.77),glass:he(330513,.067,.54,{envMapIntensity:1.64}),black:he(1052948,.19,.52,{envMapIntensity:1.38}),slot:ci(526864),white:ci(15989503),grille:he(10921644,.64,.28,{map:s}),shadow:po([[0,.95],[.48,.89],[.68,.63],[.81,.34],[1,0]]),glow:po([[0,1],[.12,.85],[.29,.41],[.53,.14],[1,0]])},dh}function R_(s){let t=li(512,132,(e,i,n)=>{e.fillStyle="#0d1118",e.fillRect(0,0,i,n),e.strokeStyle="#67727a",e.lineWidth=4,e.strokeRect(4,4,i-8,n-8),e.fillStyle="#1752b0",e.fillRect(10,10,27,n-20),e.textAlign="center",e.fillStyle="#e5edf3",e.font='900 86px "Barlow Condensed",sans-serif',e.fillText("PL "+String(s.number).padStart(2,"0")+"  "+s.badge,i/2+12,103,394),e.fillStyle="#909798";for(let r of[58,460])for(let o of[20,112])e.beginPath(),e.arc(r,o,4,0,ye),e.fill()});return he(16777215,.37,.23,{map:t})}function I_(s,t){let{rubber:e,silver:i,chrome:n,matte:r,dark:o,black:a}=Ia(),c=s.radius,l=s.tire*.5,h=he(s.rim,.184,.77,{envMapIntensity:1.12}),u=he([16754944,14822161,16760070,15485715,13897737][s.id],.38,.42),f=new $t,d=new $t,p=c-.067,x=li(2048,128,(v,T,C)=>{v.fillStyle="#191b20",v.fillRect(0,0,T,C),v.fillStyle="#303136",v.fillRect(0,23,T,1),v.fillRect(0,C-20,T,3);for(let N=0;N<2;N++)v.save(),v.translate(N*T/2,0),v.font='italic 900 52px "Barlow Condensed",Arial',v.textAlign="left",v.fillStyle="#404146",v.fillText("STRATOS",15,86),v.font='800 26px "Barlow",Arial',v.fillText("P \u2022 C O R S A",227,75),v.fillText("315 / 30 ZR 21    105 Y",475,77),v.fillText("RADIAL    TUBELESS",740,77),v.restore()});x.wrapS=ii;let g=he(16777215,.63,.025,{map:x});function m(v,T,C,N=52,L=ae){v.grid(T,N,C.length-1,(k,z,j,V)=>{let[O,G]=C[V];return[O,Ji(ye*k)*G,Oe(ye*k)*G,k,z]},L)}m(f,e,[[-l+.021,.001],[-l,.23],[-l,.306],[-l+.007,c-.018],[-l+.021,c-.004],[-l+.04,c],[l-.04,c],[l-.021,c-.004],[l-.013,c-.012],[l-.006,c-.023]],52),m(f,g,[[l-.014,c-.012],[l-.005,c-.021],[l,c-.032],[l+.001,c-.047],[l,c-.057],[l-.003,c-.067]],56);for(let v of[-.085,-.034,.034,.085])m(f,r,[[v-.004,c+9e-4],[v+.004,c+9e-4]],48);m(f,r,[[l-.106,0],[l-.106,p],[l-.009,p]],48),m(f,h,[[l-.061,p-.024],[l-.007,p-.018],[l+.001,p-.012],[l+.006,p-.006],[l+.002,p-.001],[l-.018,p+.005]],56),m(f,n,[[l+.0064,p-.0075],[l+.0064,p-.004]],56,Ni(.66)),m(f,n,[[l+.001,p-.013],[l+.001,p-.011]],56,Ni(.49)),m(d,i,[[l-.084,.063],[l-.084,.223],[l-.072,.226],[l-.071,.09],[l-.067,.088],[l-.067,.019]],48,Ni(.215));for(let v=0;v<29;v++){let T=v*ye/29;for(let C of[.149,.175,.2]){let N=T+C*3.6,L=C*Ji(N),k=C*Oe(N);d.quad(r,[l-.07,L-.005,k],[l-.07,L,k-.005],[l-.07,L+.005,k],[l-.07,L,k+.005])}}for(let v of[1,-1]){let T=v*.081;d.box(u,[l-.059,T,.187],[.056,.09,.046],ae,0,v*-.36)}d.box(u,[l-.056,0,.197],[.057,.157,.073],ae);for(let v=0;v<3;v++)d.box(r,[l-.026,.048-v*.047,.203],[.004,.036,.007],ae,0,-.22);let{spokes:y,duo:A}=s;function _(v,T,C,N){let L=[0,-Oe(v[3]),Ji(v[3])],k=[[-.5,-.023],[-.56,-.008],[-.467,0],[-.37,.003],[.37,.003],[.467,0],[.56,-.008],[.5,-.023],[-.5,-.023]],z=(j,V,O)=>{let[G,ct]=k[V];return[j[0]+ct,j[1]+G*O*L[1],j[2]+G*O*L[2]]};f.grid(h,8,1,(j,V,O,G)=>G?z(T,O,N):z(v,O,C),j=>Ni(.43+.56*Oe(ni*j))),f.beam(i,z(v,2,C),z(T,2,N),.0027,.0029,Ni(.665),[1,0,0])}for(let v=0;v<y;v++){let T=ye*v/y,C=(z,j,V)=>[l-V,j*Ji(z),j*Oe(z),z],N=C(T,.031,.036),L=C(T,.098,.016),k=y>7?.032:A?.055:.067;_(N,L,k*.704,k);for(let z=0;z<(A?2:1);z++){let j=A?z?1:-1:0,V=A?j*(y>7?.12:A===2?.267:.192):s.id===1?.142:-.112,O=C(T+j*.128*(y>7?.58:1),.096,.016),G=C(T+V*.57,.193,.002),ct=C(T+V,p-.008,.009),lt=A?y===10?.011:.02:.051;_(O,G,k*(A?.52:.935),lt),_(G,ct,lt,lt*(A?.875:1.233))}}m(f,h,[[l-.046,0],[l-.042,.066],[l-.02,.053],[l-.02,0]],24),m(f,a,[[l-.015,.033],[l-.013,0]],16),m(f,n,[[l-.012,.027],[l-.012,.023]],18),m(f,h,[[l-.012,.02],[l-.005,.017],[l-.005,.003]],6);for(let v=0;v<5;v++){let T=ye*v/5;f.ball(n,[l-.018,.043*Ji(T),.043*Oe(T)],[.007,.006,.006],ae,5,3)}let M=new Re,b=new Re;f.flush(M,!1,!0),d.flush(b,!1,!0);let S=[],E=[];for(let v of[-1,1]){let T=new Re;T.scale.x=v,t.add(T);let C=[M,b].map(N=>{let L=new an(new Float32Array(32),16);L.setUsage(hs);for(let k of N.children){let z=new ea(k.geometry,k.material,2);z.instanceMatrix=L,z.receiveShadow=!0,z.boundingSphere=new $e(new B(s.track,c,0),2.63),T.add(z)}return L});E.push(C)}for(let v of[0,1])for(let T of[-1,1]){let C=new Re,N=new Re;C.position.set(s.track*T,c,s.axles[v]),C.scale.x=T;let L=new le(new ti(.758,.861),new mn({color:131592,map:Ia().shadow,transparent:!0,opacity:.9,depthWrite:!1}));L.rotation.x=-ni/2,L.position.set(s.track*T,.026,s.axles[v]),t.add(L),S.push({knuckle:C,wheel:N,axis:v,side:T,shadow:L})}let w=new ge;return S.commit=()=>{for(let{knuckle:v,wheel:T,axis:C,side:N}of S){let[L,k]=E[N<0?0:1];v.updateMatrix(),T.updateMatrix(),w.makeScale(N,1,1).multiply(v.matrix),w.toArray(k.array,C*16),w.multiply(T.matrix).toArray(L.array,C*16),C&&(L.needsUpdate=!0,k.needsUpdate=!0)}},S.commit(),S}function L_(s,t){let e=t.len/2;for(let[i,n]of s.groups){let u=function(p,x){let g=Math.min(p,x)*1e6+Math.max(p,x);if(h.has(g))return h.get(g);let m=r.length/3;h.set(g,m);for(let y=0;y<3;y++)r.push((r[p*3+y]+r[x*3+y])*.5),a.push((a[p*3+y]+a[x*3+y])*.5);for(let y=0;y<2;y++)o.push((o[p*2+y]+o[x*2+y])*.5);return m},f=function(p,x){return Ra(hi(r[p*3]-r[x*3]),hi(r[p*3+1]-r[x*3+1]),hi(r[p*3+2]-r[x*3+2])*.62)},d=function(p,x,g,m=0){if(m>7){l.push(p,x,g);return}let y=f(p,x),A=f(x,g),_=f(g,p),M=Ra(y,A,_);if(M<.102){l.push(p,x,g);return}if(M===A){let S=p;p=x,x=g,g=S}else if(M===_){let S=g;g=x,x=p,p=S}let b=u(p,x);d(p,b,g,m+1),d(b,x,g,m+1)},r=n.p,o=n.u,a=n.c,c=n.i,l=[],h=new Map;for(let p=0;p<c.length;p+=3){let x=c[p],g=c[p+1],m=c[p+2];Wf(hi(r[x*3+2]),hi(r[g*3+2]),hi(r[m*3+2]))>e-.63?d(x,g,m):l.push(x,g,m)}n.i=l;for(let p=0;p<r.length;p+=3){let x=r[p],g=r[p+1],m=r[p+2],y=m>0?1:-1,A=K(e-.49,e-.014,hi(m));if(A>0){let _=[1,.71,1.07,1.03,.63][t.id],M=hi(x)**3*(y>0?.231:.264)*_,b=y>0?.033*Math.exp(-((g-.61)**2)/.008)+.083*(1-K(.092,.235,g)):.044*Math.exp(-((g-.31)**2)/.011)+.026*K(.43,.67,g);r[p+2]-=y*A*(M+b),r[p]=x*(1-A*.037*(1-K(.12,.44,g)))}if(i.isMeshStandardMaterial){let _=.69+.31*K(.08,.445,g);a[p]*=_,a[p+1]*=_,a[p+2]*=_}}}}function x0(s){let{id:t,shape:e,roof:i,axles:n,radius:r}=s,o=s.len/2,a=s.width/2,{dark:c,matte:l,chrome:h,silver:u,rubber:f,glass:d,black:p,white:x,slot:g,grille:m,shadow:y,glow:A}=Ia(),_=new ca({color:s.paint,metalness:t===4?.34:.635,roughness:.199,clearcoat:1,clearcoatRoughness:.09,vertexColors:!0,side:Ee,envMapIntensity:1.13}),M=ci(16718130),b=he(5767697,.19,.38),S=ci(5046282),E=new Re,w=new Re,v=new $t;E.add(w);let T=r+.036,C=.139,N=R=>zn(e,R,1)*a,L=R=>zn(e,R,3),k=R=>zn(e,R,2),z=R=>Wf(...n.map(P=>hi(R-P)));function j(R){let P=z(R);return P<=T?r+D_(Ra(0,T*T-P*P))+.011:P<T+.035?Q(r+.011,C,K(T,T+.035,P)):C}function V(R,P){let Y=k(R),J=L(R);return Q(Y,J,K(.39,.856,hi(P)))-.013*K(0,.5,hi(P))-.071*K(.83,1.02,hi(P))+.012*Math.exp(-((hi(P)-.792)**2)/.006)}function O(R,P,Y=0){return[P*N(R),V(R,P)+Y,o*R]}function G(R,P,Y,J=0){let at=j(o*R),tt=V(R,.905),$=z(o*R),Lt=Q(tt,at,P),ue=we((tt-Lt)/Ra(.001,tt-C)),Tt=Ra(0,Lt-r-.011),Te=Math.hypot($,Tt),De=1-K(T+.003,T+.149,Te),ui=Oe(ni*ue)**2*K(.383,.773,ue),bi=zn([[0,.905],[.084,.956],[.201,.988],[.361,.997],[.777,.962],[1,.948]],ue)-ui*(t===0?.0386:t===2?.032:.025);return bi=Q(bi,1.004,De*(1-(1-P)**3)),[Y*(N(R)*bi+J),Lt,o*R]}let ct=Wt(84,R=>R*2-1);for(let R of n){for(let P=0;P<=34;P++)ct.push((R+T*Ji(ni*P/34))/o);for(let P of[-1,1])for(let Y of[.006,.019,.033,.037,.075])ct.push((R+P*(T+Y))/o)}ct.push(...e.map(R=>R[0]));let lt=Array.from(new Set(ct.map(R=>+R.toFixed(6)))).sort((R,P)=>R-P),At=[-.905,-.87,-.8,-.731,-.64,-.51,-.43,-.31,-.17,0,.17,.31,.43,.51,.64,.731,.8,.87,.905],Xt=(R,P)=>K(s.glass[0]-.009,s.glass[0]+.083,R)*(1-K(s.glass[3]-.14,s.glass[3]+.008,R))*(1-K(.62,.849,hi(P)));v.grid(_,At.length-1,lt.length-1,(R,P,Y,J)=>O(lt[J],At[Y],-.441*Xt(lt[J],At[Y])),(R,P,Y,J)=>Ni(1-.99*K(.001,.22,Xt(lt[J],At[Y]))),!0);for(let R of[-1,1]){v.grid(_,17,lt.length-1,(P,Y,J,at)=>G(lt[at],P,R),P=>Ni(1-.28*P*P),R>0),v.grid(l,1,lt.length-1,(P,Y,J,at)=>{let tt=G(lt[at],1,R);return tt[0]-=P*.31*R,tt[1]-=P*.026,tt},ae,R>0);for(let P of n){let Y=Wt(40,at=>{let tt=P-T*Ji(ni*at);return[R*(N(tt/o)*1.002+.003),r+.011+T*Oe(at*ni),tt]});for(let at of[-1,1]){let tt=P+at*(T+.035),$=[R*N(tt/o)*.995,C,tt];at<0?Y.unshift($):Y.push($)}v.tube(_,Y,t===1||t===4?.017:.008,ae,6);let J=Y.slice(1,-1);v.grid(g,1,J.length-1,(at,tt,$,Lt)=>[R*.869,Q(.18,J[Lt][1],at),J[Lt][2]])}}v.box(l,[0,.145,0],[1.57,.082,s.len-.21]);for(let R of[-1,1]){v.grid(_,28,4,(P,Y)=>{let J=P*2-1;return[N(R)*J*(.95+.05*Oe(ni*Y)),Q(.125,V(R,J*.906),Y),R*o]},Nt,R===-1);for(let P of[-1,1])v.grid(_,1,10,(Y,J)=>{let at=G(R,J,P);return Vi(at,[P*N(R)*(.95+.05*Oe(ni*J)),Q(V(R,.906),.125,J),R*o+5e-4*R],Y)})}function Nt(R,P){return Ni(.46+.54*P)}let st=i[0][0],ht=i.at(-1)[0],[ut,Dt,vt,yt]=s.glass;function te(R,P,Y,J=0){let at=zn(i,R,1),tt=zn(i,R,2),$=N(R)*(.866-(t===2?.041:0)),Lt=V(R,$/N(R))-.025,ue=Math.max(.002,tt-Lt),Tt=Wf(ue*.87,.05),Te=P<=.77?at*P/.77:Q(at,$,(P-.77)/.23),De=P<=.77?tt-Tt*(P/.77)**2.45:Q(tt-Tt,Lt,((P-.77)/.23)**1.45);return[Y*(Te+J*P),De+J*(1-.63*P),R*o]}let F=t===2||t===1||t===0,se=g0();m0(v,s,o,te,Ia());for(let R of[-1,1]){let $=function(Pt,Me){let $i=Q(at,Y,Me),Ke=Q(tt,J,Me),vi=Q($i,Ke,Pt);return te(vi,Q(.806,.975,Me),R,.009)},P=[[st,ut,_],[ut,Dt,se],[Dt,vt,F?p:_],[vt,yt,se],[yt,ht,_]];for(let[Pt,Me,$i]of P){let Ke=Math.max(4,Math.ceil((Me-Pt)*42));v.grid($i,9,Ke,(vi,qs)=>te(Q(Pt,Me,qs),vi*.754,R),ae,R>0),v.grid(_,3,Ke,(vi,qs)=>te(Q(Pt,Me,qs),Q(.754,.806,vi),R),ae,R>0),v.grid(_,2,Ke,(vi,qs)=>te(Q(Pt,Me,qs),Q(.975,1,vi),R),ae,R>0)}let Y=ut+.052,J=yt-(t===2?.23:t===4?.083:.098),at=Dt-.003,tt=vt-.022;v.grid(_,12,8,(Pt,Me)=>te(Q(st,Q(at,Y,Me),Pt),Q(.806,.975,Me),R),ae,R>0),v.grid(_,12,8,(Pt,Me)=>te(Q(Q(tt,J,Me),ht,Pt),Q(.806,.975,Me),R),ae,R>0),v.grid(se,24,8,$,ae,R>0);let Lt=t===3?h:l;for(let Pt=0;Pt<=1;Pt++)v.tube(Lt,Wt(31,Me=>$(Me,Pt)),.008,ae,6),v.tube(l,Wt(10,Me=>$(Pt,Me)),.009,ae,6);t!==2&&v.tube(p,Wt(10,Pt=>$(.802-Pt*.059,Pt)),t===4?.027:.016);for(let Pt of[ut,Dt,vt,yt])v.tube(l,Wt(14,Me=>te(Pt,Me*.755,R,.003)),.008,ae,5);v.tube(l,Wt(36,Pt=>te(Q(ut,Dt,Pt),.75,R,.003)),.008,ae,5),v.tube(l,Wt(36,Pt=>te(Q(vt,yt,Pt),.75,R,.003)),.008,ae,5);let ue=G(t===3?-.18:-.26,.08,R,-.028),Tt=[R*(a+.101),ue[1]+.134,-.59+(t===3?.225:0)];v.beam(p,ue,Se(Tt,[-R*.049,-.02,0]),.055,.038),v.ball(p,Tt,[.152,.061,.089]),v.ball(t===2?p:_,Se(Tt,[0,.017,-.006]),[.151,.055,.091]),v.ball(u,Se(Tt,[0,.006,.073]),[.113,.041,.017]),v.tube(x,[[Tt[0]+R*.05,Tt[1],Tt[2]-.08],[Tt[0]+R*.139,Tt[1]+.002,Tt[2]-.033]],.005);let Te=n[0]+T+.046,De=n[1]-T-.046,ui=(Pt,Me,$i=0)=>[R*(N(Pt/o)*.969+$i),Me,Pt],Hi=Wt(18,Pt=>ui(Q(Te,De,Pt),.135+.072*Pt**4,.021));v.grid(c,1,Hi.length-1,(Pt,Me,$i,Ke)=>Se(Hi[Ke],[R*(Pt*.04-.018),Pt*.044,0])),v.tube(p,Hi,.027),v.tube(_,Hi.map(Pt=>Se(Pt,[R*.018,.032,0])),.012);let bi=t===2?.145:t===0?.205:.318,qn=Cf([[-.33,.052,0],[-.363,.28,0],[-.305,.86,0],[-.26,.91,0],[bi-.032,.91,0],[bi,.699,0],[bi+.049,.19,0],[bi+.049,.03,0]],31);if(v.tube(l,qn.map(([Pt,Me])=>G(Pt,Me,R,.0035)),.0046,ae,4),v.tube(t===3?h:p,Wt(6,Pt=>G(bi-.06+.071*Pt,.215,R,.008)),.012),t===0||t===2||t===1){let Pt=(Ke,vi)=>G(Ke,vi,R,.019),Me=t===1?[Pt(-.39,.45),Pt(-.296,.42),Pt(-.329,.72),Pt(-.389,.85)]:t===2?[Pt(.04,.796),Pt(.31,.286),Pt(.39,.32),Pt(.356,.877),Pt(.21,.886)]:[Pt(.145,.59),Pt(.276,.358),Pt(.365,.29),Pt(.332,.805),Pt(.314,.87),Pt(.193,.82)],$i=t===1?[[[-.39,.45],[-.296,.42]],[[-.389,.85],[-.329,.72]]]:t===2?[[[.04,.796],[.31,.286]],[[.21,.886],[.356,.877]]]:[[[.145,.59],[.365,.29]],[[.193,.82],[.314,.87]]];if(v.grid(g,9,8,(Ke,vi)=>Pt(...Vi(Vi($i[0][0],$i[0][1],Ke),Vi($i[1][0],$i[1][1],Ke),vi))),t===2&&v.grid(l,7,6,(Ke,vi)=>Pt(Q(.31,.356,vi)+.056*Ke*(1-vi),Q(.286,.877,vi))),v.tube(t===2?c:_,Me.slice(0,3),.017),v.tube(c,Me.slice(2),.014),t===0)for(let Ke=0;Ke<3;Ke++)v.tube(u,[Pt(.253,.51+Ke*.11),Pt(.339,.474+Ke*.112)],.005,Ni(.51))}else for(let Pt=0;Pt<3;Pt++)v.tube(h,Wt(7,Me=>G(-.401+Me*.11,.24+Pt*.047,R,.012)),.009);v.tube(l,Wt(32,Pt=>O(Q(-.891,ut,Pt),R*Q(.498,.61,Pt),.002)),.004,ae,4)}if(t===4||t===3){let R=t===4?p:he(16772813,.32,.42);for(let P of[-1,1]){let Y=P*(t===4?.143:.128),J=t===4?.109:.018;for(let[at,tt]of[[-1,ut-.008],[yt+.01,1]])v.grid(R,3,23,($,Lt)=>{let ue=Q(at,tt,Lt);return O(ue,(Y+Q(-J,J,$))/N(ue),.004)},ae,!0);v.grid(R,3,16,(at,tt)=>{let $=Q(Dt+.007,vt-.006,tt);return te($,(hi(Y)+Q(-J,J,at))*.77/zn(i,$,1),P,.005)},ae,P>0)}}if(t===1||t===4)for(let R of[-1,1])for(let P=0;P<5;P++){let Y=-.739+P*.029,J=t===4?.29:t===2?.487:.33;v.grid(p,5,1,(at,tt)=>O(Y+tt*.017+at*(t===2?.042:-.03),R*Q(J,J+.218,at),.005),ae,R>0)}if(t===0||t===2)for(let R=0;R<(t===2?8:4);R++){let P=vt+.094+R*(t===2?.041:.061);v.grid(t===2?c:p,16,2,(Y,J)=>{let at=Y*2-1;return te(P+J*.016,hi(at)*.752,at>0?1:-1,.015+J*.013)},ae,!0)}function Ut(R,P,Y,J=.015){return[P,Y,R*(o+J-.035*P*P)]}function Ct(R,P,Y,J=.035,at=0,tt=p){let $=P.map(([Tt,Te])=>Ut(R,Tt,Te,J)),Lt=P.reduce((Tt,Te)=>Tt+Te[0],0)/P.length,ue=P.reduce((Tt,Te)=>Tt+Te[1],0)/P.length;if(Y===m)for(let Tt=0;Tt<P.length;Tt++){let Te=P[Tt],De=P[(Tt+1)%P.length];v.quad(Y,Ut(R,Lt,ue,J-.003),$[Tt],$[(Tt+1)%$.length],Ut(R,Lt,ue,J-.003),ae,[Lt*3,ue*3,Te[0]*3,Te[1]*3,De[0]*3,De[1]*3,Lt*3,ue*3])}else v.face(Y,$);at>0&&v.tube(tt,[...$,$[0]],at,ae,6)}function Rt(R,P,Y,J,at,tt,$,Lt=.05,ue=0,Tt=p){let Te=[];for(let De=0;De<4;De++){let ui=P+(De===0||De===3?1:-1)*(J/2-tt),Hi=Y+(De<2?1:-1)*(at/2-tt);for(let bi=0;bi<5;bi++){let qn=(De+bi/4)*ni*.5;Te.push([ui+Ji(qn)*tt,Hi+Oe(qn)*tt])}}Ct(R,Te,$,Lt,ue,Tt)}function qt(R,P,Y,J=.009,at=.055,tt=ae){v.tube(P,Y.map(([$,Lt])=>Ut(R,$,Lt,at)),J,tt,7,!0)}function It(R,P,Y,J,at,tt=.012,$=.051,Lt=1){qt(R,at,Wt(29,ue=>[P+Ji(ye*ue)*J,Y+Oe(ye*ue)*J*Lt]),tt,$)}function ie(R){return R.concat(R.slice().reverse().map(([P,Y])=>[-P,Y]))}let He=s.rear;for(let R of[-1,1]){let P=R<0?.075:.054,Y=R<0?.96:.965;v.grid(c,20,2,(J,at)=>{let tt=(J*2-1)*Y;return[tt,.098+.049*tt*tt+at*.036,R*(o+P-.294*tt**8-.468*at)]},ae,R<0),v.tube(p,Wt(31,J=>{let at=(J*2-1)*Y;return[at,.112+.049*at*at,R*(o+P-.294*at**8)]}),.021)}let _t=[[[.258,.365],[.392,.339],[.503,.176],[.219,.159]],[[.386,.483],[.521,.407],[.424,.193]],[[.221,.267],[.367,.289],[.52,.157]],[[.339,.496],[.471,.448],[.527,.391],[.478,.267],[.404,.212],[.28,.181]],[[.418,.602],[.488,.553],[.484,.39],[.344,.353]]][t];if(Ct(-1,ie(_t),m,.049,t===3?.013:.016,t===3?h:p),t===3||t===4)for(let R=0;R<(t===3?5:3);R++){let P=(t===3?.25:.411)+R*.054;qt(-1,t===3?h:u,[[-.48,P],[0,P],[.48,P]],.005,.067)}for(let R of[-1,1]){let P=tt=>tt.map(([$,Lt])=>[$*R,Lt]);if(v.tube(l,Wt(9,tt=>G(-.908+.083*tt,.395,R,.007)),.012,ae,5),v.tube(x,Wt(9,tt=>G(-.902+.063*tt,.394,R,.016)),.006,16686902,5),t!==3&&t!==4){let tt=t===2?.314:t===1?.374:.423;Ct(-1,P([[.492,tt-.074],[.781,tt],[.809,.222],[.606,.153]]),g,.044,.013);for(let $=0;$<3;$++)qt(-1,c,P([[.653,.215+.039*$],[.782,.227+.039*$]]),.009,.055)}else Ct(-1,P([[.63,.351],[.824,.346],[.804,.19],[.599,.193]]),m,.042,.012);let Y=t===2?-.964:-.969,J=t===2?-.793:-.784,at=(tt,$,Lt=0)=>{let ue=Q(Y,J,$)+.033*(tt-.5)+.023*Math.pow(tt-.5,2),Tt=Q(Q(.484,.716,$),Q(.851,.903,$),tt)+.013*Oe(ni*$);return O(ue,Tt*R,.012+Lt+.008*Oe(tt*ni)*Oe($*ni))};if(t===0||t===2){v.grid(d,12,18,($,Lt)=>at($,Lt),ae,R>0);let tt=[...Wt(16,$=>at($,0)),...Wt(15,$=>at(1,$)),...Wt(9,$=>at(1-$,1)),...Wt(16,$=>at(0,1-$))];v.tube(p,tt,.009,ae,5),v.tube(u,Wt(22,$=>at(.945,$,.008)),.006);for(let $=0;$<(t===2?3:2);$++){let Lt=t===2?.267+.233*$:.309+.337*$,ue=t===2?.421:.278+$*.118,Tt=t===2?.089:.122,Te=(De,ui=1,Hi=.012)=>at(Lt+Ji(De*ye)*Tt*ui,ue+Oe(De*ye)*.088*ui,Hi);v.tube(h,Wt(17,De=>Te(De)),.006,Ni(.687),5),v.grid(p,16,3,(De,ui)=>Te(De,ui,.013+ui*.006),Ni(.6)),v.grid(x,16,4,(De,ui)=>Te(De,ui*.615,.029-.005*ui*ui),12770796)}if(v.tube(x,Wt(18,$=>at(.077+.864*$,.082,.013)),t===2?.008:.011),v.tube(x,Wt(18,$=>at(t===2?.077:.905,.081+.823*$,.013)),.007),t===2)v.tube(x,Wt(18,$=>at(.089+.724*$,.103+.743*$,.018)),.007);else for(let $=0;$<4;$++)v.tube(u,Wt(6,Lt=>at(.121+.341*Lt,.539+$*.087,.01)),.004,Ni(.48),5)}if(t===3){let tt=($,Lt,ue=0)=>O(-.886+.069*Lt*Oe($*ye),R*(.695+.172*Lt*Ji($*ye)),ue);v.grid(d,28,6,($,Lt)=>tt($,Lt,.013),ae,R>0),v.tube(h,Wt(32,$=>tt($,1,.017)),.012),v.tube(x,Wt(29,$=>tt($,.83,.024)),.009);for(let $=0;$<2;$++)v.ball(u,tt($*.5,.344,.022),[.047,.012,.045],Ni(.4),16,6),v.ball(x,tt($*.5,.344,.028),[.029,.012,.029],ae,16,7)}if(t===1||t===4){let tt=t===1?.501:.524;if(t===1){Ct(-1,P([[.405,tt+.021],[.77,tt+.065],[.822,tt+.028],[.789,tt-.063],[.533,tt-.059]]),d,.043,.014),qt(-1,x,P([[.435,tt+.013],[.746,tt+.041],[.798,tt+.013]]),.012,.065);for(let $=0;$<3;$++)qt(-1,x,P([[.568+$*.076,tt-.03],[.588+$*.076,tt+.006]]),.012,.064);v.tube(x,Wt(16,$=>O(Q(-.968,-.852,$),R*Q(.784,.855,$),.009)),.008)}else{Rt(-1,R*.674,tt,.385,.19,.054,d,.046,.011);for(let $ of[.587,.759])It(-1,$*R,tt,.062,u,.012,.062),It(-1,$*R,tt,.053,x,.009,.075);Ct(-1,P([[.075,.283],[.547,.268],[.509,.161],[.023,.176]]),m,.037,.01)}}if((t===0||t===2)&&(v.tube(p,Wt(17,tt=>O(Q(-.875,-.672,tt),R*Q(.42,.39,tt),.005)),.006),t===2))for(let tt=0;tt<3;tt++)v.grid(p,5,2,($,Lt)=>O(-.746+.043*tt+.024*Lt+.035*$,R*Q(.468,.697,$),.012),ae,R>0)}let U=[[[.378,.382],[.717,.339],[.83,.213],[.885,.138]],[[.46,.385],[.75,.343],[.89,.225],[.892,.13]],[[.411,.478],[.824,.437],[.886,.264],[.928,.135]],[[.464,.374],[.771,.334],[.817,.178],[.862,.134]],[[.444,.413],[.825,.339],[.858,.154]]][t];Ct(1,ie(U),l,.042,.015,c);for(let R=-3;R<=3;R++){let P=R*.122;v.box(c,[P,.181,o+.036],[.016,.142-.015*hi(R),.182],ae,R*.057,-.22),v.tube(u,[[P,.123,o+.121],[P,.228-hi(R)*.01,o+.102]],.003,Ni(.54),5)}function D(R,P,Y,J=1){let at=o+.065;v.grid(h,26,3,(tt,$,Lt,ue)=>{let Tt=Y*[1.012,1,.928,.84][ue];return[R+Tt*Ji(tt*ye),P+Tt*Oe(tt*ye)*J,at+[-.104,-.003,.002,-.027][ue]]}),It(1,R,P,Y*.888,c,.006,.063,J),It(1,R,P,Y*1.088,l,.01,.044,J),v.grid(g,23,1,(tt,$)=>[R+$*Y*.91*Ji(tt*ye),P+$*Y*.91*Oe(tt*ye)*J,at-.021])}let X=[];for(let R of[-1,1]){let P=[[.568,.704],[.55,.721],[.094],[.622],[.56,.727]][t];for(let Y of P){let J=t===2?.394:t===3?.248:.267;D(Y*R,J,t===3?.121:t===2?.082:.061,t===3?.6:1),X.push([Y*R,J,o+.1])}qt(1,b,[[.739*R,.398],[.827*R,.417]],.014,.051)}let Z=[];if(t===0){Ct(1,ie([[.278,.752],[.704,.766],[.876,.704],[.893,.618],[.803,.477],[.612,.47],[.47,.507],[.266,.541]]),l,.036,.016),Ct(1,ie([[.325,.73],[.721,.749],[.861,.693],[.799,.498],[.612,.492],[.345,.562]]),m,.052);for(let R of[-1,1]){let P=tt=>tt.map(([$,Lt])=>[$*R,Lt]),Y=P([[.158,.663],[.351,.676],[.506,.693],[.731,.709],[.858,.682],[.843,.631],[.783,.59],[.588,.575],[.472,.584],[.261,.625]]);Ct(1,Y,p,.071,.007);let J=P([[.18,.651],[.391,.676],[.612,.694],[.746,.695],[.834,.671],[.813,.641],[.743,.615],[.597,.607],[.502,.612]]);qt(1,b,J,.022,.082),qt(1,M,J,.009,.1),qt(1,S,P([[.266,.644],[.413,.654],[.665,.668],[.779,.659]]),.009,.097);for(let tt=0;tt<12;tt++){let $=.447+tt*.026,Lt=.63+.008*Oe(tt*.26);qt(1,S,P([[$,Lt],[$+.008,Lt+.017]]),.003,.099)}Z.push(Ut(1,.627*R,.678,.111));let at=P([[.73,.459],[.835,.474],[.88,.404],[.86,.301],[.802,.319]]);Ct(1,at,m,.054,.009);for(let tt=0;tt<2;tt++)qt(1,l,P([[.776+tt*.03,.417-tt*.046],[.856,.423-tt*.048]]),.006,.072);qt(1,_,P([[.255,.505],[.433,.46],[.61,.437],[.757,.451]]),.012,.033)}Rt(1,0,.411,.535,.181,.032,c,.046,.007,p)}else if(t===1){Rt(1,0,.672,1.72,.247,.064,p,.048,.011);for(let R of[-1,1]){for(let P=0;P<3;P++){let Y=R*(.404+.154*P),J=.667+P*.006,at=[[Y+R*.066,J+.066],[Y-R*.058,J+.056],[Y-R*.101,J-.053],[Y+R*.029,J-.047]];Ct(1,at,b,.058),qt(1,M,at.concat([at[0]]),.012,.072),qt(1,S,[[Y+R*.023,J+.018],[Y-R*.046,J-.011]],.018,.077)}Z.push(Ut(1,.625*R,.684,.096))}}else if(t===2){Ct(1,ie([[.66,.745],[.846,.713],[.869,.57],[.61,.495],[.405,.502]]),m,.047,.022);for(let R of[-1,1]){let P=[[.012*R,.632],[.45*R,.632],[.66*R,.697],[.827*R,.693]];qt(1,b,P,.033,.072),qt(1,M,P,.014,.097),qt(1,S,[[.447*R,.633],[.57*R,.57],[.748*R,.57]],.015,.096),Z.push(Ut(1,.631*R,.661,.106))}}else if(t===3)for(let R of[-1,1]){let P=[[.22*R,.652],[.577*R,.74],[.761*R,.738],[.805*R,.701],[.761*R,.617],[.548*R,.592]];Ct(1,P,b,.052,.015,p);let Y=Cf(P.map(([J,at])=>[J,at,0]),40,!0);qt(1,M,Y,.012,.074),qt(1,S,[[R*.411,.649],[R*.599,.671],[R*.741,.669]],.018,.078),Z.push(Ut(1,.61*R,.658,.094))}else{Ct(1,ie([[.852,.802],[.881,.575],[.695,.534]]),p,.041,.015);for(let R of[-1,1]){for(let P=0;P<3;P++){let Y=(.398+.151*P)*R;Rt(1,Y,.674,.104,.188,.021,b,.064,.009);for(let J of[-1,1])qt(1,M,[[Y+.031*J,.607],[Y+.031*J,.743]],.013,.08);qt(1,S,[[Y,.61],[Y,.736]],.012,.09)}Z.push(Ut(1,.557*R,.672,.106))}}let ot=t===2?.53:t===0?.41:.462;v.box(p,[0,ot,o+.057],[.464,.139,.03]),v.quad(R_(s),[-.219,ot-.055,o+.074],[.219,ot-.055,o+.074],[.219,ot+.055,o+.074],[-.219,ot+.055,o+.074]);let nt=[.647,.661,.708,.713,.697][t];for(let R of[-1,1])qt(1,h,[[.114*R,nt+.034],[.048*R,nt+.028],[0,nt-.034]],.009,.082),qt(1,h,[[.084*R,nt+.011],[.039*R,nt-.001],[0,nt-.034]],.006,.082),v.tube(h,[O(-.924,R*.058,.017),O(-.96,0,.014)],.008);if(qt(1,S,[[-.173,He-.051],[.173,He-.051]],.011,.056),t===1||t===2){let R=t===1?1.203:1.015,P=o-.128,Y=t===1?1.074:.979;for(let J of[-1,1])v.beam(c,[J*.564,He-.055,P-.156],[J*.559,R,P+.021],.05,.053),v.beam(u,[J*.576,He,P-.12],[J*.576,R,P+.03],.012,.022),v.box(p,[J*Y,R+.017,P],[.019,t===1?.149:.094,.303],ae,0,.13),v.box(_,[J*(Y+.007),R+.061,P],[.018,.017,.287],ae,0,.16);v.grid(p,26,5,(J,at)=>[(J*2-1)*Y,R+.025*(J*2-1)**2+.036*at*at-.012*Oe(at*ni),P+Q(-.147,.128,at)]),v.tube(t===2?_:c,Wt(25,J=>[(J*2-1)*Y,R+.034+.025*(J*2-1)**2,P+.125]),.018)}else{let R=t===4?.922:.926,P=Wt(37,Y=>{let J=Y*2-1;return O(R+.029*(1-J*J),J*.922,(t===4?.057:t===3?.009:.018)+.009*(1-J*J))});v.grid(t===4?p:_,36,3,(Y,J,at)=>Se(P[at],[0,-J*(t===4?.088:.05),-.136*J])),v.tube(t===3?h:t===4||t===0?p:_,P,t===3?.005:.016)}let kt=he(1710881,.35,.51,{envMapIntensity:.66}),gt=li(1024,200,R=>{R.fillStyle=t===4?"#171e28":"#eee9dc",R.textAlign="left",R.font='italic 900 117px "Barlow Condensed",Arial',R.fillText(String(s.number).padStart(2,"0"),32,150),R.fillRect(198,53,6,96),R.font='700 56px "Barlow",Arial',R.fillText("PORTO LUME",221,94),R.font='600 32px "Barlow",Arial',R.fillText("G T    /    C H A M P I O N S H I P",221,143)}),Vt=he(16777215,.38,.12,{map:gt,alphaTest:.31,depthWrite:!0});for(let R of[-1,1]){let P=R>0?1:-1;v.grid(Vt,19,4,($,Lt)=>G(-.109+(.5-$)*.315*P,.837-Lt*.204,R,.008),ae,R<0);let Y=Wt(29,$=>G(Q(-.359,.314,$),.322+.031*Oe($*ni),R,.00165));v.tube(_,Y,.0039,Ni(.806),4);let J=Wt(28,$=>G(Q(-.371,.359,$),.954-.2*$**6,R,.018));if(v.grid(kt,27,2,($,Lt,ue)=>Se(J[ue],[R*Lt*.016,-Lt*.05,0]),ae,R<0),v.tube(p,J,.008),v.tube(l,Wt(14,$=>G(.831+.061*$-.034*Oe(ni*$),$,R,.004)),.0029,ae,4),t===0||t===2||t===3){let $=(Tt,Te,De)=>[Tt*R,Te,De],Lt=Wt(19,Tt=>G(Q(.764,.931,Tt),.522-.057*Tt,R,.007));v.grid(l,18,4,(Tt,Te,De)=>G(Q(.764,.931,Tt),.503-.058*Tt+.389*Te*(1-Tt),R,.009)),v.tube(_,Lt,.008);for(let Tt=0;Tt<2;Tt++)v.tube(c,Wt(13,Te=>G(Q(.783,.865-.036*Tt,Te),.593+Tt*.071,R,.011)),.008);let ue=Wt(21,Tt=>O(.421+Tt*.46,R*(.713-.11*Tt),.011));v.tube(l,ue,.0034,ae,4),v.tube(l,Wt(17,Tt=>G(-.81-.043*Tt,Tt,R,.004)),.0029,ae,4)}let at=Wt(22,$=>O(.834+.051*(1-$)**1.3,R*$*.904,.007));v.tube(l,at,.003,ae,4);let tt=n[0]+.008;for(let $=0;$<(t===3?0:3);$++){let Lt=tt+$*.043;v.grid(p,4,1,(ue,Tt)=>O((Lt+.046*ue+.023*Tt)/o,(.767+ue*.122)*R,.007),ae,R>0)}}if(t===0)for(let R of[-1,1]){v.grid(_,8,24,(P,Y)=>{let J=.248+Y*.509,at=te(J,.766,R,.002),tt=O(J,.891*R,0),$=Vi(at,tt,P);return Se($,[0,.057*Oe(P*ni)*Oe(Y*ni),0])},ae,R>0),v.tube(p,Wt(21,P=>te(Q(.266,.634,P),.756,R,.011)),.012),v.grid(kt,6,19,(P,Y)=>O(Q(.636,.837,Y),R*P*(.701-.068*Y),.04),ae,R>0);for(let P=0;P<6;P++){let Y=.654+P*.029;v.grid(l,7,2,(J,at)=>O(Y+.022*at,R*(.042+.561*J),.048+.012*at),ae,R>0),v.tube(u,Wt(11,J=>O(Y+.021,R*(.045+.553*J),.061)),.0027,Ni(.46),4)}}L_(v,s),v.flush(w);let Ot=I_(s,E),dt=new le(new ti(3.85,s.len+2.07),new mn({transparent:!0,depthWrite:!1,color:592148,map:y,opacity:.95,polygonOffset:!0,polygonOffsetFactor:-1}));dt.rotation.x=-ni/2,dt.position.y=.038,E.add(dt);let Mt=[],Qt=new er({map:A,color:16717602,transparent:!0,opacity:.338,blending:ks,depthWrite:!1,toneMapped:!1});for(let R of Z){let P=new to(Qt);P.position.set(...Se(R,[0,0,-.019-.185*hi(R[0])**3])),P.scale.set(.68,.405,1),w.add(P),Mt.push(P)}let Ht=new er({map:A,color:4831999,transparent:!0,opacity:.92,blending:ks,depthWrite:!1,toneMapped:!1}),wt=X.map(R=>{let P=new to(Ht);return P.position.set(...Se(R,[0,0,.107])),P.scale.set(.388,.278,1),w.add(P),P.visible=!1,P}),re=new Re;re.add(...E.children.slice()),E.add(re);let H=p0(s,w,_,M,S,se,Ia(),dt);E.add(H);function pt(R=!0){re.visible=R,H.visible=!R}let xt=0;function Ft(R,P,Y,J,at,tt,$,Lt,ue){xt=(xt-R*Lt/r)%ye;for(let Tt of Ot)Tt.wheel.rotation.x=xt,Tt.knuckle.rotation.y=Tt.axis?0:-P;re.visible&&Ot.commit(),w.rotation.z=J,w.rotation.x=at,w.position.y=tt,M.color.set(Y?16737630:16717105),S.color.set(Y?16722975:7209748),Qt.opacity=Y?.77:.338;for(let Tt of wt)Tt.visible=!!$;Ht.opacity=.89+.1*Oe(ue*143)}return{spec:s,base:E,shell:w,wheels:Ot,paint:_,animate:Ft,tail:M,brake:S,soft:dt,detail:pt,far:H,near:re,exhaust:X,flames:wt}}var La=class s extends le{constructor(t,e={}){super(t),this.isReflector=!0,this.type="Reflector",this.forceUpdate=!1,this.camera=new qe;let i=this,n=e.color!==void 0?new jt(e.color):new jt(8355711),r=e.textureWidth||512,o=e.textureHeight||512,a=e.clipBias||0,c=e.shader||s.ReflectorShader,l=e.multisample!==void 0?e.multisample:4,h=new qi,u=new B,f=new B,d=new B,p=new ge,x=new B(0,0,-1),g=new fe,m=new B,y=new B,A=new fe,_=new ge,M=this.camera,b=new Di(r,o,{samples:l,type:Ri}),S=new Ae({name:c.name!==void 0?c.name:"unspecified",uniforms:Gc.clone(c.uniforms),fragmentShader:c.fragmentShader,vertexShader:c.vertexShader});S.uniforms.tDiffuse.value=b.texture,S.uniforms.color.value=n,S.uniforms.textureMatrix.value=_,this.material=S,this.onBeforeRender=function(E,w,v){if(f.setFromMatrixPosition(i.matrixWorld),d.setFromMatrixPosition(v.matrixWorld),p.extractRotation(i.matrixWorld),u.set(0,0,1),u.applyMatrix4(p),m.subVectors(f,d),m.dot(u)>0===!0&&this.forceUpdate===!1)return;m.reflect(u).negate(),m.add(f),p.extractRotation(v.matrixWorld),x.set(0,0,-1),x.applyMatrix4(p),x.add(d),y.subVectors(f,x),y.reflect(u).negate(),y.add(f),M.position.copy(m),M.up.set(0,1,0),M.up.applyMatrix4(p),M.up.reflect(u),M.lookAt(y),M.far=v.far,M.updateMatrixWorld(),M.projectionMatrix.copy(v.projectionMatrix),_.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),_.multiply(M.projectionMatrix),_.multiply(M.matrixWorldInverse),_.multiply(i.matrixWorld),h.setFromNormalAndCoplanarPoint(u,f),h.applyMatrix4(M.matrixWorldInverse),g.set(h.normal.x,h.normal.y,h.normal.z,h.constant);let C=M.projectionMatrix;A.x=(Math.sign(g.x)+C.elements[8])/C.elements[0],A.y=(Math.sign(g.y)+C.elements[9])/C.elements[5],A.z=-1,A.w=(1+C.elements[10])/C.elements[14],g.multiplyScalar(2/g.dot(A)),C.elements[2]=g.x,C.elements[6]=g.y,C.elements[10]=g.z+1-a,C.elements[14]=g.w,i.visible=!1;let N=E.getRenderTarget(),L=E.xr.enabled,k=E.shadowMap.autoUpdate;E.xr.enabled=!1,E.shadowMap.autoUpdate=!1,E.setRenderTarget(b),E.state.buffers.depth.setMask(!0),E.autoClear===!1&&E.clear(),E.render(w,M),E.xr.enabled=L,E.shadowMap.autoUpdate=k,E.setRenderTarget(N);let z=v.viewport;z!==void 0&&E.state.viewport(z),i.visible=!0,this.forceUpdate=!1},this.getRenderTarget=function(){return b},this.dispose=function(){b.dispose(),i.material.dispose()}}};La.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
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

		}`};function y0(s,t=!0){let e=new Re,i=new $t,n=he(1448223,.45,.42),r=he(4804699,.28,.75),o=ci(16646143),a=ci(16740633),c=he(593168,.36,.15),l=s.concrete.clone();l.wrapS=l.wrapT=ii,l.repeat.set(4,2),l.needsUpdate=!0;let h=s.asphalt.clone();h.wrapS=h.wrapT=ii,h.repeat.set(4.5,4.5),h.needsUpdate=!0,h.anisotropy=8;let u=s.normal.clone();u.wrapS=u.wrapT=ii,u.repeat.set(7,7),u.needsUpdate=!0,u.anisotropy=4;let f=he(6646642,.77,.08,{map:l}),d=new le(new ti(24,24),new Ls({color:7042178,roughness:.46,metalness:.16,map:h,normalMap:u,normalScale:new ee(.222,.222),transparent:t,opacity:t?.904:1,side:Ee}));if(d.rotation.x=-Math.PI/2,d.receiveShadow=!0,e.add(d),t){let S=new La(new ti(23,23),{clipBias:.001,textureWidth:720,textureHeight:480,color:6515321,multisample:0});S.rotation.x=-Math.PI/2,S.position.y=-.012,e.add(S)}let p=he(16760375,.5,.32),x=he(9607578,.71,.21),g=li(1536,256,(S,E,w)=>{S.fillStyle="#151b23",S.fillRect(0,0,E,w),S.save(),S.transform(1,0,-.22,1,44,0),S.font='900 155px "Barlow Condensed",Arial',S.fillStyle="#e4e5df",S.fillText("BREAKWATER",284,179,1162);for(let v=0;v<3;v++)S.fillStyle=v<2?"#e1ff30":"#fff",S.fillRect(61+v*54,67,41,112);S.restore()}),m=he(16777215,.59,.17,{map:g,emissive:3290677,emissiveMap:g}),y=li(512,512,(S,E,w)=>{S.fillStyle="#15191e",S.fillRect(0,0,E,w),S.fillStyle="#d1d5d6",S.textAlign="center",S.font='900 425px "Barlow Condensed",Arial',S.fillText("01",E/2,373),S.fillStyle="#a6a9ad",S.font='700 46px "Barlow",Arial',S.fillText("P I T    L A N E",E/2,456)}),A=he(16777215,.48,.25,{map:y,emissive:2368810,emissiveMap:y});for(let S=0;S<4;S++){let E=S*Math.PI/2,w=Math.cos(E),v=Math.sin(E),T=(L,k,z)=>[L*w+z*v,k,-L*v+z*w],C=(L,k,z,j,V,O,G,ct)=>i.box(L,T(k,z,j),[V,O,G],ct,E),N=(L,k,z,j,V,O)=>i.quad(L,T(k-V/2,z-O/2,j),T(k+V/2,z-O/2,j),T(k+V/2,z+O/2,j),T(k-V/2,z+O/2,j));C(f,0,3,-7.6,15,6,.36);for(let L of[-6,-3.99,3.99,6])C(n,L,2.8,-7.25,.42,5.6,.34),C(r,L,2.5,-7.045,.39,5,.052),C(c,L,.36,-6.987,.462,.717,.18),C(p,L,.54,-6.88,.438,.04,.02);C(c,0,2,-7.33,7.7,4,.15);for(let L=0;L<36;L++)C(n,0,.111*L+.06,-7.205,7.62,.096,.12);C(n,0,.047,-7.081,7.84,.091,.2),C(r,0,4.13,-7.21,8.7,.19,.27);for(let L of[-5.06,5.06]){if(L>0)N(A,L,2.01,-7.132,1.05,1.05);else for(let k=0;k<7;k++)C(r,L,2.25-k*.086,-7.119,.92,.022,.012);for(let k of[-1,1])C(a,L,.49+k*.054,-7.123,1.75,.033,.05)}S%2===1&&N(m,0,2.27,-7.101,4.71,.786);for(let L of[-3.56,3.56])C(c,L,1.88,-7.04,.271,3.8,.185),C(o,L,1.968,-6.928,.053,3.148,.06),C(r,L,3.748,-6.937,.18,.172,.029);C(o,0,3.58,-7.012,6.63,.048,.053);for(let L=0;L<5;L++)C(n,0,4.52+L*.125,-7.04,14.8,.063,.17)}for(let S of[-1,1]){i.box(x,[S*2.366,.001,0],[.059,.003,14]),i.box(p,[S*2.53,.001,0],[.025,.003,14]);for(let E=-7;E<=7;E+=.45)i.box(x,[S*2.688,.001,E],[.199,.003,.047],7368816,-S*.54);for(let E of[-4.61,-1.7,1.7,4.61])i.box(n,[E,4.95,S*3.55],[.39,.14,6.99]),i.box(o,[E,4.81,S*3.55],[.18,.016,6.8]);for(let E of[-1.8,1.8])i.box(x,[E,.002,S*3.32],[1.2,.004,.062]);for(let E of[-4.22,4.22])i.box(c,[E,.001,0],[.32,.004,15])}i.box(c,[0,5.35,0],[15.5,.12,15.5]),i.flush(e,!1,!0);let _=new Pn(16772053,1.64);_.position.set(-3.1,6,4.75),_.castShadow=!0,Object.assign(_.shadow.camera,{left:-4.2,right:4.2,top:4.2,bottom:-4.2,near:1.5,far:16}),_.shadow.mapSize.set(1024,1024),_.shadow.normalBias=.009,_.shadow.bias=-28e-5,_.shadow.radius=3,e.add(_,_.target,new ss(15201535,10392449,.53));let M=new Us(13099775,64,8,2);M.position.set(2,3.2,-2.7),e.add(M);let b=new Us(16762506,45,7,2);return b.position.set(-3.7,2.3,-2),e.add(b),e}var ph=class{constructor(t,e){let n=new ti(1,1),r=this.geo=new Nn;r.index=n.index,r.setAttribute("position",n.attributes.position),this.items=Array.from({length:96},()=>({life:0})),this.wet=new Float32Array(2);for(let c of["origin","planeData"]){let l=new an(new Float32Array(384),4);l.setUsage(hs),r.setAttribute(c,l)}let o=new Ae({uniforms:{foam:{value:e}},transparent:!0,depthWrite:!1,side:Ee,forceSinglePass:!0,vertexShader:`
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
       }`}),a=new le(r,o);a.frustumCulled=!1,a.renderOrder=4,t.add(a),this.reset()}reset(){this.next=0,this.total=0,this.geo.instanceCount=0,this.active=!1;for(let t of this.items)t.life=0}add(t,e,i,n,r,o,a,c,l=!1){let h=l?88+(this.seaIndex=((this.seaIndex||0)+1)%8):this.next++%88,u=this.items[h];u.x=t,u.y=e,u.z=i,u.gx=n,u.gz=r,u.size=o,u.alpha=a,u.life=u.duration=c,u.sea=l,this.active=!0,this.total++}contact(t,e){let i=e.roads[t.path],n=i.project(t.x,t.z,t.station,2),r=i.wetAt(n.s);if(!r||Math.abs(n.lat)>n.w-.47||i.gap?.voidAt(n.s,1)||(fr(r,n.s,n.lat,this.wet),this.wet[0]<.29&&this.wet[1]<.03))return;let o=Math.min(.59,.148+Math.abs(t.vy)*.036);this.add(t.x,n.surface+.034,t.z,n.tx*n.grade-n.tz*n.bank,n.tz*n.grade+n.tx*n.bank,o,.22+.44*this.wet[1],.23+o*.46)}update(t){if(!this.active)return;let e=0,i=this.geo.attributes.origin,n=this.geo.attributes.planeData;for(let r of this.items){if(r.life<=0||(r.life-=t,r.life<=0))continue;let o=1-r.life/r.duration,a=r.sea?1.62+r.size*(1-(1-o)**2):.068+r.size*o;i.setXYZW(e,r.x,r.y,r.z,a),n.setXYZW(e,r.gx,r.gz,o,r.alpha*(1-o)**1.31),e++}this.geo.instanceCount=e,this.active=!!e,e&&(i.needsUpdate=!0,n.needsUpdate=!0)}};var{max:P_,min:mh,cos:vr,sin:Bn,sqrt:qf,abs:hn,PI:N_}=Math;function v0(){let t=new Uint8Array(131072),e=Le(78),i=[4,8,16,32,64,128].map(o=>({n:o,a:Float32Array.from({length:o*o},e)})),n=({a:o,n:a},c,l)=>{let h=c*a,u=l*a,f=h|0,d=u|0,p=K(0,1,h-f),x=K(0,1,u-d),g=(f+1)%a,m=(d+1)%a;return Q(Q(o[f+d*a],o[g+d*a],p),Q(o[f+m*a],o[g+m*a],p),x)};for(let o=0;o<256*256;o++){let a=0,c=0;for(let l=0;l<i.length;l++){let h=n(i[l],o%256/256,(o>>8)/256);a+=h*[.356,.267,.177,.106,.061,.033][l],c+=h*[0,0,.27,.25,.25,.23][l]}t[o*2]=we((a-.5)*1.62+.5)*255,t[o*2+1]=we((c-.5)*1.89+.5)*255}let r=new zi(t,256,256,ls);return r.wrapS=r.wrapT=ii,r.magFilter=Ye,r.generateMipmaps=!0,r.minFilter=Qi,r.needsUpdate=!0,r}function Qf(s){let t=new Nn,e=new ti(1,1);return t.index=e.index,t.setAttribute("position",e.attributes.position),t.setAttribute("uv",e.attributes.uv),t.instanceCount=s,t}function un(s,t,e,i,n=!1){let r=new an(new Float32Array(e*i),i);return n&&r.setUsage(hs),s.setAttribute(t,r),r.array}var U_=`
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
`,k_=`
 varying vec2 tex;varying vec4 dye;varying float seed;varying float kind;
 uniform sampler2D foam;
 void main(){
    vec2 st=tex*2.-1.;
    float d=dot(st,st);
    if(d>1.)discard;
    float light=1.,alpha=1.;
    if(kind<.5){
       alpha=(1.-smoothstep(.1,1.,d))*(.71+.29*tex.y);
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
 }`;function _0(s,t,e={}){return new Ae({uniforms:{foam:{value:s},...e},vertexShader:U_+t,fragmentShader:k_,transparent:!0,depthWrite:!1,depthTest:!0})}var O_=`
 attribute vec4 source;
 attribute vec4 speed;
 attribute vec4 style;
 void main(){
    vec3 tint=mix(vec3(.42,.785,1.16),vec3(1.32,1.52,1.68),style.z);
    drop(source.xyz,speed.xyz,vec2(source.w,speed.w),style.x,tint*style.w,style.y,style.z);
 }`,Xf=class{constructor(t,e){let i=new ti(1,1,14,10),n=this.geo=new Nn;n.setIndex(i.index),n.setAttribute("position",i.attributes.position),n.setAttribute("uv",i.attributes.uv),this.root=un(n,"root",20,4,!0),this.outward=un(n,"outward",20,4,!0),this.trail=un(n,"trail",20,4,!0),this.flow=un(n,"flow",20,4,!0);let r=this.material=new Ae({side:Ee,transparent:!0,depthWrite:!1,forceSinglePass:!0,uniforms:{foam:{value:e},time:{value:0}},vertexShader:`
       attribute vec4 root,outward,trail,flow;
       uniform float time;
       varying vec4 surface;
       varying vec2 st;
       void main(){
         float t=uv.x,a=uv.y,force=root.w,phase=flow.x+time*flow.y;
         float flutter=.095*sin(phase*12.+t*18.+a*9.)+.065*sin(phase*8.+t*7.-a*19.);
         float w=t*outward.w*(.31+.82*a+.33*flutter);
         float lag=t*trail.w*(1.04-.72*a+.23*flutter);
         float fingers=.13*sin(a*39.+t*12.+phase*8.)+.083*sin(24.*a-phase*5.);
         float crown=(.63+.48*sin(3.14*a)+flutter+fingers)*t*(1.-.84*t);
         vec3 p=root.xyz+outward.xyz*w+trail.xyz*lag;
         p.y+=crown*force*(1.87+1.75*a)+.057*t;
         gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
         surface=vec4(force,flow.z,phase,flow.w);
         st=uv;
       }`,fragmentShader:`
       uniform sampler2D foam;
       varying vec4 surface;
       varying vec2 st;
       void main(){
         float t=st.x,a=st.y,force=surface.x;
         vec2 warped=vec2((t-surface.z)*.72,a*.473+.034*sin(t*18.+a*11.));
         vec2 n=texture2D(foam,warped).rg;
         float fine=texture2D(foam,warped*vec2(1.2,3.12)+n.x*.086).g;
         float mixNoise=n.r*.34+n.g*.28+.38*fine;
         float edge=min(a,1.-a);
         float surf=smoothstep(.21,.66,mixNoise+.19*(1.-t)-.32*t*t);
         float holes=smoothstep(.17,.51,mixNoise+.13-t*.49);
         float alpha=surf*holes*smoothstep(0.,.17,edge)*(1.-smoothstep(.36,1.,t))*surface.w;
         if(alpha<.007)discard;
         vec3 tint=mix(vec3(.094,.39,.612),vec3(1.62,1.85,1.98),smoothstep(.21,.69,mixNoise));
         tint*=surface.y*(.71+.56*fine+.43*smoothstep(.63,.8,n.g));
         gl_FragColor=vec4(tint,alpha);
         #include <tonemapping_fragment>
         #include <colorspace_fragment>
       }`});this.object=new le(n,r),this.object.frustumCulled=!1,this.object.renderOrder=7,t.add(this.object),this.reset()}reset(){this.n=this.geo.instanceCount=0,this.material.uniforms.time.value=0}push(t,e,i,n,r,o,a,c,l,h,u,f,d,p,x){let g=this.n++*4,m=this.root,y=this.outward,A=this.trail,_=this.flow;m[g]=t,m[g+1]=e,m[g+2]=i,m[g+3]=d,y[g]=h*n,y[g+1]=h*o,y[g+2]=h*r,y[g+3]=.27+d*(u?1.65:2.47);let M=x>0?-1:1;A[g]=M*a,A[g+1]=M*l,A[g+2]=M*c,A[g+3]=.64+d*(u?5.27:3.82),_[g]=.733*f,_[g+1]=2.2+.034*hn(x),_[g+2]=p,_[g+3]=.79*K(.08,.83,d)}draw(t){if(this.material.uniforms.time.value+=t,this.geo.instanceCount=this.n,this.n)for(let e of["root","outward","trail","flow"])this.geo.attributes[e].needsUpdate=!0;this.n=0}},gh=class{constructor(t,e){this.ripples=new ph(t,e),this.fans=new Xf(t,e),this.lens=new Yf(t);let i=4608,n=this.geo=Qf(i);this.source=un(n,"source",i,4,!0),this.speed=un(n,"speed",i,4,!0),this.style=un(n,"style",i,4,!0),this.mesh=new le(n,_0(e,O_)),this.mesh.frustumCulled=!1,this.mesh.renderOrder=8,t.add(this.mesh),this.pool=Array.from({length:i},()=>({life:0})),this.emission=new Float32Array(20),this.reset()}reset(){this.ripples.reset(),this.impacts=Array(5).fill(null),this.plunges=Array(5).fill(null),this.exposure=this.bias=0,this.fans.reset(),this.lens.reset(),this.random=Le(675),this.i=0,this.live=0,this.geo.instanceCount=0,this.emission.fill(0);for(let t of this.pool)t.life=0}impact(t,e,i){let n=t.seaHit||t.strike;if(!n)return;let r=n===t.seaHit,o=r?this.plunges:this.impacts;if(o[t.idx]===n)return;o[t.idx]=n;let a=e.race.time-n.time;if(a>.16||a<0)return;let c=this.random,l=[.5,.78,1][e.quality]*(t.isPlayer?1:.62),h=r?Math.min(1,n.drop/17):n.strength,u=Bn(n.yaw||0),f=vr(n.yaw||0),d=Math.ceil((r?1030:16+190*h)*l);r&&(this.ripples.add(n.x,n.y+.095,n.z,0,0,8.9,.91,1.54,!0),this.ripples.add(n.x,n.y+.13,n.z,0,0,4.1,.82,1.17,!0));for(let p=0;p<d;p++){let x=this.pool[this.i];this.i=(this.i+1)%this.pool.length;let g=r||c()<.5+.5*n.side?1:-1,m=x.kind=c()<.48?0:c()<.77?1:2,y=r?.85+c()*.78:(g-n.side)*t.spec.track,A=r?2*N_*c():0,_=r?vr(A):g*f,M=r?Bn(A):g*u,b=r?y*_:y*f,S=r?y*M:y*u;x.x=n.x+b,x.z=n.z+S,x.y=r?n.y+.087+c()*.43:n.y+n.gx*b+n.gz*S+.082;let E=r?1.4+c()*8:(1.1+h*(4+c()*13))*(1+n.slip*g*.66),w=r?n.speed*.12:n.v*(.34+c()*.6);x.vx=_*E+Bn(n.dir)*w,x.vz=M*E-vr(n.dir)*w;let v=r?((m===2?3.1:5.2)+c()*9.6)*(1+.24*Bn(7*A)):1+h*(1.6+c()*6.84);x.vy=v+(r?0:x.vx*n.gx+x.vz*n.gz),x.max=r?.62+c()*.79:.19+c()*.34,x.life=x.max,x.alpha=(m===0?.935:m===1?.52:r?.235:.09)*(.23+.77*h),x.size=(m===0?.018+c()*.048:m===1?.129+c()*.28:.59+c()*.69)*(r?1.74:.28+.86*h),x.ratio=m===0?2.92:m===1?1.81:1.13,x.grain=c(),x.light=(i?.39:1)*(.74+c()*.39),x.sea=r,x.owner=t.idx,x.secondary=!1,!r&&p%8===1&&m!==2&&(x.secondary=!0,x.gx=n.gx,x.gz=n.gz,x.ground=x.y-.082,x.path=n.path,x.station=n.s),this.live=1}}emit(t,e,i,n){let r=hn(t.v),o=K(2,39,r);if(t.flight||r<1.7||t.blink>0||!(t.wet||t.pool||t.wake))return;let a=Bn(t.yaw),c=vr(t.yaw),l=Bn(t.dir),h=-vr(t.dir),u=t.track,f=Bn(t.dir-t.yaw)*(t.v<0?-1:1),d=this.random,p=n?.37:1,x=[.48,.8,1][i]*(t.isPlayer?1:.62),g=u.grade*(c*u.tx+a*u.tz)+u.bank*(a*u.tx-c*u.tz),m=u.grade*(l*u.tx+h*u.tz)+u.bank*(h*u.tx-l*u.tz);for(let y=0;y<4;y++){let A=y%2?1:-1,_=y>>1,M=t.idx*4+y,b=t.water[y*2+1],S=t.water[y*2],E=_===(t.v<0?0:1),w=1+A*f*.73,v=we((.135*S+.91*b+.113*t.trails[y])*w);if(v<.017)continue;let T=A*(t.spec.track+.069),C=t.spec.axles[_],N=t.x+c*T-a*C,L=t.z+a*T+c*C,k=t.y+g*T-C*(vr(t.yaw-u.yaw)*u.grade+Bn(t.yaw-u.yaw)*u.bank)+.059,z=qf(v)*(.115+.885*o),j=mh(1.16,(.073*S+.096*t.trails[y]+.91*qf(b))*(.123+.877*o)*w);j>.138&&this.fans.push(N,k,L,c,a,g,l,h,m,A,E,M,j,p,t.v),this.emission[M]+=e*x*z*(E?1212:764)*(1+.3*hn(f));let V=Math.floor(this.emission[M]);this.emission[M]-=V;for(let O=0;O<V;O++){let G=this.pool[this.i];this.i=(this.i+1)%this.pool.length;let ct=e*(O+d())/V,lt=G.kind=d()<.683?0:d()<.824?1:2,At=E&&lt===2,Xt=At?A*(d()-.31)*2.4*z:A*(.77+(E?11.74:15.82)*(.25+d()*.94)*z),Nt=t.v*(At?.12+d()*.21:lt===2?.23+d()*.32:.28+d()*.54);G.vx=Nt*l+Xt*c,G.vz=Nt*h+Xt*a,G.vy=Nt*m+Xt*g+.39+z*(lt===2?1.2+d()*2.34:(E?12.7:10.8)*(.19+d()*.89)),G.x=N-l*t.v*ct+(d()-.5)*.142,G.z=L-h*t.v*ct+(d()-.5)*.14,G.y=k-t.v*ct*m,G.sea=!1,G.owner=t.idx,G.secondary=lt!==2&&d()<(i?.066:.029),G.secondary&&(G.gx=u.tx*u.grade-u.tz*u.bank,G.gz=u.tz*u.grade+u.tx*u.bank,G.ground=G.y-.059,G.station=u.s,G.path=u.path,G.vy=Nt*m+Xt*g+.38+d()*2.83),G.max=G.secondary?.45:lt===2?.47+d()*.49:lt===1?.174+d()*.223:.178+d()*.38,G.life=G.max+e-ct,G.light=p*(.837+.246*d()),G.grain=d(),G.alpha=(At?.048:lt===2?.085:lt===1?.327:.944)*(.34+.66*z)*(t.isPlayer?1:.84),G.size=lt===2?.62+d()*.95:lt===1?.122+d()*.364:.017+.057*d()**2,G.size*=.54+z*.63,G.ratio=lt===2?1.176:lt===1?1.92:1.79+d()*2.29,this.live=1}}}render(t,e){this.fans.draw(t),this.ripples.update(t),this.exposure*=Math.exp(-t*6);let i=e.race.player,n=vr(i.yaw),r=Bn(i.yaw),o=0,a=0;if(!this.live)return;let c=0;for(let l of this.pool){if(l.life<=0)continue;let h=mh(l.life,t,l.max-l.life+t);if(l.life-=t,l.life<=0)continue;let u=1-l.life/l.max;if(l.vy-=(l.kind===2?l.sea?9.81:1.29:18.95)*h,l.x+=l.vx*h,l.z+=l.vz*h,l.y+=l.vy*h,l.secondary&&(l.ground+=(l.vx*l.gx+l.vz*l.gz)*h,l.y<l.ground)){this.ripples.contact(l,e.course),l.life=0;continue}if(l.kind===2&&!l.sea&&(l.vx+=.97*h,l.vz+=.69*h,l.owner!==i.idx&&!i.flight)){let x=l.x-i.x,g=l.z-i.z,m=l.y-i.y;if(hn(x)<3.2&&hn(g)<3.2&&m>.09&&m<2.39){let y=x*n+g*r,A=x*r-g*n;if(hn(y)<1.69&&hn(A)<2.55){let _=1-K(.41,1.69,hn(y)),M=(y>=0?1:-1)*_*h*mh(17,hn(i.v)*.46);l.x+=n*M,l.z+=r*M,l.y+=hn(M)*.33,l.alpha*=Math.exp(-t*8.1*_),o+=_*l.alpha,a+=_*l.alpha*y}}}let f=Math.exp(-(l.kind===0?1.81:2.65)*h);l.vx*=f,l.vz*=f;let d=c*4,p=l.size*(l.kind===0?1:l.kind===1?.659+1.74*u:.41+1.21*qf(u));this.source[d]=l.x,this.source[d+1]=l.y,this.source[d+2]=l.z,this.source[d+3]=p,this.speed[d]=l.vx,this.speed[d+1]=l.vy,this.speed[d+2]=l.vz,this.speed[d+3]=p*l.ratio,this.style[d]=l.alpha*(1-K(.069,1,u)),this.style[d+1]=l.kind,this.style[d+2]=l.grain,this.style[d+3]=l.light,c++}if(o>.004&&(this.exposure=P_(this.exposure,we(o*2.4)),this.bias=Math.max(-1,Math.min(1,a/o))),this.live=c,this.geo.instanceCount=c,c)for(let l of["source","speed","style"]){let h=this.geo.attributes[l];h.clearUpdateRanges(),h.addUpdateRange(0,c*4),h.needsUpdate=!0}}},Yf=class{constructor(t){this.count=54;let e=this.geo=Qf(this.count);this.place=un(e,"place",this.count,4,!0),this.detail=un(e,"detail",this.count,4,!0),this.drops=Array.from({length:this.count},()=>({life:0}));let i=new Ae({transparent:!0,depthWrite:!1,depthTest:!1,toneMapped:!1,vertexShader:`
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
        }`}),n=this.mesh=new le(e,i);n.frustumCulled=!1,n.renderOrder=128,t.add(n),this.reset()}reset(){this.amt=0,this.hit=null,this.index=0,this.geo.instanceCount=0,this.random=Le(733);for(let t of this.drops)t.life=0}update(t,e,i){let n=i.race.player,r=hn(n.v),o=this.random;if(e.motion===!1||n.blink>0||e.phase==="finish"||e.phase==="roll"){this.geo.instanceCount&&this.reset();return}let a=K(3,49,r),c=n.lastDepth,l=i.fx.spray,h=n.flight?0:l.exposure,u=n.strike,f=u&&this.hit!==u&&i.race.time-u.time<.145;this.hit=u;let d=(e.back?-1:1)*(f?u.side:h>c?l.bias:n.waterBias),p=f?2+u.strength*10:0;for(this.amt+=((f?p:0)+a*t*(c*33+29*h))*(i.mode===2?1.21:1);this.amt>=1;){this.amt--;let _=this.drops[this.index];this.index=(this.index+1)%this.count;let M=o()<.5+.5*d?1:-1;_.x=M*(.26+o()*.71),_.y=o()*1.86-.97,hn(_.y)<.43&&hn(_.x)<.43&&(_.x+=M*.23),_.size=.006+.035*o()**3,_.seed=o()*8,_.life=_.max=.29+.68*o(),_.rate=.17+o()*.44}let x=this.place,g=this.detail,m=i.camera.aspect,y=i.course.inside(n.s,"tunnel")?.52:1,A=0;for(let _ of this.drops){if(_.life<=0||(_.life-=t,_.life<=0))continue;let M=1-_.life/_.max;_.x+=t*(_.x*.46*a*M+.015*Bn(_.seed)),_.y+=t*(_.y*.33*a*M+.062*a-M*_.rate);let b=A*4,S=_.size*(1-.38*M)*mh(1,m);x[b]=_.x,x[b+1]=_.y,x[b+2]=S/m,x[b+3]=S*(1+M*_.rate),g[b]=_.seed,g[b+1]=.73*(1-K(.22,1,M)),g[b+2]=y,g[b+3]=0,A++}this.geo.instanceCount=A,A&&(this.geo.attributes.place.needsUpdate=!0,this.geo.attributes.detail.needsUpdate=!0)}},F_=`
 attribute vec4 start;
 attribute vec4 across;
 attribute vec4 forward;
 attribute vec4 params;
 uniform float clock;
 uniform float surge;
 void main(){
   float u=params.x, g=params.y, j=params.z, k=params.w;
   float a=across.w, h=forward.w, index=start.w;
   float flight=sqrt(.8155*h);
   float t=fract(u+clock/(flight*(.93+.14*g)));
   float x=sin(412.3*g+61.2*j),z=sin(316.1*u+91.*j);
   float wave=.5+.5*sin(2.13*(clock-flight*t)+index*.261);
   float pulse=mix(.94+.08*wave,.45+.66*wave,surge);
   float mist=step(.78,k),bead=1.-step(.37,k);
   float width=.071+(.64+mist*.55)*t+surge*(.95+t);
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
   size=mix(size,.026+.044*j,bead)*(.79+.89*t+.42*surge);
   vec2 shape=vec2(size,size*mix(2.31+bead*1.84,1.15,mist));
   float opacity=mix(.415,.071,mist)+bead*.39;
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
   vec3 light=mix(vec3(.27,.665,.979),vec3(1.72,1.88,1.95),.18+.82*g);
   drop(point,vel,shape,opacity,light,type,u);
 }
`;function xh(s,t,e,i,n=e.jets){if(!n)return;let r=n.findIndex(([y])=>y>n[0][0]+53);if(r>0){xh(s,t,e,i,n.slice(0,r)),xh(s,t,e,i,n.slice(r));return}let o=1776*n.length,a=Le(2209+n[0][0]),c=Qf(o),l=un(c,"start",o,4),h=un(c,"across",o,4),u=un(c,"forward",o,4),f=un(c,"params",o,4),d=e.sea||e.falls;for(let y=0;y<n.length;y++){let[A,_,M,b]=n[y],S=t.sample(A),w=[...rt(S,_*(S.wall+(d?1.23:.333))),A],v=[_*S.tz,-_*S.bank,-_*S.tx,M],T=[S.tx,S.grade,S.tz,b];for(let C=y;C<o;C+=n.length)l.set(w,4*C),h.set(v,4*C),u.set(T,4*C),f.set([a(),a(),a(),a()],4*C)}let p=new le(c,_0(i,F_,{clock:s.m.time,surge:{value:d?1:0}}));p.renderOrder=5;let x=new Re;x.add(p),s.scene.add(x);let g=(n.at(-1)[0]-n[0][0])*.5,m=t.sample(n[0][0]+g);c.boundingSphere=new $e(new B(m.x,m.y+4,m.z),g+29),s.detail.push({g:x,x:m.x,z:m.z,r:225+g,jet:c,count:o,spread:g})}var{sin:_r,cos:_o,abs:M0,min:Ao,max:A0,sqrt:z_,PI:RT,hypot:w0}=Math;function Ar(s,t,e,i,n=!1){let r=new Float32Array(e*i),o=n?new an(r,i):new Xe(r,i);return o.setUsage(hs),s.setAttribute(t,o),r}function Kf(s,t){for(let e of t)s.attributes[e].needsUpdate=!0}function Pa(s,t,e,i){let n=_r(s.yaw),r=_o(s.yaw),o=s.track,a=r*t-n*e,c=n*t+r*e,l=o.grade*(a*o.tx+c*o.tz)+o.bank*(c*o.tx-a*o.tz);return[s.x+a,s.y+l+i,s.z+c]}var Zf=class{constructor(t){let e=this.n=1520,i=this.geo=new je;this.vertices=Ar(i,"position",e*4,3),this.life=Ar(i,"fade",e*4,2);let n=[],r=[];for(let c=0;c<e;c++){let l=c*4;n.push(l,l+1,l+3,l+3,l+2,l),r.push(0,0,1,0,0,1,1,1)}i.setAttribute("uv",new Ve(r,2)),i.setIndex(n);let o=new Ae({side:Ee,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1,uniforms:{raceTime:{value:0}},vertexShader:`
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
        }`});this.material=o;let a=this.obj=new le(i,o);a.frustumCulled=!1,a.renderOrder=1,t.add(a),this.reset()}reset(){this.index=0,this.count=0,this.geo.setDrawRange(0,0),this.previous=new Array(10).fill(null)}update(t,e,i,n){let r=t.idx*2+e;if(i<.029||t.blink>0){this.previous[r]=null;return}let{track:o,tire:a,axles:c}=t.spec,l=e?o:-o,h=Pa(t,l-a*.49,c[1],.02),u=Pa(t,l+a*.49,c[1],.02),f=this.previous[r];if(f){let d=w0(f.left[0]-h[0],f.left[2]-h[2]);if(d<.21)return;if(d<8.176){let p=this.index;this.vertices.set(f.left,p*12),this.vertices.set(f.right,p*12+3),this.vertices.set(h,p*12+6),this.vertices.set(u,p*12+9);for(let x=0;x<4;x++)this.life[p*8+2*x]=n,this.life[p*8+2*x+1]=x<2?f.alpha:i;this.index=(p+1)%this.n,this.count=Ao(this.count+1,this.n),this.changed=!0}}this.previous[r]={left:h,right:u,alpha:i}}render(t){this.changed&&(this.geo.setDrawRange(0,this.count*6),this.changed=!1,Kf(this.geo,["position","fade"])),this.material.uniforms.raceTime.value=t}};function B_(){let s=Le(7514),t=128;return li(t,t,(i,n,r)=>{let o=i.createImageData(t,t),a=o.data,c=[4,8,16,32,64].map(h=>({n:h,t:Array.from({length:(h+1)*(h+1)},()=>s()-.5)}));function l({n:h,t:u},f,d){let p=h*f,x=h*d,g=p|0,m=x|0,y=g+m*(h+1),A=K(0,1,p-g),_=K(0,1,x-m);return Q(Q(u[y],u[y+1],A),Q(u[y+h+1],u[y+h+2],A),_)}for(let h=0;h<t*t;h++){let u=h%t/t,f=Math.floor(h/t)/t,d=0;for(let g=0;g<5;g++)d+=l(c[g],u,f)*.61**g;let p=2*w0(u-.5,f-.5),x=(1-K(.088,.982,p+d*.28))*(1-K(.82,1,p));a[h*4]=a[h*4+1]=a[h*4+2]=255,a[h*4+3]=we(x*(.7+d*.84))*255}i.putImageData(o,0,0)})}var jf=class{constructor(t){let i=this.geo=new Nn,n=new ti(1,1);i.index=n.index,i.setAttribute("position",n.attributes.position),i.setAttribute("uv",n.attributes.uv),this.points=Ar(i,"cloud",384,4,!0),this.tint=Ar(i,"shade",384,4,!0),this.angle=Ar(i,"turn",384,1,!0);let r=new Ae({transparent:!0,depthWrite:!1,uniforms:{map:{value:B_()}},vertexShader:`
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
        }`}),o=new le(i,r);o.frustumCulled=!1,o.renderOrder=7,t.add(o),this.pool=Array.from({length:384},()=>({life:0})),this.i=0,i.instanceCount=0}reset(){for(let t of this.pool)t.life=0;this.geo.instanceCount=0}spawn(t,e,i,n,r,o,a,c,l,h){let u=this.pool[this.i];this.i=(this.i+1)%this.pool.length,u.x=t,u.y=e,u.z=i,u.vx=n,u.vy=r,u.vz=o,u.life=u.max=l,u.alpha=a,u.size=c,u.tint=h,u.spin=Math.random()*6.28}render(t){let e=0;for(let i of this.pool){if(i.life<=0)continue;i.life-=t;let n=1-i.life/i.max,r=e*4,o=t*(1-n*.864);i.x+=i.vx*o,i.y+=i.vy*t,i.z+=i.vz*o,this.points[r]=i.x,this.points[r+1]=i.y,this.points[r+2]=i.z,this.points[r+3]=i.size*(.219+z_(n)*.978),this.tint[r]=i.tint[0],this.tint[r+1]=i.tint[1],this.tint[r+2]=i.tint[2],this.tint[r+3]=i.alpha*(1-K(.061,1,n)),this.angle[e]=i.spin+_r(i.spin)*n*1.6,e++}this.geo.instanceCount=e,e&&Kf(this.geo,["cloud","shade","turn"])}},Jf=class{constructor(t){let i=this.geo=new je;this.p=Ar(i,"position",392,3),this.c=Ar(i,"color",392,3);let n=new na(i,new eo({vertexColors:!0,depthWrite:!1,transparent:!0,blending:ks,toneMapped:!1}));n.frustumCulled=!1,n.renderOrder=6,i.setDrawRange(0,0),t.add(n),this.pool=Array.from({length:196},()=>({life:0})),this.i=0}reset(){for(let t of this.pool)t.life=0;this.geo.setDrawRange(0,0)}burst(t,e,i,n){let r=Math.random;for(let o=0;o<n;o++){let a=this.pool[this.i];this.i=(this.i+1)%this.pool.length,a.x=t[0]+.063*r(),a.y=t[1]+.157*r(),a.z=t[2]+.086*r();let c=e.v*(.161+r()*.417),l=(r()-.5)*Ao(22,4+i);a.dx=_r(e.dir)*c+_o(e.dir)*l,a.dz=-_o(e.dir)*c+_r(e.dir)*l,a.dy=r()*(3+Ao(i*.15,6)),a.life=.087+r()*.365,a.ground=e.y}}render(t){let e=0;for(let i of this.pool){if(i.life<=0)continue;i.life-=t;let n=e*6,r=we(i.life*9);i.x+=i.dx*t,i.z+=i.dz*t,i.y+=i.dy*t,i.dy-=t*17.7,i.y<i.ground&&(i.dy=M0(i.dy)*.35,i.y=i.ground+.04),this.p[n]=i.x,this.p[n+1]=i.y,this.p[n+2]=i.z,this.p[n+3]=i.x-i.dx*.022,this.p[n+4]=i.y-i.dy*.022,this.p[n+5]=i.z-i.dz*.022,this.c[n]=r*2,this.c[n+1]=r,this.c[n+2]=r*.319,this.c[n+3]=r*.309,this.c[n+4]=r*.025,this.c[n+5]=r*.005,e++}this.geo.setDrawRange(0,e*2),e&&Kf(this.geo,["position","color"])}},V_=[.584,.402,.249],H_=[.797,.829,.883],G_=[.664,.641,.614],W_=[.218,.238,.278],yh=class{constructor(t,e){this.smoke=new jf(t),this.treads=new Zf(t),this.spray=new gh(t,e),this.sparks=new Jf(t),this.reset()}reset(){this.sparks.reset(),this.smoke.reset(),this.treads.reset(),this.spray.reset(),this.emission=new Float32Array(5)}impact(t){let e=t.car,i;if(t.type==="wall")i=Pa(e,t.side*e.spec.width*.48,-.65,.33);else if(t.type==="contact")i=[(e.x+t.other.x)*.5,e.y+.41,(e.z+t.other.z)*.5];else return;this.sparks.burst(i,e,t.strength,Ao(61,4+t.strength*3.16));for(let n=0;n<Ao(5,t.strength*.38);n++)this.smoke.spawn(...i,2*(Math.random()-.5),1.448,1.1,.235,1.76,.74,G_)}update(t,e,i){if(!i.race.go||e.paused||t===0)return;let n=i.race,r=n.player;for(let o of n.grid){let a=M0(o.v),c=o.isPlayer||(o.x-r.x)**2+(o.z-r.z)**2<131**2,l=i.course.inside(o.s,"tunnel");if(c&&o.blink<=0&&this.spray.impact(o,i,l),o.flight){this.treads.update(o,0,0,n.time),this.treads.update(o,1,0,n.time),this.emission[o.idx]=0;continue}let h=(o.track.path===1&&!o.merge?1:o.off)*K(4,36,a),u=c?A0(K(.09,.8,o.skid||0),o.burn*1.313,o.brake*K(24,61,a)*.33):0,f=1-we(.91*o.wet+1.45*o.pool),d=A0(u,h*.723)*f,p=Ao(.612,u*.52+h*.116)*f;if(this.treads.update(o,0,p,n.time),this.treads.update(o,1,p,n.time),!c||o.blink>0||(this.spray.emit(o,t,i.quality,l),o.touch>.045&&o.v>11&&Math.random()<.59&&this.sparks.burst(Pa(o,o.wallSide*o.spec.width*.48,1.56,.23),o,3,4),d<.087))continue;let x=h>.35?V_:i.course.inside(o.s,"tunnel")?W_:H_;this.emission[o.idx]+=t*(11+d*34)*(o.isPlayer?1:.698);let g=Math.random;for(;this.emission[o.idx]>=1;){this.emission[o.idx]--;for(let m of[-1,1]){let y=Pa(o,o.spec.track*m,o.spec.axles[1]+.18,.162+g()*.095),A=g()*t*a;y[0]-=_r(o.dir)*A,y[2]+=_o(o.dir)*A;let _=a*(.083+.17*g()),M=(g()-.467)*2.008+m*.62;this.smoke.spawn(...y,_r(o.dir)*_+_o(o.yaw)*M,.48+g()*.79,-_o(o.dir)*_+_r(o.yaw)*M,(.153+.361*d)*(.637+.36*g()),(.977+1.23*g())*(.61+.48*d),.624+g()*.69,x)}}}this.treads.render(n.time),this.sparks.render(t),this.smoke.render(t),this.spray.render(t,i),this.spray.lens.update(t,e,i)}};var Vn=.02,$f=420,Na=12,q_=(s,t)=>"breakwater.1.ghost.tides-vault."+s+"-"+t,b0=(s,t)=>{let{x:e,y:i,z:n,yaw:r,total:o}=s,{grade:a,bank:c}=wa(s);return{x:e,y:i,z:n,yaw:r,d:o-t,grade:a,bank:c}};function E0(s,t,e){return{x:Q(s.x,t.x,e),y:Q(s.y,t.y,e),z:Q(s.z,t.z,e),d:Q(s.d,t.d,e),yaw:Ce(s.yaw+Ce(t.yaw-s.yaw)*e),grade:Q(s.grade,t.grade,e),bank:Q(s.bank,t.bank,e)}}function S0(s){if(!s)return null;let t=new Uint8Array(s.frames.length*Na),e=new DataView(t.buffer);s.frames.forEach((n,r)=>{let o=r*Na;e.setUint16(o,Math.round((n.x+128)*30)),e.setUint16(o+2,Math.round((n.z+1200)*26)),e.setUint16(o+4,Math.round(n.y*256)),e.setInt16(o+6,Math.round(Ce(n.yaw)*1e4)),e.setUint16(o+8,Math.round((n.d+64)*8)),e.setInt8(o+10,ft(Math.round(n.grade*145),-127,127)),e.setInt8(o+11,ft(Math.round(n.bank*500),-127,127))});let i="";for(let n=0;n<t.length;n+=4096)i+=String.fromCharCode(...t.subarray(n,n+4096));return{time:s.time,data:btoa(i)}}function T0(s,t,e){if(!s||!Number.isFinite(s.time)||s.time<60||s.time>$f||typeof s.data!="string"||s.data.length>(Math.ceil($f/Vn)+1)*Na*4/3)return null;let i=Uint8Array.from(atob(s.data),a=>a.charCodeAt(0));if(i.length/Na!==Math.ceil(s.time/Vn)+1)return null;let r=new DataView(i.buffer),o=[];for(let a=0;a<i.length;a+=Na){let c={x:r.getUint16(a)/30-128,z:r.getUint16(a+2)/26-1200,y:r.getUint16(a+4)/256,yaw:r.getInt16(a+6)/1e4,d:r.getUint16(a+8)/8-64,grade:r.getInt8(a+10)/145,bank:r.getInt8(a+11)/500},l=o.at(-1);if(l&&(c.d<l.d||c.d-l.d>25||Math.hypot(c.x-l.x,c.y-l.y,c.z-l.z)>14))return null;o.push(c)}return Math.abs(o[0].d-(e?-30:0))>.15||Math.abs(o.at(-1).d-t.L)>.15?null:{time:s.time,frames:o}}function C0(s,t){if(!s||t<0||t>s.time)return null;let e=Math.min(s.frames.length-2,Math.floor(t/Vn)),i=Math.min((e+1)*Vn,s.time);return E0(s.frames[e],s.frames[e+1],ft((t-e*Vn)/(i-e*Vn),0,1))}function X_(s,t){let e=s.frames;if(t<e[0].d)return 0;let i=0,n=e.length-1;for(;n-i>1;){let o=i+n>>1;e[o].d<t?i=o:n=o}let r=ft((t-e[i].d)/Math.max(.001,e[n].d-e[i].d),0,1);return Q(i*Vn,Math.min(s.time,n*Vn),r)}var Ua=class{constructor(t){this.key=q_(t.level,t.selected),this.course=t.course,this.best=[null,null],this.dirty=!1,this.closed=!1;try{let i=JSON.parse(localStorage.getItem(this.key));i?.version===2&&i.length===Math.round(this.course.L)&&(this.best[0]=T0(i.grid,this.course,!0),this.best[1]=T0(i.flying,this.course,!1))}catch{}let e=t.player;this.begin(b0(e,(e.lap-1)*this.course.L),e.lap,e.lapStart),this.valid=t.time===0}begin(t,e,i){this.lap=e,this.start=i,this.offset=(e-1)*this.course.L,this.reference=this.best[e===1?0:1],this.frames=[t],this.previous=t,this.last=0,this.valid=!0}tick(t){if(this.closed)return;let e=t.player,i=t.time-this.start,n=!!e.finish||e.lap!==this.lap,r=n?e.lapStart-this.start:i;if((e.blink>0||e.flight?.fall||e.v<-.5||r>$f)&&(this.valid=!1),!this.valid&&!n){this.previous=null;return}let o=b0(e,this.offset),a=c=>E0(this.previous||o,o,ft((c-this.last)/Math.max(1e-8,i-this.last),0,1));if(this.valid)for(;this.frames.length*Vn<r;){let c=a(this.frames.length*Vn);c.d=Math.max(this.frames.at(-1).d,Math.min(this.course.L,c.d)),this.frames.push(c)}if(n){let c=a(r);c.d=this.course.L;let l=this.lap===1?0:1;if(this.valid&&r>=60&&(!this.best[l]||r<this.best[l].time)&&(this.frames.push(c),this.best[l]={frames:this.frames,time:r},this.dirty=!0),e.finish){this.closed=!0,this.reference=null;return}this.begin({...c,d:0},e.lap,e.lapStart),o.d-=this.course.L}this.previous=o,this.last=t.time-this.start}delta(t){if(!this.reference||t.player.wrong>.3||t.player.v<0)return null;let e=t.player.total-this.offset;return t.time-this.start-X_(this.reference,e)}save(){if(!(!this.dirty||!this.closed)){this.dirty=!1;try{let t={version:2,length:Math.round(this.course.L),grid:S0(this.best[0]),flying:S0(this.best[1])};localStorage.setItem(this.key,JSON.stringify(t))}catch{return!1}return!0}}};var vh=class{constructor(t){this.view=t,this.models=[],this.fade={value:0},this.glass=new Ae({transparent:!0,side:Ee,depthWrite:!1,depthFunc:es,uniforms:{fade:this.fade},vertexShader:`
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
        }`}),this.glass.forceSinglePass=!0,this.depth=this.glass.clone(),this.depth.colorWrite=!1,this.depth.depthWrite=!0,this.depth.fragmentShader="void main(){gl_FragColor=vec4(0.);}"}build(t){let e=new Re;for(let i of t.far.children)if(!(!i.isMesh||i.material.transparent))for(let n of[this.depth,this.glass]){let r=new le(i.geometry,n);r.renderOrder=n===this.depth?41:42,e.add(r)}return e.visible=!1,this.view.scene.add(e),{base:e}}update(t,e){let i=this.view.race,n=i.ghost;if(this.active&&(this.active.base.visible=!1),t.phase!=="race"||!n?.reference||t.ghost!==1)return;let r=i.time-n.start,o=C0(n.reference,r);if(!o)return;let a=i.player,c=Math.hypot(o.x-a.x,o.z-a.z),l=K(4.4,9,c)*(1-K(86,132,c))*K(.1,.65,r)*(1-K(n.reference.time-1,n.reference.time,r));if(l<.01)return;for(let f of i.grid)f.isPlayer||(l*=K(3.8,7,Math.hypot(f.x-o.x,f.z-o.z)));let h=(o.x-a.x)*Math.sin(a.dir)-(o.z-a.z)*Math.cos(a.dir);if(l*=K(-1,4,t.back?-h:h),l<.01)return;let u=a.spec.id;this.active=this.models[u]??=this.build(this.view.fleet[u]),this.active.base.visible=!0,this.fade.value=l,o.track=o,e(this.active,o)}};var _h=class{constructor(){this.reset()}reset(){this.elapsed=this.frames=this.slow=this.late=this.stable=this.thirty=0}update(t,e){if(t<=0||t>.18||(this.elapsed+=t,this.frames++,t>.026&&this.slow++,t>.043&&this.late++,Math.abs(t-1/30)<.0015&&this.thirty++,this.elapsed<1.58))return!1;let i=this.frames/this.elapsed,r=!(this.thirty>=.89*this.frames&&this.late<=1)&&(i<35||i<46&&(this.slow>.27*this.frames||this.late>.067*this.frames)),o=i>=55.5&&this.slow<.075*this.frames;this.stable=o?this.stable+1:0,this.elapsed=this.frames=this.slow=this.late=this.thirty=0;let a=e.qualityState,c=a;if(r){let l=e.quality===2?.76:.68;c=Math.max(l,a-(i<30?.16:.08))}else this.stable>=3&&a<1&&(c=Math.min(1,a+.08));return Math.abs(c-a)<.001?!1:(this.stable=0,e.qualityState=Math.round(100*c)*.01,e.resize(),!0)}};function Y_(s){let{start:t,across:e,forward:i}=s.jet.attributes;if(!t||!e||!i)return;let n=new Ci,r=new B,o=new B;for(let c=0;c<t.count&&!(c&&t.getW(c)===t.getW(0)&&t.getX(c)===t.getX(0)&&t.getZ(c)===t.getZ(0));c++)r.fromBufferAttribute(t,c),n.expandByPoint(r),r.y+=1.6*i.getW(c)+2,n.expandByPoint(r),o.fromBufferAttribute(e,c),r.addScaledVector(o,e.getW(c)*1.32),n.expandByPoint(r),r.y-=1.6*i.getW(c)+2,n.expandByPoint(r);let a=n.expandByScalar(12).getBoundingSphere(new $e);if(!(!Number.isFinite(a.radius)||a.radius<=0)){s.jet.boundingSphere=a;for(let c of s.g.children)c.geometry===s.jet&&(c.frustumCulled=!0)}}var Ah=class{constructor(t){this.streams=t.detail.filter(e=>e.jet);for(let e of this.streams)Y_(e);this.lastShadow=-1,t.scene.updateMatrix(),t.scene.matrixAutoUpdate=!1;for(let e of t.detail)!e.animate&&e.g.isObject3D&&(e.g.updateMatrixWorld(!0),e.g.traverse(i=>{i.matrixAutoUpdate=!1,i.matrixWorldAutoUpdate=!1}))}prepare(t,e){let i=t.sun.shadow;i.autoUpdate=e.phase!=="grid",!i.autoUpdate&&(e.snap||!i.map||t.t-this.lastShadow>.14)&&(i.needsUpdate=!0,this.lastShadow=t.t);for(let n of this.streams){if(!n.g.visible||!n.jet.boundingSphere)continue;let r=n.jet.boundingSphere.distanceToPoint(t.camera.position),o=t.quality===2?145:t.quality?95:70;if(r>o){let a=1-Math.min(.57,(r-o)*.0038);n.jet.instanceCount=Math.ceil(n.jet.instanceCount*a)}}}};var Mh=2,td=3,D0=4,Q_=`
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
`,Z_=`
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
`;function ed(s,t){let e=new Map,i={value:0},n={value:s.sunDir};function r(a,c,l=a){let h=a.material;if(!a.isMesh||!h?.color||h.transparent||a.geometry.isInstancedBufferGeometry||!a.geometry.attributes.normal)return;let u=e.get(h);u||(u=new Ae({uniforms:{albedo:{value:h.color},emission:{value:h.emissive||new jt(0)},imageMap:{value:h.map||null},mapped:{value:!!h.map},cut:{value:h.alphaTest||0},lit:{value:h.isMeshBasicMaterial?0:1},indoor:i,sun:n},vertexShader:Q_,fragmentShader:Z_,vertexColors:!0,side:Ee,toneMapped:!1}),e.set(h,u));let f=new le(a.geometry,u);f.layers.set(c),f.matrixAutoUpdate=!1,l!==a&&(a.updateMatrix(),f.matrix.copy(a.matrix)),l.add(f)}t.layers.set(Mh),t.layers.enable(td),s.roadWater.camera.layers.set(Mh),s.roadWater.camera.layers.enable(D0),s.sky.layers.enable(Mh);let o=[];for(let{g:a}of s.detail)a.traverse(c=>{c.isMesh&&o.push(c)});for(let a of o)r(a,a.userData.tarmac?td:Mh);for(let a of s.scene.children)a.material===s.m.field&&!a.isBatchedMesh&&r(a,td);for(let a of s.fleet)for(let c of a.far.children)r(c,D0,a.base);return i}function R0(s,t){if(t.phase==="grid"||!s.quality||s.race.player.flight?.fall)return!1;let e=s.roadWater,i=s.race.player.track,n=s.course.roads[i.path].wetZones;for(let r=0;r<n.length;r++){let o=n[r];if(!(i.s<=o.from-108||i.s>=o.to+64))return t.snap||e.zone!==o||e.last.distanceToSquared(s.camera.position)>5.7*5.7?!0:s.t>=e.next}return!1}var wh=class{constructor(t){this.view=t,this.face=0,this.last=NaN,this.lastX=0,this.lastZ=0,this.next=0;let e=t.renderer.extensions.has("EXT_color_buffer_float");this.cube=new Ds(192,{format:di,type:e?Ri:mi,generateMipmaps:!0,minFilter:Qi,magFilter:Ye}),this.camera=new Cs(.095,379,this.cube),this.camera.coordinateSystem=Xi,this.camera.updateCoordinateSystem(),this.budget=new Ah(t),this.indoor=t.quality?ed(t,this.camera):null,this.wetFrames=0,this.wetTime=-1,this.pending=0,this.local={value:this.cube.texture},this.amount={value:0};let i=new Set;for(let a of t.fleet)a.shell.traverse(c=>{c.material?.isMeshStandardMaterial&&c.material.roughness<.24&&i.add(c.material)});let n=this.local,r=this.amount,o=ce.envmap_physical_pars_fragment.replace("return envMapColor.rgb * envMapIntensity;",`
       float fraction=bwReflect*(1.-smoothstep(.235,.556,roughness));
       vec3 localRGB=textureLod(bwCube, reflectVec, .15+roughness*7.4).rgb;
       vec3 light=mix(envMapColor.rgb*envMapIntensity,localRGB*1.016,fraction);
       return light;`);for(let a of i){let c=a.customProgramCacheKey(),l=a.onBeforeCompile.bind(a);a.customProgramCacheKey=()=>c+"-dynamic-coat",a.onBeforeCompile=(h,u)=>{l(h,u),h.uniforms.bwCube=n,h.uniforms.bwReflect=r,h.fragmentShader=h.fragmentShader.replace("#include <envmap_physical_pars_fragment>",`uniform samplerCube bwCube;uniform float bwReflect;
`+o)}}}off(){this.amount.value=0}update(t,e){let i=this.view,n=i.renderer,r=i.race.player;if(this.budget.prepare(i,t),!i.quality){this.off();return}this.indoor??=ed(i,this.camera),this.indoor.value=e;let o=(this.lastX-r.x)**2+(this.lastZ-r.z)**2,a=!Number.isFinite(this.last);!a&&o>3844&&!this.pending&&(this.pending=6),this.amount.value=(.493+.31*e)*(i.qualityState<.74?.678:1)*(1-this.pending/6);let c=i.t-this.wetTime,l=i.roadWater;if(this.wetFrames&&(c<.028||this.wetFrames>=2&&c<.05)&&(l.next=Math.max(l.next,i.t+1e-4)),R0(i,t)){a&&this.off(),this.wetTime=i.t,this.wetFrames++;return}if(this.wetFrames=0,!a&&!this.pending&&(i.t<this.next||o<.003&&Math.abs(r.v)<.11))return;this.last=r.total,this.lastX=r.x,this.lastZ=r.z,this.next=i.t+(i.quality===2?0:i.qualityState>.87?.025:.05);let h=i.sky,u=n.getRenderTarget(),f=n.shadowMap.autoUpdate;n.shadowMap.autoUpdate=!1,this.camera.position.set(r.x,r.y+1.039,r.z),this.camera.updateMatrixWorld(),h.position.copy(this.camera.position);try{a?(this.camera.update(n,i.scene),this.face=0):(n.setRenderTarget(this.cube,this.face),n.render(i.scene,this.camera.children[this.face]),this.face=(this.face+1)%6,this.pending&&this.pending--)}finally{h.position.copy(i.camera.position),n.setRenderTarget(u),n.shadowMap.autoUpdate=f}}};var bh=class{constructor(t){this.view=t,this.materials=new Map,this.camera=new qe,this.camera.layers.set(1),this.normal=new B,this.point=new B,this.ray=new B,this.plane=new qi,this.clip=new fe,this.corner=new fe,this.target=new Di(448,256,{type:t.renderer.extensions.has("EXT_color_buffer_float")?Ri:mi,minFilter:Ye,magFilter:Ye,generateMipmaps:!1}),this.uniforms={bwReflection:{value:this.target.texture},bwMatrix:{value:new ge},bwAmount:{value:0},bwTime:t.m.time,bwNoise:{value:t.foam},bwSides:{value:Array.from({length:5},()=>new ee)},bwCar:{value:Array.from({length:5},()=>new fe)},bwTyre:{value:Array.from({length:5},()=>new fe)}},this.next=-1,this.last=new B(0,-100,0)}surface(t,e){if(!t)return e;if(this.materials.has(t))return this.materials.get(t);let i=e.clone(),{width:n,height:r,data:o,across:a,lengthwise:c}=t.tile,l=new zi(o,n,r,ls,mi);l.minFilter=Qi,l.magFilter=Ye,l.generateMipmaps=!0,l.anisotropy=4,l.needsUpdate=!0;let h=new fe(a/n,c/r,t.from,.5/r);return i.customProgramCacheKey=()=>t.path===1?"gravel-pools":"wet-asphalt",i.onBeforeCompile=(u,f)=>{e.onBeforeCompile(u,f),Object.assign(u.uniforms,this.uniforms,{bwTile:{value:l},bwArea:{value:h},bwIndoor:{value:t.tunnel?1:0},bwJets:{value:t.jets?1:0}}),u.vertexShader=`varying vec3 bwPosition;
`+u.vertexShader.replace("#include <begin_vertex>",`
         #include <begin_vertex>
         bwPosition=(modelMatrix*vec4(position,1.)).xyz;
       `),u.fragmentShader=`
          uniform mat4 bwMatrix;
          uniform sampler2D bwTile, bwReflection, bwNoise;
          uniform vec4 bwArea,bwCar[5],bwTyre[5];
          uniform vec2 bwSides[5];
          uniform float bwAmount,bwTime,bwIndoor,bwJets;
          varying vec3 bwPosition;
       `+u.fragmentShader.replace("#include <color_fragment>",`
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
       `)},this.materials.set(t,i),i}enable(){let t=this.view;t.sky.layers.enable(1);for(let e of[t.hemi,t.sun,t.lamp])e.layers.enable(1);for(let{g:e}of t.detail)e.traverse(i=>{i.isMesh&&!i.userData.tarmac&&i.layers.enable(1)});for(let e of t.fleet)e.base.traverse(i=>{i.isMesh&&!i.material.transparent&&i.layers.enable(1)})}update(t,e){let i=this.view,{renderer:n,scene:r,camera:o}=i,a=i.race.player,c=e||a.track,l=i.course.roads[c.path],h=c.s,u=l.wetZones.find(L=>h>L.from-108&&h<L.to+64),f=this.uniforms;if(f.bwAmount.value=0,!u||t.phase==="grid")return;for(let L of i.race.grid){let k=f.bwCar.value[L.idx],z=f.bwTyre.value[L.idx],j=Math.abs(L.v),V=L.v<0?-1:1,O=L.spec.axles[V===1?1:0];k.set(L.x-Math.sin(L.yaw)*O,L.z+Math.cos(L.yaw)*O,V*Math.sin(L.dir),-V*Math.cos(L.dir));let G=L.flight||L.blink>0?0:K(2,34,j),ct=L.trails,lt=Math.sin(L.dir-L.yaw)*V,At=G*Math.min(1,(.28*L.water[4]+.75*ct[2]+.28*ct[0])*(1-.66*lt)),Xt=G*Math.min(1,(.28*L.water[6]+.75*ct[3]+.28*ct[1])*(1+.66*lt));f.bwSides.value[L.idx].set(V>0?At:Xt,V>0?Xt:At),z.set(L.spec.track*Math.cos(L.dir-L.yaw),Math.min(22,.36*j+1),Math.max(At,Xt),ft(.5*L.turn/Math.max(j,6),-.012,.012))}if(!i.quality||a.flight?.fall)return;let d=K(u.from-108,u.from-33,h)*(1-K(u.to+18,u.to+64,h));f.bwAmount.value=d;let p=i.quality===2&&i.qualityState>.72,x=p?672:448;if(!(t.snap||this.zone!==u||this.last.distanceToSquared(o.position)>5.7*5.7)&&i.t<this.next)return;this.zone=u,this.next=i.t+(p?0:i.qualityState<.8?.051:.03),this.last.copy(o.position),this.target.width!==x&&this.target.setSize(x,x*9/16);let m=ft(h+(t.back?-3:3),0,l.L),y=l.gaps?.find(L=>L.voidAt(m));y&&(m=t.back?y.lip:y.end);let A=l.sample(m,c.lat),_=this.normal.set(A.tz*A.bank-A.tx*A.grade,1,-A.tx*A.bank-A.tz*A.grade).normalize(),M=this.point.set(A.x,A.y+.012,A.z),b=this.camera;b.position.subVectors(o.position,M).reflect(_).add(M),b.up.set(0,1,0).applyQuaternion(o.quaternion).reflect(_),this.ray.set(0,0,-1).applyQuaternion(o.quaternion).reflect(_).add(b.position),b.lookAt(this.ray),b.updateMatrixWorld(),b.projectionMatrix.copy(o.projectionMatrix),f.bwMatrix.value.multiplyMatrices(b.projectionMatrix,b.matrixWorldInverse);let S=this.plane.setFromNormalAndCoplanarPoint(_,M).applyMatrix4(b.matrixWorldInverse),E=this.clip.set(S.normal.x,S.normal.y,S.normal.z,S.constant),w=b.projectionMatrix.elements,v=this.corner.set((Math.sign(E.x)+w[8])/w[0],(Math.sign(E.y)+w[9])/w[5],-1,(1+w[10])/w[14]);E.multiplyScalar(2/E.dot(v)),w[2]=E.x,w[6]=E.y,w[10]=E.z+1-.002,w[14]=E.w,b.projectionMatrixInverse.copy(b.projectionMatrix).invert();let T=n.getRenderTarget(),C=n.shadowMap.autoUpdate,N=[];for(let L of i.detail)L.g.visible&&(L.x-a.x)**2+(L.z-a.z)**2>(L.r>950?520:251)**2&&(L.g.visible=!1,N.push(L.g));n.shadowMap.autoUpdate=!1,i.sky.position.copy(b.position);try{n.setRenderTarget(this.target),n.render(r,b)}finally{n.setRenderTarget(T),n.shadowMap.autoUpdate=C;for(let L of N)L.visible=!0;i.sky.position.copy(o.position)}}};var{cos:id,sin:Vs,PI:jT,max:JT,min:j_,abs:J_}=Math,nd=5560319,I0=1385523,K_=8951966;function $_(s,t,e,i){let n=e.wall,r=(c,l,h=0)=>rt(e,i*(n+c),l,h);St(s,t.solid,e,i*(n+.85),.8,0,1.08,1.56,1.42,I0);for(let c of[-.58,.58])St(s,t.flat,e,i*(n+.255),1.16,c,.065,.728,.107,nd),St(s,t.solid,e,i*(n+.846),1.431,c,.996,.24,.15,K_);let o=r(.939,.837),a=r(.333,1.58);s.tube(t.solid,[o,a],c=>.345-.139*c,2391995,12,!0);for(let c of[.41,.73,.91])s.tube(c>.8?t.flat:t.solid,[Vi(o,a,c-.06),Vi(o,a,c+.047)],.389-.151*c,c>.8?nd:13557213,12)}function tA(s,t,e){for(let i of t.roads)for(let n of i.wetZones){let r=new $t,o=i.id,a=n.from-(n.from===101?4:o?17:25),c=i.sample(a);for(let l of[-1,1]){let h=n.tunnel?c.wall-.15:c.wall+.97,u=n.from===101&&l===1?5.52:n.tunnel?2.92:2.447;Fs(r,e,"wet",c,l*h,u,0,o?2.64:3.74,o?1.22:1.73,l*(n.tunnel?.725:.36),!1,!n.tunnel);for(let f=n.from;f<n.to;f+=11.52){if(i.gap?.voidAt(f,1))continue;let d=i.sample(f),p=l*(d.wall+.195);St(r,e.solid,d,p,1.159,0,.143,.58,.156,I0),St(r,e.flat,d,p-l*.061,1.317,-.074,.123,.196,.09,nd),St(r,e.flat,d,p-l*.061,1.106,-.074,.123,.069,.09,16777215);let x=l*(d.w+(o?.48:1.64));if(!o){St(r,e.solid,d,x,.002,0,.61,.039,1.58,3358281);for(let g=0;g<9;g++)St(r,e.solid,d,x,.027,g*.166-.664,.497,.011,.069,923940)}}}if(n.jets&&!n.falls&&!n.sea)for(let[l,h]of n.jets)$_(r,e,i.sample(l),h);s.addLocal(i.sample((n.from+n.to)*.5),r,453)}for(let i of[2581,6489]){let n=t.main.sample(i),r=new $t;for(let o of[-1,1])Fs(r,e,"switch",n,o*(n.wall+1.18),2.345,0,3.8,1.76,o*.344);s.addLocal(n,r,375)}}function eA(s,t,e,i){let n=new $t,r=new $t,o=t.main,a=Le(129),c=(p,x,g)=>rt(o.sample(p),x,g),l=33.2,h=o.sample(4747),u=(p,x)=>{let g=1-K(31,82,J_(p-4744)),m=g*(l+4.6*Vs(p*.136)+3.85*id(p*.321)+4.04),A=23.7+(.27*id(p*.911)+1.64*Vs(p*.449+.76*x)+1.22*id(p*.188+1.85*x))+1.41*x+18*K(.94,1,x)+5.3*(1-g);return[...c(p,A,-4+(m+4)*j_(1,x*1.063)-7*K(.942,1,x)),p*.064,x*2.74]};n.grid(e.cliff,112,25,(p,x)=>u(4663+p*164,x),(p,x)=>{let g=.36+.39*x+.095*a();return[g*.815,g*.931,g*1.052]});let f=[[4715,4.7,21],[4722,7,27],[4735,13.8,31.8],[4746,6.3,31.1],[4757,6.1,24.4],[4766,9.3,26.7],[4774,3.3,19.6]],d=new Ae({side:Ee,transparent:!0,depthWrite:!1,forceSinglePass:!0,uniforms:{clock:e.time,foam:{value:i}},vertexShader:`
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
       }`});for(let[p,x,g]of f){let m=o.sample(p).y+g;n.grid(e.cliff,9,5,(y,A)=>{let _=p+x*1.29*(y-.5),M=o.sample(_),b=21.67+.58*Vs(y*18+p)+3.03*(1-A)**2,S=rt(M,b,0);return S[1]=Q(M.y-2,m+.21,A),[...S,y*.95,A*1.66]},8293261),n.grid(e.cliff,12,4,(y,A)=>{let _=p+x*1.34*(y-.5),M=c(_,21.144+6.22*A,0);return M[1]=m+.18+.419*Vs(11*y+p)*A,[...M,y,.61*A]},11842216);for(let y=0;y<2;y++)r.grid(d,20,32,(A,_)=>{let M=p+x*(A-.5)*(1+_*.154)+_*_*.79+Vs(A*19.16+p)*_*.261,b=o.sample(M),S=21.4-5.78*_+.37*Vs(A*9.27+p)+.15*Vs(_*14+A*9.73)-y*_*.596,E=rt(b,S,0);return E[1]=Q(m+.47,E[1]-.58,_*_)+.019*Vs(p+A*23),[...E,A,_]})}for(let p=0;p<50;p++){let x=4700+a()*91,g=16.61+a()*4.97;n.ball(e.cliff,c(x,g,-.3),[1.156+a()*1.49,.94+a()*3.6,1.64+a()*2.62],9277577,7,5)}s.addLocal(h,n,556,!0),s.addLocal(h,r,516,!1)}function L0(s,t,e,i){tA(s,t,e),eA(s,t,e,i)}var{sin:wi,cos:vn,min:Mr,max:yn,abs:Hn,atan:iA,PI:ka,sqrt:_4}=Math;function nA(s,t,e){t.wrapS=ii;let i=new Ae({depthWrite:!1,depthTest:!0,side:Ai,uniforms:{skyMap:{value:t},sun:{value:e}},vertexShader:"varying vec3 ray;void main(){ray=position;vec4 p=projectionMatrix*modelViewMatrix*vec4(position,1.);gl_Position=p.xyww;}",fragmentShader:`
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
   `}),n=new le(new la(3550,44,23),i);return n.frustumCulled=!1,n.renderOrder=500,s.add(n),n}var xs=new B,Gn=new B,Hs=new B,N0=new ge,sd=new Sn;function sA(s,t,e){let i=s.soft,n=t.flight,r=n&&Li(e,t.track.s),o=n&&!n.fall&&(On(e,t.track.s)||r?.vault&&t.track.s>=r.end);if(i.material.visible=!n||!!o,o){let a=e.project(t.x,t.z,t.track.s),c=yn(0,t.y-a.surface);sd.copy(s.base.quaternion).invert(),i.position.set(0,.055-c,0).applyQuaternion(sd),xs.set(a.tx,a.grade,a.tz).normalize(),Gn.set(-a.tz,a.bank,a.tx).normalize(),Hs.crossVectors(Gn,xs).normalize(),Gn.crossVectors(xs,Hs),i.quaternion.setFromRotationMatrix(N0.makeBasis(Gn,xs,Hs)).premultiply(sd),i.material.opacity=.93*(1-K(4,10,c))/(1+.25*c),i.scale.setScalar(1+.07*c)}else n||(i.position.set(0,.038,0),i.rotation.set(-ka/2,0,0),i.material.opacity=.95,i.scale.setScalar(1))}function P0(s,t){let{grade:e,bank:i}=wa(t);xs.set(-wi(t.yaw),-e,vn(t.yaw)).normalize(),Gn.set(vn(t.yaw),i,wi(t.yaw)).normalize(),Hs.crossVectors(xs,Gn).normalize(),Gn.crossVectors(Hs,xs),s.base.quaternion.setFromRotationMatrix(N0.makeBasis(Gn,Hs,xs)),s.base.position.set(t.x,t.y+.015,t.z)}var Sh=class{constructor(t,e,i,n,r=1){this.canvas=t,this.art=e,this.race=n,this.course=i,this.quality=r,this.renderer=new Qc({canvas:t,antialias:!0,powerPreference:"high-performance",alpha:!1,stencil:!1}),this.renderer.toneMapping=oc,this.renderer.toneMappingExposure=.927,this.renderer.shadowMap.type=Kl,this.renderer.shadowMap.enabled=!0;let o=ce.shadowmap_pars_fragment;o.includes("float shadowFadeEdge")||(ce.shadowmap_pars_fragment=o.replace("return mix( 1.0, shadow, shadowIntensity );",`
        float shadowFadeEdge = 2.0*max(abs(shadowCoord.x-.5),abs(shadowCoord.y-.5));
        return mix( 1.0, shadow, shadowIntensity*(1.0-smoothstep(.78,.998,shadowFadeEdge)) );`)),this.camera=new qe(53,1,.092,7400);let a=this.scene=new Rs;a.background=new jt(15264220),a.environment=e.light,a.environmentIntensity=.706,a.environmentRotation.y=-.52,a.fog=new $o(12176338,.001973);let c=this.sunDir=new B(-.617,.387,-.757).normalize();this.sky=nA(a,e.sky,c),this.sun=new Pn(16768952,2.89),this.sun.castShadow=!0,this.sun.shadow.normalBias=.024,this.sun.shadow.bias=-104e-6,this.sun.shadow.intensity=1,this.sun.shadow.mapSize.set(2048,2048);let l=this.sun.shadow.camera;Object.assign(l,{left:-51,right:51,top:51,bottom:-51,near:2.1,far:284}),l.updateProjectionMatrix(),this.lamp=new Us(16773071,0,30,2),a.add(this.lamp),this.hemi=new ss(14411775,14003105,.85),a.add(this.sun,this.sun.target,this.hemi),this.t=0,this.mode=0,this.lastY=0,this.shake=0,this.orbit=.759,this.autoDistance=1,this.detail=[],this.yaw=NaN,this.gridIn=0,this.gridTempo=0,this.orbitY=1.56,this.qualityState=1,this.resize()}async create(t=()=>{},e){let i=async c=>{t(c),await new Promise(l=>setTimeout(l,0))},n=this,r=this.art,o=this.course,a=this.scene;this.m=Vm(r),this.foam=v0(),this.roadWater=new bh(this),this.land=Zm(o,e),jm(a,o,this.land,this.m),this.ocean=Jm(a,this.sunDir,r,this.land,this.foam,o),this.waterClock=this.ocean.clock,await i(.16),qm(n,o,this.m),await i(.34),d0(n,o,this.m),c0(n,o,this.land,this.m),await i(.57),i0(n,o,this.land,this.m),await i(.81),this.fx=new yh(a,this.foam),L0(n,o,this.m,this.foam),Um(this);for(let c of o.roads)for(let l of c.wetZones)xh(n,c,l,this.foam);this.fleet=xi.map(c=>x0(c));for(let c of this.fleet)a.add(c.base);this.roadWater.enable(),this.reflect=new wh(this),this.ghost=new vh(this),await i(.96),this.qualityMode(this.quality),this.reset()}addChunk(t,e,i,n,r){let o=new Re;for(let a of e.flush(o,!1,!0))a.userData.tarmac=!0;for(let a of i.flush(o,!1,!0))a.userData.tarmac=!0;n.flush(o,!0,!0),r.flush(o,!1,!0),this.scene.add(o),this.detail.push({g:o,x:t.x,z:t.z,r:811,road:!0})}addLocal(t,e,i,n=!0){let r=new Re;e.flush(r,n,!0),r.children.length&&(this.scene.add(r),this.detail.push({g:r,x:t.x,z:t.z,r:i}))}reset(){if(this.broadcastRig=null,this.filmSide=void 0,this.clearance=0,this.yaw=NaN,this.shake=0,this.gridIn=0,this.gridTempo=0,this.lastLook=!1,this.camera.fov=50,this.fleet)for(let t of this.fleet)t.base.visible=!0,t.detail(),this.scene.add(t.base);this.inspecting=!1,this.photo=!1,this.revTime=-10,this.renderer.toneMappingExposure=.927,this.fx&&this.fx.reset()}resize(){let t=this.canvas.clientWidth||innerWidth,e=this.canvas.clientHeight||innerHeight,i=Mr(window.devicePixelRatio||1,this.quality===0?1.36:1.65),n=[628e3,156e4,288e4][this.quality],r=Mr(i,Math.sqrt(n/(t*e)))*this.qualityState;this.renderer.setPixelRatio(r),this.renderer.setSize(t,e,!1),this.camera.aspect=t/e,this.camera.updateProjectionMatrix()}qualityMode(t){this.quality=t,this.qualityState=1;let e=[1024,1536,2048][t];this.sun.shadow.mapSize.x!==e&&(this.sun.shadow.map&&(this.sun.shadow.map.dispose(),this.sun.shadow.map=null),this.sun.shadow.mapSize.set(e,e)),this.scene.fog.density=[.00268,.00202,.00182][t],this.resize()}hit(t){this.shake=Math.min(.32,this.shake+t*.009)}carFrame(t,e){let i=this.fleet[t.spec.id],n=(t.x-this.race.player.x)**2+(t.z-this.race.player.z)**2;if(i.base.visible=(t.isPlayer||n<510*510)&&(!t.blink||Math.cos(t.blink*34)<.6),!i.base.visible)return;P0(i,t);let r=[10.5,37,60][this.quality]+(i.near.visible?2.25:0);i.detail(t.isPlayer||n<r*r);let o=Math.sign(t.track.lat),a=K(1,32,Hn(t.v)),c=t.flight,l=t.landing,h=c?K(0,.13,c.age):0,u=l?Math.exp(-7.7*l.age):0,f=l?Math.sin(26*l.age)*u*(.079+.102*l.severity):0,d=l?u*(l.tilt*Math.cos(l.age*19)-.018*Math.sin(l.age*26)):0,p=c?0:a*(t.off*.021*wi(this.t*38.2)+.0031*wi(t.total*.36)+.0016*wi(t.total*.89)),x=t.kerb*(.027+.006*a*wi(t.total*1.8));sA(i,t,this.course.roads[t.track.path]);for(let m of i.wheels){m.shadow.visible=!c;let y=m.side===o?m.axis?t.rearLift:t.frontLift:0;m.knuckle.position.y=t.spec.radius+y*.062-h*.058}let g=c?c.speed*Math.exp(-c.age*.25)*(c.water?.28:1):t.v+(t.burn>.3?t.burn*8:0);i.animate(g,t.steer*.33-t.slip*.43,t.brake>.09||t.lever,t.roll+o*t.kerb*.021+(l?u*l.side:0),t.pitch+d+(t.frontLift-t.rearLift)*.011,t.rebound+p+x-f+h*.012,t.boost,e,this.t)}broadcastFrame(t,e,i){let n=this.camera,r=n.aspect,o=t.track,a=i.rollTime;if(a<1.94||a>4.64||i.phase!=="roll"||!i.broadcast||!i.motion)return!1;let c=this.course.roads[o.path];if(!this.broadcastRig){let _=0,M=-1/0;if(t.lineSpeed>16&&t.v>16&&!o.path&&Hn(Ce(t.dir-o.yaw))<.65)for(let b of[1,-1]){let S=o.wall-1.72-b*o.lat;if(S<8)continue;let E=.16*Hn(S-14);for(let w of this.race.grid)if(w!==t){let v=(w.track.lat-o.lat)*b,T=Hn(w.total-t.total);v>.6&&T<27&&(E+=6*(1-K(3,27,T)))}-E>M&&(_=b,M=-E)}this.broadcastRig={side:_,speed:ft(t.v*.65,10,18.5),lift:0}}let l=this.broadcastRig;if(!l.side)return!1;let h=(3.29-a)*l.speed,u=o.s+h,f=c.sample(u,l.side*(c.sample(u).wall-1.76)),d=f.x-t.x,p=f.z-t.z,x=Math.hypot(d,p);if(x<5.4||o.path)return l.side=0,!1;let g=0;for(let _ of this.race.grid)if(_!==t){let M=ft(((_.x-t.x)*d+(_.z-t.z)*p)/(x*x),.12,1),b=Math.hypot(t.x+d*M-_.x,t.z+p*M-_.z);g=yn(g,(1-K(2.62,5,b))*Mr(6.6,1.1/M))}l.lift=yn(g,Fe(l.lift,g,2.4,e)),n.position.set(f.x,f.y+1.19+.046*Hn(h)+l.lift,f.z);let m=1-K(.66,1.15,r),y=K(0,27,Hn(h));n.lookAt(t.x,t.y+.86+m*.51,t.z);let A=yn(6.68/r,4.33)+.95*y+.2*l.lift;return n.fov=ft(360/ka*iA(.5*A/x),7.4,84),n.updateProjectionMatrix(),this.sky.position.copy(n.position),!0}filmFrame(t,e,i){if(this.broadcastFrame(t,e,i))return;let n=this.camera,r=n.aspect,o=i.rollTime,a=!i.motion,c=t.track,l=this.course.roads[c.path],h=a?1:K(0,1.68,o),u=i.phase==="finish"?a?1:K(0,.86,i.resultTime):0;this.filmSide===void 0&&(this.filmSide=c.lat>4?-1:1);let f=a?.61:.25+.65*K(.18,5.78,o)+.14*wi(o*.395),d=Q(this.mode===1?9.05:7.1,6.36+u*1.49+(a?0:.52*vn(o*.81)),h)+yn(0,1.25-r)*4.32,p=Q(0,this.filmSide*f,h),x=t.dir+Ce(t.yaw-t.dir)*h-p,g=t.x-wi(x)*d,m=t.z+vn(x)*d,y=l.project(g,m,c.s),A=y.lat-ft(y.lat,-y.wall+1.48,y.wall-1.48);g+=y.tz*A,m-=y.tx*A;let _=0;for(let w of this.race.grid){if(w===t)continue;let v=ft(((w.x-t.x)*(g-t.x)+(w.z-t.z)*(m-t.z))/(d*d),.08,1),T=Math.hypot(t.x+(g-t.x)*v-w.x,t.z+(m-t.z)*v-w.z);_=yn(_,2.75*(1-K(2.5,5.7,T)))}this.clearance=yn(_,Fe(this.clearance||0,_,2.5,e));let M=Q(this.mode===1?4.18:2.73,1.12+(a?.58:.39*(1+vn(o*.85)))+u*.45,h);n.position.set(g,y.surface-A*y.bank+M+this.clearance,m);let b=1-K(.58,1.1,r),S=1-h;n.lookAt(t.x+wi(t.dir)*5.23*S,t.y+.72+.67*S+.46*b,t.z-vn(t.dir)*5.23*S),n.fov=Q(59,36.8+2.46*u+b*24.5,h);let E=u*K(.96,1.57,r)*.417;n.rotateY(Math.atan(E*r*Math.tan(n.fov*ka/360))),r<1&&n.rotateX(u*(.123+.048*b)),n.updateProjectionMatrix(),this.sky.position.copy(n.position)}cameraFrame(t,e,i){if(i.phase==="roll"||i.phase==="finish"){this.filmFrame(t,e,i);return}this.filmSide=void 0,this.clearance=0,this.broadcastRig=null;let n=this.camera,r=this.mode,o=i.back,a=i.phase==="grid",c=n.aspect,l=t.track,h=K(9,81,Hn(t.v)),u=r===1,f=Ce(l.yaw-t.dir),d=t.dir+t.slip*.236+ft(f,-.302,.302)*.201,p=!Number.isFinite(this.yaw)||o!==this.lastLook||i.snap;this.lastLook=o,p&&(this.yaw=d,this.lastY=t.y),this.yaw=Ce(this.yaw+Ce(d-this.yaw)*(1-Math.exp(-e*(o?17:9.54)))),this.lastY=Fe(this.lastY,t.y,27,e),a&&i.motion!==!1&&(this.gridTempo+=e);let x=a?1:0,g=(-.146+wi(this.gridTempo*.207)*.042)*x,m=this.yaw+(o?ka:0)+g,y=6.547+h*.587+(u?1.89:0)+(t.boost?.272:0),A=2.369+(u?1.448:0)+h*.383,_=-.023*t.steer*t.v/68,M=50.5+h*9.6+(t.boost?6.58:0);i.motion===!1&&(_=0,M=54+h*3);let b=0,S=x;S&&(y=Q(y,6.867,S),A=Q(A,2.036,S),M=Q(M,39.25,S));let E=1-K(.5,1.13,c);c<1.22&&(M+=Mr(24,(1.22-c)*34),y+=E*.736);let w=r===2&&!o&&!S;w&&(m=t.yaw,y=-.742,A=1.18,M=69+7*h,_=t.roll*.516,this.fleet[t.spec.id].base.visible=!1);let v=this.course.roads[l.path],T=t.flight,C=Li(v,T?.edge??l.s),N=On(v,l.s),L=C?K(C.lip-50,C.lip-5,l.s)*(1-K(C.end,C.end+44,l.s)):N?K(N.start,N.lip,l.s)*(1-K(N.lip+6,N.lip+72,l.s)):0,k=l.grade*vn(m-l.yaw)+l.bank*wi(m-l.yaw),z=C?.vault&&!o&&!S,j=T?ft(T.grade,z?-.34:-.15,z?.44:.12)*(o?-1:1):k,V=z&&T&&!w?K(0,1,(t.y-l.surface)/((C.end-C.lip)*.17)):0,O=V*(i.motion===!1?0:1);z&&!w&&(A+=.95*L+V*(u?5.4:4.9),y+=L*1.2+V*3.45,M+=O*5.7);let G=i.motion&&t.landing?Math.sin(23*t.landing.age)*Math.exp(-8.2*t.landing.age)*(.055+.14*t.landing.severity):0;w||(A+=L*(u?1.27:.89),A-=G);let ct=i.motion===!1?0:this.shake+h*.007+t.off*.034+(t.boost?.018:0);this.shake=Fe(this.shake,0,7,e);let lt=j*(1-L*(z?.48:.6)),At=t.y+A-y*lt;!S&&!w&&(At+=ft(this.lastY-t.y,-.191,.266));let Xt=wi(m),Nt=-vn(m),st=t.x-Xt*y,ht=t.z-Nt*y;n.position.set(st+vn(this.t*106)*ct,At+wi(this.t*74)*ct,ht);let ut=Q(u?.229:.157,.137,S)+E*Q(.13,.061,S),Dt=w?j*.7-.077-L*.045-G*.13:lt-ut-L*(u?.109:.079);if(z)if(w)Dt+=L*.11;else{let yt=O*(C.gate.x<0?-1:1)*4.75;n.position.x-=Nt*yt,n.position.z+=Xt*yt,Dt-=L*.065+V*.237}if(T?.distress){let yt=K(0,.46,T.distress),te=o?-1:1,F=ft(l.s-6*te,C.lip+2,C.end-2),se=v.sample(F,l.lat+4*te),Ut=Hn(l.lat)>14||l.s>C.end+4?t.x-6*Xt+4*Nt:se.x,Ct=Hn(l.lat)>14||l.s>C.end+4?t.z-6*Nt-4*Xt:se.z;n.position.lerp(xs.set(Ut,yn(C.sea+.18,t.y)+5.13,Ct),yt),Hs.set(t.x+Xt*.42,yn(C.sea+.28,t.y+.68),t.z+Nt*.42),Gn.set(st+Xt*12,At+12*Dt,ht+Nt*12).lerp(Hs,yt),n.lookAt(Gn),n.fov=Q(M,61+E*14,yt),n.updateProjectionMatrix(),this.sky.position.copy(n.position),this.fleet[t.spec.id].base.visible=!0;return}n.lookAt(st+Xt*12,At+12*Dt+b,ht+Nt*12),S&&c>1.12&&n.rotateY(S*.17*K(1.12,1.57,c)),n.rotateZ(_);let vt=a||p?M:Fe(n.fov,M,6.7,e);Hn(n.fov-vt)>.002&&(n.fov=vt,n.updateProjectionMatrix()),this.sky.position.copy(n.position)}render(t,e){if(this.t+=t,this.inspecting){this.showGarage(t);return}let i=this.race.player,n=this.course.zones.tunnel,r=K(n[0]-10,n[0]+13,i.s)*(1-K(n[1]-21,n[1]+8,i.s));if(this.scene.environmentIntensity=.706-.393*r,r>0){let u=(i.s-n[0])%13.4,f=this.course.main.sample(i.s+6.7-u,i.track.lat*.52+.72);this.lamp.position.set(f.x,f.y+8.9,f.z)}this.lamp.intensity=r*151,this.hemi.intensity=.81-.37*r,this.sun.intensity=3.82-3.2*r,this.renderer.toneMappingExposure=.927+.17*r,this.waterClock.value=this.t,this.m.time.value=this.t;let o=this.ocean.caster.value;if(i.flight&&!i.flight.water){let u=yn(0,i.y-(Li(this.course.roads[i.track.path],i.flight.edge)?.sea||0)),f=u/this.sunDir.y;o.set(i.x-this.sunDir.x*f,i.z-this.sunDir.z*f,u,.73*(1-K(1,17,u)))}else o.w=0;let a=[.733,.936,1.12][this.quality];for(let u of this.detail){let f=(i.x-u.x)**2+(i.z-u.z)**2;if(km(u,f<(u.r*a)**2),u.animate&&u.g.visible&&u.animate(this.t),u.jet&&u.g.visible){let d=Math.max(0,Math.sqrt(f)-u.spread),p=[.46,.84,1][this.quality]*(1-K(36,220*a,d));u.jet.instanceCount=Math.round(u.count*p),u.jet.instanceCount||(u.g.visible=!1)}}for(let u of this.race.grid)this.carFrame(u,t);this.cameraFrame(i,t,e);let c=this.sun.target.position,l=i.x+wi(i.dir)*16,h=i.z-vn(i.dir)*16;c.set(Math.round(l*8)/8,i.y,Math.round(h*8)/8),this.sun.position.copy(c).addScaledVector(this.sunDir,143),this.sun.target.updateMatrixWorld();for(let u=0;u<5;u++)this.bulbs[u].material.color.setHex(e.phase==="grid"?6555652:this.race.go?this.race.time<9?4718470:2306871:16722194);this.fx?.update(t,e,this),this.ghost.active&&(this.ghost.active.base.visible=!1),this.roadWater.uniforms.bwAmount.value=0,this.reflect.update(e,r),this.roadWater.update(e),this.ghost.update(e,P0),this.renderer.render(this.scene,this.camera)}enterGarage(){if(this.reflect.off(),!this.showroom){this.showroom=new Rs;let t=y0(this.art,this.quality>0);this.showroom.add(t),this.showroom.environment=this.art.light,this.showroom.environmentIntensity=.931;let e=new Cs(.1,46,new Ds(256,{type:Ri}));e.position.y=.85,t.traverse(i=>{i.isReflector&&(i.visible=!1),i.material?.color?.g>.8&&i.material?.isMeshBasicMaterial&&i.material.color.multiplyScalar(5)}),e.update(this.renderer,this.showroom),t.traverse(i=>{i.isReflector&&(i.visible=!0),i.material?.color?.g>1&&i.material?.isMeshBasicMaterial&&i.material.color.multiplyScalar(.2)}),this.showroom.environment=e.renderTarget.texture,this.showroom.environmentIntensity=1.58}this.inspecting=!0,this.renderer.toneMappingExposure=.883,this.orbit=.807,this.orbitY=1.68,this.garagePick(this.race.selected)}garagePick(t){this.display&&this.scene.add(this.display.base);let e=this.display=this.fleet[t];this.showroom.add(e.base),e.soft.material.visible=!0,e.soft.position.set(0,.038,0),e.soft.rotation.set(-ka/2,0,0),e.soft.scale.setScalar(1),e.soft.material.opacity=.95;for(let i of e.wheels)i.shadow.visible=!0,i.knuckle.position.y=e.spec.radius;e.detail(),e.base.visible=!0,e.base.position.set(0,0,0),e.base.quaternion.identity(),e.animate(0,0,!1,0,0,0,!1,0,this.t)}showGarage(t){let e=this.camera,i=e.aspect,n=Mr(6.52,6.426*this.autoDistance);e.position.set(n*wi(this.orbit),this.orbitY,n*vn(this.orbit));let r=this.t-this.revTime;if(r<=2.967){let a=K(.031,.437,r)*(1-K(.546,2.578,r));this.display.animate(0,0,!1,.0036*a*wi(r*38),.009*a,.002*a*vn(r*54),!1,t,this.t)}let o=Mr(1.38,i);e.fov=(37.68+yn(0,1.38-o)*49)*(1+yn(0,this.autoDistance-1)*.916),e.fov=Mr(103,e.fov+7.83*(1-K(.53,1,i))),e.lookAt(0,.546,0),i>1.14&&!this.photo&&e.rotateY(.142*K(1.14,1.57,i)*K(.505,.87,this.autoDistance)),i<1.1&&e.rotateY(.037*wi(this.orbit*2)*(1-K(.58,1.1,i))),e.updateProjectionMatrix(),this.renderer.render(this.showroom,e)}};var Oa="survey",U0="current";function k0(s){let t=5977;for(let e of s){if(!ArrayBuffer.isView(e)||e.byteOffset%4!==0)return null;let i=new Uint32Array(e.buffer,e.byteOffset,Math.floor(e.byteLength/4));for(let n=0;n<i.length;n++)t=Math.imul(t^i[n],31)}return t}function O0(){let s=document.currentScript?.src.match(/game\.([0-9a-f]{16})\.js(?:\?|$)/)?.[1];if(!s||!/^https?:$/.test(location.protocol))return null;let t,e=!1,i,n=()=>{e=!0,t?.close(),t=null},r=new Promise(o=>{try{let a=indexedDB.open("breakwater.1.generated",1);a.onupgradeneeded=()=>a.result.createObjectStore(Oa),a.onerror=a.onblocked=()=>{n(),o(null)},a.onsuccess=()=>{if(e){a.result.close(),o(null);return}t=a.result,t.onversionchange=n;try{let c=t.transaction(Oa).objectStore(Oa).get(U0);c.onerror=()=>o(null),c.onsuccess=()=>{let l=c.result;l?.stamp===s&&l.ys instanceof Float32Array&&l.dist instanceof Float32Array&&Array.isArray(l.tiles)&&l.tiles.length===9&&l.tiles.every(h=>h instanceof Uint8Array)&&typeof l.sum=="number"&&l.sum===k0([l.ys,l.dist,...l.tiles])&&(i=l,n()),o(i)}}catch{n(),o(null)}}}catch{n(),o(null)}});return{read(){return Promise.race([r,new Promise(o=>setTimeout(o,75))])},save(o,a){if(!t||i){n();return}try{let c=o.roads.flatMap(f=>f.wetZones.map(d=>d.tile.data)),{ys:l,dist:h}=a,u={stamp:s,ys:l,dist:h,tiles:c,sum:k0([l,h,...c])};t.transaction(Oa,"readwrite").objectStore(Oa).put(u,U0)}catch{}finally{n()}}}}function F0(s,t,e){if(!s.ctx)return t(1),async()=>{};let i=Object.keys(s.files).filter(h=>!["Afterburn","Riviera","Slipstream"].includes(h)),n=0,r=!1,o=Promise.all(i.map(h=>s.read(h).then(()=>{r||t(++n/i.length)})));s.prepareEffects();let a=(h,u)=>{let f;return Promise.race([h,new Promise(d=>{f=setTimeout(d,u)})]).finally(()=>clearTimeout(f))},c=a(e,2200).then(()=>s.read("Slipstream")),l=a(o,16e3);return async()=>{await Promise.all([l,a(c,1500)]),r=!0,t(1)}}function z0(s){s.renderer.extensions.has("KHR_parallel_shader_compile")&&s.renderer.compile(s.scene,s.camera)}async function B0(s,t,e){let{renderer:i,scene:n,camera:r}=s,o=i.compileAsync(n,r);if(await Promise.all([t(i),o]),e(.86,"Preparing lighting"),s.quality){let a=s.roadWater.target,c=s.quality===2?672:448;a.setSize(c,c*9/16),i.initRenderTarget(a)}e(.93,"Preparing the grid")}function V0(){let s=['900 56px "Barlow Condensed"','italic 900 82px "Barlow Condensed"',"700 18px Barlow","900 25px Barlow","500 16px Barlow",'700 20px "Barlow Condensed"'],t,e=Promise.allSettled(s.map(i=>document.fonts.load(i)));return Promise.race([e,new Promise(i=>{t=setTimeout(i,6e3)})]).finally(()=>clearTimeout(t))}async function H0(s){let t=s.getContext(),e=t.fenceSync(t.SYNC_GPU_COMMANDS_COMPLETE,0);if(!e)return;t.flush();let i=performance.now()+2600;try{for(;performance.now()<i&&t.clientWaitSync(e,0,0)===t.TIMEOUT_EXPIRED;)await new Promise(requestAnimationFrame)}finally{t.deleteSync(e)}}function G0(s){let t=s.fx,e=[];for(let a of[t?.smoke,t?.spray,t?.spray?.fans,t?.spray?.lens,t?.spray?.ripples]){let c=a?.geo;c?.isInstancedBufferGeometry&&c.instanceCount===0&&(c.instanceCount=1,e.push(c))}let i=t?.treads?.geo,n=t?.sparks?.geo,r=i?.drawRange.count===0,o=n?.drawRange.count===0;r&&i.setDrawRange(0,3),o&&n.setDrawRange(0,2);try{if(s.render(0,{phase:"race",snap:!0,motion:!1}),s.quality){let a=s.course.main,c=a.wetZones[0];c&&s.roadWater.update({phase:"race",snap:!0},{path:0,s:c.from,lat:0})}s.render(.01,{phase:"grid",snap:!0})}finally{for(let a of e)a.instanceCount=0;r&&i.setDrawRange(0,0),o&&n.setDrawRange(0,0)}}var{sin:Ba,cos:rd,min:Mo,max:Fa,abs:za,hypot:W0}=Math,wr=["Slipstream","Riviera","Afterburn"],rA={3:[.109,.71],2:[1.076,.702],1:[2.018,.735],0:[3.032,.943],lap2:[4.727,1.27],lap3:[6.752,1.34],lead:[8.931,1.85],fast:[11.5,2.05],win:[14.32,2.18],podium:[17.22,1.639],done:[19.248,1.67]},Cn=(s,t,e,i=.057)=>s.setTargetAtTime(t,e,i);function Wn(s,t,e=1){let i=s.createGain();return i.gain.value=e,i.connect(t),i}function q0(s){if(Array.isArray(s))return Promise.all(s.map(q0)).then(n=>new Blob(n).arrayBuffer());if(!s.startsWith("data:"))return fetch(s,{priority:s.includes("Slipstream")?"low":"auto"}).then(n=>{if(!n.ok)throw Error("Audio unavailable "+n.status);return n.arrayBuffer()});let t=s.slice(s.indexOf(",")+1);if(Uint8Array.fromBase64)return Promise.resolve(Uint8Array.fromBase64(t).buffer);let e=atob(t),i=new Uint8Array(e.length);for(let n=0;n<e.length;n++)i[n]=e.charCodeAt(n);return Promise.resolve(i.buffer)}function oA(s){let t=s.sampleRate,e=s.createBuffer(1,Math.ceil(t*.41),t),i=e.getChannelData(0),n=0,r=33;for(let o=0;o<i.length;o++){let a=o/t;r=Math.imul(1664525,r)+1013904223>>>0,n+=.14*(r/2147483648-1-n);let c=l=>l<0?0:(1-Math.exp(-700*l))*Math.exp(-19*l)*(.46*Ba(327*l+3.2*(1-Math.exp(-73*l)))+.19*Ba(542*l)+n*.95);i[o]=c(a)+.6*c(a-.037)}return e}var Th=class{constructor(t,e,i){i&&new Audio().canPlayType('audio/ogg; codecs="opus"')&&(this.opening=i),this.options=e,this.files=t,this.buffers={},this.waiting={},this.lastBoost=new Float64Array(5).fill(-10),this.drivers=[],this.musicId=0,this.song=null,this.armed=!1,this.talking=-2;let n=window.AudioContext||window.webkitAudioContext;if(!n)return;let r=this.ctx=new n({latencyHint:"interactive",sampleRate:44100}),o=r.createDynamicsCompressor();o.threshold.value=-10,o.knee.value=9,o.ratio.value=5,o.attack.value=.003,o.release.value=.176,o.connect(r.destination),this.finalMix=o,this.out=Wn(r,o),this.music=Wn(r,this.out,0),this.sfx=Wn(r,this.out),this.voices=Wn(r,this.sfx),this.field=Wn(r,this.sfx,0),this.environment=Wn(r,this.field),this.echo=Wn(r,this.field,0);let a=r.createDelay(.28),c=r.createBiquadFilter(),l=Wn(r,a,.39);a.delayTime.value=.107,c.type="lowpass",c.frequency.value=3550,this.environment.connect(a),a.connect(c),c.connect(l),c.connect(this.echo),this.settings()}settings(){if(!this.ctx)return;let t=this.ctx.currentTime,e=this.options;Cn(this.out.gain,e.mute?0:.867,t,.021),Cn(this.sfx.gain,e.sfx/85,t,.03)}async read(t){if(this.buffers[t])return this.buffers[t];if(this.waiting[t])return this.waiting[t];let e=async()=>{let i=this.files[t],n=t==="Slipstream"&&this.opening;for(let r=0;r<2;r++)try{let o=await this.ctx.decodeAudioData(await q0(!r&&n?n:i));return this.buffers[t]=o,this.armed&&this.loops&&this.restoreLoop(t),o}catch(o){if(r||i.startsWith("data:"))return console.warn("Could not decode",t,o.message),null;n||await new Promise(a=>setTimeout(a,160))}};return this.waiting[t]=e(),this.waiting[t]}async load(){if(!this.ctx)return;let t=Object.keys(this.files).filter(e=>!wr.includes(e));await Promise.all(t.map(e=>this.read(e))),this.read(wr[0])}prepareEffects(){if(!this.ctx||this.buffers.air)return;let t=this.ctx.createBuffer(2,2*this.ctx.sampleRate,this.ctx.sampleRate);for(let e=0;e<2;e++){let i=t.getChannelData(e),n=0,r=0;for(let o=0;o<i.length;o++){let a=Math.random()*2-1;n+=(a-n)*.038,r+=(a-r)*.26,i[o]=r-n}}this.buffers.air=t,this.buffers.suspension=oA(this.ctx)}restoreLoop(t){["spray","falls","slide","road","grit","stands"].includes(t)&&!this.loops[t]&&(this.loops[t]=this.voice(t,0,1,0,0,!0,this.environment,["spray","falls"].includes(t)?0:null));for(let e of this.race?.grid||[]){let i=this.drivers[e.idx];i&&(t===e.spec.engine&&!i.engine&&(i.engine=this.voice(t,0,.41,0,0,!0,this.environment,0)),t==="idle"&&!i.idle&&(i.idle=this.voice(t,0,.86,0,0,!0,this.environment,0)))}}arm(){if(this.ctx&&(this.ctx.state!=="running"&&this.ctx.resume().catch(()=>{}),!this.armed)){this.armed=!0,this.loops={},this.prepareEffects(),this.loops.air=this.voice("air",0,1,0,0,!0,this.environment);for(let t of["spray","falls"])this.loops[t]=this.voice(t,0,1,0,0,!0,this.environment,0);for(let t of["slide","road","grit","stands"])this.loops[t]=this.voice(t,0,1,0,0,!0,this.environment);this.race?this.reset(this.race):this.selectSong(this.musicId)}}hide(){this.ctx?.state==="running"&&this.ctx.suspend().catch(()=>{})}async selectSong(t){if(this.musicId=t,!this.ctx||!this.armed||this.song?.index===t||!await this.read(wr[t])||this.musicId!==t||this.song?.index===t)return;let i=this.ctx.currentTime;if(this.song){let{gain:r,source:o,index:a}=this.song;Cn(r.gain,0,i,.526),o.stop(i+2.55),a!==0&&(delete this.buffers[wr[a]],delete this.waiting[wr[a]])}let n=this.song=this.voice(wr[t],0,1,0,0,!0,this.music);n.index=t,Cn(n.gain.gain,.92,i,.478)}voice(t,e=1,i=1,n=0,r=0,o=!1,a=this.sfx,c=null){let l=this.buffers[t],h=this.ctx;if(!l||!h)return null;let u=h.createBufferSource();u.loop=o,u.buffer=l,u.playbackRate.value=i;let f=Wn(h,a,e),d;if(c!==null&&h.createStereoPanner?(d=h.createStereoPanner(),d.pan.value=ft(c,-1,1),u.connect(d),d.connect(f)):u.connect(f),r>0){let p=Mo(l.duration-n,r)/i,x=h.currentTime;f.gain.setValueAtTime(e,x+Fa(.003,p-.068)),f.gain.linearRampToValueAtTime(0,x+p),u.start(x,n,r)}else u.start(0,n);return u.onended=()=>{u.disconnect(),f.disconnect(),d?.disconnect()},{gain:f,source:u,panner:d}}halt(t,e=.026){if(!t||!this.ctx)return;let i=this.ctx.currentTime;t.gain.gain.cancelScheduledValues(i),Cn(t.gain.gain,0,i,e);try{t.source.stop(i+.011+e*5)}catch{}}modulate(t,e,i,n=0,r=.048){if(!t)return;let o=this.ctx.currentTime;Cn(t.gain.gain,e,o,r),Cn(t.source.playbackRate,i,o,.029),t.panner&&Cn(t.panner.pan,ft(n,-.98,.98),o,.047)}reset(t){if(this.race=t,this.lastBoost.fill(-10),!(!this.ctx||!this.armed)){for(let e of this.drivers)this.halt(e.engine),this.halt(e.idle);this.drivers=t.grid.map(e=>({engine:this.voice(e.spec.engine,0,.41,Math.random()*.45,0,!0,this.environment,0),idle:this.voice("idle",0,.86,Math.random()*.68,0,!0,this.environment,0),distance:0})),this.halt(this.cheers,.08),this.halt(this.announcement),this.halt(this.braking),this.halt(this.slide),this.halt(this.reving),this.selectSong(0),this.lastLead=-22,this.lastSkid=-20,this.stopping=!1,this.talking=-2,this.fast=0,this.lastScrape=-22,this.lastWater=-1,this.back=!1,this.dunk=-1}}tell(t,e=!1){if(!this.ctx||!this.options.voice)return;let i=this.ctx.currentTime;if(!e&&this.talking>i)return;this.halt(this.announcement,.009);let[n,r]=rA[t];this.talking=i+r,this.announcement=this.voice("Announcer",1.05,1,n,r,!1,this.voices)}beep(t,e,i,n,r="sine",o=0){let a=this.ctx;if(!a)return;let c=a.currentTime+o,l=a.createOscillator(),h=Wn(a,this.sfx,0);l.type=r,l.frequency.setValueAtTime(t,c),l.frequency.exponentialRampToValueAtTime(e,c+i),h.gain.setValueAtTime(0,c),h.gain.linearRampToValueAtTime(n,c+.004),h.gain.exponentialRampToValueAtTime(1e-4,c+i),l.connect(h),l.start(c),l.stop(c+i+.01),l.onended=()=>{l.disconnect(),h.disconnect()}}green(){this.armed&&(this.tell(0,!0),this.beep(1291,1380,.642,.193),this.voice("Turbo",.374,1.16,6.743,1.719))}ui(t="select"){if(this.armed){if(t==="hover"){this.beep(1500,910,.053,.061,"triangle");return}t==="choose"?(this.voice("Turbo",.59,1.379,.05,.392),this.beep(294,165,.23,.117)):t==="back"?(this.beep(640,338,.188,.136,"triangle"),this.beep(139,88,.164,.123)):t==="start"?(this.beep(731,1088,.131,.097),this.beep(147,73,.257,.21),this.voice("Turbo",.45,1.24,1.5,.507)):t==="warn"?this.beep(854,853,.143,.078):(this.beep(860,987,.086,.104,"triangle"),this.beep(237,116,.155,.151))}}rev(t){this.halt(this.reving),this.reving=this.voice("Rev",.635,t.pitch,0,2.77)}event(t,e){if(!this.ctx)return;let i=t.car,n=i.isPlayer||t.other?.isPlayer,r=e.player,o=this.ctx.currentTime,a=n?1:.31/(1+W0(i.x-r.x,i.z-r.z)*.058),c=r.lookingBack??this.back?-1:1,l=c*ft(((i.x-r.x)*rd(r.dir)+(i.z-r.z)*Ba(r.dir))*.115,-.78,.78),h=(...u)=>this.voice(...u,!1,this.environment,l);if(t.type==="splash"&&this.armed&&a>.091&&(n||o>this.lastWater+.127)){let u=n?c*ft(t.side*.79+t.slip*.31,-.92,.92):l,f=a*(.13+1.12*t.strength),d=1.08-.31*t.depth+.18*we(za(t.v)/76)-.09*za(t.slip);this.voice("puddle",f,d,t.strength>.42?.75:0,.54+.17*t.strength,!1,this.environment,u),this.lastWater=o}if(this.armed&&a>.066){if(t.type==="takeoff"&&h("suspension",a*.193,1.84,0,.157),t.type==="land"){let u=i.spec.mass/1500;h("suspension",a*Mo(1.16,.23+.112*t.strength)*u,1.09/u,0,.398),h("grit",a*Mo(.38,.045*t.strength),1.32,.18,.19)}t.type==="lipHit"&&h("Impacts",a*.89,.81,1.73,.86),t.type==="sea"&&(h("puddle",a*1.24,.56,.75,.74),h("suspension",a*.815,.66,0,.403),h("falls",a*.64,.78,.36,.88),n&&(this.dunk=o+.93))}if(t.type==="contact"||t.type==="wall"){let u=t.strength>13,f=t.strength<4.58;a>.066&&h("Impacts",a*(f?.523:u?1.003:.819),.905+Math.random()*.193,f?.054:u?7.56:1.73,f?.95:1.69),n&&t.type==="wall"&&o>this.lastScrape+.89&&(this.lastScrape=o,h("Scrape",.44,.916+Math.random()*.27,.014,u?2.39:.71))}if(t.type==="shift"&&a>.12&&h("Turbo",a*(i.spec.engine==="Rumble"?.145:.219),.807+Math.random()*.388,[3.439,5.11,11.06,1.535][i.gear%4],.574),t.type==="boost"&&a>.089&&o-this.lastBoost[i.idx]>.5&&(h("Turbo",a*.674,1,6.767,3.64),this.lastBoost[i.idx]=o),!!n)switch(t.type){case"lever":h("Lever",.58,1.092,0,.98);break;case"cut":this.beep(949,1782,.252,.093);break;case"pass":h("Impacts",.507,1.423,4.09,1.529),t.rank===1&&t.time>12&&o-this.lastLead>24&&(this.tell("lead"),this.lastLead=o);break;case"lap":this.tell("lap"+t.lap,!0),this.selectSong(t.lap-1),this.beep(1102,1257,.42,.121),this.fast=i.lapTimes.length>1&&t.split===Mo(...i.lapTimes)?o+1.73:0;break;case"finish":this.tell(r.position===1?"win":r.position<4?"podium":"done",!0),this.fast=0,this.cheers=this.voice("stands",.67,1.075,.34,4.42),this.beep(1028,1548,.64,.095),this.beep(1548,2056,.86,.072,"sine",.14);break;case"recover":this.ui("back");break}}update(t,e,i,n){let r=this.ctx;if(!r||!this.armed||!this.loops)return;let o=r.currentTime,a=e.phase,c=e.paused;this.back=!!e.back;let l=a==="roll"||a==="finish",h=a==="race"||l,u=a==="grid";this.fast&&o>=this.fast&&(h&&!c&&this.tell("fast"),this.fast=0);let f=t.player,d=za(f.v),p=we(d/86),x=a==="finish"?.514:a==="roll"?.62:c?.132:h?.538:.327;Cn(this.music.gain,(o<this.dunk?.43:1)*x*this.options.music/53*(o<this.talking?.435:1),o,.118),Cn(this.field.gain,c?0:l?a==="roll"?.66:.365:h?1:u?.77:.052,o,c?.045:.14);let g=t.course.inside(f.s,"tunnel");Cn(this.echo.gain,g?.467:0,o,.118);let m=0,y=0,A=0;if(h&&this.song&&this.song.index===f.lap-1&&f.lap<3&&f.s>t.course.L*.76&&f.entered){let k=wr[f.lap];this.waiting[k]||this.read(k)}for(let k of t.grid){let z=this.drivers[k.idx];if(!z)continue;let j=k.isPlayer,V=k.x-f.x,O=k.z-f.z,G=W0(V,O),ct=z.distance>0?(z.distance-G)/Fa(i,.003):0;z.distance=G;let lt=(k.flight?.water?.035:k.flight?.fall?.44:1)*(j?1:.391/(1+G*.048+G*G*.00108)),At=j?0:(V*rd(f.dir)+O*Ba(f.dir))/Fa(G,4);e.back&&(At*=-1);let Xt=k.spec.pitch*ft(1+ct/338,.817,1.242),Nt=k.rpm,st=k.gas;h||(Nt=.13+.016*rd(o*3.9+k.seed));let ut=((k.spec.engine==="Rumble"?.405:k.spec.engine==="Charge"?.259:.314)+Nt*(k.spec.engine==="Charge"?1.014:1.158))*Xt,Dt=K(.11,.63,Nt),vt=(.423+.425*st+.101*Number(k.boost))*(k.shift>0?.57:1),yt=(1-Dt*.86)*(.441+.057*st);this.modulate(z.engine,lt*Dt*vt*.737,ut,At,.032),this.modulate(z.idle,lt*yt,(.67+1.648*Nt)*Xt,At),j||(m=Fa(m,(k.skid||0)*lt)),!j&&k.hiss*lt>y&&(y=k.hiss*lt,A=At)}let _=h?K(22,88,d)*(1-f.draft*.4):0,M=!!f.flight,b=M&&!f.flight.water?.117+.086*p:0;this.modulate(this.loops.air,_*(f.boost?.219:.134)+b,.68+.44*p+(M?.155:0),0,.072);let S=f.kerb*(.15+.08*Ba(f.total*1.797))*K(3,20,d),E=f.track.path===1&&!f.merge?1:f.off,w=h?Fa((f.skid||0)*(1-f.wet*.57),f.burn,.939*m):0;this.modulate(this.loops.slide,w*.447,.77+.497*p),this.modulate(this.loops.road,h&&!M?(.067+.315*p+S)*K(0,17,d)*(1-.48*f.wet):0,.655+.612*p);let v=M?0:f.hiss,T=v>y?f.waterBias*.78*(e.back?-1:1):A;this.modulate(this.loops.spray,h?Mo(.84,v+y*.76):0,.71+.47*p+.14*za(f.slip)-.09*f.pool,T,.033);let C=0,N=0;if(h){for(let k of t.course.roads[f.track.path].wetZones)if(!(!k.jets||f.track.s<k.from-86||f.track.s>k.to+86))for(let[z,j]of k.jets){let V=(1-K(4,k.falls?88:43,za(f.track.s-z)))*(k.falls?.56:k.sea?.368:.218);V>C&&(C=V,N=j)}}this.modulate(this.loops.falls,C,C>.39?.848:1.062,N*(e.back?-.53:.53),.12),this.modulate(this.loops.grit,h?E*K(2,37,d)*.556+S*.81:0,.69+.512*p);let L=1-K(24,186,Mo(f.s,t.course.L-f.s));this.modulate(this.loops.stands,(u?.131:.357+(f.lap===3&&!f.finish?.18:0))*L,1+.026*p),h&&!c&&((w>.49||f.burn>.57)&&o-this.lastSkid>2.1&&(this.lastSkid=o,this.halt(this.slide),this.slide=this.voice("Drift",.415,.863+Math.random()*.272,.065,0,!1,this.environment)),this.slide&&w<.206&&(this.halt(this.slide,.084),this.slide=null),!M&&f.brake>.29&&d>5.6&&!this.stopping&&(this.stopping=!0,this.halt(this.braking),this.braking=this.voice("Braking",.343+p*.215,1.157-.213*p,.018,0,!1,this.environment)),(M||f.brake<.152||d<2)&&(this.stopping&&this.halt(this.braking,.083),this.stopping=!1,this.braking=null))}};var{PI:Ha,abs:I4,cos:od,sin:ad,min:X0,max:L4,round:P4,hypot:N4}=Math,Va=Ha*2,Q0="#0b1321",ld="#fafcf4",Eh="#d8ff32",cd="#43eed5",br=(s,t,e,i,n,r,o,a)=>{s.beginPath(),s.arc(t,e,i,n,r),s.strokeStyle=o,s.lineWidth=a,s.stroke()};function Y0(s,t,e,i,n){s.save(),s.translate(t,e),s.scale(i,i),s.fillStyle=n,s.strokeStyle=Q0,s.lineWidth=1.65,s.beginPath(),s.moveTo(0,-11),s.lineTo(8,7),s.lineTo(0,4),s.lineTo(-8,7),s.closePath(),s.fill(),s.stroke(),s.restore()}var Ch=class{constructor(t,e,i){this.course=t,this.m=e.getContext("2d"),this.d=i.getContext("2d"),this.timer=0,this.paths=[],this.wet=[];for(let c of t.roads){let h=[];for(let u=0;u<c.N;u+=32){let f=new Path2D,d=c.get(u),p=c.get(X0(c.N,u+16));f.moveTo(d.x,d.z);for(let x=2;x<=32;x+=2){let g=c.get(u+x);if(f.lineTo(g.x,g.z),u+x>=c.N)break}h.push({x:p.x,z:p.z,path:f})}this.paths.push(h);for(let u of c.wetZones){let{from:f,to:d}=u,p=new Path2D,x=c.sample(f+4),g=c.sample((f+d)*.5);p.moveTo(x.x,x.z);for(let m=f+8;m<d-4;m+=4){let y=c.sample(m);p.lineTo(y.x,y.z)}this.wet.push({path:p,x:g.x,z:g.z,r:(d-f)*.5,width:c.id?2.68:3.9})}}this.background=document.createElement("canvas"),this.background.width=i.width,this.background.height=i.height;let n=this.background.getContext("2d");n.scale(2,2),n.translate(137.5,135);let r=n.createRadialGradient(0,0,25,0,0,130);r.addColorStop(0,"#060e1bac"),r.addColorStop(.67,"#08111a86"),r.addColorStop(.82,"#07102271"),r.addColorStop(1,"#070f1900"),n.fillStyle=r,n.fillRect(-137,-135,275,270);let o=this.from=Ha*.815,a=this.span=Ha*1.371;br(n,0,0,103,o,o+a,"#0a121e6e",13),br(n,0,0,103,o,o+a,"#dde3ea6f",9),br(n,0,0,111,o+a*.849,o+a,"#ff583b",3);for(let c=0;c<51;c++){let l=o+a*c/50,h=c%5===0?8:3,u=95;n.strokeStyle=c>=43?"#ff603e":c%5===0?ld:"#b8c3d1",n.lineWidth=c%5===0?2:1,n.beginPath(),n.moveTo(od(l)*u,ad(l)*u),n.lineTo(od(l)*(u-h),ad(l)*(u-h)),n.stroke()}}dial(t,e){let i=this.d;i.clearRect(0,0,550,540),i.drawImage(this.background,0,0),i.save(),i.scale(2,2),i.translate(137.5,135);let n=this.from,r=this.span*.856,o=this.span*we(e);br(i,0,0,103,n,n+X0(r,o),t.boost?cd:ld,9),o>r&&br(i,0,0,103,n+r,n+o,"#ff532f",9);let a=n+o;i.rotate(a),i.fillStyle=o>r?"#ff532f":Eh,i.fillRect(85,-2,27,4),i.restore()}minimap(t){let e=this.m,i=t.player;e.clearRect(0,0,448,448),e.save(),e.scale(2,2),e.translate(112,112),e.beginPath(),e.arc(0,0,109,0,Va),e.clip();let n=e.createRadialGradient(0,22,21,0,0,118);n.addColorStop(0,"#0a121ec3"),n.addColorStop(.78,"#0a1423ac"),n.addColorStop(1,"#05101c73"),e.fillStyle=n,e.fillRect(-112,-112,224,224);let r=30,o=Q(.718,.438,K(10,79,i.v)),a=ad(i.dir),c=od(i.dir),l=(d,p)=>[((d-i.x)*c+(p-i.z)*a)*o,((p-i.z)*c-(d-i.x)*a)*o+r];e.save(),e.translate(0,r),e.rotate(-i.dir),e.scale(o,o),e.translate(-i.x,-i.z);let h=(162/o+48)**2;e.lineJoin="round",e.lineCap="round";let u=this.paths.map(d=>d.filter(p=>(p.x-i.x)**2+(p.z-i.z)**2<h));for(let d of[0,1])for(let p=0;p<u.length;p++){e.strokeStyle=d?p===0?"#ecf0f2":cd:"#070e19",e.lineWidth=((d?7.75:11.3)-(p===0?0:2))/o;for(let x of u[p])e.stroke(x.path)}e.strokeStyle="#137dd4";for(let d of this.wet)(d.x-i.x)**2+(d.z-i.z)**2>(160/o+d.r)**2||(e.lineWidth=d.width/o,e.stroke(d.path));for(let d of this.course.roads)for(let p of d.gaps||[]){let x=d.list[p.first];if((x.x-i.x)**2+(x.z-i.z)**2>h)continue;let g=(m,y,A,_)=>{e.beginPath(),e.strokeStyle=A,e.lineWidth=_/o;for(let M=m;M<y;M+=3){let b=d.sample(M);e.lineTo(b.x,b.z)}e.stroke()};g(p.padStart,p.padEnd,"#2dffcc",4),g(p.lip,p.end,"#ffad27",8)}let f=this.course.main.list[0];for(let d of this.course.roads)for(let p of d.crests||[]){let x=d.list[p.first];if(!((x.x-i.x)**2+(x.z-i.z)**2>h)){e.beginPath(),e.lineWidth=5/o,e.strokeStyle="#ff6143";for(let g=p.start;g<=p.lip;g+=2){let m=d.sample(g);e.lineTo(m.x,m.z)}e.stroke()}}for(let d of fs){let p=this.course.main.sample(d.s,d.x);(p.x-i.x)**2+(p.z-i.z)**2>h||(e.fillStyle=Eh,e.beginPath(),e.arc(p.x,p.z,3/o,0,Va),e.fill())}e.save(),e.translate(f.x,f.z),e.rotate(f.yaw),e.scale(1/o,1/o);for(let d=0;d<6;d++)for(let p=0;p<2;p++)e.fillStyle=(d+p)%2?Q0:ld,e.fillRect((d-3)*3.8,p*3.8-3.8,3.83,3.83);e.restore(),e.restore();for(let d of t.grid){if(d.isPlayer||d.finish)continue;let[p,x]=l(d.x,d.z);if(d.remoteDriver){e.save(),e.translate(p,x),e.rotate(d.yaw-i.dir),Y0(e,0,0,1.06,cd),e.restore();continue}e.beginPath(),e.arc(p,x,5.16,0,Va),e.fillStyle=d.spec.hud,e.strokeStyle="#09101c",e.lineWidth=1.64,e.fill(),e.stroke()}e.save(),e.translate(0,r),e.rotate(i.yaw-i.dir),Y0(e,0,0,1.23,Eh),e.restore(),br(e,0,0,108,0,Va,"#e7eef43b",1.45),br(e,0,0,107,-Ha*.5,-Ha*.5+Va*(i.entered?i.s/this.course.L:.001),Eh,2.68),e.restore()}update(t,e,i){this.timer-=e,this.dial(t.player,i),(this.timer<=0||!e)&&(this.timer=.044,this.minimap(t))}};var aA={sound:"M3 9h4l5-5v16l-5-5H3z M16 8q3.7 4 0 8m3-11q6.1 7 0 14",mute:"M3 9h4l5-5v16l-5-5H3z M16 9l6 6m0-6-6 6",settings:"M10 2h4l.7 2.5 2 .98L19.4 5l2 3.6-1.76 1.9v3l1.76 2-2 3.5-2.75-.5-1.95 1.1L14 22h-4l-.7-2.4-2-1.1-2.7.5-2-3.5 1.8-2v-3L2.6 8.6 4.7 5l2.6.48 2-.98z M15.4 12a3.4 3.4 0 1 1-6.8 0 3.4 3.4 0 1 1 6.8 0",controls:"M7.3 5.1h9.4c2 0 3.2 1.2 3.7 3.2l2 8.4c.61 3.4-2.02 4.2-4.32 1.8L15.5 16h-7l-2.62 2.5c-2.4 2.25-4.88 1.4-4.19-1.9l1.9-8.3q.7-3.2 3.71-3.2 M5.7 10.7h4.4M7.9 8.5v4.4M15 11.6h.15M17.7 9.1h.15",full:"M3 9V3h6 M15 3h6v6 M21 15v6h-6M9 21H3v-6",flag:"M4 22V3M4 4c5-4.1 10 3.7 16 0v11c-6 3.7-11-4.1-16 0 M4 9c5-4.1 10 3.7 16 0 M10 4v11m5-10v10",level:"M3 19v-4h3v4zm7 0v-9h3v9zm7 0V5h3v14z",down:"M6 9l6 6 6-6",left:"M15.5 4 7.5 12l8 8",right:"M8.5 4l8 8-8 8",fast:"M3 4l8 8-8 8M13 4l8 8-8 8",check:"M3 12l6 6L21 5",tach:"M3.5 18a10 10 0 1 1 17 0H3.5zM12 14l5-6",camera:"M2 7.7h5L9 4h6l2 3.7h5v12H2zM16 13a4 4 0 1 1-8 0 4 4 0 1 1 8 0",orbit:"M18 7.2c6 2.2 6 7.4 0 9.6-6.4 2.4-16 .6-16-4.8 0-2.8 4.1-5.8 10.8-5.8m-2.6-3 3.1 3-3.1 3",back:"M9 4l-7 7 7 7M2 11h12q7 0 7 9",pause:"M7 4h2v16H7zm8 0h2v16h-2z",pin:"M12 22C9 18 4 14 4 9a8 8 0 1 1 16 0c0 5-5 9-8 13zM15 9a3 3 0 1 1-6 0 3 3 0 1 1 6 0",bolt:"M13 1 4 14h7l-1 9 10-14h-7z",turn:"M6 21v-9q0-4 4-4h10M14 2l6 6-6 6",slight:"M6 21v-5l13-13M9.8 3H19v9",hairpin:"M4 21V9a7 7 0 0 1 14 0v11M12.5 14l5.5 6 5-6",warn:"M12 3 1 21h22L12 3zM12 10v4m0 3v.15",brake:"M4 3h16v18H4zM9 8v8m6-8v8",close:"M5 5l14 14M19 5 5 19",restart:"M3 4v6h6M3 10a9.3 9.3 0 1 1 1.1 7"};function hd(s){let t=["fast","turn","hairpin","left","right","slight"].includes(s)?2.92:1.84;return'<svg viewBox="0 0 24 24" aria-hidden="true" fill="'+(s==="bolt"||s==="pause"?"currentColor":"none")+'" stroke="currentColor" stroke-width="'+t+'" stroke-linecap="round" stroke-linejoin="round"><path d="'+aA[s]+'"/></svg>'}function Z0(){for(let s of document.querySelectorAll("[data-icon]"))s.innerHTML=hd(s.dataset.icon)}var{min:ud,max:j0,round:fd,abs:Ga,ceil:Y4,sqrt:Q4}=Math,Yt=s=>document.getElementById(s),pe=(s,t)=>{let e=Yt(s);e.textContent!==String(t)&&(e.textContent=t)},J0=s=>String(s).padStart(2,"0"),K0=s=>s.name+" "+s.badge,_n=(s,t=0)=>Number(s).toFixed(t),lA=["Assisted steering and braking. Slower rivals.","Light steering assist. You control the brakes.","Minimal assist. Rivals take more risks."],Dh=class{constructor(t,e,i){this.race=t,this.p=e,this.audio=i,this.course=t.course,this.game=Yt("game"),Z0(),this.gauges=new Ch(this.course,Yt("map"),Yt("dial")),Yt("choices").innerHTML=xi.map(n=>'<button class="choice" data-act="preview" data-id="'+n.id+'" style="--tint:'+n.hud+'"><i></i><span><b>'+n.name+" </b>"+n.badge+"</span></button>").join(""),this.settings(),this.reset()}bindings(t=this.input){if(!t)return;this.input=t;let e=t.device==="pad",i=o=>t.label(o),n=(o,a)=>{document.querySelector(o+" kbd").textContent=a};n("#launch [data-act=start]",e?"A":i("gas")),n("#launch [data-act=garage]",e?"Y":"G"),n("#online-btn",e?"X":"O"),Yt("online-btn").querySelector("kbd").hidden=!e&&["gas","sound","full"].some(o=>t.config.keys[o].includes("KeyO")),n("#boost-label",i("nitro")),n("#wrong",i("reset")),n("#pause-recover",i("reset")),n("#skip-film",e?"A":i("skip")),n("[data-act=again].primary",e?"A":"R");let r=this.game.classList.contains("duel")?"Race menu":"Pause";Yt("pause-btn").title=r+" (Esc / "+i("pause")+")",Yt("pause-btn").setAttribute("aria-label",r),Yt("sound-button").title=(this.p.mute?"Unmute":"Mute")+" ("+i("sound")+")",document.querySelector(".full").title="Full screen ("+i("full")+")",document.querySelector("#top [data-act=controls]").title=e?"Controls (View)":"Controls (H)"}setPhase(t){this.game.dataset.phase=t,this.game.classList.remove("boost","photo"),Yt("flash").style.opacity=0,Yt("toast").hidden=!0}padNotice(){Yt("pad-loss").hidden=!this.input?.lostPad}modal(t){!t&&this.input&&(this.input.lostPad=!1),this.padNotice(),Yt("modal").hidden=!t,Yt("modal").classList.toggle("editing",t==="controls");for(let e of["pause","settings","controls","online"])Yt(e).hidden=e!==t;t&&(Yt("panel").scrollTop=0);for(let e of["gate","top","garage","result","hud","flag"])Yt(e).inert=!!t;if(t==="pause"){let e=this.race.player,i=e.track.path?this.course.roads[e.track.path].name:this.course.getZone(e.s);pe("pause-info",i+"   /   Lap "+e.lap+" of 3   /   "+Fn(this.race.time)),Yt("pause-recover").disabled=e.blink>0}t==="settings"&&this.settings()}settings(){let t=this.p,e=this.game.dataset.phase==="race";Yt("difficulty-option").disabled=e,pe("difficulty-hint",e?"Difficulty can be changed on the grid.":lA[t.level]),pe("level",En[t.level]),pe("difficulty",En[t.level]),pe("quality",["Performance","Balanced","High"][t.quality]),pe("motion",t.motion?"On":"Off"),pe("voice",t.voice?"On":"Off"),pe("ghost-mode",["Off","Car + delta","Delta only"][t.ghost]),Yt("ghost-note").hidden=!t.ghost,Yt("film-option").disabled=!t.motion,pe("film-mode",t.motion&&t.broadcast?"Broadcast":"Tracking"),pe("unit",t.miles?"MPH":"KM/H"),pe("units",t.miles?"MPH":"KM/H"),pe("distance",_n(this.course.L*(t.miles?621371e-9:.001),2)+(t.miles?" MI":" KM"));for(let i of["music","sfx"])Yt(i).value=t[i],pe(i+"-value",t[i]);Yt("sound-button").innerHTML="<i>"+hd(t.mute?"mute":"sound")+"</i>",this.bindings(),this.game.classList.toggle("reduced",!t.motion)}speed(t){return fd(Ga(t)*(this.p.miles?2.23694:3.6))}velocity(t){return this.speed(t)+(this.p.miles?" MPH":" KM/H")}range(t){let e=j0(0,t);return this.p.miles?fd(e*3.28084)+" FT":fd(e)+" M"}preview(t){let e=xi[t];this.game.style.setProperty("--car",e.hud),pe("race-no",J0(e.number)),pe("race-car",K0(e)),pe("model-index",J0(t+1)),Yt("model-name").innerHTML=e.name+" <b>"+e.badge+"</b>",pe("model-detail",e.layout+"   \u2022   "+e.drive),pe("power",e.hp),pe("weight",e.mass.toLocaleString("en-US"));let i=[["Top speed",this.velocity(e.max),e.max/100],["Acceleration",_n(e.accel,1)+" m/s\xB2",e.accel/13],["Grip",_n(e.grip/9.81,2)+" g",e.grip/21]];Yt("metrics").innerHTML=i.map(([n,r,o])=>'<div class="metric"><div><span>'+n+"</span><b>"+r+'</b></div><span><b style="width:'+_n(o*100,2)+'%"></b></span></div>').join("");for(let n of Yt("choices").children){let r=+n.dataset.id===t;n.classList.toggle("selected",r),n.setAttribute("aria-pressed",r)}}reset(){this.preview(this.race.selected),this.showUntil=0,this.driftDistance=0,this.clearAt=0,this.impact=0,Yt("banner").hidden=Yt("wrong").hidden=!0,Yt("racers").innerHTML=this.race.grid.map(t=>'<div class="driver '+(t.isPlayer?"me":"")+'" style="--tint:'+t.spec.hud+'"><em></em><i></i>'+t.name+"<small></small></div>").join(""),this.rows=Array.from(Yt("racers").children),pe("bonus",""),this.preferred=0,this.best=1/0,this.list()}toast(t,e=1350){clearTimeout(this.message);let i=Yt("toast");i.textContent=t,i.hidden=!1,this.message=setTimeout(()=>{i.hidden=!0},e)}announce(t,e,i=2.39){pe("banner-text",t),pe("banner-detail",e),Yt("banner").hidden=!1,this.showUntil=this.race.time+i}event(t){if(!t.car.isPlayer&&!t.other?.isPlayer)return;let e=this.race.player;switch(t.type){case"wall":case"contact":this.impact=we(.091+t.strength*.0157);break;case"cut":this.announce(t.name,"Shortcut",1.53);break;case"ring":this.announce("Air ring",t.strength>0?"Nitro  +"+Math.round(t.strength*100)+"%":"Nitro full",1.05);break;case"charge":this.announce(t.side?"Perfect line":"Charge gate",t.strength>0?"Nitro  +"+Math.round(t.strength*100)+"%":"Nitro full",.93);break;case"recover":this.announce("Back on track","Recovery",1.12);break;case"lap":{let i=ud(this.personal,this.best),n=Number.isFinite(i)?t.split-i:null,r=n===null?"":n<0?"   \u2022   PB  \u2212"+_n(-n,3)+" s":"   \u2022   +"+_n(n,3)+" s";this.announce(t.lap===3?"Final lap":"Lap 2 / 3",Fn(t.split)+r,2.876),this.best=ud(this.best,t.split);break}case"pass":t.rank===1&&t.time>8&&this.showUntil<t.time&&this.announce("In the lead","P1   /   5",1.475);break}}list(){let t=this.race.player;for(let e of this.race.grid){let i=this.rows[e.idx],n=e.position;+i.dataset.rank!==n&&(i.style.transform="translateY("+(n-1)*1.684+"rem)",i.dataset.rank=n,i.firstElementChild.textContent=n);let r=e.total-t.total,o=e.isPlayer?"":e.finish?"FIN":this.race.go?(r>=0?"+":"\u2212")+this.range(Ga(r)).replace(" ",""):"";i.lastElementChild.textContent!==o&&(i.lastElementChild.textContent=o)}}update(t,e){let i=this.race,n=i.player,r=i.time,o=t.phase==="race";this.impact>0&&(this.impact=j0(0,this.impact-e*1.18),Yt("flash").style.opacity=this.impact),r>=this.showUntil&&(Yt("banner").hidden=!0);let a=n.rpm;if(this.gauges.update(i,e,a),Yt("gas-held").hidden=!this.input?.latched,pe("speed",this.speed(n.v)),pe("gear",n.v<-.21?"R":n.gear),Yt("gear").classList.toggle("rev",a>.923),pe("lap",n.lap),pe("rank",n.position),pe("lap-time",Fn(r-n.lapStart)),pe("best-time",Fn(this.best)),pe("district",n.track.path?this.course.roads[n.track.path].name:this.course.getZone(n.s)),Yt("nitrous").style.transform="scaleX("+_n(n.nitro,3)+")",this.game.classList.toggle("boost",n.boost),this.preferred-=e,this.preferred<=0||e===0){this.list(),Yt("wrong").hidden=n.wrong<.746,this.preferred=.074;let p=o&&t.ghost&&r>1.3?i.ghost?.delta(i):null,x=Yt("pace-delta");x.hidden=!Number.isFinite(p),x.hidden||(x.querySelector("b").textContent=(p<-.005?"\u2212":"+")+_n(Ga(p),2)+" s",x.classList.toggle("ahead",p<0))}let c="";Ga(n.slip)>.169&&n.v>6&&(r>this.clearAt&&(this.driftDistance=0),this.driftDistance+=n.v*e,this.clearAt=r+.64),n.boost?c="Nitro":this.clearAt>r&&this.driftDistance>2?c="Drift   +"+this.range(this.driftDistance):n.draft>.37&&(c="Slipstream");let l=this.course.roads[n.track.path],h=n.track.s,u=Li(l,h),f=this.course.cuts.find(p=>p.gap),d=On(l,h);if(n.flight)c=n.flight.fall?"Missed jump":u?.vault?this.range(Math.max(0,h-u.lip))+"  /  "+this.range(u.end-u.lip)+"   \u2022   "+_n(n.flight.age,2)+" s":_n(n.flight.age,2)+" s   \u2022   Airtime";else if(n.landing)c=n.landing.clean?"Clean landing   +14% nitro":"Landed";else if(d&&h<d.lip&&n.v>0)c=d.name+"   \u2022   "+this.range(d.lip-h);else if(u&&h<u.lip&&n.v>0){let p=h>=u.padStart&&h<=u.padEnd&&Ga(n.track.lat)<=u.padWidth,x=this.velocity(u.advice/3.6);c=u.vault?u.name+"   \u2022   "+this.range(u.end-u.lip)+" jump   /   "+x+"+":p&&n.boost?"Boost strip   \xBB   "+x+"+":"Jump   "+this.range(u.lip-h)+"   \u2022   "+x+"+"}else f&&!l.id&&h>f.start-185&&h<f.start+16&&(c="Skyline Run   \u2022   Shortcut  \u2197");pe("bonus",c)}finish(t,e){let i=this.race,n=i.player;pe("final-mode",En[i.level]),pe("final-time",Fn(n.finish)),pe("result-title",["","1st place","2nd place","3rd place","4th place","5th place"][n.position]),Yt("record").hidden=!t,pe("flag-title",n.position===1?"Victory":Yt("result-title").textContent),pe("flag-time",Fn(n.finish)+(t?"   \u2022   Personal best":"")),pe("record",Number.isFinite(e)?"PB   \u2212"+_n(e-n.finish,3)+" s":"Personal best"),this.atLine=0,pe("flag-place","Porto Lume"),pe("final-place","Porto Lume"),this.margin(),this.lastOrder="",this.classify();let{laps:r,stats:o}=i.result;Yt("splits").innerHTML=r.map((a,c)=>'<div class="'+(a===ud(...r)?"fast":"")+'">Lap 0'+(c+1)+"<b>"+Fn(a)+"</b></div>").join(""),pe("final-stats",this.velocity(o.speed)+" top   \u2022   "+this.range(o.drift)+" drift   \u2022   "+o.cuts+" shortcuts")}margin(){let t=this.race,e=t.winOrder;if(this.atLine===e.length||(this.atLine=e.length,t.player.position>2||e.length<2))return;let n=e[1].finish-e[0].finish;if(n>.5)return;let o="Photo finish   \u2022   "+(n<.001?"< 0.001":_n(n,3))+" s";pe("flag-place",o),pe("final-place",o)}classify(){let t=this.race,e=t.order.map(i=>i.idx).join();if(e===this.lastOrder){if(this.boardFinal)return;for(let i of t.order){let n=Yt("classification").children[i.position-1].lastElementChild,r=i.finish?Fn(i.finish):"\u2212"+this.range(this.course.L*3-i.total);n.textContent!==r&&(n.textContent=r)}this.boardFinal=t.winOrder.length===5;return}this.lastOrder=e,this.boardFinal=t.winOrder.length===5,Yt("classification").innerHTML=t.order.map(i=>{let n=i.finish?Fn(i.finish):"\u2212"+this.range(this.course.L*3-i.total);return'<div class="'+(i.isPlayer?"me":"")+'"><em>'+i.position+'</em><i style="--tint:'+i.spec.hud+'"></i><b>'+i.name+"</b><small>"+K0(i.spec)+"</small><span>"+n+"</span></div>"}).join("")}};var $0="ABCDEFGHJKLMNPQRSTUVWXYZ23456789";function Sr(s=10){return Array.from(crypto.getRandomValues(new Uint8Array(s)),t=>$0[t&31]).join("")}function Ph(s){let t=String(s).trim().split("#race=").at(-1).toUpperCase().replace(/[\s-]/g,"");return t.length===10&&[...t].every(e=>$0.includes(e))?t:""}var wo=8,Ih="bw-tide-v"+wo+"-",cA=Ih+"quick",hA="wss://0.peerjs.com/peerjs?key=peerjs",uA=new RegExp("^"+Ih+"g-[A-Z2-9]{16}$"),Rh="Unable to reach the race service. Check your connection and try again.",Lh=class{constructor(t,e,i,n,r){this.mode=t,this.id=e,this.onStatus=i,this.onPair=n,this.onFail=r,this.target=t==="quick"?cA:Ih+"p-"+e,this.retries=0,this.closed=!1,this.pending=[],this.searchUntil=0}open(t=this.mode!=="join"){if(this.closed)return;if(!globalThis.RTCPeerConnection||!globalThis.WebSocket)return this.fail("This browser does not support online racing.");if(this.searchUntil||(this.searchUntil=performance.now()+3e5),performance.now()>=this.searchUntil)return this.fail("Search expired. Try again.");this.host=t,this.stopSignal(),this.remote=t?"":this.target;let e=t?this.target:Ih+"g-"+Sr(16);this.onStatus(this.mode==="quick"?"Looking for a driver\u2026":t?"Creating your room\u2026":"Joining room\u2026"),this.timeout(13e3,Rh);let i;try{let n=hA;this.local=!1,i=this.ws=new WebSocket(n+"&id="+e+"&token="+Sr(22)+"&version=1.5.5")}catch{return this.fail(Rh)}i.onmessage=n=>{if(this.ws!==i||this.closed||typeof n.data!="string"||n.data.length>32768)return;let r;try{r=JSON.parse(n.data)}catch{return}this.receive(r,i).catch(()=>{this.ws===i&&this.fail("Could not connect the two browsers. Try a different network.")})},i.onclose=n=>{this.ws===i&&!this.linked&&this.fail(n.code===1008?"The race service declined this connection. Try later or return to solo.":Rh)},i.onerror=()=>{this.ws===i&&this.fail(Rh)}}timeout(t,e){clearTimeout(this.timer),this.timer=setTimeout(()=>this.fail(e),t)}signal(t,e){this.ws?.readyState===1&&(this.ws.send(JSON.stringify(t==="HEARTBEAT"?{type:t}:{type:t,dst:this.remote,payload:e})),(t==="OFFER"||t==="ANSWER")&&this.afterDescription())}async receive(t,e){if(!t||this.closed||this.linked)return;let{type:i,src:n,payload:r}=t;if(i==="ID-TAKEN"&&this.host&&this.mode==="quick"){this.open(!1);return}if(i==="ID-TAKEN"||i==="ERROR"||i==="INVALID-KEY")return this.fail("Room unavailable. Try again.");if(i==="OPEN"){if(clearInterval(this.beat),this.beat=setInterval(()=>this.signal("HEARTBEAT"),5e3),this.host){this.acceptAfter=performance.now()+(this.mode==="quick"?210:0),this.timeout(this.searchUntil-performance.now(),"Search expired. Try again."),this.onStatus(this.mode==="quick"?"Looking for a driver\u2026":"Room open. Share the code with a friend.",!0);return}if(this.mode==="quick"&&(await new Promise(c=>setTimeout(c,360+Math.random()*150)),this.ws!==e||this.closed))return;this.connectionId="dc_"+Sr(16).toLowerCase();let o=this.makeConnection();this.channel(o.createDataChannel("breakwater",{ordered:!0}));let a=await o.createOffer();if(await o.setLocalDescription(a),this.ws!==e)return;this.signal("OFFER",{sdp:a,type:"data",connectionId:this.connectionId,label:"breakwater",reliable:!0,serialization:"raw"}),this.mode==="quick"&&(this.offerTimer=setTimeout(()=>{this.ws===e&&!this.closed&&!this.linked&&!o.remoteDescription&&this.retry()},2300));return}if(i==="EXPIRE"||i==="LEAVE"&&n===this.remote){if(i==="LEAVE"&&this.pc?.remoteDescription)return;if(this.mode==="quick"){this.retry();return}return this.fail("Room closed or not found. Check the code and try again.")}if(i==="OFFER"&&this.host&&!this.remote&&performance.now()>=this.acceptAfter&&uA.test(n)&&r?.sdp?.type==="offer"){if(typeof r.connectionId!="string"||!/^dc_[a-z0-9]{16}$/.test(r.connectionId))return;this.remote=n,this.connectionId=r.connectionId;let o=this.makeConnection();o.ondatachannel=c=>{this.pc===o?this.channel(c.channel):c.channel.close()},await o.setRemoteDescription(r.sdp);let a=await o.createAnswer();if(await o.setLocalDescription(a),this.ws!==e)return;this.signal("ANSWER",{sdp:a,type:"data",connectionId:this.connectionId})}else{if(!this.pc||n!==this.remote||r?.connectionId!==this.connectionId)return;i==="ANSWER"&&!this.host&&r?.sdp?.type==="answer"?(clearTimeout(this.offerTimer),await this.pc.setRemoteDescription(r.sdp)):i==="CANDIDATE"&&r?.candidate&&this.pending.length<64&&this.pending.push(r.candidate)}if(this.ws===e&&this.pc?.remoteDescription)for(let o of this.pending.splice(0))await this.pc.addIceCandidate(o)}makeConnection(){this.mode==="quick"&&this.host&&this.retries<4?(clearTimeout(this.timer),this.timer=setTimeout(()=>this.retry(),8200)):this.timeout(18500,"No direct connection. Try a different network."),this.onStatus("Connecting drivers\u2026");let t=this.pc=new RTCPeerConnection({iceServers:this.local?[]:[{urls:"stun:stun.l.google.com:19302"}]}),e=[];return t.onicecandidate=({candidate:i})=>{if(!(!i||this.pc!==t)){if(!this.sentDescription){e.push(i);return}this.signal("CANDIDATE",{candidate:i,type:"data",connectionId:this.connectionId})}},this.afterDescription=()=>{this.sentDescription=!0;for(let i of e.splice(0))t.onicecandidate({candidate:i})},t.onconnectionstatechange=()=>{this.pc===t&&["failed","closed"].includes(t.connectionState)&&this.interrupted()},t}channel(t){if(this.closed||this.ch||t.label!=="breakwater"){t.close();return}this.ch=t,t.binaryType="arraybuffer",t.onopen=()=>{this.closed||this.ch!==t||(clearTimeout(this.timer),this.linked=!0,this.stopSignal(),this.onPair(this.host,t))},t.onclose=t.onerror=()=>{this.ch===t&&this.interrupted()}}interrupted(){this.mode==="quick"&&!this.closed&&!this.linked&&this.retries<4?this.retry():this.fail(this.linked?"The other driver disconnected. You can start another race.":"Direct connection failed. Try a hosted private room.")}stopSignal(){clearInterval(this.beat),clearTimeout(this.offerTimer);let t=this.ws;this.ws=null,t&&(t.onmessage=t.onopen=t.onclose=t.onerror=null,t.close())}release(){this.stopSignal(),clearTimeout(this.timer);let t=this.pc,e=this.ch;this.pc=this.ch=null,e&&(e.onopen=e.onmessage=e.onclose=e.onerror=null,e.close()),t?.close(),this.pending=[],this.sentDescription=!1,this.afterDescription=null}retry(){this.release(),this.retries++,this.onStatus("Looking for the next available driver\u2026"),this.timer=setTimeout(()=>this.open(!0),180+Math.random()*Math.min(1200,300*this.retries))}fail(t){this.closed||(this.close(),this.onFail(t))}close(){this.closed=!0,this.release()}};var Gs=()=>performance.now(),dd="Private server unavailable. Check your connection or try the latest game link.",fA=new Set(["input","events","ping"]),Nh=class{constructor(t,e,i,n,r){Object.assign(this,{mode:t,id:e,onStatus:i,onPair:n,onFail:r}),this.token=Sr(28),this.host=t==="host",this.outbox=new Map,this.seq=0,this.received=0,this.attempt=0;let o=this;this.ch={readyState:"connecting",get bufferedAmount(){return o.ws?.bufferedAmount||0},send:a=>this.send(a)}}open(){if(!globalThis.WebSocket)return this.fail("This browser does not support private racing.");this.expires=Gs()+3e5,this.deadline=Gs()+18e3,this.onStatus(this.host?"Creating your room\u2026":"Joining room\u2026"),this.watch=setInterval(()=>this.check(),500),this.dial()}dial(){if(this.closed)return;let t=new URL("/api/race",location.origin);t.protocol=t.protocol==="https:"?"wss:":"ws:";let e;try{e=this.ws=new WebSocket(t.href)}catch{return this.fail(dd)}e.binaryType="arraybuffer",this.last=Gs(),this.registered=!1,e.onopen=()=>{this.ws===e&&e.send(JSON.stringify({op:"enter",v:wo,side:this.mode,room:this.id,token:this.token}))},e.onmessage=i=>{if(!(this.ws!==e||this.closed)){this.last=Gs();try{this.handle(i.data)}catch{this.fail("Room could not sync. Open the same game link on both devices.")}}},e.onerror=()=>{},e.onclose=()=>{this.ws===e&&this.retry()}}check(){let t=Gs();if(!this.peer&&this.host&&t>=this.expires)return this.fail("Invite expired. Create a new room.");if(this.deadline&&t>=this.deadline)return this.fail(this.peer?"Could not reconnect to the race. Create a new room.":this.foundService&&!this.host?"Room not found. Check the code and keep the host\u2019s room open.":dd);if(this.ws){if(t-this.last>(this.registered?10500:6e3))return this.retry();!this.host&&!this.connected&&this.registered&&t-this.probing>1750&&this.retry()}}retry(){this.closed||(this.detach(!1),this.pause(),clearTimeout(this.timer),this.timer=setTimeout(()=>this.dial(),Math.min(1600,220*2**Math.min(3,this.attempt++))+Math.random()*180))}pause(){this.connected=!1,this.reconnecting=!0,this.probing=Gs(),this.deadline||(this.deadline=Gs()+17500),this.onStatus(this.peer?"Reconnecting\u2026":this.host?"Restoring private room\u2026":"Finding your friend\u2019s room\u2026")}handle(t){if(t instanceof ArrayBuffer){this.connected&&this.ch.onmessage({data:t});return}let e=JSON.parse(t);if(!Array.isArray(e)){if(e.op==="error")return this.fail({busy:"Room already has two drivers.",version:"Open the same updated game link on both devices.",invalid:"Invalid room code.",expired:"Room expired. Create a new invite."}[e.reason]||dd);if(e.op==="tick")return;if(e.op==="waiting"){this.sparse=e.sparse===1,this.registered=this.foundService=!0,this.probing=Gs(),this.host&&!this.peer&&(this.attempt=0,this.deadline=0,this.reconnecting=!1,this.onStatus("Room open. Send the code or invite link.",!0));return}if(e.op==="left")return this.fail("The other driver left the room.");if(e.op==="pause"){this.pause();return}if(e.op!=="pair"||typeof e.peer!="string")throw Error();if(this.peer&&this.peer!==e.peer)return this.fail("Your friend left. Create a new room.");let i=!this.peer;if(this.peer=e.peer,this.connected=!0,this.reconnecting=!1,this.deadline=0,this.attempt=0,i)this.ch.readyState="open",this.onStatus("Drivers connected."),this.onPair(this.host,this.ch);else{for(let n of this.outbox.values())this.raw(n);this.onStatus("Connected.")}return}if(this.connected){if(e[0]==="ack"){this.outbox.delete(e[1]);return}if(e[0]==="seq"){if(!Number.isSafeInteger(e[1])||e[1]>this.received+1)throw Error();if(this.raw(JSON.stringify(["ack",e[1]])),e[1]<=this.received)return;this.received=e[1],t=JSON.stringify(e[2])}this.ch.onmessage({data:t})}}raw(t){this.connected&&this.ws?.readyState===1&&this.ws.send(t)}send(t){if(!this.closed){if(typeof t=="string"){let e=JSON.parse(t);if(!fA.has(e[0])){if(this.outbox.size>=64)throw Error("Too many pending changes");t=JSON.stringify(["seq",++this.seq,e]),this.outbox.set(this.seq,t)}}this.raw(t)}}detach(t){let e=this.ws;this.ws=null,e&&(e.onmessage=e.onopen=e.onclose=e.onerror=null,t&&e.readyState===1&&e.send('{"op":"leave"}'),e.close())}fail(t){this.closed||(this.close(),this.onFail(t))}close(){this.closed||(this.closed=!0,this.ch.readyState="closed",this.ch.onmessage=null,clearTimeout(this.timer),clearInterval(this.watch),this.detach(!0),this.outbox.clear())}};var Oh=(s,t)=>t<.886&&!s.stop&&!s.drift&&s.gas!==1?{...s,gas:1}:s,Tr=["x","y","z","yaw","dir"],dA="v turn steer slip gear rpm gas brake roll pitch drift boost skid shift burn off frontLift rearLift kerb rebound track s flight landing".split(" "),Uh=36,kh=class{constructor(t){this.r=t,this.tick=0,this.acc=0,this.age=0,this.lead=0,this.history=new Array(Uh),this.error=new Float64Array(5);let e=this.sim=Object.create(t);e.grid=t.grid.slice(),e.signal=()=>{},e.player=e.grid[t.player.idx]={},e.resetCar=()=>{this.halted=!0},this.water=new Float32Array(8),this.trails=new Float32Array(4),this.stats={},this.seed()}seed(t){let e=this.sim,i=this.r.player,n=e.player;if(e.time=this.r.time,this.halted=!1,this.water.set(i.water),this.trails.set(i.trails),Object.assign(n,i,{water:this.water,trails:this.trails,stats:Object.assign(this.stats,i.stats),track:{...i.track},flight:i.flight&&{...i.flight},landing:i.landing&&{...i.landing}}),t)for(let r=0;r<Tr.length;r++)n[Tr[r]]=t[r]}drive(t){if(this.halted)return;let e=this.sim,i=Oh(t,e.time);e.time+=ai,e.drive(e.player,i,ai)}pause(){this.parked=!0,this.error.fill(0),this.age=1,this.acc=0,this.history.fill(null)}rebase(t,e,i){let n=this.sim.player,r=this.error,o=e<0,a=i||this.age>.32||this.parked||o;for(let l=0;l<Tr.length;l++)r[l]+=n[Tr[l]];this.seed(t);let c=o?0:ft(this.tick-e,0,Uh);for(let l=this.tick-c;l<this.tick;l++){let h=this.history[l%Uh];h&&this.drive(h)}for(let l=0;l<Tr.length;l++)r[l]-=n[Tr[l]],l>2&&(r[l]=Ce(r[l]));(a||Math.hypot(r[0],r[1],r[2])>11||Math.abs(r[3])>.72)&&r.fill(0),this.parked=o,this.age=0,this.targetLead=o?0:Math.min(.24,c*ai+.028)}advance(t,e){if(this.age+=t,this.lead=Fe(this.lead,this.targetLead||0,6,t),this.age>.32||this.parked)return;for(this.acc+=t;this.acc+1e-9>=ai;)this.history[this.tick++%Uh]=e,this.drive(e),this.acc-=ai;let i=this.error,n=this.sim.player,r=Math.sin(n.dir),o=-Math.cos(n.dir),a=(i[0]*r+i[2]*o)*(Math.exp(-t*4)-Math.exp(-t*10));for(let c=0;c<Tr.length;c++)i[c]*=Math.exp(-t*(c<3?10:15));i[0]+=a*r,i[2]+=a*o}render(t){let e=this.sim.player,i=this.error,n=(e.flight?.recoil??e.v)*this.acc;t.x=e.x+i[0]+Math.sin(e.dir)*n,t.y=e.y+i[1]+(e.flight?.vy||0)*this.acc,t.z=e.z+i[2]-Math.cos(e.dir)*n,t.yaw=Ce(e.yaw+i[3]),t.dir=Ce(e.dir+i[4]);for(let r of dA)t[r]=e[r]}};var bo="x y z yaw dir v turn steer slip gear rpm gas brake wet pool hydro wake lastDepth kerb frontLift rearLift drift burn roll pitch rebound nitro boost draft shift off touch wrong blink s total lap position lever skid merge cut slipTime wallSide lineSpeed lineGas lineBrake runLane entered waterBias hiss lead".split(" "),md=["speed","drift","cuts","passes","contacts","nitro","air","jumps","misses"],pd=["wall","contact","recover","cut","lever","boost","shift","lap","finish","splash","takeoff","land","lipHit","sea","pass","charge","ring"],qa="age vy grade bank speed distress direction spin".split(" "),tg="age s rate severity tilt side clean".split(" "),Xa="x y z yaw dir v slip side left right axle strength depth path s gx gz".split(" "),eg="x y z dir speed drop".split(" "),Fh=5,pA=bo.length+md.length+8+4+2+2+qa.length+Xa.length,Ya=32,gd=Ya*8+(pA*5+8)*4,ys=gd,Vh=()=>({gas:.11,stop:1,steer:0,drift:!1,nitro:!1}),Wa=(s,t,e)=>Number.isFinite(s)&&s>=t&&s<=e,ki=(s,t)=>Number.isInteger(s)&&s>=0&&s<t,Ui=s=>{if(!s)throw Error("Invalid online race data")};function ig(s,t=!1){return[s.gas||0,s.stop||0,s.steer||0,s.sensitivity??1,+!!s.nitro,+!!s.drift,+!!t]}function mA(s){return Ui(Array.isArray(s)&&s.length===7&&s.every(Number.isFinite)),{gas:ft(s[0],0,1),stop:ft(s[1],0,1),steer:ft(s[2],-1,1),sensitivity:ft(s[3],.6,1.55),nitro:s[4]===1,drift:s[5]===1,reset:s[6]===1}}function ng(s,t,e,i,n,r,o=!1){Ui(ki(i,5)&&ki(n,5)&&i!==n&&ki(r,3)&&ki(e,1e9)),s.reset(i,r,e);let a=s.grid,c=a.find(l=>l.spec.id===n);[a[1].spec,c.spec]=[c.spec,a[1].spec],s.player=a[t?0:1],s.selected=s.player.spec.id;for(let l=0;l<5;l++){let h=a[l];if(h.isPlayer=h===s.player,h.remoteDriver=l<2&&!h.isPlayer,h.name=h.isPlayer?"YOU":h.remoteDriver?"RIVAL":h.spec.driver,l>=2)continue;let u=l?2.75:-2.75,f=s.course.main.sample(-30,u);h.x=f.x,h.z=f.z,h.y=f.y,h.dir=h.yaw=f.yaw,h.total=-30,h.track=s.course.main.project(h.x,h.z,f.s),h.s=h.track.s,h.targetLane=h.waterLine=u}s.order.sort((l,h)=>h.total-l.total||l.idx-h.idx),s.order.forEach((l,h)=>l.position=h+1),o||s.launch(1)}function gA(s,t=s.frame){let e=new ArrayBuffer(gd),i=new Float64Array(e,0,Ya),n=new Float32Array(e,Ya*8),r=0,o=0;i[r++]=s.time,i[r++]=t+1;for(let l of s.grid){i[r++]=l.finish||0,i[r++]=l.lapStart;for(let g=0;g<3;g++)i[r++]=l.lapTimes[g]||0;n[o++]=l.track.path,n[o++]=l.track.s;for(let g of bo)n[o++]=Number(l[g])||0;for(let g of md)n[o++]=l.stats[g]||0;n.set(l.water,o),o+=8,n.set(l.trails,o),o+=4;let h=l.flight,u=l.landing;n[o++]=h?h.water?3:h.fall?2:1:u?4:0;let f=h||u,d=h?qa:tg;if(f)for(let g=0;g<d.length;g++)n[o+g]=f[d[g]]||0;o+=qa.length;let p=l.seaHit||l.strike,x=l.seaHit?eg:Xa;if(i[r++]=p?.time||0,n[o++]=l.seaHit?2:l.strike?1:0,p)for(let g=0;g<x.length;g++)n[o+g]=p[x[g]]||0;o+=Xa.length}let a=s.grid[1],c=a.flight;return n.set([a.revWait||0,a.stuck,a.splashDelay,a.wallCd,c?.origin||0,c?.edge||0,c?.recoil||0,c?.since||0],o),e}var zh=class{constructor(t,e=!1){e&&(this.local=new kh(t)),this.r=t,this.pose=t.grid.map(i=>bo.slice(0,Fh).map(n=>i[n])),this.velocity=t.grid.map(()=>new Float64Array(Fh)),this.clock=null,this.fresh=!1}receive(t){Ui(t instanceof ArrayBuffer&&t.byteLength===gd);let e=this.r,i=new Float64Array(t,0,Ya),n=new Float32Array(t,Ya*8);Ui(i.every(h=>Wa(h,0,1e6))&&n.every(h=>Wa(h,-1e6,1e6))&&i[0]>=e.time);let r=i[0]-e.time,o=0,a=0;e.time=i[o++],e.frame=Math.round(e.time/ai),this.ack=i[o++]-1,Ui(Number.isInteger(this.ack));let c=new Set;for(let h of e.grid){h.finish=i[o++]||null,h.lapStart=i[o++],h.lapTimes.length=0;for(let E=0;E<3;E++){let w=i[o++];w&&h.lapTimes.push(w)}let u=n[a++],f=n[a++],d=e.course.roads[u];Ui(ki(u,e.course.roads.length)&&f>=-.01&&f<=d.L+.01);let p=this.pose[h.idx],x=this.velocity[h.idx],g=h.blink,m=r>.2||Math.hypot(p[0]-n[a],p[2]-n[a+2])>22;for(let E=0;E<bo.length;E++){let w=n[a++];if(E<Fh){let v=w-p[E],T=E<3?126:3.6;r>0&&(x[E]=ft((E<3?v:Ce(v))/r,-T,T)),p[E]=w}else h[bo[E]]=w}Ui(ki(h.position-1,5)&&ki(h.lap-1,3)&&ki(h.gear,9)&&(!h.finish||h.lapTimes.length===3)),Ui(h.entered===0||h.entered===1),h.entered=!!h.entered,c.add(h.position);for(let E of md)h.stats[E]=n[a++];for(let E=0;E<8;E++)h.water[E]=n[a++];for(let E=0;E<4;E++)h.trails[E]=n[a++];let y=n[a++];Ui(ki(y,5));let A=y>0&&y<4;h.flight=A?h.flight||{}:null,h.landing=y===4?h.landing||{}:null;let _=h.flight||h.landing,M=A?qa:tg;if(_)for(let E=0;E<M.length;E++)_[M[E]]=n[a+E];A&&(h.flight.water=y===3,h.flight.fall=y>=2,h.flight.water&&x.fill(0)),a+=qa.length;let b=i[o++],S=n[a++];if(Ui(ki(S,3)&&b<=e.time+1e-4),S!==1&&(h.strike=null),S!==2&&(h.seaHit=null),S){let E=S===2?"seaHit":"strike",w=S===2?eg:Xa;if(h[E]?.time!==b){let v=h[E]={time:b};for(let T=0;T<w.length;T++)v[w[T]]=n[a+T];S===1&&Ui(ki(v.path,e.course.roads.length)&&ki(v.axle,2)&&Wa(v.strength,0,1)&&Wa(v.depth,0,1))}}a+=Xa.length,h.track=d.project(p[0],p[2],f),(m||h.blink>g+.25)&&(x.fill(0),h.isPlayer&&(this.snap=!0))}let l=e.grid[1];if(l.revWait=n[a++],l.stuck=n[a++],l.splashDelay=n[a++],l.wallCd=n[a++],l.flight&&Object.assign(l.flight,{origin:n[a],edge:n[a+1],recoil:n[a+2]||void 0,since:n[a+3]}),Ui(c.size===5),this.fresh=!0,e.order.sort((h,u)=>h.position-u.position),e.winOrder=e.order.filter(h=>h.finish),!e.complete&&e.player.finish){let h=e.player;e.complete=!0,e.result=Object.freeze({time:h.finish,position:h.position,laps:Object.freeze([...h.lapTimes]),stats:Object.freeze({...h.stats})})}}interpolate(t,e){let i=this.r.time;this.clock===null||i-this.clock>.2?this.clock=i:(this.clock+=t,this.fresh&&(this.clock+=ft((i-.028-this.clock)*.065,-t*.09,t*.09)));let n=this.local,r=this.r.player;n&&e&&!r.finish&&(this.fresh&&n.rebase(this.pose[r.idx],this.ack,this.snap),n.advance(t,e)),this.fresh=!1,this.clock=ft(this.clock,i-.085,i+.06);let o=this.clock-i+(n?.lead||0);for(let a of this.r.grid){if(a===r&&n&&e&&!a.finish&&!n.parked){n.render(a);continue}let c=this.pose[a.idx],l=this.velocity[a.idx],h=a.touch>0||a.blink>0?Math.min(.02,o):o;for(let u=0;u<Fh;u++){let f=c[u]+h*l[u];a[bo[u]]=u<3?f:Ce(f)}}}events(t){Ui(Array.isArray(t)&&t.length<=128);for(let e of t){Ui(Array.isArray(e)&&e.length===12&&e.every(A=>Wa(A,-1e6,1e6)));let[i,n,r,o,a,c,l,h,u,f,d,p]=e,x=pd[i],g=this.r,m=g.grid[n];Ui(ki(i,pd.length)&&ki(n,5)&&(r===-1||ki(r,5))&&(x!=="contact"||r!==-1));let y={type:x,car:m,other:g.grid[r],strength:o,side:a,lap:c,split:l,time:h,rank:u,station:f,speed:d,air:p};x==="splash"&&Object.assign(y,m.strike||{slip:m.slip,v:m.v,depth:m.pool}),x==="sea"&&m.seaHit&&Object.assign(y,m.seaHit),x==="cut"&&(y.name=g.course.roads[m.track.path]?.name||"Shortcut"),x==="recover"&&m.isPlayer&&(this.snap=!0),g.events.push(y)}}},Bh=class{constructor(t,e){this.r=t,this.send=e,this.remote={},this.acc=0,this.reset=!1,this.lastPass=-1/0,this.queue=[],this.ack=0,this.lastTick=-1,this.nextAt=0;let i=t.computer,n=t.drive,r=t.grid[1];t.computer=(o,a,...c)=>o===r&&!o.finish?Oh(this.remote,t.time-ai):i.call(t,o,a,...c),t.drive=(o,a,c)=>{if(o!==r||o.finish)return n.call(t,o,a,c);o.isPlayer=!0;try{return n.call(t,o,a,c)}finally{o.isPlayer=!1}},this.restore=()=>{t.computer=i,t.drive=n}}input(t,e=this.r.frame){let i=mA(t),n=this.r.frame;if(Ui(ki(e,99e4)),e<this.lastTick)return;this.reset||=i.reset;let r=this.queue;if(i.gas===.11&&i.stop===1&&!i.steer||n===0||this.lastTick<0)r.length=0,this.nextAt=n;else{let a=r[r.length-1],c=a?.cmd;if(c&&c.gas===i.gas&&c.stop===i.stop&&c.steer===i.steer&&c.drift===i.drift&&c.nitro===i.nitro&&c.sensitivity===i.sensitivity){a.tick=this.lastTick=e;return}r.length>=4&&r.shift(),this.nextAt=ft(this.nextAt+(e-this.lastTick),n+r.length,n+3);let l=this.nextAt;for(let h=r.length-1;h>=0;h--)l=r[h].at=Math.min(r[h].at,l-1)}r.push({at:this.nextAt,tick:e,cmd:i}),this.lastTick=e}park(){this.remote=Vh(),this.reset=!1,this.queue.length=0,this.ack=-1,this.lastTick=-1}advance(t,e){let i=this.r,n=i.grid[1];this.reset&&!n.finish&&!n.blink&&i.resetCar(n),this.reset=!1,this.acc+=t;let r=i.frame;for(;this.acc+1e-9>=ai;){for(;this.queue.length&&this.queue[0].at<=i.frame;){let a=this.queue.shift();this.remote=a.cmd,this.ack=a.tick}let o=n.position;i.tick(Oh(e,i.time)),this.acc-=ai,this.ack>=0&&this.ack++,n.position<o&&i.time>1&&!n.finish&&(n.stats.passes+=o-n.position,i.time-this.lastPass>1.4&&(i.signal("pass",n,{rank:n.position}),this.lastPass=i.time))}if(this.pacer?this.pacer.due(i.frame,i.events.length):i.events.length||Math.floor(r/4)!==Math.floor(i.frame/4)){this.send(gA(i,this.ack));let o=[];for(let a of i.events){let c=pd.indexOf(a.type);c!==-1&&o.push([c,a.car.idx,a.other?.idx??-1,a.strength||0,a.side||0,a.lap||0,a.split||0,a.time,a.rank||0,a.station||0,a.speed||0,a.air||0])}o.length&&this.send(["events",o])}}};var Hh=ys/4,xA=Math.ceil(Hh/8),Er=3+xA;function sg(s){if(!(s instanceof ArrayBuffer)||s.byteLength!==ys)throw Error("Invalid race frame");let t=new Uint32Array(s),e=new ArrayBuffer(ys),i=new Uint8Array(e,0,Er),n=new Uint32Array(e,Er);i.set([66,87,1]);let r=0;for(let o=0;o<Hh;o++){let a=t[o];if(a){if(r+1>=n.length)return s;i[3+(o>>3)]|=1<<(o&7),n[r++]=a}}return e.slice(0,Er+r*4)}function rg(s){if(!(s instanceof ArrayBuffer))throw Error("Invalid race frame");if(s.byteLength===ys)return s;if(s.byteLength<Er||s.byteLength>ys||s.byteLength%4)throw Error("Bad packet size");let t=new Uint8Array(s,0,Er);if(t[0]!==66||t[1]!==87||t[2]!==1||t[Er-1]>>6)throw Error("Bad race header");let e=new Uint32Array(s,Er),i=new Uint32Array(Hh),n=0;for(let r=0;r<Hh;r++)t[3+(r>>3)]&1<<(r&7)&&(i[r]=e[n++]);if(n!==e.length)throw Error("Incomplete race update");return i.buffer}var Gh=class{constructor(){this.received=0,this.last=-100}confirm(t,e){Number.isSafeInteger(t)&&t>this.received&&t<=e&&(this.received=t)}due(t,e){let i=t-this.received,n=i>90?16:i>55?10:i>30?7:5;return!e&&t-this.last<n?!1:(this.last=t,!0)}};var xd=new Map;function yA(s,t){let e=s.renderer,i=new Rs,n=new qe(15,2.25,.1,32),r=s.fleet[t].near.clone(!0);r.visible=!0,i.add(r),i.environment=s.scene.environment,i.environmentIntensity=.63,i.environmentRotation.y=-.65;let o=new Pn(16774372,2.15),a=new Pn(9822207,2.5);o.position.set(4,7,-5),a.position.set(-3,4,4),i.add(o,a,new ss(14872575,11910091,.62)),n.position.set(-7.74,2.96,-5.44),n.lookAt(0,.64,0);let c=540,l=240,h=document.createElement("canvas");h.width=c,h.height=l;let u=new Di(c,l,{colorSpace:si,samples:2}),f=e.getRenderTarget(),d=e.getClearColor(new jt),p=e.getClearAlpha();try{e.setRenderTarget(u),e.setClearColor(0,0),e.render(i,n);let x=new Uint8Array(c*l*4);e.readRenderTargetPixels(u,0,0,c,l,x);let g=h.getContext("2d"),m=g.createImageData(c,l);for(let y=0;y<l;y++)m.data.set(x.subarray(y*c*4,(y+1)*c*4),(l-1-y)*c*4);return g.putImageData(m,0,0),h}finally{e.setRenderTarget(f),e.setClearColor(d,p),u.dispose(),r.traverse(x=>{x.isInstancedMesh&&x.dispose()})}}function og(s,t,e){let i=t.querySelector("canvas");if(i.dataset.car!==String(e.id)){t.querySelector("small").textContent=e.hp+" HP  /  "+e.drive;try{xd.has(e.id)||xd.set(e.id,yA(s,e.id));let n=i.getContext("2d");n.clearRect(0,0,i.width,i.height),n.drawImage(xd.get(e.id),0,0),i.dataset.car=e.id,i.hidden=!1,matchMedia("(prefers-reduced-motion: reduce)").matches||i.animate([{opacity:.45,transform:"translateX(5%)"},{opacity:1,transform:"none"}],{duration:190,easing:"ease-out"})}catch(n){i.hidden=!0,console.warn("Car preview unavailable",n)}}}var Qe=s=>document.getElementById(s),An=(s,t)=>{Qe(s).textContent=t},qh=(s,t)=>document.querySelector(s+' [data-act="'+t+'"]'),Wh=s=>Number.isInteger(s)&&s>=0&&s<xi.length,yd=s=>s.slice(0,5)+"-"+s.slice(5),So=(s,t,e)=>qh(s,t).querySelector("span").textContent=e,Ki=()=>performance.now(),Xh=class{constructor(t){this.g=t,this.active=!1;let e=t.act.bind(t);t.act=(n,r)=>{if(!this.action(n))return e(n,r)},Qe("room-code").addEventListener("click",n=>n.target.select()),Qe("room-input").addEventListener("input",()=>An("online-status",""));let i=()=>{if(!location.hash.startsWith("#race=")||this.room)return;let n=Ph(location.hash);if(!(!n||t.state.phase!=="grid")){Qe("room-input").value=yd(n),this.menu("Invite received. Choose Join to connect.");try{history.replaceState(null,"",location.pathname+location.search)}catch{}}};queueMicrotask(i),window.addEventListener("hashchange",i),window.addEventListener("pagehide",()=>{this.room&&(this.leave(),t.state.modal==="online"&&t.modal(""))}),document.addEventListener("visibilitychange",()=>{this.active&&(document.hidden&&!this.host&&this.controls(Vh(),!0),document.hidden||(t.state.snap=!0,this.sent=-1/0))})}menu(t=""){this.g.modal("online"),this.panel("choice"),An("online-status",t)}panel(t){for(let e of["choice","search","pair"])Qe("online-"+e).hidden=e!==t;Qe("share-room").hidden=!0,Qe("panel").scrollTop=0,this.g.input?.device==="pad"&&queueMicrotask(()=>{this.g.state.modal==="online"&&this.defaultButton()?.focus({preventScroll:!0})})}defaultButton(){return this.hello?this.meReady?qh("#online-pair","cancel-match"):Qe("online-ready"):this.room?qh("#online-search","cancel-match"):qh("#online-choice",Ph(Qe("room-input").value)?"join":"quick")}accept(){if(this.hello){this.ready();return}this.room||this.defaultButton()?.focus()}action(t){let e=this.g,i=e.state;return t==="online"&&i.phase==="grid"&&!i.modal?(e.audio.ui(),this.menu(),!0):i.modal==="online"?t==="back"?(this.leave(),e.modal(""),!0):t==="cancel-match"?(this.leave(),this.menu(),!0):t==="copy"?(this.copy(),!0):t==="ready"?(this.ready(),!0):t==="duel-prev"||t==="duel-next"?(this.pick(t==="duel-next"?1:-1),!0):["host","quick","join"].includes(t)?(this.connect(t),!0):!["sound","full"].includes(t):this.active?t==="grid"||t==="back"&&i.phase==="finish"&&!i.modal?(this.leave(),!0):t==="again"?(i.phase==="finish"&&!this.wants&&(this.wants=!0,this.send(["again"]),this.rematch()),!0):t==="reset"&&this.startAt?!0:t==="reset"&&!this.host?(e.racing&&!e.race.player.blink&&(this.recover=!0),!0):t==="ghost"||t==="difficulty"||t==="start":!1}async copy(){let t=this.room;if(!t||t.mode!=="host")return;let e=/^https?:$/.test(location.protocol),i=e?location.origin+location.pathname+"#race="+t.id:yd(t.id);try{await navigator.clipboard.writeText(i),this.room===t&&An("online-status",e?"Invite link copied.":"Room code copied.")}catch{if(this.room!==t)return;Qe("room-code").select(),An("online-status","Select and copy the room code above.")}}connect(t){if(this.room)return;let e=t==="join"?Ph(Qe("room-input").value):Sr();if(!e){An("online-status","Enter a 10-character room code or paste an invite link."),Qe("room-input").focus();return}if(!navigator.onLine){An("online-status","You\u2019re offline. Reconnect or return to the grid for a solo race.");return}this.panel("search"),this.meReady=this.otherReady=this.pendingCar=!1;let i=t!=="quick"?Nh:Lh,n=this.room=new i(t,e,(r,o)=>{if(this.room===n){if(this.hello){this.active||this.lobby(),n.reconnecting||(this.sent=-1/0,this.probe());return}An("online-status",r),t==="host"&&o&&(Qe("room-code").value=yd(e),Qe("share-room").hidden=!1,An("copy-label",location.protocol==="file:"?"Copy room code":"Copy invite link"))}},(r,o)=>this.pair(r,o),r=>{this.room===n&&this.leave(r)});n.open()}send(t){let e=this.ch;if(!(!e||e.readyState!=="open")){if(e.bufferedAmount>262144){this.failLater("Connection too slow. Try another network.");return}try{e.send(t instanceof ArrayBuffer?t:JSON.stringify(t))}catch{this.failLater("The connection was lost.")}}}failLater(t){let e=this.room;e&&queueMicrotask(()=>{this.room===e&&this.leave(t)})}pair(t,e){this.host=t,this.ch=e,this.last=Ki(),this.lastInput=Ki(),this.hello=!1,this.mine=this.g.p.id,this.level=this.g.p.level,this.opened=this.window=Ki(),this.count=0,this.samples=[],this.skew=null,this.rtt=0,this.beat=setInterval(()=>{Ki()-this.last>24e3?this.leave("The other driver stopped responding."):!this.hello&&Ki()-this.opened>1e4?this.leave("Incompatible version. Update both games."):this.probe()},2500),e.onmessage=({data:i})=>{if(e!==this.ch)return;let n=Ki();if(n-this.window>1e3&&(this.window=n,this.count=0),++this.count>280)return this.leave("Unexpected connection traffic.");this.last=n;try{if(i instanceof ArrayBuffer){if(!this.active||t)throw Error();this.remote.receive(this.sparse?rg(i):i),this.lastFrame=n;return}if(typeof i!="string"||i.length>8192)throw Error();let r=JSON.parse(i);if(!Array.isArray(r))throw Error();this.message(r)}catch{this.leave("Incompatible race data. Use the same build on both devices.")}},this.send(["hello",this.mine,this.level,ys,wo,this.room.sparse?1:0]),this.probe()}probe(){this.send(["ping",Ki()])}message([t,e,i,n,r,o]){if(t==="ping"){if(!Number.isFinite(e))return;let a=Ki();if(i===void 0){this.send(["ping",e,a]);return}if(!Number.isFinite(i)||e>a||a-e>4e3)return;this.samples.push({rtt:a-e,offset:i-(e+a)*.5}),this.samples.length>6&&this.samples.shift();let c=this.samples.reduce((l,h)=>l.rtt<h.rtt?l:h);this.skew=c.offset,this.rtt=c.rtt;return}if(t==="hello"){if(this.hello||!Wh(e)||!Number.isInteger(i)||!En[i]||n!==ys||r!==wo)throw Error();this.sparse=!!this.room.sparse&&o===1,this.hello=!0,this.first=this.host?this.mine:e,this.second=this.host?e:this.mine,this.conflict=this.second===this.first,this.conflict&&(this.second=(this.first+1)%xi.length),this.level=this.room.mode==="quick"?1:this.host?this.level:i,this.panel("pair"),this.lobby(),this.probe();return}if(!this.hello)throw Error();if(t==="pick"&&!this.active&&this.host&&!this.otherReady&&Wh(e)){this.first!==e&&(this.second=e),this.send(["cars",this.first,this.second,!0]),this.lobby();return}if(t==="cars"&&!this.active&&!this.host&&Wh(e)&&Wh(i)&&e!==i){if(this.meReady&&i!==this.second)throw Error();this.first=e,this.second=i,n===!0&&(this.pendingCar=!1,this.conflict=!1),this.lobby();return}if(t==="ready"&&!this.active){this.otherReady=!0,this.lobby(),this.tryStart();return}if(t==="go"&&!this.host&&this.meReady&&this.otherReady&&!this.active){this.begin(e,i,n);return}if(!this.active)throw Error();if(t==="input"&&this.host){n===this.g.race.seed&&(this.engine.input(e,i),this.lastInput=Ki(),this.engine.pacer?.confirm(r,this.g.race.frame));return}if(t==="events"&&!this.host){this.remote.events(e);return}if(t==="again"){this.theyWant=!0,this.rematch();return}if(t==="next"&&this.wants&&this.theyWant&&!this.host&&this.g.state.phase==="finish"){this.begin(e,i,n);return}throw Error()}pick(t){if(!this.hello||this.active||this.meReady||this.pendingCar)return;let e=this.host?this.second:this.first,i=this.host?this.first:this.second;do i=(i+t+xi.length)%xi.length;while(i===e);this.host?(this.first=i,this.send(["cars",this.first,this.second,!1])):(this.pendingCar=!0,this.send(["pick",i])),this.g.audio.ui("choose"),this.lobby()}lobby(){for(let r of[!0,!1]){let o=xi[r===this.host?this.first:this.second],a=Qe(r?"duel-you":"duel-rival");a.querySelector("b").textContent=o.name+" "+o.badge,a.style.setProperty("--tint",o.hud),og(this.g.view,a,o),a.querySelector("em").textContent=(r?this.meReady:this.otherReady)?"Ready":"\u2026"}let t=this.room.mode!=="quick",e=t&&this.host,i=this.meReady||this.pendingCar||this.room.reconnecting;for(let r of document.querySelectorAll("#duel-you button"))r.disabled=!!i;Qe("online-ready").disabled=!!i||e&&!this.otherReady,So("#online-pair","ready",e?"Start race":this.meReady?"Ready":"Ready to race"),document.querySelector("#duel-you span").textContent=e?"Host":"You",document.querySelector("#duel-rival span").textContent=t&&!this.host?"Host":"Rival";let n=this.room.reconnecting?"Reconnecting\u2026":e?this.otherReady?"Your friend is ready. Start the race.":"Waiting for your friend to get ready\u2026":this.meReady?t?"Ready. Waiting for the host to start\u2026":"Waiting for the other driver\u2026":!this.host&&this.conflict?"Same car selected. Pick another or keep the "+xi[this.second].name+".":t?"Choose a car and get ready. The host starts.":"Both drivers must be ready.";An("online-status",En[this.level]+"  /  "+n)}ready(){!this.hello||this.meReady||this.pendingCar||this.room.reconnecting||this.host&&this.room.mode!=="quick"&&!this.otherReady||(this.meReady=!0,this.send(["ready"]),this.lobby(),this.tryStart())}tryStart(){this.host&&this.meReady&&this.otherReady&&this.launch("go")}launch(t){let e=Math.floor(Math.random()*1e8),i=this.room.mode==="quick"?0:Ki()+3e3+Math.min(950,Math.max(240,this.rtt*.7+90));this.send([t,e,i,this.skew===null?null:i+this.skew]),this.begin(e,i)}begin(t,e,i){let n=this.g,r=n.race,o=n.state;this.engine?.restore(),this.active||(this.oldAdvance=n.advance,this.oldModal=n.modal,n.advance=(h,u)=>this.advance(h,u),n.modal=h=>{this.oldModal.call(n,h),o.paused=!1}),this.active=!0,this.theyWant=this.wants=this.recover=!1,this.lastFrame=this.lastInput=Ki(),this.sent=-1/0,this.lastPacket=null;let a=Ki(),c=this.room.mode!=="quick",l=this.host?e:i??(this.skew===null?a+3e3:e-this.skew);this.startAt=c&&Number.isFinite(l)?Math.max(a,Math.min(a+4050,l)):0,this.fadeAt=0,this.light=null,ng(r,this.host,t,this.first,this.second,this.level,c),this.host?(this.engine=new Bh(r,h=>this.send(this.sparse&&h instanceof ArrayBuffer?sg(h):h)),this.sparse&&(this.engine.pacer=new Gh)):this.remote=new zh(r,!0),n.view.reset(),n.audio.reset(r),n.ui.reset(),n.acc=0,n.input.clear(),n.ui.game.classList.add("duel"),Qe("online-live").hidden=!1,n.ui.bindings(),n.ui.rows[this.host?1:0].classList.add("remote"),document.querySelector("#pause h2").textContent="Online",So("#result","again","Rematch"),So("#pause","grid","Leave race"),o.rollTime=o.resultTime=0,n.phase("race"),o.ghost=0,n.ui.personal=1/0,n.ui.update(o,0),c?this.lights(a):(n.audio.green(),n.ui.toast("Online  /  "+En[this.level]+"  /  "+r.player.spec.name,1900))}lights(t){let e=this.g,i=Qe("duel-lights"),n=Math.min(3,Math.max(0,Math.ceil((this.startAt-t)/1e3)));if(n!==this.light){if(this.light=n,i.hidden=!1,i.dataset.step=n,An("duel-count",n||"GO"),n){e.audio.armed&&(e.audio.tell(n,!0),e.audio.beep(690,640,.19,.14));return}e.race.launch(1),this.remote?.local.seed(),this.fadeAt=t+780,this.startAt=0,this.lastFrame=this.lastInput=t,e.audio.green()}}controls(t,e=!1){let i=Ki(),n=ig(t,this.recover),r=this.lastPacket,o=!r||n.some((c,l)=>c!==r[l]),a=!r||n.some((c,l)=>Math.sign(c)!==Math.sign(r[l]));(e||this.recover||a||i-this.sent>=40||o&&i-this.sent>=10)&&(this.send(["input",n,this.remote.local.tick,this.g.race.seed,this.g.race.frame]),this.sent=i,this.recover=!1,this.lastPacket=n)}advance(t,e){let i=this.g,n=i.race,r=i.state,o=Ki(),a=r.modal||!i.focused?Vh():e;if(this.startAt&&!this.room.reconnecting){let h=(o-this.startAt)*.001;if(this.lights(o),this.startAt){this.host||this.controls(a);return}t=Math.min(.105,Math.max(0,h))}this.fadeAt&&o>=this.fadeAt&&(Qe("duel-lights").hidden=!0,this.fadeAt=0);let c=o-(this.host?this.lastInput:this.lastFrame);if(c>2e4){this.failLater("The race stopped responding. Try another connection.");return}let l=this.room.reconnecting||c>1100;if(l!==this.waiting&&(this.waiting=l,Qe("connection-status").hidden=!l,l?An("connection-status",this.room.reconnecting?"Reconnecting\u2026":this.host?"Rival connection interrupted":"Waiting for host\u2026"):this.host||(r.snap=!0)),this.room.reconnecting){this.host?this.engine.park():this.remote.local.pause();return}if(this.host?(c>320&&this.engine.park(),this.engine.advance(t,a)):(this.controls(a),n.player.lookingBack=!!a.back,this.remote.interpolate(t,a),this.remote.snap&&(r.snap=!0,this.remote.snap=!1)),i.dispatch(),i.racing){if(r.back=a.back,n.complete){i.phase("roll"),r.rollTime=0,i.ui.finish(!1,1/0),An("final-mode","Online  /  "+En[this.level]);return}i.ui.update(r,t);return}if(r.rollTime+=t,i.ui.margin(),r.phase==="roll"&&r.rollTime>=6.4&&i.results(),r.phase==="finish"){let h=r.resultTime;r.resultTime+=t,Math.floor(h*6)!==Math.floor(r.resultTime*6)&&i.ui.classify()}}rematch(){this.wants&&this.theyWant&&this.host&&this.g.state.phase==="finish"?this.launch("next"):So("#result","again",this.wants?"Waiting\u2026":"Accept rematch")}leave(t=""){clearInterval(this.beat),this.ch=null,this.startAt=this.fadeAt=0,Qe("duel-lights").hidden=!0,this.waiting=!1,Qe("connection-status").hidden=!0,this.room?.close(),this.room=null,this.hello=!1;let e=this.g;this.active&&(this.active=!1,this.engine?.restore(),this.engine=this.remote=null,e.advance=this.oldAdvance,e.modal=this.oldModal,e.state.ghost=e.p.ghost,e.ui.game.classList.remove("duel"),Qe("online-live").hidden=!0,document.querySelector("#pause h2").textContent="Paused",So("#result","again","Race again"),So("#pause","grid","Return to grid"),e.input.clear(),e.showGrid(),e.ui.settings()),t&&this.menu(t)}};var ve=s=>document.getElementById(s),lg="breakwater.1.controls",Eo=[["gas","Accelerate","KeyW","ArrowUp",7],["stop","Brake / reverse","KeyS","ArrowDown",6],["left","Steer left","KeyA","ArrowLeft",14],["right","Steer right","KeyD","ArrowRight",15],["drift","Handbrake / drift","Space",null,0],["nitro","Nitro","ShiftLeft","ShiftRight",2],["camera","Camera","KeyC",null,3],["back","Look back","KeyQ",null,1],["reset","Recover car","KeyR",null,4],["pause","Pause","KeyP",null,9],["sound","Mute","KeyM",null,null],["full","Full screen","KeyF",null,null],["skip","Skip to results","Enter",null,8]],vA=["A","B","X","Y","LB","RB","LT","RT","View","Start","LS","RS","D-pad \u2191","D-pad \u2193","D-pad \u2190","D-pad \u2192","Home"],cg={ArrowLeft:"\u2190",ArrowRight:"\u2192",ArrowUp:"\u2191",ArrowDown:"\u2193",ShiftLeft:"L Shift",ShiftRight:"R Shift",Equal:"=",Minus:"\u2212",BracketLeft:"[",BracketRight:"]",Semicolon:";",Comma:",",Period:".",Slash:"/",Backquote:"`",Quote:"'",Backslash:"\\",CapsLock:"Caps lock",Backspace:"Backspace",PageDown:"PgDn",PageUp:"PgUp"},_A={left:"\u2039",right:"\u203A",drift:"Drift",gas:"Throttle",stop:"Brake",nitro:"\u26A1",camera:"Camera",pause:"\u2161",reset:"Recover"},vd=s=>typeof s=="string"&&(/^Key[A-Z]$|^Digit[0-9]$|^Numpad(\d|Add|Subtract|Decimal|Multiply|Divide|Enter)$|^F([1-9]|1[0-2])$/.test(s)||Object.hasOwn(cg,s)||["Space","Enter","Home","End","Insert","Delete","IntlBackslash","IntlRo","IntlYen"].includes(s)),To=s=>s?cg[s]||s.replace(/^(Key|Digit)/,"").replace("Numpad","Num "):"\uFF0B",Qa=s=>s==null?"\uFF0B":vA[s]||"Button "+(s+1),ag=s=>Eo.find(t=>t[0]===s)[1],hg=()=>({keys:Object.fromEntries(Eo.map(([s,,t,e])=>[s,[t,e]])),pad:Object.fromEntries(Eo.map(([s,,,,t])=>[s,t])),toggleGas:!1,sensitivity:100,dead:12.2,size:100,inset:3,lift:4}),_d={sensitivity:[60,155,5,"Steering response"],dead:[0,35,.1,"Stick dead zone"],size:[85,125,5,"Button size"],inset:[1,10,1,"Side inset"],lift:[1,12,1,"Height above edge"]};function ug(){let s=hg();try{let t=JSON.parse(localStorage.getItem(lg));if(!t||typeof t!="object")return s;s.toggleGas=t.toggleGas===!0;for(let[e,[i,n]]of Object.entries(_d))Number.isFinite(t[e])&&(s[e]=ft(t[e],i,n));for(let e of["keys","pad"]){let i=new Set,n={},r=!0;for(let[o]of Eo){let a=t[e]?.[o];if(e==="keys"&&(!Array.isArray(a)||a.length!==2||!vd(a[0]))){r=!1;break}for(let c of e==="keys"?a:[a])if(c!==null){if(i.has(c)||(e==="keys"?!vd(c):!Number.isInteger(c)||c<0||c>63)){r=!1;break}i.add(c)}n[o]=a}r&&(s[e]=n)}}catch{}return s}function Ad(s,t,e,i=!1){if(t==="touch")return _A[e]||"";if(t==="pad"){if(e==="left"||e==="right"){let r="Stick "+(e==="left"?"\u2190":"\u2192");return i&&s.pad[e]!=null&&s.pad[e]!==(e==="left"?14:15)?r+" / "+Qa(s.pad[e]):r}if(s.pad[e]!=null)return Qa(s.pad[e])}let n=s.keys[e];return e==="nitro"&&n[0]==="ShiftLeft"&&n[1]==="ShiftRight"?"Shift":i?n.filter(Boolean).map(To).join(" / "):To(n[0])}var Yh=class{constructor(t){this.input=t,ve("controls").addEventListener("click",e=>{let i=e.target.closest("button");if(i){if(i.dataset.tab){this.tab=i.dataset.tab,this.render();return}if(i.dataset.bind){this.capture(i.dataset.bind,Number(i.dataset.slot));return}switch(i.id){case"gas-mode":this.draft.toggleGas=!this.draft.toggleGas,this.throttleNote();break;case"restore":this.draft=hg(),this.render(),this.notice("Defaults ready. Apply to save.");break;case"bind-cancel":this.dismiss();break;case"bind-clear":this.assign(null);break;case"bind-swap":this.commit(this.conflict);break;case"apply-controls":{t.config=this.draft;let n=!0;try{localStorage.setItem(lg,JSON.stringify(t.config))}catch{n=!1}t.refresh(),t.game.act("back"),t.game.ui.toast(n?"Controls saved":"Applied for this session");break}}}}),ve("tuning").addEventListener("input",e=>{let i=e.target.name;Object.hasOwn(_d,i)&&(this.draft[i]=+e.target.value,ve("out-"+i).textContent=e.target.value+"%",this.preview())})}open(){this.draft=structuredClone(this.input.config),this.tab=this.input.device,this.render(),this.connection()}close(){this.dismiss(!1),this.draft=null,this.input.layout(this.input.config)}notice(t){ve("control-note").textContent=t}connection(){ve("pad-state").textContent=this.input.pad?"Connected":this.input.padUnavailable||!navigator.getGamepads?"Controller access unavailable. Use keyboard or touch.":"Connect a controller and press a button",!this.input.pad&&this.waiting&&this.tab==="pad"&&this.dismiss()}throttleNote(){let t=this.draft,e=t.toggleGas,i=Ad(t,"keys","gas",!0),n=ve("gas-mode");n.querySelector("b").textContent=e?"Tap to toggle":"Hold",n.setAttribute("aria-pressed",e);let r=t.keys.stop[1]&&[t.keys.gas[0],t.keys.stop[1],t.keys.left[0],t.keys.right[0]].map(To);this.notice(e?"Tap "+i+" once to accelerate. Hold brake and steer, then release brake to speed up. Tap again to coast or reverse. Pausing releases the throttle.":"Select a key to change it. Esc always goes back or pauses. If your keyboard misses a third key, try "+(r?r[0]+" + "+r[1]+" + "+r[2]+" or "+r[3]+", or switch to Tap to toggle.":"Tap to toggle."))}render(){let t=this.tab==="keys",e=this.tab==="touch",i=this.draft;for(let r of document.querySelectorAll("[data-tab]"))r.setAttribute("aria-pressed",r.dataset.tab===this.tab);ve("pad-state").hidden=this.tab!=="pad",ve("bindings").hidden=e,ve("touch-preview").hidden=!e,ve("bindings").innerHTML=e?"":'<div class="bind-head"><span>Action</span><span>'+(t?"Primary":"Button")+"</span>"+(t?"<span>Alternate</span>":"")+"</div>"+Eo.map(([r,o])=>{let a=(c,l)=>'<button data-bind="'+r+'" data-slot="'+c+'" aria-label="'+o+", "+(t?c?"alternate":"primary":"gamepad")+" "+l+'">'+l+"</button>";return"<div><span>"+o+"</span>"+(t?i.keys[r].map((c,l)=>a(l,To(c))).join(""):a(0,Qa(i.pad[r])))+"</div>"}).join(""),ve("bindings").classList.toggle("pad-bind",!t);let n=e?["size","inset","lift","sensitivity"]:t?["sensitivity"]:["sensitivity","dead"];ve("tuning").innerHTML=n.map(r=>{let[o,a,c,l]=_d[r];return'<label class="row">'+l+'<input type="range" name="'+r+'" min="'+o+'" max="'+a+'" step="'+c+'" value="'+i[r]+'"><b id="out-'+r+'">'+i[r]+"%</b></label>"}).join(""),t?(ve("tuning").insertAdjacentHTML("afterbegin",'<button type="button" class="row" id="gas-mode"><span>Keyboard throttle</span><b></b></button>'),this.throttleNote()):this.notice(e?"Use the left arrows to steer and the right pedals to drive. Tap Drift while turning. The lightning bolt activates nitro.":"The left stick always steers. Triggers keep analog pressure. Use the D-pad to navigate menus, A to select and B to go back."),ve("control-scroll").scrollTop=0,this.preview()}preview(){let t=this.draft;this.input.layout(t);let e=ve("touch-preview");e.style.setProperty("--sz",t.size*.01),e.style.setProperty("--side",t.inset+"%"),e.style.setProperty("--lift",t.lift+"%")}capture(t,e){this.waiting={id:t,slot:e},this.conflict=null;let i=this.tab==="keys";ve("bind-question").textContent=ag(t),ve("bind-message").textContent=i?"Press a key. Esc cancels.":"Press a controller button.",ve("bind-clear").hidden=i?!e:!1,ve("bind-swap").hidden=!0,ve("bind-dialog").hidden=!1,ve("control-body").inert=!0,ve("bind-cancel").focus({preventScroll:!0})}dismiss(t=!0){let e=this.waiting;this.waiting=this.conflict=null,ve("bind-dialog").hidden=!0,ve("control-body").inert=!1,e&&t&&document.querySelector('[data-bind="'+e.id+'"][data-slot="'+e.slot+'"]')?.focus({preventScroll:!0})}key(t){if(t==="Escape"){this.dismiss();return}if(this.conflict){(t==="Enter"||t==="Space")&&(document.activeElement===ve("bind-cancel")?this.dismiss():this.commit(this.conflict));return}if((t==="Enter"||t==="Space")&&document.activeElement===ve("bind-clear")&&!ve("bind-clear").hidden){this.assign(null);return}if(this.tab==="keys"){if(!vd(t)){ve("bind-message").textContent="That key is reserved. Choose another.";return}this.assign(t)}}button(t){this.conflict?(t===0&&this.commit(this.conflict),t===1&&this.dismiss()):this.tab==="pad"?this.assign(t):t===1&&this.dismiss()}assign(t){let{id:e,slot:i}=this.waiting,n=this.tab==="keys",r=this.draft[this.tab],o=(a,c)=>n?r[a][c]:r[a];if(o(e,i)===t){this.dismiss();return}if(t!==null)for(let[a]of Eo)for(let c=0;c<(n?2:1);c++){if(o(a,c)!==t)continue;let l=o(e,i)??(n&&a!==e&&!c&&!r[a][1]?r[e][0]:null);this.conflict={code:t,other:a,index:c};let h=n?To(t):Qa(t),u=l==null?"":" with "+(n?To(l):Qa(l));ve("bind-message").textContent=h+" is assigned to "+ag(a)+". Swap"+u+"?",ve("bind-clear").hidden=!0,ve("bind-swap").hidden=!1,ve("bind-swap").focus();return}this.commit({code:t})}commit({code:t,other:e,index:i}){let{id:n,slot:r}=this.waiting,o=this.tab==="keys",a=this.draft[this.tab];o?(e&&e!==n&&r===1&&!a[n][1]&&!i&&!a[e][1]&&(r=0),e&&(a[e][i]=a[n][r]),a[n][r]=t,e&&!a[e][0]&&a[e].reverse()):(e&&(a[e]=a[n]),a[n]=t);let c=ve("control-scroll").scrollTop;this.render(),ve("control-scroll").scrollTop=c,this.dismiss()}live(){let t=this.input.read(this.draft);for(let[e,i]of[["gas",t.gas],["stop",t.stop],["left",-t.steer],["right",t.steer],["drift",+t.drift],["nitro",+t.nitro]]){let n=ve("meter-"+e),r=Math.max(0,Math.round(i*100));n.dataset.value!==String(r)&&(n.dataset.value=r,n.classList.toggle("on",r>0),n.style.setProperty("--level",r+"%"))}}};var{max:AA,min:ME,abs:Za,sign:MA,hypot:fg}=Math,Md=.05,Qh=class{constructor(t){this.game=t,this.latched=!1,this.stickBusy=!1,this.triggerBusy=!1,this.keys=new Set,this.touches=new Map,this.drag=new Map,this.previous=[],this.pad=null,this.blockedPad=new Set,this.stickBlocked=!1,this.recheckFocus=!1,this.padUnavailable=!1,this.lostPad=!1,this.waitForPad=!1,this.device=t.ui.game.classList.contains("touch")?"touch":"keys",this.config=ug(),this.editor=new Yh(this),this.refresh(),this.online=new Xh(t);let e=t.view.canvas,i=t.state,n=(l,h)=>{if(l==="reset"&&i.modal==="pause"){if(document.getElementById("pause-recover").disabled)return;t.act("resume")}t.act(l,h)},r=()=>t.audio.arm();document.addEventListener("keydown",l=>{if(l.isComposing||l.ctrlKey||l.metaKey||l.altKey)return;r();let h=l.code,u=l.target?.matches("button:focus-visible");if(i.modal==="online"&&l.target?.matches("input")&&h!=="Escape"){h==="Enter"&&l.target.id==="room-input"&&(l.preventDefault(),l.repeat||n("join"));return}let f=p=>this.config.keys[p].includes(h),d=()=>{f("gas")&&this.config.toggleGas&&!this.keys.has(h)&&(this.latched=!this.latched),this.keys.add(h)};if(this.editor.waiting){if(h==="Tab"){l.preventDefault(),this.menuFocus(l.shiftKey?-1:1);return}l.preventDefault(),l.repeat||this.editor.key(h);return}if(i.modal&&l.target?.matches("input")&&h.startsWith("Arrow")){i.modal==="controls"&&(this.keys.add(h),this.editor.live());return}if(!(h==="Tab"&&(i.modal||!t.racing&&i.phase!=="garage"))){if((h==="Enter"||h==="Space")&&u&&(i.modal||!t.racing)){l.repeat&&l.preventDefault();return}if((h==="Escape"||h==="Tab"||h==="Enter"||h==="Space"||h.startsWith("Arrow")||Object.values(this.config.keys).some(p=>p.includes(h)))&&l.preventDefault(),!l.repeat){if(this.setDevice("keys"),h==="Escape")return n("back");if(i.modal){if(i.modal==="controls"){this.keys.add(h),this.editor.live();return}if(i.modal==="online"){if(this.online.hello&&(h==="ArrowLeft"||h==="ArrowRight"))return n(h==="ArrowLeft"?"duel-prev":"duel-next");if(h==="Enter"||h==="Space")return this.online.accept();(h==="ArrowUp"||h==="ArrowDown")&&this.menuFocus(h==="ArrowUp"?-1:1);return}if(f("sound"))return n("sound");if(f("full"))return n("full");if(f("pause")&&i.modal==="pause")return n("resume");if(f("reset")&&i.modal==="pause")return n("reset");h==="Enter"&&n(i.modal==="pause"?"resume":"back"),(h==="ArrowUp"||h==="ArrowDown")&&this.menuFocus(h==="ArrowUp"?-1:1);return}if(i.phase==="roll"){if(["Enter","Space","KeyR"].includes(h)||f("skip"))return n("results")}else if(i.phase==="finish"){if(["KeyR","Enter","Space"].includes(h))return n("again");if(h==="KeyG")return n("grid")}else if(t.racing){if(f("pause"))return n("pause");if(f("reset"))return n("reset");if(f("camera"))return n("camera");d()}else if(i.phase==="grid"||i.phase==="garage"){if(i.phase==="grid"&&f("gas"))return d(),n("start");if(h==="ArrowLeft"||h==="KeyA")return n("prev");if(h==="ArrowRight"||h==="KeyD")return n("next");if(i.phase==="garage"){if(["Enter","Space","KeyG"].includes(h))return n("pick");if(h==="KeyR")return n("rev");if(h==="Tab")return n("photo")}else{if(h==="KeyH")return n("controls");if(h==="KeyG")return n("garage");if(h==="KeyO"&&!f("full")&&!f("sound"))return n("online");if(h==="Enter"||h==="Space")return n("start")}}if(f("sound"))return n("sound");if(f("full"))return n("full")}}}),document.addEventListener("keyup",l=>{this.keys.delete(l.code),this.editor.draft&&this.editor.live()}),document.addEventListener("pointerdown",l=>{if(r(),l.pointerType==="touch"?this.setDevice("touch"):l.pointerType==="mouse"&&this.device==="pad"&&this.setDevice("keys"),l.pointerType==="touch"&&l.isPrimary&&i.phase==="grid"&&!i.modal&&l.target.closest('#launch [data-act="start"]')){l.preventDefault(),n("start");return}let h=l.target.closest("[data-pad]");h&&!i.modal&&(l.preventDefault(),h.setPointerCapture(l.pointerId),this.touches.set(l.pointerId,h),h.classList.add("held"))},{capture:!0});let o=l=>{l.target?.matches("input[type=range]")&&l.type==="pointerup"&&l.target.blur(),this.drag.delete(l.pointerId);let h=this.touches.get(l.pointerId);h&&(this.touches.delete(l.pointerId),[...this.touches.values()].includes(h)||h.classList.remove("held"))};for(let l of["pointerup","pointercancel","lostpointercapture"])document.addEventListener(l,o);document.addEventListener("click",l=>{let h=l.target.closest("[data-act]");!h||h.disabled||h.dataset.act==="start"&&i.phase!=="grid"||(l.detail>0&&h.blur(),r(),n(h.dataset.act,h.dataset.id))});let a=-100;document.addEventListener("pointerover",l=>{if(l.pointerType==="touch"||performance.now()-a<64)return;let h=l.target.closest("button[data-act]");h&&!h.contains(l.relatedTarget)&&(t.audio.ui("hover"),a=performance.now())});for(let l of["sfx","music"]){let h=document.getElementById(l);h.addEventListener("input",()=>n(l,Number(h.value))),h.addEventListener("change",()=>t.audio.ui())}e.addEventListener("pointerdown",l=>{i.modal||i.phase!=="garage"||(e.setPointerCapture(l.pointerId),this.drag.set(l.pointerId,[l.clientX,l.clientY]))}),e.addEventListener("pointermove",l=>{let h=this.drag.get(l.pointerId);if(!h||i.phase!=="garage")return;let u=t.view,f=h[0]-l.clientX,d=l.clientY-h[1];if(this.drag.size===1)u.orbit-=f*7.126/e.clientWidth,u.orbitY=ft(u.orbitY+d*6/e.clientHeight,.385,4.476);else{let p=Array.from(this.drag.values()).find(x=>x!==h);p&&this.zoom((fg(p[0]-h[0],p[1]-h[1])-fg(p[0]-l.clientX,p[1]-l.clientY))*.004)}h[0]=l.clientX,h[1]=l.clientY}),e.addEventListener("wheel",l=>{i.phase==="garage"&&(l.preventDefault(),this.zoom(l.deltaY*986e-6))},{passive:!1}),document.addEventListener("contextmenu",l=>{l.target.closest("canvas,button")&&l.preventDefault()});let c=()=>{this.recheckFocus=!0,this.clear(),t.focus(!1)};window.addEventListener("blur",c),window.addEventListener("focus",()=>t.focus(!0)),window.addEventListener("gamepadconnected",()=>{this.padUnavailable=!1}),document.addEventListener("visibilitychange",()=>{document.hidden?c():t.focus(!0)})}setDevice(t){t!==this.device&&(t!=="keys"&&(this.latched=!1),this.device=t,this.refresh())}label(t,e=!1){return Ad(this.config,this.device,t,e)}refresh(){this.game.ui.game.classList.toggle("touch",this.device==="touch"),this.game.ui.bindings(this),this.layout(this.config)}layout(t){let e=this.game.ui.game.style;e.setProperty("--pad-size",t.size*.01),e.setProperty("--pad-side",t.inset+"vw"),e.setProperty("--pad-lift",t.lift+"vh")}zoom(t){let e=this.game.view;e.autoDistance=ft(e.autoDistance+t,.505,1.27)}clear(){this.latched=!1;for(let t of this.touches.values())t.classList.remove("held");this.touches.clear(),this.drag.clear(),this.keys.clear(),this.blockHeld()}blockHeld(){this.pad?.buttons.forEach((t,e)=>{(t.value>Md||t.pressed)&&this.blockedPad.add(e)}),this.stickBlocked=Za(this.pad?.axes[0]||0)>this.config.dead/100}menuFocus(t){let e=this.editor.waiting?"#bind-dialog":"#modal",i=Array.from(document.querySelector(e).querySelectorAll("button:not(:disabled),input")).filter(r=>!r.closest("[inert]")&&r.getClientRects().length);if(!i.length)return;let n=i.indexOf(document.activeElement);i[n<0?Math.min(1,i.length-1):(n+t+i.length)%i.length].focus({preventScroll:!1})}poll(){if(!this.game.focused||document.hidden||this.padUnavailable)return;let t=this.pad,e=this.editor,i;try{let p=navigator.getGamepads?.();if(p){for(let x of p)if(x?.connected&&x.buttons.length>=12&&(i||(i=x),t&&x.index===t.index&&x.id===t.id)){i=x;break}}}catch{this.padUnavailable=!0}if(this.pad=i,t?.index!==i?.index||t?.id!==i?.id){let p=t&&(this.device==="pad"||this.stickBusy||this.triggerBusy);this.previous=[],this.blockedPad.clear(),this.stickBusy=this.triggerBusy=this.stickBlocked=!1,t&&(this.waitForPad=!0),t&&e.waiting&&e.tab==="pad"&&e.dismiss(),p&&(this.setDevice(matchMedia("(pointer:coarse)").matches?"touch":"keys"),this.game.racing&&(this.lostPad=!0,this.game.state.modal?this.game.ui.padNotice():this.game.act("pause"))),i&&this.waitForPad&&(this.blockHeld(),this.waitForPad=!1),e.connection()}if(this.recheckFocus&&(this.blockHeld(),this.recheckFocus=!1),!i){e.draft&&e.live();return}let n=i.buttons.map(p=>p.pressed||p.value>.54);for(let p of this.blockedPad)!n[p]&&!(i.buttons[p]?.value>Md)&&this.blockedPad.delete(p);Za(i.axes[0]||0)<=this.config.dead/100&&(this.stickBlocked=!1),e.draft&&e.live();let r=this.previous,o=p=>p!=null&&n[p]&&!r[p]&&!this.blockedPad.has(p);this.previous=n;let a=n.findIndex((p,x)=>o(x)),c=this.game,l=c.state,h=p=>c.act(p),u=p=>o(this.config.pad[p]);a>=0&&(c.audio.arm(),this.setDevice("pad"));let f=!this.stickBlocked&&Za(i.axes[0])>AA(.24,this.config.dead/100),d=i.buttons.some((p,x)=>!this.blockedPad.has(x)&&p.value>.14);if((f&&!this.stickBusy||d&&!this.triggerBusy)&&this.setDevice("pad"),this.stickBusy=f,this.triggerBusy=d,e.waiting){a>=0&&e.button(a);return}if(l.modal){if(o(1)||o(9))h("back");else if(l.modal==="pause"&&u("reset")&&!o(0)&&!o(12)&&!o(13))document.getElementById("pause-recover").click();else if(o(12)||o(13))this.menuFocus(o(12)?-1:1);else if(o(0))document.activeElement?.closest("#modal")?document.activeElement.click():l.modal==="online"?this.online.accept():h("back");else if(o(14)||o(15)){let p=document.activeElement;if(l.modal==="online"&&this.online.hello)return h(o(14)?"duel-prev":"duel-next");if(p?.matches("input[type=range]")){let x=p.name==="dead"?10:p.name?1:5;o(14)?p.stepDown(x):p.stepUp(x),p.dispatchEvent(new Event("input",{bubbles:!0}))}else this.menuFocus(o(14)?-1:1)}}else if(l.phase==="garage"||l.phase==="grid")o(14)||o(4)?h("prev"):o(15)||o(5)?h("next"):o(0)||o(9)?(this.blockedPad.add(a),h(l.phase==="garage"?"pick":"start")):o(1)?h("back"):l.phase==="grid"&&o(2)?h("online"):o(3)?h(l.phase==="grid"?"garage":"photo"):o(8)&&l.phase==="grid"&&h("controls"),l.phase==="garage"&&!this.stickBlocked&&Za(i.axes[0])>this.config.dead/100&&(c.view.orbit+=i.axes[0]*.033);else if(l.phase==="roll")(o(0)||o(9)||o(1)||u("skip"))&&h("results");else if(l.phase==="finish")o(0)?h("again"):o(1)&&h("grid");else for(let p of["pause","reset","camera","sound","full"])if(u(p)){h(p);break}}read(t=this.config){let e=this.keys,i=this.game.focused&&!this.recheckFocus?this.pad:null,n={};for(let f of this.touches.values())n[f.dataset.pad]=1;let r=f=>n[f]||(f==="gas"&&t.toggleGas&&!this.editor.draft?this.latched:t.keys[f].some(d=>e.has(d))),o=f=>{if(r(f))return 1;let d=t.pad[f];if(d==null||this.blockedPad.has(d))return 0;let p=i?.buttons[d];return p&&p.value>Md?p.value:0},a=+!!r("left"),c=+!!r("right"),l=this.stickBlocked?0:i?.axes[0]||0,h=t.dead/100,u=MA(l)*ft((Za(l)-h)/(1-h),0,1)**1.267;return{gas:o("gas"),stop:o("stop"),steer:a||c?c-a:ft(u+o("right")-o("left"),-1,1),sensitivity:t.sensitivity/100,nitro:o("nitro")>.52,drift:o("drift")>.5,back:o("back")>.5}}};var Ws={options:"breakwater.1.options",times:"breakwater.1.records"},dg=s=>"tides-vault-"+s.level+"-"+s.player.spec.id;function pg(s,t){try{return JSON.parse(localStorage.getItem(s))||t}catch{return t}}function Co(s,t){try{localStorage.setItem(s,JSON.stringify(t))}catch{}}var Zh=()=>new Promise(s=>requestAnimationFrame(s)),mg=matchMedia("(pointer:coarse)").matches;function wA(){let s=pg(Ws.options,{}),t={quality:mg?0:1,level:1,id:0,voice:!0,motion:!matchMedia("(prefers-reduced-motion: reduce)").matches,mute:!1,sfx:84,music:52,miles:!1,ghost:0,broadcast:!1};for(let e of Object.keys(t))typeof t[e]==typeof s[e]&&(t[e]=s[e]);for(let[e,i]of[["id",4],["level",2],["ghost",2],["sfx",100],["music",100],["quality",2]])t[e]=ft(Math.round(t[e]),0,i);return t}function Cr(s,t){Yt("load-fill").style.transform="scaleX("+s+")",Yt("stage").textContent=t,Yt("percent").textContent=Math.floor(s*100)+"%"}function gg(s){console.error(s.stack||s),Yt("game").dataset.phase="boot",Yt("stage").textContent="Start interrupted",Yt("percent").textContent="";let t=Yt("boot-error");t.hidden=!1,t.innerHTML="This game needs a browser with WebGL 2 and hardware acceleration. Reopen in a current browser if the graphics device is unavailable.<button>Try again</button>",t.querySelector("button").onclick=()=>location.reload()}var wd=class{constructor(t,e,i,n){this.p=t,this.race=i,this.audio=n,this.view=e,this.selected=t.id,this.records=pg(Ws.times,{}),(typeof this.records!="object"||Array.isArray(this.records))&&(this.records={}),this.state={phase:"boot",modal:"",paused:!1,back:!1,snap:!1,motion:t.motion,ghost:t.ghost,broadcast:t.broadcast,rollTime:0,resultTime:0},mg&&Yt("game").classList.add("touch"),document.fullscreenEnabled||(document.querySelector(".full").hidden=!0),this.ui=new Dh(i,t,n),this.input=new Qh(this),this.last=0,this.acc=0,this.focused=!0,this.budget=new _h,this.drawn=!1,this.qualityGrace=0,this.run=this.run.bind(this),this.showGrid(!1),this.ui.gauges.update(i,0,i.player.rpm),window.addEventListener("resize",()=>{e.resize(),this.drawn=!1,this.state.snap=!0,this.qualityGrace=1}),e.canvas.addEventListener("webglcontextlost",r=>{r.preventDefault(),this.focus(!1),gg(new Error("Graphics context lost"))}),requestAnimationFrame(this.run)}phase(t){this.state.phase=t,this.state.snap=!0,this.state.back=!1,this.ui.setPhase(t),document.activeElement?.blur(),this.modal(""),this.qualityGrace=1.037}modal(t){let e=this.state.modal;e==="controls"&&this.input.editor.close(),this.state.modal=t,this.state.paused=!!t,this.ui.modal(t),this.drawn=!1,this.last=performance.now(),this.qualityGrace=.98,(t||e||!this.racing)&&this.input.clear(),document.activeElement?.blur(),t==="controls"&&this.input.editor.open()}focus(t){this.focused=t,t?(this.audio.armed&&this.audio.arm(),this.last=performance.now()):(!this.state.modal&&this.racing&&this.modal("pause"),document.hidden&&this.audio.hide())}get racing(){return this.state.phase==="race"}showGrid(t=!0){this.state.rollTime=this.state.resultTime=0,t&&this.race.reset(this.p.id,this.p.level),this.selected=this.p.id,this.view.reset(),this.audio.reset(this.race),this.ui.reset(),this.phase("grid"),this.acc=0,this.state.back=!1}start(t=performance.now()){this.state.phase!=="grid"&&(this.showGrid(),t=performance.now()),this.phase("race"),this.race.launch(1),this.launchAssist=.886,this.acc=0;let e=this.records[dg(this.race)]?.best;this.ui.personal=Number.isFinite(e)&&e>0?e:1/0,this.race.ghost=this.p.ghost?new Ua(this.race):null,this.audio.green(),this.last=performance.now();let i=ft((this.last-t)*.001,0,.105);i>=ai?this.advance(i,this.input.read()):(this.acc=i,this.ui.update(this.state,0))}end(){if(this.state.phase!=="race")return;let{result:t}=this.race,e=dg(this.race),i=this.records[e],n=Number.isFinite(i?.time)&&i.time>0?i.time:1/0,r=Math.min(...t.laps,this.ui.personal);this.records[e]={best:r,time:Math.min(n,t.time)},Co(Ws.times,this.records),this.phase("roll"),this.state.rollTime=0,this.ui.finish(t.time<n,n),this.p.ghost&&this.race.ghost?.save()===!1&&this.ui.toast("Ghost storage unavailable")}results(){this.state.phase==="roll"&&(this.phase("finish"),this.state.resultTime=0,this.ui.classify())}act(t,e){let i=this.state,n=this.p,r=this.view,o=this.ui,a=this.audio,c=i.phase==="garage";if(t==="results"||t==="back"&&i.phase==="roll"){this.results();return}if(t==="back")if(o.game.classList.contains("photo"))t="photo";else if(i.modal==="pause")t="resume";else if(i.modal){a.ui("back"),this.modal(this.racing?"pause":"");return}else if(this.racing)t="pause";else if(c||i.phase==="finish")t="grid";else return;if(t==="sound"){n.mute=!n.mute,a.settings(),o.settings(),o.toast(n.mute?"Sound off":"Sound on"),Co(Ws.options,n),n.mute||a.ui();return}if(t==="full"){a.ui(),(document.fullscreenElement?document.exitFullscreen?.():document.documentElement.requestFullscreen?.())?.catch(()=>o.toast("Full screen unavailable"));return}if(t==="music"||t==="sfx"){n[t]=e,n.mute=!1,a.settings(),o.settings(),Co(Ws.options,n);return}if(["quality","difficulty","units","voice","motion","ghost","broadcast"].includes(t)){t==="quality"&&(n.quality=(n.quality+1)%3,r.qualityMode(n.quality),this.drawn=!1),t==="difficulty"&&!this.racing&&(n.level=(n.level+1)%En.length,this.race.reset(n.id,n.level,this.race.seed),a.reset(this.race),o.reset(),i.modal||o.toast(["Club  /  Assisted braking","Sport  /  Manual braking","Expert  /  Quickest rivals"][n.level])),t==="ghost"&&(i.ghost=n.ghost=(n.ghost+1)%3,n.ghost?this.racing&&!this.race.ghost&&(this.race.ghost=new Ua(this.race)):this.race.ghost=null),t==="broadcast"&&n.motion&&(i.broadcast=n.broadcast=!n.broadcast),t==="units"&&(n.miles=!n.miles),t==="voice"&&(n.voice=!n.voice),t==="motion"&&(i.motion=n.motion=!n.motion),a.ui("choose"),o.settings(),Co(Ws.options,n);return}switch(t){case"start":case"again":{let l=performance.now();a.ui("start"),this.start(l);break}case"grid":a.ui("back"),this.showGrid();break;case"pause":this.racing&&(a.ui("back"),this.modal("pause"));break;case"resume":a.ui("start"),this.modal("");break;case"settings":case"controls":a.ui(),this.modal(t);break;case"garage":if(i.phase!=="grid")return;a.ui("choose"),r.autoDistance=1,r.enterGarage(),this.phase("garage"),o.preview(this.selected);break;case"pick":n.id=this.selected,Co(Ws.options,n),a.ui("choose"),this.showGrid();break;case"prev":case"next":case"preview":if(!c&&i.phase!=="grid")return;this.selected=t==="preview"?Number(e):uo(this.selected+(t==="prev"?-1:1),xi.length),c?(r.garagePick(this.selected),o.preview(this.selected)):(n.id=this.selected,Co(Ws.options,n),this.race.reset(n.id,n.level,this.race.seed),r.reset(),a.reset(this.race),o.reset(),i.snap=!0),a.ui("choose");break;case"photo":c&&(o.game.classList.toggle("photo"),r.photo=o.game.classList.contains("photo"),a.ui());break;case"rev":c&&(a.rev(xi[this.selected]),r.revTime=r.t);break;case"camera":if(!this.racing)return;r.mode=(r.mode+1)%3,i.snap=!0,a.ui("choose"),o.toast(["Chase","Wide chase","Bumper"][r.mode],900);break;case"reset":i.phase==="race"&&!this.race.player.blink&&(this.race.resetCar(),i.snap=!0);break}}dispatch(){for(let t of this.race.events)this.audio.event(t,this.race),this.ui.event(t),(t.type==="wall"||t.type==="contact")&&(this.view.fx.impact(t),(t.car.isPlayer||t.other?.isPlayer)&&this.view.hit(t.strength));this.race.events.length=0}advance(t,e){let i=this.state,n=this.race;if(i.phase==="race"){for(i.back=e.back,this.acc+=t,this.launchAssist>0&&(this.launchAssist-=t,!e.stop&&!e.drift&&(e.gas=1));this.acc>=ai&&!n.complete;)n.tick(e),this.acc-=ai;if(this.dispatch(),n.complete){this.end();return}}else if(i.phase==="roll"||i.phase==="finish"){for(i.rollTime+=t,this.acc+=t;this.acc>=ai;)n.tick(),this.acc-=ai;if(this.dispatch(),this.ui.margin(),i.phase==="roll"&&i.rollTime>=6.4&&this.results(),i.phase==="finish"){let r=i.resultTime;i.resultTime+=t,Math.floor(r*6)!==Math.floor(i.resultTime*6)&&this.ui.classify()}}this.racing&&this.ui.update(i,t)}adapt(t){if(this.qualityGrace>0){this.qualityGrace-=t,this.budget.reset();return}!this.focused||!this.racing||this.budget.update(t,this.view)&&(this.qualityGrace=1.46)}run(t){let e=this.state;if(document.hidden){requestAnimationFrame(this.run);return}this.input.poll(),(t<this.last||this.racing&&this.race.frame===0)&&(t=performance.now());let i=this.last===0?.016:(t-this.last)*.001,n=ft(i,0,.105);this.last=t;let r=this.input.read();e.paused||this.advance(n,r),this.audio.update(this.race,e,n,r),(!e.paused||!this.drawn)&&(this.view.render(e.paused?0:n,e),this.drawn=!0,e.snap=!1),e.paused||this.adapt(i),requestAnimationFrame(this.run)}};function bA(s){let t=document.currentScript?.src;if(s===2||!t)return!1;let e=navigator.connection,i=performance.getEntriesByName(t).at(-1),n=e?.saveData||["slow-2g","2g","3g"].includes(e?.effectiveType)||i?.transferSize>0&&i.duration>1800;try{let r="breakwater.1.lightDownload";if(!i?.transferSize)return!!n||sessionStorage.getItem(r)==="1";sessionStorage.setItem(r,n?"1":"0")}catch{}return!!n}async function SA(){let s=O0(),t=wA(),e=bA(t.quality);Cr(.02,"Unpacking race data"),await Zh();let i=Yt("content"),n=JSON.parse(i.textContent);i.remove();let r=new Th(n.sound,t,n.opening);Cr(.057,"Preparing Porto Lume");let o=0,a=0,c=0,l=!1,h=()=>!l&&Cr(.06+.41*o+.21*a+.12*c,o===0?"Surveying the circuit":o<.45?"Building the track":o<.83?"Opening the harbor":a<1?"Loading the coast":c<1?"Preparing race audio":"Preparing the cars"),u=V0(),{art:f,ready:d,upload:p}=Bm(e?{...n.art,...n.compact}:n.art,t.quality,M=>{a=M,h()},n.compact),x=F0(r,M=>{c=M,h()},d);await Zh();let g=await s?.read(),m=Im(g?.tiles),y=new eh(m,t.id,t.level,1+Math.floor(Math.random()*34056)),A=new Sh(Yt("world"),f,m,y,t.quality);await u,await A.create(M=>{o<.34&&M>=.34&&z0(A),o=M,h()},g),s?.save(m,A.land),await B0(A,p,(M,b)=>{l=!0,Cr(M,b)}),await Zh(),G0(A),Cr(.98,"Finishing the first frame"),await H0(A.renderer),Cr(.99,"Preparing race audio"),await x(),Cr(1,"Ready to race"),await Zh();let _=new wd(t,A,y,r)}SA().catch(gg);})();
