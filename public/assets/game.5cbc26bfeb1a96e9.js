(()=>{/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var qd=0,Ru=1,Xd=2;var Iu=1,Xl=2,In=3,Qn=0,_i=1,Ce=2,ts=0,Xs=1,Es=2,Lu=3,Pu=4,Yd=5,ys=100,Qd=101,Zd=102,jd=103,Jd=104,Kd=200,$d=201,tp=202,ep=203,yl=204,vl=205,ip=206,np=207,sp=208,rp=209,op=210,ap=211,lp=212,cp=213,hp=214,Yl=0,Ql=1,Zl=2,Zn=3,jl=4,Jl=5,Kl=6,$l=7,Nu=0,up=1,fp=2,es=0,dp=1,pp=2,mp=3,tc=4,gp=5,xp=6,yp=7;var Uu=300,js=301,Js=302,jr=303,ec=304,Ks=306,ii=1e3,gs=1001,_l=1002,qi=1003,vp=1004;var aa=1005;var Ye=1006,ic=1007;var Xi=1008;var di=1009,ku=1010,Ou=1011,Jr=1012,nc=1013,is=1014,en=1015,Di=1016,sc=1017,rc=1018,Kr=1020,Fu=35902,zu=35899,Bu=1021,Vu=1022,ui=1023,Vr=1026,$r=1027,oc=1028,la=1029,ns=1030,ac=1031;var lc=1033,ca=33776,ha=33777,ua=33778,fa=33779,cc=35840,hc=35841,uc=35842,fc=35843,dc=36196,pc=37492,mc=37496,gc=37808,xc=37809,yc=37810,vc=37811,_c=37812,Ac=37813,Mc=37814,wc=37815,bc=37816,Sc=37817,Tc=37818,Ec=37819,Cc=37820,Dc=37821,Rc=36492,Ic=36494,Lc=36495,Pc=36283,Nc=36284,Uc=36285,kc=36286;var Oo=2300,Al=2301,xl=2302,Mu=2400,wu=2401,bu=2402;var _p=3200,Ap=3201;var Hu=0,Mp=1,ss="",si="srgb",jn="srgb-linear",Fo="linear",Le="srgb";var qs=7680;var Su=519,wp=512,bp=513,Sp=514,Gu=515,Tp=516,Ep=517,Cp=518,Dp=519,Ml=35044,rs=35048;var Wu="300 es",Wi=2e3,zo=2001;var Jn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let n=i[t];if(n!==void 0){let r=n.indexOf(e);r!==-1&&n.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let n=i.slice(0);for(let r=0,o=n.length;r<o;r++)n[r].call(this,t);t.target=null}}},bi=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Wh=Math.PI/180,wl=180/Math.PI;function xs(){let s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(bi[s&255]+bi[s>>8&255]+bi[s>>16&255]+bi[s>>24&255]+"-"+bi[t&255]+bi[t>>8&255]+"-"+bi[t>>16&15|64]+bi[t>>24&255]+"-"+bi[e&63|128]+bi[e>>8&255]+"-"+bi[e>>16&255]+bi[e>>24&255]+bi[i&255]+bi[i>>8&255]+bi[i>>16&255]+bi[i>>24&255]).toLowerCase()}function ge(s,t,e){return Math.max(t,Math.min(e,s))}function og(s,t){return(s%t+t)%t}function qh(s,t,e){return(1-e)*s+e*t}function En(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function Ne(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}var Kt=class s{constructor(t=0,e=0){s.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,n=t.elements;return this.x=n[0]*e+n[3]*i+n[6],this.y=n[1]*e+n[4]*i+n[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ge(this.x,t.x,e.x),this.y=ge(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ge(this.x,t,e),this.y=ge(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ge(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(ge(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),n=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*n+t.x,this.y=r*n+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Kn=class{constructor(t=0,e=0,i=0,n=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=n}static slerpFlat(t,e,i,n,r,o,a){let c=i[n+0],l=i[n+1],h=i[n+2],u=i[n+3],f=r[o+0],m=r[o+1],d=r[o+2],x=r[o+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=f,t[e+1]=m,t[e+2]=d,t[e+3]=x;return}if(u!==x||c!==f||l!==m||h!==d){let g=1-a,p=c*f+l*m+h*d+u*x,y=p>=0?1:-1,A=1-p*p;if(A>Number.EPSILON){let M=Math.sqrt(A),w=Math.atan2(M,p*y);g=Math.sin(g*w)/M,a=Math.sin(a*w)/M}let _=a*y;if(c=c*g+f*_,l=l*g+m*_,h=h*g+d*_,u=u*g+x*_,g===1-a){let M=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=M,l*=M,h*=M,u*=M}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,n,r,o){let a=i[n],c=i[n+1],l=i[n+2],h=i[n+3],u=r[o],f=r[o+1],m=r[o+2],d=r[o+3];return t[e]=a*d+h*u+c*m-l*f,t[e+1]=c*d+h*f+l*u-a*m,t[e+2]=l*d+h*m+a*f-c*u,t[e+3]=h*d-a*u-c*f-l*m,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,n){return this._x=t,this._y=e,this._z=i,this._w=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,n=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(i/2),h=a(n/2),u=a(r/2),f=c(i/2),m=c(n/2),d=c(r/2);switch(o){case"XYZ":this._x=f*h*u+l*m*d,this._y=l*m*u-f*h*d,this._z=l*h*d+f*m*u,this._w=l*h*u-f*m*d;break;case"YXZ":this._x=f*h*u+l*m*d,this._y=l*m*u-f*h*d,this._z=l*h*d-f*m*u,this._w=l*h*u+f*m*d;break;case"ZXY":this._x=f*h*u-l*m*d,this._y=l*m*u+f*h*d,this._z=l*h*d+f*m*u,this._w=l*h*u-f*m*d;break;case"ZYX":this._x=f*h*u-l*m*d,this._y=l*m*u+f*h*d,this._z=l*h*d-f*m*u,this._w=l*h*u+f*m*d;break;case"YZX":this._x=f*h*u+l*m*d,this._y=l*m*u+f*h*d,this._z=l*h*d-f*m*u,this._w=l*h*u-f*m*d;break;case"XZY":this._x=f*h*u-l*m*d,this._y=l*m*u-f*h*d,this._z=l*h*d+f*m*u,this._w=l*h*u+f*m*d;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,n=Math.sin(i);return this._x=t.x*n,this._y=t.y*n,this._z=t.z*n,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],n=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],h=e[6],u=e[10],f=i+a+u;if(f>0){let m=.5/Math.sqrt(f+1);this._w=.25/m,this._x=(h-c)*m,this._y=(r-l)*m,this._z=(o-n)*m}else if(i>a&&i>u){let m=2*Math.sqrt(1+i-a-u);this._w=(h-c)/m,this._x=.25*m,this._y=(n+o)/m,this._z=(r+l)/m}else if(a>u){let m=2*Math.sqrt(1+a-i-u);this._w=(r-l)/m,this._x=(n+o)/m,this._y=.25*m,this._z=(c+h)/m}else{let m=2*Math.sqrt(1+u-i-a);this._w=(o-n)/m,this._x=(r+l)/m,this._y=(c+h)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ge(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let n=Math.min(1,e/i);return this.slerp(t,n),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,n=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,h=e._w;return this._x=i*h+o*a+n*l-r*c,this._y=n*h+o*c+r*a-i*l,this._z=r*h+o*l+i*c-n*a,this._w=o*h-i*a-n*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let i=this._x,n=this._y,r=this._z,o=this._w,a=o*t._w+i*t._x+n*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=i,this._y=n,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let m=1-e;return this._w=m*o+e*this._w,this._x=m*i+e*this._x,this._y=m*n+e*this._y,this._z=m*r+e*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,a),u=Math.sin((1-e)*h)/l,f=Math.sin(e*h)/l;return this._w=o*u+this._w*f,this._x=i*u+this._x*f,this._y=n*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),n=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(n*Math.sin(t),n*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},z=class s{constructor(t=0,e=0,i=0){s.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(md.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(md.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,n=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*n,this.y=r[1]*e+r[4]*i+r[7]*n,this.z=r[2]*e+r[5]*i+r[8]*n,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,n=this.z,r=t.elements,o=1/(r[3]*e+r[7]*i+r[11]*n+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*n+r[12])*o,this.y=(r[1]*e+r[5]*i+r[9]*n+r[13])*o,this.z=(r[2]*e+r[6]*i+r[10]*n+r[14])*o,this}applyQuaternion(t){let e=this.x,i=this.y,n=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*n-a*i),h=2*(a*e-r*n),u=2*(r*i-o*e);return this.x=e+c*l+o*u-a*h,this.y=i+c*h+a*l-r*u,this.z=n+c*u+r*h-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,n=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*n,this.y=r[1]*e+r[5]*i+r[9]*n,this.z=r[2]*e+r[6]*i+r[10]*n,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ge(this.x,t.x,e.x),this.y=ge(this.y,t.y,e.y),this.z=ge(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ge(this.x,t,e),this.y=ge(this.y,t,e),this.z=ge(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ge(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,n=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=n*c-r*a,this.y=r*o-i*c,this.z=i*a-n*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Xh.copy(this).projectOnVector(t),this.sub(Xh)}reflect(t){return this.sub(Xh.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(ge(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,n=this.z-t.z;return e*e+i*i+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let n=Math.sin(e)*t;return this.x=n*Math.sin(i),this.y=Math.cos(e)*t,this.z=n*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),n=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=n,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Xh=new z,md=new Kn,pe=class s{constructor(t,e,i,n,r,o,a,c,l){s.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,n,r,o,a,c,l)}set(t,e,i,n,r,o,a,c,l){let h=this.elements;return h[0]=t,h[1]=n,h[2]=a,h[3]=e,h[4]=r,h[5]=c,h[6]=i,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,n=e.elements,r=this.elements,o=i[0],a=i[3],c=i[6],l=i[1],h=i[4],u=i[7],f=i[2],m=i[5],d=i[8],x=n[0],g=n[3],p=n[6],y=n[1],A=n[4],_=n[7],M=n[2],w=n[5],S=n[8];return r[0]=o*x+a*y+c*M,r[3]=o*g+a*A+c*w,r[6]=o*p+a*_+c*S,r[1]=l*x+h*y+u*M,r[4]=l*g+h*A+u*w,r[7]=l*p+h*_+u*S,r[2]=f*x+m*y+d*M,r[5]=f*g+m*A+d*w,r[8]=f*p+m*_+d*S,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],n=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8];return e*o*h-e*a*l-i*r*h+i*a*c+n*r*l-n*o*c}invert(){let t=this.elements,e=t[0],i=t[1],n=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=h*o-a*l,f=a*c-h*r,m=l*r-o*c,d=e*u+i*f+n*m;if(d===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/d;return t[0]=u*x,t[1]=(n*l-h*i)*x,t[2]=(a*i-n*o)*x,t[3]=f*x,t[4]=(h*e-n*c)*x,t[5]=(n*r-a*e)*x,t[6]=m*x,t[7]=(i*c-l*e)*x,t[8]=(o*e-i*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,n,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(i*c,i*l,-i*(c*o+l*a)+o+t,-n*l,n*c,-n*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Yh.makeScale(t,e)),this}rotate(t){return this.premultiply(Yh.makeRotation(-t)),this}translate(t,e){return this.premultiply(Yh.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let n=0;n<9;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Yh=new pe;function qu(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function Bo(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Rp(){let s=Bo("canvas");return s.style.display="block",s}var gd={};function Hr(s){s in gd||(gd[s]=!0,console.warn(s))}function Ip(s,t,e){return new Promise(function(i,n){function r(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:n();break;case s.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var xd=new pe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),yd=new pe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function ag(){let s={enabled:!0,workingColorSpace:jn,spaces:{},convert:function(n,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Le&&(n.r=Yn(n.r),n.g=Yn(n.g),n.b=Yn(n.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(n.applyMatrix3(this.spaces[r].toXYZ),n.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Le&&(n.r=Br(n.r),n.g=Br(n.g),n.b=Br(n.b))),n},workingToColorSpace:function(n,r){return this.convert(n,this.workingColorSpace,r)},colorSpaceToWorking:function(n,r){return this.convert(n,r,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===ss?Fo:this.spaces[n].transfer},getToneMappingMode:function(n){return this.spaces[n].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(n,r=this.workingColorSpace){return n.fromArray(this.spaces[r].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,r,o){return n.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(n,r){return Hr("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),s.workingToColorSpace(n,r)},toWorkingColorSpace:function(n,r){return Hr("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),s.colorSpaceToWorking(n,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return s.define({[jn]:{primaries:t,whitePoint:i,transfer:Fo,toXYZ:xd,fromXYZ:yd,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:si},outputColorSpaceConfig:{drawingBufferColorSpace:si}},[si]:{primaries:t,whitePoint:i,transfer:Le,toXYZ:xd,fromXYZ:yd,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:si}}}),s}var Ae=ag();function Yn(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Br(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var wr,bl=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{wr===void 0&&(wr=Bo("canvas")),wr.width=t.width,wr.height=t.height;let n=wr.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),i=wr}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Bo("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let n=i.getImageData(0,0,t.width,t.height),r=n.data;for(let o=0;o<r.length;o++)r[o]=Yn(r[o]/255)*255;return i.putImageData(n,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Yn(e[i]/255)*255):e[i]=Yn(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},lg=0,Gr=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:lg++}),this.uuid=xs(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},n=this.data;if(n!==null){let r;if(Array.isArray(n)){r=[];for(let o=0,a=n.length;o<a;o++)n[o].isDataTexture?r.push(Qh(n[o].image)):r.push(Qh(n[o]))}else r=Qh(n);i.url=r}return e||(t.images[this.uuid]=i),i}};function Qh(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?bl.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var cg=0,Zh=new z,vi=class s extends Jn{constructor(t=s.DEFAULT_IMAGE,e=s.DEFAULT_MAPPING,i=gs,n=gs,r=Ye,o=Xi,a=ui,c=di,l=s.DEFAULT_ANISOTROPY,h=ss){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:cg++}),this.uuid=xs(),this.name="",this.source=new Gr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=n,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Kt(0,0),this.repeat=new Kt(1,1),this.center=new Kt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new pe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Zh).x}get height(){return this.source.getSize(Zh).y}get depth(){return this.source.getSize(Zh).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let n=this[e];if(n===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}n&&i&&n.isVector2&&i.isVector2||n&&i&&n.isVector3&&i.isVector3||n&&i&&n.isMatrix3&&i.isMatrix3?n.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Uu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ii:t.x=t.x-Math.floor(t.x);break;case gs:t.x=t.x<0?0:1;break;case _l:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ii:t.y=t.y-Math.floor(t.y);break;case gs:t.y=t.y<0?0:1;break;case _l:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};vi.DEFAULT_IMAGE=null;vi.DEFAULT_MAPPING=Uu;vi.DEFAULT_ANISOTROPY=1;var de=class s{constructor(t=0,e=0,i=0,n=1){s.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=n}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,n){return this.x=t,this.y=e,this.z=i,this.w=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,n=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*n+o[12]*r,this.y=o[1]*e+o[5]*i+o[9]*n+o[13]*r,this.z=o[2]*e+o[6]*i+o[10]*n+o[14]*r,this.w=o[3]*e+o[7]*i+o[11]*n+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,n,r,c=t.elements,l=c[0],h=c[4],u=c[8],f=c[1],m=c[5],d=c[9],x=c[2],g=c[6],p=c[10];if(Math.abs(h-f)<.01&&Math.abs(u-x)<.01&&Math.abs(d-g)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+x)<.1&&Math.abs(d+g)<.1&&Math.abs(l+m+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let A=(l+1)/2,_=(m+1)/2,M=(p+1)/2,w=(h+f)/4,S=(u+x)/4,E=(d+g)/4;return A>_&&A>M?A<.01?(i=0,n=.707106781,r=.707106781):(i=Math.sqrt(A),n=w/i,r=S/i):_>M?_<.01?(i=.707106781,n=0,r=.707106781):(n=Math.sqrt(_),i=w/n,r=E/n):M<.01?(i=.707106781,n=.707106781,r=0):(r=Math.sqrt(M),i=S/r,n=E/r),this.set(i,n,r,e),this}let y=Math.sqrt((g-d)*(g-d)+(u-x)*(u-x)+(f-h)*(f-h));return Math.abs(y)<.001&&(y=1),this.x=(g-d)/y,this.y=(u-x)/y,this.z=(f-h)/y,this.w=Math.acos((l+m+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ge(this.x,t.x,e.x),this.y=ge(this.y,t.y,e.y),this.z=ge(this.z,t.z,e.z),this.w=ge(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ge(this.x,t,e),this.y=ge(this.y,t,e),this.z=ge(this.z,t,e),this.w=ge(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ge(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Sl=class extends Jn{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ye,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new de(0,0,t,e),this.scissorTest=!1,this.viewport=new de(0,0,t,e);let n={width:t,height:e,depth:i.depth},r=new vi(n);this.textures=[];let o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(t={}){let e={minFilter:Ye,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let n=0,r=this.textures.length;n<r;n++)this.textures[n].image.width=t,this.textures[n].image.height=e,this.textures[n].image.depth=i,this.textures[n].isArrayTexture=this.textures[n].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let n=Object.assign({},t.textures[e].image);this.textures[e].source=new Gr(n)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ci=class extends Sl{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},Vo=class extends vi{constructor(t=null,e=1,i=1,n=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=qi,this.minFilter=qi,this.wrapR=gs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Tl=class extends vi{constructor(t=null,e=1,i=1,n=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=qi,this.minFilter=qi,this.wrapR=gs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ei=class{constructor(t=new z(1/0,1/0,1/0),e=new z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(gn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(gn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=gn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,gn):gn.fromBufferAttribute(r,o),gn.applyMatrix4(t.matrixWorld),this.expandByPoint(gn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Wa.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Wa.copy(i.boundingBox)),Wa.applyMatrix4(t.matrixWorld),this.union(Wa)}let n=t.children;for(let r=0,o=n.length;r<o;r++)this.expandByObject(n[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,gn),gn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(So),qa.subVectors(this.max,So),br.subVectors(t.a,So),Sr.subVectors(t.b,So),Tr.subVectors(t.c,So),hs.subVectors(Sr,br),us.subVectors(Tr,Sr),zs.subVectors(br,Tr);let e=[0,-hs.z,hs.y,0,-us.z,us.y,0,-zs.z,zs.y,hs.z,0,-hs.x,us.z,0,-us.x,zs.z,0,-zs.x,-hs.y,hs.x,0,-us.y,us.x,0,-zs.y,zs.x,0];return!jh(e,br,Sr,Tr,qa)||(e=[1,0,0,0,1,0,0,0,1],!jh(e,br,Sr,Tr,qa))?!1:(Xa.crossVectors(hs,us),e=[Xa.x,Xa.y,Xa.z],jh(e,br,Sr,Tr,qa))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,gn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(gn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Bn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Bn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Bn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Bn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Bn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Bn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Bn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Bn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Bn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Bn=[new z,new z,new z,new z,new z,new z,new z,new z],gn=new z,Wa=new Ei,br=new z,Sr=new z,Tr=new z,hs=new z,us=new z,zs=new z,So=new z,qa=new z,Xa=new z,Bs=new z;function jh(s,t,e,i,n){for(let r=0,o=s.length-3;r<=o;r+=3){Bs.fromArray(s,r);let a=n.x*Math.abs(Bs.x)+n.y*Math.abs(Bs.y)+n.z*Math.abs(Bs.z),c=t.dot(Bs),l=e.dot(Bs),h=i.dot(Bs);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var hg=new Ei,To=new z,Jh=new z,$e=class{constructor(t=new z,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):hg.setFromPoints(t).getCenter(i);let n=0;for(let r=0,o=t.length;r<o;r++)n=Math.max(n,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(n),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;To.subVectors(t,this.center);let e=To.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),n=(i-this.radius)*.5;this.center.addScaledVector(To,n/i),this.radius+=n}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Jh.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(To.copy(t.center).add(Jh)),this.expandByPoint(To.copy(t.center).sub(Jh))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Vn=new z,Kh=new z,Ya=new z,fs=new z,$h=new z,Qa=new z,tu=new z,Ho=class{constructor(t=new z,e=new z(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Vn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Vn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Vn.copy(this.origin).addScaledVector(this.direction,e),Vn.distanceToSquared(t))}distanceSqToSegment(t,e,i,n){Kh.copy(t).add(e).multiplyScalar(.5),Ya.copy(e).sub(t).normalize(),fs.copy(this.origin).sub(Kh);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Ya),a=fs.dot(this.direction),c=-fs.dot(Ya),l=fs.lengthSq(),h=Math.abs(1-o*o),u,f,m,d;if(h>0)if(u=o*c-a,f=o*a-c,d=r*h,u>=0)if(f>=-d)if(f<=d){let x=1/h;u*=x,f*=x,m=u*(u+o*f+2*a)+f*(o*u+f+2*c)+l}else f=r,u=Math.max(0,-(o*f+a)),m=-u*u+f*(f+2*c)+l;else f=-r,u=Math.max(0,-(o*f+a)),m=-u*u+f*(f+2*c)+l;else f<=-d?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-c),r),m=-u*u+f*(f+2*c)+l):f<=d?(u=0,f=Math.min(Math.max(-r,-c),r),m=f*(f+2*c)+l):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-c),r),m=-u*u+f*(f+2*c)+l);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),m=-u*u+f*(f+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,u),n&&n.copy(Kh).addScaledVector(Ya,f),m}intersectSphere(t,e){Vn.subVectors(t.center,this.origin);let i=Vn.dot(this.direction),n=Vn.dot(Vn)-i*i,r=t.radius*t.radius;if(n>r)return null;let o=Math.sqrt(r-n),a=i-o,c=i+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,n,r,o,a,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return l>=0?(i=(t.min.x-f.x)*l,n=(t.max.x-f.x)*l):(i=(t.max.x-f.x)*l,n=(t.min.x-f.x)*l),h>=0?(r=(t.min.y-f.y)*h,o=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,o=(t.min.y-f.y)*h),i>o||r>n||((r>i||isNaN(i))&&(i=r),(o<n||isNaN(n))&&(n=o),u>=0?(a=(t.min.z-f.z)*u,c=(t.max.z-f.z)*u):(a=(t.max.z-f.z)*u,c=(t.min.z-f.z)*u),i>c||a>n)||((a>i||i!==i)&&(i=a),(c<n||n!==n)&&(n=c),n<0)?null:this.at(i>=0?i:n,e)}intersectsBox(t){return this.intersectBox(t,Vn)!==null}intersectTriangle(t,e,i,n,r){$h.subVectors(e,t),Qa.subVectors(i,t),tu.crossVectors($h,Qa);let o=this.direction.dot(tu),a;if(o>0){if(n)return null;a=1}else if(o<0)a=-1,o=-o;else return null;fs.subVectors(this.origin,t);let c=a*this.direction.dot(Qa.crossVectors(fs,Qa));if(c<0)return null;let l=a*this.direction.dot($h.cross(fs));if(l<0||c+l>o)return null;let h=-a*fs.dot(tu);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},xe=class s{constructor(t,e,i,n,r,o,a,c,l,h,u,f,m,d,x,g){s.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,n,r,o,a,c,l,h,u,f,m,d,x,g)}set(t,e,i,n,r,o,a,c,l,h,u,f,m,d,x,g){let p=this.elements;return p[0]=t,p[4]=e,p[8]=i,p[12]=n,p[1]=r,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=h,p[10]=u,p[14]=f,p[3]=m,p[7]=d,p[11]=x,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,i=t.elements,n=1/Er.setFromMatrixColumn(t,0).length(),r=1/Er.setFromMatrixColumn(t,1).length(),o=1/Er.setFromMatrixColumn(t,2).length();return e[0]=i[0]*n,e[1]=i[1]*n,e[2]=i[2]*n,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,n=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),c=Math.cos(n),l=Math.sin(n),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let f=o*h,m=o*u,d=a*h,x=a*u;e[0]=c*h,e[4]=-c*u,e[8]=l,e[1]=m+d*l,e[5]=f-x*l,e[9]=-a*c,e[2]=x-f*l,e[6]=d+m*l,e[10]=o*c}else if(t.order==="YXZ"){let f=c*h,m=c*u,d=l*h,x=l*u;e[0]=f+x*a,e[4]=d*a-m,e[8]=o*l,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=m*a-d,e[6]=x+f*a,e[10]=o*c}else if(t.order==="ZXY"){let f=c*h,m=c*u,d=l*h,x=l*u;e[0]=f-x*a,e[4]=-o*u,e[8]=d+m*a,e[1]=m+d*a,e[5]=o*h,e[9]=x-f*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){let f=o*h,m=o*u,d=a*h,x=a*u;e[0]=c*h,e[4]=d*l-m,e[8]=f*l+x,e[1]=c*u,e[5]=x*l+f,e[9]=m*l-d,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){let f=o*c,m=o*l,d=a*c,x=a*l;e[0]=c*h,e[4]=x-f*u,e[8]=d*u+m,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-l*h,e[6]=m*u+d,e[10]=f-x*u}else if(t.order==="XZY"){let f=o*c,m=o*l,d=a*c,x=a*l;e[0]=c*h,e[4]=-u,e[8]=l*h,e[1]=f*u+x,e[5]=o*h,e[9]=m*u-d,e[2]=d*u-m,e[6]=a*h,e[10]=x*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(ug,t,fg)}lookAt(t,e,i){let n=this.elements;return $i.subVectors(t,e),$i.lengthSq()===0&&($i.z=1),$i.normalize(),ds.crossVectors(i,$i),ds.lengthSq()===0&&(Math.abs(i.z)===1?$i.x+=1e-4:$i.z+=1e-4,$i.normalize(),ds.crossVectors(i,$i)),ds.normalize(),Za.crossVectors($i,ds),n[0]=ds.x,n[4]=Za.x,n[8]=$i.x,n[1]=ds.y,n[5]=Za.y,n[9]=$i.y,n[2]=ds.z,n[6]=Za.z,n[10]=$i.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,n=e.elements,r=this.elements,o=i[0],a=i[4],c=i[8],l=i[12],h=i[1],u=i[5],f=i[9],m=i[13],d=i[2],x=i[6],g=i[10],p=i[14],y=i[3],A=i[7],_=i[11],M=i[15],w=n[0],S=n[4],E=n[8],b=n[12],v=n[1],T=n[5],D=n[9],U=n[13],L=n[2],k=n[6],B=n[10],j=n[14],V=n[3],O=n[7],W=n[11],lt=n[15];return r[0]=o*w+a*v+c*L+l*V,r[4]=o*S+a*T+c*k+l*O,r[8]=o*E+a*D+c*B+l*W,r[12]=o*b+a*U+c*j+l*lt,r[1]=h*w+u*v+f*L+m*V,r[5]=h*S+u*T+f*k+m*O,r[9]=h*E+u*D+f*B+m*W,r[13]=h*b+u*U+f*j+m*lt,r[2]=d*w+x*v+g*L+p*V,r[6]=d*S+x*T+g*k+p*O,r[10]=d*E+x*D+g*B+p*W,r[14]=d*b+x*U+g*j+p*lt,r[3]=y*w+A*v+_*L+M*V,r[7]=y*S+A*T+_*k+M*O,r[11]=y*E+A*D+_*B+M*W,r[15]=y*b+A*U+_*j+M*lt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],n=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],h=t[2],u=t[6],f=t[10],m=t[14],d=t[3],x=t[7],g=t[11],p=t[15];return d*(+r*c*u-n*l*u-r*a*f+i*l*f+n*a*m-i*c*m)+x*(+e*c*m-e*l*f+r*o*f-n*o*m+n*l*h-r*c*h)+g*(+e*l*u-e*a*m-r*o*u+i*o*m+r*a*h-i*l*h)+p*(-n*a*h-e*c*u+e*a*f+n*o*u-i*o*f+i*c*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let n=this.elements;return t.isVector3?(n[12]=t.x,n[13]=t.y,n[14]=t.z):(n[12]=t,n[13]=e,n[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],n=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=t[9],f=t[10],m=t[11],d=t[12],x=t[13],g=t[14],p=t[15],y=u*g*l-x*f*l+x*c*m-a*g*m-u*c*p+a*f*p,A=d*f*l-h*g*l-d*c*m+o*g*m+h*c*p-o*f*p,_=h*x*l-d*u*l+d*a*m-o*x*m-h*a*p+o*u*p,M=d*u*c-h*x*c-d*a*f+o*x*f+h*a*g-o*u*g,w=e*y+i*A+n*_+r*M;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let S=1/w;return t[0]=y*S,t[1]=(x*f*r-u*g*r-x*n*m+i*g*m+u*n*p-i*f*p)*S,t[2]=(a*g*r-x*c*r+x*n*l-i*g*l-a*n*p+i*c*p)*S,t[3]=(u*c*r-a*f*r-u*n*l+i*f*l+a*n*m-i*c*m)*S,t[4]=A*S,t[5]=(h*g*r-d*f*r+d*n*m-e*g*m-h*n*p+e*f*p)*S,t[6]=(d*c*r-o*g*r-d*n*l+e*g*l+o*n*p-e*c*p)*S,t[7]=(o*f*r-h*c*r+h*n*l-e*f*l-o*n*m+e*c*m)*S,t[8]=_*S,t[9]=(d*u*r-h*x*r-d*i*m+e*x*m+h*i*p-e*u*p)*S,t[10]=(o*x*r-d*a*r+d*i*l-e*x*l-o*i*p+e*a*p)*S,t[11]=(h*a*r-o*u*r-h*i*l+e*u*l+o*i*m-e*a*m)*S,t[12]=M*S,t[13]=(h*x*n-d*u*n+d*i*f-e*x*f-h*i*g+e*u*g)*S,t[14]=(d*a*n-o*x*n-d*i*c+e*x*c+o*i*g-e*a*g)*S,t[15]=(o*u*n-h*a*n+h*i*c-e*u*c-o*i*f+e*a*f)*S,this}scale(t){let e=this.elements,i=t.x,n=t.y,r=t.z;return e[0]*=i,e[4]*=n,e[8]*=r,e[1]*=i,e[5]*=n,e[9]*=r,e[2]*=i,e[6]*=n,e[10]*=r,e[3]*=i,e[7]*=n,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],n=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,n))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),n=Math.sin(e),r=1-i,o=t.x,a=t.y,c=t.z,l=r*o,h=r*a;return this.set(l*o+i,l*a-n*c,l*c+n*a,0,l*a+n*c,h*a+i,h*c-n*o,0,l*c-n*a,h*c+n*o,r*c*c+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,n,r,o){return this.set(1,i,r,0,t,1,o,0,e,n,1,0,0,0,0,1),this}compose(t,e,i){let n=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,h=o+o,u=a+a,f=r*l,m=r*h,d=r*u,x=o*h,g=o*u,p=a*u,y=c*l,A=c*h,_=c*u,M=i.x,w=i.y,S=i.z;return n[0]=(1-(x+p))*M,n[1]=(m+_)*M,n[2]=(d-A)*M,n[3]=0,n[4]=(m-_)*w,n[5]=(1-(f+p))*w,n[6]=(g+y)*w,n[7]=0,n[8]=(d+A)*S,n[9]=(g-y)*S,n[10]=(1-(f+x))*S,n[11]=0,n[12]=t.x,n[13]=t.y,n[14]=t.z,n[15]=1,this}decompose(t,e,i){let n=this.elements,r=Er.set(n[0],n[1],n[2]).length(),o=Er.set(n[4],n[5],n[6]).length(),a=Er.set(n[8],n[9],n[10]).length();this.determinant()<0&&(r=-r),t.x=n[12],t.y=n[13],t.z=n[14],xn.copy(this);let l=1/r,h=1/o,u=1/a;return xn.elements[0]*=l,xn.elements[1]*=l,xn.elements[2]*=l,xn.elements[4]*=h,xn.elements[5]*=h,xn.elements[6]*=h,xn.elements[8]*=u,xn.elements[9]*=u,xn.elements[10]*=u,e.setFromRotationMatrix(xn),i.x=r,i.y=o,i.z=a,this}makePerspective(t,e,i,n,r,o,a=Wi,c=!1){let l=this.elements,h=2*r/(e-t),u=2*r/(i-n),f=(e+t)/(e-t),m=(i+n)/(i-n),d,x;if(c)d=r/(o-r),x=o*r/(o-r);else if(a===Wi)d=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===zo)d=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=u,l[9]=m,l[13]=0,l[2]=0,l[6]=0,l[10]=d,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,i,n,r,o,a=Wi,c=!1){let l=this.elements,h=2/(e-t),u=2/(i-n),f=-(e+t)/(e-t),m=-(i+n)/(i-n),d,x;if(c)d=1/(o-r),x=o/(o-r);else if(a===Wi)d=-2/(o-r),x=-(o+r)/(o-r);else if(a===zo)d=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=0,l[12]=f,l[1]=0,l[5]=u,l[9]=0,l[13]=m,l[2]=0,l[6]=0,l[10]=d,l[14]=x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let n=0;n<16;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},Er=new z,xn=new xe,ug=new z(0,0,0),fg=new z(1,1,1),ds=new z,Za=new z,$i=new z,vd=new xe,_d=new Kn,nn=class s{constructor(t=0,e=0,i=0,n=s.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=n}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,n=this._order){return this._x=t,this._y=e,this._z=i,this._order=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let n=t.elements,r=n[0],o=n[4],a=n[8],c=n[1],l=n[5],h=n[9],u=n[2],f=n[6],m=n[10];switch(e){case"XYZ":this._y=Math.asin(ge(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,m),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-ge(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,m),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(ge(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,m),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-ge(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,m),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(ge(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,m));break;case"XZY":this._z=Math.asin(-ge(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,m),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return vd.makeRotationFromQuaternion(t),this.setFromRotationMatrix(vd,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return _d.setFromEuler(this),this.setFromQuaternion(_d,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};nn.DEFAULT_ORDER="XYZ";var Go=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},dg=0,Ad=new z,Cr=new Kn,Hn=new xe,ja=new z,Eo=new z,pg=new z,mg=new Kn,Md=new z(1,0,0),wd=new z(0,1,0),bd=new z(0,0,1),Sd={type:"added"},gg={type:"removed"},Dr={type:"childadded",child:null},eu={type:"childremoved",child:null},fi=class s extends Jn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:dg++}),this.uuid=xs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let t=new z,e=new nn,i=new Kn,n=new z(1,1,1);function r(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:n},modelViewMatrix:{value:new xe},normalMatrix:{value:new pe}}),this.matrix=new xe,this.matrixWorld=new xe,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Go,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Cr.setFromAxisAngle(t,e),this.quaternion.multiply(Cr),this}rotateOnWorldAxis(t,e){return Cr.setFromAxisAngle(t,e),this.quaternion.premultiply(Cr),this}rotateX(t){return this.rotateOnAxis(Md,t)}rotateY(t){return this.rotateOnAxis(wd,t)}rotateZ(t){return this.rotateOnAxis(bd,t)}translateOnAxis(t,e){return Ad.copy(t).applyQuaternion(this.quaternion),this.position.add(Ad.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Md,t)}translateY(t){return this.translateOnAxis(wd,t)}translateZ(t){return this.translateOnAxis(bd,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Hn.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?ja.copy(t):ja.set(t,e,i);let n=this.parent;this.updateWorldMatrix(!0,!1),Eo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Hn.lookAt(Eo,ja,this.up):Hn.lookAt(ja,Eo,this.up),this.quaternion.setFromRotationMatrix(Hn),n&&(Hn.extractRotation(n.matrixWorld),Cr.setFromRotationMatrix(Hn),this.quaternion.premultiply(Cr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Sd),Dr.child=t,this.dispatchEvent(Dr),Dr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(gg),eu.child=t,this.dispatchEvent(eu),eu.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Hn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Hn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Hn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Sd),Dr.child=t,this.dispatchEvent(Dr),Dr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,n=this.children.length;i<n;i++){let o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let n=this.children;for(let r=0,o=n.length;r<o;r++)n[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Eo,t,pg),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Eo,mg,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let n=this.children;for(let r=0,o=n.length;r<o;r++)n[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let n={};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.castShadow===!0&&(n.castShadow=!0),this.receiveShadow===!0&&(n.receiveShadow=!0),this.visible===!1&&(n.visible=!1),this.frustumCulled===!1&&(n.frustumCulled=!1),this.renderOrder!==0&&(n.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(n.userData=this.userData),n.layers=this.layers.mask,n.matrix=this.matrix.toArray(),n.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(n.matrixAutoUpdate=!1),this.isInstancedMesh&&(n.type="InstancedMesh",n.count=this.count,n.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(n.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(n.type="BatchedMesh",n.perObjectFrustumCulled=this.perObjectFrustumCulled,n.sortObjects=this.sortObjects,n.drawRanges=this._drawRanges,n.reservedRanges=this._reservedRanges,n.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),n.instanceInfo=this._instanceInfo.map(a=>({...a})),n.availableInstanceIds=this._availableInstanceIds.slice(),n.availableGeometryIds=this._availableGeometryIds.slice(),n.nextIndexStart=this._nextIndexStart,n.nextVertexStart=this._nextVertexStart,n.geometryCount=this._geometryCount,n.maxInstanceCount=this._maxInstanceCount,n.maxVertexCount=this._maxVertexCount,n.maxIndexCount=this._maxIndexCount,n.geometryInitialized=this._geometryInitialized,n.matricesTexture=this._matricesTexture.toJSON(t),n.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(n.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(n.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(n.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?n.background=this.background.toJSON():this.background.isTexture&&(n.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(n.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){n.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(t.shapes,u)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(n.bindMode=this.bindMode,n.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),n.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));n.material=a}else n.material=r(t.materials,this.material);if(this.children.length>0){n.children=[];for(let a=0;a<this.children.length;a++)n.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){n.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];n.animations.push(r(t.animations,c))}}if(e){let a=o(t.geometries),c=o(t.materials),l=o(t.textures),h=o(t.images),u=o(t.shapes),f=o(t.skeletons),m=o(t.animations),d=o(t.nodes);a.length>0&&(i.geometries=a),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),f.length>0&&(i.skeletons=f),m.length>0&&(i.animations=m),d.length>0&&(i.nodes=d)}return i.object=n,i;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let n=t.children[i];this.add(n.clone())}return this}};fi.DEFAULT_UP=new z(0,1,0);fi.DEFAULT_MATRIX_AUTO_UPDATE=!0;fi.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var yn=new z,Gn=new z,iu=new z,Wn=new z,Rr=new z,Ir=new z,Td=new z,nu=new z,su=new z,ru=new z,ou=new de,au=new de,lu=new de,qn=class s{constructor(t=new z,e=new z,i=new z){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,n){n.subVectors(i,e),yn.subVectors(t,e),n.cross(yn);let r=n.lengthSq();return r>0?n.multiplyScalar(1/Math.sqrt(r)):n.set(0,0,0)}static getBarycoord(t,e,i,n,r){yn.subVectors(n,e),Gn.subVectors(i,e),iu.subVectors(t,e);let o=yn.dot(yn),a=yn.dot(Gn),c=yn.dot(iu),l=Gn.dot(Gn),h=Gn.dot(iu),u=o*l-a*a;if(u===0)return r.set(0,0,0),null;let f=1/u,m=(l*c-a*h)*f,d=(o*h-a*c)*f;return r.set(1-m-d,d,m)}static containsPoint(t,e,i,n){return this.getBarycoord(t,e,i,n,Wn)===null?!1:Wn.x>=0&&Wn.y>=0&&Wn.x+Wn.y<=1}static getInterpolation(t,e,i,n,r,o,a,c){return this.getBarycoord(t,e,i,n,Wn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Wn.x),c.addScaledVector(o,Wn.y),c.addScaledVector(a,Wn.z),c)}static getInterpolatedAttribute(t,e,i,n,r,o){return ou.setScalar(0),au.setScalar(0),lu.setScalar(0),ou.fromBufferAttribute(t,e),au.fromBufferAttribute(t,i),lu.fromBufferAttribute(t,n),o.setScalar(0),o.addScaledVector(ou,r.x),o.addScaledVector(au,r.y),o.addScaledVector(lu,r.z),o}static isFrontFacing(t,e,i,n){return yn.subVectors(i,e),Gn.subVectors(t,e),yn.cross(Gn).dot(n)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,n){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[n]),this}setFromAttributeAndIndices(t,e,i,n){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,n),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return yn.subVectors(this.c,this.b),Gn.subVectors(this.a,this.b),yn.cross(Gn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return s.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return s.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,n,r){return s.getInterpolation(t,this.a,this.b,this.c,e,i,n,r)}containsPoint(t){return s.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return s.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,n=this.b,r=this.c,o,a;Rr.subVectors(n,i),Ir.subVectors(r,i),nu.subVectors(t,i);let c=Rr.dot(nu),l=Ir.dot(nu);if(c<=0&&l<=0)return e.copy(i);su.subVectors(t,n);let h=Rr.dot(su),u=Ir.dot(su);if(h>=0&&u<=h)return e.copy(n);let f=c*u-h*l;if(f<=0&&c>=0&&h<=0)return o=c/(c-h),e.copy(i).addScaledVector(Rr,o);ru.subVectors(t,r);let m=Rr.dot(ru),d=Ir.dot(ru);if(d>=0&&m<=d)return e.copy(r);let x=m*l-c*d;if(x<=0&&l>=0&&d<=0)return a=l/(l-d),e.copy(i).addScaledVector(Ir,a);let g=h*d-m*u;if(g<=0&&u-h>=0&&m-d>=0)return Td.subVectors(r,n),a=(u-h)/(u-h+(m-d)),e.copy(n).addScaledVector(Td,a);let p=1/(g+x+f);return o=x*p,a=f*p,e.copy(i).addScaledVector(Rr,o).addScaledVector(Ir,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Lp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ps={h:0,s:0,l:0},Ja={h:0,s:0,l:0};function cu(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}var Zt=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let n=t;n&&n.isColor?this.copy(n):typeof n=="number"?this.setHex(n):typeof n=="string"&&this.setStyle(n)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=si){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Ae.colorSpaceToWorking(this,e),this}setRGB(t,e,i,n=Ae.workingColorSpace){return this.r=t,this.g=e,this.b=i,Ae.colorSpaceToWorking(this,n),this}setHSL(t,e,i,n=Ae.workingColorSpace){if(t=og(t,1),e=ge(e,0,1),i=ge(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,o=2*i-r;this.r=cu(o,r,t+1/3),this.g=cu(o,r,t),this.b=cu(o,r,t-1/3)}return Ae.colorSpaceToWorking(this,n),this}setStyle(t,e=si){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let n;if(n=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=n[1],a=n[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(n=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=n[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=si){let i=Lp[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Yn(t.r),this.g=Yn(t.g),this.b=Yn(t.b),this}copyLinearToSRGB(t){return this.r=Br(t.r),this.g=Br(t.g),this.b=Br(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=si){return Ae.workingToColorSpace(Si.copy(this),t),Math.round(ge(Si.r*255,0,255))*65536+Math.round(ge(Si.g*255,0,255))*256+Math.round(ge(Si.b*255,0,255))}getHexString(t=si){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Ae.workingColorSpace){Ae.workingToColorSpace(Si.copy(this),e);let i=Si.r,n=Si.g,r=Si.b,o=Math.max(i,n,r),a=Math.min(i,n,r),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let u=o-a;switch(l=h<=.5?u/(o+a):u/(2-o-a),o){case i:c=(n-r)/u+(n<r?6:0);break;case n:c=(r-i)/u+2;break;case r:c=(i-n)/u+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=Ae.workingColorSpace){return Ae.workingToColorSpace(Si.copy(this),e),t.r=Si.r,t.g=Si.g,t.b=Si.b,t}getStyle(t=si){Ae.workingToColorSpace(Si.copy(this),t);let e=Si.r,i=Si.g,n=Si.b;return t!==si?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${n.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(n*255)})`}offsetHSL(t,e,i){return this.getHSL(ps),this.setHSL(ps.h+t,ps.s+e,ps.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(ps),t.getHSL(Ja);let i=qh(ps.h,Ja.h,e),n=qh(ps.s,Ja.s,e),r=qh(ps.l,Ja.l,e);return this.setHSL(i,n,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,n=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*n,this.g=r[1]*e+r[4]*i+r[7]*n,this.b=r[2]*e+r[5]*i+r[8]*n,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Si=new Zt;Zt.NAMES=Lp;var xg=0,Cn=class extends Jn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:xg++}),this.uuid=xs(),this.name="",this.type="Material",this.blending=Xs,this.side=Qn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=yl,this.blendDst=vl,this.blendEquation=ys,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Zt(0,0,0),this.blendAlpha=0,this.depthFunc=Zn,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Su,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=qs,this.stencilZFail=qs,this.stencilZPass=qs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let n=this[e];if(n===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}n&&n.isColor?n.set(i):n&&n.isVector3&&i&&i.isVector3?n.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Xs&&(i.blending=this.blending),this.side!==Qn&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==yl&&(i.blendSrc=this.blendSrc),this.blendDst!==vl&&(i.blendDst=this.blendDst),this.blendEquation!==ys&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Zn&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Su&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==qs&&(i.stencilFail=this.stencilFail),this.stencilZFail!==qs&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==qs&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function n(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(e){let r=n(t.textures),o=n(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let n=e.length;i=new Array(n);for(let r=0;r!==n;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},fn=class extends Cn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Zt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new nn,this.combine=Nu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Xn=yg();function yg(){let s=new ArrayBuffer(4),t=new Float32Array(s),e=new Uint32Array(s),i=new Uint32Array(512),n=new Uint32Array(512);for(let c=0;c<256;++c){let l=c-127;l<-27?(i[c]=0,i[c|256]=32768,n[c]=24,n[c|256]=24):l<-14?(i[c]=1024>>-l-14,i[c|256]=1024>>-l-14|32768,n[c]=-l-1,n[c|256]=-l-1):l<=15?(i[c]=l+15<<10,i[c|256]=l+15<<10|32768,n[c]=13,n[c|256]=13):l<128?(i[c]=31744,i[c|256]=64512,n[c]=24,n[c|256]=24):(i[c]=31744,i[c|256]=64512,n[c]=13,n[c|256]=13)}let r=new Uint32Array(2048),o=new Uint32Array(64),a=new Uint32Array(64);for(let c=1;c<1024;++c){let l=c<<13,h=0;for(;(l&8388608)===0;)l<<=1,h-=8388608;l&=-8388609,h+=947912704,r[c]=l|h}for(let c=1024;c<2048;++c)r[c]=939524096+(c-1024<<13);for(let c=1;c<31;++c)o[c]=c<<23;o[31]=1199570944,o[32]=2147483648;for(let c=33;c<63;++c)o[c]=2147483648+(c-32<<23);o[63]=3347054592;for(let c=1;c<64;++c)c!==32&&(a[c]=1024);return{floatView:t,uint32View:e,baseTable:i,shiftTable:n,mantissaTable:r,exponentTable:o,offsetTable:a}}function vg(s){Math.abs(s)>65504&&console.warn("THREE.DataUtils.toHalfFloat(): Value out of range."),s=ge(s,-65504,65504),Xn.floatView[0]=s;let t=Xn.uint32View[0],e=t>>23&511;return Xn.baseTable[e]+((t&8388607)>>Xn.shiftTable[e])}function _g(s){let t=s>>10;return Xn.uint32View[0]=Xn.mantissaTable[Xn.offsetTable[t]+(s&1023)]+Xn.exponentTable[t],Xn.floatView[0]}var Wr=class{static toHalfFloat(t){return vg(t)}static fromHalfFloat(t){return _g(t)}},ei=new z,Ka=new Kt,Ag=0,Xe=class{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Ag++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Ml,this.updateRanges=[],this.gpuType=en,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let n=0,r=this.itemSize;n<r;n++)this.array[t+n]=e.array[i+n];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Ka.fromBufferAttribute(this,e),Ka.applyMatrix3(t),this.setXY(e,Ka.x,Ka.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)ei.fromBufferAttribute(this,e),ei.applyMatrix3(t),this.setXYZ(e,ei.x,ei.y,ei.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)ei.fromBufferAttribute(this,e),ei.applyMatrix4(t),this.setXYZ(e,ei.x,ei.y,ei.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)ei.fromBufferAttribute(this,e),ei.applyNormalMatrix(t),this.setXYZ(e,ei.x,ei.y,ei.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)ei.fromBufferAttribute(this,e),ei.transformDirection(t),this.setXYZ(e,ei.x,ei.y,ei.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=En(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=Ne(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=En(e,this.array)),e}setX(t,e){return this.normalized&&(e=Ne(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=En(e,this.array)),e}setY(t,e){return this.normalized&&(e=Ne(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=En(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Ne(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=En(e,this.array)),e}setW(t,e){return this.normalized&&(e=Ne(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=Ne(e,this.array),i=Ne(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,n){return t*=this.itemSize,this.normalized&&(e=Ne(e,this.array),i=Ne(i,this.array),n=Ne(n,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this}setXYZW(t,e,i,n,r){return t*=this.itemSize,this.normalized&&(e=Ne(e,this.array),i=Ne(i,this.array),n=Ne(n,this.array),r=Ne(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Ml&&(t.usage=this.usage),t}};var Wo=class extends Xe{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var qo=class extends Xe{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var He=class extends Xe{constructor(t,e,i){super(new Float32Array(t),e,i)}},Mg=0,un=new xe,hu=new fi,Lr=new z,tn=new Ei,Co=new Ei,hi=new z,je=class s extends Jn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Mg++}),this.uuid=xs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(qu(t)?qo:Wo)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new pe().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let n=this.attributes.tangent;return n!==void 0&&(n.transformDirection(t),n.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return un.makeRotationFromQuaternion(t),this.applyMatrix4(un),this}rotateX(t){return un.makeRotationX(t),this.applyMatrix4(un),this}rotateY(t){return un.makeRotationY(t),this.applyMatrix4(un),this}rotateZ(t){return un.makeRotationZ(t),this.applyMatrix4(un),this}translate(t,e,i){return un.makeTranslation(t,e,i),this.applyMatrix4(un),this}scale(t,e,i){return un.makeScale(t,e,i),this.applyMatrix4(un),this}lookAt(t){return hu.lookAt(t),hu.updateMatrix(),this.applyMatrix4(hu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Lr).negate(),this.translate(Lr.x,Lr.y,Lr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let n=0,r=t.length;n<r;n++){let o=t[n];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new He(i,3))}else{let i=Math.min(t.length,e.count);for(let n=0;n<i;n++){let r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ei);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new z(-1/0,-1/0,-1/0),new z(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,n=e.length;i<n;i++){let r=e[i];tn.setFromBufferAttribute(r),this.morphTargetsRelative?(hi.addVectors(this.boundingBox.min,tn.min),this.boundingBox.expandByPoint(hi),hi.addVectors(this.boundingBox.max,tn.max),this.boundingBox.expandByPoint(hi)):(this.boundingBox.expandByPoint(tn.min),this.boundingBox.expandByPoint(tn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new $e);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new z,1/0);return}if(t){let i=this.boundingSphere.center;if(tn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Co.setFromBufferAttribute(a),this.morphTargetsRelative?(hi.addVectors(tn.min,Co.min),tn.expandByPoint(hi),hi.addVectors(tn.max,Co.max),tn.expandByPoint(hi)):(tn.expandByPoint(Co.min),tn.expandByPoint(Co.max))}tn.getCenter(i);let n=0;for(let r=0,o=t.count;r<o;r++)hi.fromBufferAttribute(t,r),n=Math.max(n,i.distanceToSquared(hi));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)hi.fromBufferAttribute(a,l),c&&(Lr.fromBufferAttribute(t,l),hi.add(Lr)),n=Math.max(n,i.distanceToSquared(hi))}this.boundingSphere.radius=Math.sqrt(n),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,n=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Xe(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let E=0;E<i.count;E++)a[E]=new z,c[E]=new z;let l=new z,h=new z,u=new z,f=new Kt,m=new Kt,d=new Kt,x=new z,g=new z;function p(E,b,v){l.fromBufferAttribute(i,E),h.fromBufferAttribute(i,b),u.fromBufferAttribute(i,v),f.fromBufferAttribute(r,E),m.fromBufferAttribute(r,b),d.fromBufferAttribute(r,v),h.sub(l),u.sub(l),m.sub(f),d.sub(f);let T=1/(m.x*d.y-d.x*m.y);isFinite(T)&&(x.copy(h).multiplyScalar(d.y).addScaledVector(u,-m.y).multiplyScalar(T),g.copy(u).multiplyScalar(m.x).addScaledVector(h,-d.x).multiplyScalar(T),a[E].add(x),a[b].add(x),a[v].add(x),c[E].add(g),c[b].add(g),c[v].add(g))}let y=this.groups;y.length===0&&(y=[{start:0,count:t.count}]);for(let E=0,b=y.length;E<b;++E){let v=y[E],T=v.start,D=v.count;for(let U=T,L=T+D;U<L;U+=3)p(t.getX(U+0),t.getX(U+1),t.getX(U+2))}let A=new z,_=new z,M=new z,w=new z;function S(E){M.fromBufferAttribute(n,E),w.copy(M);let b=a[E];A.copy(b),A.sub(M.multiplyScalar(M.dot(b))).normalize(),_.crossVectors(w,b);let T=_.dot(c[E])<0?-1:1;o.setXYZW(E,A.x,A.y,A.z,T)}for(let E=0,b=y.length;E<b;++E){let v=y[E],T=v.start,D=v.count;for(let U=T,L=T+D;U<L;U+=3)S(t.getX(U+0)),S(t.getX(U+1)),S(t.getX(U+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Xe(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let f=0,m=i.count;f<m;f++)i.setXYZ(f,0,0,0);let n=new z,r=new z,o=new z,a=new z,c=new z,l=new z,h=new z,u=new z;if(t)for(let f=0,m=t.count;f<m;f+=3){let d=t.getX(f+0),x=t.getX(f+1),g=t.getX(f+2);n.fromBufferAttribute(e,d),r.fromBufferAttribute(e,x),o.fromBufferAttribute(e,g),h.subVectors(o,r),u.subVectors(n,r),h.cross(u),a.fromBufferAttribute(i,d),c.fromBufferAttribute(i,x),l.fromBufferAttribute(i,g),a.add(h),c.add(h),l.add(h),i.setXYZ(d,a.x,a.y,a.z),i.setXYZ(x,c.x,c.y,c.z),i.setXYZ(g,l.x,l.y,l.z)}else for(let f=0,m=e.count;f<m;f+=3)n.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),h.subVectors(o,r),u.subVectors(n,r),h.cross(u),i.setXYZ(f+0,h.x,h.y,h.z),i.setXYZ(f+1,h.x,h.y,h.z),i.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)hi.fromBufferAttribute(t,e),hi.normalize(),t.setXYZ(e,hi.x,hi.y,hi.z)}toNonIndexed(){function t(a,c){let l=a.array,h=a.itemSize,u=a.normalized,f=new l.constructor(c.length*h),m=0,d=0;for(let x=0,g=c.length;x<g;x++){a.isInterleavedBufferAttribute?m=c[x]*a.data.stride+a.offset:m=c[x]*h;for(let p=0;p<h;p++)f[d++]=l[m++]}return new Xe(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new s,i=this.index.array,n=this.attributes;for(let a in n){let c=n[a],l=t(c,i);e.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let h=0,u=l.length;h<u;h++){let f=l[h],m=t(f,i);c.push(m)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let c in i){let l=i[c];t.data.attributes[c]=l.toJSON(t.data)}let n={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,f=l.length;u<f;u++){let m=l[u];h.push(m.toJSON(t.data))}h.length>0&&(n[c]=h,r=!0)}r&&(t.data.morphAttributes=n,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let n=t.attributes;for(let l in n){let h=n[l];this.setAttribute(l,h.clone(e))}let r=t.morphAttributes;for(let l in r){let h=[],u=r[l];for(let f=0,m=u.length;f<m;f++)h.push(u[f].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let l=0,h=o.length;l<h;l++){let u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ed=new xe,Vs=new Ho,$a=new $e,Cd=new z,tl=new z,el=new z,il=new z,uu=new z,nl=new z,Dd=new z,sl=new z,ae=class extends fi{constructor(t=new je,e=new fn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=n.length;r<o;r++){let a=n[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let i=this.geometry,n=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;e.fromBufferAttribute(n,t);let a=this.morphTargetInfluences;if(r&&a){nl.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=a[c],u=r[c];h!==0&&(uu.fromBufferAttribute(u,t),o?nl.addScaledVector(uu,h):nl.addScaledVector(uu.sub(e),h))}e.add(nl)}return e}raycast(t,e){let i=this.geometry,n=this.material,r=this.matrixWorld;n!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),$a.copy(i.boundingSphere),$a.applyMatrix4(r),Vs.copy(t.ray).recast(t.near),!($a.containsPoint(Vs.origin)===!1&&(Vs.intersectSphere($a,Cd)===null||Vs.origin.distanceToSquared(Cd)>(t.far-t.near)**2))&&(Ed.copy(r).invert(),Vs.copy(t.ray).applyMatrix4(Ed),!(i.boundingBox!==null&&Vs.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Vs)))}_computeIntersections(t,e,i){let n,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,m=r.drawRange;if(a!==null)if(Array.isArray(o))for(let d=0,x=f.length;d<x;d++){let g=f[d],p=o[g.materialIndex],y=Math.max(g.start,m.start),A=Math.min(a.count,Math.min(g.start+g.count,m.start+m.count));for(let _=y,M=A;_<M;_+=3){let w=a.getX(_),S=a.getX(_+1),E=a.getX(_+2);n=rl(this,p,t,i,l,h,u,w,S,E),n&&(n.faceIndex=Math.floor(_/3),n.face.materialIndex=g.materialIndex,e.push(n))}}else{let d=Math.max(0,m.start),x=Math.min(a.count,m.start+m.count);for(let g=d,p=x;g<p;g+=3){let y=a.getX(g),A=a.getX(g+1),_=a.getX(g+2);n=rl(this,o,t,i,l,h,u,y,A,_),n&&(n.faceIndex=Math.floor(g/3),e.push(n))}}else if(c!==void 0)if(Array.isArray(o))for(let d=0,x=f.length;d<x;d++){let g=f[d],p=o[g.materialIndex],y=Math.max(g.start,m.start),A=Math.min(c.count,Math.min(g.start+g.count,m.start+m.count));for(let _=y,M=A;_<M;_+=3){let w=_,S=_+1,E=_+2;n=rl(this,p,t,i,l,h,u,w,S,E),n&&(n.faceIndex=Math.floor(_/3),n.face.materialIndex=g.materialIndex,e.push(n))}}else{let d=Math.max(0,m.start),x=Math.min(c.count,m.start+m.count);for(let g=d,p=x;g<p;g+=3){let y=g,A=g+1,_=g+2;n=rl(this,o,t,i,l,h,u,y,A,_),n&&(n.faceIndex=Math.floor(g/3),e.push(n))}}}};function wg(s,t,e,i,n,r,o,a){let c;if(t.side===_i?c=i.intersectTriangle(o,r,n,!0,a):c=i.intersectTriangle(n,r,o,t.side===Qn,a),c===null)return null;sl.copy(a),sl.applyMatrix4(s.matrixWorld);let l=e.ray.origin.distanceTo(sl);return l<e.near||l>e.far?null:{distance:l,point:sl.clone(),object:s}}function rl(s,t,e,i,n,r,o,a,c,l){s.getVertexPosition(a,tl),s.getVertexPosition(c,el),s.getVertexPosition(l,il);let h=wg(s,t,e,i,tl,el,il,Dd);if(h){let u=new z;qn.getBarycoord(Dd,tl,el,il,u),n&&(h.uv=qn.getInterpolatedAttribute(n,a,c,l,u,new Kt)),r&&(h.uv1=qn.getInterpolatedAttribute(r,a,c,l,u,new Kt)),o&&(h.normal=qn.getInterpolatedAttribute(o,a,c,l,u,new z),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:c,c:l,normal:new z,materialIndex:0};qn.getNormal(tl,el,il,f.normal),h.face=f,h.barycoord=u}return h}var qr=class s extends je{constructor(t=1,e=1,i=1,n=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:n,heightSegments:r,depthSegments:o};let a=this;n=Math.floor(n),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],h=[],u=[],f=0,m=0;d("z","y","x",-1,-1,i,e,t,o,r,0),d("z","y","x",1,-1,i,e,-t,o,r,1),d("x","z","y",1,1,t,i,e,n,o,2),d("x","z","y",1,-1,t,i,-e,n,o,3),d("x","y","z",1,-1,t,e,i,n,r,4),d("x","y","z",-1,-1,t,e,-i,n,r,5),this.setIndex(c),this.setAttribute("position",new He(l,3)),this.setAttribute("normal",new He(h,3)),this.setAttribute("uv",new He(u,2));function d(x,g,p,y,A,_,M,w,S,E,b){let v=_/S,T=M/E,D=_/2,U=M/2,L=w/2,k=S+1,B=E+1,j=0,V=0,O=new z;for(let W=0;W<B;W++){let lt=W*T-U;for(let ot=0;ot<k;ot++){let Mt=ot*v-D;O[x]=Mt*y,O[g]=lt*A,O[p]=L,l.push(O.x,O.y,O.z),O[x]=0,O[g]=0,O[p]=w>0?1:-1,h.push(O.x,O.y,O.z),u.push(ot/S),u.push(1-W/E),j+=1}}for(let W=0;W<E;W++)for(let lt=0;lt<S;lt++){let ot=f+lt+k*W,Mt=f+lt+k*(W+1),$t=f+(lt+1)+k*(W+1),Ft=f+(lt+1)+k*W;c.push(ot,Mt,Ft),c.push(Mt,$t,Ft),V+=6}a.addGroup(m,V,b),m+=V,f+=j}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function $s(s){let t={};for(let e in s){t[e]={};for(let i in s[e]){let n=s[e][i];n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)?n.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=n.clone():Array.isArray(n)?t[e][i]=n.slice():t[e][i]=n}}return t}function Ri(s){let t={};for(let e=0;e<s.length;e++){let i=$s(s[e]);for(let n in i)t[n]=i[n]}return t}function bg(s){let t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function Xu(s){let t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Ae.workingColorSpace}var Oc={clone:$s,merge:Ri},Sg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Tg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Me=class extends Cn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Sg,this.fragmentShader=Tg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=$s(t.uniforms),this.uniformsGroups=bg(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let n in this.uniforms){let o=this.uniforms[n].value;o&&o.isTexture?e.uniforms[n]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[n]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[n]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[n]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[n]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[n]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[n]={type:"m4",value:o.toArray()}:e.uniforms[n]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let n in this.extensions)this.extensions[n]===!0&&(i[n]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}},Xo=class extends fi{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new xe,this.projectionMatrix=new xe,this.projectionMatrixInverse=new xe,this.coordinateSystem=Wi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},ms=new z,Rd=new Kt,Id=new Kt,qe=class extends Xo{constructor(t=50,e=1,i=.1,n=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=n,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=wl*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Wh*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return wl*2*Math.atan(Math.tan(Wh*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){ms.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ms.x,ms.y).multiplyScalar(-t/ms.z),ms.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(ms.x,ms.y).multiplyScalar(-t/ms.z)}getViewSize(t,e){return this.getViewBounds(t,Rd,Id),e.subVectors(Id,Rd)}setViewOffset(t,e,i,n,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Wh*.5*this.fov)/this.zoom,i=2*e,n=this.aspect*i,r=-.5*n,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*n/c,e-=o.offsetY*i/l,n*=o.width/c,i*=o.height/l}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+n,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Pr=-90,Nr=1,vs=class extends fi{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let n=new qe(Pr,Nr,t,e);n.layers=this.layers,this.add(n);let r=new qe(Pr,Nr,t,e);r.layers=this.layers,this.add(r);let o=new qe(Pr,Nr,t,e);o.layers=this.layers,this.add(o);let a=new qe(Pr,Nr,t,e);a.layers=this.layers,this.add(a);let c=new qe(Pr,Nr,t,e);c.layers=this.layers,this.add(c);let l=new qe(Pr,Nr,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,n,r,o,a,c]=e;for(let l of e)this.remove(l);if(t===Wi)i.up.set(0,1,0),i.lookAt(1,0,0),n.up.set(0,1,0),n.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===zo)i.up.set(0,-1,0),i.lookAt(-1,0,0),n.up.set(0,-1,0),n.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:n}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),m=t.getActiveMipmapLevel(),d=t.xr.enabled;t.xr.enabled=!1;let x=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,n),t.render(e,r),t.setRenderTarget(i,1,n),t.render(e,o),t.setRenderTarget(i,2,n),t.render(e,a),t.setRenderTarget(i,3,n),t.render(e,c),t.setRenderTarget(i,4,n),t.render(e,l),i.texture.generateMipmaps=x,t.setRenderTarget(i,5,n),t.render(e,h),t.setRenderTarget(u,f,m),t.xr.enabled=d,i.texture.needsPMREMUpdate=!0}},Yo=class extends vi{constructor(t=[],e=js,i,n,r,o,a,c,l,h){super(t,e,i,n,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},_s=class extends Ci{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},n=[i,i,i,i,i,i];this.texture=new Yo(n),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},n=new qr(5,5,5),r=new Me({name:"CubemapFromEquirect",uniforms:$s(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:_i,blending:ts});r.uniforms.tEquirect.value=e;let o=new ae(n,r),a=e.minFilter;return e.minFilter===Xi&&(e.minFilter=Ye),new vs(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,i=!0,n=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,n);t.setRenderTarget(r)}},Ie=class extends fi{constructor(){super(),this.isGroup=!0,this.type="Group"}},Eg={type:"move"},Xr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ie,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ie,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ie,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new z),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let n=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(let x of t.hand.values()){let g=e.getJointPose(x,i),p=this._getHandJoint(l,x);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],f=h.position.distanceTo(u.position),m=.02,d=.005;l.inputState.pinching&&f>m+d?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&f<=m-d&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(n=e.getPose(t.targetRaySpace,i),n===null&&r!==null&&(n=r),n!==null&&(a.matrix.fromArray(n.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,n.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(n.linearVelocity)):a.hasLinearVelocity=!1,n.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(n.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Eg)))}return a!==null&&(a.visible=n!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new Ie;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},Qo=class s{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Zt(t),this.density=e}clone(){return new s(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var As=class extends fi{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new nn,this.environmentIntensity=1,this.environmentRotation=new nn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}},El=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Ml,this.updateRanges=[],this.version=0,this.uuid=xs()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let n=0,r=this.stride;n<r;n++)this.array[t+n]=e.array[i+n];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=xs()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(e,this.stride);return i.setUsage(this.usage),i}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=xs()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Ui=new z,Zo=class s{constructor(t,e,i,n=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=n}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)Ui.fromBufferAttribute(this,e),Ui.applyMatrix4(t),this.setXYZ(e,Ui.x,Ui.y,Ui.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Ui.fromBufferAttribute(this,e),Ui.applyNormalMatrix(t),this.setXYZ(e,Ui.x,Ui.y,Ui.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Ui.fromBufferAttribute(this,e),Ui.transformDirection(t),this.setXYZ(e,Ui.x,Ui.y,Ui.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=En(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=Ne(i,this.array)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=Ne(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=Ne(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=Ne(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=Ne(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=En(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=En(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=En(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=En(e,this.array)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=Ne(e,this.array),i=Ne(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=Ne(e,this.array),i=Ne(i,this.array),n=Ne(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=n,this}setXYZW(t,e,i,n,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=Ne(e,this.array),i=Ne(i,this.array),n=Ne(n,this.array),r=Ne(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=n,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let n=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[n+r])}return new Xe(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new s(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let n=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[n+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Ys=class extends Cn{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Zt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Ur,Do=new z,kr=new z,Or=new z,Fr=new Kt,Ro=new Kt,Pp=new xe,ol=new z,Io=new z,al=new z,Ld=new Kt,fu=new Kt,Pd=new Kt,Yr=class extends fi{constructor(t=new Ys){if(super(),this.isSprite=!0,this.type="Sprite",Ur===void 0){Ur=new je;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new El(e,5);Ur.setIndex([0,1,2,0,2,3]),Ur.setAttribute("position",new Zo(i,3,0,!1)),Ur.setAttribute("uv",new Zo(i,2,3,!1))}this.geometry=Ur,this.material=t,this.center=new Kt(.5,.5),this.count=1}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),kr.setFromMatrixScale(this.matrixWorld),Pp.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Or.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&kr.multiplyScalar(-Or.z);let i=this.material.rotation,n,r;i!==0&&(r=Math.cos(i),n=Math.sin(i));let o=this.center;ll(ol.set(-.5,-.5,0),Or,o,kr,n,r),ll(Io.set(.5,-.5,0),Or,o,kr,n,r),ll(al.set(.5,.5,0),Or,o,kr,n,r),Ld.set(0,0),fu.set(1,0),Pd.set(1,1);let a=t.ray.intersectTriangle(ol,Io,al,!1,Do);if(a===null&&(ll(Io.set(-.5,.5,0),Or,o,kr,n,r),fu.set(0,1),a=t.ray.intersectTriangle(ol,al,Io,!1,Do),a===null))return;let c=t.ray.origin.distanceTo(Do);c<t.near||c>t.far||e.push({distance:c,point:Do.clone(),uv:qn.getInterpolation(Do,ol,Io,al,Ld,fu,Pd,new Kt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}};function ll(s,t,e,i,n,r){Fr.subVectors(s,e).addScalar(.5).multiply(i),n!==void 0?(Ro.x=r*Fr.x-n*Fr.y,Ro.y=n*Fr.x+r*Fr.y):Ro.copy(Fr),s.copy(t),s.x+=Ro.x,s.y+=Ro.y,s.applyMatrix4(Pp)}var ki=class extends vi{constructor(t=null,e=1,i=1,n,r,o,a,c,l=qi,h=qi,u,f){super(null,o,a,c,l,h,n,r,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var sn=class extends Xe{constructor(t,e,i,n=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=n}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},zr=new xe,Nd=new xe,cl=[],Ud=new Ei,Cg=new xe,Lo=new ae,Po=new $e,jo=class extends ae{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new sn(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let n=0;n<i;n++)this.setMatrixAt(n,Cg)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Ei),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,zr),Ud.copy(t.boundingBox).applyMatrix4(zr),this.boundingBox.union(Ud)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new $e),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,zr),Po.copy(t.boundingSphere).applyMatrix4(zr),this.boundingSphere.union(Po)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,n=this.morphTexture.source.data.data,r=i.length+1,o=t*r+1;for(let a=0;a<i.length;a++)i[a]=n[o+a]}raycast(t,e){let i=this.matrixWorld,n=this.count;if(Lo.geometry=this.geometry,Lo.material=this.material,Lo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Po.copy(this.boundingSphere),Po.applyMatrix4(i),t.ray.intersectsSphere(Po)!==!1))for(let r=0;r<n;r++){this.getMatrixAt(r,zr),Nd.multiplyMatrices(i,zr),Lo.matrixWorld=Nd,Lo.raycast(t,cl);for(let o=0,a=cl.length;o<a;o++){let c=cl[o];c.instanceId=r,c.object=this,e.push(c)}cl.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new sn(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let i=e.morphTargetInfluences,n=i.length+1;this.morphTexture===null&&(this.morphTexture=new ki(new Float32Array(n*this.count),n,this.count,oc,en));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<i.length;l++)o+=i[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=n*t;r[c]=a,r.set(i,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},du=new z,Dg=new z,Rg=new pe,Gi=class{constructor(t=new z(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,n){return this.normal.set(t,e,i),this.constant=n,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let n=du.subVectors(i,e).cross(Dg.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(n,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let i=t.delta(du),n=this.normal.dot(i);if(n===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/n;return r<0||r>1?null:e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||Rg.getNormalMatrix(t),n=this.coplanarPoint(du).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-n.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Hs=new $e,Ig=new Kt(.5,.5),hl=new z,Ms=class{constructor(t=new Gi,e=new Gi,i=new Gi,n=new Gi,r=new Gi,o=new Gi){this.planes=[t,e,i,n,r,o]}set(t,e,i,n,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(n),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Wi,i=!1){let n=this.planes,r=t.elements,o=r[0],a=r[1],c=r[2],l=r[3],h=r[4],u=r[5],f=r[6],m=r[7],d=r[8],x=r[9],g=r[10],p=r[11],y=r[12],A=r[13],_=r[14],M=r[15];if(n[0].setComponents(l-o,m-h,p-d,M-y).normalize(),n[1].setComponents(l+o,m+h,p+d,M+y).normalize(),n[2].setComponents(l+a,m+u,p+x,M+A).normalize(),n[3].setComponents(l-a,m-u,p-x,M-A).normalize(),i)n[4].setComponents(c,f,g,_).normalize(),n[5].setComponents(l-c,m-f,p-g,M-_).normalize();else if(n[4].setComponents(l-c,m-f,p-g,M-_).normalize(),e===Wi)n[5].setComponents(l+c,m+f,p+g,M+_).normalize();else if(e===zo)n[5].setComponents(c,f,g,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Hs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Hs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Hs)}intersectsSprite(t){Hs.center.set(0,0,0);let e=Ig.distanceTo(t.center);return Hs.radius=.7071067811865476+e,Hs.applyMatrix4(t.matrixWorld),this.intersectsSphere(Hs)}intersectsSphere(t){let e=this.planes,i=t.center,n=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<n)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let n=e[i];if(hl.x=n.normal.x>0?t.max.x:t.min.x,hl.y=n.normal.y>0?t.max.y:t.min.y,hl.z=n.normal.z>0?t.max.z:t.min.z,n.distanceToPoint(hl)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Sn=new xe,Tn=new Ms,Cl=class s{constructor(){this.coordinateSystem=Wi}intersectsObject(t,e){if(!e.isArrayCamera||e.cameras.length===0)return!1;for(let i=0;i<e.cameras.length;i++){let n=e.cameras[i];if(Sn.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),Tn.setFromProjectionMatrix(Sn,n.coordinateSystem,n.reversedDepth),Tn.intersectsObject(t))return!0}return!1}intersectsSprite(t,e){if(!e||!e.cameras||e.cameras.length===0)return!1;for(let i=0;i<e.cameras.length;i++){let n=e.cameras[i];if(Sn.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),Tn.setFromProjectionMatrix(Sn,n.coordinateSystem,n.reversedDepth),Tn.intersectsSprite(t))return!0}return!1}intersectsSphere(t,e){if(!e||!e.cameras||e.cameras.length===0)return!1;for(let i=0;i<e.cameras.length;i++){let n=e.cameras[i];if(Sn.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),Tn.setFromProjectionMatrix(Sn,n.coordinateSystem,n.reversedDepth),Tn.intersectsSphere(t))return!0}return!1}intersectsBox(t,e){if(!e||!e.cameras||e.cameras.length===0)return!1;for(let i=0;i<e.cameras.length;i++){let n=e.cameras[i];if(Sn.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),Tn.setFromProjectionMatrix(Sn,n.coordinateSystem,n.reversedDepth),Tn.intersectsBox(t))return!0}return!1}containsPoint(t,e){if(!e||!e.cameras||e.cameras.length===0)return!1;for(let i=0;i<e.cameras.length;i++){let n=e.cameras[i];if(Sn.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),Tn.setFromProjectionMatrix(Sn,n.coordinateSystem,n.reversedDepth),Tn.containsPoint(t))return!0}return!1}clone(){return new s}};function pu(s,t){return s-t}function Lg(s,t){return s.z-t.z}function Pg(s,t){return t.z-s.z}var Tu=class{constructor(){this.index=0,this.pool=[],this.list=[]}push(t,e,i,n){let r=this.pool,o=this.list;this.index>=r.length&&r.push({start:-1,count:-1,z:-1,index:-1});let a=r[this.index];o.push(a),this.index++,a.start=t,a.count=e,a.z=i,a.index=n}reset(){this.list.length=0,this.index=0}},Hi=new xe,Ng=new Zt(1,1,1),kd=new Ms,Ug=new Cl,ul=new Ei,Gs=new $e,No=new z,Od=new z,kg=new z,mu=new Tu,Ti=new ae,fl=[];function Og(s,t,e=0){let i=t.itemSize;if(s.isInterleavedBufferAttribute||s.array.constructor!==t.array.constructor){let n=s.count;for(let r=0;r<n;r++)for(let o=0;o<i;o++)t.setComponent(r+e,o,s.getComponent(r,o))}else t.array.set(s.array,e*i);t.needsUpdate=!0}function Ws(s,t){if(s.constructor!==t.constructor){let e=Math.min(s.length,t.length);for(let i=0;i<e;i++)t[i]=s[i]}else{let e=Math.min(s.length,t.length);t.set(new s.constructor(s.buffer,0,e))}}var Jo=class extends ae{constructor(t,e,i=e*2,n){super(new je,n),this.isBatchedMesh=!0,this.perObjectFrustumCulled=!0,this.sortObjects=!0,this.boundingBox=null,this.boundingSphere=null,this.customSort=null,this._instanceInfo=[],this._geometryInfo=[],this._availableInstanceIds=[],this._availableGeometryIds=[],this._nextIndexStart=0,this._nextVertexStart=0,this._geometryCount=0,this._visibilityChanged=!0,this._geometryInitialized=!1,this._maxInstanceCount=t,this._maxVertexCount=e,this._maxIndexCount=i,this._multiDrawCounts=new Int32Array(t),this._multiDrawStarts=new Int32Array(t),this._multiDrawCount=0,this._multiDrawInstances=null,this._matricesTexture=null,this._indirectTexture=null,this._colorsTexture=null,this._initMatricesTexture(),this._initIndirectTexture()}get maxInstanceCount(){return this._maxInstanceCount}get instanceCount(){return this._instanceInfo.length-this._availableInstanceIds.length}get unusedVertexCount(){return this._maxVertexCount-this._nextVertexStart}get unusedIndexCount(){return this._maxIndexCount-this._nextIndexStart}_initMatricesTexture(){let t=Math.sqrt(this._maxInstanceCount*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4),i=new ki(e,t,t,ui,en);this._matricesTexture=i}_initIndirectTexture(){let t=Math.sqrt(this._maxInstanceCount);t=Math.ceil(t);let e=new Uint32Array(t*t),i=new ki(e,t,t,la,is);this._indirectTexture=i}_initColorsTexture(){let t=Math.sqrt(this._maxInstanceCount);t=Math.ceil(t);let e=new Float32Array(t*t*4).fill(1),i=new ki(e,t,t,ui,en);i.colorSpace=Ae.workingColorSpace,this._colorsTexture=i}_initializeGeometry(t){let e=this.geometry,i=this._maxVertexCount,n=this._maxIndexCount;if(this._geometryInitialized===!1){for(let r in t.attributes){let o=t.getAttribute(r),{array:a,itemSize:c,normalized:l}=o,h=new a.constructor(i*c),u=new Xe(h,c,l);e.setAttribute(r,u)}if(t.getIndex()!==null){let r=i>65535?new Uint32Array(n):new Uint16Array(n);e.setIndex(new Xe(r,1))}this._geometryInitialized=!0}}_validateGeometry(t){let e=this.geometry;if(!!t.getIndex()!=!!e.getIndex())throw new Error('THREE.BatchedMesh: All geometries must consistently have "index".');for(let i in e.attributes){if(!t.hasAttribute(i))throw new Error(`THREE.BatchedMesh: Added geometry missing "${i}". All geometries must have consistent attributes.`);let n=t.getAttribute(i),r=e.getAttribute(i);if(n.itemSize!==r.itemSize||n.normalized!==r.normalized)throw new Error("THREE.BatchedMesh: All attributes must have a consistent itemSize and normalized value.")}}validateInstanceId(t){let e=this._instanceInfo;if(t<0||t>=e.length||e[t].active===!1)throw new Error(`THREE.BatchedMesh: Invalid instanceId ${t}. Instance is either out of range or has been deleted.`)}validateGeometryId(t){let e=this._geometryInfo;if(t<0||t>=e.length||e[t].active===!1)throw new Error(`THREE.BatchedMesh: Invalid geometryId ${t}. Geometry is either out of range or has been deleted.`)}setCustomSort(t){return this.customSort=t,this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ei);let t=this.boundingBox,e=this._instanceInfo;t.makeEmpty();for(let i=0,n=e.length;i<n;i++){if(e[i].active===!1)continue;let r=e[i].geometryIndex;this.getMatrixAt(i,Hi),this.getBoundingBoxAt(r,ul).applyMatrix4(Hi),t.union(ul)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new $e);let t=this.boundingSphere,e=this._instanceInfo;t.makeEmpty();for(let i=0,n=e.length;i<n;i++){if(e[i].active===!1)continue;let r=e[i].geometryIndex;this.getMatrixAt(i,Hi),this.getBoundingSphereAt(r,Gs).applyMatrix4(Hi),t.union(Gs)}}addInstance(t){if(this._instanceInfo.length>=this.maxInstanceCount&&this._availableInstanceIds.length===0)throw new Error("THREE.BatchedMesh: Maximum item count reached.");let i={visible:!0,active:!0,geometryIndex:t},n=null;this._availableInstanceIds.length>0?(this._availableInstanceIds.sort(pu),n=this._availableInstanceIds.shift(),this._instanceInfo[n]=i):(n=this._instanceInfo.length,this._instanceInfo.push(i));let r=this._matricesTexture;Hi.identity().toArray(r.image.data,n*16),r.needsUpdate=!0;let o=this._colorsTexture;return o&&(Ng.toArray(o.image.data,n*4),o.needsUpdate=!0),this._visibilityChanged=!0,n}addGeometry(t,e=-1,i=-1){this._initializeGeometry(t),this._validateGeometry(t);let n={vertexStart:-1,vertexCount:-1,reservedVertexCount:-1,indexStart:-1,indexCount:-1,reservedIndexCount:-1,start:-1,count:-1,boundingBox:null,boundingSphere:null,active:!0},r=this._geometryInfo;n.vertexStart=this._nextVertexStart,n.reservedVertexCount=e===-1?t.getAttribute("position").count:e;let o=t.getIndex();if(o!==null&&(n.indexStart=this._nextIndexStart,n.reservedIndexCount=i===-1?o.count:i),n.indexStart!==-1&&n.indexStart+n.reservedIndexCount>this._maxIndexCount||n.vertexStart+n.reservedVertexCount>this._maxVertexCount)throw new Error("THREE.BatchedMesh: Reserved space request exceeds the maximum buffer size.");let c;return this._availableGeometryIds.length>0?(this._availableGeometryIds.sort(pu),c=this._availableGeometryIds.shift(),r[c]=n):(c=this._geometryCount,this._geometryCount++,r.push(n)),this.setGeometryAt(c,t),this._nextIndexStart=n.indexStart+n.reservedIndexCount,this._nextVertexStart=n.vertexStart+n.reservedVertexCount,c}setGeometryAt(t,e){if(t>=this._geometryCount)throw new Error("THREE.BatchedMesh: Maximum geometry count reached.");this._validateGeometry(e);let i=this.geometry,n=i.getIndex()!==null,r=i.getIndex(),o=e.getIndex(),a=this._geometryInfo[t];if(n&&o.count>a.reservedIndexCount||e.attributes.position.count>a.reservedVertexCount)throw new Error("THREE.BatchedMesh: Reserved space not large enough for provided geometry.");let c=a.vertexStart,l=a.reservedVertexCount;a.vertexCount=e.getAttribute("position").count;for(let h in i.attributes){let u=e.getAttribute(h),f=i.getAttribute(h);Og(u,f,c);let m=u.itemSize;for(let d=u.count,x=l;d<x;d++){let g=c+d;for(let p=0;p<m;p++)f.setComponent(g,p,0)}f.needsUpdate=!0,f.addUpdateRange(c*m,l*m)}if(n){let h=a.indexStart,u=a.reservedIndexCount;a.indexCount=e.getIndex().count;for(let f=0;f<o.count;f++)r.setX(h+f,c+o.getX(f));for(let f=o.count,m=u;f<m;f++)r.setX(h+f,c);r.needsUpdate=!0,r.addUpdateRange(h,a.reservedIndexCount)}return a.start=n?a.indexStart:a.vertexStart,a.count=n?a.indexCount:a.vertexCount,a.boundingBox=null,e.boundingBox!==null&&(a.boundingBox=e.boundingBox.clone()),a.boundingSphere=null,e.boundingSphere!==null&&(a.boundingSphere=e.boundingSphere.clone()),this._visibilityChanged=!0,t}deleteGeometry(t){let e=this._geometryInfo;if(t>=e.length||e[t].active===!1)return this;let i=this._instanceInfo;for(let n=0,r=i.length;n<r;n++)i[n].active&&i[n].geometryIndex===t&&this.deleteInstance(n);return e[t].active=!1,this._availableGeometryIds.push(t),this._visibilityChanged=!0,this}deleteInstance(t){return this.validateInstanceId(t),this._instanceInfo[t].active=!1,this._availableInstanceIds.push(t),this._visibilityChanged=!0,this}optimize(){let t=0,e=0,i=this._geometryInfo,n=i.map((o,a)=>a).sort((o,a)=>i[o].vertexStart-i[a].vertexStart),r=this.geometry;for(let o=0,a=i.length;o<a;o++){let c=n[o],l=i[c];if(l.active!==!1){if(r.index!==null){if(l.indexStart!==e){let{indexStart:h,vertexStart:u,reservedIndexCount:f}=l,m=r.index,d=m.array,x=t-u;for(let g=h;g<h+f;g++)d[g]=d[g]+x;m.array.copyWithin(e,h,h+f),m.addUpdateRange(e,f),l.indexStart=e}e+=l.reservedIndexCount}if(l.vertexStart!==t){let{vertexStart:h,reservedVertexCount:u}=l,f=r.attributes;for(let m in f){let d=f[m],{array:x,itemSize:g}=d;x.copyWithin(t*g,h*g,(h+u)*g),d.addUpdateRange(t*g,u*g)}l.vertexStart=t}t+=l.reservedVertexCount,l.start=r.index?l.indexStart:l.vertexStart,this._nextIndexStart=r.index?l.indexStart+l.reservedIndexCount:0,this._nextVertexStart=l.vertexStart+l.reservedVertexCount}}return this}getBoundingBoxAt(t,e){if(t>=this._geometryCount)return null;let i=this.geometry,n=this._geometryInfo[t];if(n.boundingBox===null){let r=new Ei,o=i.index,a=i.attributes.position;for(let c=n.start,l=n.start+n.count;c<l;c++){let h=c;o&&(h=o.getX(h)),r.expandByPoint(No.fromBufferAttribute(a,h))}n.boundingBox=r}return e.copy(n.boundingBox),e}getBoundingSphereAt(t,e){if(t>=this._geometryCount)return null;let i=this.geometry,n=this._geometryInfo[t];if(n.boundingSphere===null){let r=new $e;this.getBoundingBoxAt(t,ul),ul.getCenter(r.center);let o=i.index,a=i.attributes.position,c=0;for(let l=n.start,h=n.start+n.count;l<h;l++){let u=l;o&&(u=o.getX(u)),No.fromBufferAttribute(a,u),c=Math.max(c,r.center.distanceToSquared(No))}r.radius=Math.sqrt(c),n.boundingSphere=r}return e.copy(n.boundingSphere),e}setMatrixAt(t,e){this.validateInstanceId(t);let i=this._matricesTexture,n=this._matricesTexture.image.data;return e.toArray(n,t*16),i.needsUpdate=!0,this}getMatrixAt(t,e){return this.validateInstanceId(t),e.fromArray(this._matricesTexture.image.data,t*16)}setColorAt(t,e){return this.validateInstanceId(t),this._colorsTexture===null&&this._initColorsTexture(),e.toArray(this._colorsTexture.image.data,t*4),this._colorsTexture.needsUpdate=!0,this}getColorAt(t,e){return this.validateInstanceId(t),e.fromArray(this._colorsTexture.image.data,t*4)}setVisibleAt(t,e){return this.validateInstanceId(t),this._instanceInfo[t].visible===e?this:(this._instanceInfo[t].visible=e,this._visibilityChanged=!0,this)}getVisibleAt(t){return this.validateInstanceId(t),this._instanceInfo[t].visible}setGeometryIdAt(t,e){return this.validateInstanceId(t),this.validateGeometryId(e),this._instanceInfo[t].geometryIndex=e,this}getGeometryIdAt(t){return this.validateInstanceId(t),this._instanceInfo[t].geometryIndex}getGeometryRangeAt(t,e={}){this.validateGeometryId(t);let i=this._geometryInfo[t];return e.vertexStart=i.vertexStart,e.vertexCount=i.vertexCount,e.reservedVertexCount=i.reservedVertexCount,e.indexStart=i.indexStart,e.indexCount=i.indexCount,e.reservedIndexCount=i.reservedIndexCount,e.start=i.start,e.count=i.count,e}setInstanceCount(t){let e=this._availableInstanceIds,i=this._instanceInfo;for(e.sort(pu);e[e.length-1]===i.length-1;)i.pop(),e.pop();if(t<i.length)throw new Error(`BatchedMesh: Instance ids outside the range ${t} are being used. Cannot shrink instance count.`);let n=new Int32Array(t),r=new Int32Array(t);Ws(this._multiDrawCounts,n),Ws(this._multiDrawStarts,r),this._multiDrawCounts=n,this._multiDrawStarts=r,this._maxInstanceCount=t;let o=this._indirectTexture,a=this._matricesTexture,c=this._colorsTexture;o.dispose(),this._initIndirectTexture(),Ws(o.image.data,this._indirectTexture.image.data),a.dispose(),this._initMatricesTexture(),Ws(a.image.data,this._matricesTexture.image.data),c&&(c.dispose(),this._initColorsTexture(),Ws(c.image.data,this._colorsTexture.image.data))}setGeometrySize(t,e){let i=[...this._geometryInfo].filter(a=>a.active);if(Math.max(...i.map(a=>a.vertexStart+a.reservedVertexCount))>t)throw new Error(`BatchedMesh: Geometry vertex values are being used outside the range ${e}. Cannot shrink further.`);if(this.geometry.index&&Math.max(...i.map(c=>c.indexStart+c.reservedIndexCount))>e)throw new Error(`BatchedMesh: Geometry index values are being used outside the range ${e}. Cannot shrink further.`);let r=this.geometry;r.dispose(),this._maxVertexCount=t,this._maxIndexCount=e,this._geometryInitialized&&(this._geometryInitialized=!1,this.geometry=new je,this._initializeGeometry(r));let o=this.geometry;r.index&&Ws(r.index.array,o.index.array);for(let a in r.attributes)Ws(r.attributes[a].array,o.attributes[a].array)}raycast(t,e){let i=this._instanceInfo,n=this._geometryInfo,r=this.matrixWorld,o=this.geometry;Ti.material=this.material,Ti.geometry.index=o.index,Ti.geometry.attributes=o.attributes,Ti.geometry.boundingBox===null&&(Ti.geometry.boundingBox=new Ei),Ti.geometry.boundingSphere===null&&(Ti.geometry.boundingSphere=new $e);for(let a=0,c=i.length;a<c;a++){if(!i[a].visible||!i[a].active)continue;let l=i[a].geometryIndex,h=n[l];Ti.geometry.setDrawRange(h.start,h.count),this.getMatrixAt(a,Ti.matrixWorld).premultiply(r),this.getBoundingBoxAt(l,Ti.geometry.boundingBox),this.getBoundingSphereAt(l,Ti.geometry.boundingSphere),Ti.raycast(t,fl);for(let u=0,f=fl.length;u<f;u++){let m=fl[u];m.object=this,m.batchId=a,e.push(m)}fl.length=0}Ti.material=null,Ti.geometry.index=null,Ti.geometry.attributes={},Ti.geometry.setDrawRange(0,1/0)}copy(t){return super.copy(t),this.geometry=t.geometry.clone(),this.perObjectFrustumCulled=t.perObjectFrustumCulled,this.sortObjects=t.sortObjects,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this._geometryInfo=t._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox!==null?e.boundingBox.clone():null,boundingSphere:e.boundingSphere!==null?e.boundingSphere.clone():null})),this._instanceInfo=t._instanceInfo.map(e=>({...e})),this._availableInstanceIds=t._availableInstanceIds.slice(),this._availableGeometryIds=t._availableGeometryIds.slice(),this._nextIndexStart=t._nextIndexStart,this._nextVertexStart=t._nextVertexStart,this._geometryCount=t._geometryCount,this._maxInstanceCount=t._maxInstanceCount,this._maxVertexCount=t._maxVertexCount,this._maxIndexCount=t._maxIndexCount,this._geometryInitialized=t._geometryInitialized,this._multiDrawCounts=t._multiDrawCounts.slice(),this._multiDrawStarts=t._multiDrawStarts.slice(),this._indirectTexture=t._indirectTexture.clone(),this._indirectTexture.image.data=this._indirectTexture.image.data.slice(),this._matricesTexture=t._matricesTexture.clone(),this._matricesTexture.image.data=this._matricesTexture.image.data.slice(),this._colorsTexture!==null&&(this._colorsTexture=t._colorsTexture.clone(),this._colorsTexture.image.data=this._colorsTexture.image.data.slice()),this}dispose(){this.geometry.dispose(),this._matricesTexture.dispose(),this._matricesTexture=null,this._indirectTexture.dispose(),this._indirectTexture=null,this._colorsTexture!==null&&(this._colorsTexture.dispose(),this._colorsTexture=null)}onBeforeRender(t,e,i,n,r){if(!this._visibilityChanged&&!this.perObjectFrustumCulled&&!this.sortObjects)return;let o=n.getIndex(),a=o===null?1:o.array.BYTES_PER_ELEMENT,c=this._instanceInfo,l=this._multiDrawStarts,h=this._multiDrawCounts,u=this._geometryInfo,f=this.perObjectFrustumCulled,m=this._indirectTexture,d=m.image.data,x=i.isArrayCamera?Ug:kd;f&&!i.isArrayCamera&&(Hi.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse).multiply(this.matrixWorld),kd.setFromProjectionMatrix(Hi,i.coordinateSystem,i.reversedDepth));let g=0;if(this.sortObjects){Hi.copy(this.matrixWorld).invert(),No.setFromMatrixPosition(i.matrixWorld).applyMatrix4(Hi),Od.set(0,0,-1).transformDirection(i.matrixWorld).transformDirection(Hi);for(let A=0,_=c.length;A<_;A++)if(c[A].visible&&c[A].active){let M=c[A].geometryIndex;this.getMatrixAt(A,Hi),this.getBoundingSphereAt(M,Gs).applyMatrix4(Hi);let w=!1;if(f&&(w=!x.intersectsSphere(Gs,i)),!w){let S=u[M],E=kg.subVectors(Gs.center,No).dot(Od);mu.push(S.start,S.count,E,A)}}let p=mu.list,y=this.customSort;y===null?p.sort(r.transparent?Pg:Lg):y.call(this,p,i);for(let A=0,_=p.length;A<_;A++){let M=p[A];l[g]=M.start*a,h[g]=M.count,d[g]=M.index,g++}mu.reset()}else for(let p=0,y=c.length;p<y;p++)if(c[p].visible&&c[p].active){let A=c[p].geometryIndex,_=!1;if(f&&(this.getMatrixAt(p,Hi),this.getBoundingSphereAt(A,Gs).applyMatrix4(Hi),_=!x.intersectsSphere(Gs,i)),!_){let M=u[A];l[g]=M.start*a,h[g]=M.count,d[g]=p,g++}}m.needsUpdate=!0,this._multiDrawCount=g,this._visibilityChanged=!1}onBeforeShadow(t,e,i,n,r,o){this.onBeforeRender(t,null,n,r,o)}},Qr=class extends Cn{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Zt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Dl=new z,Rl=new z,Fd=new xe,Uo=new Ho,dl=new $e,gu=new z,zd=new z,Il=class extends fi{constructor(t=new je,e=new Qr){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[0];for(let n=1,r=e.count;n<r;n++)Dl.fromBufferAttribute(e,n-1),Rl.fromBufferAttribute(e,n),i[n]=i[n-1],i[n]+=Dl.distanceTo(Rl);t.setAttribute("lineDistance",new He(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){let i=this.geometry,n=this.matrixWorld,r=t.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),dl.copy(i.boundingSphere),dl.applyMatrix4(n),dl.radius+=r,t.ray.intersectsSphere(dl)===!1)return;Fd.copy(n).invert(),Uo.copy(t.ray).applyMatrix4(Fd);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,h=i.index,f=i.attributes.position;if(h!==null){let m=Math.max(0,o.start),d=Math.min(h.count,o.start+o.count);for(let x=m,g=d-1;x<g;x+=l){let p=h.getX(x),y=h.getX(x+1),A=pl(this,t,Uo,c,p,y,x);A&&e.push(A)}if(this.isLineLoop){let x=h.getX(d-1),g=h.getX(m),p=pl(this,t,Uo,c,x,g,d-1);p&&e.push(p)}}else{let m=Math.max(0,o.start),d=Math.min(f.count,o.start+o.count);for(let x=m,g=d-1;x<g;x+=l){let p=pl(this,t,Uo,c,x,x+1,x);p&&e.push(p)}if(this.isLineLoop){let x=pl(this,t,Uo,c,d-1,m,d-1);x&&e.push(x)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=n.length;r<o;r++){let a=n[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function pl(s,t,e,i,n,r,o){let a=s.geometry.attributes.position;if(Dl.fromBufferAttribute(a,n),Rl.fromBufferAttribute(a,r),e.distanceSqToSegment(Dl,Rl,gu,zd)>i)return;gu.applyMatrix4(s.matrixWorld);let l=t.ray.origin.distanceTo(gu);if(!(l<t.near||l>t.far))return{distance:l,point:zd.clone().applyMatrix4(s.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:s}}var Bd=new z,Vd=new z,Ko=class extends Il{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[];for(let n=0,r=e.count;n<r;n+=2)Bd.fromBufferAttribute(e,n),Vd.fromBufferAttribute(e,n+1),i[n]=n===0?0:i[n-1],i[n+1]=i[n]+Bd.distanceTo(Vd);t.setAttribute("lineDistance",new He(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var $o=class extends vi{constructor(t,e,i,n,r,o,a,c,l){super(t,e,i,n,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},ta=class extends vi{constructor(t,e,i=is,n,r,o,a=qi,c=qi,l,h=Vr,u=1){if(h!==Vr&&h!==$r)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:u};super(f,n,r,o,a,c,h,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Gr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},ea=class extends vi{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}};var ia=class s extends je{constructor(t=1,e=32,i=0,n=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:n},e=Math.max(3,e);let r=[],o=[],a=[],c=[],l=new z,h=new Kt;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let u=0,f=3;u<=e;u++,f+=3){let m=i+u/e*n;l.x=t*Math.cos(m),l.y=t*Math.sin(m),o.push(l.x,l.y,l.z),a.push(0,0,1),h.x=(o[f]/t+1)/2,h.y=(o[f+1]/t+1)/2,c.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new He(o,3)),this.setAttribute("normal",new He(a,3)),this.setAttribute("uv",new He(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.segments,t.thetaStart,t.thetaLength)}};var Ll=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,n=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)i=this.getPoint(o/t),r+=i.distanceTo(n),e.push(r),n=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let i=this.getLengths(),n=0,r=i.length,o;e?o=e:o=t*i[r-1];let a=0,c=r-1,l;for(;a<=c;)if(n=Math.floor(a+(c-a)/2),l=i[n]-o,l<0)a=n+1;else if(l>0)c=n-1;else{c=n;break}if(n=c,i[n]===o)return n/(r-1);let h=i[n],f=i[n+1]-h,m=(o-h)/f;return(n+m)/(r-1)}getTangent(t,e){let n=t-1e-4,r=t+1e-4;n<0&&(n=0),r>1&&(r=1);let o=this.getPoint(n),a=this.getPoint(r),c=e||(o.isVector2?new Kt:new z);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){let i=new z,n=[],r=[],o=[],a=new z,c=new xe;for(let m=0;m<=t;m++){let d=m/t;n[m]=this.getTangentAt(d,new z)}r[0]=new z,o[0]=new z;let l=Number.MAX_VALUE,h=Math.abs(n[0].x),u=Math.abs(n[0].y),f=Math.abs(n[0].z);h<=l&&(l=h,i.set(1,0,0)),u<=l&&(l=u,i.set(0,1,0)),f<=l&&i.set(0,0,1),a.crossVectors(n[0],i).normalize(),r[0].crossVectors(n[0],a),o[0].crossVectors(n[0],r[0]);for(let m=1;m<=t;m++){if(r[m]=r[m-1].clone(),o[m]=o[m-1].clone(),a.crossVectors(n[m-1],n[m]),a.length()>Number.EPSILON){a.normalize();let d=Math.acos(ge(n[m-1].dot(n[m]),-1,1));r[m].applyMatrix4(c.makeRotationAxis(a,d))}o[m].crossVectors(n[m],r[m])}if(e===!0){let m=Math.acos(ge(r[0].dot(r[t]),-1,1));m/=t,n[0].dot(a.crossVectors(r[0],r[t]))>0&&(m=-m);for(let d=1;d<=t;d++)r[d].applyMatrix4(c.makeRotationAxis(n[d],m*d)),o[d].crossVectors(n[d],r[d])}return{tangents:n,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}};function Yu(){let s=0,t=0,e=0,i=0;function n(r,o,a,c){s=r,t=a,e=-3*r+3*o-2*a-c,i=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){n(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,h,u){let f=(o-r)/l-(a-r)/(l+h)+(a-o)/h,m=(a-o)/h-(c-o)/(h+u)+(c-a)/u;f*=h,m*=h,n(o,a,f,m)},calc:function(r){let o=r*r,a=o*r;return s+t*r+e*o+i*a}}}var ml=new z,xu=new Yu,yu=new Yu,vu=new Yu,Qs=class extends Ll{constructor(t=[],e=!1,i="centripetal",n=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=n}getPoint(t,e=new z){let i=e,n=this.points,r=n.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,h;this.closed||a>0?l=n[(a-1)%r]:(ml.subVectors(n[0],n[1]).add(n[0]),l=ml);let u=n[a%r],f=n[(a+1)%r];if(this.closed||a+2<r?h=n[(a+2)%r]:(ml.subVectors(n[r-1],n[r-2]).add(n[r-1]),h=ml),this.curveType==="centripetal"||this.curveType==="chordal"){let m=this.curveType==="chordal"?.5:.25,d=Math.pow(l.distanceToSquared(u),m),x=Math.pow(u.distanceToSquared(f),m),g=Math.pow(f.distanceToSquared(h),m);x<1e-4&&(x=1),d<1e-4&&(d=x),g<1e-4&&(g=x),xu.initNonuniformCatmullRom(l.x,u.x,f.x,h.x,d,x,g),yu.initNonuniformCatmullRom(l.y,u.y,f.y,h.y,d,x,g),vu.initNonuniformCatmullRom(l.z,u.z,f.z,h.z,d,x,g)}else this.curveType==="catmullrom"&&(xu.initCatmullRom(l.x,u.x,f.x,h.x,this.tension),yu.initCatmullRom(l.y,u.y,f.y,h.y,this.tension),vu.initCatmullRom(l.z,u.z,f.z,h.z,this.tension));return i.set(xu.calc(c),yu.calc(c),vu.calc(c)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let n=t.points[e];this.points.push(n.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let n=this.points[e];t.points.push(n.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let n=t.points[e];this.points.push(new z().fromArray(n))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};var ti=class s extends je{constructor(t=1,e=1,i=1,n=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:n};let r=t/2,o=e/2,a=Math.floor(i),c=Math.floor(n),l=a+1,h=c+1,u=t/a,f=e/c,m=[],d=[],x=[],g=[];for(let p=0;p<h;p++){let y=p*f-o;for(let A=0;A<l;A++){let _=A*u-r;d.push(_,-y,0),x.push(0,0,1),g.push(A/a),g.push(1-p/c)}}for(let p=0;p<c;p++)for(let y=0;y<a;y++){let A=y+l*p,_=y+l*(p+1),M=y+1+l*(p+1),w=y+1+l*p;m.push(A,_,w),m.push(_,M,w)}this.setIndex(m),this.setAttribute("position",new He(d,3)),this.setAttribute("normal",new He(x,3)),this.setAttribute("uv",new He(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.widthSegments,t.heightSegments)}};var na=class s extends je{constructor(t=1,e=32,i=16,n=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:n,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let c=Math.min(o+a,Math.PI),l=0,h=[],u=new z,f=new z,m=[],d=[],x=[],g=[];for(let p=0;p<=i;p++){let y=[],A=p/i,_=0;p===0&&o===0?_=.5/e:p===i&&c===Math.PI&&(_=-.5/e);for(let M=0;M<=e;M++){let w=M/e;u.x=-t*Math.cos(n+w*r)*Math.sin(o+A*a),u.y=t*Math.cos(o+A*a),u.z=t*Math.sin(n+w*r)*Math.sin(o+A*a),d.push(u.x,u.y,u.z),f.copy(u).normalize(),x.push(f.x,f.y,f.z),g.push(w+_,1-A),y.push(l++)}h.push(y)}for(let p=0;p<i;p++)for(let y=0;y<e;y++){let A=h[p][y+1],_=h[p][y],M=h[p+1][y],w=h[p+1][y+1];(p!==0||o>0)&&m.push(A,_,w),(p!==i-1||c<Math.PI)&&m.push(_,M,w)}this.setIndex(m),this.setAttribute("position",new He(d,3)),this.setAttribute("normal",new He(x,3)),this.setAttribute("uv",new He(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var ws=class extends Cn{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Zt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Zt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Hu,this.normalScale=new Kt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new nn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},sa=class extends ws{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Kt(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return ge(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Zt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Zt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Zt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};var Pl=class extends Cn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=_p,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Nl=class extends Cn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function gl(s,t){return!s||s.constructor===t?s:typeof t.BYTES_PER_ELEMENT=="number"?new t(s):Array.prototype.slice.call(s)}function Fg(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}var Zs=class{constructor(t,e,i,n){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=n!==void 0?n:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,n=e[i],r=e[i-1];i:{t:{let o;e:{n:if(!(t<n)){for(let a=i+2;;){if(n===void 0){if(t<r)break n;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=n,n=e[++i],t<n)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(i=2,r=a);for(let c=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(n=r,r=e[--i-1],t>=r)break t}o=i,i=0;break e}break i}for(;i<o;){let a=i+o>>>1;t<e[a]?o=a:i=a+1}if(n=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,n)}return this.interpolate_(i,r,t,n)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,n=this.valueSize,r=t*n;for(let o=0;o!==n;++o)e[o]=i[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Ul=class extends Zs{constructor(t,e,i,n){super(t,e,i,n),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Mu,endingEnd:Mu}}intervalChanged_(t,e,i){let n=this.parameterPositions,r=t-2,o=t+1,a=n[r],c=n[o];if(a===void 0)switch(this.getSettings_().endingStart){case wu:r=t,a=2*e-i;break;case bu:r=n.length-2,a=e+n[r]-n[r+1];break;default:r=t,a=i}if(c===void 0)switch(this.getSettings_().endingEnd){case wu:o=t,c=2*i-e;break;case bu:o=1,c=i+n[1]-n[0];break;default:o=t-1,c=e}let l=(i-e)*.5,h=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(c-i),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,i,n){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,m=this._weightNext,d=(i-e)/(n-e),x=d*d,g=x*d,p=-f*g+2*f*x-f*d,y=(1+f)*g+(-1.5-2*f)*x+(-.5+f)*d+1,A=(-1-m)*g+(1.5+m)*x+.5*d,_=m*g-m*x;for(let M=0;M!==a;++M)r[M]=p*o[h+M]+y*o[l+M]+A*o[c+M]+_*o[u+M];return r}},kl=class extends Zs{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t,e,i,n){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=(i-e)/(n-e),u=1-h;for(let f=0;f!==a;++f)r[f]=o[l+f]*u+o[c+f]*h;return r}},Ol=class extends Zs{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t){return this.copySampleValue_(t-1)}},rn=class{constructor(t,e,i,n){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=gl(e,this.TimeBufferType),this.values=gl(i,this.ValueBufferType),this.setInterpolation(n||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:gl(t.times,Array),values:gl(t.values,Array)};let n=t.getInterpolation();n!==t.DefaultInterpolation&&(i.interpolation=n)}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new Ol(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new kl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Ul(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Oo:e=this.InterpolantFactoryMethodDiscrete;break;case Al:e=this.InterpolantFactoryMethodLinear;break;case xl:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Oo;case this.InterpolantFactoryMethodLinear:return Al;case this.InterpolantFactoryMethodSmooth:return xl}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,n=e.length;i!==n;++i)e[i]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,n=e.length;i!==n;++i)e[i]*=t}return this}trim(t,e){let i=this.times,n=i.length,r=0,o=n-1;for(;r!==n&&i[r]<t;)++r;for(;o!==-1&&i[o]>e;)--o;if(++o,r!==0||o!==n){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,n=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let c=i[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(n!==void 0&&Fg(n))for(let a=0,c=n.length;a!==c;++a){let l=n[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),n=this.getInterpolation()===xl,r=t.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=t[a],h=t[a+1];if(l!==h&&(a!==1||l!==t[0]))if(n)c=!0;else{let u=a*i,f=u-i,m=u+i;for(let d=0;d!==i;++d){let x=e[u+d];if(x!==e[f+d]||x!==e[m+d]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];let u=a*i,f=o*i;for(let m=0;m!==i;++m)e[f+m]=e[u+m]}++o}}if(r>0){t[o]=t[r];for(let a=r*i,c=o*i,l=0;l!==i;++l)e[c+l]=e[a+l];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,n=new i(this.name,t,e);return n.createInterpolant=this.createInterpolant,n}};rn.prototype.ValueTypeName="";rn.prototype.TimeBufferType=Float32Array;rn.prototype.ValueBufferType=Float32Array;rn.prototype.DefaultInterpolation=Al;var bs=class extends rn{constructor(t,e,i){super(t,e,i)}};bs.prototype.ValueTypeName="bool";bs.prototype.ValueBufferType=Array;bs.prototype.DefaultInterpolation=Oo;bs.prototype.InterpolantFactoryMethodLinear=void 0;bs.prototype.InterpolantFactoryMethodSmooth=void 0;var Fl=class extends rn{constructor(t,e,i,n){super(t,e,i,n)}};Fl.prototype.ValueTypeName="color";var zl=class extends rn{constructor(t,e,i,n){super(t,e,i,n)}};zl.prototype.ValueTypeName="number";var Bl=class extends Zs{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t,e,i,n){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(i-e)/(n-e),l=t*a;for(let h=l+a;l!==h;l+=4)Kn.slerpFlat(r,0,o,l-a,o,l,c);return r}},ra=class extends rn{constructor(t,e,i,n){super(t,e,i,n)}InterpolantFactoryMethodLinear(t){return new Bl(this.times,this.values,this.getValueSize(),t)}};ra.prototype.ValueTypeName="quaternion";ra.prototype.InterpolantFactoryMethodSmooth=void 0;var Ss=class extends rn{constructor(t,e,i){super(t,e,i)}};Ss.prototype.ValueTypeName="string";Ss.prototype.ValueBufferType=Array;Ss.prototype.DefaultInterpolation=Oo;Ss.prototype.InterpolantFactoryMethodLinear=void 0;Ss.prototype.InterpolantFactoryMethodSmooth=void 0;var Vl=class extends rn{constructor(t,e,i,n){super(t,e,i,n)}};Vl.prototype.ValueTypeName="vector";var Hl=class{constructor(t,e,i){let n=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.abortController=new AbortController,this.itemStart=function(h){a++,r===!1&&n.onStart!==void 0&&n.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,n.onProgress!==void 0&&n.onProgress(h,o,a),o===a&&(r=!1,n.onLoad!==void 0&&n.onLoad())},this.itemError=function(h){n.onError!==void 0&&n.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=l.length;u<f;u+=2){let m=l[u],d=l[u+1];if(m.global&&(m.lastIndex=0),m.test(h))return d}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},Np=new Hl,Gl=class{constructor(t){this.manager=t!==void 0?t:Np,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let i=this;return new Promise(function(n,r){i.load(t,n,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};Gl.DEFAULT_MATERIAL_NAME="__DEFAULT";var Zr=class extends fi{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Zt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},$n=class extends Zr{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(fi.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Zt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},_u=new xe,Hd=new z,Gd=new z,Wl=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Kt(512,512),this.mapType=di,this.map=null,this.mapPass=null,this.matrix=new xe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ms,this._frameExtents=new Kt(1,1),this._viewportCount=1,this._viewports=[new de(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,i=this.matrix;Hd.setFromMatrixPosition(t.matrixWorld),e.position.copy(Hd),Gd.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Gd),e.updateMatrixWorld(),_u.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(_u,e.coordinateSystem,e.reversedDepth),e.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(_u)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var Wd=new xe,ko=new z,Au=new z,Eu=class extends Wl{constructor(){super(new qe(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Kt(4,2),this._viewportCount=6,this._viewports=[new de(2,1,1,1),new de(0,1,1,1),new de(3,1,1,1),new de(1,1,1,1),new de(3,0,1,1),new de(1,0,1,1)],this._cubeDirections=[new z(1,0,0),new z(-1,0,0),new z(0,0,1),new z(0,0,-1),new z(0,1,0),new z(0,-1,0)],this._cubeUps=[new z(0,1,0),new z(0,1,0),new z(0,1,0),new z(0,1,0),new z(0,0,1),new z(0,0,-1)]}updateMatrices(t,e=0){let i=this.camera,n=this.matrix,r=t.distance||i.far;r!==i.far&&(i.far=r,i.updateProjectionMatrix()),ko.setFromMatrixPosition(t.matrixWorld),i.position.copy(ko),Au.copy(i.position),Au.add(this._cubeDirections[e]),i.up.copy(this._cubeUps[e]),i.lookAt(Au),i.updateMatrixWorld(),n.makeTranslation(-ko.x,-ko.y,-ko.z),Wd.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Wd,i.coordinateSystem,i.reversedDepth)}},Ts=class extends Zr{constructor(t,e,i=0,n=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=n,this.shadow=new Eu}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},oa=class extends Xo{constructor(t=-1,e=1,i=1,n=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=n,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,n,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,n=(this.top+this.bottom)/2,r=i-t,o=i+t,a=n+e,c=n-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Cu=class extends Wl{constructor(){super(new oa(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Dn=class extends Zr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(fi.DEFAULT_UP),this.updateMatrix(),this.target=new fi,this.shadow=new Cu}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var Rn=class extends je{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var ql=class extends qe{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var Qu="\\[\\]\\.:\\/",zg=new RegExp("["+Qu+"]","g"),Zu="[^"+Qu+"]",Bg="[^"+Qu.replace("\\.","")+"]",Vg=/((?:WC+[\/:])*)/.source.replace("WC",Zu),Hg=/(WCOD+)?/.source.replace("WCOD",Bg),Gg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Zu),Wg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Zu),qg=new RegExp("^"+Vg+Hg+Gg+Wg+"$"),Xg=["material","materials","bones","map"],Du=class{constructor(t,e,i){let n=i||Ve.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,n)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,n=this._bindings[i];n!==void 0&&n.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let n=this._targetGroup.nCachedObjects_,r=i.length;n!==r;++n)i[n].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},Ve=class s{constructor(t,e,i){this.path=e,this.parsedPath=i||s.parseTrackName(e),this.node=s.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new s.Composite(t,e,i):new s(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(zg,"")}static parseTrackName(t){let e=qg.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},n=i.nodeName&&i.nodeName.lastIndexOf(".");if(n!==void 0&&n!==-1){let r=i.nodeName.substring(n+1);Xg.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,n),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let c=i(a.children);if(c)return c}return null},n=i(t.children);if(n)return n}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)t[e++]=i[n]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,n=e.propertyName,r=e.propertyIndex;if(t||(t=s.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let l=e.objectIndex;switch(i){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(l!==void 0){if(t[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let o=t[n];if(o===void 0){let l=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+n+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(n==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=n;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ve.Composite=Du;Ve.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ve.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ve.prototype.GetterByBindingType=[Ve.prototype._getValue_direct,Ve.prototype._getValue_array,Ve.prototype._getValue_arrayElement,Ve.prototype._getValue_toArray];Ve.prototype.SetterByBindingTypeAndVersioning=[[Ve.prototype._setValue_direct,Ve.prototype._setValue_direct_setNeedsUpdate,Ve.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ve.prototype._setValue_array,Ve.prototype._setValue_array_setNeedsUpdate,Ve.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ve.prototype._setValue_arrayElement,Ve.prototype._setValue_arrayElement_setNeedsUpdate,Ve.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ve.prototype._setValue_fromArray,Ve.prototype._setValue_fromArray_setNeedsUpdate,Ve.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var uA=new Float32Array(1);function ju(s,t,e,i){let n=Yg(i);switch(e){case Bu:return s*t;case oc:return s*t/n.components*n.byteLength;case la:return s*t/n.components*n.byteLength;case ns:return s*t*2/n.components*n.byteLength;case ac:return s*t*2/n.components*n.byteLength;case Vu:return s*t*3/n.components*n.byteLength;case ui:return s*t*4/n.components*n.byteLength;case lc:return s*t*4/n.components*n.byteLength;case ca:case ha:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case ua:case fa:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case hc:case fc:return Math.max(s,16)*Math.max(t,8)/4;case cc:case uc:return Math.max(s,8)*Math.max(t,8)/2;case dc:case pc:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case mc:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case gc:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case xc:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case yc:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case vc:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case _c:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case Ac:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case Mc:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case wc:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case bc:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case Sc:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case Tc:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case Ec:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case Cc:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case Dc:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case Rc:case Ic:case Lc:return Math.ceil(s/4)*Math.ceil(t/4)*16;case Pc:case Nc:return Math.ceil(s/4)*Math.ceil(t/4)*8;case Uc:case kc:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Yg(s){switch(s){case di:case ku:return{byteLength:1,components:1};case Jr:case Ou:case Di:return{byteLength:2,components:1};case sc:case rc:return{byteLength:2,components:4};case is:case nc:case en:return{byteLength:4,components:1};case Fu:case zu:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function sm(){let s=null,t=!1,e=null,i=null;function n(r,o){e(r,o),i=s.requestAnimationFrame(n)}return{start:function(){t!==!0&&e!==null&&(i=s.requestAnimationFrame(n),t=!0)},stop:function(){s.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function Zg(s){let t=new WeakMap;function e(a,c){let l=a.array,h=a.usage,u=l.byteLength,f=s.createBuffer();s.bindBuffer(c,f),s.bufferData(c,l,h),a.onUploadCallback();let m;if(l instanceof Float32Array)m=s.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)m=s.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?m=s.HALF_FLOAT:m=s.UNSIGNED_SHORT;else if(l instanceof Int16Array)m=s.SHORT;else if(l instanceof Uint32Array)m=s.UNSIGNED_INT;else if(l instanceof Int32Array)m=s.INT;else if(l instanceof Int8Array)m=s.BYTE;else if(l instanceof Uint8Array)m=s.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)m=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:m,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:u}}function i(a,c,l){let h=c.array,u=c.updateRanges;if(s.bindBuffer(l,a),u.length===0)s.bufferSubData(l,0,h);else{u.sort((m,d)=>m.start-d.start);let f=0;for(let m=1;m<u.length;m++){let d=u[f],x=u[m];x.start<=d.start+d.count+1?d.count=Math.max(d.count,x.start+x.count-d.start):(++f,u[f]=x)}u.length=f+1;for(let m=0,d=u.length;m<d;m++){let x=u[m];s.bufferSubData(l,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function n(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=t.get(a);c&&(s.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,a,c),l.version=a.version}}return{get:n,remove:r,update:o}}var jg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Jg=`#ifdef USE_ALPHAHASH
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
#endif`,Kg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,$g=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,t1=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,e1=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,i1=`#ifdef USE_AOMAP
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
#endif`,n1=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,s1=`#ifdef USE_BATCHING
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
#endif`,r1=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,o1=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,a1=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,l1=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,c1=`#ifdef USE_IRIDESCENCE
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
#endif`,h1=`#ifdef USE_BUMPMAP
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
#endif`,u1=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,f1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,d1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,p1=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,m1=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,g1=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,x1=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,y1=`#if defined( USE_COLOR_ALPHA )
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
#endif`,v1=`#define PI 3.141592653589793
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
} // validated`,_1=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,A1=`vec3 transformedNormal = objectNormal;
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
#endif`,M1=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,w1=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,b1=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,S1=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,T1="gl_FragColor = linearToOutputTexel( gl_FragColor );",E1=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,C1=`#ifdef USE_ENVMAP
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
#endif`,D1=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,R1=`#ifdef USE_ENVMAP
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
#endif`,I1=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,L1=`#ifdef USE_ENVMAP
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
#endif`,P1=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,N1=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,U1=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,k1=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,O1=`#ifdef USE_GRADIENTMAP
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
}`,F1=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,z1=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,B1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,V1=`uniform bool receiveShadow;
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
#endif`,H1=`#ifdef USE_ENVMAP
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
#endif`,G1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,W1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,q1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,X1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Y1=`PhysicalMaterial material;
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
#endif`,Q1=`struct PhysicalMaterial {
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
}`,Z1=`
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
#endif`,j1=`#if defined( RE_IndirectDiffuse )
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
#endif`,J1=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,K1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,$1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,tx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ex=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,ix=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,nx=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,sx=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,rx=`#if defined( USE_POINTS_UV )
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
#endif`,ox=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,ax=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,lx=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,cx=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,hx=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ux=`#ifdef USE_MORPHTARGETS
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
#endif`,fx=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,dx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,px=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,mx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,gx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,xx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,yx=`#ifdef USE_NORMALMAP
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
#endif`,vx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,_x=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Ax=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Mx=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,wx=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,bx=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Sx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Tx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Ex=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Cx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Dx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Rx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Ix=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Lx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Px=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Nx=`float getShadowMask() {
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
}`,Ux=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,kx=`#ifdef USE_SKINNING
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
#endif`,Ox=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Fx=`#ifdef USE_SKINNING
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
#endif`,zx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Bx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Vx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Hx=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Gx=`#ifdef USE_TRANSMISSION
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
#endif`,Wx=`#ifdef USE_TRANSMISSION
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
#endif`,qx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Xx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Yx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Qx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Zx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,jx=`uniform sampler2D t2D;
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
}`,Jx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Kx=`#ifdef ENVMAP_TYPE_CUBE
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
}`,$x=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ty=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ey=`#include <common>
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
}`,iy=`#if DEPTH_PACKING == 3200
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
}`,ny=`#define DISTANCE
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
}`,sy=`#define DISTANCE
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
}`,ry=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,oy=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ay=`uniform float scale;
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
}`,ly=`uniform vec3 diffuse;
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
}`,cy=`#include <common>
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
}`,hy=`uniform vec3 diffuse;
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
}`,uy=`#define LAMBERT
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
}`,fy=`#define LAMBERT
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
}`,dy=`#define MATCAP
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
}`,py=`#define MATCAP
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
}`,my=`#define NORMAL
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
}`,gy=`#define NORMAL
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
}`,xy=`#define PHONG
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
}`,yy=`#define PHONG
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
}`,vy=`#define STANDARD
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
}`,_y=`#define STANDARD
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
}`,Ay=`#define TOON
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
}`,My=`#define TOON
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
}`,wy=`uniform float size;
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
}`,by=`uniform vec3 diffuse;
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
}`,Sy=`#include <common>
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
}`,Ty=`uniform vec3 color;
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
}`,Ey=`uniform float rotation;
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
}`,Cy=`uniform vec3 diffuse;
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
}`,ce={alphahash_fragment:jg,alphahash_pars_fragment:Jg,alphamap_fragment:Kg,alphamap_pars_fragment:$g,alphatest_fragment:t1,alphatest_pars_fragment:e1,aomap_fragment:i1,aomap_pars_fragment:n1,batching_pars_vertex:s1,batching_vertex:r1,begin_vertex:o1,beginnormal_vertex:a1,bsdfs:l1,iridescence_fragment:c1,bumpmap_pars_fragment:h1,clipping_planes_fragment:u1,clipping_planes_pars_fragment:f1,clipping_planes_pars_vertex:d1,clipping_planes_vertex:p1,color_fragment:m1,color_pars_fragment:g1,color_pars_vertex:x1,color_vertex:y1,common:v1,cube_uv_reflection_fragment:_1,defaultnormal_vertex:A1,displacementmap_pars_vertex:M1,displacementmap_vertex:w1,emissivemap_fragment:b1,emissivemap_pars_fragment:S1,colorspace_fragment:T1,colorspace_pars_fragment:E1,envmap_fragment:C1,envmap_common_pars_fragment:D1,envmap_pars_fragment:R1,envmap_pars_vertex:I1,envmap_physical_pars_fragment:H1,envmap_vertex:L1,fog_vertex:P1,fog_pars_vertex:N1,fog_fragment:U1,fog_pars_fragment:k1,gradientmap_pars_fragment:O1,lightmap_pars_fragment:F1,lights_lambert_fragment:z1,lights_lambert_pars_fragment:B1,lights_pars_begin:V1,lights_toon_fragment:G1,lights_toon_pars_fragment:W1,lights_phong_fragment:q1,lights_phong_pars_fragment:X1,lights_physical_fragment:Y1,lights_physical_pars_fragment:Q1,lights_fragment_begin:Z1,lights_fragment_maps:j1,lights_fragment_end:J1,logdepthbuf_fragment:K1,logdepthbuf_pars_fragment:$1,logdepthbuf_pars_vertex:tx,logdepthbuf_vertex:ex,map_fragment:ix,map_pars_fragment:nx,map_particle_fragment:sx,map_particle_pars_fragment:rx,metalnessmap_fragment:ox,metalnessmap_pars_fragment:ax,morphinstance_vertex:lx,morphcolor_vertex:cx,morphnormal_vertex:hx,morphtarget_pars_vertex:ux,morphtarget_vertex:fx,normal_fragment_begin:dx,normal_fragment_maps:px,normal_pars_fragment:mx,normal_pars_vertex:gx,normal_vertex:xx,normalmap_pars_fragment:yx,clearcoat_normal_fragment_begin:vx,clearcoat_normal_fragment_maps:_x,clearcoat_pars_fragment:Ax,iridescence_pars_fragment:Mx,opaque_fragment:wx,packing:bx,premultiplied_alpha_fragment:Sx,project_vertex:Tx,dithering_fragment:Ex,dithering_pars_fragment:Cx,roughnessmap_fragment:Dx,roughnessmap_pars_fragment:Rx,shadowmap_pars_fragment:Ix,shadowmap_pars_vertex:Lx,shadowmap_vertex:Px,shadowmask_pars_fragment:Nx,skinbase_vertex:Ux,skinning_pars_vertex:kx,skinning_vertex:Ox,skinnormal_vertex:Fx,specularmap_fragment:zx,specularmap_pars_fragment:Bx,tonemapping_fragment:Vx,tonemapping_pars_fragment:Hx,transmission_fragment:Gx,transmission_pars_fragment:Wx,uv_pars_fragment:qx,uv_pars_vertex:Xx,uv_vertex:Yx,worldpos_vertex:Qx,background_vert:Zx,background_frag:jx,backgroundCube_vert:Jx,backgroundCube_frag:Kx,cube_vert:$x,cube_frag:ty,depth_vert:ey,depth_frag:iy,distanceRGBA_vert:ny,distanceRGBA_frag:sy,equirect_vert:ry,equirect_frag:oy,linedashed_vert:ay,linedashed_frag:ly,meshbasic_vert:cy,meshbasic_frag:hy,meshlambert_vert:uy,meshlambert_frag:fy,meshmatcap_vert:dy,meshmatcap_frag:py,meshnormal_vert:my,meshnormal_frag:gy,meshphong_vert:xy,meshphong_frag:yy,meshphysical_vert:vy,meshphysical_frag:_y,meshtoon_vert:Ay,meshtoon_frag:My,points_vert:wy,points_frag:by,shadow_vert:Sy,shadow_frag:Ty,sprite_vert:Ey,sprite_frag:Cy},wt={common:{diffuse:{value:new Zt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new pe},alphaMap:{value:null},alphaMapTransform:{value:new pe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new pe}},envmap:{envMap:{value:null},envMapRotation:{value:new pe},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new pe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new pe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new pe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new pe},normalScale:{value:new Kt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new pe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new pe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new pe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new pe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Zt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Zt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new pe},alphaTest:{value:0},uvTransform:{value:new pe}},sprite:{diffuse:{value:new Zt(16777215)},opacity:{value:1},center:{value:new Kt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new pe},alphaMap:{value:null},alphaMapTransform:{value:new pe},alphaTest:{value:0}}},Ln={basic:{uniforms:Ri([wt.common,wt.specularmap,wt.envmap,wt.aomap,wt.lightmap,wt.fog]),vertexShader:ce.meshbasic_vert,fragmentShader:ce.meshbasic_frag},lambert:{uniforms:Ri([wt.common,wt.specularmap,wt.envmap,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.fog,wt.lights,{emissive:{value:new Zt(0)}}]),vertexShader:ce.meshlambert_vert,fragmentShader:ce.meshlambert_frag},phong:{uniforms:Ri([wt.common,wt.specularmap,wt.envmap,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.fog,wt.lights,{emissive:{value:new Zt(0)},specular:{value:new Zt(1118481)},shininess:{value:30}}]),vertexShader:ce.meshphong_vert,fragmentShader:ce.meshphong_frag},standard:{uniforms:Ri([wt.common,wt.envmap,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.roughnessmap,wt.metalnessmap,wt.fog,wt.lights,{emissive:{value:new Zt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ce.meshphysical_vert,fragmentShader:ce.meshphysical_frag},toon:{uniforms:Ri([wt.common,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.gradientmap,wt.fog,wt.lights,{emissive:{value:new Zt(0)}}]),vertexShader:ce.meshtoon_vert,fragmentShader:ce.meshtoon_frag},matcap:{uniforms:Ri([wt.common,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.fog,{matcap:{value:null}}]),vertexShader:ce.meshmatcap_vert,fragmentShader:ce.meshmatcap_frag},points:{uniforms:Ri([wt.points,wt.fog]),vertexShader:ce.points_vert,fragmentShader:ce.points_frag},dashed:{uniforms:Ri([wt.common,wt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ce.linedashed_vert,fragmentShader:ce.linedashed_frag},depth:{uniforms:Ri([wt.common,wt.displacementmap]),vertexShader:ce.depth_vert,fragmentShader:ce.depth_frag},normal:{uniforms:Ri([wt.common,wt.bumpmap,wt.normalmap,wt.displacementmap,{opacity:{value:1}}]),vertexShader:ce.meshnormal_vert,fragmentShader:ce.meshnormal_frag},sprite:{uniforms:Ri([wt.sprite,wt.fog]),vertexShader:ce.sprite_vert,fragmentShader:ce.sprite_frag},background:{uniforms:{uvTransform:{value:new pe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ce.background_vert,fragmentShader:ce.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new pe}},vertexShader:ce.backgroundCube_vert,fragmentShader:ce.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ce.cube_vert,fragmentShader:ce.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ce.equirect_vert,fragmentShader:ce.equirect_frag},distanceRGBA:{uniforms:Ri([wt.common,wt.displacementmap,{referencePosition:{value:new z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ce.distanceRGBA_vert,fragmentShader:ce.distanceRGBA_frag},shadow:{uniforms:Ri([wt.lights,wt.fog,{color:{value:new Zt(0)},opacity:{value:1}}]),vertexShader:ce.shadow_vert,fragmentShader:ce.shadow_frag}};Ln.physical={uniforms:Ri([Ln.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new pe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new pe},clearcoatNormalScale:{value:new Kt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new pe},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new pe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new pe},sheen:{value:0},sheenColor:{value:new Zt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new pe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new pe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new pe},transmissionSamplerSize:{value:new Kt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new pe},attenuationDistance:{value:0},attenuationColor:{value:new Zt(0)},specularColor:{value:new Zt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new pe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new pe},anisotropyVector:{value:new Kt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new pe}}]),vertexShader:ce.meshphysical_vert,fragmentShader:ce.meshphysical_frag};var Fc={r:0,b:0,g:0},tr=new nn,Dy=new xe;function Ry(s,t,e,i,n,r,o){let a=new Zt(0),c=r===!0?0:1,l,h,u=null,f=0,m=null;function d(A){let _=A.isScene===!0?A.background:null;return _&&_.isTexture&&(_=(A.backgroundBlurriness>0?e:t).get(_)),_}function x(A){let _=!1,M=d(A);M===null?p(a,c):M&&M.isColor&&(p(M,1),_=!0);let w=s.xr.getEnvironmentBlendMode();w==="additive"?i.buffers.color.setClear(0,0,0,1,o):w==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(s.autoClear||_)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function g(A,_){let M=d(_);M&&(M.isCubeTexture||M.mapping===Ks)?(h===void 0&&(h=new ae(new qr(1,1,1),new Me({name:"BackgroundCubeMaterial",uniforms:$s(Ln.backgroundCube.uniforms),vertexShader:Ln.backgroundCube.vertexShader,fragmentShader:Ln.backgroundCube.fragmentShader,side:_i,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(w,S,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(h)),tr.copy(_.backgroundRotation),tr.x*=-1,tr.y*=-1,tr.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(tr.y*=-1,tr.z*=-1),h.material.uniforms.envMap.value=M,h.material.uniforms.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Dy.makeRotationFromEuler(tr)),h.material.toneMapped=Ae.getTransfer(M.colorSpace)!==Le,(u!==M||f!==M.version||m!==s.toneMapping)&&(h.material.needsUpdate=!0,u=M,f=M.version,m=s.toneMapping),h.layers.enableAll(),A.unshift(h,h.geometry,h.material,0,0,null)):M&&M.isTexture&&(l===void 0&&(l=new ae(new ti(2,2),new Me({name:"BackgroundMaterial",uniforms:$s(Ln.background.uniforms),vertexShader:Ln.background.vertexShader,fragmentShader:Ln.background.fragmentShader,side:Qn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=M,l.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,l.material.toneMapped=Ae.getTransfer(M.colorSpace)!==Le,M.matrixAutoUpdate===!0&&M.updateMatrix(),l.material.uniforms.uvTransform.value.copy(M.matrix),(u!==M||f!==M.version||m!==s.toneMapping)&&(l.material.needsUpdate=!0,u=M,f=M.version,m=s.toneMapping),l.layers.enableAll(),A.unshift(l,l.geometry,l.material,0,0,null))}function p(A,_){A.getRGB(Fc,Xu(s)),i.buffers.color.setClear(Fc.r,Fc.g,Fc.b,_,o)}function y(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(A,_=1){a.set(A),c=_,p(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(A){c=A,p(a,c)},render:x,addToRenderList:g,dispose:y}}function Iy(s,t){let e=s.getParameter(s.MAX_VERTEX_ATTRIBS),i={},n=f(null),r=n,o=!1;function a(v,T,D,U,L){let k=!1,B=u(U,D,T);r!==B&&(r=B,l(r.object)),k=m(v,U,D,L),k&&d(v,U,D,L),L!==null&&t.update(L,s.ELEMENT_ARRAY_BUFFER),(k||o)&&(o=!1,_(v,T,D,U),L!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(L).buffer))}function c(){return s.createVertexArray()}function l(v){return s.bindVertexArray(v)}function h(v){return s.deleteVertexArray(v)}function u(v,T,D){let U=D.wireframe===!0,L=i[v.id];L===void 0&&(L={},i[v.id]=L);let k=L[T.id];k===void 0&&(k={},L[T.id]=k);let B=k[U];return B===void 0&&(B=f(c()),k[U]=B),B}function f(v){let T=[],D=[],U=[];for(let L=0;L<e;L++)T[L]=0,D[L]=0,U[L]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:T,enabledAttributes:D,attributeDivisors:U,object:v,attributes:{},index:null}}function m(v,T,D,U){let L=r.attributes,k=T.attributes,B=0,j=D.getAttributes();for(let V in j)if(j[V].location>=0){let W=L[V],lt=k[V];if(lt===void 0&&(V==="instanceMatrix"&&v.instanceMatrix&&(lt=v.instanceMatrix),V==="instanceColor"&&v.instanceColor&&(lt=v.instanceColor)),W===void 0||W.attribute!==lt||lt&&W.data!==lt.data)return!0;B++}return r.attributesNum!==B||r.index!==U}function d(v,T,D,U){let L={},k=T.attributes,B=0,j=D.getAttributes();for(let V in j)if(j[V].location>=0){let W=k[V];W===void 0&&(V==="instanceMatrix"&&v.instanceMatrix&&(W=v.instanceMatrix),V==="instanceColor"&&v.instanceColor&&(W=v.instanceColor));let lt={};lt.attribute=W,W&&W.data&&(lt.data=W.data),L[V]=lt,B++}r.attributes=L,r.attributesNum=B,r.index=U}function x(){let v=r.newAttributes;for(let T=0,D=v.length;T<D;T++)v[T]=0}function g(v){p(v,0)}function p(v,T){let D=r.newAttributes,U=r.enabledAttributes,L=r.attributeDivisors;D[v]=1,U[v]===0&&(s.enableVertexAttribArray(v),U[v]=1),L[v]!==T&&(s.vertexAttribDivisor(v,T),L[v]=T)}function y(){let v=r.newAttributes,T=r.enabledAttributes;for(let D=0,U=T.length;D<U;D++)T[D]!==v[D]&&(s.disableVertexAttribArray(D),T[D]=0)}function A(v,T,D,U,L,k,B){B===!0?s.vertexAttribIPointer(v,T,D,L,k):s.vertexAttribPointer(v,T,D,U,L,k)}function _(v,T,D,U){x();let L=U.attributes,k=D.getAttributes(),B=T.defaultAttributeValues;for(let j in k){let V=k[j];if(V.location>=0){let O=L[j];if(O===void 0&&(j==="instanceMatrix"&&v.instanceMatrix&&(O=v.instanceMatrix),j==="instanceColor"&&v.instanceColor&&(O=v.instanceColor)),O!==void 0){let W=O.normalized,lt=O.itemSize,ot=t.get(O);if(ot===void 0)continue;let Mt=ot.buffer,$t=ot.type,Ft=ot.bytesPerElement,st=$t===s.INT||$t===s.UNSIGNED_INT||O.gpuType===nc;if(O.isInterleavedBufferAttribute){let rt=O.data,mt=rt.stride,zt=O.offset;if(rt.isInstancedInterleavedBuffer){for(let yt=0;yt<V.locationSize;yt++)p(V.location+yt,rt.meshPerAttribute);v.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=rt.meshPerAttribute*rt.count)}else for(let yt=0;yt<V.locationSize;yt++)g(V.location+yt);s.bindBuffer(s.ARRAY_BUFFER,Mt);for(let yt=0;yt<V.locationSize;yt++)A(V.location+yt,lt/V.locationSize,$t,W,mt*Ft,(zt+lt/V.locationSize*yt)*Ft,st)}else{if(O.isInstancedBufferAttribute){for(let rt=0;rt<V.locationSize;rt++)p(V.location+rt,O.meshPerAttribute);v.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=O.meshPerAttribute*O.count)}else for(let rt=0;rt<V.locationSize;rt++)g(V.location+rt);s.bindBuffer(s.ARRAY_BUFFER,Mt);for(let rt=0;rt<V.locationSize;rt++)A(V.location+rt,lt/V.locationSize,$t,W,lt*Ft,lt/V.locationSize*rt*Ft,st)}}else if(B!==void 0){let W=B[j];if(W!==void 0)switch(W.length){case 2:s.vertexAttrib2fv(V.location,W);break;case 3:s.vertexAttrib3fv(V.location,W);break;case 4:s.vertexAttrib4fv(V.location,W);break;default:s.vertexAttrib1fv(V.location,W)}}}}y()}function M(){E();for(let v in i){let T=i[v];for(let D in T){let U=T[D];for(let L in U)h(U[L].object),delete U[L];delete T[D]}delete i[v]}}function w(v){if(i[v.id]===void 0)return;let T=i[v.id];for(let D in T){let U=T[D];for(let L in U)h(U[L].object),delete U[L];delete T[D]}delete i[v.id]}function S(v){for(let T in i){let D=i[T];if(D[v.id]===void 0)continue;let U=D[v.id];for(let L in U)h(U[L].object),delete U[L];delete D[v.id]}}function E(){b(),o=!0,r!==n&&(r=n,l(r.object))}function b(){n.geometry=null,n.program=null,n.wireframe=!1}return{setup:a,reset:E,resetDefaultState:b,dispose:M,releaseStatesOfGeometry:w,releaseStatesOfProgram:S,initAttributes:x,enableAttribute:g,disableUnusedAttributes:y}}function Ly(s,t,e){let i;function n(l){i=l}function r(l,h){s.drawArrays(i,l,h),e.update(h,i,1)}function o(l,h,u){u!==0&&(s.drawArraysInstanced(i,l,h,u),e.update(h,i,u))}function a(l,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,h,0,u);let m=0;for(let d=0;d<u;d++)m+=h[d];e.update(m,i,1)}function c(l,h,u,f){if(u===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let d=0;d<l.length;d++)o(l[d],h[d],f[d]);else{m.multiDrawArraysInstancedWEBGL(i,l,0,h,0,f,0,u);let d=0;for(let x=0;x<u;x++)d+=h[x]*f[x];e.update(d,i,1)}}this.setMode=n,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function Py(s,t,e,i){let n;function r(){if(n!==void 0)return n;if(t.has("EXT_texture_filter_anisotropic")===!0){let S=t.get("EXT_texture_filter_anisotropic");n=s.getParameter(S.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function o(S){return!(S!==ui&&i.convert(S)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(S){let E=S===Di&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(S!==di&&i.convert(S)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&S!==en&&!E)}function c(S){if(S==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";S="mediump"}return S==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=e.logarithmicDepthBuffer===!0,f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),m=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),d=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=s.getParameter(s.MAX_TEXTURE_SIZE),g=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),p=s.getParameter(s.MAX_VERTEX_ATTRIBS),y=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),A=s.getParameter(s.MAX_VARYING_VECTORS),_=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),M=d>0,w=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:m,maxVertexTextures:d,maxTextureSize:x,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:y,maxVaryings:A,maxFragmentUniforms:_,vertexTextures:M,maxSamples:w}}function Ny(s){let t=this,e=null,i=0,n=!1,r=!1,o=new Gi,a=new pe,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let m=u.length!==0||f||i!==0||n;return n=f,i=u.length,m},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,m){let d=u.clippingPlanes,x=u.clipIntersection,g=u.clipShadows,p=s.get(u);if(!n||d===null||d.length===0||r&&!g)r?h(null):l();else{let y=r?0:i,A=y*4,_=p.clippingState||null;c.value=_,_=h(d,f,A,m);for(let M=0;M!==A;++M)_[M]=e[M];p.clippingState=_,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=y}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(u,f,m,d){let x=u!==null?u.length:0,g=null;if(x!==0){if(g=c.value,d!==!0||g===null){let p=m+x*4,y=f.matrixWorldInverse;a.getNormalMatrix(y),(g===null||g.length<p)&&(g=new Float32Array(p));for(let A=0,_=m;A!==x;++A,_+=4)o.copy(u[A]).applyMatrix4(y,a),o.normal.toArray(g,_),g[_+3]=o.constant}c.value=g,c.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,g}}function Uy(s){let t=new WeakMap;function e(o,a){return a===jr?o.mapping=js:a===ec&&(o.mapping=Js),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===jr||a===ec)if(t.has(o)){let c=t.get(o).texture;return e(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new _s(c.height);return l.fromEquirectangularTexture(s,o),t.set(o,l),o.addEventListener("dispose",n),e(l.texture,o.mapping)}else return null}}return o}function n(o){let a=o.target;a.removeEventListener("dispose",n);let c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function r(){t=new WeakMap}return{get:i,dispose:r}}var eo=4,Up=[.125,.215,.35,.446,.526,.582],nr=20,Ju=new oa,kp=new Zt,Ku=null,$u=0,tf=0,ef=!1,ir=(1+Math.sqrt(5))/2,to=1/ir,Op=[new z(-ir,to,0),new z(ir,to,0),new z(-to,0,ir),new z(to,0,ir),new z(0,ir,-to),new z(0,ir,to),new z(-1,1,-1),new z(1,1,-1),new z(-1,1,1),new z(1,1,1)],ky=new z,Vc=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,n=100,r={}){let{size:o=256,position:a=ky}=r;Ku=this._renderer.getRenderTarget(),$u=this._renderer.getActiveCubeFace(),tf=this._renderer.getActiveMipmapLevel(),ef=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(t,i,n,c,a),e>0&&this._blur(c,0,0,e),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Bp(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=zp(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Ku,$u,tf),this._renderer.xr.enabled=ef,t.scissorTest=!1,zc(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===js||t.mapping===Js?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Ku=this._renderer.getRenderTarget(),$u=this._renderer.getActiveCubeFace(),tf=this._renderer.getActiveMipmapLevel(),ef=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:Ye,minFilter:Ye,generateMipmaps:!1,type:Di,format:ui,colorSpace:jn,depthBuffer:!1},n=Fp(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Fp(t,e,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Oy(r)),this._blurMaterial=Fy(r,t,e)}return n}_compileMaterial(t){let e=new ae(this._lodPlanes[0],t);this._renderer.compile(e,Ju)}_sceneToCubeUV(t,e,i,n,r){let c=new qe(90,1,e,i),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,m=u.toneMapping;u.getClearColor(kp),u.toneMapping=es,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(n),u.clearDepth(),u.setRenderTarget(null));let x=new fn({name:"PMREM.Background",side:_i,depthWrite:!1,depthTest:!1}),g=new ae(new qr,x),p=!1,y=t.background;y?y.isColor&&(x.color.copy(y),t.background=null,p=!0):(x.color.copy(kp),p=!0);for(let A=0;A<6;A++){let _=A%3;_===0?(c.up.set(0,l[A],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+h[A],r.y,r.z)):_===1?(c.up.set(0,0,l[A]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+h[A],r.z)):(c.up.set(0,l[A],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+h[A]));let M=this._cubeSize;zc(n,_*M,A>2?M:0,M,M),u.setRenderTarget(n),p&&u.render(g,c),u.render(t,c)}g.geometry.dispose(),g.material.dispose(),u.toneMapping=m,u.autoClear=f,t.background=y}_textureToCubeUV(t,e){let i=this._renderer,n=t.mapping===js||t.mapping===Js;n?(this._cubemapMaterial===null&&(this._cubemapMaterial=Bp()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=zp());let r=n?this._cubemapMaterial:this._equirectMaterial,o=new ae(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let c=this._cubeSize;zc(e,0,0,3*c,2*c),i.setRenderTarget(e),i.render(o,Ju)}_applyPMREM(t){let e=this._renderer,i=e.autoClear;e.autoClear=!1;let n=this._lodPlanes.length;for(let r=1;r<n;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Op[(n-r-1)%Op.length];this._blur(t,r-1,r,o,a)}e.autoClear=i}_blur(t,e,i,n,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,i,n,"latitudinal",r),this._halfBlur(o,t,i,i,n,"longitudinal",r)}_halfBlur(t,e,i,n,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new ae(this._lodPlanes[n],l),f=l.uniforms,m=this._sizeLods[i]-1,d=isFinite(r)?Math.PI/(2*m):2*Math.PI/(2*nr-1),x=r/d,g=isFinite(r)?1+Math.floor(h*x):nr;g>nr&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${nr}`);let p=[],y=0;for(let S=0;S<nr;++S){let E=S/x,b=Math.exp(-E*E/2);p.push(b),S===0?y+=b:S<g&&(y+=2*b)}for(let S=0;S<p.length;S++)p[S]=p[S]/y;f.envMap.value=t.texture,f.samples.value=g,f.weights.value=p,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:A}=this;f.dTheta.value=d,f.mipInt.value=A-i;let _=this._sizeLods[n],M=3*_*(n>A-eo?n-A+eo:0),w=4*(this._cubeSize-_);zc(e,M,w,3*_,2*_),c.setRenderTarget(e),c.render(u,Ju)}};function Oy(s){let t=[],e=[],i=[],n=s,r=s-eo+1+Up.length;for(let o=0;o<r;o++){let a=Math.pow(2,n);e.push(a);let c=1/a;o>s-eo?c=Up[o-s+eo-1]:o===0&&(c=0),i.push(c);let l=1/(a-2),h=-l,u=1+l,f=[h,h,u,h,u,u,h,h,u,u,h,u],m=6,d=6,x=3,g=2,p=1,y=new Float32Array(x*d*m),A=new Float32Array(g*d*m),_=new Float32Array(p*d*m);for(let w=0;w<m;w++){let S=w%3*2/3-1,E=w>2?0:-1,b=[S,E,0,S+2/3,E,0,S+2/3,E+1,0,S,E,0,S+2/3,E+1,0,S,E+1,0];y.set(b,x*d*w),A.set(f,g*d*w);let v=[w,w,w,w,w,w];_.set(v,p*d*w)}let M=new je;M.setAttribute("position",new Xe(y,x)),M.setAttribute("uv",new Xe(A,g)),M.setAttribute("faceIndex",new Xe(_,p)),t.push(M),n>eo&&n--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function Fp(s,t,e){let i=new Ci(s,t,e);return i.texture.mapping=Ks,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function zc(s,t,e,i,n){s.viewport.set(t,e,i,n),s.scissor.set(t,e,i,n)}function Fy(s,t,e){let i=new Float32Array(nr),n=new z(0,1,0);return new Me({name:"SphericalGaussianBlur",defines:{n:nr,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:n}},vertexShader:ff(),fragmentShader:`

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
		`,blending:ts,depthTest:!1,depthWrite:!1})}function zp(){return new Me({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:ff(),fragmentShader:`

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
		`,blending:ts,depthTest:!1,depthWrite:!1})}function Bp(){return new Me({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:ff(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ts,depthTest:!1,depthWrite:!1})}function ff(){return`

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
	`}function zy(s){let t=new WeakMap,e=null;function i(a){if(a&&a.isTexture){let c=a.mapping,l=c===jr||c===ec,h=c===js||c===Js;if(l||h){let u=t.get(a),f=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return e===null&&(e=new Vc(s)),u=l?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{let m=a.image;return l&&m&&m.height>0||h&&m&&n(m)?(e===null&&(e=new Vc(s)),u=l?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function n(a){let c=0,l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:o}}function By(s){let t={};function e(i){if(t[i]!==void 0)return t[i];let n;switch(i){case"WEBGL_depth_texture":n=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":n=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":n=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":n=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:n=s.getExtension(i)}return t[i]=n,n}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let n=e(i);return n===null&&Hr("THREE.WebGLRenderer: "+i+" extension not supported."),n}}}function Vy(s,t,e,i){let n={},r=new WeakMap;function o(u){let f=u.target;f.index!==null&&t.remove(f.index);for(let d in f.attributes)t.remove(f.attributes[d]);f.removeEventListener("dispose",o),delete n[f.id];let m=r.get(f);m&&(t.remove(m),r.delete(f)),i.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function a(u,f){return n[f.id]===!0||(f.addEventListener("dispose",o),n[f.id]=!0,e.memory.geometries++),f}function c(u){let f=u.attributes;for(let m in f)t.update(f[m],s.ARRAY_BUFFER)}function l(u){let f=[],m=u.index,d=u.attributes.position,x=0;if(m!==null){let y=m.array;x=m.version;for(let A=0,_=y.length;A<_;A+=3){let M=y[A+0],w=y[A+1],S=y[A+2];f.push(M,w,w,S,S,M)}}else if(d!==void 0){let y=d.array;x=d.version;for(let A=0,_=y.length/3-1;A<_;A+=3){let M=A+0,w=A+1,S=A+2;f.push(M,w,w,S,S,M)}}else return;let g=new(qu(f)?qo:Wo)(f,1);g.version=x;let p=r.get(u);p&&t.remove(p),r.set(u,g)}function h(u){let f=r.get(u);if(f){let m=u.index;m!==null&&f.version<m.version&&l(u)}else l(u);return r.get(u)}return{get:a,update:c,getWireframeAttribute:h}}function Hy(s,t,e){let i;function n(f){i=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function c(f,m){s.drawElements(i,m,r,f*o),e.update(m,i,1)}function l(f,m,d){d!==0&&(s.drawElementsInstanced(i,m,r,f*o,d),e.update(m,i,d))}function h(f,m,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,m,0,r,f,0,d);let g=0;for(let p=0;p<d;p++)g+=m[p];e.update(g,i,1)}function u(f,m,d,x){if(d===0)return;let g=t.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<f.length;p++)l(f[p]/o,m[p],x[p]);else{g.multiDrawElementsInstancedWEBGL(i,m,0,r,f,0,x,0,d);let p=0;for(let y=0;y<d;y++)p+=m[y]*x[y];e.update(p,i,1)}}this.setMode=n,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function Gy(s){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(e.calls++,o){case s.TRIANGLES:e.triangles+=a*(r/3);break;case s.LINES:e.lines+=a*(r/2);break;case s.LINE_STRIP:e.lines+=a*(r-1);break;case s.LINE_LOOP:e.lines+=a*r;break;case s.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function n(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:n,update:i}}function Wy(s,t,e){let i=new WeakMap,n=new de;function r(o,a,c){let l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,f=i.get(a);if(f===void 0||f.count!==u){let b=function(){S.dispose(),i.delete(a),a.removeEventListener("dispose",b)};f!==void 0&&f.texture.dispose();let m=a.morphAttributes.position!==void 0,d=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],y=a.morphAttributes.color||[],A=0;m===!0&&(A=1),d===!0&&(A=2),x===!0&&(A=3);let _=a.attributes.position.count*A,M=1;_>t.maxTextureSize&&(M=Math.ceil(_/t.maxTextureSize),_=t.maxTextureSize);let w=new Float32Array(_*M*4*u),S=new Vo(w,_,M,u);S.type=en,S.needsUpdate=!0;let E=A*4;for(let v=0;v<u;v++){let T=g[v],D=p[v],U=y[v],L=_*M*4*v;for(let k=0;k<T.count;k++){let B=k*E;m===!0&&(n.fromBufferAttribute(T,k),w[L+B+0]=n.x,w[L+B+1]=n.y,w[L+B+2]=n.z,w[L+B+3]=0),d===!0&&(n.fromBufferAttribute(D,k),w[L+B+4]=n.x,w[L+B+5]=n.y,w[L+B+6]=n.z,w[L+B+7]=0),x===!0&&(n.fromBufferAttribute(U,k),w[L+B+8]=n.x,w[L+B+9]=n.y,w[L+B+10]=n.z,w[L+B+11]=U.itemSize===4?n.w:1)}}f={count:u,texture:S,size:new Kt(_,M)},i.set(a,f),a.addEventListener("dispose",b)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(s,"morphTexture",o.morphTexture,e);else{let m=0;for(let x=0;x<l.length;x++)m+=l[x];let d=a.morphTargetsRelative?1:1-m;c.getUniforms().setValue(s,"morphTargetBaseInfluence",d),c.getUniforms().setValue(s,"morphTargetInfluences",l)}c.getUniforms().setValue(s,"morphTargetsTexture",f.texture,e),c.getUniforms().setValue(s,"morphTargetsTextureSize",f.size)}return{update:r}}function qy(s,t,e,i){let n=new WeakMap;function r(c){let l=i.render.frame,h=c.geometry,u=t.get(c,h);if(n.get(u)!==l&&(t.update(u),n.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),n.get(c)!==l&&(e.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,s.ARRAY_BUFFER),n.set(c,l))),c.isSkinnedMesh){let f=c.skeleton;n.get(f)!==l&&(f.update(),n.set(f,l))}return u}function o(){n=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:o}}var rm=new vi,Vp=new ta(1,1),om=new Vo,am=new Tl,lm=new Yo,Hp=[],Gp=[],Wp=new Float32Array(16),qp=new Float32Array(9),Xp=new Float32Array(4);function no(s,t,e){let i=s[0];if(i<=0||i>0)return s;let n=t*e,r=Hp[n];if(r===void 0&&(r=new Float32Array(n),Hp[n]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,s[o].toArray(r,a)}return r}function ri(s,t){if(s.length!==t.length)return!1;for(let e=0,i=s.length;e<i;e++)if(s[e]!==t[e])return!1;return!0}function oi(s,t){for(let e=0,i=t.length;e<i;e++)s[e]=t[e]}function Gc(s,t){let e=Gp[t];e===void 0&&(e=new Int32Array(t),Gp[t]=e);for(let i=0;i!==t;++i)e[i]=s.allocateTextureUnit();return e}function Xy(s,t){let e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function Yy(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ri(e,t))return;s.uniform2fv(this.addr,t),oi(e,t)}}function Qy(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(ri(e,t))return;s.uniform3fv(this.addr,t),oi(e,t)}}function Zy(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ri(e,t))return;s.uniform4fv(this.addr,t),oi(e,t)}}function jy(s,t){let e=this.cache,i=t.elements;if(i===void 0){if(ri(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),oi(e,t)}else{if(ri(e,i))return;Xp.set(i),s.uniformMatrix2fv(this.addr,!1,Xp),oi(e,i)}}function Jy(s,t){let e=this.cache,i=t.elements;if(i===void 0){if(ri(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),oi(e,t)}else{if(ri(e,i))return;qp.set(i),s.uniformMatrix3fv(this.addr,!1,qp),oi(e,i)}}function Ky(s,t){let e=this.cache,i=t.elements;if(i===void 0){if(ri(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),oi(e,t)}else{if(ri(e,i))return;Wp.set(i),s.uniformMatrix4fv(this.addr,!1,Wp),oi(e,i)}}function $y(s,t){let e=this.cache;e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function tv(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ri(e,t))return;s.uniform2iv(this.addr,t),oi(e,t)}}function ev(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ri(e,t))return;s.uniform3iv(this.addr,t),oi(e,t)}}function iv(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ri(e,t))return;s.uniform4iv(this.addr,t),oi(e,t)}}function nv(s,t){let e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function sv(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ri(e,t))return;s.uniform2uiv(this.addr,t),oi(e,t)}}function rv(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ri(e,t))return;s.uniform3uiv(this.addr,t),oi(e,t)}}function ov(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ri(e,t))return;s.uniform4uiv(this.addr,t),oi(e,t)}}function av(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n);let r;this.type===s.SAMPLER_2D_SHADOW?(Vp.compareFunction=Gu,r=Vp):r=rm,e.setTexture2D(t||r,n)}function lv(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),e.setTexture3D(t||am,n)}function cv(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),e.setTextureCube(t||lm,n)}function hv(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),e.setTexture2DArray(t||om,n)}function uv(s){switch(s){case 5126:return Xy;case 35664:return Yy;case 35665:return Qy;case 35666:return Zy;case 35674:return jy;case 35675:return Jy;case 35676:return Ky;case 5124:case 35670:return $y;case 35667:case 35671:return tv;case 35668:case 35672:return ev;case 35669:case 35673:return iv;case 5125:return nv;case 36294:return sv;case 36295:return rv;case 36296:return ov;case 35678:case 36198:case 36298:case 36306:case 35682:return av;case 35679:case 36299:case 36307:return lv;case 35680:case 36300:case 36308:case 36293:return cv;case 36289:case 36303:case 36311:case 36292:return hv}}function fv(s,t){s.uniform1fv(this.addr,t)}function dv(s,t){let e=no(t,this.size,2);s.uniform2fv(this.addr,e)}function pv(s,t){let e=no(t,this.size,3);s.uniform3fv(this.addr,e)}function mv(s,t){let e=no(t,this.size,4);s.uniform4fv(this.addr,e)}function gv(s,t){let e=no(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function xv(s,t){let e=no(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function yv(s,t){let e=no(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function vv(s,t){s.uniform1iv(this.addr,t)}function _v(s,t){s.uniform2iv(this.addr,t)}function Av(s,t){s.uniform3iv(this.addr,t)}function Mv(s,t){s.uniform4iv(this.addr,t)}function wv(s,t){s.uniform1uiv(this.addr,t)}function bv(s,t){s.uniform2uiv(this.addr,t)}function Sv(s,t){s.uniform3uiv(this.addr,t)}function Tv(s,t){s.uniform4uiv(this.addr,t)}function Ev(s,t,e){let i=this.cache,n=t.length,r=Gc(e,n);ri(i,r)||(s.uniform1iv(this.addr,r),oi(i,r));for(let o=0;o!==n;++o)e.setTexture2D(t[o]||rm,r[o])}function Cv(s,t,e){let i=this.cache,n=t.length,r=Gc(e,n);ri(i,r)||(s.uniform1iv(this.addr,r),oi(i,r));for(let o=0;o!==n;++o)e.setTexture3D(t[o]||am,r[o])}function Dv(s,t,e){let i=this.cache,n=t.length,r=Gc(e,n);ri(i,r)||(s.uniform1iv(this.addr,r),oi(i,r));for(let o=0;o!==n;++o)e.setTextureCube(t[o]||lm,r[o])}function Rv(s,t,e){let i=this.cache,n=t.length,r=Gc(e,n);ri(i,r)||(s.uniform1iv(this.addr,r),oi(i,r));for(let o=0;o!==n;++o)e.setTexture2DArray(t[o]||om,r[o])}function Iv(s){switch(s){case 5126:return fv;case 35664:return dv;case 35665:return pv;case 35666:return mv;case 35674:return gv;case 35675:return xv;case 35676:return yv;case 5124:case 35670:return vv;case 35667:case 35671:return _v;case 35668:case 35672:return Av;case 35669:case 35673:return Mv;case 5125:return wv;case 36294:return bv;case 36295:return Sv;case 36296:return Tv;case 35678:case 36198:case 36298:case 36306:case 35682:return Ev;case 35679:case 36299:case 36307:return Cv;case 35680:case 36300:case 36308:case 36293:return Dv;case 36289:case 36303:case 36311:case 36292:return Rv}}var sf=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=uv(e.type)}},rf=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Iv(e.type)}},of=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let n=this.seq;for(let r=0,o=n.length;r!==o;++r){let a=n[r];a.setValue(t,e[a.id],i)}}},nf=/(\w+)(\])?(\[|\.)?/g;function Yp(s,t){s.seq.push(t),s.map[t.id]=t}function Lv(s,t,e){let i=s.name,n=i.length;for(nf.lastIndex=0;;){let r=nf.exec(i),o=nf.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===n){Yp(e,l===void 0?new sf(a,s,t):new rf(a,s,t));break}else{let u=e.map[a];u===void 0&&(u=new of(a),Yp(e,u)),e=u}}}var io=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let n=0;n<i;++n){let r=t.getActiveUniform(e,n),o=t.getUniformLocation(e,r.name);Lv(r,o,this)}}setValue(t,e,i,n){let r=this.map[e];r!==void 0&&r.setValue(t,i,n)}setOptional(t,e,i){let n=e[i];n!==void 0&&this.setValue(t,i,n)}static upload(t,e,i,n){for(let r=0,o=e.length;r!==o;++r){let a=e[r],c=i[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,n)}}static seqWithValue(t,e){let i=[];for(let n=0,r=t.length;n!==r;++n){let o=t[n];o.id in e&&i.push(o)}return i}};function Qp(s,t,e){let i=s.createShader(t);return s.shaderSource(i,e),s.compileShader(i),i}var Pv=37297,Nv=0;function Uv(s,t){let e=s.split(`
`),i=[],n=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=n;o<r;o++){let a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}var Zp=new pe;function kv(s){Ae._getMatrix(Zp,Ae.workingColorSpace,s);let t=`mat3( ${Zp.elements.map(e=>e.toFixed(4))} )`;switch(Ae.getTransfer(s)){case Fo:return[t,"LinearTransferOETF"];case Le:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function jp(s,t,e){let i=s.getShaderParameter(t,s.COMPILE_STATUS),r=(s.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+Uv(s.getShaderSource(t),a)}else return r}function Ov(s,t){let e=kv(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Fv(s,t){let e;switch(t){case dp:e="Linear";break;case pp:e="Reinhard";break;case mp:e="Cineon";break;case tc:e="ACESFilmic";break;case xp:e="AgX";break;case yp:e="Neutral";break;case gp:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Bc=new z;function zv(){Ae.getLuminanceCoefficients(Bc);let s=Bc.x.toFixed(4),t=Bc.y.toFixed(4),e=Bc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Bv(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(da).join(`
`)}function Vv(s){let t=[];for(let e in s){let i=s[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function Hv(s,t){let e={},i=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let n=0;n<i;n++){let r=s.getActiveAttrib(t,n),o=r.name,a=1;r.type===s.FLOAT_MAT2&&(a=2),r.type===s.FLOAT_MAT3&&(a=3),r.type===s.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:s.getAttribLocation(t,o),locationSize:a}}return e}function da(s){return s!==""}function Jp(s,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Kp(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Gv=/^[ \t]*#include +<([\w\d./]+)>/gm;function af(s){return s.replace(Gv,qv)}var Wv=new Map;function qv(s,t){let e=ce[t];if(e===void 0){let i=Wv.get(t);if(i!==void 0)e=ce[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return af(e)}var Xv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function $p(s){return s.replace(Xv,Yv)}function Yv(s,t,e,i){let n="";for(let r=parseInt(t);r<parseInt(e);r++)n+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return n}function tm(s){let t=`precision ${s.precision} float;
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
#define LOW_PRECISION`),t}function Qv(s){let t="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===Iu?t="SHADOWMAP_TYPE_PCF":s.shadowMapType===Xl?t="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===In&&(t="SHADOWMAP_TYPE_VSM"),t}function Zv(s){let t="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case js:case Js:t="ENVMAP_TYPE_CUBE";break;case Ks:t="ENVMAP_TYPE_CUBE_UV";break}return t}function jv(s){let t="ENVMAP_MODE_REFLECTION";return s.envMap&&s.envMapMode===Js&&(t="ENVMAP_MODE_REFRACTION"),t}function Jv(s){let t="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case Nu:t="ENVMAP_BLENDING_MULTIPLY";break;case up:t="ENVMAP_BLENDING_MIX";break;case fp:t="ENVMAP_BLENDING_ADD";break}return t}function Kv(s){let t=s.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function $v(s,t,e,i){let n=s.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,c=Qv(e),l=Zv(e),h=jv(e),u=Jv(e),f=Kv(e),m=Bv(e),d=Vv(r),x=n.createProgram(),g,p,y=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(da).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(da).join(`
`),p.length>0&&(p+=`
`)):(g=[tm(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(da).join(`
`),p=[tm(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==es?"#define TONE_MAPPING":"",e.toneMapping!==es?ce.tonemapping_pars_fragment:"",e.toneMapping!==es?Fv("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ce.colorspace_pars_fragment,Ov("linearToOutputTexel",e.outputColorSpace),zv(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(da).join(`
`)),o=af(o),o=Jp(o,e),o=Kp(o,e),a=af(a),a=Jp(a,e),a=Kp(a,e),o=$p(o),a=$p(a),e.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,g=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",e.glslVersion===Wu?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Wu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let A=y+g+o,_=y+p+a,M=Qp(n,n.VERTEX_SHADER,A),w=Qp(n,n.FRAGMENT_SHADER,_);n.attachShader(x,M),n.attachShader(x,w),e.index0AttributeName!==void 0?n.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&n.bindAttribLocation(x,0,"position"),n.linkProgram(x);function S(T){if(s.debug.checkShaderErrors){let D=n.getProgramInfoLog(x)||"",U=n.getShaderInfoLog(M)||"",L=n.getShaderInfoLog(w)||"",k=D.trim(),B=U.trim(),j=L.trim(),V=!0,O=!0;if(n.getProgramParameter(x,n.LINK_STATUS)===!1)if(V=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(n,x,M,w);else{let W=jp(n,M,"vertex"),lt=jp(n,w,"fragment");console.error("THREE.WebGLProgram: Shader Error "+n.getError()+" - VALIDATE_STATUS "+n.getProgramParameter(x,n.VALIDATE_STATUS)+`

Material Name: `+T.name+`
Material Type: `+T.type+`

Program Info Log: `+k+`
`+W+`
`+lt)}else k!==""?console.warn("THREE.WebGLProgram: Program Info Log:",k):(B===""||j==="")&&(O=!1);O&&(T.diagnostics={runnable:V,programLog:k,vertexShader:{log:B,prefix:g},fragmentShader:{log:j,prefix:p}})}n.deleteShader(M),n.deleteShader(w),E=new io(n,x),b=Hv(n,x)}let E;this.getUniforms=function(){return E===void 0&&S(this),E};let b;this.getAttributes=function(){return b===void 0&&S(this),b};let v=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return v===!1&&(v=n.getProgramParameter(x,Pv)),v},this.destroy=function(){i.releaseStatesOfProgram(this),n.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Nv++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=M,this.fragmentShader=w,this}var t2=0,lf=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,i=t.fragmentShader,n=this._getShaderStage(e),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(t);return o.has(n)===!1&&(o.add(n),n.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new cf(t),e.set(t,i)),i}},cf=class{constructor(t){this.id=t2++,this.code=t,this.usedTimes=0}};function e2(s,t,e,i,n,r,o){let a=new Go,c=new lf,l=new Set,h=[],u=n.logarithmicDepthBuffer,f=n.vertexTextures,m=n.precision,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(b){return l.add(b),b===0?"uv":`uv${b}`}function g(b,v,T,D,U){let L=D.fog,k=U.geometry,B=b.isMeshStandardMaterial?D.environment:null,j=(b.isMeshStandardMaterial?e:t).get(b.envMap||B),V=j&&j.mapping===Ks?j.image.height:null,O=d[b.type];b.precision!==null&&(m=n.getMaxPrecision(b.precision),m!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",m,"instead."));let W=k.morphAttributes.position||k.morphAttributes.normal||k.morphAttributes.color,lt=W!==void 0?W.length:0,ot=0;k.morphAttributes.position!==void 0&&(ot=1),k.morphAttributes.normal!==void 0&&(ot=2),k.morphAttributes.color!==void 0&&(ot=3);let Mt,$t,Ft,st;if(O){let $=Ln[O];Mt=$.vertexShader,$t=$.fragmentShader}else Mt=b.vertexShader,$t=b.fragmentShader,c.update(b),Ft=c.getVertexShaderID(b),st=c.getFragmentShaderID(b);let rt=s.getRenderTarget(),mt=s.state.buffers.depth.getReversed(),zt=U.isInstancedMesh===!0,yt=U.isBatchedMesh===!0,vt=!!b.map,te=!!b.matcap,F=!!j,le=!!b.aoMap,Bt=!!b.lightMap,It=!!b.bumpMap,Et=!!b.normalMap,qt=!!b.displacementMap,Ct=!!b.emissiveMap,ne=!!b.metalnessMap,bt=!!b.roughnessMap,ue=b.anisotropy>0,N=b.clearcoat>0,C=b.dispersion>0,G=b.iridescence>0,nt=b.sheen>0,ct=b.transmission>0,it=ue&&!!b.anisotropyMap,Vt=N&&!!b.clearcoatMap,gt=N&&!!b.clearcoatNormalMap,kt=N&&!!b.clearcoatRoughnessMap,Lt=G&&!!b.iridescenceMap,ut=G&&!!b.iridescenceThicknessMap,_t=nt&&!!b.sheenColorMap,Yt=nt&&!!b.sheenRoughnessMap,Gt=!!b.specularMap,At=!!b.specularColorMap,se=!!b.specularIntensityMap,H=ct&&!!b.transmissionMap,dt=ct&&!!b.thicknessMap,xt=!!b.gradientMap,Pt=!!b.alphaMap,R=b.alphaTest>0,P=!!b.alphaHash,Y=!!b.extensions,Z=es;b.toneMapped&&(rt===null||rt.isXRRenderTarget===!0)&&(Z=s.toneMapping);let at={shaderID:O,shaderType:b.type,shaderName:b.name,vertexShader:Mt,fragmentShader:$t,defines:b.defines,customVertexShaderID:Ft,customFragmentShaderID:st,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:m,batching:yt,batchingColor:yt&&U._colorsTexture!==null,instancing:zt,instancingColor:zt&&U.instanceColor!==null,instancingMorph:zt&&U.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:rt===null?s.outputColorSpace:rt.isXRRenderTarget===!0?rt.texture.colorSpace:jn,alphaToCoverage:!!b.alphaToCoverage,map:vt,matcap:te,envMap:F,envMapMode:F&&j.mapping,envMapCubeUVHeight:V,aoMap:le,lightMap:Bt,bumpMap:It,normalMap:Et,displacementMap:f&&qt,emissiveMap:Ct,normalMapObjectSpace:Et&&b.normalMapType===Mp,normalMapTangentSpace:Et&&b.normalMapType===Hu,metalnessMap:ne,roughnessMap:bt,anisotropy:ue,anisotropyMap:it,clearcoat:N,clearcoatMap:Vt,clearcoatNormalMap:gt,clearcoatRoughnessMap:kt,dispersion:C,iridescence:G,iridescenceMap:Lt,iridescenceThicknessMap:ut,sheen:nt,sheenColorMap:_t,sheenRoughnessMap:Yt,specularMap:Gt,specularColorMap:At,specularIntensityMap:se,transmission:ct,transmissionMap:H,thicknessMap:dt,gradientMap:xt,opaque:b.transparent===!1&&b.blending===Xs&&b.alphaToCoverage===!1,alphaMap:Pt,alphaTest:R,alphaHash:P,combine:b.combine,mapUv:vt&&x(b.map.channel),aoMapUv:le&&x(b.aoMap.channel),lightMapUv:Bt&&x(b.lightMap.channel),bumpMapUv:It&&x(b.bumpMap.channel),normalMapUv:Et&&x(b.normalMap.channel),displacementMapUv:qt&&x(b.displacementMap.channel),emissiveMapUv:Ct&&x(b.emissiveMap.channel),metalnessMapUv:ne&&x(b.metalnessMap.channel),roughnessMapUv:bt&&x(b.roughnessMap.channel),anisotropyMapUv:it&&x(b.anisotropyMap.channel),clearcoatMapUv:Vt&&x(b.clearcoatMap.channel),clearcoatNormalMapUv:gt&&x(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:kt&&x(b.clearcoatRoughnessMap.channel),iridescenceMapUv:Lt&&x(b.iridescenceMap.channel),iridescenceThicknessMapUv:ut&&x(b.iridescenceThicknessMap.channel),sheenColorMapUv:_t&&x(b.sheenColorMap.channel),sheenRoughnessMapUv:Yt&&x(b.sheenRoughnessMap.channel),specularMapUv:Gt&&x(b.specularMap.channel),specularColorMapUv:At&&x(b.specularColorMap.channel),specularIntensityMapUv:se&&x(b.specularIntensityMap.channel),transmissionMapUv:H&&x(b.transmissionMap.channel),thicknessMapUv:dt&&x(b.thicknessMap.channel),alphaMapUv:Pt&&x(b.alphaMap.channel),vertexTangents:!!k.attributes.tangent&&(Et||ue),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!k.attributes.color&&k.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!k.attributes.uv&&(vt||Pt),fog:!!L,useFog:b.fog===!0,fogExp2:!!L&&L.isFogExp2,flatShading:b.flatShading===!0&&b.wireframe===!1,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:mt,skinning:U.isSkinnedMesh===!0,morphTargets:k.morphAttributes.position!==void 0,morphNormals:k.morphAttributes.normal!==void 0,morphColors:k.morphAttributes.color!==void 0,morphTargetsCount:lt,morphTextureStride:ot,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbes:v.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:b.dithering,shadowMapEnabled:s.shadowMap.enabled&&T.length>0,shadowMapType:s.shadowMap.type,toneMapping:Z,decodeVideoTexture:vt&&b.map.isVideoTexture===!0&&Ae.getTransfer(b.map.colorSpace)===Le,decodeVideoTextureEmissive:Ct&&b.emissiveMap.isVideoTexture===!0&&Ae.getTransfer(b.emissiveMap.colorSpace)===Le,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===Ce,flipSided:b.side===_i,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:Y&&b.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Y&&b.extensions.multiDraw===!0||yt)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return at.vertexUv1s=l.has(1),at.vertexUv2s=l.has(2),at.vertexUv3s=l.has(3),l.clear(),at}function p(b){let v=[];if(b.shaderID?v.push(b.shaderID):(v.push(b.customVertexShaderID),v.push(b.customFragmentShaderID)),b.defines!==void 0)for(let T in b.defines)v.push(T),v.push(b.defines[T]);return b.isRawShaderMaterial===!1&&(y(v,b),A(v,b),v.push(s.outputColorSpace)),v.push(b.customProgramCacheKey),v.join()}function y(b,v){b.push(v.precision),b.push(v.outputColorSpace),b.push(v.envMapMode),b.push(v.envMapCubeUVHeight),b.push(v.mapUv),b.push(v.alphaMapUv),b.push(v.lightMapUv),b.push(v.aoMapUv),b.push(v.bumpMapUv),b.push(v.normalMapUv),b.push(v.displacementMapUv),b.push(v.emissiveMapUv),b.push(v.metalnessMapUv),b.push(v.roughnessMapUv),b.push(v.anisotropyMapUv),b.push(v.clearcoatMapUv),b.push(v.clearcoatNormalMapUv),b.push(v.clearcoatRoughnessMapUv),b.push(v.iridescenceMapUv),b.push(v.iridescenceThicknessMapUv),b.push(v.sheenColorMapUv),b.push(v.sheenRoughnessMapUv),b.push(v.specularMapUv),b.push(v.specularColorMapUv),b.push(v.specularIntensityMapUv),b.push(v.transmissionMapUv),b.push(v.thicknessMapUv),b.push(v.combine),b.push(v.fogExp2),b.push(v.sizeAttenuation),b.push(v.morphTargetsCount),b.push(v.morphAttributeCount),b.push(v.numDirLights),b.push(v.numPointLights),b.push(v.numSpotLights),b.push(v.numSpotLightMaps),b.push(v.numHemiLights),b.push(v.numRectAreaLights),b.push(v.numDirLightShadows),b.push(v.numPointLightShadows),b.push(v.numSpotLightShadows),b.push(v.numSpotLightShadowsWithMaps),b.push(v.numLightProbes),b.push(v.shadowMapType),b.push(v.toneMapping),b.push(v.numClippingPlanes),b.push(v.numClipIntersection),b.push(v.depthPacking)}function A(b,v){a.disableAll(),v.supportsVertexTextures&&a.enable(0),v.instancing&&a.enable(1),v.instancingColor&&a.enable(2),v.instancingMorph&&a.enable(3),v.matcap&&a.enable(4),v.envMap&&a.enable(5),v.normalMapObjectSpace&&a.enable(6),v.normalMapTangentSpace&&a.enable(7),v.clearcoat&&a.enable(8),v.iridescence&&a.enable(9),v.alphaTest&&a.enable(10),v.vertexColors&&a.enable(11),v.vertexAlphas&&a.enable(12),v.vertexUv1s&&a.enable(13),v.vertexUv2s&&a.enable(14),v.vertexUv3s&&a.enable(15),v.vertexTangents&&a.enable(16),v.anisotropy&&a.enable(17),v.alphaHash&&a.enable(18),v.batching&&a.enable(19),v.dispersion&&a.enable(20),v.batchingColor&&a.enable(21),v.gradientMap&&a.enable(22),b.push(a.mask),a.disableAll(),v.fog&&a.enable(0),v.useFog&&a.enable(1),v.flatShading&&a.enable(2),v.logarithmicDepthBuffer&&a.enable(3),v.reversedDepthBuffer&&a.enable(4),v.skinning&&a.enable(5),v.morphTargets&&a.enable(6),v.morphNormals&&a.enable(7),v.morphColors&&a.enable(8),v.premultipliedAlpha&&a.enable(9),v.shadowMapEnabled&&a.enable(10),v.doubleSided&&a.enable(11),v.flipSided&&a.enable(12),v.useDepthPacking&&a.enable(13),v.dithering&&a.enable(14),v.transmission&&a.enable(15),v.sheen&&a.enable(16),v.opaque&&a.enable(17),v.pointsUvs&&a.enable(18),v.decodeVideoTexture&&a.enable(19),v.decodeVideoTextureEmissive&&a.enable(20),v.alphaToCoverage&&a.enable(21),b.push(a.mask)}function _(b){let v=d[b.type],T;if(v){let D=Ln[v];T=Oc.clone(D.uniforms)}else T=b.uniforms;return T}function M(b,v){let T;for(let D=0,U=h.length;D<U;D++){let L=h[D];if(L.cacheKey===v){T=L,++T.usedTimes;break}}return T===void 0&&(T=new $v(s,v,b,r),h.push(T)),T}function w(b){if(--b.usedTimes===0){let v=h.indexOf(b);h[v]=h[h.length-1],h.pop(),b.destroy()}}function S(b){c.remove(b)}function E(){c.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:_,acquireProgram:M,releaseProgram:w,releaseShaderCache:S,programs:h,dispose:E}}function i2(){let s=new WeakMap;function t(o){return s.has(o)}function e(o){let a=s.get(o);return a===void 0&&(a={},s.set(o,a)),a}function i(o){s.delete(o)}function n(o,a,c){s.get(o)[a]=c}function r(){s=new WeakMap}return{has:t,get:e,remove:i,update:n,dispose:r}}function n2(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.z!==t.z?s.z-t.z:s.id-t.id}function em(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function im(){let s=[],t=0,e=[],i=[],n=[];function r(){t=0,e.length=0,i.length=0,n.length=0}function o(u,f,m,d,x,g){let p=s[t];return p===void 0?(p={id:u.id,object:u,geometry:f,material:m,groupOrder:d,renderOrder:u.renderOrder,z:x,group:g},s[t]=p):(p.id=u.id,p.object=u,p.geometry=f,p.material=m,p.groupOrder=d,p.renderOrder=u.renderOrder,p.z=x,p.group=g),t++,p}function a(u,f,m,d,x,g){let p=o(u,f,m,d,x,g);m.transmission>0?i.push(p):m.transparent===!0?n.push(p):e.push(p)}function c(u,f,m,d,x,g){let p=o(u,f,m,d,x,g);m.transmission>0?i.unshift(p):m.transparent===!0?n.unshift(p):e.unshift(p)}function l(u,f){e.length>1&&e.sort(u||n2),i.length>1&&i.sort(f||em),n.length>1&&n.sort(f||em)}function h(){for(let u=t,f=s.length;u<f;u++){let m=s[u];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:i,transparent:n,init:r,push:a,unshift:c,finish:h,sort:l}}function s2(){let s=new WeakMap;function t(i,n){let r=s.get(i),o;return r===void 0?(o=new im,s.set(i,[o])):n>=r.length?(o=new im,r.push(o)):o=r[n],o}function e(){s=new WeakMap}return{get:t,dispose:e}}function r2(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new z,color:new Zt};break;case"SpotLight":e={position:new z,direction:new z,color:new Zt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new z,color:new Zt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new z,skyColor:new Zt,groundColor:new Zt};break;case"RectAreaLight":e={color:new Zt,position:new z,halfWidth:new z,halfHeight:new z};break}return s[t.id]=e,e}}}function o2(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Kt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Kt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Kt,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}var a2=0;function l2(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function c2(s){let t=new r2,e=o2(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new z);let n=new z,r=new xe,o=new xe;function a(l){let h=0,u=0,f=0;for(let b=0;b<9;b++)i.probe[b].set(0,0,0);let m=0,d=0,x=0,g=0,p=0,y=0,A=0,_=0,M=0,w=0,S=0;l.sort(l2);for(let b=0,v=l.length;b<v;b++){let T=l[b],D=T.color,U=T.intensity,L=T.distance,k=T.shadow&&T.shadow.map?T.shadow.map.texture:null;if(T.isAmbientLight)h+=D.r*U,u+=D.g*U,f+=D.b*U;else if(T.isLightProbe){for(let B=0;B<9;B++)i.probe[B].addScaledVector(T.sh.coefficients[B],U);S++}else if(T.isDirectionalLight){let B=t.get(T);if(B.color.copy(T.color).multiplyScalar(T.intensity),T.castShadow){let j=T.shadow,V=e.get(T);V.shadowIntensity=j.intensity,V.shadowBias=j.bias,V.shadowNormalBias=j.normalBias,V.shadowRadius=j.radius,V.shadowMapSize=j.mapSize,i.directionalShadow[m]=V,i.directionalShadowMap[m]=k,i.directionalShadowMatrix[m]=T.shadow.matrix,y++}i.directional[m]=B,m++}else if(T.isSpotLight){let B=t.get(T);B.position.setFromMatrixPosition(T.matrixWorld),B.color.copy(D).multiplyScalar(U),B.distance=L,B.coneCos=Math.cos(T.angle),B.penumbraCos=Math.cos(T.angle*(1-T.penumbra)),B.decay=T.decay,i.spot[x]=B;let j=T.shadow;if(T.map&&(i.spotLightMap[M]=T.map,M++,j.updateMatrices(T),T.castShadow&&w++),i.spotLightMatrix[x]=j.matrix,T.castShadow){let V=e.get(T);V.shadowIntensity=j.intensity,V.shadowBias=j.bias,V.shadowNormalBias=j.normalBias,V.shadowRadius=j.radius,V.shadowMapSize=j.mapSize,i.spotShadow[x]=V,i.spotShadowMap[x]=k,_++}x++}else if(T.isRectAreaLight){let B=t.get(T);B.color.copy(D).multiplyScalar(U),B.halfWidth.set(T.width*.5,0,0),B.halfHeight.set(0,T.height*.5,0),i.rectArea[g]=B,g++}else if(T.isPointLight){let B=t.get(T);if(B.color.copy(T.color).multiplyScalar(T.intensity),B.distance=T.distance,B.decay=T.decay,T.castShadow){let j=T.shadow,V=e.get(T);V.shadowIntensity=j.intensity,V.shadowBias=j.bias,V.shadowNormalBias=j.normalBias,V.shadowRadius=j.radius,V.shadowMapSize=j.mapSize,V.shadowCameraNear=j.camera.near,V.shadowCameraFar=j.camera.far,i.pointShadow[d]=V,i.pointShadowMap[d]=k,i.pointShadowMatrix[d]=T.shadow.matrix,A++}i.point[d]=B,d++}else if(T.isHemisphereLight){let B=t.get(T);B.skyColor.copy(T.color).multiplyScalar(U),B.groundColor.copy(T.groundColor).multiplyScalar(U),i.hemi[p]=B,p++}}g>0&&(s.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=wt.LTC_FLOAT_1,i.rectAreaLTC2=wt.LTC_FLOAT_2):(i.rectAreaLTC1=wt.LTC_HALF_1,i.rectAreaLTC2=wt.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=f;let E=i.hash;(E.directionalLength!==m||E.pointLength!==d||E.spotLength!==x||E.rectAreaLength!==g||E.hemiLength!==p||E.numDirectionalShadows!==y||E.numPointShadows!==A||E.numSpotShadows!==_||E.numSpotMaps!==M||E.numLightProbes!==S)&&(i.directional.length=m,i.spot.length=x,i.rectArea.length=g,i.point.length=d,i.hemi.length=p,i.directionalShadow.length=y,i.directionalShadowMap.length=y,i.pointShadow.length=A,i.pointShadowMap.length=A,i.spotShadow.length=_,i.spotShadowMap.length=_,i.directionalShadowMatrix.length=y,i.pointShadowMatrix.length=A,i.spotLightMatrix.length=_+M-w,i.spotLightMap.length=M,i.numSpotLightShadowsWithMaps=w,i.numLightProbes=S,E.directionalLength=m,E.pointLength=d,E.spotLength=x,E.rectAreaLength=g,E.hemiLength=p,E.numDirectionalShadows=y,E.numPointShadows=A,E.numSpotShadows=_,E.numSpotMaps=M,E.numLightProbes=S,i.version=a2++)}function c(l,h){let u=0,f=0,m=0,d=0,x=0,g=h.matrixWorldInverse;for(let p=0,y=l.length;p<y;p++){let A=l[p];if(A.isDirectionalLight){let _=i.directional[u];_.direction.setFromMatrixPosition(A.matrixWorld),n.setFromMatrixPosition(A.target.matrixWorld),_.direction.sub(n),_.direction.transformDirection(g),u++}else if(A.isSpotLight){let _=i.spot[m];_.position.setFromMatrixPosition(A.matrixWorld),_.position.applyMatrix4(g),_.direction.setFromMatrixPosition(A.matrixWorld),n.setFromMatrixPosition(A.target.matrixWorld),_.direction.sub(n),_.direction.transformDirection(g),m++}else if(A.isRectAreaLight){let _=i.rectArea[d];_.position.setFromMatrixPosition(A.matrixWorld),_.position.applyMatrix4(g),o.identity(),r.copy(A.matrixWorld),r.premultiply(g),o.extractRotation(r),_.halfWidth.set(A.width*.5,0,0),_.halfHeight.set(0,A.height*.5,0),_.halfWidth.applyMatrix4(o),_.halfHeight.applyMatrix4(o),d++}else if(A.isPointLight){let _=i.point[f];_.position.setFromMatrixPosition(A.matrixWorld),_.position.applyMatrix4(g),f++}else if(A.isHemisphereLight){let _=i.hemi[x];_.direction.setFromMatrixPosition(A.matrixWorld),_.direction.transformDirection(g),x++}}}return{setup:a,setupView:c,state:i}}function nm(s){let t=new c2(s),e=[],i=[];function n(h){l.camera=h,e.length=0,i.length=0}function r(h){e.push(h)}function o(h){i.push(h)}function a(){t.setup(e)}function c(h){t.setupView(e,h)}let l={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:n,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function h2(s){let t=new WeakMap;function e(n,r=0){let o=t.get(n),a;return o===void 0?(a=new nm(s),t.set(n,[a])):r>=o.length?(a=new nm(s),o.push(a)):a=o[r],a}function i(){t=new WeakMap}return{get:e,dispose:i}}var u2=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,f2=`uniform sampler2D shadow_pass;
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
}`;function d2(s,t,e){let i=new Ms,n=new Kt,r=new Kt,o=new de,a=new Pl({depthPacking:Ap}),c=new Nl,l={},h=e.maxTextureSize,u={[Qn]:_i,[_i]:Qn,[Ce]:Ce},f=new Me({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Kt},radius:{value:4}},vertexShader:u2,fragmentShader:f2}),m=f.clone();m.defines.HORIZONTAL_PASS=1;let d=new je;d.setAttribute("position",new Xe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new ae(d,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Iu;let p=this.type;this.render=function(w,S,E){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||w.length===0)return;let b=s.getRenderTarget(),v=s.getActiveCubeFace(),T=s.getActiveMipmapLevel(),D=s.state;D.setBlending(ts),D.buffers.depth.getReversed()===!0?D.buffers.color.setClear(0,0,0,0):D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);let U=p!==In&&this.type===In,L=p===In&&this.type!==In;for(let k=0,B=w.length;k<B;k++){let j=w[k],V=j.shadow;if(V===void 0){console.warn("THREE.WebGLShadowMap:",j,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;n.copy(V.mapSize);let O=V.getFrameExtents();if(n.multiply(O),r.copy(V.mapSize),(n.x>h||n.y>h)&&(n.x>h&&(r.x=Math.floor(h/O.x),n.x=r.x*O.x,V.mapSize.x=r.x),n.y>h&&(r.y=Math.floor(h/O.y),n.y=r.y*O.y,V.mapSize.y=r.y)),V.map===null||U===!0||L===!0){let lt=this.type!==In?{minFilter:qi,magFilter:qi}:{};V.map!==null&&V.map.dispose(),V.map=new Ci(n.x,n.y,lt),V.map.texture.name=j.name+".shadowMap",V.camera.updateProjectionMatrix()}s.setRenderTarget(V.map),s.clear();let W=V.getViewportCount();for(let lt=0;lt<W;lt++){let ot=V.getViewport(lt);o.set(r.x*ot.x,r.y*ot.y,r.x*ot.z,r.y*ot.w),D.viewport(o),V.updateMatrices(j,lt),i=V.getFrustum(),_(S,E,V.camera,j,this.type)}V.isPointLightShadow!==!0&&this.type===In&&y(V,E),V.needsUpdate=!1}p=this.type,g.needsUpdate=!1,s.setRenderTarget(b,v,T)};function y(w,S){let E=t.update(x);f.defines.VSM_SAMPLES!==w.blurSamples&&(f.defines.VSM_SAMPLES=w.blurSamples,m.defines.VSM_SAMPLES=w.blurSamples,f.needsUpdate=!0,m.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new Ci(n.x,n.y)),f.uniforms.shadow_pass.value=w.map.texture,f.uniforms.resolution.value=w.mapSize,f.uniforms.radius.value=w.radius,s.setRenderTarget(w.mapPass),s.clear(),s.renderBufferDirect(S,null,E,f,x,null),m.uniforms.shadow_pass.value=w.mapPass.texture,m.uniforms.resolution.value=w.mapSize,m.uniforms.radius.value=w.radius,s.setRenderTarget(w.map),s.clear(),s.renderBufferDirect(S,null,E,m,x,null)}function A(w,S,E,b){let v=null,T=E.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(T!==void 0)v=T;else if(v=E.isPointLight===!0?c:a,s.localClippingEnabled&&S.clipShadows===!0&&Array.isArray(S.clippingPlanes)&&S.clippingPlanes.length!==0||S.displacementMap&&S.displacementScale!==0||S.alphaMap&&S.alphaTest>0||S.map&&S.alphaTest>0||S.alphaToCoverage===!0){let D=v.uuid,U=S.uuid,L=l[D];L===void 0&&(L={},l[D]=L);let k=L[U];k===void 0&&(k=v.clone(),L[U]=k,S.addEventListener("dispose",M)),v=k}if(v.visible=S.visible,v.wireframe=S.wireframe,b===In?v.side=S.shadowSide!==null?S.shadowSide:S.side:v.side=S.shadowSide!==null?S.shadowSide:u[S.side],v.alphaMap=S.alphaMap,v.alphaTest=S.alphaToCoverage===!0?.5:S.alphaTest,v.map=S.map,v.clipShadows=S.clipShadows,v.clippingPlanes=S.clippingPlanes,v.clipIntersection=S.clipIntersection,v.displacementMap=S.displacementMap,v.displacementScale=S.displacementScale,v.displacementBias=S.displacementBias,v.wireframeLinewidth=S.wireframeLinewidth,v.linewidth=S.linewidth,E.isPointLight===!0&&v.isMeshDistanceMaterial===!0){let D=s.properties.get(v);D.light=E}return v}function _(w,S,E,b,v){if(w.visible===!1)return;if(w.layers.test(S.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&v===In)&&(!w.frustumCulled||i.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,w.matrixWorld);let U=t.update(w),L=w.material;if(Array.isArray(L)){let k=U.groups;for(let B=0,j=k.length;B<j;B++){let V=k[B],O=L[V.materialIndex];if(O&&O.visible){let W=A(w,O,b,v);w.onBeforeShadow(s,w,S,E,U,W,V),s.renderBufferDirect(E,null,U,W,w,V),w.onAfterShadow(s,w,S,E,U,W,V)}}}else if(L.visible){let k=A(w,L,b,v);w.onBeforeShadow(s,w,S,E,U,k,null),s.renderBufferDirect(E,null,U,k,w,null),w.onAfterShadow(s,w,S,E,U,k,null)}}let D=w.children;for(let U=0,L=D.length;U<L;U++)_(D[U],S,E,b,v)}function M(w){w.target.removeEventListener("dispose",M);for(let E in l){let b=l[E],v=w.target.uuid;v in b&&(b[v].dispose(),delete b[v])}}}var p2={[Yl]:Ql,[Zl]:Kl,[jl]:$l,[Zn]:Jl,[Ql]:Yl,[Kl]:Zl,[$l]:jl,[Jl]:Zn};function m2(s,t){function e(){let H=!1,dt=new de,xt=null,Pt=new de(0,0,0,0);return{setMask:function(R){xt!==R&&!H&&(s.colorMask(R,R,R,R),xt=R)},setLocked:function(R){H=R},setClear:function(R,P,Y,Z,at){at===!0&&(R*=Z,P*=Z,Y*=Z),dt.set(R,P,Y,Z),Pt.equals(dt)===!1&&(s.clearColor(R,P,Y,Z),Pt.copy(dt))},reset:function(){H=!1,xt=null,Pt.set(-1,0,0,0)}}}function i(){let H=!1,dt=!1,xt=null,Pt=null,R=null;return{setReversed:function(P){if(dt!==P){let Y=t.get("EXT_clip_control");P?Y.clipControlEXT(Y.LOWER_LEFT_EXT,Y.ZERO_TO_ONE_EXT):Y.clipControlEXT(Y.LOWER_LEFT_EXT,Y.NEGATIVE_ONE_TO_ONE_EXT),dt=P;let Z=R;R=null,this.setClear(Z)}},getReversed:function(){return dt},setTest:function(P){P?rt(s.DEPTH_TEST):mt(s.DEPTH_TEST)},setMask:function(P){xt!==P&&!H&&(s.depthMask(P),xt=P)},setFunc:function(P){if(dt&&(P=p2[P]),Pt!==P){switch(P){case Yl:s.depthFunc(s.NEVER);break;case Ql:s.depthFunc(s.ALWAYS);break;case Zl:s.depthFunc(s.LESS);break;case Zn:s.depthFunc(s.LEQUAL);break;case jl:s.depthFunc(s.EQUAL);break;case Jl:s.depthFunc(s.GEQUAL);break;case Kl:s.depthFunc(s.GREATER);break;case $l:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}Pt=P}},setLocked:function(P){H=P},setClear:function(P){R!==P&&(dt&&(P=1-P),s.clearDepth(P),R=P)},reset:function(){H=!1,xt=null,Pt=null,R=null,dt=!1}}}function n(){let H=!1,dt=null,xt=null,Pt=null,R=null,P=null,Y=null,Z=null,at=null;return{setTest:function($){H||($?rt(s.STENCIL_TEST):mt(s.STENCIL_TEST))},setMask:function($){dt!==$&&!H&&(s.stencilMask($),dt=$)},setFunc:function($,K,Dt){(xt!==$||Pt!==K||R!==Dt)&&(s.stencilFunc($,K,Dt),xt=$,Pt=K,R=Dt)},setOp:function($,K,Dt){(P!==$||Y!==K||Z!==Dt)&&(s.stencilOp($,K,Dt),P=$,Y=K,Z=Dt)},setLocked:function($){H=$},setClear:function($){at!==$&&(s.clearStencil($),at=$)},reset:function(){H=!1,dt=null,xt=null,Pt=null,R=null,P=null,Y=null,Z=null,at=null}}}let r=new e,o=new i,a=new n,c=new WeakMap,l=new WeakMap,h={},u={},f=new WeakMap,m=[],d=null,x=!1,g=null,p=null,y=null,A=null,_=null,M=null,w=null,S=new Zt(0,0,0),E=0,b=!1,v=null,T=null,D=null,U=null,L=null,k=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),B=!1,j=0,V=s.getParameter(s.VERSION);V.indexOf("WebGL")!==-1?(j=parseFloat(/^WebGL (\d)/.exec(V)[1]),B=j>=1):V.indexOf("OpenGL ES")!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),B=j>=2);let O=null,W={},lt=s.getParameter(s.SCISSOR_BOX),ot=s.getParameter(s.VIEWPORT),Mt=new de().fromArray(lt),$t=new de().fromArray(ot);function Ft(H,dt,xt,Pt){let R=new Uint8Array(4),P=s.createTexture();s.bindTexture(H,P),s.texParameteri(H,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(H,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Y=0;Y<xt;Y++)H===s.TEXTURE_3D||H===s.TEXTURE_2D_ARRAY?s.texImage3D(dt,0,s.RGBA,1,1,Pt,0,s.RGBA,s.UNSIGNED_BYTE,R):s.texImage2D(dt+Y,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,R);return P}let st={};st[s.TEXTURE_2D]=Ft(s.TEXTURE_2D,s.TEXTURE_2D,1),st[s.TEXTURE_CUBE_MAP]=Ft(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),st[s.TEXTURE_2D_ARRAY]=Ft(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),st[s.TEXTURE_3D]=Ft(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),rt(s.DEPTH_TEST),o.setFunc(Zn),It(!1),Et(Ru),rt(s.CULL_FACE),le(ts);function rt(H){h[H]!==!0&&(s.enable(H),h[H]=!0)}function mt(H){h[H]!==!1&&(s.disable(H),h[H]=!1)}function zt(H,dt){return u[H]!==dt?(s.bindFramebuffer(H,dt),u[H]=dt,H===s.DRAW_FRAMEBUFFER&&(u[s.FRAMEBUFFER]=dt),H===s.FRAMEBUFFER&&(u[s.DRAW_FRAMEBUFFER]=dt),!0):!1}function yt(H,dt){let xt=m,Pt=!1;if(H){xt=f.get(dt),xt===void 0&&(xt=[],f.set(dt,xt));let R=H.textures;if(xt.length!==R.length||xt[0]!==s.COLOR_ATTACHMENT0){for(let P=0,Y=R.length;P<Y;P++)xt[P]=s.COLOR_ATTACHMENT0+P;xt.length=R.length,Pt=!0}}else xt[0]!==s.BACK&&(xt[0]=s.BACK,Pt=!0);Pt&&s.drawBuffers(xt)}function vt(H){return d!==H?(s.useProgram(H),d=H,!0):!1}let te={[ys]:s.FUNC_ADD,[Qd]:s.FUNC_SUBTRACT,[Zd]:s.FUNC_REVERSE_SUBTRACT};te[jd]=s.MIN,te[Jd]=s.MAX;let F={[Kd]:s.ZERO,[$d]:s.ONE,[tp]:s.SRC_COLOR,[yl]:s.SRC_ALPHA,[op]:s.SRC_ALPHA_SATURATE,[sp]:s.DST_COLOR,[ip]:s.DST_ALPHA,[ep]:s.ONE_MINUS_SRC_COLOR,[vl]:s.ONE_MINUS_SRC_ALPHA,[rp]:s.ONE_MINUS_DST_COLOR,[np]:s.ONE_MINUS_DST_ALPHA,[ap]:s.CONSTANT_COLOR,[lp]:s.ONE_MINUS_CONSTANT_COLOR,[cp]:s.CONSTANT_ALPHA,[hp]:s.ONE_MINUS_CONSTANT_ALPHA};function le(H,dt,xt,Pt,R,P,Y,Z,at,$){if(H===ts){x===!0&&(mt(s.BLEND),x=!1);return}if(x===!1&&(rt(s.BLEND),x=!0),H!==Yd){if(H!==g||$!==b){if((p!==ys||_!==ys)&&(s.blendEquation(s.FUNC_ADD),p=ys,_=ys),$)switch(H){case Xs:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Es:s.blendFunc(s.ONE,s.ONE);break;case Lu:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Pu:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",H);break}else switch(H){case Xs:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Es:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case Lu:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Pu:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",H);break}y=null,A=null,M=null,w=null,S.set(0,0,0),E=0,g=H,b=$}return}R=R||dt,P=P||xt,Y=Y||Pt,(dt!==p||R!==_)&&(s.blendEquationSeparate(te[dt],te[R]),p=dt,_=R),(xt!==y||Pt!==A||P!==M||Y!==w)&&(s.blendFuncSeparate(F[xt],F[Pt],F[P],F[Y]),y=xt,A=Pt,M=P,w=Y),(Z.equals(S)===!1||at!==E)&&(s.blendColor(Z.r,Z.g,Z.b,at),S.copy(Z),E=at),g=H,b=!1}function Bt(H,dt){H.side===Ce?mt(s.CULL_FACE):rt(s.CULL_FACE);let xt=H.side===_i;dt&&(xt=!xt),It(xt),H.blending===Xs&&H.transparent===!1?le(ts):le(H.blending,H.blendEquation,H.blendSrc,H.blendDst,H.blendEquationAlpha,H.blendSrcAlpha,H.blendDstAlpha,H.blendColor,H.blendAlpha,H.premultipliedAlpha),o.setFunc(H.depthFunc),o.setTest(H.depthTest),o.setMask(H.depthWrite),r.setMask(H.colorWrite);let Pt=H.stencilWrite;a.setTest(Pt),Pt&&(a.setMask(H.stencilWriteMask),a.setFunc(H.stencilFunc,H.stencilRef,H.stencilFuncMask),a.setOp(H.stencilFail,H.stencilZFail,H.stencilZPass)),Ct(H.polygonOffset,H.polygonOffsetFactor,H.polygonOffsetUnits),H.alphaToCoverage===!0?rt(s.SAMPLE_ALPHA_TO_COVERAGE):mt(s.SAMPLE_ALPHA_TO_COVERAGE)}function It(H){v!==H&&(H?s.frontFace(s.CW):s.frontFace(s.CCW),v=H)}function Et(H){H!==qd?(rt(s.CULL_FACE),H!==T&&(H===Ru?s.cullFace(s.BACK):H===Xd?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):mt(s.CULL_FACE),T=H}function qt(H){H!==D&&(B&&s.lineWidth(H),D=H)}function Ct(H,dt,xt){H?(rt(s.POLYGON_OFFSET_FILL),(U!==dt||L!==xt)&&(s.polygonOffset(dt,xt),U=dt,L=xt)):mt(s.POLYGON_OFFSET_FILL)}function ne(H){H?rt(s.SCISSOR_TEST):mt(s.SCISSOR_TEST)}function bt(H){H===void 0&&(H=s.TEXTURE0+k-1),O!==H&&(s.activeTexture(H),O=H)}function ue(H,dt,xt){xt===void 0&&(O===null?xt=s.TEXTURE0+k-1:xt=O);let Pt=W[xt];Pt===void 0&&(Pt={type:void 0,texture:void 0},W[xt]=Pt),(Pt.type!==H||Pt.texture!==dt)&&(O!==xt&&(s.activeTexture(xt),O=xt),s.bindTexture(H,dt||st[H]),Pt.type=H,Pt.texture=dt)}function N(){let H=W[O];H!==void 0&&H.type!==void 0&&(s.bindTexture(H.type,null),H.type=void 0,H.texture=void 0)}function C(){try{s.compressedTexImage2D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function G(){try{s.compressedTexImage3D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function nt(){try{s.texSubImage2D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function ct(){try{s.texSubImage3D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function it(){try{s.compressedTexSubImage2D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Vt(){try{s.compressedTexSubImage3D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function gt(){try{s.texStorage2D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function kt(){try{s.texStorage3D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Lt(){try{s.texImage2D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function ut(){try{s.texImage3D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function _t(H){Mt.equals(H)===!1&&(s.scissor(H.x,H.y,H.z,H.w),Mt.copy(H))}function Yt(H){$t.equals(H)===!1&&(s.viewport(H.x,H.y,H.z,H.w),$t.copy(H))}function Gt(H,dt){let xt=l.get(dt);xt===void 0&&(xt=new WeakMap,l.set(dt,xt));let Pt=xt.get(H);Pt===void 0&&(Pt=s.getUniformBlockIndex(dt,H.name),xt.set(H,Pt))}function At(H,dt){let Pt=l.get(dt).get(H);c.get(dt)!==Pt&&(s.uniformBlockBinding(dt,Pt,H.__bindingPointIndex),c.set(dt,Pt))}function se(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),o.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),h={},O=null,W={},u={},f=new WeakMap,m=[],d=null,x=!1,g=null,p=null,y=null,A=null,_=null,M=null,w=null,S=new Zt(0,0,0),E=0,b=!1,v=null,T=null,D=null,U=null,L=null,Mt.set(0,0,s.canvas.width,s.canvas.height),$t.set(0,0,s.canvas.width,s.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:rt,disable:mt,bindFramebuffer:zt,drawBuffers:yt,useProgram:vt,setBlending:le,setMaterial:Bt,setFlipSided:It,setCullFace:Et,setLineWidth:qt,setPolygonOffset:Ct,setScissorTest:ne,activeTexture:bt,bindTexture:ue,unbindTexture:N,compressedTexImage2D:C,compressedTexImage3D:G,texImage2D:Lt,texImage3D:ut,updateUBOMapping:Gt,uniformBlockBinding:At,texStorage2D:gt,texStorage3D:kt,texSubImage2D:nt,texSubImage3D:ct,compressedTexSubImage2D:it,compressedTexSubImage3D:Vt,scissor:_t,viewport:Yt,reset:se}}function g2(s,t,e,i,n,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Kt,h=new WeakMap,u,f=new WeakMap,m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function d(N,C){return m?new OffscreenCanvas(N,C):Bo("canvas")}function x(N,C,G){let nt=1,ct=ue(N);if((ct.width>G||ct.height>G)&&(nt=G/Math.max(ct.width,ct.height)),nt<1)if(typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&N instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&N instanceof ImageBitmap||typeof VideoFrame<"u"&&N instanceof VideoFrame){let it=Math.floor(nt*ct.width),Vt=Math.floor(nt*ct.height);u===void 0&&(u=d(it,Vt));let gt=C?d(it,Vt):u;return gt.width=it,gt.height=Vt,gt.getContext("2d").drawImage(N,0,0,it,Vt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ct.width+"x"+ct.height+") to ("+it+"x"+Vt+")."),gt}else return"data"in N&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ct.width+"x"+ct.height+")."),N;return N}function g(N){return N.generateMipmaps}function p(N){s.generateMipmap(N)}function y(N){return N.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:N.isWebGL3DRenderTarget?s.TEXTURE_3D:N.isWebGLArrayRenderTarget||N.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function A(N,C,G,nt,ct=!1){if(N!==null){if(s[N]!==void 0)return s[N];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+N+"'")}let it=C;if(C===s.RED&&(G===s.FLOAT&&(it=s.R32F),G===s.HALF_FLOAT&&(it=s.R16F),G===s.UNSIGNED_BYTE&&(it=s.R8)),C===s.RED_INTEGER&&(G===s.UNSIGNED_BYTE&&(it=s.R8UI),G===s.UNSIGNED_SHORT&&(it=s.R16UI),G===s.UNSIGNED_INT&&(it=s.R32UI),G===s.BYTE&&(it=s.R8I),G===s.SHORT&&(it=s.R16I),G===s.INT&&(it=s.R32I)),C===s.RG&&(G===s.FLOAT&&(it=s.RG32F),G===s.HALF_FLOAT&&(it=s.RG16F),G===s.UNSIGNED_BYTE&&(it=s.RG8)),C===s.RG_INTEGER&&(G===s.UNSIGNED_BYTE&&(it=s.RG8UI),G===s.UNSIGNED_SHORT&&(it=s.RG16UI),G===s.UNSIGNED_INT&&(it=s.RG32UI),G===s.BYTE&&(it=s.RG8I),G===s.SHORT&&(it=s.RG16I),G===s.INT&&(it=s.RG32I)),C===s.RGB_INTEGER&&(G===s.UNSIGNED_BYTE&&(it=s.RGB8UI),G===s.UNSIGNED_SHORT&&(it=s.RGB16UI),G===s.UNSIGNED_INT&&(it=s.RGB32UI),G===s.BYTE&&(it=s.RGB8I),G===s.SHORT&&(it=s.RGB16I),G===s.INT&&(it=s.RGB32I)),C===s.RGBA_INTEGER&&(G===s.UNSIGNED_BYTE&&(it=s.RGBA8UI),G===s.UNSIGNED_SHORT&&(it=s.RGBA16UI),G===s.UNSIGNED_INT&&(it=s.RGBA32UI),G===s.BYTE&&(it=s.RGBA8I),G===s.SHORT&&(it=s.RGBA16I),G===s.INT&&(it=s.RGBA32I)),C===s.RGB&&(G===s.UNSIGNED_INT_5_9_9_9_REV&&(it=s.RGB9_E5),G===s.UNSIGNED_INT_10F_11F_11F_REV&&(it=s.R11F_G11F_B10F)),C===s.RGBA){let Vt=ct?Fo:Ae.getTransfer(nt);G===s.FLOAT&&(it=s.RGBA32F),G===s.HALF_FLOAT&&(it=s.RGBA16F),G===s.UNSIGNED_BYTE&&(it=Vt===Le?s.SRGB8_ALPHA8:s.RGBA8),G===s.UNSIGNED_SHORT_4_4_4_4&&(it=s.RGBA4),G===s.UNSIGNED_SHORT_5_5_5_1&&(it=s.RGB5_A1)}return(it===s.R16F||it===s.R32F||it===s.RG16F||it===s.RG32F||it===s.RGBA16F||it===s.RGBA32F)&&t.get("EXT_color_buffer_float"),it}function _(N,C){let G;return N?C===null||C===is||C===Kr?G=s.DEPTH24_STENCIL8:C===en?G=s.DEPTH32F_STENCIL8:C===Jr&&(G=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):C===null||C===is||C===Kr?G=s.DEPTH_COMPONENT24:C===en?G=s.DEPTH_COMPONENT32F:C===Jr&&(G=s.DEPTH_COMPONENT16),G}function M(N,C){return g(N)===!0||N.isFramebufferTexture&&N.minFilter!==qi&&N.minFilter!==Ye?Math.log2(Math.max(C.width,C.height))+1:N.mipmaps!==void 0&&N.mipmaps.length>0?N.mipmaps.length:N.isCompressedTexture&&Array.isArray(N.image)?C.mipmaps.length:1}function w(N){let C=N.target;C.removeEventListener("dispose",w),E(C),C.isVideoTexture&&h.delete(C)}function S(N){let C=N.target;C.removeEventListener("dispose",S),v(C)}function E(N){let C=i.get(N);if(C.__webglInit===void 0)return;let G=N.source,nt=f.get(G);if(nt){let ct=nt[C.__cacheKey];ct.usedTimes--,ct.usedTimes===0&&b(N),Object.keys(nt).length===0&&f.delete(G)}i.remove(N)}function b(N){let C=i.get(N);s.deleteTexture(C.__webglTexture);let G=N.source,nt=f.get(G);delete nt[C.__cacheKey],o.memory.textures--}function v(N){let C=i.get(N);if(N.depthTexture&&(N.depthTexture.dispose(),i.remove(N.depthTexture)),N.isWebGLCubeRenderTarget)for(let nt=0;nt<6;nt++){if(Array.isArray(C.__webglFramebuffer[nt]))for(let ct=0;ct<C.__webglFramebuffer[nt].length;ct++)s.deleteFramebuffer(C.__webglFramebuffer[nt][ct]);else s.deleteFramebuffer(C.__webglFramebuffer[nt]);C.__webglDepthbuffer&&s.deleteRenderbuffer(C.__webglDepthbuffer[nt])}else{if(Array.isArray(C.__webglFramebuffer))for(let nt=0;nt<C.__webglFramebuffer.length;nt++)s.deleteFramebuffer(C.__webglFramebuffer[nt]);else s.deleteFramebuffer(C.__webglFramebuffer);if(C.__webglDepthbuffer&&s.deleteRenderbuffer(C.__webglDepthbuffer),C.__webglMultisampledFramebuffer&&s.deleteFramebuffer(C.__webglMultisampledFramebuffer),C.__webglColorRenderbuffer)for(let nt=0;nt<C.__webglColorRenderbuffer.length;nt++)C.__webglColorRenderbuffer[nt]&&s.deleteRenderbuffer(C.__webglColorRenderbuffer[nt]);C.__webglDepthRenderbuffer&&s.deleteRenderbuffer(C.__webglDepthRenderbuffer)}let G=N.textures;for(let nt=0,ct=G.length;nt<ct;nt++){let it=i.get(G[nt]);it.__webglTexture&&(s.deleteTexture(it.__webglTexture),o.memory.textures--),i.remove(G[nt])}i.remove(N)}let T=0;function D(){T=0}function U(){let N=T;return N>=n.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+N+" texture units while this GPU supports only "+n.maxTextures),T+=1,N}function L(N){let C=[];return C.push(N.wrapS),C.push(N.wrapT),C.push(N.wrapR||0),C.push(N.magFilter),C.push(N.minFilter),C.push(N.anisotropy),C.push(N.internalFormat),C.push(N.format),C.push(N.type),C.push(N.generateMipmaps),C.push(N.premultiplyAlpha),C.push(N.flipY),C.push(N.unpackAlignment),C.push(N.colorSpace),C.join()}function k(N,C){let G=i.get(N);if(N.isVideoTexture&&ne(N),N.isRenderTargetTexture===!1&&N.isExternalTexture!==!0&&N.version>0&&G.__version!==N.version){let nt=N.image;if(nt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(nt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{st(G,N,C);return}}else N.isExternalTexture&&(G.__webglTexture=N.sourceTexture?N.sourceTexture:null);e.bindTexture(s.TEXTURE_2D,G.__webglTexture,s.TEXTURE0+C)}function B(N,C){let G=i.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&G.__version!==N.version){st(G,N,C);return}e.bindTexture(s.TEXTURE_2D_ARRAY,G.__webglTexture,s.TEXTURE0+C)}function j(N,C){let G=i.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&G.__version!==N.version){st(G,N,C);return}e.bindTexture(s.TEXTURE_3D,G.__webglTexture,s.TEXTURE0+C)}function V(N,C){let G=i.get(N);if(N.version>0&&G.__version!==N.version){rt(G,N,C);return}e.bindTexture(s.TEXTURE_CUBE_MAP,G.__webglTexture,s.TEXTURE0+C)}let O={[ii]:s.REPEAT,[gs]:s.CLAMP_TO_EDGE,[_l]:s.MIRRORED_REPEAT},W={[qi]:s.NEAREST,[vp]:s.NEAREST_MIPMAP_NEAREST,[aa]:s.NEAREST_MIPMAP_LINEAR,[Ye]:s.LINEAR,[ic]:s.LINEAR_MIPMAP_NEAREST,[Xi]:s.LINEAR_MIPMAP_LINEAR},lt={[wp]:s.NEVER,[Dp]:s.ALWAYS,[bp]:s.LESS,[Gu]:s.LEQUAL,[Sp]:s.EQUAL,[Cp]:s.GEQUAL,[Tp]:s.GREATER,[Ep]:s.NOTEQUAL};function ot(N,C){if(C.type===en&&t.has("OES_texture_float_linear")===!1&&(C.magFilter===Ye||C.magFilter===ic||C.magFilter===aa||C.magFilter===Xi||C.minFilter===Ye||C.minFilter===ic||C.minFilter===aa||C.minFilter===Xi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(N,s.TEXTURE_WRAP_S,O[C.wrapS]),s.texParameteri(N,s.TEXTURE_WRAP_T,O[C.wrapT]),(N===s.TEXTURE_3D||N===s.TEXTURE_2D_ARRAY)&&s.texParameteri(N,s.TEXTURE_WRAP_R,O[C.wrapR]),s.texParameteri(N,s.TEXTURE_MAG_FILTER,W[C.magFilter]),s.texParameteri(N,s.TEXTURE_MIN_FILTER,W[C.minFilter]),C.compareFunction&&(s.texParameteri(N,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(N,s.TEXTURE_COMPARE_FUNC,lt[C.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(C.magFilter===qi||C.minFilter!==aa&&C.minFilter!==Xi||C.type===en&&t.has("OES_texture_float_linear")===!1)return;if(C.anisotropy>1||i.get(C).__currentAnisotropy){let G=t.get("EXT_texture_filter_anisotropic");s.texParameterf(N,G.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(C.anisotropy,n.getMaxAnisotropy())),i.get(C).__currentAnisotropy=C.anisotropy}}}function Mt(N,C){let G=!1;N.__webglInit===void 0&&(N.__webglInit=!0,C.addEventListener("dispose",w));let nt=C.source,ct=f.get(nt);ct===void 0&&(ct={},f.set(nt,ct));let it=L(C);if(it!==N.__cacheKey){ct[it]===void 0&&(ct[it]={texture:s.createTexture(),usedTimes:0},o.memory.textures++,G=!0),ct[it].usedTimes++;let Vt=ct[N.__cacheKey];Vt!==void 0&&(ct[N.__cacheKey].usedTimes--,Vt.usedTimes===0&&b(C)),N.__cacheKey=it,N.__webglTexture=ct[it].texture}return G}function $t(N,C,G){return Math.floor(Math.floor(N/G)/C)}function Ft(N,C,G,nt){let it=N.updateRanges;if(it.length===0)e.texSubImage2D(s.TEXTURE_2D,0,0,0,C.width,C.height,G,nt,C.data);else{it.sort((ut,_t)=>ut.start-_t.start);let Vt=0;for(let ut=1;ut<it.length;ut++){let _t=it[Vt],Yt=it[ut],Gt=_t.start+_t.count,At=$t(Yt.start,C.width,4),se=$t(_t.start,C.width,4);Yt.start<=Gt+1&&At===se&&$t(Yt.start+Yt.count-1,C.width,4)===At?_t.count=Math.max(_t.count,Yt.start+Yt.count-_t.start):(++Vt,it[Vt]=Yt)}it.length=Vt+1;let gt=s.getParameter(s.UNPACK_ROW_LENGTH),kt=s.getParameter(s.UNPACK_SKIP_PIXELS),Lt=s.getParameter(s.UNPACK_SKIP_ROWS);s.pixelStorei(s.UNPACK_ROW_LENGTH,C.width);for(let ut=0,_t=it.length;ut<_t;ut++){let Yt=it[ut],Gt=Math.floor(Yt.start/4),At=Math.ceil(Yt.count/4),se=Gt%C.width,H=Math.floor(Gt/C.width),dt=At,xt=1;s.pixelStorei(s.UNPACK_SKIP_PIXELS,se),s.pixelStorei(s.UNPACK_SKIP_ROWS,H),e.texSubImage2D(s.TEXTURE_2D,0,se,H,dt,xt,G,nt,C.data)}N.clearUpdateRanges(),s.pixelStorei(s.UNPACK_ROW_LENGTH,gt),s.pixelStorei(s.UNPACK_SKIP_PIXELS,kt),s.pixelStorei(s.UNPACK_SKIP_ROWS,Lt)}}function st(N,C,G){let nt=s.TEXTURE_2D;(C.isDataArrayTexture||C.isCompressedArrayTexture)&&(nt=s.TEXTURE_2D_ARRAY),C.isData3DTexture&&(nt=s.TEXTURE_3D);let ct=Mt(N,C),it=C.source;e.bindTexture(nt,N.__webglTexture,s.TEXTURE0+G);let Vt=i.get(it);if(it.version!==Vt.__version||ct===!0){e.activeTexture(s.TEXTURE0+G);let gt=Ae.getPrimaries(Ae.workingColorSpace),kt=C.colorSpace===ss?null:Ae.getPrimaries(C.colorSpace),Lt=C.colorSpace===ss||gt===kt?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,C.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,C.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Lt);let ut=x(C.image,!1,n.maxTextureSize);ut=bt(C,ut);let _t=r.convert(C.format,C.colorSpace),Yt=r.convert(C.type),Gt=A(C.internalFormat,_t,Yt,C.colorSpace,C.isVideoTexture);ot(nt,C);let At,se=C.mipmaps,H=C.isVideoTexture!==!0,dt=Vt.__version===void 0||ct===!0,xt=it.dataReady,Pt=M(C,ut);if(C.isDepthTexture)Gt=_(C.format===$r,C.type),dt&&(H?e.texStorage2D(s.TEXTURE_2D,1,Gt,ut.width,ut.height):e.texImage2D(s.TEXTURE_2D,0,Gt,ut.width,ut.height,0,_t,Yt,null));else if(C.isDataTexture)if(se.length>0){H&&dt&&e.texStorage2D(s.TEXTURE_2D,Pt,Gt,se[0].width,se[0].height);for(let R=0,P=se.length;R<P;R++)At=se[R],H?xt&&e.texSubImage2D(s.TEXTURE_2D,R,0,0,At.width,At.height,_t,Yt,At.data):e.texImage2D(s.TEXTURE_2D,R,Gt,At.width,At.height,0,_t,Yt,At.data);C.generateMipmaps=!1}else H?(dt&&e.texStorage2D(s.TEXTURE_2D,Pt,Gt,ut.width,ut.height),xt&&Ft(C,ut,_t,Yt)):e.texImage2D(s.TEXTURE_2D,0,Gt,ut.width,ut.height,0,_t,Yt,ut.data);else if(C.isCompressedTexture)if(C.isCompressedArrayTexture){H&&dt&&e.texStorage3D(s.TEXTURE_2D_ARRAY,Pt,Gt,se[0].width,se[0].height,ut.depth);for(let R=0,P=se.length;R<P;R++)if(At=se[R],C.format!==ui)if(_t!==null)if(H){if(xt)if(C.layerUpdates.size>0){let Y=ju(At.width,At.height,C.format,C.type);for(let Z of C.layerUpdates){let at=At.data.subarray(Z*Y/At.data.BYTES_PER_ELEMENT,(Z+1)*Y/At.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,R,0,0,Z,At.width,At.height,1,_t,at)}C.clearLayerUpdates()}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,R,0,0,0,At.width,At.height,ut.depth,_t,At.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,R,Gt,At.width,At.height,ut.depth,0,At.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else H?xt&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,R,0,0,0,At.width,At.height,ut.depth,_t,Yt,At.data):e.texImage3D(s.TEXTURE_2D_ARRAY,R,Gt,At.width,At.height,ut.depth,0,_t,Yt,At.data)}else{H&&dt&&e.texStorage2D(s.TEXTURE_2D,Pt,Gt,se[0].width,se[0].height);for(let R=0,P=se.length;R<P;R++)At=se[R],C.format!==ui?_t!==null?H?xt&&e.compressedTexSubImage2D(s.TEXTURE_2D,R,0,0,At.width,At.height,_t,At.data):e.compressedTexImage2D(s.TEXTURE_2D,R,Gt,At.width,At.height,0,At.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):H?xt&&e.texSubImage2D(s.TEXTURE_2D,R,0,0,At.width,At.height,_t,Yt,At.data):e.texImage2D(s.TEXTURE_2D,R,Gt,At.width,At.height,0,_t,Yt,At.data)}else if(C.isDataArrayTexture)if(H){if(dt&&e.texStorage3D(s.TEXTURE_2D_ARRAY,Pt,Gt,ut.width,ut.height,ut.depth),xt)if(C.layerUpdates.size>0){let R=ju(ut.width,ut.height,C.format,C.type);for(let P of C.layerUpdates){let Y=ut.data.subarray(P*R/ut.data.BYTES_PER_ELEMENT,(P+1)*R/ut.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,P,ut.width,ut.height,1,_t,Yt,Y)}C.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,ut.width,ut.height,ut.depth,_t,Yt,ut.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,Gt,ut.width,ut.height,ut.depth,0,_t,Yt,ut.data);else if(C.isData3DTexture)H?(dt&&e.texStorage3D(s.TEXTURE_3D,Pt,Gt,ut.width,ut.height,ut.depth),xt&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,ut.width,ut.height,ut.depth,_t,Yt,ut.data)):e.texImage3D(s.TEXTURE_3D,0,Gt,ut.width,ut.height,ut.depth,0,_t,Yt,ut.data);else if(C.isFramebufferTexture){if(dt)if(H)e.texStorage2D(s.TEXTURE_2D,Pt,Gt,ut.width,ut.height);else{let R=ut.width,P=ut.height;for(let Y=0;Y<Pt;Y++)e.texImage2D(s.TEXTURE_2D,Y,Gt,R,P,0,_t,Yt,null),R>>=1,P>>=1}}else if(se.length>0){if(H&&dt){let R=ue(se[0]);e.texStorage2D(s.TEXTURE_2D,Pt,Gt,R.width,R.height)}for(let R=0,P=se.length;R<P;R++)At=se[R],H?xt&&e.texSubImage2D(s.TEXTURE_2D,R,0,0,_t,Yt,At):e.texImage2D(s.TEXTURE_2D,R,Gt,_t,Yt,At);C.generateMipmaps=!1}else if(H){if(dt){let R=ue(ut);e.texStorage2D(s.TEXTURE_2D,Pt,Gt,R.width,R.height)}xt&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,_t,Yt,ut)}else e.texImage2D(s.TEXTURE_2D,0,Gt,_t,Yt,ut);g(C)&&p(nt),Vt.__version=it.version,C.onUpdate&&C.onUpdate(C)}N.__version=C.version}function rt(N,C,G){if(C.image.length!==6)return;let nt=Mt(N,C),ct=C.source;e.bindTexture(s.TEXTURE_CUBE_MAP,N.__webglTexture,s.TEXTURE0+G);let it=i.get(ct);if(ct.version!==it.__version||nt===!0){e.activeTexture(s.TEXTURE0+G);let Vt=Ae.getPrimaries(Ae.workingColorSpace),gt=C.colorSpace===ss?null:Ae.getPrimaries(C.colorSpace),kt=C.colorSpace===ss||Vt===gt?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,C.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,C.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,kt);let Lt=C.isCompressedTexture||C.image[0].isCompressedTexture,ut=C.image[0]&&C.image[0].isDataTexture,_t=[];for(let P=0;P<6;P++)!Lt&&!ut?_t[P]=x(C.image[P],!0,n.maxCubemapSize):_t[P]=ut?C.image[P].image:C.image[P],_t[P]=bt(C,_t[P]);let Yt=_t[0],Gt=r.convert(C.format,C.colorSpace),At=r.convert(C.type),se=A(C.internalFormat,Gt,At,C.colorSpace),H=C.isVideoTexture!==!0,dt=it.__version===void 0||nt===!0,xt=ct.dataReady,Pt=M(C,Yt);ot(s.TEXTURE_CUBE_MAP,C);let R;if(Lt){H&&dt&&e.texStorage2D(s.TEXTURE_CUBE_MAP,Pt,se,Yt.width,Yt.height);for(let P=0;P<6;P++){R=_t[P].mipmaps;for(let Y=0;Y<R.length;Y++){let Z=R[Y];C.format!==ui?Gt!==null?H?xt&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+P,Y,0,0,Z.width,Z.height,Gt,Z.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+P,Y,se,Z.width,Z.height,0,Z.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):H?xt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+P,Y,0,0,Z.width,Z.height,Gt,At,Z.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+P,Y,se,Z.width,Z.height,0,Gt,At,Z.data)}}}else{if(R=C.mipmaps,H&&dt){R.length>0&&Pt++;let P=ue(_t[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,Pt,se,P.width,P.height)}for(let P=0;P<6;P++)if(ut){H?xt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+P,0,0,0,_t[P].width,_t[P].height,Gt,At,_t[P].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+P,0,se,_t[P].width,_t[P].height,0,Gt,At,_t[P].data);for(let Y=0;Y<R.length;Y++){let at=R[Y].image[P].image;H?xt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+P,Y+1,0,0,at.width,at.height,Gt,At,at.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+P,Y+1,se,at.width,at.height,0,Gt,At,at.data)}}else{H?xt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+P,0,0,0,Gt,At,_t[P]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+P,0,se,Gt,At,_t[P]);for(let Y=0;Y<R.length;Y++){let Z=R[Y];H?xt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+P,Y+1,0,0,Gt,At,Z.image[P]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+P,Y+1,se,Gt,At,Z.image[P])}}}g(C)&&p(s.TEXTURE_CUBE_MAP),it.__version=ct.version,C.onUpdate&&C.onUpdate(C)}N.__version=C.version}function mt(N,C,G,nt,ct,it){let Vt=r.convert(G.format,G.colorSpace),gt=r.convert(G.type),kt=A(G.internalFormat,Vt,gt,G.colorSpace),Lt=i.get(C),ut=i.get(G);if(ut.__renderTarget=C,!Lt.__hasExternalTextures){let _t=Math.max(1,C.width>>it),Yt=Math.max(1,C.height>>it);ct===s.TEXTURE_3D||ct===s.TEXTURE_2D_ARRAY?e.texImage3D(ct,it,kt,_t,Yt,C.depth,0,Vt,gt,null):e.texImage2D(ct,it,kt,_t,Yt,0,Vt,gt,null)}e.bindFramebuffer(s.FRAMEBUFFER,N),Ct(C)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,nt,ct,ut.__webglTexture,0,qt(C)):(ct===s.TEXTURE_2D||ct>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&ct<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,nt,ct,ut.__webglTexture,it),e.bindFramebuffer(s.FRAMEBUFFER,null)}function zt(N,C,G){if(s.bindRenderbuffer(s.RENDERBUFFER,N),C.depthBuffer){let nt=C.depthTexture,ct=nt&&nt.isDepthTexture?nt.type:null,it=_(C.stencilBuffer,ct),Vt=C.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,gt=qt(C);Ct(C)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,gt,it,C.width,C.height):G?s.renderbufferStorageMultisample(s.RENDERBUFFER,gt,it,C.width,C.height):s.renderbufferStorage(s.RENDERBUFFER,it,C.width,C.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,Vt,s.RENDERBUFFER,N)}else{let nt=C.textures;for(let ct=0;ct<nt.length;ct++){let it=nt[ct],Vt=r.convert(it.format,it.colorSpace),gt=r.convert(it.type),kt=A(it.internalFormat,Vt,gt,it.colorSpace),Lt=qt(C);G&&Ct(C)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,Lt,kt,C.width,C.height):Ct(C)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Lt,kt,C.width,C.height):s.renderbufferStorage(s.RENDERBUFFER,kt,C.width,C.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function yt(N,C){if(C&&C.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(s.FRAMEBUFFER,N),!(C.depthTexture&&C.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let nt=i.get(C.depthTexture);nt.__renderTarget=C,(!nt.__webglTexture||C.depthTexture.image.width!==C.width||C.depthTexture.image.height!==C.height)&&(C.depthTexture.image.width=C.width,C.depthTexture.image.height=C.height,C.depthTexture.needsUpdate=!0),k(C.depthTexture,0);let ct=nt.__webglTexture,it=qt(C);if(C.depthTexture.format===Vr)Ct(C)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,ct,0,it):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,ct,0);else if(C.depthTexture.format===$r)Ct(C)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,ct,0,it):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,ct,0);else throw new Error("Unknown depthTexture format")}function vt(N){let C=i.get(N),G=N.isWebGLCubeRenderTarget===!0;if(C.__boundDepthTexture!==N.depthTexture){let nt=N.depthTexture;if(C.__depthDisposeCallback&&C.__depthDisposeCallback(),nt){let ct=()=>{delete C.__boundDepthTexture,delete C.__depthDisposeCallback,nt.removeEventListener("dispose",ct)};nt.addEventListener("dispose",ct),C.__depthDisposeCallback=ct}C.__boundDepthTexture=nt}if(N.depthTexture&&!C.__autoAllocateDepthBuffer){if(G)throw new Error("target.depthTexture not supported in Cube render targets");let nt=N.texture.mipmaps;nt&&nt.length>0?yt(C.__webglFramebuffer[0],N):yt(C.__webglFramebuffer,N)}else if(G){C.__webglDepthbuffer=[];for(let nt=0;nt<6;nt++)if(e.bindFramebuffer(s.FRAMEBUFFER,C.__webglFramebuffer[nt]),C.__webglDepthbuffer[nt]===void 0)C.__webglDepthbuffer[nt]=s.createRenderbuffer(),zt(C.__webglDepthbuffer[nt],N,!1);else{let ct=N.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,it=C.__webglDepthbuffer[nt];s.bindRenderbuffer(s.RENDERBUFFER,it),s.framebufferRenderbuffer(s.FRAMEBUFFER,ct,s.RENDERBUFFER,it)}}else{let nt=N.texture.mipmaps;if(nt&&nt.length>0?e.bindFramebuffer(s.FRAMEBUFFER,C.__webglFramebuffer[0]):e.bindFramebuffer(s.FRAMEBUFFER,C.__webglFramebuffer),C.__webglDepthbuffer===void 0)C.__webglDepthbuffer=s.createRenderbuffer(),zt(C.__webglDepthbuffer,N,!1);else{let ct=N.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,it=C.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,it),s.framebufferRenderbuffer(s.FRAMEBUFFER,ct,s.RENDERBUFFER,it)}}e.bindFramebuffer(s.FRAMEBUFFER,null)}function te(N,C,G){let nt=i.get(N);C!==void 0&&mt(nt.__webglFramebuffer,N,N.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),G!==void 0&&vt(N)}function F(N){let C=N.texture,G=i.get(N),nt=i.get(C);N.addEventListener("dispose",S);let ct=N.textures,it=N.isWebGLCubeRenderTarget===!0,Vt=ct.length>1;if(Vt||(nt.__webglTexture===void 0&&(nt.__webglTexture=s.createTexture()),nt.__version=C.version,o.memory.textures++),it){G.__webglFramebuffer=[];for(let gt=0;gt<6;gt++)if(C.mipmaps&&C.mipmaps.length>0){G.__webglFramebuffer[gt]=[];for(let kt=0;kt<C.mipmaps.length;kt++)G.__webglFramebuffer[gt][kt]=s.createFramebuffer()}else G.__webglFramebuffer[gt]=s.createFramebuffer()}else{if(C.mipmaps&&C.mipmaps.length>0){G.__webglFramebuffer=[];for(let gt=0;gt<C.mipmaps.length;gt++)G.__webglFramebuffer[gt]=s.createFramebuffer()}else G.__webglFramebuffer=s.createFramebuffer();if(Vt)for(let gt=0,kt=ct.length;gt<kt;gt++){let Lt=i.get(ct[gt]);Lt.__webglTexture===void 0&&(Lt.__webglTexture=s.createTexture(),o.memory.textures++)}if(N.samples>0&&Ct(N)===!1){G.__webglMultisampledFramebuffer=s.createFramebuffer(),G.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let gt=0;gt<ct.length;gt++){let kt=ct[gt];G.__webglColorRenderbuffer[gt]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,G.__webglColorRenderbuffer[gt]);let Lt=r.convert(kt.format,kt.colorSpace),ut=r.convert(kt.type),_t=A(kt.internalFormat,Lt,ut,kt.colorSpace,N.isXRRenderTarget===!0),Yt=qt(N);s.renderbufferStorageMultisample(s.RENDERBUFFER,Yt,_t,N.width,N.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+gt,s.RENDERBUFFER,G.__webglColorRenderbuffer[gt])}s.bindRenderbuffer(s.RENDERBUFFER,null),N.depthBuffer&&(G.__webglDepthRenderbuffer=s.createRenderbuffer(),zt(G.__webglDepthRenderbuffer,N,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(it){e.bindTexture(s.TEXTURE_CUBE_MAP,nt.__webglTexture),ot(s.TEXTURE_CUBE_MAP,C);for(let gt=0;gt<6;gt++)if(C.mipmaps&&C.mipmaps.length>0)for(let kt=0;kt<C.mipmaps.length;kt++)mt(G.__webglFramebuffer[gt][kt],N,C,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+gt,kt);else mt(G.__webglFramebuffer[gt],N,C,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0);g(C)&&p(s.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Vt){for(let gt=0,kt=ct.length;gt<kt;gt++){let Lt=ct[gt],ut=i.get(Lt),_t=s.TEXTURE_2D;(N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(_t=N.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(_t,ut.__webglTexture),ot(_t,Lt),mt(G.__webglFramebuffer,N,Lt,s.COLOR_ATTACHMENT0+gt,_t,0),g(Lt)&&p(_t)}e.unbindTexture()}else{let gt=s.TEXTURE_2D;if((N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(gt=N.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(gt,nt.__webglTexture),ot(gt,C),C.mipmaps&&C.mipmaps.length>0)for(let kt=0;kt<C.mipmaps.length;kt++)mt(G.__webglFramebuffer[kt],N,C,s.COLOR_ATTACHMENT0,gt,kt);else mt(G.__webglFramebuffer,N,C,s.COLOR_ATTACHMENT0,gt,0);g(C)&&p(gt),e.unbindTexture()}N.depthBuffer&&vt(N)}function le(N){let C=N.textures;for(let G=0,nt=C.length;G<nt;G++){let ct=C[G];if(g(ct)){let it=y(N),Vt=i.get(ct).__webglTexture;e.bindTexture(it,Vt),p(it),e.unbindTexture()}}}let Bt=[],It=[];function Et(N){if(N.samples>0){if(Ct(N)===!1){let C=N.textures,G=N.width,nt=N.height,ct=s.COLOR_BUFFER_BIT,it=N.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Vt=i.get(N),gt=C.length>1;if(gt)for(let Lt=0;Lt<C.length;Lt++)e.bindFramebuffer(s.FRAMEBUFFER,Vt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Lt,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,Vt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Lt,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,Vt.__webglMultisampledFramebuffer);let kt=N.texture.mipmaps;kt&&kt.length>0?e.bindFramebuffer(s.DRAW_FRAMEBUFFER,Vt.__webglFramebuffer[0]):e.bindFramebuffer(s.DRAW_FRAMEBUFFER,Vt.__webglFramebuffer);for(let Lt=0;Lt<C.length;Lt++){if(N.resolveDepthBuffer&&(N.depthBuffer&&(ct|=s.DEPTH_BUFFER_BIT),N.stencilBuffer&&N.resolveStencilBuffer&&(ct|=s.STENCIL_BUFFER_BIT)),gt){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,Vt.__webglColorRenderbuffer[Lt]);let ut=i.get(C[Lt]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,ut,0)}s.blitFramebuffer(0,0,G,nt,0,0,G,nt,ct,s.NEAREST),c===!0&&(Bt.length=0,It.length=0,Bt.push(s.COLOR_ATTACHMENT0+Lt),N.depthBuffer&&N.resolveDepthBuffer===!1&&(Bt.push(it),It.push(it),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,It)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,Bt))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),gt)for(let Lt=0;Lt<C.length;Lt++){e.bindFramebuffer(s.FRAMEBUFFER,Vt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Lt,s.RENDERBUFFER,Vt.__webglColorRenderbuffer[Lt]);let ut=i.get(C[Lt]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,Vt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Lt,s.TEXTURE_2D,ut,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,Vt.__webglMultisampledFramebuffer)}else if(N.depthBuffer&&N.resolveDepthBuffer===!1&&c){let C=N.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[C])}}}function qt(N){return Math.min(n.maxSamples,N.samples)}function Ct(N){let C=i.get(N);return N.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&C.__useRenderToTexture!==!1}function ne(N){let C=o.render.frame;h.get(N)!==C&&(h.set(N,C),N.update())}function bt(N,C){let G=N.colorSpace,nt=N.format,ct=N.type;return N.isCompressedTexture===!0||N.isVideoTexture===!0||G!==jn&&G!==ss&&(Ae.getTransfer(G)===Le?(nt!==ui||ct!==di)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",G)),C}function ue(N){return typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement?(l.width=N.naturalWidth||N.width,l.height=N.naturalHeight||N.height):typeof VideoFrame<"u"&&N instanceof VideoFrame?(l.width=N.displayWidth,l.height=N.displayHeight):(l.width=N.width,l.height=N.height),l}this.allocateTextureUnit=U,this.resetTextureUnits=D,this.setTexture2D=k,this.setTexture2DArray=B,this.setTexture3D=j,this.setTextureCube=V,this.rebindTextures=te,this.setupRenderTarget=F,this.updateRenderTargetMipmap=le,this.updateMultisampleRenderTarget=Et,this.setupDepthRenderbuffer=vt,this.setupFrameBufferTexture=mt,this.useMultisampledRTT=Ct}function x2(s,t){function e(i,n=ss){let r,o=Ae.getTransfer(n);if(i===di)return s.UNSIGNED_BYTE;if(i===sc)return s.UNSIGNED_SHORT_4_4_4_4;if(i===rc)return s.UNSIGNED_SHORT_5_5_5_1;if(i===Fu)return s.UNSIGNED_INT_5_9_9_9_REV;if(i===zu)return s.UNSIGNED_INT_10F_11F_11F_REV;if(i===ku)return s.BYTE;if(i===Ou)return s.SHORT;if(i===Jr)return s.UNSIGNED_SHORT;if(i===nc)return s.INT;if(i===is)return s.UNSIGNED_INT;if(i===en)return s.FLOAT;if(i===Di)return s.HALF_FLOAT;if(i===Bu)return s.ALPHA;if(i===Vu)return s.RGB;if(i===ui)return s.RGBA;if(i===Vr)return s.DEPTH_COMPONENT;if(i===$r)return s.DEPTH_STENCIL;if(i===oc)return s.RED;if(i===la)return s.RED_INTEGER;if(i===ns)return s.RG;if(i===ac)return s.RG_INTEGER;if(i===lc)return s.RGBA_INTEGER;if(i===ca||i===ha||i===ua||i===fa)if(o===Le)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===ca)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===ha)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===ua)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===fa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===ca)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===ha)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===ua)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===fa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===cc||i===hc||i===uc||i===fc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===cc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===hc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===uc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===fc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===dc||i===pc||i===mc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===dc||i===pc)return o===Le?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===mc)return o===Le?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===gc||i===xc||i===yc||i===vc||i===_c||i===Ac||i===Mc||i===wc||i===bc||i===Sc||i===Tc||i===Ec||i===Cc||i===Dc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===gc)return o===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===xc)return o===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===yc)return o===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===vc)return o===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===_c)return o===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Ac)return o===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Mc)return o===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===wc)return o===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===bc)return o===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Sc)return o===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Tc)return o===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Ec)return o===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Cc)return o===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Dc)return o===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Rc||i===Ic||i===Lc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===Rc)return o===Le?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Ic)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Lc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Pc||i===Nc||i===Uc||i===kc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===Pc)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Nc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Uc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===kc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Kr?s.UNSIGNED_INT_24_8:s[i]!==void 0?s[i]:null}return{convert:e}}var y2=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,v2=`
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

}`,hf=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new ea(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new Me({vertexShader:y2,fragmentShader:v2,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ae(new ti(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},uf=class extends Jn{constructor(t,e){super();let i=this,n=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,u=null,f=null,m=null,d=null,x=typeof XRWebGLBinding<"u",g=new hf,p={},y=e.getContextAttributes(),A=null,_=null,M=[],w=[],S=new Kt,E=null,b=new qe;b.viewport=new de;let v=new qe;v.viewport=new de;let T=[b,v],D=new ql,U=null,L=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(st){let rt=M[st];return rt===void 0&&(rt=new Xr,M[st]=rt),rt.getTargetRaySpace()},this.getControllerGrip=function(st){let rt=M[st];return rt===void 0&&(rt=new Xr,M[st]=rt),rt.getGripSpace()},this.getHand=function(st){let rt=M[st];return rt===void 0&&(rt=new Xr,M[st]=rt),rt.getHandSpace()};function k(st){let rt=w.indexOf(st.inputSource);if(rt===-1)return;let mt=M[rt];mt!==void 0&&(mt.update(st.inputSource,st.frame,l||o),mt.dispatchEvent({type:st.type,data:st.inputSource}))}function B(){n.removeEventListener("select",k),n.removeEventListener("selectstart",k),n.removeEventListener("selectend",k),n.removeEventListener("squeeze",k),n.removeEventListener("squeezestart",k),n.removeEventListener("squeezeend",k),n.removeEventListener("end",B),n.removeEventListener("inputsourceschange",j);for(let st=0;st<M.length;st++){let rt=w[st];rt!==null&&(w[st]=null,M[st].disconnect(rt))}U=null,L=null,g.reset();for(let st in p)delete p[st];t.setRenderTarget(A),m=null,f=null,u=null,n=null,_=null,Ft.stop(),i.isPresenting=!1,t.setPixelRatio(E),t.setSize(S.width,S.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(st){r=st,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(st){a=st,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(st){l=st},this.getBaseLayer=function(){return f!==null?f:m},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(n,e)),u},this.getFrame=function(){return d},this.getSession=function(){return n},this.setSession=async function(st){if(n=st,n!==null){if(A=t.getRenderTarget(),n.addEventListener("select",k),n.addEventListener("selectstart",k),n.addEventListener("selectend",k),n.addEventListener("squeeze",k),n.addEventListener("squeezestart",k),n.addEventListener("squeezeend",k),n.addEventListener("end",B),n.addEventListener("inputsourceschange",j),y.xrCompatible!==!0&&await e.makeXRCompatible(),E=t.getPixelRatio(),t.getSize(S),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let mt=null,zt=null,yt=null;y.depth&&(yt=y.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,mt=y.stencil?$r:Vr,zt=y.stencil?Kr:is);let vt={colorFormat:e.RGBA8,depthFormat:yt,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(vt),n.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),_=new Ci(f.textureWidth,f.textureHeight,{format:ui,type:di,depthTexture:new ta(f.textureWidth,f.textureHeight,zt,void 0,void 0,void 0,void 0,void 0,void 0,mt),stencilBuffer:y.stencil,colorSpace:t.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{let mt={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(n,e,mt),n.updateRenderState({baseLayer:m}),t.setPixelRatio(1),t.setSize(m.framebufferWidth,m.framebufferHeight,!1),_=new Ci(m.framebufferWidth,m.framebufferHeight,{format:ui,type:di,colorSpace:t.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await n.requestReferenceSpace(a),Ft.setContext(n),Ft.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(n!==null)return n.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function j(st){for(let rt=0;rt<st.removed.length;rt++){let mt=st.removed[rt],zt=w.indexOf(mt);zt>=0&&(w[zt]=null,M[zt].disconnect(mt))}for(let rt=0;rt<st.added.length;rt++){let mt=st.added[rt],zt=w.indexOf(mt);if(zt===-1){for(let vt=0;vt<M.length;vt++)if(vt>=w.length){w.push(mt),zt=vt;break}else if(w[vt]===null){w[vt]=mt,zt=vt;break}if(zt===-1)break}let yt=M[zt];yt&&yt.connect(mt)}}let V=new z,O=new z;function W(st,rt,mt){V.setFromMatrixPosition(rt.matrixWorld),O.setFromMatrixPosition(mt.matrixWorld);let zt=V.distanceTo(O),yt=rt.projectionMatrix.elements,vt=mt.projectionMatrix.elements,te=yt[14]/(yt[10]-1),F=yt[14]/(yt[10]+1),le=(yt[9]+1)/yt[5],Bt=(yt[9]-1)/yt[5],It=(yt[8]-1)/yt[0],Et=(vt[8]+1)/vt[0],qt=te*It,Ct=te*Et,ne=zt/(-It+Et),bt=ne*-It;if(rt.matrixWorld.decompose(st.position,st.quaternion,st.scale),st.translateX(bt),st.translateZ(ne),st.matrixWorld.compose(st.position,st.quaternion,st.scale),st.matrixWorldInverse.copy(st.matrixWorld).invert(),yt[10]===-1)st.projectionMatrix.copy(rt.projectionMatrix),st.projectionMatrixInverse.copy(rt.projectionMatrixInverse);else{let ue=te+ne,N=F+ne,C=qt-bt,G=Ct+(zt-bt),nt=le*F/N*ue,ct=Bt*F/N*ue;st.projectionMatrix.makePerspective(C,G,nt,ct,ue,N),st.projectionMatrixInverse.copy(st.projectionMatrix).invert()}}function lt(st,rt){rt===null?st.matrixWorld.copy(st.matrix):st.matrixWorld.multiplyMatrices(rt.matrixWorld,st.matrix),st.matrixWorldInverse.copy(st.matrixWorld).invert()}this.updateCamera=function(st){if(n===null)return;let rt=st.near,mt=st.far;g.texture!==null&&(g.depthNear>0&&(rt=g.depthNear),g.depthFar>0&&(mt=g.depthFar)),D.near=v.near=b.near=rt,D.far=v.far=b.far=mt,(U!==D.near||L!==D.far)&&(n.updateRenderState({depthNear:D.near,depthFar:D.far}),U=D.near,L=D.far),D.layers.mask=st.layers.mask|6,b.layers.mask=D.layers.mask&3,v.layers.mask=D.layers.mask&5;let zt=st.parent,yt=D.cameras;lt(D,zt);for(let vt=0;vt<yt.length;vt++)lt(yt[vt],zt);yt.length===2?W(D,b,v):D.projectionMatrix.copy(b.projectionMatrix),ot(st,D,zt)};function ot(st,rt,mt){mt===null?st.matrix.copy(rt.matrixWorld):(st.matrix.copy(mt.matrixWorld),st.matrix.invert(),st.matrix.multiply(rt.matrixWorld)),st.matrix.decompose(st.position,st.quaternion,st.scale),st.updateMatrixWorld(!0),st.projectionMatrix.copy(rt.projectionMatrix),st.projectionMatrixInverse.copy(rt.projectionMatrixInverse),st.isPerspectiveCamera&&(st.fov=wl*2*Math.atan(1/st.projectionMatrix.elements[5]),st.zoom=1)}this.getCamera=function(){return D},this.getFoveation=function(){if(!(f===null&&m===null))return c},this.setFoveation=function(st){c=st,f!==null&&(f.fixedFoveation=st),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=st)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(D)},this.getCameraTexture=function(st){return p[st]};let Mt=null;function $t(st,rt){if(h=rt.getViewerPose(l||o),d=rt,h!==null){let mt=h.views;m!==null&&(t.setRenderTargetFramebuffer(_,m.framebuffer),t.setRenderTarget(_));let zt=!1;mt.length!==D.cameras.length&&(D.cameras.length=0,zt=!0);for(let F=0;F<mt.length;F++){let le=mt[F],Bt=null;if(m!==null)Bt=m.getViewport(le);else{let Et=u.getViewSubImage(f,le);Bt=Et.viewport,F===0&&(t.setRenderTargetTextures(_,Et.colorTexture,Et.depthStencilTexture),t.setRenderTarget(_))}let It=T[F];It===void 0&&(It=new qe,It.layers.enable(F),It.viewport=new de,T[F]=It),It.matrix.fromArray(le.transform.matrix),It.matrix.decompose(It.position,It.quaternion,It.scale),It.projectionMatrix.fromArray(le.projectionMatrix),It.projectionMatrixInverse.copy(It.projectionMatrix).invert(),It.viewport.set(Bt.x,Bt.y,Bt.width,Bt.height),F===0&&(D.matrix.copy(It.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),zt===!0&&D.cameras.push(It)}let yt=n.enabledFeatures;if(yt&&yt.includes("depth-sensing")&&n.depthUsage=="gpu-optimized"&&x){u=i.getBinding();let F=u.getDepthInformation(mt[0]);F&&F.isValid&&F.texture&&g.init(F,n.renderState)}if(yt&&yt.includes("camera-access")&&x){t.state.unbindTexture(),u=i.getBinding();for(let F=0;F<mt.length;F++){let le=mt[F].camera;if(le){let Bt=p[le];Bt||(Bt=new ea,p[le]=Bt);let It=u.getCameraImage(le);Bt.sourceTexture=It}}}}for(let mt=0;mt<M.length;mt++){let zt=w[mt],yt=M[mt];zt!==null&&yt!==void 0&&yt.update(zt,rt,l||o)}Mt&&Mt(st,rt),rt.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:rt}),d=null}let Ft=new sm;Ft.setAnimationLoop($t),this.setAnimationLoop=function(st){Mt=st},this.dispose=function(){}}},er=new nn,_2=new xe;function A2(s,t){function e(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function i(g,p){p.color.getRGB(g.fogColor.value,Xu(s)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function n(g,p,y,A,_){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(g,p):p.isMeshToonMaterial?(r(g,p),u(g,p)):p.isMeshPhongMaterial?(r(g,p),h(g,p)):p.isMeshStandardMaterial?(r(g,p),f(g,p),p.isMeshPhysicalMaterial&&m(g,p,_)):p.isMeshMatcapMaterial?(r(g,p),d(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),x(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(o(g,p),p.isLineDashedMaterial&&a(g,p)):p.isPointsMaterial?c(g,p,y,A):p.isSpriteMaterial?l(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,e(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===_i&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,e(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===_i&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,e(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,e(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);let y=t.get(p),A=y.envMap,_=y.envMapRotation;A&&(g.envMap.value=A,er.copy(_),er.x*=-1,er.y*=-1,er.z*=-1,A.isCubeTexture&&A.isRenderTargetTexture===!1&&(er.y*=-1,er.z*=-1),g.envMapRotation.value.setFromMatrix4(_2.makeRotationFromEuler(er)),g.flipEnvMap.value=A.isCubeTexture&&A.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,g.aoMapTransform))}function o(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform))}function a(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function c(g,p,y,A){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*y,g.scale.value=A*.5,p.map&&(g.map.value=p.map,e(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function l(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function h(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function u(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function f(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function m(g,p,y){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===_i&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=y.texture,g.transmissionSamplerSize.value.set(y.width,y.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,g.specularIntensityMapTransform))}function d(g,p){p.matcap&&(g.matcap.value=p.matcap)}function x(g,p){let y=t.get(p).light;g.referencePosition.value.setFromMatrixPosition(y.matrixWorld),g.nearDistance.value=y.shadow.camera.near,g.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:n}}function M2(s,t,e,i){let n={},r={},o=[],a=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function c(y,A){let _=A.program;i.uniformBlockBinding(y,_)}function l(y,A){let _=n[y.id];_===void 0&&(d(y),_=h(y),n[y.id]=_,y.addEventListener("dispose",g));let M=A.program;i.updateUBOMapping(y,M);let w=t.render.frame;r[y.id]!==w&&(f(y),r[y.id]=w)}function h(y){let A=u();y.__bindingPointIndex=A;let _=s.createBuffer(),M=y.__size,w=y.usage;return s.bindBuffer(s.UNIFORM_BUFFER,_),s.bufferData(s.UNIFORM_BUFFER,M,w),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,A,_),_}function u(){for(let y=0;y<a;y++)if(o.indexOf(y)===-1)return o.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(y){let A=n[y.id],_=y.uniforms,M=y.__cache;s.bindBuffer(s.UNIFORM_BUFFER,A);for(let w=0,S=_.length;w<S;w++){let E=Array.isArray(_[w])?_[w]:[_[w]];for(let b=0,v=E.length;b<v;b++){let T=E[b];if(m(T,w,b,M)===!0){let D=T.__offset,U=Array.isArray(T.value)?T.value:[T.value],L=0;for(let k=0;k<U.length;k++){let B=U[k],j=x(B);typeof B=="number"||typeof B=="boolean"?(T.__data[0]=B,s.bufferSubData(s.UNIFORM_BUFFER,D+L,T.__data)):B.isMatrix3?(T.__data[0]=B.elements[0],T.__data[1]=B.elements[1],T.__data[2]=B.elements[2],T.__data[3]=0,T.__data[4]=B.elements[3],T.__data[5]=B.elements[4],T.__data[6]=B.elements[5],T.__data[7]=0,T.__data[8]=B.elements[6],T.__data[9]=B.elements[7],T.__data[10]=B.elements[8],T.__data[11]=0):(B.toArray(T.__data,L),L+=j.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,D,T.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function m(y,A,_,M){let w=y.value,S=A+"_"+_;if(M[S]===void 0)return typeof w=="number"||typeof w=="boolean"?M[S]=w:M[S]=w.clone(),!0;{let E=M[S];if(typeof w=="number"||typeof w=="boolean"){if(E!==w)return M[S]=w,!0}else if(E.equals(w)===!1)return E.copy(w),!0}return!1}function d(y){let A=y.uniforms,_=0,M=16;for(let S=0,E=A.length;S<E;S++){let b=Array.isArray(A[S])?A[S]:[A[S]];for(let v=0,T=b.length;v<T;v++){let D=b[v],U=Array.isArray(D.value)?D.value:[D.value];for(let L=0,k=U.length;L<k;L++){let B=U[L],j=x(B),V=_%M,O=V%j.boundary,W=V+O;_+=O,W!==0&&M-W<j.storage&&(_+=M-W),D.__data=new Float32Array(j.storage/Float32Array.BYTES_PER_ELEMENT),D.__offset=_,_+=j.storage}}}let w=_%M;return w>0&&(_+=M-w),y.__size=_,y.__cache={},this}function x(y){let A={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(A.boundary=4,A.storage=4):y.isVector2?(A.boundary=8,A.storage=8):y.isVector3||y.isColor?(A.boundary=16,A.storage=12):y.isVector4?(A.boundary=16,A.storage=16):y.isMatrix3?(A.boundary=48,A.storage=48):y.isMatrix4?(A.boundary=64,A.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),A}function g(y){let A=y.target;A.removeEventListener("dispose",g);let _=o.indexOf(A.__bindingPointIndex);o.splice(_,1),s.deleteBuffer(n[A.id]),delete n[A.id],delete r[A.id]}function p(){for(let y in n)s.deleteBuffer(n[y]);o=[],n={},r={}}return{bind:c,update:l,dispose:p}}var Hc=class{constructor(t={}){let{canvas:e=Rp(),context:i=null,depth:n=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let m;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=i.getContextAttributes().alpha}else m=o;let d=new Uint32Array(4),x=new Int32Array(4),g=null,p=null,y=[],A=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=es,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let _=this,M=!1;this._outputColorSpace=si;let w=0,S=0,E=null,b=-1,v=null,T=new de,D=new de,U=null,L=new Zt(0),k=0,B=e.width,j=e.height,V=1,O=null,W=null,lt=new de(0,0,B,j),ot=new de(0,0,B,j),Mt=!1,$t=new Ms,Ft=!1,st=!1,rt=new xe,mt=new z,zt=new de,yt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},vt=!1;function te(){return E===null?V:1}let F=i;function le(I,q){return e.getContext(I,q)}try{let I={alpha:!0,depth:n,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"180"}`),e.addEventListener("webglcontextlost",xt,!1),e.addEventListener("webglcontextrestored",Pt,!1),e.addEventListener("webglcontextcreationerror",R,!1),F===null){let q="webgl2";if(F=le(q,I),F===null)throw le(q)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(I){throw console.error("THREE.WebGLRenderer: "+I.message),I}let Bt,It,Et,qt,Ct,ne,bt,ue,N,C,G,nt,ct,it,Vt,gt,kt,Lt,ut,_t,Yt,Gt,At,se;function H(){Bt=new By(F),Bt.init(),Gt=new x2(F,Bt),It=new Py(F,Bt,t,Gt),Et=new m2(F,Bt),It.reversedDepthBuffer&&f&&Et.buffers.depth.setReversed(!0),qt=new Gy(F),Ct=new i2,ne=new g2(F,Bt,Et,Ct,It,Gt,qt),bt=new Uy(_),ue=new zy(_),N=new Zg(F),At=new Iy(F,N),C=new Vy(F,N,qt,At),G=new qy(F,C,N,qt),ut=new Wy(F,It,ne),gt=new Ny(Ct),nt=new e2(_,bt,ue,Bt,It,At,gt),ct=new A2(_,Ct),it=new s2,Vt=new h2(Bt),Lt=new Ry(_,bt,ue,Et,G,m,c),kt=new d2(_,G,It),se=new M2(F,qt,It,Et),_t=new Ly(F,Bt,qt),Yt=new Hy(F,Bt,qt),qt.programs=nt.programs,_.capabilities=It,_.extensions=Bt,_.properties=Ct,_.renderLists=it,_.shadowMap=kt,_.state=Et,_.info=qt}H();let dt=new uf(_,F);this.xr=dt,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){let I=Bt.get("WEBGL_lose_context");I&&I.loseContext()},this.forceContextRestore=function(){let I=Bt.get("WEBGL_lose_context");I&&I.restoreContext()},this.getPixelRatio=function(){return V},this.setPixelRatio=function(I){I!==void 0&&(V=I,this.setSize(B,j,!1))},this.getSize=function(I){return I.set(B,j)},this.setSize=function(I,q,tt=!0){if(dt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}B=I,j=q,e.width=Math.floor(I*V),e.height=Math.floor(q*V),tt===!0&&(e.style.width=I+"px",e.style.height=q+"px"),this.setViewport(0,0,I,q)},this.getDrawingBufferSize=function(I){return I.set(B*V,j*V).floor()},this.setDrawingBufferSize=function(I,q,tt){B=I,j=q,V=tt,e.width=Math.floor(I*tt),e.height=Math.floor(q*tt),this.setViewport(0,0,I,q)},this.getCurrentViewport=function(I){return I.copy(T)},this.getViewport=function(I){return I.copy(lt)},this.setViewport=function(I,q,tt,et){I.isVector4?lt.set(I.x,I.y,I.z,I.w):lt.set(I,q,tt,et),Et.viewport(T.copy(lt).multiplyScalar(V).round())},this.getScissor=function(I){return I.copy(ot)},this.setScissor=function(I,q,tt,et){I.isVector4?ot.set(I.x,I.y,I.z,I.w):ot.set(I,q,tt,et),Et.scissor(D.copy(ot).multiplyScalar(V).round())},this.getScissorTest=function(){return Mt},this.setScissorTest=function(I){Et.setScissorTest(Mt=I)},this.setOpaqueSort=function(I){O=I},this.setTransparentSort=function(I){W=I},this.getClearColor=function(I){return I.copy(Lt.getClearColor())},this.setClearColor=function(){Lt.setClearColor(...arguments)},this.getClearAlpha=function(){return Lt.getClearAlpha()},this.setClearAlpha=function(){Lt.setClearAlpha(...arguments)},this.clear=function(I=!0,q=!0,tt=!0){let et=0;if(I){let X=!1;if(E!==null){let pt=E.texture.format;X=pt===lc||pt===ac||pt===la}if(X){let pt=E.texture.type,Tt=pt===di||pt===is||pt===Jr||pt===Kr||pt===sc||pt===rc,Ht=Lt.getClearColor(),Nt=Lt.getClearAlpha(),ee=Ht.r,re=Ht.g,Qt=Ht.b;Tt?(d[0]=ee,d[1]=re,d[2]=Qt,d[3]=Nt,F.clearBufferuiv(F.COLOR,0,d)):(x[0]=ee,x[1]=re,x[2]=Qt,x[3]=Nt,F.clearBufferiv(F.COLOR,0,x))}else et|=F.COLOR_BUFFER_BIT}q&&(et|=F.DEPTH_BUFFER_BIT),tt&&(et|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),F.clear(et)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",xt,!1),e.removeEventListener("webglcontextrestored",Pt,!1),e.removeEventListener("webglcontextcreationerror",R,!1),Lt.dispose(),it.dispose(),Vt.dispose(),Ct.dispose(),bt.dispose(),ue.dispose(),G.dispose(),At.dispose(),se.dispose(),nt.dispose(),dt.dispose(),dt.removeEventListener("sessionstart",Dt),dt.removeEventListener("sessionend",fe),St.stop()};function xt(I){I.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),M=!0}function Pt(){console.log("THREE.WebGLRenderer: Context Restored."),M=!1;let I=qt.autoReset,q=kt.enabled,tt=kt.autoUpdate,et=kt.needsUpdate,X=kt.type;H(),qt.autoReset=I,kt.enabled=q,kt.autoUpdate=tt,kt.needsUpdate=et,kt.type=X}function R(I){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",I.statusMessage)}function P(I){let q=I.target;q.removeEventListener("dispose",P),Y(q)}function Y(I){Z(I),Ct.remove(I)}function Z(I){let q=Ct.get(I).programs;q!==void 0&&(q.forEach(function(tt){nt.releaseProgram(tt)}),I.isShaderMaterial&&nt.releaseShaderCache(I))}this.renderBufferDirect=function(I,q,tt,et,X,pt){q===null&&(q=yt);let Tt=X.isMesh&&X.matrixWorld.determinant()<0,Ht=ji(I,q,tt,et,X);Et.setMaterial(et,Tt);let Nt=tt.index,ee=1;if(et.wireframe===!0){if(Nt=C.getWireframeAttribute(tt),Nt===void 0)return;ee=2}let re=tt.drawRange,Qt=tt.attributes.position,ye=re.start*ee,Pe=(re.start+re.count)*ee;pt!==null&&(ye=Math.max(ye,pt.start*ee),Pe=Math.min(Pe,(pt.start+pt.count)*ee)),Nt!==null?(ye=Math.max(ye,0),Pe=Math.min(Pe,Nt.count)):Qt!=null&&(ye=Math.max(ye,0),Pe=Math.min(Pe,Qt.count));let Ze=Pe-ye;if(Ze<0||Ze===1/0)return;At.setup(X,et,Ht,tt,Nt);let Be,Oe=_t;if(Nt!==null&&(Be=N.get(Nt),Oe=Yt,Oe.setIndex(Be)),X.isMesh)et.wireframe===!0?(Et.setLineWidth(et.wireframeLinewidth*te()),Oe.setMode(F.LINES)):Oe.setMode(F.TRIANGLES);else if(X.isLine){let Jt=et.linewidth;Jt===void 0&&(Jt=1),Et.setLineWidth(Jt*te()),X.isLineSegments?Oe.setMode(F.LINES):X.isLineLoop?Oe.setMode(F.LINE_LOOP):Oe.setMode(F.LINE_STRIP)}else X.isPoints?Oe.setMode(F.POINTS):X.isSprite&&Oe.setMode(F.TRIANGLES);if(X.isBatchedMesh)if(X._multiDrawInstances!==null)Hr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Oe.renderMultiDrawInstances(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount,X._multiDrawInstances);else if(Bt.get("WEBGL_multi_draw"))Oe.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else{let Jt=X._multiDrawStarts,Ge=X._multiDrawCounts,Se=X._multiDrawCount,Ji=Nt?N.get(Nt).bytesPerElement:1,Mr=Ct.get(et).currentProgram.getUniforms();for(let Ki=0;Ki<Se;Ki++)Mr.setValue(F,"_gl_DrawID",Ki),Oe.render(Jt[Ki]/Ji,Ge[Ki])}else if(X.isInstancedMesh)Oe.renderInstances(ye,Ze,X.count);else if(tt.isInstancedBufferGeometry){let Jt=tt._maxInstanceCount!==void 0?tt._maxInstanceCount:1/0,Ge=Math.min(tt.instanceCount,Jt);Oe.renderInstances(ye,Ze,Ge)}else Oe.render(ye,Ze)};function at(I,q,tt){I.transparent===!0&&I.side===Ce&&I.forceSinglePass===!1?(I.side=_i,I.needsUpdate=!0,zn(I,q,tt),I.side=Qn,I.needsUpdate=!0,zn(I,q,tt),I.side=Ce):zn(I,q,tt)}this.compile=function(I,q,tt=null){tt===null&&(tt=I),p=Vt.get(tt),p.init(q),A.push(p),tt.traverseVisible(function(X){X.isLight&&X.layers.test(q.layers)&&(p.pushLight(X),X.castShadow&&p.pushShadow(X))}),I!==tt&&I.traverseVisible(function(X){X.isLight&&X.layers.test(q.layers)&&(p.pushLight(X),X.castShadow&&p.pushShadow(X))}),p.setupLights();let et=new Set;return I.traverse(function(X){if(!(X.isMesh||X.isPoints||X.isLine||X.isSprite))return;let pt=X.material;if(pt)if(Array.isArray(pt))for(let Tt=0;Tt<pt.length;Tt++){let Ht=pt[Tt];at(Ht,tt,X),et.add(Ht)}else at(pt,tt,X),et.add(pt)}),p=A.pop(),et},this.compileAsync=function(I,q,tt=null){let et=this.compile(I,q,tt);return new Promise(X=>{function pt(){if(et.forEach(function(Tt){Ct.get(Tt).currentProgram.isReady()&&et.delete(Tt)}),et.size===0){X(I);return}setTimeout(pt,10)}Bt.get("KHR_parallel_shader_compile")!==null?pt():setTimeout(pt,10)})};let $=null;function K(I){$&&$(I)}function Dt(){St.stop()}function fe(){St.start()}let St=new sm;St.setAnimationLoop(K),typeof self<"u"&&St.setContext(self),this.setAnimationLoop=function(I){$=I,dt.setAnimationLoop(I),I===null?St.stop():St.start()},dt.addEventListener("sessionstart",Dt),dt.addEventListener("sessionend",fe),this.render=function(I,q){if(q!==void 0&&q.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(M===!0)return;if(I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),q.parent===null&&q.matrixWorldAutoUpdate===!0&&q.updateMatrixWorld(),dt.enabled===!0&&dt.isPresenting===!0&&(dt.cameraAutoUpdate===!0&&dt.updateCamera(q),q=dt.getCamera()),I.isScene===!0&&I.onBeforeRender(_,I,q,E),p=Vt.get(I,A.length),p.init(q),A.push(p),rt.multiplyMatrices(q.projectionMatrix,q.matrixWorldInverse),$t.setFromProjectionMatrix(rt,Wi,q.reversedDepth),st=this.localClippingEnabled,Ft=gt.init(this.clippingPlanes,st),g=it.get(I,y.length),g.init(),y.push(g),dt.enabled===!0&&dt.isPresenting===!0){let pt=_.xr.getDepthSensingMesh();pt!==null&&Ee(pt,q,-1/0,_.sortObjects)}Ee(I,q,0,_.sortObjects),g.finish(),_.sortObjects===!0&&g.sort(O,W),vt=dt.enabled===!1||dt.isPresenting===!1||dt.hasDepthSensing()===!1,vt&&Lt.addToRenderList(g,I),this.info.render.frame++,Ft===!0&&gt.beginShadows();let tt=p.state.shadowsArray;kt.render(tt,I,q),Ft===!0&&gt.endShadows(),this.info.autoReset===!0&&this.info.reset();let et=g.opaque,X=g.transmissive;if(p.setupLights(),q.isArrayCamera){let pt=q.cameras;if(X.length>0)for(let Tt=0,Ht=pt.length;Tt<Ht;Tt++){let Nt=pt[Tt];ci(et,X,I,Nt)}vt&&Lt.render(I);for(let Tt=0,Ht=pt.length;Tt<Ht;Tt++){let Nt=pt[Tt];Re(g,I,Nt,Nt.viewport)}}else X.length>0&&ci(et,X,I,q),vt&&Lt.render(I),Re(g,I,q);E!==null&&S===0&&(ne.updateMultisampleRenderTarget(E),ne.updateRenderTargetMipmap(E)),I.isScene===!0&&I.onAfterRender(_,I,q),At.resetDefaultState(),b=-1,v=null,A.pop(),A.length>0?(p=A[A.length-1],Ft===!0&&gt.setGlobalState(_.clippingPlanes,p.state.camera)):p=null,y.pop(),y.length>0?g=y[y.length-1]:g=null};function Ee(I,q,tt,et){if(I.visible===!1)return;if(I.layers.test(q.layers)){if(I.isGroup)tt=I.renderOrder;else if(I.isLOD)I.autoUpdate===!0&&I.update(q);else if(I.isLight)p.pushLight(I),I.castShadow&&p.pushShadow(I);else if(I.isSprite){if(!I.frustumCulled||$t.intersectsSprite(I)){et&&zt.setFromMatrixPosition(I.matrixWorld).applyMatrix4(rt);let Tt=G.update(I),Ht=I.material;Ht.visible&&g.push(I,Tt,Ht,tt,zt.z,null)}}else if((I.isMesh||I.isLine||I.isPoints)&&(!I.frustumCulled||$t.intersectsObject(I))){let Tt=G.update(I),Ht=I.material;if(et&&(I.boundingSphere!==void 0?(I.boundingSphere===null&&I.computeBoundingSphere(),zt.copy(I.boundingSphere.center)):(Tt.boundingSphere===null&&Tt.computeBoundingSphere(),zt.copy(Tt.boundingSphere.center)),zt.applyMatrix4(I.matrixWorld).applyMatrix4(rt)),Array.isArray(Ht)){let Nt=Tt.groups;for(let ee=0,re=Nt.length;ee<re;ee++){let Qt=Nt[ee],ye=Ht[Qt.materialIndex];ye&&ye.visible&&g.push(I,Tt,ye,tt,zt.z,Qt)}}else Ht.visible&&g.push(I,Tt,Ht,tt,zt.z,null)}}let pt=I.children;for(let Tt=0,Ht=pt.length;Tt<Ht;Tt++)Ee(pt[Tt],q,tt,et)}function Re(I,q,tt,et){let X=I.opaque,pt=I.transmissive,Tt=I.transparent;p.setupLightsView(tt),Ft===!0&&gt.setGlobalState(_.clippingPlanes,tt),et&&Et.viewport(T.copy(et)),X.length>0&&Bi(X,q,tt),pt.length>0&&Bi(pt,q,tt),Tt.length>0&&Bi(Tt,q,tt),Et.buffers.depth.setTest(!0),Et.buffers.depth.setMask(!0),Et.buffers.color.setMask(!0),Et.setPolygonOffset(!1)}function ci(I,q,tt,et){if((tt.isScene===!0?tt.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[et.id]===void 0&&(p.state.transmissionRenderTarget[et.id]=new Ci(1,1,{generateMipmaps:!0,type:Bt.has("EXT_color_buffer_half_float")||Bt.has("EXT_color_buffer_float")?Di:di,minFilter:Xi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Ae.workingColorSpace}));let pt=p.state.transmissionRenderTarget[et.id],Tt=et.viewport||T;pt.setSize(Tt.z*_.transmissionResolutionScale,Tt.w*_.transmissionResolutionScale);let Ht=_.getRenderTarget(),Nt=_.getActiveCubeFace(),ee=_.getActiveMipmapLevel();_.setRenderTarget(pt),_.getClearColor(L),k=_.getClearAlpha(),k<1&&_.setClearColor(16777215,.5),_.clear(),vt&&Lt.render(tt);let re=_.toneMapping;_.toneMapping=es;let Qt=et.viewport;if(et.viewport!==void 0&&(et.viewport=void 0),p.setupLightsView(et),Ft===!0&&gt.setGlobalState(_.clippingPlanes,et),Bi(I,tt,et),ne.updateMultisampleRenderTarget(pt),ne.updateRenderTargetMipmap(pt),Bt.has("WEBGL_multisampled_render_to_texture")===!1){let ye=!1;for(let Pe=0,Ze=q.length;Pe<Ze;Pe++){let Be=q[Pe],Oe=Be.object,Jt=Be.geometry,Ge=Be.material,Se=Be.group;if(Ge.side===Ce&&Oe.layers.test(et.layers)){let Ji=Ge.side;Ge.side=_i,Ge.needsUpdate=!0,wi(Oe,tt,et,Jt,Ge,Se),Ge.side=Ji,Ge.needsUpdate=!0,ye=!0}}ye===!0&&(ne.updateMultisampleRenderTarget(pt),ne.updateRenderTargetMipmap(pt))}_.setRenderTarget(Ht,Nt,ee),_.setClearColor(L,k),Qt!==void 0&&(et.viewport=Qt),_.toneMapping=re}function Bi(I,q,tt){let et=q.isScene===!0?q.overrideMaterial:null;for(let X=0,pt=I.length;X<pt;X++){let Tt=I[X],Ht=Tt.object,Nt=Tt.geometry,ee=Tt.group,re=Tt.material;re.allowOverride===!0&&et!==null&&(re=et),Ht.layers.test(tt.layers)&&wi(Ht,q,tt,Nt,re,ee)}}function wi(I,q,tt,et,X,pt){I.onBeforeRender(_,q,tt,et,X,pt),I.modelViewMatrix.multiplyMatrices(tt.matrixWorldInverse,I.matrixWorld),I.normalMatrix.getNormalMatrix(I.modelViewMatrix),X.onBeforeRender(_,q,tt,et,I,pt),X.transparent===!0&&X.side===Ce&&X.forceSinglePass===!1?(X.side=_i,X.needsUpdate=!0,_.renderBufferDirect(tt,q,et,X,I,pt),X.side=Qn,X.needsUpdate=!0,_.renderBufferDirect(tt,q,et,X,I,pt),X.side=Ce):_.renderBufferDirect(tt,q,et,X,I,pt),I.onAfterRender(_,q,tt,et,X,pt)}function zn(I,q,tt){q.isScene!==!0&&(q=yt);let et=Ct.get(I),X=p.state.lights,pt=p.state.shadowsArray,Tt=X.state.version,Ht=nt.getParameters(I,X.state,pt,q,tt),Nt=nt.getProgramCacheKey(Ht),ee=et.programs;et.environment=I.isMeshStandardMaterial?q.environment:null,et.fog=q.fog,et.envMap=(I.isMeshStandardMaterial?ue:bt).get(I.envMap||et.environment),et.envMapRotation=et.environment!==null&&I.envMap===null?q.environmentRotation:I.envMapRotation,ee===void 0&&(I.addEventListener("dispose",P),ee=new Map,et.programs=ee);let re=ee.get(Nt);if(re!==void 0){if(et.currentProgram===re&&et.lightsStateVersion===Tt)return we(I,Ht),re}else Ht.uniforms=nt.getUniforms(I),I.onBeforeCompile(Ht,_),re=nt.acquireProgram(Ht,Nt),ee.set(Nt,re),et.uniforms=Ht.uniforms;let Qt=et.uniforms;return(!I.isShaderMaterial&&!I.isRawShaderMaterial||I.clipping===!0)&&(Qt.clippingPlanes=gt.uniform),we(I,Ht),et.needsLights=yi(I),et.lightsStateVersion=Tt,et.needsLights&&(Qt.ambientLightColor.value=X.state.ambient,Qt.lightProbe.value=X.state.probe,Qt.directionalLights.value=X.state.directional,Qt.directionalLightShadows.value=X.state.directionalShadow,Qt.spotLights.value=X.state.spot,Qt.spotLightShadows.value=X.state.spotShadow,Qt.rectAreaLights.value=X.state.rectArea,Qt.ltc_1.value=X.state.rectAreaLTC1,Qt.ltc_2.value=X.state.rectAreaLTC2,Qt.pointLights.value=X.state.point,Qt.pointLightShadows.value=X.state.pointShadow,Qt.hemisphereLights.value=X.state.hemi,Qt.directionalShadowMap.value=X.state.directionalShadowMap,Qt.directionalShadowMatrix.value=X.state.directionalShadowMatrix,Qt.spotShadowMap.value=X.state.spotShadowMap,Qt.spotLightMatrix.value=X.state.spotLightMatrix,Qt.spotLightMap.value=X.state.spotLightMap,Qt.pointShadowMap.value=X.state.pointShadowMap,Qt.pointShadowMatrix.value=X.state.pointShadowMatrix),et.currentProgram=re,et.uniformsList=null,re}function Rt(I){if(I.uniformsList===null){let q=I.currentProgram.getUniforms();I.uniformsList=io.seqWithValue(q.seq,I.uniforms)}return I.uniformsList}function we(I,q){let tt=Ct.get(I);tt.outputColorSpace=q.outputColorSpace,tt.batching=q.batching,tt.batchingColor=q.batchingColor,tt.instancing=q.instancing,tt.instancingColor=q.instancingColor,tt.instancingMorph=q.instancingMorph,tt.skinning=q.skinning,tt.morphTargets=q.morphTargets,tt.morphNormals=q.morphNormals,tt.morphColors=q.morphColors,tt.morphTargetsCount=q.morphTargetsCount,tt.numClippingPlanes=q.numClippingPlanes,tt.numIntersection=q.numClipIntersection,tt.vertexAlphas=q.vertexAlphas,tt.vertexTangents=q.vertexTangents,tt.toneMapping=q.toneMapping}function ji(I,q,tt,et,X){q.isScene!==!0&&(q=yt),ne.resetTextureUnits();let pt=q.fog,Tt=et.isMeshStandardMaterial?q.environment:null,Ht=E===null?_.outputColorSpace:E.isXRRenderTarget===!0?E.texture.colorSpace:jn,Nt=(et.isMeshStandardMaterial?ue:bt).get(et.envMap||Tt),ee=et.vertexColors===!0&&!!tt.attributes.color&&tt.attributes.color.itemSize===4,re=!!tt.attributes.tangent&&(!!et.normalMap||et.anisotropy>0),Qt=!!tt.morphAttributes.position,ye=!!tt.morphAttributes.normal,Pe=!!tt.morphAttributes.color,Ze=es;et.toneMapped&&(E===null||E.isXRRenderTarget===!0)&&(Ze=_.toneMapping);let Be=tt.morphAttributes.position||tt.morphAttributes.normal||tt.morphAttributes.color,Oe=Be!==void 0?Be.length:0,Jt=Ct.get(et),Ge=p.state.lights;if(Ft===!0&&(st===!0||I!==v)){let Ni=I===v&&et.id===b;gt.setState(et,I,Ni)}let Se=!1;et.version===Jt.__version?(Jt.needsLights&&Jt.lightsStateVersion!==Ge.state.version||Jt.outputColorSpace!==Ht||X.isBatchedMesh&&Jt.batching===!1||!X.isBatchedMesh&&Jt.batching===!0||X.isBatchedMesh&&Jt.batchingColor===!0&&X.colorTexture===null||X.isBatchedMesh&&Jt.batchingColor===!1&&X.colorTexture!==null||X.isInstancedMesh&&Jt.instancing===!1||!X.isInstancedMesh&&Jt.instancing===!0||X.isSkinnedMesh&&Jt.skinning===!1||!X.isSkinnedMesh&&Jt.skinning===!0||X.isInstancedMesh&&Jt.instancingColor===!0&&X.instanceColor===null||X.isInstancedMesh&&Jt.instancingColor===!1&&X.instanceColor!==null||X.isInstancedMesh&&Jt.instancingMorph===!0&&X.morphTexture===null||X.isInstancedMesh&&Jt.instancingMorph===!1&&X.morphTexture!==null||Jt.envMap!==Nt||et.fog===!0&&Jt.fog!==pt||Jt.numClippingPlanes!==void 0&&(Jt.numClippingPlanes!==gt.numPlanes||Jt.numIntersection!==gt.numIntersection)||Jt.vertexAlphas!==ee||Jt.vertexTangents!==re||Jt.morphTargets!==Qt||Jt.morphNormals!==ye||Jt.morphColors!==Pe||Jt.toneMapping!==Ze||Jt.morphTargetsCount!==Oe)&&(Se=!0):(Se=!0,Jt.__version=et.version);let Ji=Jt.currentProgram;Se===!0&&(Ji=zn(et,q,X));let Mr=!1,Ki=!1,bo=!1,We=Ji.getUniforms(),cn=Jt.uniforms;if(Et.useProgram(Ji.program)&&(Mr=!0,Ki=!0,bo=!0),et.id!==b&&(b=et.id,Ki=!0),Mr||v!==I){Et.buffers.depth.getReversed()&&I.reversedDepth!==!0&&(I._reversedDepth=!0,I.updateProjectionMatrix()),We.setValue(F,"projectionMatrix",I.projectionMatrix),We.setValue(F,"viewMatrix",I.matrixWorldInverse);let Vi=We.map.cameraPosition;Vi!==void 0&&Vi.setValue(F,mt.setFromMatrixPosition(I.matrixWorld)),It.logarithmicDepthBuffer&&We.setValue(F,"logDepthBufFC",2/(Math.log(I.far+1)/Math.LN2)),(et.isMeshPhongMaterial||et.isMeshToonMaterial||et.isMeshLambertMaterial||et.isMeshBasicMaterial||et.isMeshStandardMaterial||et.isShaderMaterial)&&We.setValue(F,"isOrthographic",I.isOrthographicCamera===!0),v!==I&&(v=I,Ki=!0,bo=!0)}if(X.isSkinnedMesh){We.setOptional(F,X,"bindMatrix"),We.setOptional(F,X,"bindMatrixInverse");let Ni=X.skeleton;Ni&&(Ni.boneTexture===null&&Ni.computeBoneTexture(),We.setValue(F,"boneTexture",Ni.boneTexture,ne))}X.isBatchedMesh&&(We.setOptional(F,X,"batchingTexture"),We.setValue(F,"batchingTexture",X._matricesTexture,ne),We.setOptional(F,X,"batchingIdTexture"),We.setValue(F,"batchingIdTexture",X._indirectTexture,ne),We.setOptional(F,X,"batchingColorTexture"),X._colorsTexture!==null&&We.setValue(F,"batchingColorTexture",X._colorsTexture,ne));let hn=tt.morphAttributes;if((hn.position!==void 0||hn.normal!==void 0||hn.color!==void 0)&&ut.update(X,tt,Ji),(Ki||Jt.receiveShadow!==X.receiveShadow)&&(Jt.receiveShadow=X.receiveShadow,We.setValue(F,"receiveShadow",X.receiveShadow)),et.isMeshGouraudMaterial&&et.envMap!==null&&(cn.envMap.value=Nt,cn.flipEnvMap.value=Nt.isCubeTexture&&Nt.isRenderTargetTexture===!1?-1:1),et.isMeshStandardMaterial&&et.envMap===null&&q.environment!==null&&(cn.envMapIntensity.value=q.environmentIntensity),Ki&&(We.setValue(F,"toneMappingExposure",_.toneMappingExposure),Jt.needsLights&&Ke(cn,bo),pt&&et.fog===!0&&ct.refreshFogUniforms(cn,pt),ct.refreshMaterialUniforms(cn,et,V,j,p.state.transmissionRenderTarget[I.id]),io.upload(F,Rt(Jt),cn,ne)),et.isShaderMaterial&&et.uniformsNeedUpdate===!0&&(io.upload(F,Rt(Jt),cn,ne),et.uniformsNeedUpdate=!1),et.isSpriteMaterial&&We.setValue(F,"center",X.center),We.setValue(F,"modelViewMatrix",X.modelViewMatrix),We.setValue(F,"normalMatrix",X.normalMatrix),We.setValue(F,"modelMatrix",X.matrixWorld),et.isShaderMaterial||et.isRawShaderMaterial){let Ni=et.uniformsGroups;for(let Vi=0,Gh=Ni.length;Vi<Gh;Vi++){let Fs=Ni[Vi];se.update(Fs,Ji),se.bind(Fs,Ji)}}return Ji}function Ke(I,q){I.ambientLightColor.needsUpdate=q,I.lightProbe.needsUpdate=q,I.directionalLights.needsUpdate=q,I.directionalLightShadows.needsUpdate=q,I.pointLights.needsUpdate=q,I.pointLightShadows.needsUpdate=q,I.spotLights.needsUpdate=q,I.spotLightShadows.needsUpdate=q,I.rectAreaLights.needsUpdate=q,I.hemisphereLights.needsUpdate=q}function yi(I){return I.isMeshLambertMaterial||I.isMeshToonMaterial||I.isMeshPhongMaterial||I.isMeshStandardMaterial||I.isShadowMaterial||I.isShaderMaterial&&I.lights===!0}this.getActiveCubeFace=function(){return w},this.getActiveMipmapLevel=function(){return S},this.getRenderTarget=function(){return E},this.setRenderTargetTextures=function(I,q,tt){let et=Ct.get(I);et.__autoAllocateDepthBuffer=I.resolveDepthBuffer===!1,et.__autoAllocateDepthBuffer===!1&&(et.__useRenderToTexture=!1),Ct.get(I.texture).__webglTexture=q,Ct.get(I.depthTexture).__webglTexture=et.__autoAllocateDepthBuffer?void 0:tt,et.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(I,q){let tt=Ct.get(I);tt.__webglFramebuffer=q,tt.__useDefaultFramebuffer=q===void 0};let Os=F.createFramebuffer();this.setRenderTarget=function(I,q=0,tt=0){E=I,w=q,S=tt;let et=!0,X=null,pt=!1,Tt=!1;if(I){let Nt=Ct.get(I);if(Nt.__useDefaultFramebuffer!==void 0)Et.bindFramebuffer(F.FRAMEBUFFER,null),et=!1;else if(Nt.__webglFramebuffer===void 0)ne.setupRenderTarget(I);else if(Nt.__hasExternalTextures)ne.rebindTextures(I,Ct.get(I.texture).__webglTexture,Ct.get(I.depthTexture).__webglTexture);else if(I.depthBuffer){let Qt=I.depthTexture;if(Nt.__boundDepthTexture!==Qt){if(Qt!==null&&Ct.has(Qt)&&(I.width!==Qt.image.width||I.height!==Qt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");ne.setupDepthRenderbuffer(I)}}let ee=I.texture;(ee.isData3DTexture||ee.isDataArrayTexture||ee.isCompressedArrayTexture)&&(Tt=!0);let re=Ct.get(I).__webglFramebuffer;I.isWebGLCubeRenderTarget?(Array.isArray(re[q])?X=re[q][tt]:X=re[q],pt=!0):I.samples>0&&ne.useMultisampledRTT(I)===!1?X=Ct.get(I).__webglMultisampledFramebuffer:Array.isArray(re)?X=re[tt]:X=re,T.copy(I.viewport),D.copy(I.scissor),U=I.scissorTest}else T.copy(lt).multiplyScalar(V).floor(),D.copy(ot).multiplyScalar(V).floor(),U=Mt;if(tt!==0&&(X=Os),Et.bindFramebuffer(F.FRAMEBUFFER,X)&&et&&Et.drawBuffers(I,X),Et.viewport(T),Et.scissor(D),Et.setScissorTest(U),pt){let Nt=Ct.get(I.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+q,Nt.__webglTexture,tt)}else if(Tt){let Nt=q;for(let ee=0;ee<I.textures.length;ee++){let re=Ct.get(I.textures[ee]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+ee,re.__webglTexture,tt,Nt)}}else if(I!==null&&tt!==0){let Nt=Ct.get(I.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Nt.__webglTexture,tt)}b=-1},this.readRenderTargetPixels=function(I,q,tt,et,X,pt,Tt,Ht=0){if(!(I&&I.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Nt=Ct.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&Tt!==void 0&&(Nt=Nt[Tt]),Nt){Et.bindFramebuffer(F.FRAMEBUFFER,Nt);try{let ee=I.textures[Ht],re=ee.format,Qt=ee.type;if(!It.textureFormatReadable(re)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!It.textureTypeReadable(Qt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}q>=0&&q<=I.width-et&&tt>=0&&tt<=I.height-X&&(I.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+Ht),F.readPixels(q,tt,et,X,Gt.convert(re),Gt.convert(Qt),pt))}finally{let ee=E!==null?Ct.get(E).__webglFramebuffer:null;Et.bindFramebuffer(F.FRAMEBUFFER,ee)}}},this.readRenderTargetPixelsAsync=async function(I,q,tt,et,X,pt,Tt,Ht=0){if(!(I&&I.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Nt=Ct.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&Tt!==void 0&&(Nt=Nt[Tt]),Nt)if(q>=0&&q<=I.width-et&&tt>=0&&tt<=I.height-X){Et.bindFramebuffer(F.FRAMEBUFFER,Nt);let ee=I.textures[Ht],re=ee.format,Qt=ee.type;if(!It.textureFormatReadable(re))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!It.textureTypeReadable(Qt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ye=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,ye),F.bufferData(F.PIXEL_PACK_BUFFER,pt.byteLength,F.STREAM_READ),I.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+Ht),F.readPixels(q,tt,et,X,Gt.convert(re),Gt.convert(Qt),0);let Pe=E!==null?Ct.get(E).__webglFramebuffer:null;Et.bindFramebuffer(F.FRAMEBUFFER,Pe);let Ze=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await Ip(F,Ze,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,ye),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,pt),F.deleteBuffer(ye),F.deleteSync(Ze),pt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(I,q=null,tt=0){let et=Math.pow(2,-tt),X=Math.floor(I.image.width*et),pt=Math.floor(I.image.height*et),Tt=q!==null?q.x:0,Ht=q!==null?q.y:0;ne.setTexture2D(I,0),F.copyTexSubImage2D(F.TEXTURE_2D,tt,0,0,Tt,Ht,X,pt),Et.unbindTexture()};let sg=F.createFramebuffer(),rg=F.createFramebuffer();this.copyTextureToTexture=function(I,q,tt=null,et=null,X=0,pt=null){pt===null&&(X!==0?(Hr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),pt=X,X=0):pt=0);let Tt,Ht,Nt,ee,re,Qt,ye,Pe,Ze,Be=I.isCompressedTexture?I.mipmaps[pt]:I.image;if(tt!==null)Tt=tt.max.x-tt.min.x,Ht=tt.max.y-tt.min.y,Nt=tt.isBox3?tt.max.z-tt.min.z:1,ee=tt.min.x,re=tt.min.y,Qt=tt.isBox3?tt.min.z:0;else{let hn=Math.pow(2,-X);Tt=Math.floor(Be.width*hn),Ht=Math.floor(Be.height*hn),I.isDataArrayTexture?Nt=Be.depth:I.isData3DTexture?Nt=Math.floor(Be.depth*hn):Nt=1,ee=0,re=0,Qt=0}et!==null?(ye=et.x,Pe=et.y,Ze=et.z):(ye=0,Pe=0,Ze=0);let Oe=Gt.convert(q.format),Jt=Gt.convert(q.type),Ge;q.isData3DTexture?(ne.setTexture3D(q,0),Ge=F.TEXTURE_3D):q.isDataArrayTexture||q.isCompressedArrayTexture?(ne.setTexture2DArray(q,0),Ge=F.TEXTURE_2D_ARRAY):(ne.setTexture2D(q,0),Ge=F.TEXTURE_2D),F.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,q.flipY),F.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,q.premultiplyAlpha),F.pixelStorei(F.UNPACK_ALIGNMENT,q.unpackAlignment);let Se=F.getParameter(F.UNPACK_ROW_LENGTH),Ji=F.getParameter(F.UNPACK_IMAGE_HEIGHT),Mr=F.getParameter(F.UNPACK_SKIP_PIXELS),Ki=F.getParameter(F.UNPACK_SKIP_ROWS),bo=F.getParameter(F.UNPACK_SKIP_IMAGES);F.pixelStorei(F.UNPACK_ROW_LENGTH,Be.width),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,Be.height),F.pixelStorei(F.UNPACK_SKIP_PIXELS,ee),F.pixelStorei(F.UNPACK_SKIP_ROWS,re),F.pixelStorei(F.UNPACK_SKIP_IMAGES,Qt);let We=I.isDataArrayTexture||I.isData3DTexture,cn=q.isDataArrayTexture||q.isData3DTexture;if(I.isDepthTexture){let hn=Ct.get(I),Ni=Ct.get(q),Vi=Ct.get(hn.__renderTarget),Gh=Ct.get(Ni.__renderTarget);Et.bindFramebuffer(F.READ_FRAMEBUFFER,Vi.__webglFramebuffer),Et.bindFramebuffer(F.DRAW_FRAMEBUFFER,Gh.__webglFramebuffer);for(let Fs=0;Fs<Nt;Fs++)We&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Ct.get(I).__webglTexture,X,Qt+Fs),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Ct.get(q).__webglTexture,pt,Ze+Fs)),F.blitFramebuffer(ee,re,Tt,Ht,ye,Pe,Tt,Ht,F.DEPTH_BUFFER_BIT,F.NEAREST);Et.bindFramebuffer(F.READ_FRAMEBUFFER,null),Et.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(X!==0||I.isRenderTargetTexture||Ct.has(I)){let hn=Ct.get(I),Ni=Ct.get(q);Et.bindFramebuffer(F.READ_FRAMEBUFFER,sg),Et.bindFramebuffer(F.DRAW_FRAMEBUFFER,rg);for(let Vi=0;Vi<Nt;Vi++)We?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,hn.__webglTexture,X,Qt+Vi):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,hn.__webglTexture,X),cn?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Ni.__webglTexture,pt,Ze+Vi):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Ni.__webglTexture,pt),X!==0?F.blitFramebuffer(ee,re,Tt,Ht,ye,Pe,Tt,Ht,F.COLOR_BUFFER_BIT,F.NEAREST):cn?F.copyTexSubImage3D(Ge,pt,ye,Pe,Ze+Vi,ee,re,Tt,Ht):F.copyTexSubImage2D(Ge,pt,ye,Pe,ee,re,Tt,Ht);Et.bindFramebuffer(F.READ_FRAMEBUFFER,null),Et.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else cn?I.isDataTexture||I.isData3DTexture?F.texSubImage3D(Ge,pt,ye,Pe,Ze,Tt,Ht,Nt,Oe,Jt,Be.data):q.isCompressedArrayTexture?F.compressedTexSubImage3D(Ge,pt,ye,Pe,Ze,Tt,Ht,Nt,Oe,Be.data):F.texSubImage3D(Ge,pt,ye,Pe,Ze,Tt,Ht,Nt,Oe,Jt,Be):I.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,pt,ye,Pe,Tt,Ht,Oe,Jt,Be.data):I.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,pt,ye,Pe,Be.width,Be.height,Oe,Be.data):F.texSubImage2D(F.TEXTURE_2D,pt,ye,Pe,Tt,Ht,Oe,Jt,Be);F.pixelStorei(F.UNPACK_ROW_LENGTH,Se),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,Ji),F.pixelStorei(F.UNPACK_SKIP_PIXELS,Mr),F.pixelStorei(F.UNPACK_SKIP_ROWS,Ki),F.pixelStorei(F.UNPACK_SKIP_IMAGES,bo),pt===0&&q.generateMipmaps&&F.generateMipmap(Ge),Et.unbindTexture()},this.initRenderTarget=function(I){Ct.get(I).__webglFramebuffer===void 0&&ne.setupRenderTarget(I)},this.initTexture=function(I){I.isCubeTexture?ne.setTextureCube(I,0):I.isData3DTexture?ne.setTexture3D(I,0):I.isDataArrayTexture||I.isCompressedArrayTexture?ne.setTexture2DArray(I,0):ne.setTexture2D(I,0),Et.unbindTexture()},this.resetState=function(){w=0,S=0,E=null,Et.reset(),At.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Wi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Ae._getDrawingBufferColorSpace(t),e.unpackColorSpace=Ae._getUnpackColorSpace()}};var w2=[{name:"Harbour",path:0,from:101,to:232,film:.86,jets:[[142,-1,14.4,5.6],[148,1,14.2,5.7],[188,-1,19.5,6.5],[194,1,19,6.1]],pools:[[121,-7,13,3,.12,.57],[142,-2.1,14,6.1,.19,.84],[149,4.4,10,3.9,-.07,.62],[166,-8.7,22,1.5,-.03,.5],[191,3.4,16,6.7,-.31,.79],[194,-4.1,12,4.8,.05,.68],[216,8.2,10,2.5,-.1,.45]]},{name:"Lighthouse",path:0,from:397,to:542,film:.62,sea:!0,jets:[[434,-1,12.8,4.2],[439,-1,16.7,5.4],[444,-1,10.8,3.8],[481,-1,11.6,4.8],[486,-1,13.4,4.2]],pools:[[421,-7.1,17,3.8,.13,.61],[442,-3.3,15,6.6,.17,.98],[455,-8.4,27,2,-.04,.56],[483,-4.7,12,5.3,-.17,.88],[525,4.8,9,3,-.1,.46],[527,-8,11,2.2,.1,.48]]},{name:"Quarry run-off",path:0,from:1088,to:1234,film:.48,pools:[[1118,7.4,25,3.1,.04,.72],[1157,4.4,14,4.7,.18,.96],[1177,8.8,22,1.7,.04,.69],[1204,-3.4,13,3.6,-.3,.71]]},{name:"Gravel pools",path:1,from:246,to:414,film:.53,pools:[[270,-2.7,16,2.1,.06,.7],[309,.64,14,3.9,-.088,.91],[338,3.3,18,1.8,.062,.56],[380,-2.1,24,2.5,-.114,.85]]},{name:"Galleria",path:0,from:3324,to:3506,film:.79,tunnel:!0,pools:[[3352,6.7,20,3.8,.11,.73],[3387,4.2,27,4.9,-.14,.65],[3424,-2.6,11,6,.32,.87],[3447,-7.9,22,2,-.02,.71],[3474,2.7,19,2.2,.22,.55]]},{name:"Spillway",path:2,from:131,to:307,film:1,jets:[[168,1,7.6,3.8],[185,1,9.5,4.3],[223,1,7.7,4.1]],pools:[[153,3,15,1.86,.07,.72],[172,.61,12,4.1,-.08,.97],[190,-2.8,15,2.1,.01,.8],[225,1.62,20,3.1,.063,.93],[252,3,19,1.7,.04,.67],[283,-1.9,12,2.8,.1,.72]]},{name:"La Cascata",path:0,from:4595,to:4865,film:.94,falls:!0,jets:[[4732,1,14.1,4.4],[4739,1,19.7,5.1],[4745,1,12.3,4],[4766,1,16.2,4.3],[4770,1,11,3.4]],pools:[[4624,7.6,18,3.2,.03,.68],[4659,-6.7,20,3.8,-.04,.76],[4681,-2.8,17,3.9,.21,.91],[4717,6.3,20,3.84,-.11,.72],[4738,1.8,17,7.6,-.23,1],[4744,-5.6,16,3.9,.04,.9],[4768,4.6,14,5.8,.17,.98],[4787,9,25,1.5,-.04,.49],[4810,-3.6,15,5.1,.16,.91],[4837,3.8,14,4.4,-.1,.69]]},{name:"Sol Viaduct",path:0,from:5847,to:6115,film:.89,sea:!0,jets:[[5892,-1,13,5.7],[5896,-1,21,6.6],[5900,-1,17,5],[5979,1,15.8,6.3],[5985,1,12.3,5.1],[6052,-1,19.6,7.8],[6058,1,19.6,7.8]],pools:[[5876,-8.2,22,2,.06,.51],[5896,-3.2,13,6.92,.32,.87],[5910,4.3,16,4,.16,.76],[5940,-6.4,19,3.6,-.04,.84],[5983,3.6,17,6.1,-.15,.98],[6004,8.5,16,2,.03,.65],[6037,-7,22,3.3,.083,.62],[6057,-1.8,12,7.1,-.1,1],[6060,5.2,15,4.3,-.12,.84],[6090,3.4,12,2.1,.16,.49]]},{name:"Marina esses",path:0,from:6542,to:6838,film:.72,jets:[[6602,-1,12,4.9],[6679,1,12.1,5.6],[6774,-1,13.4,5.6]],pools:[[6578,-5.3,21,2.4,.08,.59],[6605,-1.7,13,4,.21,.86],[6645,4.4,19,3.9,-.17,.92],[6682,2.1,12,4.7,-.11,.86],[6710,6.4,22,1.6,.02,.61],[6750,-4.6,22,3.4,.081,.97],[6775,-1.23,10,4.4,.16,.77],[6811,5.8,16,1.8,-.07,.64]]}],{max:vn,min:pa,abs:hm,floor:cm}=Math,os=s=>s<=0?0:s>=1?1:s*s*(3-2*s);function ma(s,t){let e=Math.imul(s,1597334677)^Math.imul(t,3812015801);return e=Math.imul(e^e>>>16,2146121005),((e^e>>>15)>>>0)/4294967296}function df(s,t){let e=cm(s),i=cm(t),n=os(s-e),r=os(t-i);return(1-r)*((1-n)*ma(e,i)+n*ma(e+1,i))+r*((1-n)*ma(e,i+1)+n*ma(e+1,i+1))}function b2(s,t){let e=s.path?96:192,i=8,n=4,r=(s.to-s.from)*n+1;if(t instanceof Uint8Array&&t.length===e*r*2)return{data:t,width:e,height:r,across:i,lengthwise:n};let o=new Uint8Array(e*r*2);for(let a=0;a<r;a++){let c=s.from+a/n,l=os(pa(c-s.from,s.to-c)/18);if(!l)continue;let h=[];for(let[u,f,m,d,x,g]of s.pools){let p=c-u;hm(p)<m*1.67&&h.push([f+p*x,1/(d*d),p*p/(m*m),g])}for(let u=0,f=a*e*2;u<e;u++,f+=2){let m=(u-(e-1)*.5)/i,d=df(m*.39,c*.192)-.5,x=df(m*1.67,c*1.23)-.5,g=.48*d+.21*x+.077*(ma(u,a)-.5),p=0,y=0;for(let M=0;M<h.length;M++){let w=h[M],S=(m-w[0])**2*w[1]+w[2]+g;p=vn(p,w[3]*os((1.02-S)*2.81)*(1-.31*vn(0,S))),y=vn(y,os((2.36-S)*.71))}let A=df(m*.151+82,c*.067),_=os(.25+A*.98+g*1.22)*s.film;o[f]=Math.round(255*l*vn(_*(.72+.28*y),y*(.89+.21*d))),o[f+1]=Math.round(255*p*l)}}return{data:o,width:e,height:r,across:i,lengthwise:n}}function um(s,t){let e=0;for(let i of s){let n=i.wetZones=[],r=[];for(let o of w2)if(o.path===i.id){o.tile??=b2(o,t?.[e]),e++,n.push(o);for(let a=o.from-3;a<=o.to+3;a++)r[a]=o}i.wetAt=o=>i.gap?.voidAt(o)?void 0:r[Math.floor(o)]}}function sr(s,t,e,i,n=0){if(!s||t<=s.from||t>=s.to){i[n]=i[n+1]=0;return}let{width:r,across:o,lengthwise:a,data:c}=s.tile,l=e*o+(r-1)*.5,h=(t-s.from)*a;if(l<0||l>=r-1){i[n]=i[n+1]=0;return}let u=l|0,f=h|0,m=l-u,d=h-f,x=(u+f*r)*2,g=x+2*r;for(let p=0;p<2;p++,x++,g++)i[n+p]=((1-d)*(c[x]+(c[x+2]-c[x])*m)+d*(c[g]+(c[g+2]-c[g])*m))/255}function ga(s){s.water.fill(0),s.trails.fill(0),s.wet=s.pool=s.hydro=s.wake=s.splashDelay=s.lastDepth=s.waterBias=s.hiss=0,s.strike=null,s.lead=0}function fm(s,t,e,i){if(s.flight)return ga(s),!1;let n=s.track,r=t.wetAt(n.s),o=s.water;if(!r&&!s.wet&&!s.wake&&!s.splashDelay)return!1;let a=0,c=0;if(r){let k=s.yaw-n.yaw,B=Math.sin(k),j=Math.cos(k),V=1/vn(.55,1-n.k*n.lat);for(let O=0;O<4;O++){let W=(O%2?1:-1)*s.spec.track,lt=s.spec.axles[O>>1],ot=n.s+(-lt*j-W*B)*V,Mt=n.lat+W*j-lt*B;sr(t.gap?.voidAt(ot)?null:r,ot,Mt,o,2*O),a+=o[2*O]*.25,c+=o[2*O+1]*.25}}else(s.wet||s.pool)&&o.fill(0);s.wet=a,s.pool=c;let l=os((e-10)/56);s.hydro=a*(.058+.048*l)+c*(.069+.16*l);let h=s.trails,u=i*(1.48+.007*e);for(let k=0;k<4;k++)h[k]=vn(0,h[k]-u,o[2*k+1],o[2*k]*.125);s.wake=vn(0,s.wake-i*1.71,c,a*.27);let f=s.v<0,m=f?1:0,d=m*4,x=o[d+1],g=o[d+3],p=vn(x,g),y=Math.sin(s.dir-s.yaw)*(f?-1:1),A=pa(1,hm(y)*2.65),_=.062*(o[0]+o[4])+.49*(o[1]+o[5])+.52*x,M=.062*(o[2]+o[6])+.49*(o[3]+o[7])+.52*g;s.waterBias=vn(-1,pa(1,(M-_)/(.05+_+M)+y*.58)),s.hiss=pa(.94,(.14*a+.4*c+.17*p+.12*s.wake)*(1+.41*A)*os((e-1)/40)),s.splashDelay=vn(0,s.splashDelay-i),s.lead!==m&&(s.lead=m,s.lastDepth=0);let w=s.splashDelay===0&&e>4&&p>.31&&s.lastDepth<=.31;if(s.lastDepth=p,!w)return!1;s.splashDelay=.31;let S=(g-x)/vn(.001,x+g),E=pa(1,(.15+.85*os((e-3)/58))*(.19+.81*Math.sqrt(p))*(1+.33*A)),b=s.spec.track*S,v=s.spec.axles[m],T=Math.sin(s.yaw),D=Math.cos(s.yaw),U=D*b-T*v,L=T*b+D*v;return s.strike={x:s.x+U,y:s.y+n.grade*(U*n.tx+L*n.tz)+n.bank*(L*n.tx-U*n.tz),z:s.z+L,yaw:s.yaw,dir:s.dir,v:s.v,slip:y,side:S,left:x,right:g,axle:m,strength:E,depth:p,path:n.path,s:n.s,gx:n.grade*n.tx-n.bank*n.tz,gz:n.grade*n.tz+n.bank*n.tx},!0}var{abs:Yi,min:xa,max:Cs,sin:Pn,cos:rr,sqrt:pf,atan2:S2,sign:pm}=Math,_n=9.81,dn=(s,t,e)=>xa(e,Cs(t,s)),Ds=(s,t,e)=>s+(t-s)*e;function dm(s,t,e){let i=t.s-s.s,n=(e-s.s)/i;return Ds(s.y,t.y,n*n*(3-2*n))+i*n*(1-n)*((1-n)*s.grade-n*t.grade)}function on(s,t){if(s.gaps){for(let e of s.gaps)if(t>=e.warning-4&&t<=e.end+165)return e}}function mm(s,t){let e=Wc(s,"Cape Verde",498,17.5,.124,.68,135,.074),i=Wc(s,"Sol Viaduct",6009,21,.106,.8,160,.054),n=Wc(s,"Marina Vista",6450,22.75,.119,.94,165,.078);return s.gaps=[e,i,n],s.gap={...i,voidAt:(r,o=0)=>e.voidAt(r,o)||i.voidAt(r,o)||n.voidAt(r,o)},t.gap=Wc(t,"High Reservoir",600,26,.139,1.25,155,.092),t.gaps=[t.gap],s.gap}function Wc(s,t,e,i,n,r,o,a){let c=e!==6009,l=c?86:142,{ds:h,list:u}=s,f=Math.round(e/h),m=f+Math.round(i/h),d=u[f].s,x=u[m].s,g=u[f].y+1.02,p=g+r,y=u[f-20],A=u[m+l],_={s:d-6,y:g-n*6,grade:n},M=c?66:96,w={s:x+M,y:p+M*a,grade:a};for(let E=f-19;E<m+l;E++){let b=u[E],v=b.s;v<_.s?b.y=dm(y,_,v):E<=f?b.y=g+(v-d)*n:E<m?b.y=Ds(g,p,(v-d)/(x-d)):v<=w.s?b.y=p+(v-x)*w.grade:b.y=dm(w,A,v);let T=dn(Cs(d-6-v,v-x-8)/24,0,1);b.bank*=T*T*(3-2*T)}for(let E=f-20;E<=m+l;E++)u[E].grade=E===f?n:E===m?w.grade:(u[E+1].y-u[E-1].y)/(2*h);return Object.freeze({name:t,custom:c,first:f,last:m,lip:d,end:x,slope:n,launchY:g,receiveY:p,voidAt:(E,b=0)=>E>d-b&&E<x+b,runup:d-202,warning:d-222,advice:o,pace:o/3.6+2.6,sea:s.id?g-15:0,padStart:d-96,padEnd:d-48,padWidth:s.id?2.55:3.62,catcher:2.04,catchLength:98})}function ya(s){if(s.flight)return s.flight;let t=s.track,e=s.yaw-t.yaw,i=Pn(e),n=rr(e);return{grade:t.grade*n+t.bank*i,bank:t.bank*n-t.grade*i}}function gm(s,t,e,i,n){let r=s.course.roads[i.path],o=on(r,i.s),a=e.s>=o.end?-1:1,c=a===1?o.lip:o.end,l=r.sample(c),h=i.s-e.s,u=h?dn((c-e.s)/h,0,1):1,f=Ds(e.lat,i.lat,u),m=l.grade*rr(t.dir-l.yaw)+l.bank*Pn(t.dir-l.yaw),d=t.v,x=d/pf(1+m*m);t.x=l.x-l.tz*f,t.z=l.z+l.tx*f,t.y=l.y+l.bank*f,t.track=r.project(t.x,t.z,c);let g=r.id?r.base(c):c;t.total+=g-t.s,t.s=g,t.v=x;let p=ya(t);t.flight={age:0,vy:x*m,grade:p.grade,bank:p.bank,direction:a,origin:t.total,edge:c,spin:dn(t.turn,-.38,.38),speed:Yi(d),fall:!1,water:!1},ga(t),t.draft=t.off=0,t.boost=t.lever=!1,t.kerb=t.frontLift=t.rearLift=t.skid=t.burn=t.touch=t.slipTime=t.drift=t.turn=t.rebound=0,t.landing=null,s.signal("takeoff",t,{speed:Yi(d),station:c}),mf(s,t,n*(1-u))}function qc(s,t,e,i){e.fall=!0;let n=on(s.course.roads[t.track.path],e.edge);if(n.custom&&!i&&(t.v=dn(t.v,-10,10)),i){let r=e.direction>0?n.receiveY:n.launchY;if(t.y<r-3.12){t.total=e.origin;return}e.recoil=-pm(t.v)*xa(6,Yi(t.v)*.17),t.v=Yi(e.recoil),e.vy=xa(e.vy,-2.1),e.spin+=dn(t.track.lat*.04,-.27,.27),s.signal("lipHit",t,{strength:e.speed})}t.total=e.origin}function T2(s,t,e,i,n,r,o){let a=Math.abs(Pn(t.dir-i.yaw)),c=Math.abs(Pn(t.yaw-t.dir)),l=dn((n-1.5)/7+.62*c,0,1);t.flight=null,t.y=i.surface,t.landing={age:o,s:r,rate:n,severity:l,tilt:dn(e.grade-i.grade,-.14,.08),side:dn(e.bank-i.bank,-.08,.08)},t.v*=1-xa(.29,.007+.045*l**2+.16*c+.11*a**2),t.slip=S2(Pn(t.yaw-t.dir),rr(t.yaw-t.dir)),t.turn=0,t.pitch=0,t.steer*=.28,t.finish||(t.stats.jumps++,t.stats.air-=o,e.direction>0&&Yi(i.lat)<i.w*.44&&a<.12&&c<.12&&(t.nitro=xa(1,t.nitro+.14),t.landing.clean=!0)),s.signal("land",t,{strength:n,speed:Yi(t.v),air:e.age,station:r}),s.wall(t)}function mf(s,t,e){let i=t.flight,n=s.course.roads[t.track.path],r=on(n,i.edge);if((i.distress||i.fall||t.y<r.launchY-.23)&&(i.distress=(i.distress||0)+e),i.water){i.since+=e,t.y=Cs(r.sea-2.1,t.y-e*3.8),i.since>=1.03&&s.resetCar(t);return}let o=t.track,a=t.x,c=t.z,l=t.y,h=i.vy;i.age+=e,t.finish||(t.stats.air+=e),i.fall&&!i.recoil&&(t.v/=1+.005*Yi(t.v)*e);let u=i.recoil??t.v;t.x+=Pn(t.dir)*u*e,t.z-=rr(t.dir)*u*e,t.y+=i.vy*e-.5*_n*e*e,i.vy-=_n*e,t.yaw+=i.spin*e,i.spin*=Math.exp(-e*2.7),t.pitch*=Math.exp(-e*6),t.roll*=Math.exp(-e*3.5),t.rpm=Ds(t.rpm,.28+.69*t.gas,1-Math.exp(-e*4));let f=dn(i.vy/Cs(12,Yi(t.v)),-.26,.16)*pm(t.v||1);i.grade=Ds(i.grade,i.fall?-.54:f,1-Math.exp(-e*(i.fall?3.7:9))),i.bank=Ds(i.bank,i.fall?.18*Pn(i.age*4+t.idx):.031*i.spin,1-Math.exp(-e*3));let m=n.project(t.x,t.z,o.s);if(t.s=s.course.toMain(m),t.track=m,!i.fall){let d=i.direction,x=d>0?r.end:r.lip,g=d*(m.s-o.s),p=d*(x-m.s);t.total=i.origin+t.s-(n.id?n.base(i.edge):i.edge);let y=Yi(m.lat),A=t.yaw-m.yaw,_=.48*(t.spec.width*Yi(rr(A))+t.spec.len*Yi(Pn(A))),M=.5*(t.spec.len*Yi(rr(A))+t.spec.width*Yi(Pn(A)));if(g<0||i.age>3||y>m.wall+_+.6||r.custom&&y+_>m.wall)qc(s,t,i,!1);else if(p>0&&p<=M&&g>1e-6){let w=p*e/g,S=Yi(m.lat+(m.lat-o.lat)*p/g),E=t.y+i.vy*w-.5*_n*w*w<(d>0?r.receiveY:r.launchY);S<m.wall+_+.6&&(E||S+_>m.wall+.12)&&qc(s,t,i,!0)}else if(p<=0){let w=g>1e-7?dn(1+p/g,0,1):0,S=w>0?d>0?r.receiveY:r.launchY:o.surface,E=l+h*e*w-.5*_n*(e*w)**2;if(E<S-1e-5||w>0&&y>m.wall)qc(s,t,i,y<m.wall+_+.6&&w>0);else if(t.y<=m.surface){let b=(m.surface-S)/Cs(1e-8,e*(1-w)),v=h-_n*e*w-b,T=dn((v+pf(Cs(0,v*v+2*_n*(E-S))))/_n,0,e*(1-w)),D=w*e+T,U=n.project(Ds(a,t.x,D/e),Ds(c,t.z,D/e),m.s);i.age-=e-D,T2(s,t,i,m,Cs(0,_n*D-h+b),U.s,e-D);return}else y+_>m.wall&&s.wall(t)}}if(t.y<=r.sea){i.fall||qc(s,t,i,!1);let d=dn((h+pf(Cs(0,h*h+2*_n*(l-r.sea))))/_n,0,e);i.water=!0,i.since=e-d,t.y=r.sea,t.x=a+Pn(t.dir)*u*d,t.z=c-rr(t.dir)*u*d,i.vy=h-_n*d,t.finish||(t.stats.air-=e-d),t.seaHit={time:s.time-i.since,x:t.x,y:t.y,z:t.z,dir:t.dir,speed:u,drop:-i.vy},t.v=0,t.rpm=.1,t.gas=t.brake=0,t.finish||t.stats.misses++,s.signal("sea",t,{strength:-i.vy,...t.seaHit})}}var ft=(s,t,e)=>Math.max(t,Math.min(e,s)),Q=(s,t,e)=>s+(t-s)*e,be=s=>ft(s,0,1),J=(s,t,e)=>{let i=be((e-s)/(t-s));return i*i*(3-2*i)},so=(s,t)=>(s%t+t)%t,De=s=>so(s+Math.PI,Math.PI*2)-Math.PI,ze=(s,t,e,i)=>Q(s,t,1-Math.exp(-e*i)),Ue=(s=1)=>()=>{s=s+1831565813|0;let t=Math.imul(s^s>>>15,1|s);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296},E2=[[0,500,12],[0,235,12],[34,100,15],[121,-47,23],[150,-174,36],[95,-292,43],[35,-442,49],[82,-596,51],[230,-678,53],[410,-685,57],[544,-803,67],[629,-952,82],[777,-1022,97],[858,-989,106],[874,-904,111],[821,-819,117],[753,-732,130],[778,-664,136],[885,-644,142],[1162,-698,162],[1324,-631,172],[1398,-517,169],[1402,-285,153],[1452,-173,138],[1618,-108,118],[1746,-134,112],[1833,-82,112],[1842,50,105],[1765,180,90],[1634,222,76],[1502,207,64],[1412,266,56],[1389,409,54],[1443,534,58],[1582,659,65],[1590,737,61],[1540,795,55],[1402,775,46],[1214,671,29],[1087,677,23],[1e3,782,17],[908,1050,13],[795,1125,15],[605,1120,20],[344,1037,24],[180,1006,20],[58,940,15],[0,800,12]];function C2(s,t,e){let i=(h,u,f,m)=>{let d=be((h-u)/(f-u)),x=Math.PI*d;return 3.08*m*Math.sin(x)**3*Math.cos(x)},n=[0],r=[];for(let h=0;h<s.length;h++){let u=s[h],f=s[Math.max(h-1,0)],m=s[Math.min(h+1,s.length-1)],d=m.x-f.x,x=m.z-f.z,g=u.s,p=i(g,2612,2892,10.6),y=i(g,6518,6868,-13.2),A=(p+y)/Math.hypot(d,x),_=Math.sin(Math.PI*be((g-2612)/280))**4,M={x:u.x-x*A,z:u.z+d*A,y:u.y+2.7*_};h&&(n[h]=n[h-1]+Math.hypot(M.x-r[h-1].x,M.z-r[h-1].z)),r.push(M)}let o=n.at(-1),a=Math.ceil(o/1.75),c=o/a;for(let h=0;h<t.length;h++){let u=t[h]/e,f=Math.floor(u);t[h]=Q(n[f],n[f+1],u-f)}let l=[];for(let h=0,u=0,f=0;h<=a;h++){let m=h*c;for(;u+1<n.length-1&&n[u+1]<m;)u++;for(;f<t.length-1&&t[f+1]<m;)f++;let d=r[u],x=r[u+1],g=(m-n[u])/(n[u+1]-n[u]);l.push({s:m,section:f,x:Q(d.x,x.x,g),y:Q(d.y,x.y,g),z:Q(d.z,x.z,g)})}return{list:l,L:o,N:a,ds:c}}function xm(s,t=!1,e=0){let i=new Qs(s.map(([w,S,E])=>new z(w,0,S)),t,"centripetal"),n=s.length-(t?0:1),r=n*240;i.arcLengthDivisions=r;let o=i.getLengths(r),a=s.map((w,S)=>o[S*240]),c=o[r],l=Math.ceil(c/1.75),h=c/l,u=[],f=w=>t?so(w,s.length):ft(w,0,s.length-1),m=w=>t?a[f(w)]+Math.floor(w/s.length)*c:a[f(w)],d=w=>s[f(w)][2];function x(w){return(d(w+1)-d(w-1))/(m(w+1)-m(w-1))}let g=0;for(let w=0;w<=l;w++){let S=w*h;for(;g<n-1&&S>m(g+1);)g++;let E=g,b=m(E+1)-m(E),v=(S-m(E))/b,T=Q(d(E),d(E+1),v*v*(3-2*v))+b*v*(1-v)*((1-v)*x(E)-v*x(E+1)),D=i.getPointAt(w/l);u.push({x:D.x,z:D.z,y:T,s:S,section:g})}t&&({list:u,L:c,N:l,ds:h}=C2(u,a,h));let p=w=>u[t?so(w,l):ft(w,0,l)];for(let w=0;w<=l;w++){let S=p(w-1),E=p(w+1),b=u[w],v=E.x-S.x,T=E.z-S.z,D=Math.hypot(v,T);b.tx=v/D,b.tz=T/D,b.grade=(E.y-S.y)/D,b.yaw=Math.atan2(v,-T)}for(let w=0;w<=l;w++){let S=u[w],E=b=>De(p(w+b).yaw-p(w-b).yaw)/(b*h*2);if(S.k=E(2),S.bank=e?0:-ft(E(20)*5,-.064,.064),S.w=e?5.1:10.8+1.25*(1-J(100,480,Math.min(S.s,c-S.s)))+J(.007,.016,Math.abs(E(15)))*1.12,!e){let b=(v,T,D)=>J(v,v+D,S.s)*(1-J(T-D,T,S.s));S.w-=2.81*b(2570,2950,86)+2.25*b(5050,5430,95)+2.92*b(6480,6930,95)}S.wall=S.w+(e?1.05:2.9)}let y=w=>t?so(w,c):ft(w,0,c);function A(w,S=0){w=y(w);let E=Math.min(l-1,Math.floor(w/h)),b=u[E],v=u[E+1],T=w/h-E,D=Q(b.tx,v.tx,T),U=Q(b.tz,v.tz,T),L=Q(b.bank,v.bank,T);return{x:Q(b.x,v.x,T)-U*S,z:Q(b.z,v.z,T)+D*S,y:Q(b.y,v.y,T)+L*S,tx:D,tz:U,yaw:Math.atan2(D,-U),k:Q(b.k,v.k,T),bank:L,grade:Q(b.grade,v.grade,T),w:Q(b.w,v.w,T),wall:Q(b.wall,v.wall,T),s:w,section:b.section}}function _(w,S,E,b=3){for(let U=0;U<b;U++){let L=A(E),k=w-L.x,B=S-L.z,j=-k*L.tz+B*L.tx,V=ft((k*L.tx+B*L.tz)/Math.max(.44,1-j*L.k),-38,38);if(E=y(E+V),Math.abs(V)<.015)break}let v=A(E),T=w-v.x,D=S-v.z;return v.lat=-T*v.tz+D*v.tx,v.along=T*v.tx+D*v.tz,v.distance=Math.hypot(v.along,v.lat),v.surface=v.y+v.bank*v.lat,v.path=e,v}function M(w,S){let E=0,b=1e20;for(let v=0;v<=l;v+=6){let T=u[v].x-w,D=u[v].z-S,U=T*T+D*D;U<b&&(E=v,b=U)}return _(w,S,E*h,6)}return{sample:A,project:_,closest:M,list:u,get:p,ds:h,L:c,N:l,loop:t,id:e,knots:a,norm:y}}function ym(s){let t=xm(E2,!0),{knots:e,L:i}=t,n=[t];function r(d,x,g,p,y){let A=t.sample(x,p*8.6),_=t.sample(g,p*8.6),M=v=>[v.x,v.z,v.y-.035],w=xm([M(A),...y,M(_)],!1,n.length),S=g-x-w.L,E=v=>x+v+S*J(.16,.84,v/w.L);function b(v){let T=0,D=w.L;for(let U=0;U<11;U++){let L=(T+D)/2;E(L)>v?D=L:T=L}return(T+D)*.5}Object.assign(w,{start:x,end:g,side:p,name:d,base:E,local:b});for(let v of w.list){if(Math.min(v.s,w.L-v.s)>144)continue;let T=t.project(v.x,v.z,E(v.s),7),D=1-J(18,43,T.distance),U=v.tx*T.tx+v.tz*T.tz;v.y=Q(v.y,T.surface-.068,D),v.bank=Q(0,T.bank*U+T.grade*(-v.tz*T.tx+v.tx*T.tz),D)}for(let v=0;v<=w.N;v++){let T=w.get(v-1),D=w.get(v+1);w.get(v).grade=(D.y-T.y)/(D.s-T.s)}n.push(w)}r("QUARRY CUT",e[5]-6,e[9]+6,1,[[80,-368,46],[117,-490,49],[255,-609,53],[337,-654,55.8]]),r("AQUEDUCT",e[24]-17,e[29]+16,1,[[1680,-86,113],[1732,-25,107],[1769,53,99],[1758,125,90],[1713,183,83],[1662,205,78]]),r("SKYLINE RUN",1755,3080,1,[[622,-870,75],[667,-831,79],[682,-750,83],[688,-644,87],[726,-548,92],[803,-508,97],[874,-499,100],[948,-490,103],[1022,-481,107],[1090,-499,117],[1170,-578,141],[1237,-629,159],[1285,-636,168]]);let o=mm(t,n[3]);um(n,s);let a=n.slice(1),c=[[0,"PORTO LUME"],[e[2]-30,"CAPE VERDE"],[e[5]-90,"THE QUARRY"],[e[9]+30,"SERPENT PASS"],[e[17]+35,"ALTO RIDGE"],[e[21]-35,"GALLERIA"],[e[23]+45,"EAST GARDENS"],[e[29]+62,"LA CASCATA"],[e[33]-80,"THE NEEDLE"],[e[37]+80,"SOL VIADUCT"],[e[41]+50,"MARINA VISTA"],[e[45]+30,"PORTO LUME"]],l={bridge:[e[38]-18,e[41]+28],tunnel:[e[21]+16,e[23]-24],viaduct:[e[17]+84,e[19]-35]};function h(d){let x=c.length-1;for(;x>0&&d<c[x][0];)x--;return c[x][1]}function u(d,x,g=0){let[p,y]=l[x];return d>=p-g&&d<=y+g}function f(d){return d.path?n[d.path].base(d.s):d.s}function m(d,x,g,p,y,A=0){if(d.gap?.voidAt(x,A))return!0;if(d.id){if(x>110&&x<d.L-110)return!1;let _=t.project(p,y,d.base(x),7);return _.distance<_.wall+A}for(let _ of a){if(g!==_.side||x<_.start-20||x>_.end+20||Math.min(Math.abs(x-_.start),Math.abs(x-_.end))>110)continue;let M=_.project(p,y,_.local(x),7);if(M.distance<M.wall+A)return!0}return!1}return{main:t,T:e,L:i,gap:o,roads:n,cuts:a,sectors:c,getZone:h,inside:u,zones:l,toMain:f,open:m}}var pi=[{name:"Vesper",badge:"VX",id:0,number:7,paint:"#e9200e",hud:"#ff5232",layout:"MID V8",drive:"RWD",hp:672,mass:1390,max:86.8,accel:11.2,grip:18.65,braking:20.7,response:1,slide:1,len:4.59,width:2.01,axles:[-1.38,1.31],radius:.353,tire:.333,rim:"#656570",spokes:5,duo:1,engine:"Veloce",pitch:1,driver:"SERRA",shape:[[-1,.79,.4,.46],[-.966,.883,.515,.58],[-.87,.951,.6,.692],[-.73,.987,.646,.792],[-.59,1,.69,.823],[-.43,.978,.745,.788],[-.23,.947,.79,.754],[.04,.946,.802,.76],[.27,.971,.811,.797],[.55,1.022,.842,.937],[.72,1.033,.844,.931],[.91,.991,.851,.882],[.982,.956,.842,.829],[1,.926,.839,.811]],roof:[[-.491,.709,.734],[-.35,.697,.944],[-.178,.665,1.128],[-.061,.638,1.196],[.106,.634,1.207],[.243,.654,1.164],[.411,.693,1.038],[.6,.714,.908],[.71,.692,.85]],glass:[-.47,-.08,.215,.625],rear:.83,track:.837},{name:"Kairo",badge:"RS",id:1,number:23,paint:"#1264ff",hud:"#499cff",layout:"TWIN TURBO I6",drive:"AWD",hp:617,mass:1480,max:83.5,accel:11.8,grip:19.5,braking:21.4,response:1.03,slide:.88,len:4.56,width:1.96,axles:[-1.355,1.31],radius:.354,tire:.319,rim:"#cca068",spokes:6,duo:0,engine:"Charge",pitch:.95,driver:"KATO",shape:[[-1,.83,.496,.521],[-.986,.907,.597,.614],[-.934,.969,.672,.672],[-.79,.985,.74,.758],[-.61,1,.785,.847],[-.42,.986,.808,.83],[-.23,.948,.841,.818],[.16,.939,.856,.85],[.37,.973,.876,.887],[.56,1.011,.914,.925],[.74,.998,.946,.917],[.948,.974,.957,.926],[1,.91,.919,.89]],roof:[[-.369,.765,.813],[-.239,.727,1.032],[-.09,.682,1.249],[.014,.656,1.312],[.256,.65,1.319],[.389,.681,1.27],[.551,.72,1.073],[.68,.739,.959],[.741,.76,.93]],glass:[-.35,-.04,.362,.689],rear:.93,track:.814},{name:"Sola",badge:"LM",id:2,number:12,paint:"#ffbd09",hud:"#ffc933",layout:"MID V12",drive:"AWD",hp:814,mass:1515,max:92,accel:10.92,grip:18.05,braking:19.8,response:.95,slide:.94,len:4.81,width:2.08,axles:[-1.39,1.37],radius:.362,tire:.347,rim:"#505156",spokes:5,duo:2,engine:"Veloce",pitch:1.13,driver:"VELA",shape:[[-1,.744,.39,.373],[-.96,.889,.48,.524],[-.885,.958,.522,.6],[-.698,.996,.608,.797],[-.58,1,.655,.847],[-.41,.96,.699,.763],[-.14,.942,.731,.735],[.163,.945,.761,.802],[.405,.987,.785,.904],[.59,1.019,.82,.954],[.82,1,.847,.921],[.954,.969,.84,.861],[1,.854,.836,.821]],roof:[[-.57,.776,.64],[-.404,.707,.862],[-.157,.619,1.107],[-.048,.598,1.16],[.19,.62,1.143],[.298,.645,1.07],[.473,.681,.939],[.645,.677,.851],[.697,.69,.815]],glass:[-.548,-.108,.18,.638],rear:.846,track:.872},{name:"Montara",badge:"GT",id:3,number:56,paint:"#0c9a87",hud:"#28dfb7",layout:"FRONT V10",drive:"RWD",hp:701,mass:1580,max:89,accel:10.75,grip:18.15,braking:20.35,response:.975,slide:1.13,len:4.82,width:1.99,axles:[-1.46,1.38],radius:.362,tire:.32,rim:"#d0d0c8",spokes:10,duo:1,engine:"Charge",pitch:1.09,driver:"VALE",shape:[[-1,.777,.506,.485],[-.97,.871,.63,.629],[-.895,.942,.681,.712],[-.761,.978,.754,.812],[-.59,1,.801,.887],[-.393,.961,.825,.83],[-.19,.92,.858,.797],[.061,.923,.846,.773],[.331,.962,.854,.814],[.547,1.012,.902,.947],[.718,.995,.947,.949],[.881,.935,.936,.911],[.98,.864,.876,.832],[1,.78,.814,.767]],roof:[[-.295,.722,.816],[-.169,.71,1.02],[.018,.652,1.261],[.18,.616,1.322],[.346,.623,1.292],[.502,.67,1.149],[.676,.706,.979],[.785,.724,.921]],glass:[-.269,.047,.379,.736],rear:.883,track:.833},{name:"Bison",badge:"427",id:4,number:81,paint:"#e6edf4",hud:"#e9edf7",layout:"SUPERCHARGED V8",drive:"RWD",hp:739,mass:1655,max:85,accel:12.25,grip:17.4,braking:19.4,response:.948,slide:1.21,len:4.91,width:2.025,axles:[-1.43,1.44],radius:.371,tire:.347,rim:"#424750",spokes:5,duo:0,engine:"Rumble",pitch:.92,driver:"CROSS",shape:[[-1,.886,.603,.597],[-.987,.934,.687,.663],[-.957,.96,.726,.699],[-.76,.987,.794,.793],[-.56,1,.836,.868],[-.365,.973,.851,.858],[-.165,.94,.865,.849],[.06,.949,.868,.865],[.347,.984,.949,.931],[.59,1.01,1.003,.987],[.767,.993,1.001,.973],[.949,.966,.964,.943],[1,.915,.924,.892]],roof:[[-.336,.798,.82],[-.16,.742,1.138],[-.05,.697,1.312],[.041,.683,1.358],[.368,.689,1.34],[.475,.724,1.26],[.641,.769,1.026],[.716,.778,.975]],glass:[-.314,-.011,.407,.666],rear:.952,track:.84}];var{sin:mi,cos:Oi,atan2:Xc,abs:Ut,min:ke,max:jt,sqrt:ro,hypot:vm,sign:or,PI:D2}=Math,ai=1/100,_m=3,Am={gas:0,stop:0,steer:0,drift:0,nitro:0},gf=[.205,.322,.465,.608,.763,.897,1.018],An=["Club","Sport","Expert"],R2=[{pace:.824,corner:.787,branch:.218,guide:.45,brake:.72},{pace:.982,corner:.934,branch:.614,guide:.205,brake:0},{pace:1,corner:.995,branch:.844,guide:.085,brake:0}],I2=[{apex:1,lead:.232,tow:.62,reserve:.21,fork:.02,wet:.86},{apex:.976,lead:.28,tow:.39,reserve:.26,fork:-.09,wet:.59},{apex:1.008,lead:.207,tow:.9,reserve:.16,fork:.05,wet:1.15},{apex:1.009,lead:.224,tow:.72,reserve:.25,fork:.1,wet:.95},{apex:1.014,lead:.216,tow:.43,reserve:.17,fork:.05,wet:1.23}],Nn=s=>{if(s==null||!Number.isFinite(s))return"\u2013:\u2013\u2013.\u2013\u2013\u2013";let t=Math.max(0,Math.floor(s*1e3+1e-5));return Math.floor(t/6e4)+":"+String(Math.floor(t/1e3)%60).padStart(2,"0")+"."+String(t%1e3).padStart(3,"0")};function L2(s,t,e,i){let n=[[-0,0],[-8,-3.4],[-11,3.4],[-18,-3.4],[-21,3.4]],[r,o]=t?n[t]:[-30,0],a=e.main.sample(r,o);return{spec:s,idx:t,isPlayer:t===0,name:t?s.driver:"YOU",position:t||5,x:a.x,z:a.z,y:a.y,yaw:a.yaw,dir:a.yaw,turn:0,steer:0,slip:0,v:0,gear:1,rpm:.12,gas:0,brake:0,water:new Float32Array(8),trails:new Float32Array(4),lead:0,strike:null,hiss:0,waterBias:0,wet:0,pool:0,hydro:0,wake:0,splashDelay:0,lastDepth:0,slipTime:0,kerb:0,frontLift:0,rearLift:0,drift:0,burn:0,roll:0,pitch:0,rebound:0,nitro:.62,boost:!1,draft:0,track:e.main.project(a.x,a.z,a.s),s:a.s,total:r,lap:1,lapStart:0,lapTimes:[],finish:null,entered:!1,shift:0,wallCd:0,hitCd:0,off:0,touch:0,wrong:0,stuck:0,blink:0,cut:0,steeringErr:0,personal:1-i()*.045,seed:i()*100,plan:0,choice:0,targetLane:o,avoid:0,aggression:.83+.17*i(),relax:i()*.2,waterLine:o,scanAt:0,scanPath:-1,probe:new Float32Array(2),flight:null,landing:null,seaHit:null,stats:{speed:0,drift:0,cuts:0,passes:0,contacts:0,nitro:0,air:0,jumps:0,misses:0},willBoost:!1}}function P2(s){let{N:t,ds:e,L:i,loop:n,get:r}=s,o=[],a=new Float32Array(t+1),c=new Float32Array(t+1),l=new Float32Array(t+1),h=new Float32Array(2);for(let u=0;u<=t;u++){let f=r(u-5),m=r(u+5),d=De(m.yaw-f.yaw)/(10*e);c[u]=d;let x=r(u),g=s.wetAt(x.s);if(g)for(let p of[-3.6,-1.8,0,1.8,3.6])sr(g,x.s,p,h),l[u]+=h[0]*.018+h[1]*.037;a[u]=ke(108,ro((18.8+Math.min(2.5,Math.abs(x.bank)*22.5))*(1-l[u])/jt(.001,Ut(d))))}for(let u=0;u<2;u++)for(let f=t-1;f>=0;f--)a[f]=ke(a[f],ro(a[f+1]**2+2*e*16.6*(1-l[f])));n&&(a[t]=a[0]);for(let u=12;u<t-12;u++){let f=c[u],m=r(u);if(Ut(f)<.0059)continue;let d=!0;for(let p=-24;p<=24;p++)if(u+p>=0&&u+p<=t&&Ut(c[u+p])>Ut(f)){d=!1;break}if(!d)continue;let x={s:m.s,sign:or(f),k:f,v:a[u]},g=o.at(-1);g&&g.sign===x.sign&&m.s-g.s<116?Ut(g.k)<Ut(f)&&(o[o.length-1]=x):o.push(x)}s.peaks=o,s.limit=u=>a[ft(Math.round(s.norm(u)/e),0,t)],s.turnAhead=(u,f=250)=>{for(let m of o)if(m.s>u-13&&m.s<u+f)return m;return null}}var Yc=class{constructor(t,e=0,i=1,n=81){this.course=t;for(let r of t.roads)r.limit||P2(r);this.reset(e,i,n)}reset(t=this.selected,e=this.level,i=this.seed+197){let n=this.rng=Ue(i);this.time=0,this.level=e,this.config=R2[e],this.selected=t,this.seed=i;let r=pi.filter(o=>o.id!==t);for(let o=r.length-1;o>0;o--){let a=Math.floor(n()*(o+1));[r[o],r[a]]=[r[a],r[o]]}this.grid=[pi[t],...r].map((o,a)=>L2(o,a,this.course,n)),this.player=this.grid[0],this.order=this.grid.slice().sort((o,a)=>a.total-o.total),this.events=[],this.go=!1,this.complete=!1,this.result=null,this.ghost=null,this.winOrder=[],this.firstChange=-999,this.frame=0,this.contactCount=0}signal(t,e,i={}){this.events.push({type:t,car:e,time:this.time,...i})}launch(t=1){if(!this.go){this.go=!0;for(let e of this.grid)e.burn=e.idx?1:t,e.rpm=.4+.42*e.burn,e.v=0}}project(t,e=!1,i=ai){if(t.flight){let f=this.course.roads[t.track.path],m=f.project(t.x,t.z,t.track.s);t.s=this.course.toMain(m),t.track=m,t.flight.fall||(t.total=t.flight.origin+t.s-(f.id?f.base(t.flight.edge):t.flight.edge));return}let{roads:n,main:r,cuts:o,L:a}=this.course,c=t.track,l=n[c.path].project(t.x,t.z,c.s);if(t.merge=!1,l.path){let f=n[l.path];if(l.s<123||l.s>f.L-123){let m=r.project(t.x,t.z,f.base(l.s),5);m.distance<m.wall+6&&(t.merge=!0),(l.s<.01||l.s>f.L-.01||m.wall-m.distance>l.wall-l.distance+.27)&&(l=m)}}else for(let f of o){if(l.s<f.start-10||l.s>f.end+10||ke(Ut(l.s-f.start),Ut(l.s-f.end))>132)continue;let m=f.project(t.x,t.z,f.local(l.s),5);if(m.distance<m.wall+4&&(t.merge=!0),m.s>.25&&m.s<f.L-.25&&m.wall-m.distance>l.wall-l.distance+.29){l=m;break}}if(l.path===c.path&&n[l.path].gap?.voidAt(l.s)){gm(this,t,c,l,e?0:i);return}let h=this.course.toMain(l),u=h-t.s;if(u<-a*.5&&(u+=a),u>a*.5&&(u-=a),t.s=h,t.total+=u,t.track=l,t.y=l.surface,l.path){let f=n[l.path];!t.finish&&l.s>98&&l.s<f.L-95&&t.cut!==f.id&&(t.cut=l.path,t.stats.cuts++,this.signal("cut",t,{name:f.name}))}else!t.merge&&t.cut&&(t.cut=0);e||this.wall(t)}wall(t){let e=t.track,i=or(e.lat)||1;if(t.flight){let l=on(this.course.roads[e.path],t.flight.edge);if(t.flight.fall||e.s<l.end)return;let h=e.s<=l.end+l.catchLength?l.catcher:1.058;if(t.y>e.surface+h)return}let n=De(t.yaw-e.yaw),r=Ut(Oi(n))*t.spec.width*.48+Ut(mi(n))*t.spec.len*.476,o=Ut(e.lat)+r-e.wall;if(o<=0)return;t.x+=i*e.tz*(o+.004),t.z-=i*e.tx*(o+.004),e.lat-=i*(o+.004);let a=Oi(t.dir-e.yaw)*t.v,c=mi(t.dir-e.yaw)*t.v*i;if(c>0){let l=c,h=or(t.v)||1;a*=.994-.058*be(c/8),c=-ke(7.5,c*.26+.08);let u=Xc(i*c*h,a*h);t.dir=e.yaw+u,t.v=h*vm(a,c),t.yaw=e.yaw+ft(De(t.yaw-e.yaw),u-.15,u+.15),t.turn=-i*ke(.44,.026*l),t.steer*=.12,t.drift*=.33,t.touch=.135,t.wallSide=i,t.rebound+=ke(.043,l*.003),t.wallCd<=0&&l>1.38&&(t.finish||t.stats.contacts++,this.signal("wall",t,{strength:l,side:i}),t.wallCd=.42)}}resetCar(t=this.player){let e=this.course.roads[t.track.path],i=on(e,t.flight?.edge??t.track.s),n=i&&(t.flight||i.voidAt(t.track.s,1.2)),r=n?i.runup:t.track.s;if(n){let a=t.flight?t.flight.origin-(e.id?e.base(t.flight.edge):t.flight.edge):t.total-t.s;t.s=e.id?e.base(r):r,t.total=a+t.s,t.targetLane=0,t.passHold=0,t.scanPath=-1}let o=e.sample(r,0);t.flight=t.landing=t.seaHit=null,t.boost=t.lever=!1,t.shift=t.skid=t.burn=t.off=t.slipTime=t.draft=0,t.x=o.x,t.y=o.y,t.z=o.z,t.dir=t.yaw=o.yaw,t.track=e.project(o.x,o.z,o.s),t.v=ke(12,jt(0,t.v*.6)),t.frontLift=t.rearLift=t.kerb=t.turn=t.slip=t.steer=t.drift=t.touch=t.rebound=t.stuck=t.wrong=t.roll=t.pitch=0,ga(t),t.blink=1.45,this.signal("recover",t)}drive(t,e,i){if(t.isPlayer&&(t.lookingBack=e.back),t.flight){t.wallCd=jt(0,t.wallCd-i),t.hitCd=jt(0,t.hitCd-i),t.touch=jt(0,t.touch-i),t.blink=jt(0,t.blink-i),t.gas=ze(t.gas,e.gas||0,12,i),t.brake=ze(t.brake,e.stop||0,14,i),t.steer=ze(t.steer,e.steer||0,7,i),t.shift=jt(0,t.shift-i),mf(this,t,i);return}t.landing&&(t.landing.age+=i)>.84&&(t.landing=null);let n=t.track,r=t.spec,o=this.course.roads[n.path],a=t.v,c=Ut(t.v),l=De(t.dir-n.yaw);t.off=J(n.w+.04,n.wall-.35,Ut(n.lat))*(t.merge?0:1);let h=Ut(n.lat)+r.track-n.w,u=h>-.85&&h<2.1&&!n.path&&!t.merge&&Ut(n.k)>.0042&&n.s>303&&n.s<this.course.L-481&&!this.course.inside(n.s,"tunnel")&&!this.course.inside(n.s,"bridge")&&!this.course.inside(n.s,"viaduct"),f=mi(t.yaw-n.yaw)*or(n.lat),m=vt=>u?J(-.08,.24,vt)*(1-J(1.01,1.24,vt)):0;t.frontLift=ze(t.frontLift,m(h-r.axles[0]*f),27,i),t.rearLift=ze(t.rearLift,m(h-r.axles[1]*f),27,i),t.kerb=(t.frontLift+t.rearLift)*.5,fm(t,o,c,i)&&(t.strike.time=this.time,this.signal("splash",t,t.strike));let d=n.path===1&&!t.merge?.12:0,x=(1-d-.45*t.off)*(1-t.hydro),g=o.limit(n.s+c*.23),p=t.isPlayer&&!t.finish,y=e.gas>.1&&e.stop>.1,A=e.stop||0,_=e.gas||0,M=e.steer||0;p&&this.config.brake>0&&_&&c>g*.985&&!e.drift&&!e.nitro&&(A=jt(A,be((c-g*.95)*.145)*this.config.brake),_*=1-be(A*2));let w=(r.grip*(.935+.07*J(13,58,c))+ke(.95,Ut(n.bank)*17))*x,S=jt(.001,ke(c*.184,1.39,w*1.073/jt(6,c)));if(p&&c>8&&Ut(l)<1.46&&!e.drift&&!e.freeSteer){let vt=-l*1.8-n.lat*.043,te=this.config.guide,F=be(1-Ut(M))*te*(t.merge?.27:1);M+=ft((n.k*c+vt)/S,-1,1)*F}let E=p&&!e.freeSteer&&!e.drift&&t.slipTime<=0&&Ut(e.steer)>.01,b=E&&y&&t.v>0,v=E?8.2*(e.sensitivity??1)*(b?1.32:1.08):8.2;t.steer=ze(t.steer,ft(M,-1,1),(Ut(M)<.13?12.3:v)*r.response,i),t.gas=ze(t.gas,_,14,i),t.brake=ze(t.brake,A,20,i),e.drift&&!t.lever&&c>2&&this.signal("lever",t),t.lever=!!e.drift;let T=e.drift&&c>11&&Ut(t.steer)>.08;t.slipTime=T?.26:jt(0,t.slipTime-i);let D=t.slipTime>0&&c>8;t.drift=ze(t.drift,D?1:0,D?6:4.7,i);let U=t.drift*r.slide,L=t.steer*S*(1+.4*U);t.v<0&&(L*=-1),t.turn=c<.05?0:ze(t.turn,L,b?t.turn*M<0?19:13.6:10.5,i);let k=w*(1+.24*U),B=ft(t.turn,-k/jt(1,c),k/jt(1,c));t.dir=De(t.dir+B*i);let j=t.steer*J(5,21,c)*(.047+U*.607+t.off*.066+t.hydro*.206);t.v<0&&(j=0);let V=De(t.yaw-t.dir);t.slip=Q(V,j,1-Math.exp(-i*(D?6.8:9.7))),t.yaw=De(t.dir+t.slip),t.roll=ze(t.roll,ft(B*c*.00255,-.069,.069),6.7,i),t.skid=be(Ut(t.slip)*2.17+(e.drift?.3:0)+jt(0,t.brake-.816)*J(19,41,c)+t.burn*.89),!t.finish&&Ut(t.slip)>.184&&(t.stats.drift+=c*i),t.burn=jt(0,t.burn-i*1.32),t.rebound=ze(t.rebound,0,11,i);let O=0;for(let vt of this.grid)if(vt!==t&&vt.v>17&&!vt.finish){let te=vt.x-t.x,F=vt.z-t.z,le=te*mi(t.dir)-F*Oi(t.dir),Bt=te*Oi(t.dir)+F*mi(t.dir);le>2&&le<39&&Ut(Bt)<3.36&&Ut(t.y-vt.y)<5&&(O=jt(O,(1-J(14,39,le))*(1-J(.82,3.36,Ut(Bt)))))}t.draft=ze(t.draft,O,3.5,i);let W=on(o,n.s),lt=W&&n.s>=W.padStart&&n.s<=W.padEnd&&Ut(n.lat)<=W.padWidth&&Ut(l)<.4&&e.gas>.2&&!e.stop&&!e.drift,ot=(!!lt||!!e.nitro&&t.nitro>.007)&&t.v>6&&t.gas>.22&&A<.22&&!t.lever;ot&&!t.boost&&this.signal("boost",t),t.boost=ot,ot&&!lt?(t.nitro=jt(0,t.nitro-i*.246),t.stats.nitro+=i):e.nitro||(t.nitro=ke(1,t.nitro+i*(t.drift*.143+t.draft*.094+.004*J(15,55,c))));let Mt=.211+.0095*c+c*c*.00101,$t=r.accel*(1-.38*J(12,73,c))*(1-.89*J(r.max*.86,r.max*1.11,c)),Ft=0;t.shift=jt(0,t.shift-i),y?(Ft=-or(t.v)*r.braking*A*x,t.revWait=.36):A>.1&&t.v>1?(Ft=-r.braking*A*x,t.revWait=.36):A>.1&&_<.1&&t.v<=1?(t.revWait=jt(0,(t.revWait||0)-i),t.revWait>0?t.v=0:Ft=t.v>-13?-6.8*A:0):t.v<-.2&&_>.05?Ft=r.braking*_:(t.revWait=0,Ft=_*$t*(t.shift>0?.32:1)*x,t.v>0&&(Ft+=t.draft*1.4),ot&&(Ft+=(lt?18.6:13.4)*(1-t.hydro))),(c>.22||_>.2||A>.2)&&(Ft-=9.81*n.grade*Oi(l));let st=Mt+Ut(t.steer)**2*.83+t.off*(3.1+c*.11)+d*7.3+U*1.7,rt=t.pool*ke(10,.00205*c*c)+.15*t.wet*J(5,27,c),mt=st+rt+(e.drift?6.85:0)+(!_&&!A?.84:0),zt=t.v+Ft*i;t.v=or(zt)*jt(0,Ut(zt)-mt*i),y&&(c<.08||a*t.v<=0)&&(t.v=0),e.drift&&c<.2&&(t.v=0),t.v<0&&(t.v=jt(-13,t.v)),t.v>r.max+11&&(t.v=r.max+11),t.pitch=ze(t.pitch,ft((t.v-a)*.002/i,-.047,.04),7.45,i);let yt=t.gear;t.shift===0&&(t.gear<7&&c>r.max*gf[yt-1]*.985?t.gear++:yt>1&&c<r.max*gf[yt-2]*.825&&t.gear--),t.gear!==yt&&(t.shift=.083,t.pitch-=.009,t.gear>yt&&this.signal("shift",t)),t.rpm=ze(t.rpm,ft(c/(r.max*gf[t.gear-1])+t.drift*.087,.113+t.gas*.18+t.burn*.31,1.035),17,i),t.x+=mi(t.dir)*t.v*i,t.z-=Oi(t.dir)*t.v*i,t.finish||(t.stats.speed=jt(t.stats.speed,t.v)),t.wallCd=jt(0,t.wallCd-i),t.hitCd=jt(0,t.hitCd-i),t.touch=jt(0,t.touch-i),t.blink=jt(0,t.blink-i),t.wrong=Oi(l)*t.v<-2?t.wrong+i:jt(0,t.wrong-i*4),t.stuck=c<1.25&&_>.1&&A<=.1&&!e.drift?t.stuck+i:0,this.project(t,!1,i),!t.finish&&(t.stuck>2.6||!p&&t.wrong>1.5)&&this.resetCar(t)}collide(t,e){if(t.blink>0||e.blink>0||t.finish||e.finish||t.flight?.fall||e.flight?.fall||Ut(t.y-e.y)>(t.flight||e.flight?1.17:2.1))return;let i=e.x-t.x,n=e.z-t.z;if(i*i+n*n>29)return;let r=mi(t.yaw),o=-Oi(t.yaw),a=mi(e.yaw),c=-Oi(e.yaw),l=999,h=0,u=1;for(let[y,A]of[[r,o],[-o,r],[a,c],[-c,a]]){let _=Ut(y*r+A*o)*t.spec.len*.478+Ut(A*r-y*o)*t.spec.width*.484,M=Ut(y*a+A*c)*e.spec.len*.478+Ut(A*a-y*c)*e.spec.width*.484,w=i*y+n*A,S=_+M-Ut(w);if(S<=0)return;S<l&&(h=y*(w<0?-1:1),u=A*(w<0?-1:1),l=S)}let f=t.spec.mass,m=e.spec.mass,d=m/(f+m);l+=.015,t.x-=h*l*d,t.z-=u*l*d,e.x+=h*l*(1-d),e.z+=u*l*(1-d);let x=mi(t.dir)*t.v-mi(e.dir)*e.v,g=-Oi(t.dir)*t.v+Oi(e.dir)*e.v,p=x*h+g*u;if(p>0){let w=function(S,E){let b=mi(S.dir)*S.v+_*E,v=-Oi(S.dir)*S.v+M*E,T=Xc(b,-v),D=Oi(T-S.dir)>0;S.v=vm(b,v)*(D?1:-1),S.dir=De(S.dir+ft(De(T-S.dir+(D?0:D2)),-.54,.54)),S.yaw=De(S.yaw+ft((_*Oi(S.yaw)+M*mi(S.yaw))*E*.007,-.12,.12)),S.rebound+=ke(.032,.002*p)},y=p*1.25,A=ft(x*u-g*h,-.14*y,.14*y),_=h*y+u*A,M=u*y-h*A;w(t,-d),w(e,1-d),jt(t.hitCd,e.hitCd)<=0&&p>1&&(t.stats.contacts++,e.stats.contacts++,this.contactCount++,this.signal("contact",t,{other:e,strength:p}),t.hitCd=e.hitCd=.29)}this.project(t,!0),this.project(e,!0),this.wall(t),this.wall(e)}line(t,e,i=0){let{roads:n,main:r}=this.course,o=t.track,a=n[o.path],c=o.s+e,l=t.plan?n[t.plan]:null;o.path&&c>a.L?(c=a.end+c-a.L,a=r,l=null):!o.path&&l&&c>=l.start&&o.s<l.start+90&&(a=l,c=c-l.start);let h=a.sample(c),u=i;if(a.id)u=ft(o.path?u:t.cutLane,-2.63,2.63);else{l&&c>l.start-140&&c<l.start&&(u=Q(u,8.55*l.side+t.cutLane,J(l.start-135,l.start,c)));for(let f of this.course.cuts)if(t.lastBranch===f.id&&c>f.end-83&&c<f.end+100){let m=t.joined??8.55*f.side+(t.exitLane??t.cutLane??0);u=Q(m,u,J(t.joinAt??f.end-9,f.end+97,c))}}return u=ft(u,-h.w+1.3,h.w-1.3),h.x-=h.tz*u,h.z+=h.tx*u,h.limit=a.limit(c),h.path=a.id,h}planWater(t,e,i,n,r){let o=t.track,a=o.s+i,c=e.wetAt(a+13)||e.wetAt(a-3)||e.wetAt(a+35);if(!c)return t.scanPath=-1,n;if(this.time>=t.scanAt||t.scanPath!==e.id){t.scanAt=this.time+.124;let h=e.id?2.38:Math.min(o.w-2.3,6.8),u=h/3,f=t.probe,m=t.spec.track,d=t.scanPath===e.id?t.waterLine:t.targetLane,x=1/0,g=n;for(let p=-3;p<=3;p++){let y=p*u;if(Math.abs(y-o.lat)>(e.id?1.68:4.4))continue;let A=0;for(let M=0;M<=4;M++){let w=a-6+M*10,S=M===0?.16:M===1?.3:M===2?.26:M===3?.18:.1;sr(c,w,y-m,f);let E=f[1]+.18*f[0];sr(c,w,y+m,f),A+=S*(E+f[1]+.18*f[0])*.5}let _=A*r.wet+.021*(y-n)**2+.029*Math.abs(y-d)+.012*Math.abs(y-o.lat);_<x&&(x=_,g=y)}t.waterLine=g,t.scanPath=e.id}let l=J(c.from-36,c.from+3,a)*(1-J(c.to-24,c.to+6,a));return Q(n,t.waterLine,l*(this.level===2?.87:.67))}coolDown(t,e){let i=jt(0,t.v),n=this.time-t.finish,r=t.track,o=this.course.roads[r.path],a=ft(9+i*.52,12,42),c=ft(t.runLane,-r.w+2.4,r.w-2.4),l=o.sample(r.s+a,c),h=De(Xc(l.x-t.x,t.z-l.z)-t.dir),u=ke(jt(2,i)*.184,1.39,t.spec.grip*1.057*(1-t.hydro)/jt(6,i)),f=ft(2*jt(4,i)*mi(h)/(a*u),-1,1),m=on(o,r.s),x=m&&r.s>m.runup&&r.s<m.lip?m.pace:ke(30,o.limit(r.s+i*.49)*.79),g=jt(x,t.lineSpeed-6.3*n),p=0;for(let _ of this.winOrder){if(_===t)continue;let M=_.total-t.total,w=Ut(_.track.lat-r.lat);if(M<=0||M>=32||w>=3.25)continue;g=ke(g,jt(10,_.v+(M-10)*.9));let S=M-(t.spec.len+_.spec.len)*.5-.48,E=jt(0,i-_.v),b=E*E/(2*jt(.13,S)),v=be((7-S)*.25),T=(b+v*(E*1.94+jt(0,2-S)*2.9+_.brake*_.spec.braking*.48))/t.spec.braking;p=jt(p,(1-J(2.14,3.25,w))*be(T))}let y=J(0,.83,n);return{gas:p>.04?0:Q(t.lineGas,be((g-i)*.18+.137),y),stop:i<2?0:jt(p,Q(t.lineBrake,ft((i-g)*.066,0,.46),y)),steer:f,freeSteer:!0}}computer(t,e,i=null){if(t.flight)return{gas:1,steer:0,freeSteer:!0};if(this.time<t.relax)return Am;if(t.finish)return this.coolDown(t,e);let n=this.config,r=jt(0,t.v),o=t.track,a=t.s,c=I2[t.spec.id],l=this.level>0;if(!o.path&&t.lastBranch){let bt=this.course.roads[t.lastBranch].end;a>bt+115?t.lastBranch=0:t.joined===void 0&&(t.joined=ft(o.lat,-9.8,9.8),t.joinAt=ke(bt,a),t.targetLane=o.lat,t.passHold=0)}if(!o.path)for(let bt of this.course.cuts){if(a>bt.start-255&&a<bt.start-131&&t.choice!==t.lap*10+bt.id){t.choice=t.lap*10+bt.id,t.cutLane=(t.track.lat>1?1:-1)*1.71;let ue=this.grid.some(C=>C!==t&&!C.finish&&C.plan===bt.id&&Ut(C.total-t.total)<14&&C.cutLane===t.cutLane),N=n.branch+c.fork+.05*(t.lap-2)-(ue?.33:0);t.plan=this.rng()<N?bt.id:0,t.forceCuts!==void 0&&(t.plan=t.forceCuts?bt.id:0)}t.plan===bt.id&&a>bt.start+94&&(t.plan=0),t.plan===bt.id&&!t.forceCuts&&a>bt.start-181&&a<bt.start-102&&this.grid.some(ue=>ue!==t&&!ue.finish&&!ue.blink&&ue.plan!==bt.id&&ue.track.path===0&&Ut(ue.total-t.total)<8.5&&ue.track.lat>o.lat+1.1&&ue.track.lat<9)&&(t.plan=0)}o.path&&(t.lastBranch!==o.path&&(t.targetLane=o.lat,t.cutLane??=o.lat>0?1.72:-1.72,t.joined=t.joinAt=t.exitLane=void 0,t.passHold=0),t.plan=o.path,t.lastBranch=o.path);let h=(i??n.pace)*t.personal,u=(t.aggression-.915)*.102,f=(i??n.corner)*(l?c.apex+u:.985)*ro(t.spec.grip/18.65),m=ft(9+r*.445,10,38),d=[.06,-3.91,3.9,-1.51,1.62][t.idx],x=o.path?3.146:ke(8.24,o.w-2.16),g=this.course.roads[o.path],p=g.get(Math.floor((o.s+m)/g.ds)).k,y=g.get(Math.floor((o.s+m+r*1.13)/g.ds)).k,A=l?ft(y*211,-2.46,2.46)*(1-J(.002,.008,Ut(p))):0,_=1-(l?.49:0)*J(.002,.008,Ut(p)),M=o.path?t.cutLane:d*_+mi(t.seed+a*.00347)*.79+ft(p*203,-3.31,3.31)-A,w=1/0,S=null,E=0,b=0,v=-x,T=x,D=1e3,U=o.lat,L=r*mi(t.dir-o.yaw),k=t.plan?this.course.roads[t.plan]:null,B=k&&!o.path&&a>k.start-178&&a<k.start+97,j=o.path&&g.L-o.s<106,V=!o.path&&(a>2605&&a<2867||a>6508&&a<6840);B&&(M=Q(M,6.94+t.cutLane*.59,J(k.start-190,k.start-71,a))),j&&(t.exitLane===void 0&&(t.exitLane=ft(o.lat,-2.33,2.33)),M=t.exitLane);for(let bt of this.grid){if(t===bt||bt.blink>0||bt.finish||bt.flight?.fall)continue;let ue=bt.x-t.x,N=bt.z-t.z;if(ue*ue+N*N>68**2||Ut(t.y-bt.y)>4.5)continue;let C=o.path===bt.track.path,G=ue*o.tx+N*o.tz,nt=-ue*o.tz+N*o.tx;if(C&&Ut(bt.track.s-o.s)<76&&(G=bt.track.s-o.s,nt=bt.track.lat-U),G<-19||Ut(nt)>16||Oi(bt.dir-t.dir)<.52)continue;let ct=bt.v*mi(bt.dir-bt.track.yaw),it=r-bt.v,Vt=ft(18+it*1.59,15,49),gt=U+nt+(C?ft(ct*.313,-1.48,1.48):0);G>0&&G<w&&Ut(nt)<3.46&&(S=bt,E=gt,w=G);let kt=Ut(nt);if(G>1.6&&kt<4.4&&G<Vt){let _t=5.69+r*.067,Yt=Ut(nt+(ct-L)*.372);(kt<2.61||Yt<2.87)&&G<_t+jt(0,it)*1.06+2.61&&(D=ke(D,jt(0,bt.v+(G-_t)*.87)))}if(B&&G>1.13&&G<24&&bt.plan===t.plan&&Ut((bt.cutLane||0)-t.cutLane)<2.8&&(D=ke(D,jt(13,bt.v+(G-9.86)*.646))),G>Vt||G<-16||kt<1.14&&Ut(G)>5.03)continue;let Lt=Ut(G)<9.48||G>0&&it>0&&G<6.67+it*1.37||G<0&&it<0&&-G<6.67-it*.84,ut=(o.path?3.22:V?4.21:3.81)*(Lt?1:.884);(nt>0&&G<13.51||nt>0&&Lt)&&(T=ke(T,gt-ut)),(nt<=0&&G<13.51||nt<=0&&Lt)&&(v=jt(v,gt+ut)),Ut(G)<15.16&&b++}if(t.passHold=jt(0,(t.passHold||0)-e),S&&w<ft(17+(r-S.v)*2.05,13,49)&&!B&&!j&&Ut(E-U)<3.34){let bt=o.path?3.22:3.956;if(t.passHold<=0){let ue=E-bt,N=E+bt,C=G=>Ut(G-U)+Ut(G-M)*.48+Ut(G-t.targetLane)*.46+5.6*Ut(G-ft(G,v,T));t.passSide=C(ue)<C(N)?-1:1,t.passHold=1.48}t.passTarget=ft(E+bt*t.passSide,-x,x),t.passHold=jt(t.passHold,.657)}t.passHold>0&&t.passTarget!==void 0&&!B&&!j?M=t.passTarget:l&&S&&!B&&!o.path&&w>19&&w<39&&Ut(p)<.003&&(M=Q(M,E,c.tow*J(19,27,w)*(1-J(33,39,w)))),l&&!B&&!t.merge&&!b&&t.passHold<=0&&w>20&&Ut(p)<.013&&(M=this.planWater(t,g,m,M,c)),b&&(M=Q(M,t.targetLane,.293),B||(M=Q(M,U,V?.74:o.path?.47:.317)));let O=on(g,o.s),W=O&&o.s>O.runup&&o.s<O.lip;if(W){let bt=J(O.lip-116,O.lip-54,o.s);M=Q(M,ft(t.targetLane,o.path?-1.25:-3,o.path?1.25:3),bt)}v<=T?M=ft(M,v,T):M=ft((v+T)*.5,-x,x),t.targetLane=ze(t.targetLane,ft(M,-x,x),b?3.47:2.03,e),j&&(t.exitLane=ze(t.exitLane,ft(t.targetLane,-2.33,2.33),4,e));let lt=this.line(t,m,t.targetLane),ot=De(Xc(lt.x-t.x,t.z-lt.z)-t.dir),Mt=2*jt(r,4)*mi(ot)/m,$t=ke(jt(2,r)*.184,1.39,t.spec.grip*1.057*(1-t.hydro)/jt(6,r)),Ft=Mt/$t;Ut(ot)>1.32&&(Ft=or(ot));let st=.991+.012*mi(a*.032+t.seed),rt=ke(t.spec.max*h,o.path&&o.path===1?53:125),mt=g,zt=(l?c.lead*20.7/t.spec.braking:.29)+(b?.066:0),yt=mt.limit(o.s+r*zt),vt=b?J(.001,.009,jt(Ut(p),Ut(y)))*(V?.079:.032):0,te=o.path===2?J(138,196,o.s)*(1-J(271,336,o.s))*.06:0;if(rt=ke(rt,yt*f*st*(1-vt-te)),t.plan&&!o.path&&a>this.course.roads[t.plan].start-180){let bt=this.course.roads[t.plan],ue=jt(0,bt.start-a);rt=ke(rt,ro((bt.limit(7)*f)**2+2*ue*14.6),ro(42**2+2*ue*15))}if(o.path){let bt=mt.L-o.s;bt<165&&(rt=ke(rt,ro((this.course.main.limit(mt.end)*f)**2+2*bt*14)))}W&&(!o.path||o.s>O.lip-112)&&(rt=jt(rt,O.pace)),rt=ke(rt,D),Ut(ot)>.57&&(rt*=.75),t.off>.2&&(rt=ke(rt,35));let F=a>this.course.L-415&&a<this.course.L-12,le=W&&o.s>O.lip-112,Bt=le&&o.s>O.lip-12||t.landing&&t.landing.age<.19,It=F?t.lap===_m?.008:.022:le&&r<O.pace?.045:c.reserve,Et=mt.limit(o.s+r*.97),qt=l&&!Bt&&!B&&r>21&&D>r+5&&w>14&&Ut(Ft)<.47&&t.pool<.37;t.willBoost=qt&&(t.willBoost?t.nitro>.018&&rt>r+3&&Et>r+3:t.nitro>It&&rt>r+(F?4:9)&&Et>r+10);let Ct=t.willBoost;return{gas:be((rt-r)*.39+(l?.39:.31)),stop:be((r-rt-.7)*.32),steer:ft(Ft,-1,1),nitro:Ct,freeSteer:!0}}checkLap(t,e,i){if(!(t.finish||t.flight)&&(t.total>=0&&(t.entered=!0),t.total>=t.lap*this.course.L)){let n=this.time-i*be((t.total-t.lap*this.course.L)/jt(1e-9,t.total-e)),r=n-t.lapStart;if(t.lapTimes.push(r),t.lapStart=n,t.lap===_m){t.finish=n,t.lineSpeed=t.v,t.lineGas=t.gas,t.lineBrake=t.brake;let o=[0,-3.65,3.65,-7.3,7.3];t.runLane=o.filter(a=>!this.winOrder.some(c=>c.runLane===a)).sort((a,c)=>Ut(a-t.track.lat)-Ut(c-t.track.lat))[0],this.winOrder.push(t),this.signal("finish",t,{time:n}),t.isPlayer&&(this.complete=!0)}else t.lap++,t.nitro=ke(1,t.nitro+.29),this.signal("lap",t,{lap:t.lap,split:r})}}tick(t=Am,e=ai){if(!this.go)return;this.frame++,this.time+=e;let i=this.grid.map(n=>n.isPlayer&&!n.finish?typeof t=="function"?t(n):t:this.computer(n,e));for(let n=0;n<this.grid.length;n++){let r=this.grid[n];r.lastTotal=r.total,this.drive(r,i[n],e)}for(let n=0;n<5;n++)for(let r=0;r<n;r++)this.collide(this.grid[r],this.grid[n]);for(let n of this.grid)this.checkLap(n,n.lastTotal,e);this.winOrder.length>1&&this.winOrder.sort((n,r)=>n.finish-r.finish||n.position-r.position),this.order.sort((n,r)=>n.finish||r.finish?(n.finish||1/0)-(r.finish||1/0):r.total-n.total);for(let n=0;n<this.order.length;n++){let r=this.order[n];r.position>n+1&&this.time>1&&r.isPlayer&&!r.finish&&(r.stats.passes+=r.position-n-1,this.time-this.firstChange>1.4&&(this.signal("pass",r,{rank:n+1}),this.firstChange=this.time)),r.position=n+1}if(this.ghost?.tick(this),this.complete&&!this.result){let n=this.player;this.result=Object.freeze({time:n.finish,position:n.position,laps:Object.freeze([...n.lapTimes]),stats:Object.freeze({...n.stats})})}}};function Mm(s){if(!s.renderer.extensions.has("WEBGL_multi_draw"))return;let t=new Map,e=s.m,i=new Set([e.solid,e.flat,e.tree,e.field,e.road,e.wall,e.stripe,e.sign]),n=o=>o.scale.x===1&&o.scale.y===1&&o.scale.z===1&&o.position.lengthSq()===0&&Math.abs(o.quaternion.w)===1;function r(o,a){let c=o.material,l=o.geometry;if(!i.has(c)||!o.isMesh||!o.visible||!n(o)||c.transparent||o.isInstancedMesh||!l.index||!l.boundingSphere||l.groups.length||o.renderOrder)return;let h=c.id*4+Number(o.castShadow)+2*Number(o.receiveShadow),u=t.get(h);u||t.set(h,u=[]),u.push({o,cell:a})}for(let o of s.scene.children)o.material===e.field&&r(o,null);for(let o of s.detail)if(!(o.animate||o.jet||!n(o.g)))for(let a of o.g.children)r(a,o);for(let o of t.values()){if(o.length<24)continue;let a=o[0].o,c=o.reduce((u,f)=>u+f.o.geometry.attributes.position.count,0),l=o.reduce((u,f)=>u+f.o.geometry.index.count,0),h=new Jo(o.length,c,l,a.material);h.sortObjects=!1,h.frustumCulled=!1,h.castShadow=a.castShadow,h.receiveShadow=a.receiveShadow,h.matrixAutoUpdate=!1,h.matrixWorldAutoUpdate=!1;for(let{o:u,cell:f}of o){let m=u.geometry,d=h.addGeometry(m),x=h.addInstance(d),g=h.getGeometryRangeAt(d),p=new je;p.setIndex(h.geometry.index);for(let[y,A]of Object.entries(h.geometry.attributes))p.setAttribute(y,A);p.setDrawRange(g.start,g.count),p.boundingSphere=m.boundingSphere,u.geometry=p,u.layers.disable(0),f&&(f.batches??=[]).push({batch:h,instance:x})}s.scene.add(h)}}function wm(s,t){if(s.g.visible!==t&&(s.g.visible=t,s.batches))for(let{batch:e,instance:i}of s.batches)e.setVisibleAt(i,t)}function bm(s){let t=s==="light",e=new ki(null,t?768:1024,t?1024:512,ui,Di);return e.mapping=t?Ks:jr,e.colorSpace=jn,e.minFilter=e.magFilter=Ye,e.generateMipmaps=!1,e.flipY=!t,e}function xf(s,t,e){let{width:i,height:n}=s.image,r=e==="light"?12:3,o=Uint16Array.from({length:256},(c,l)=>Wr.toHalfFloat((2**(l*7/255)-1)/r)),a=new Uint16Array(i*n*4);if(t){if(i!==t.width||n!==t.height)throw Error("Unexpected "+e+" resolution");let c=document.createElement("canvas");c.width=i,c.height=n;let l=c.getContext("2d",{willReadFrequently:!0});l.drawImage(t,0,0);let h=l.getImageData(0,0,i,n).data;for(let u=0;u<h.length;u+=4)a[u]=o[h[u]],a[u+1]=o[h[u+1]],a[u+2]=o[h[u+2]],a[u+3]=15360;c.width=c.height=1}else{let l=Uint16Array.from(e==="light"?[.62,.68,.79,1]:[1.18,1.58,2.16,1],Wr.toHalfFloat);a.set(l);for(let h=4;h<a.length;h*=2)a.copyWithin(h,0,h)}s.image.data=a,s.needsUpdate=!0}var ve=Math.PI*2;function Aa(s){return[s.x,s.y,s.z]}function Sm(s){return new z(...s)}var Te=(s,t)=>[s[0]+t[0],s[1]+t[1],s[2]+t[2]],_a=(s,t)=>[s[0]-t[0],s[1]-t[1],s[2]-t[2]],Fi=(s,t)=>[s[0]*t,s[1]*t,s[2]*t],zi=(s,t,e)=>s.map((i,n)=>Q(i,t[n],e)),va=(s,t)=>[s[1]*t[2]-s[2]*t[1],s[2]*t[0]-s[0]*t[2],s[0]*t[1]-s[1]*t[0]],ar=s=>Fi(s,1/(Math.hypot(...s)||1)),vf=s=>typeof s=="number"||typeof s=="string"?new Zt(s).toArray():s,Rs=[1,1,1];function Un(s,t,e=1){let i=s.length-1,n=0;for(;n<i-1&&s[n+1][0]<t;)n++;let r=s[n],o=s[n+1],a=s[Math.max(0,n-1)],c=s[Math.min(n+2,i)],l=o[0]-r[0],h=ft((t-r[0])/l,0,1),u=(o[e]-a[e])/(o[0]-a[0]),f=(c[e]-r[e])/(c[0]-r[0]);return Q(r[e],o[e],h*h*(3-2*h))+l*h*(1-h)*(u*(1-h)-f*h)}var Wt=(s,t)=>Array.from({length:s},(e,i)=>t(i/(s-1),i));function _f(s,t=20,e=!1){return new Qs(s.map(Sm),e).getPoints(t).map(Aa)}function gi(s,t,e,i=!0){let n=document.createElement("canvas");n.width=s,n.height=t;let r=n.getContext("2d");e(r,s,t);let o=new $o(n);return i&&(o.colorSpace=si),o.anisotropy=4,o}function oo(s){return gi(128,128,(t,e,i)=>{let n=t.createRadialGradient(64,64,0,64,64,64);for(let[r,o]of s)n.addColorStop(r,"rgba(255,255,255,"+o+")");t.fillStyle=n,t.fillRect(0,0,e,i)})}var yf=new Map;function Qc(s){if(typeof s!="number")return vf(s);let t=yf.get(s);return t||(t=vf(s),yf.size<1024&&yf.set(s,t)),t}function N2(s){let t=new je,e=new Float32Array(s.p),i=e.length>65535*3?new Uint32Array(s.i):new Uint16Array(s.i),n=new Float32Array(e.length),r=1/0,o=1/0,a=1/0,c=-1/0,l=-1/0,h=-1/0;for(let x=0;x<i.length;x+=3){let g=i[x]*3,p=i[x+1]*3,y=i[x+2]*3,A=e[g]-e[p],_=e[g+1]-e[p+1],M=e[g+2]-e[p+2],w=e[y]-e[p],S=e[y+1]-e[p+1],E=e[y+2]-e[p+2],b=S*M-E*_,v=E*A-w*M,T=w*_-S*A;n[g]+=b,n[g+1]+=v,n[g+2]+=T,n[p]+=b,n[p+1]+=v,n[p+2]+=T,n[y]+=b,n[y+1]+=v,n[y+2]+=T}for(let x=0;x<e.length;x+=3){let g=n[x],p=n[x+1],y=n[x+2],A=1/(Math.sqrt(g*g+p*p+y*y)||1);n[x]=g*A,n[x+1]=p*A,n[x+2]=y*A;let _=e[x],M=e[x+1],w=e[x+2];r=Math.min(r,_),c=Math.max(c,_),o=Math.min(o,M),l=Math.max(l,M),a=Math.min(a,w),h=Math.max(h,w)}let u=(r+c)*.5,f=(o+l)*.5,m=(a+h)*.5,d=0;for(let x=0;x<e.length;x+=3){let g=e[x]-u,p=e[x+1]-f,y=e[x+2]-m;d=Math.max(d,g*g+p*p+y*y)}return t.boundingSphere=new $e(new z(u,f,m),Math.sqrt(d)),t.setIndex(new Xe(i,1)),t.setAttribute("normal",new Xe(n,3)),t.setAttribute("position",new Xe(e,3)),t}var U2=[[4,5,6,7],[1,0,3,2],[5,1,2,6],[0,4,7,3],[7,6,2,3],[0,1,5,4]],ie=class{constructor(){this.groups=new Map}group(t){let e=this.groups.get(t);return e||(e={p:[],c:[],u:[],i:[]},this.groups.set(t,e)),e}grid(t,e,i,n,r=Rs,o=!1){let a=this.group(t),c=a.p.length/3,l=typeof r=="function"?null:Qc(r);for(let h=0;h<=i;h++)for(let u=0;u<=e;u++){let f=u/e,m=h/i,d=n(f,m,u,h),x=l||Qc(r(f,m,u,h));if(a.p.push(d[0],d[1],d[2]),a.c.push(x[0],x[1],x[2]),a.u.push(d[3]??f,d[4]??m),h<i&&u<e){let g=c+h*(e+1)+u,p=g+1,y=g+e+1,A=y+1;o?a.i.push(g,y,p,p,y,A):a.i.push(g,p,y,p,A,y)}}}quad(t,e,i,n,r,o=Rs,a=null,c=!1){let l=this.group(t),h=l.p.length/3,u=Qc(o);l.p.push(e[0],e[1],e[2],i[0],i[1],i[2],n[0],n[1],n[2],r[0],r[1],r[2]),u.length===4&&Array.isArray(u[0])?l.c.push(...u[0],...u[1],...u[2],...u[3]):l.c.push(u[0],u[1],u[2],u[0],u[1],u[2],u[0],u[1],u[2],u[0],u[1],u[2]),a?l.u.push(...a):l.u.push(0,0,1,0,1,1,0,1),c?l.i.push(h,h+2,h+1,h,h+3,h+2):l.i.push(h,h+1,h+2,h,h+2,h+3)}tri(t,e,i,n,r=Rs){let o=this.group(t),a=o.p.length/3,c=vf(r);o.p.push(...e,...i,...n),o.c.push(...c,...c,...c),o.u.push(0,0,1,0,.5,1),o.i.push(a,a+1,a+2)}face(t,e,i=Rs){for(let n=1;n<e.length-1;n++)this.tri(t,e[0],e[n],e[n+1],i)}box(t,e,i,n=Rs,r=0,o=0,a=0){let c,l,h;if(Array.isArray(r))[c,l,h]=r;else if(o||a){let d=new nn(o,r,a,"YXZ");[c,l,h]=[[1,0,0],[0,1,0],[0,0,1]].map(x=>Aa(Sm(x).applyEuler(d)))}else{let d=Math.cos(r),x=Math.sin(r);c=[d,0,-x],l=[0,1,0],h=[x,0,d]}c=Fi(c,i[0]*.5),l=Fi(l,i[1]*.5),h=Fi(h,i[2]*.5);let u=(d,x,g)=>[e[0]+c[0]*d+l[0]*x+h[0]*g,e[1]+c[1]*d+l[1]*x+h[1]*g,e[2]+c[2]*d+l[2]*x+h[2]*g],f=[u(-1,-1,-1),u(1,-1,-1),u(1,1,-1),u(-1,1,-1),u(-1,-1,1),u(1,-1,1),u(1,1,1),u(-1,1,1)],m=Qc(n);for(let d of U2)this.quad(t,f[d[0]],f[d[1]],f[d[2]],f[d[3]],m)}beam(t,e,i,n,r,o=Rs,a=[0,1,0]){let c=_a(i,e),l=ar(c);Math.abs(l[1])>.999&&(a=[0,0,1]);let h=ar(va(a,l)),u=va(l,h);this.box(t,zi(e,i,.5),[n,r,Math.hypot(...c)],o,[h,u,l])}tube(t,e,i,n=Rs,r=7,o=!1){let a=ar(_a(e[1],e[0])),c=ar(va(a,Math.abs(a[1])<.93?[0,1,0]:[0,0,1])),l=e.map((h,u)=>{a=ar(_a(e[Math.min(u+1,e.length-1)],e[Math.max(u-1,0)]));let f=ar(va(a,c));c=ar(va(f,a));let m=typeof i=="function"?i(u/(e.length-1)):i;return Wt(r+1,d=>Te(h,Te(Fi(c,Math.cos(d*ve)*m),Fi(f,Math.sin(d*ve)*m))))});this.grid(t,r,e.length-1,(h,u,f,m)=>l[m][f],n),o&&(this.face(t,l[0].slice(0,-1).reverse(),n),this.face(t,l.at(-1).slice(0,-1),n))}ball(t,e,i,n=Rs,r=14,o=8){this.grid(t,r,o,(a,c)=>[e[0]+i[0]*Math.sin(c*Math.PI)*Math.cos(a*ve),e[1]+i[1]*Math.cos(c*Math.PI),e[2]+i[2]*Math.sin(c*Math.PI)*Math.sin(a*ve)],n)}flush(t,e=!0,i=e){let n=[];for(let[r,o]of this.groups){if(!o.i.length)continue;let a=N2(o);r.vertexColors&&a.setAttribute("color",new He(o.c,3)),a.setAttribute("uv",new He(o.u,2));let c=new ae(a,r);c.castShadow=e&&!r.transparent&&(!r.isMeshBasicMaterial||r.alphaTest>.1),c.receiveShadow=i&&!r.isMeshBasicMaterial,n.push(c),t.add(c)}return this.groups.clear(),n}},he=(s,t=.5,e=0,i={})=>new ws({color:s,roughness:t,metalness:e,vertexColors:!0,side:Ce,...i}),xi=(s,t={})=>new fn({color:s,vertexColors:!0,side:Ce,toneMapped:!1,...t});async function Tm(s,t=26e3,e="auto"){let i=new Image;i.decoding="async",i.fetchPriority=e;let n;try{return await Promise.race([new Promise((r,o)=>{i.onerror=()=>o(Error("Image download failed")),i.onload=()=>{i.decode?i.decode().then(()=>r(i),()=>i.naturalWidth?r(i):o(Error("Image decode failed"))):r(i)},i.src=s}),new Promise((r,o)=>{n=setTimeout(()=>o(Error("Image timeout")),t)})])}finally{clearTimeout(n),i.onload=i.onerror=null,i.complete||i.removeAttribute("src")}}function k2(s){let t=document.createElement("canvas");t.width=t.height=2;let e=t.getContext("2d");return["trees","crowd"].includes(s)||(e.fillStyle={normal:"#8080ff",grass:"#818454",asphalt:"#828083",range:"#868f9a"}[s]||"#b6a793",e.fillRect(0,0,2,2)),t}function Em(s,t,e,i){let n=Object.entries(s),r={},o=0,a=n.map(async([l,h])=>{let u=l==="light"||l==="sky",f=r[l]=u?bm(l):new vi;u||(["normal","ocean"].includes(l)||(f.colorSpace=si),f.wrapS=f.wrapT=ii,f.anisotropy=l==="asphalt"||l==="normal"?[4,8,8][t]:[2,4,4][t]);let m;try{try{m=await Tm(h,15e3,u?"high":"auto")}catch(d){if(h.startsWith("data:"))throw d;await new Promise(p=>setTimeout(p,150));let x=d.message==="Image timeout",g=x&&i?.[l]!==h&&i?.[l]||h;m=await Tm(g===h&&x?h+"?retry=1":g,x?10850:15e3,"high")}u?xf(f,m,l):(f.image=m,f.needsUpdate=!0)}catch(d){console.warn("Using texture fallback",l,d.message),u?xf(f,null,l):(f.image=k2(l),f.needsUpdate=!0)}return e?.(++o/n.length),f});function c(l){let h=performance.now(),u=Promise.resolve();return Promise.all(a.map(f=>f.then(m=>(u=u.then(async()=>{l.initTexture(m),performance.now()-h>35&&(await new Promise(requestAnimationFrame),h=performance.now())}),u))))}return{art:r,ready:Promise.all(a),upload:c}}function Cm(s){let t=he(10133673,.626,.08,{map:s.asphalt,normalMap:s.normal,normalScale:new Kt(.24,.24),envMapIntensity:.28});t.onBeforeCompile=T=>{T.fragmentShader=T.fragmentShader.replace("#include <map_fragment>",`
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
   `)};let e=he(14403507,.85,.025,{map:s.asphalt,normalMap:s.normal,normalScale:new Kt(.47,.47)}),i=he(14868184,.93,.01,{map:s.rock,envMapIntensity:.17}),n=he(16777215,1,0,{map:s.grass,envMapIntensity:.14});n.onBeforeCompile=T=>{T.uniforms.cliffs={value:s.cliff},T.uniforms.rocks={value:s.rock},T.vertexShader=`varying vec3 land;varying vec3 rise;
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
   `)};let r=he(16777215,.86,.04,{map:s.cliff,envMapIntensity:.18}),o=he(16250871,.86,.05,{map:s.concrete,envMapIntensity:.32}),a=he(16777215,.61,.23,{envMapIntensity:.34}),c=xi(16777215),l=he(16777215,.75,0,{polygonOffset:!0,polygonOffsetFactor:-1.4,polygonOffsetUnits:-1.5,envMapIntensity:.45}),h=xi(16777215,{map:s.trees,alphaTest:.385}),u=xi(16777215,{map:s.crowd,alphaTest:.43}),f=oo([[0,1],[.08,.75],[.24,.354],[.48,.077],[1,0]]),m=he(16775147,.87,.01,{map:s.asphalt}),d=he(16777215,.169,.46,{envMapIntensity:1.38}),x=O2(),g=he(11189985,.29,.476,{map:x,envMapIntensity:.852}),p={value:0},y=(T,D)=>{T.customProgramCacheKey=()=>D,T.onBeforeCompile=U=>{U.uniforms.worldClock=p;let L=D==="trees"?`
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
       `;U.vertexShader=`uniform float worldClock;
`+U.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
`+L)}};y(h,"trees"),y(u,"crowd");let A=xi(854810,{map:oo([[0,1],[.58,.717],[1,0]]),transparent:!0,depthWrite:!1,opacity:.57}),_=gi(128,128,(T,D,U)=>{T.lineWidth=4,T.strokeStyle="#9aa6ab";for(let L=-4;L<=8;L++)T.beginPath(),T.moveTo(D*L/4,0),T.lineTo(D*L/4+D,U),T.stroke(),T.beginPath(),T.moveTo(D*L/4,U),T.lineTo(D*L/4+D,0),T.stroke()});_.wrapS=_.wrapT=ii;let M=he(6909292,.47,.25,{map:_,alphaTest:.34}),w=z2(),S=xi(16777215,{map:w.map}),E=S.clone();y(E,"pennants");let b=F2(),v=he(16184041,.8,.02,{map:b,envMapIntensity:.24});return{range:s.range,facade:g,time:p,pennant:E,road:t,sand:e,stone:i,field:n,cliff:r,wall:o,solid:a,flat:c,stripe:l,tree:h,crowd:u,glow:f,shade:m,glass:d,shadow:A,wire:M,sign:S,atlas:w,house:v}}function O2(){let s=Ue(1549),t=gi(1024,768,(e,i,n)=>{e.fillStyle="#152b38",e.fillRect(0,0,i,n);for(let r=0;r<4;r++)for(let o=0;o<6;o++){let a=o*i/6,c=r*n/4,l=i/6-5,h=n/4-5,u=s()<.17,f=e.createLinearGradient(a,c,a+l*.22,c+h);f.addColorStop(0,u?"#57493b":"#1b303e"),f.addColorStop(.45,u?"#b68f60":"#75a0b0"),f.addColorStop(.71,u?"#c9b085":"#526877"),f.addColorStop(1,"#182736"),e.fillStyle=f,e.fillRect(a,c,l,h);let m=s()*.74;if(e.fillStyle="rgba(224,215,190,"+(.12+s()*.36)+")",e.fillRect(a,c,m*l,h),e.fillStyle="#253d48",e.fillRect(a+l*.474,c,4,h),s()<.393){e.fillStyle="rgba(178,169,148,.54)",e.fillRect(a,c,l,h*.3),e.fillStyle="rgba(222,226,211,.52)";for(let d=0;d<7;d++)e.fillRect(a,c+d*7,l,2)}e.fillStyle="rgba(0,6,19,.447)",e.fillRect(a,c,l,h*.083),e.fillStyle="rgba(177,214,218,.24)",e.fillRect(a,c+h*.674,l,h*.315),e.fillStyle="#acc2c4",e.fillRect(a,c+h*.674,l,3),e.fillStyle="#465557",e.fillRect(a,c+h*.692,l,3)}});return t.wrapS=t.wrapT=ii,t}function F2(){let s=Ue(9917+Math.imul(45e4,1831565813)),t=gi(1024,1024,(e,i,n)=>{let r=document.createElement("canvas");r.width=r.height=256;let o=r.getContext("2d");o.fillStyle="#f9eddc",o.fillRect(0,0,256,256);let a=Ue(981);for(let c=0;c<5625;c++)o.fillStyle="rgba(70,57,35,"+a()*.071+")",o.fillRect(a()*256,a()*256,a()*6,a()*8);e.fillStyle=e.createPattern(r,"repeat"),e.fillRect(0,0,i,n);for(let c=0;c<4;c++)for(let l=0;l<4;l++){e.save(),e.translate(l*256,c*256);let h=["#56716b","#565c5a","#475858","#3c5955"][c];e.fillStyle="#d2c2ac",e.fillRect(70,30,118,176),e.fillStyle="#fff7ec",e.fillRect(68,31,116,165);let u=e.createLinearGradient(0,32,0,204);u.addColorStop(0,"#162427"),u.addColorStop(1,["#5d6c70","#a9947d","#485663","#263637"][Math.floor(s()*4)]),e.fillStyle=u,e.fillRect(79,43,94,148),e.fillStyle="#988c7c",e.fillRect(122,41,6,160),e.fillRect(78,93,100,6),s()<.29&&(e.fillStyle="rgba(244,230,207,.61)",e.fillRect(80,44,22+s()*12,142));let f=s()<.165;for(let m of f?[74,126]:[18,183]){e.fillStyle="rgba(52,44,28,.23)",e.fillRect(m+6,43,56,160),e.fillStyle=h,e.fillRect(m,36,51,158),e.fillStyle="rgba(9,25,23,.42)";for(let d=0;d<24;d++)e.fillRect(m+4,46+d*5.8,41,2)}if(e.fillStyle="#9c8d77",e.fillRect(59,195,136,13),e.fillStyle="#fbf2e1",e.fillRect(57,191,140,9),e.fillStyle="rgba(92,68,41,.15)",e.fillRect(0,231,256,7),s()<.37){e.fillStyle="#764d37",e.fillRect(73,174,111,19);for(let m=0;m<60;m++)e.fillStyle=s()<.16?"#c33644":"#41532a",e.beginPath(),e.arc(70+s()*110,152+s()*26,3+s()*9,0,6.29),e.fill()}e.restore()}});return t.wrapS=t.wrapT=ii,t}function z2(){let s="#f6f7ee",t="#d8ff32",e="#101721",i="#fa4b20",n="#2c6ffd",r={},o=gi(2048,2048,(c,l,h)=>{let u=(g,p,y,A,_,M,w)=>{r[g]=[p/l,(h-y-_)/h,A/l,_/h],c.save(),c.translate(p,y),c.beginPath(),c.rect(0,0,A,_),c.clip(),c.fillStyle=M,c.fillRect(0,0,A,_),w(A,_),c.restore()},f=(g,p,y,A,_,M,w=900,S=.16,E="center",b="Barlow Condensed")=>{c.save(),c.translate(p,y),c.transform(1,0,-S,1,0,0),c.textBaseline="middle",c.textAlign=E,c.fillStyle=_,c.font=w+" "+A+'px "'+b+'",Arial,sans-serif',c.fillText(g,0,0,M),c.restore()},m=(g,p,y,A,_)=>{c.fillStyle=_,c.beginPath();for(let[M,w]of[[0,0],[.485,0],[1,.5],[.485,1],[0,1],[.5,.5]])c.lineTo(g+M*y,p+w*A);c.closePath(),c.fill()};function d(g,p,y,A,_,M){c.save(),c.translate(g,p),c.transform(1,0,-.265,1,0,0);for(let w=0;w<3;w++)c.fillStyle=w<2?M:_,c.fillRect(-y*.445+w*y*.036,-A*.306,y*.028,A*.612);c.restore(),f("BREAKWATER",g+y*.058,p,A*.915,_,y*.761,900,.218)}u("start",0,0,2048,256,e,(g,p)=>{for(let y=0;y<8;y++)for(let A=-1;A<6;A++)c.fillStyle=(y+A)%2?"#232e38":"#1a222c",c.fillRect(A*61-y*12,y*32,61,32),c.fillRect(g-311+A*61-y*12,y*32,61,32);d(g/2,p/2,1376,218,s,t)}),u("brand",0,256,1024,224,t,(g,p)=>d(g*.5,p*.51,g*.92,p*.89,e,s)),u("track",1024,256,1024,224,e,(g,p)=>{f("PORTO LUME",512,98,162,s,884,900,.185),c.fillStyle=i,c.fillRect(68,179,888,9)}),u("stratos",0,480,768,150,i,(g,p)=>{f("STRATOS",400,78,136,s,533);for(let y=0;y<3;y++)m(27+y*36,31,58,89,e)}),u("volta",768,480,768,150,"#2545d5",()=>f("V O L T A",374,78,101,s,644,800,.09,"center","Barlow")),u("arrow",1536,480,256,224,e,()=>m(30,19,194,184,t)),u("arrow2",1792,480,256,224,i,()=>m(30,19,194,184,s)),u("cut",0,630,768,172,"#07d2bb",()=>{m(24,23,107,126,e),f("SHORTCUT",421,89,130,e,517,900,.08)}),u("line",768,630,768,172,e,()=>{f("APEX   /   MOTOR OIL",387,88,105,t,665,800,.16)});for(let g=0;g<3;g++)u("d"+g,1536,704+g*133,250,133,s,()=>f(String((g+1)*50),125,64,124,e,211,800,0));u("check",1792,704,256,256,s,()=>{c.fillStyle=e;for(let g=0;g<8;g++)for(let p=0;p<8;p++)(p+g)%2&&c.fillRect(p*32,g*32,32,32)});for(let g=0;g<3;g++)u("flag"+g,g*224,802,224,1140,[t,i,e][g],(p,y)=>{c.save(),c.translate(p*.53,y*.52),c.rotate(-Math.PI*.5),g===2?f("PORTO LUME",0,0,143,s,927,900,0):d(0,0,y*.919,p*.82,e,s),c.restore()});let x=["SERPENT PASS","ALTO RIDGE","GALLERIA","MARINA VISTA","EAST GARDENS","SOL VIADUCT","PORTO LUME"];for(let g=0;g<x.length;g++)u("district"+g,672,804+172*g,860,172,e,(p,y)=>{c.fillStyle=t,c.fillRect(0,0,147,y),f("0"+(g+1),72,86,97,e,120,900,.01),f(x[g],494,87,114,s,615,800,.15)});for(let g=0;g<5;g++)u("grid"+g,1536,1110+g*181,240,181,e,(p,y)=>f("0"+(g+1),121,93,156,s,201,900,0));u("wet",1780,1110,268,124,"#087ccb",(g,p)=>{c.fillStyle=e,c.fillRect(5,5,g-10,p-10),c.strokeStyle="#5ddaff",c.lineWidth=7;for(let y=0;y<3;y++){c.beginPath();for(let A=0;A<=80;A++)c.lineTo(15+A,42+y*21+5*Math.sin(A*.128));c.stroke()}f("WET",177,60,93,s,130,900,.09)}),u("switch",1780,1240,268,124,"#ff9531",(g,p)=>{c.fillStyle=e,c.fillRect(5,5,g-10,p-10),c.strokeStyle="#ffad3b",c.lineWidth=10,c.beginPath(),c.moveTo(43,104),c.bezierCurveTo(114,68,1,62,56,28),c.stroke(),c.beginPath(),c.moveTo(29,27),c.lineTo(59,22),c.lineTo(65,48),c.stroke(),f("ESSES",168,59,81,s,140,900,.08)})});o.anisotropy=8;function a(c,l=!1,h=1){let[u,f,m,d]=r[c],x=.0017,g=u+x,p=u+m-x;return l&&([g,p]=[p,g]),[g,f+x,p,f+x,p,f+d-x,g,f+d-x]}return{map:o,uv:a}}var{sin:bf,cos:Rm,max:B2,min:Af,abs:Mf,PI:V2,sqrt:t3,floor:Zc,ceil:e3}=Math,ht=(s,t,e=0,i=0)=>[s.x-s.tz*t+s.tx*i,s.y+s.bank*t+e+s.grade*i,s.z+s.tx*t+s.tz*i],Im=s=>[[-s.tz,s.bank,s.tx],[s.bank*s.tz-s.grade*s.tx,1,-s.bank*s.tx-s.grade*s.tz],[-s.tx,-s.grade,-s.tz]],Ot=(s,t,e,i,n,r,o,a,c,l=16777215)=>s.box(t,ht(e,i,n,r),[o,a,c],l,Im(e));function Dm(s,t,e,i,n,r,o,a,c=null){s.quad(t,ht(e,n,o),ht(e,r,o),ht(i,r,o),ht(i,n,o),a,c)}function Ai(s,t,e,i,n,r,o,a,c,l,h=16777215,u=null){s.quad(t,ht(e,n,c),ht(e,r,l),ht(i,a,l),ht(i,o,c),h,u)}function ao(s,t,e,i,n,r,o,a,c,l=0,h=!1){let u=Rm(l)*a*.5,f=bf(l)*a*.5,m=(d,x)=>ht(i,n+d*u,r+x*c*.5,o+d*f);s.quad(t.sign,m(-1,-1),m(1,-1),m(1,1),m(-1,1),16777215,t.atlas.uv(e,h))}function Is(s,t,e,i,n,r,o,a,c,l=0,h=!1,u=!0){let f=bf(l),m=Rm(l),d=(p,y,A)=>ht(i,n+m*p-f*A,r+y,o+f*p+m*A),x=Im(i),g=[Te(Fi(x[0],m),Fi(x[2],-f)),x[1],Te(Fi(x[2],m),Fi(x[0],f))];if(s.box(t.solid,d(0,0,.077),[a+.075,c+.07,.12],2700087,g),u)for(let p of[-1,1])s.beam(t.solid,d(p*a*.324,-r-.29,.18),d(p*a*.324,.32*c,.18),.129,.129,7567739);ao(s,t,e,i,n,r,o,a,c,l,h)}function wf(s,t,e,i,n=0){let[r,,o]=ht(e,i*e.wall);return!t.open(s,e.s,i,r,o,n)}var Sf=(s,t)=>s>t-481||s<303;function Lm(s,t,e){let i=Ue(323);for(let n of t.roads){let{ds:r,L:o,loop:a,id:c}=n,l=u=>c?n.base(u.s):u.s,h=104;for(let u=0;u<n.N;u+=h){let f=Af(u+h,n.N),m=u*r,d=f*r,x=n.sample((m+d)*.5),g=new ie,p=new ie,y=new ie,A=new ie,_=c?10:20,M=n.wetZones.find(b=>b.to>m&&b.from<d),w=s.roadWater.surface(M,c===1?e.sand:e.road),S=n.gaps?.find(b=>m<b.end&&d>b.lip),E=S&&m<S.end&&d>S.lip?[[u,Af(f,S.first)],[B2(u,S.last),f]]:[[u,f]];for(let[b,v]of E)v>b&&g.grid(w,_,v-b,(T,D,U,L)=>{let k=n.list[b+L],B=(2*T-1)*(k.w+.09);return[...ht(k,B,0),B/7.8,k.s/7.8]},(T,D,U,L)=>{let k=n.list[b+L],B=l(k),j=ft(k.k*156,-3.3,3.3),V=(2*T-1)*(k.w+.09),O=V-j,W=c===2?.73:!c&&t.inside(B,"tunnel")?.421:1,lt=1-.19*Math.exp(-((Mf(O)-1.2)**2)/1.78)-.06*Math.exp(-(O**2)/18),ot=(.907+i()*.04)*W*lt*(.867+.133*J(1,.85,Mf(2*T-1)));return[ot,ot,ot]});for(let b=u;b<f;b++){if(S&&b>=S.first&&b<S.last)continue;let v=n.list[b],T=n.list[b+1],D=(b+.5)*r,U=l(v),L=!c&&Sf(U,t.L),k=!c&&(t.inside(U,"bridge")||t.inside(U,"viaduct"))||c===2||c===3||n.gaps?.some(O=>O.custom&&D>O.lip-80&&D<O.end+84),B=!c&&t.inside(U,"tunnel"),j=Mf(v.k)>.0042,V=L&&Af(U,t.L-U)<109;if(!c&&b%7<2&&!V){Dm(p,e.stripe,v,T,-.077,.077,.011,14078920);for(let O of[-5.35,5.35])Dm(p,e.stripe,v,T,O-.048,O+.048,.011,11710628)}for(let O of[-1,1]){let W=v.w*O,lt=T.w*O,ot=v.wall*O,Mt=T.wall*O,$t=!wf(n,t,v,O,1.22),Ft=Zc(b/2)%2?14959650:15855588,st=3272906,rt=12104616,mt=j&&!L&&!k&&!c&&!B;if($t)(c&&O===1||!c&&b%3===0)&&Ai(p,e.stripe,v,T,W-O*.26,W-O*.12,lt-O*.26,lt-O*.12,.012,.012,c?st:12381153);else{Ai(p,e.stripe,v,T,W-O*.36,W-O*.19,lt-O*.36,lt-O*.19,.01,.01,c?st:15723744),c||Ai(p,e.stripe,v,T,W-O*.474,W-O*.452,lt-O*.474,lt-O*.452,.009,.009,11709088);let vt=mt?1.06:c?.282:.423,te=mt?.072:.015;Ai(p,e.solid,v,T,W,W+O*.213,lt,lt+O*.213,.002,te,mt?Ft:8947840),Ai(p,e.solid,v,T,W+O*.213,W+O*vt,lt+O*.213,lt+O*vt,te,te,mt?Ft:c?st:11578276),Ai(p,e.solid,v,T,W+O*vt,W+O*(vt+.1),lt+O*vt,lt+O*(vt+.1),te,-.01,mt?Ft:6777187),(L||k||mt)&&Ai(p,e.stripe,v,T,W+O*(vt+.13),W+O*(vt+.32),lt+O*(vt+.13),lt+O*(vt+.32),.005,.005,L?14219830:15786948)}if(Ai(g,c?e.sand:e.road,v,T,W+O*.021,ot+.37*O,lt+O*.021,Mt+.37*O,-.024,-.024,$t?16182759:L||k?12763321:mt?11840935:14535354,[0,D/6,.5,D/6,.5,(D+r)/6,0,(D+r)/6]),$t)continue;if(L||B||k||c||U>6367||U>3700&&U<4432){let vt=k?.588:B?.91:1.044;if(Ai(y,e.wall,v,T,ot,ot+.18*O,Mt,Mt+.18*O,-.108,vt,rt,[D/5,0,D/5,.46,(D+r)/5,.46,(D+r)/5,0]),Ai(y,e.solid,v,T,ot+.18*O,ot+.614*O,Mt+.18*O,Mt+.614*O,vt,vt,15131871),Ai(y,e.solid,v,T,ot+.614*O,ot+.59*O,Mt+.614*O,Mt+.59*O,vt,-.33,7763057),Ai(y,e.solid,v,T,ot+.037*O,ot+.041*O,Mt+.037*O,Mt+.041*O,.26,.306,L?2238767:c?1749912:14651426),k&&(Ai(y,e.solid,v,T,ot+.25*O,ot+.25*O,Mt+.25*O,Mt+.25*O,.963,1.058,8952218),b%2===0&&Ot(y,e.solid,v,ot+.273*O,.817,0,.142,.51,.15,9674658)),(L||U>6485)&&Zc(b/5)%5!==0&&Zc(b/5)*5+5<=n.N){let te=["brand","track","stratos","volta","line"][Zc(b/25)%5],F=b%5,le=e.atlas.uv(te,O>0),Bt=(le[2]-le[0])/5,It=le[1],Et=le[5],qt=le[0]+Bt*F,Ct=qt+Bt;Ai(A,e.sign,v,T,ot+.008*O,ot+.12*O,Mt+.008*O,Mt+.12*O,.109,.948,15987700,[qt,It,qt,Et,Ct,Et,Ct,It])}}else{for(let[vt,te,F,le,Bt]of[[.337,.456,7567224,.096,.015],[.455,.537,9673371,.015,.095],[.534,.648,9211017,.095,.016],[.646,.748,12568001,.016,.087]])Ai(y,e.solid,v,T,ot+le*O,ot+Bt*O,Mt+le*O,Mt+Bt*O,vt,te,F);b%3===0&&(Ot(y,e.solid,v,ot+.187*O,.267,0,.15,1.12,.115,6712431),b%9===0&&Ot(y,e.flat,v,ot+.147*O,.829,0,.111,.092,.09,O>0?16772064:16736307))}let yt=O*.592;Ai(y,e.wall,v,T,ot+yt,ot+yt,Mt+yt,Mt+yt,-.024,k?-1.786:-1.34,9603192,[D/5,.32,D/5,0,(D+r)/5,0,(D+r)/5,.32])}k&&Ai(y,e.solid,v,T,-v.wall-.55,v.wall+.55,-T.wall-.55,T.wall+.55,-1.754,-1.754,9277838)}for(let b of n.peaks)if(!(b.s<m-168||b.s>d+70)){for(let v=0;v<7;v++){let T=b.s+(v-3)*15;if(T<m||T>=d||b.v>53&&v%2===0||S?.voidAt(T,2))continue;let D=n.sample(T),U=-b.sign;if(!wf(n,t,D,U,2))continue;let L=D.wall+.78;Is(A,e,b.k*U<-.012?"arrow2":"arrow",D,U*L,1.82,0,1.84,1.46,.88*U,b.sign<0)}if(b.v<44&&!c)for(let v=1;v<=3;v++){let T=b.s-53*v-36;if(T<m||T>=d||S?.voidAt(T,2))continue;let D=n.sample(T),U=-b.sign;wf(n,t,D,U,2)&&Is(A,e,"d"+(v-1),D,U*(D.wall+.687),1.934,0,2.25,1.19,.417*U)}}for(let b of n.peaks)if(!(b.s<m||b.s>=d||b.v>47))for(let v=0;v<7;v++){let T=b.s-36-i()*72,D=i()*6-3,U=i()*52+11;if(!n.gaps?.some(L=>T<L.end&&T+U>L.lip)&&!n.wetZones.some(L=>T<L.to&&T+U>L.from))for(let L of[-1,1])p.grid(e.stripe,1,10,(k,B)=>{let j=n.sample(T+B*U);return ht(j,D+L*.848+b.sign*B*B*.757+.169*k,.01)},(k,B)=>{let j=.052-.019*bf(B*V2);return[j,j,j*1.04]})}s.addChunk(x,g,p,y,A)}}}var Pm="BgMGAwQDAwMDAwQDBAMEAwUDBAMEAwQDBAMEAwQDBAMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAgMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAgMCAwIDAwMDAwIDAgMDAwMDAgMCAwIDAwMCAwMDAgMCAwIDAgMCAwIDAgMCAwIDAgMDAwIDAgMCAwIDAgMDAwIDAgMCAwIDAwMDAwMDAwMDAwMDAwMDAwQDAwMDAwQDBAMEAwQDBAMEAwUDBQMEAwUDBQMEAwQDBQMFAwUDBAMEAwUDBQMFAwYDBgMFAwUDBgMGAwYDBgMGAwcDBgMGAwcDBwMIAwcDBwMIAwcDBwMHAwgDCAMIAwkDCAMIAwgDCQMIAwgDCAMIAwkDCQMJAwkDCQMJAwkDCQMJAwoDCQMKAwkDCQMKAwoDCgMKAwoDCgMKAwoDCgMKAwoDCgMKAwoDCwMKAwoDCwMLAwsDCgMKAwsDCwMKAwsDCwMKAwoDCwMLAwsDDAMLAwsDDAMLAwoDCgMLAwsDCwMLAwwDCwMMAwsDDAMMAwwDDAMMAwwDDAMMAwwDDAMMAw0DDQMNAw4DDQMNAw0DDgMOAw0DDgMOAw0DDQMOAw8DDgMOAw4DDwMPAw4DDgMPAxADDwMQAxADEAMQAxEDEQMRAxEDEgMSAxMDFAMUAxQDEwMTAxUDFQMWAxUDFQMVAxYDFgMWAxYDGAMUAxgDFgMUAxUDFwMYAxYDFwMYAxcDGAMaAxoDGQMaAx0DGQMZAxkDGAMZAxoDGwMbAxsDGwMcAxwDHQMcAxwDHQMeAx4DHwMfAx8DHgMfAyADHwMgAyEDIgMiAyMDIwMkAyUDJAMmAygDKAMpAycDKAMqAykDKgMqAysDKgMrAywDLAMsAywDKwMrAysDLAMsAywDLAMtAy0DLQMuAy8DLwMwAzADMQMyAzQDNAMyAzIDNAM2AzYDNQM2AzcDNgM1AzUDNgM3AzcDNgM2AzgDOQM6AzoDOgM6AzsDOgM7AzwDPQM/Az8DPwM+Az0DPwM+Az0DPwNAA0ADQQNBA0IDQANBA0IDQwNDA0MDRANEA0MDQwNEA0UDRgNGA0gDSgNIA0cDRwNUA1QDVANUA1MDUwNSA1MDTgNPA08DTgNPA1EDUQNPA1IDUQNSA1MDUgNUA1MDVANUA1UDVgNUA1IDVANVA1gDWANYA1oDWgNaA1oDXQNaA14DXQNbA1oDWgNcA2ADYANfA18DYANcA1wDXANeA2ADZQNoA2gDaQNmA2UDZQNmA2UDZQNmA2YDZwNlA2YDZwNsA2YDZANjA2gDaANoA2UDZANlA2YDZwNmA2YDZwNnA2YDZANmA2YDZgNjA2ADYANiA2MDYQNjA2MDYQNjA2IDYQNgA2ADYQNiA2ADXQNZA1kDWwNcA1oDWwNcA1sDWwNbA1wDWwNbA1wDXANcA1sDXANdA1wDWwNcA14DXwNfA2ADXgNeA2ADYANgA18DXQNcA1sDXQNeA2ADYANeA14DXgNdA10DXwNfA14DYQNgA10DXANbA1wDXgNeA18DXwNcA1wDYANfA2ADYANfA14DXgNdA10DYANhA2ADXgNhA14DXgNfA18DXwNeA18DXgNgA2EDYANgA18DYwNpA2YDaANmA2YDYQNkA2YDZgNkA2MDYwNhA2EDYwNgA2MDYwNiA2IDZANnA2QDZgNiA2MDaANoA2gDaANnA2gDaQNrA2sDaQNpA2oDagNsA2wDbQNrA20DcANtA24DbwNuA24DbwNvA24DcgNvA3ADcgNyA24DcgNwA3IDcgN0A3MDcwNzA3EDdAN2A3QDcQN0A3QDcgN0A3IDcQNyA3IDcgNyA3IDcgNyA3MDcwNzA3MDdAN0A3QDdQN1A3UDdQN0A3UDdQN1A3UDdQN1A3UDdQN1A3UDdQN1A3YDdgN2A3YDdgN2A3YDdgN2A3YDdwN3A3gDeAN4A3gDeQN5A3kDegN6A3oDewN7A3sDewN7A3sDewN7A3sDewN7A3sDewN7A3sDewN7A3sDewN7A3sDewN7A3sDewN7A3sDewN8A3wDfAN8A30DfQN9A30DfQN9A34DfgN+A34DfgN+A38DfwN/A38DfwOAA4EDgAOBA4EDgQOBA4EDgQOBA4EDgQOBA4IDggOCA4IDggODA4MDgwOEA4QDhQOFA4UDhQOGA4YDhgOGA4YDhgOGA4YDhwOGA4YDhgOHA4cDiAOHA4gDiAOJA4kDiQOKA4oDigOIA4oDigOLA4sDiwOKA4kDiQOLA4sDigOLA4sDjAOLA4oDgwOEA4MDgwOEA4QDhAOFA4UDhQOJA4kDiAOIA5EDiwOLA4sDiwOLA4gDiwOLA4sDiwOPA4gDjQOJA4gDiAOKA4oDiQOJA4gDiAOIA4kDiAOJA4sDiwOMA4sDiwOLA4wDjAONA40DjQONA40DjQOOA44DjwORA5EDkQOSA5IDkgOSA5EDkgOTA5EDkQORA5EDkQORA5EDkQOSA5EDkgOSA5EDkgOSA5IDkgOSA5IDkgOTA5MDkwOUA5QDlAOUA5QDlAOUA5QDlQOWA5YDlgOVA5UDlQOVA5UDlQOWA5UDlgOWA5cDlwOYA5gDlwOXA5cDmAOYA5cDmAOdA5gDlwOXA5cDlwOXA5cDlwOXA5cDlwOYA5gDmQOZA5sDmgObA6ADogOfA54DngOeA58DoAOgA6IDogOkA6QDogOiA6IDogOjA6QDpAOkA6QDpgOmA6UDpgOmA6YDpwOnA6cDqAOoA6gDqAOpA6gDqQOpA6kDqQOpA6kDqQOpA6kDqQOpA6kDqQOqA6oDqgOqA6oDqwOsA64DrwOvA7ADsQOyA7IDtQO1A7UDtgO3A7YDtwO3A7gDuAO3A7cDuAO4A7kDuQO5A7oDugO6A7sDuwO8A70DvQO9A74DvgO+A74DvwO/A8ADwAPAA8EDwgPEA8UDxgPGA8cDxwPJA8oDygPLA8wDzAPOA84DzwPQA9AD0gPSA9ID0wPTA9UD1QPXA9cD2APYA9kD2QPXA8wDygPHA8kDyAPHA8cDxgPJA8YDywPLA8oDzQPLA8sDywPKA8oDyQPJA8gDxwPHA8YDxgPFA8UDxQPFA8QDxAPEA8MDwwPDA8MDwgPCA8EDwQPBA8IDwgPCA8IDwQPAA8ADvwO+A74DvQO9A7wDvAO9A7sDuwO7A7sDuAO3A7YDtgO1A7UDtAO0A7QDswOzA7MDswOyA7EDsQOwA7ADrwOvA68DrgOuA64DrgOtA60DrQOtA60DrAOrA6sDqwOrA6sDqwOrA6oDqgOuA6wDrQOtA6wDrAOrA6sDqgOrA6oDqgOqA6oDqgOqA6oDqgOrA6oDqgOqA6oDqwOpA6kDqQOoA6gDqAOnA6cDpwOmA6YDpgOlA6UDpQOlA6UDpQOlA6QDpAOkA6cDpwOkA6QDpAOkA6MDowOiA6IDoQOhA6EDoAOgA58DngOdA50DnQOcA5sDmgOaA5kDmQOZA5kDmgOZA5kDmQOYA5gDmAOXA5cDlgOWA5UDlQOVA5UDlAOTA5IDkgORA5ADjwOOA40DiwOLA4oDigOJA4kDiAOIA4YDhgOFA4UDhQOFA4UDhQOEA4QDhQOEA4QDgwODA4MDgwODA4MDggOCA4IDggOCA4IDgQOBA4ADfwN/A38DfgN+A34DfgN/A38DfwN+A34DfgN+A3wDfAN8A3wDewN6A3kDeQN5A3kDeQN5A3kDeQN5A3kDeQN5A3kDeQN5A3kDeQN5A3kDeAN4A3gDeAN3A3cDdwN2A3YDdgN2A3YDdQN1A3YDdQN1A3YDdgN2A3YDdgN2A3UDdgN2A3UDdANzA3IDcQNvA28DbQNtA20DagNqA2oDaANoA2UDZgNkA2MDYgNhA2ADXwNeA14DXANbA1oDWQNZA1gDVwNXA1UDVANTA1EDTwNPA04DTANIA0UDRANAAz8DNgM1AzQDMwMyAzEDMAMuAy4DLAMsAyoDKQMpAycDJgMlAyQDJAMjAyMDIQMgAx8DHgMfAx0DHAMcAxwDHAMaAxkDGAMYAxkDFwMXAxcDFgMVAxUDFAMUAxQDFAMVAxUDEwMTAxMDEwMSAxIDEgMSAxEDEQMRAxEDEAMQAw8DDwMPAw8DDwMQAxADDwMPAw0DDgMOAw4DDgMPAw8DDwMPAw8DDwMPAw8DDgMOAw4DDgMOAw0DDgMOAw0DDQMNAwwDDQMMAwwDDQMNAwwDDAMMAwoDCgMLAwsDCwMMAwoDCgMJAwkDCQMJAwkDCAMIAwkDCQMIAwgDCAMIAwcDBgMGAwUDBQMEAwMDAwMCAwIDAgMBAwEDAQMAAwED/wL+Av0C/QL9Av0C/QL9Av4C/QL9Av0C/QL8AvwC+wL6AvoC+gL6AvkC+QL4AvgC+AL4AvgC+AL3AvcC9wL3AvcC+AL3AvcC9gL1AvUC9QLzAvMC8wLyAvIC8gLyAvEC8QLwAvAC7wLuAu4C7gLuAu8C8QLxAvAC8QLyAvIC8gLyAvMC8wL0AvQC9AL0AvUC9QL0AvQC9ALzAvMC8wLzAvIC8gLxAvEC8QLxAvAC9gLwAvAC8ALwAvAC8ALwAvIC8gLuAu4C7gLuAu0C7QLtAuwC7ALsAuwC7ALtAuwC8QLwAuwC7ALsAuwC6wLrAusC6gLqAuoC6wLrAusC6wLrAuoC6gLrAusC6gLqAukC6QLoAugC5wLmAuQC4wLjAuQC4wLjAuMC4wLjAuEC4QLhAuEC5ALhAuIC4gLgAuAC4wLjAuEC4QLiAuMC4gLeAt4C3wLfAt0C3ALcAtwC2wLbAtsC2wLaAtkC2QLaAt4C2wLZAtwC3ALZAtsC2wLaAtkC2wLaAtoC2gLaAtkC2QLaAtoC2wLbAtsC3ALcAtwC3ALcAt4C3gLgAt8C3gLeAtsC3QLdAt0C3gLfAuAC3gLdAt0C3QLeAt4C3gLcAtwC3ALfAt8C3gLeAt4C3QLdAt4C3QLdAt0C3gLeAt0C4ALeAuAC3wLfAt4C3gLfAt0C3gLfAt8C3wLgAt8C3wLfAt8C3wLeAt8C4ALfAuAC4ALgAuAC4ALgAuAC4ALhAuEC4QLiAuIC4gLiAuIC4gLjAuMC5ALkAuQC5ALlAuUC5QLmAuYC5gLmAuYC5wLoAugC6ALoAuYC5wLnAucC5gLmAuYC5QLlAuQC5ALjAuMC4wLjAuMC4wLjAuMC4wLkAuQC4wLkAuQC5QLkAuIC4gLiAuIC4wLjAuEC4QLhAuAC4QLgAuEC4QLhAuAC4QLiAuIC4wLjAuQC5ALkAuQC5ALlAuUC5QLlAuYC5wLnAucC5wLoAugC6ALoAucC5wLmAuYC5wLnAugC6ALpAucC6QLqAuoC6QLpAukC6QLqAuoC6wLrAusC6wLsAuwC7ALtAu0C7gLuAu4C7gLuAu8C8ALwAu8C8ALwAvEC8QLxAvIC8QLxAvMC8wLyAvMC9AL0AvQC9AL1AvUC9gL2AvcC9wL2AvYC9wL3AvgC+AL4AvgC9wL3AvkC+AL4AvkC+gL6AvkC+QL5AvcC9wL3AvcC9AL0AvcC9QL0AvgC9wLzAu8C8AL4AvYC8wLzAvQC8wLyAvIC8gLvAu8C7QLrAvEC8QLtAu0C6wLsAusC7ALqAugC6ALpAukC5wLnAugC6ALmAuwC7ALqAuoC6ALoAugC5gLmAuYC5wLmAuYC5gLlAuYC5QLlAusC5QLmAuYC6wLrAuoC6QLmAuUC5ALkAuYC5gLiAuIC4wLjAuMC4QLkAuIC4QLiAuAC3wLfAt4C3gLeAt4C3gLdAt0C3gLeAt4C3ALcAt0C3QLdAtwC3ALeAt4C2wLaAtsC2gLaAtkC2QLZAtkC2QLXAtcC1wLXAtcC2QLcAtgC1wLXAtYC1QLXAtgC1ALVAtYC2ALTAtMC1ALSAtIC0wLVAtUC1QLTAtYC1gLVAtEC0gLUAtQC1ALTAtIC0gLRAtEC0QLRAtEC0ALRAs8CzwLPAtEC0QLRAtACzwLOAs8CzQLNAs4CzgLNAs0CzQLNAssCywLMAssCywLLAssCzALLAsoCzALKAssCygLKAsoCygLKAsoCygLLAssCygLKAsoCyQLKAsoCzALKAsoCyQLKAskCygLKAssCygLLAssCywLLAssCzALMAswCywLLAssCygLJAskCyQLJAskCyALIAskCyALIAsgCyALHAsgCyALIAsgCyALHAsgCyALHAscCxwLHAscCxwLHAscCxwLGAsYCxwLHAsYCxgLGAsYCxgLFAsYCxQLFAsUCxQLFAsUCxQLFAsUCxQLFAsUCxQLEAsQCxQLFAsUCxALEAsUCxQLFAsYCxQLGAsYCxgLGAsYCxgLHAsgCyALIAsgCyALJAskCyQLJAsoCywLMAswCzQLNAs0CzQLNAs0CzQLNAs4CzQLOAs4CzwLQAtAC0QLSAtIC0wLTAtMC1ALUAtQC1ALVAtUC1gLWAtYC1wLWAtYC1gLWAtYC1QLVAtUC1QLWAtYC1gLWAtYC1gLWAtgC1wLXAtcC1wLXAtcC1wLXAuIC4gLiAuIC4gLiAtoC2gLaAtoC2gLaAtsC2ALbAtUC1ALUAtQC0wLTAtIC0gLSAtIC0gLSAtIC0gLRAtEC0QLRAtEC0QLRAtIC0wLTAtMC1ALUAtQC1ALUAtQC1ALUAtMC0wLSAtIC0QLRAtEC0gLSAtEC0QLSAtIC0gLSAtMC0wLTAtIC0gLSAtMC0wLVAtUC1QLWAtcC2ALYAtgC2QLaAtkC2wLbAt8C4ALiAuMC5gLoAukC6QLrAu0C7gLuAu4C8ALxAvEC8gLyAvMC9AL0AvQC9AL1AvUC9gL2AvcC+AL4AvkC+QL+Av4C/QL9Av0C/QL8AvwC/QL9Av4C/wL+Av4C/gL/Av8CAAMCAwIDBQMFAwUDCAMEAwYDBgMIAwYDBwMHAwgDCQMKAwoDCgMKAwcDCgMJAwoDCgMJAwoDCgMKAwoDCwMLAwsDDAMMAw0DDQMOAw4DDgMPAxADEAMQAxADEQMRAxEDEQMRAxEDEgMSAxMDFAMUAxUDFgMWAxcDGAMZAxoDGgMbAxwDHAMdAx0DHgMfAx8DIAMhAyIDIgMjAyQDJAMkAyUDJQMnAycDKAMlAyUDKAMnAycDKAMpAyUDJQMmAyYDJwMmAycDJwMoAykDKQMqAyoDKwMrAywDLAMsAy0DLgMtAy4DLgMuAy8DLwMwAzEDMQMyAzIDMwMzAzQDNQM1AzUDNQM2AzUDNQM2AzYDNgM2AzcDNwM4AzkDOQM5AzoDOgM6AzsDOwM8AzwDPQM8Az0DPQM+Az0DPQM+Az4DPgM+Az8DPwM/Az8DPwNAA0EDQANBA0EDQQNCA0IDQgNDA0MDQwNDA0QDRANEA0QDRQNFA0UDRQNFA0YDRgNHA0cDSANIA0kDSQNKA0sDSwNLA0wDTANNA00DTQNNA00DTgNOA04DTwNPA08DTwNQA1ADUQNRA1EDUQNSA1IDUwNTA1MDVANUA1UDVQNWA1YDVgNWA1cDVwNXA1gDWANZA1kDWQNaA1oDWwNbA1sDWwNcA1wDXQNdA10DXgNeA14DXgNfA18DXwNfA2ADYANhA2EDYgNiA2MDZANlA2UDZgNnA2cDaANoA2kDaQNqA2sDbANsA20DbgNuA28DbwNwA3EDcQNyA3MDcwN0A3UDdgN2A3YDdgN3A3cDdwN4A3gDeAN5A3kDeQN6A3oDegN6A3sDfAN8A3wDfAN9A30DfgN+A38DfwOAA4ADgAOBA4EDggODA4IDggOCA4IDgwOEA4QDhAOEA4QDhAOEA4QDhQOEA4UDhQOFA4UDhgOGA4YDhwOHA4cDhwOHA4gDiAOJA4kDiQOJA4kDigOKA4oDiwOLA4wDjAOMA4wDjgOOA44DjwOPA48DkAORA5IDkgORA5IDkgOTA5IDkQORA5IDkgOSA5EDkQORA5EDkAOQA5ADjwOQA5ADkAOQA5ADkAOQA5ADkAOQA48DkAOPA48DkAOPA48DjwOPA48DkAOQA5ADkAOQA5EDkQORA5EDkQORA5IDkgOTA5MDkwOTA5MDkwOVA5UDlQOWA5YDlgOXA5cDmAOYA5kDmgOaA5oDmwOcA50DnQOeA54DnwOgA6ADogOjA6QDpAOlA6UDpgOmA6UDpAOlA6UDpQOlA6UDpQOlA6UDpAOkA6QDpAOkA6QDpAOkA6QDpAOkA6QDpAOkA6QDpAOlA6UDpQOlA6UDpgOmA6UDpgOmA6YDpgOlA6UDpQOlA6QDpAOkA6QDpAOjA6MDowOjA6IDogOhA6EDoQOhA6EDoQOgA6ADoAOfA6ADoAOfA58DnQOfA58DnwOfA58DnwOfA58DnwOfA58DnwOfA50DnwOcA54DnAOdA5sDmwOdA50DnAOcA5oDmgOaA5gDmgOZA5kDoQOkA6QDowOlA6UDpAOdA6MDpAOaA5oDmgOhA5kDngOaA5wDnQOdA50DngOeA50DnQOeA50DnQOdA50DnQOcA58DpAOkA6QDpwOkA6QDpAOkA6MDoAOiA6MDowOfA6IDoAOhA6YDpQOlA6UDowOhA5sDmwOcA50DnQOeA58DoAOhA6EDogOiA6MDowOiA6MDpAOkA6QDpAOmA6cDpwOnA6cDqAOoA6kDqQOpA6YDpgOkA6MDowOiA6EDoQOhA6ADnwOfA54DnQOdA5wDmwObA5oDmgOZA5gDmAOYA5cDlwOXA5cDlwOWA5UDkwOTA5EDkAOPA40DjAOLA4oDiQOJA4gDhwOHA4YDhQOFA4UDhAOEA4QDgwODA4IDggOBA4ADgAN/A34DfgN9A3wDfAN8A3sDegN5A3kDeAN3A3cDdwN2A3YDdQN2A3UDdQN0A3QDdAN0A3QDdAN0A3QDdAN0A3QDdAN0A3MDcwNxA3EDcANvA24DbQNtA2wDawNrA2sDawNrA2oDagNqA2oDagNpA2oDaQNpA2kDaQNpA2kDaANoA2gDZwNnA2YDZgNmA2UDZgNlA2UDZANkA2QDZANkA2QDZANkA2QDZANkA2QDZANkA2QDZANkA2MDYwNjA2IDYgNiA2EDYQNhA2EDYQNhA2EDYQNhA2EDYQNgA2ADYANgA18DXwNfA18DXgNeA14DXgNeA14DXgNdA10DXQNdA10DXQNdA1wDXANcA1wDXANcA1wDXANcA1wDXANcA1wDXANcA1wDXANcA1wDXANcA1sDXANcA1wDXANcA1wDXANcA1sDWwNcA1sDWwNcA1wDWwNaA1kDWQNZA1gDWANZA1kDWQNZA1kDWgNaA1oDWQNZA1kDWQNZA1gDWANYA1gDVwNXA1cDVgNWA1YDVgNWA1YDVQNVA1UDVQNVA1QDUwNTA1MDUgNSA1IDUgNSA1EDUQNRA1EDUANQA1ADUANPA08DTwNPA08DTwNOA04DTgNOA04DTwNPA04DTgNOA04DTQNOA04DTgNNA00DTQNNA00DTgNOA0wDTQNOA0wDTQNNA00DTQNNA0wDTANMA0wDTQNMA0wDTANMA0wDTANNA00DTQNNA00DTQNKA00DTQNNA04DSwNLA0sDSwNOA00DTQNNA00DSgNMA0oDSANLA0sDSwNFA0kDSQNJA0QDRANFA0oDTANEA0cDSANIA0UDSANIA0UDRQNFA0gDSANIA0UDSgNFA0QDRwNFA0QDRANHA0cDRgNIA0gDQQNBA0MDQwNGA0YDQwNCA0cDSANIA0cDRQM/Az8DQQM+Az4DPgM+Az0DPAM8AzwDPAM7AzsDQANCA0IDQgNCA0EDPAM8Az8DPQM8AzwDQgNCAzsDOwM+A0EDPwM+Az0DOwM8AzwDPAM8Az4DPAM8AzwDPAM8AzwDOwM7AzsDOwM6AzoDOQM5AzoDOQM5AzkDOQM5AzgDOAM4AzgDNwM3AzcDNgM2AzYDNgM2AzYDNgM2AzUDNQM1AzUDNAM0AzQDNAM0AzQDNAM0AzQDNAMzAzIDMgMyAzIDMgMyAzIDMgMyAzEDMAMwAzADMAMwAzADLwMuAy8DLgMuAy0DLQMtAy0DLQMtAywDLAMsAysDLAMsAysDKwMrAyoDKgMqAyoDKgMqAysDKgMqAyoDKQMqAyoDKgMpAykDKAMoAygDKAMoAycDJwMnAycDJgMmAyYDJgMmAyYDJQMlAyQDJQMmAyQDJAMkAyMDIwMiAyEDIQMhAyIDIgMhAyADIQMfAx8DIAMfAx8DHgMeAx4DHgMeAx4DHgMhAx8DHwMeAx4DHQMeAx0DHQMdAxwDHAMcAxwDHQMcAx0DHQMcAxwDHQMeAx0DHQMdAx0DHAMcAx0DHQMcAxwDHAMbAxsDGwMbAxoDGgMaAxoDGgMaAxoDGQMaAxoDGgMaAxoDGQMZAxkDGQMZAxkDGQMZAxgDGAMXAxcDGAMWAxUDFgMSAxUDFAMSAxQDEwMSAxIDEQMQAxADEAMRAxADEAMPAw8DDgMOAw4DDQMNAw0DCwMKAwoDCQMJAwkDCAMHAwcDBwMHAwYDBgMGAwUDBAMEAwQDBAMCAwMDAwMCAwIDAgMBAwEDAQMBAwEDAAMAA/8C/gL+Av4C/gL9Av0C/gL9Av4C/gL+Av4CAAP/Av8C/gL/Av8C/QL+Av4C/gL9Av0C/gL+Av4C/gL+Av8CAAMAAwADAAMAAwMDAwMDAwQDAgMFAwoDBAMEAwMDAwMEAwQDBAMEAwQDBQMFAwUDBQMEAwQDBQMEAwQDBAMFAwUDBgMGAwYDBAMFAwUDBQMFAwQDAwMEAwQDBgMFAwYDBgMGAwcDBwMGAwYDBgMHAwcDBgMHAwcDBwMJAwgDCAMHAwYDBgMGAwcDBwMFAwUDBQMGAwcDBwMHAwcDBgMHAwgDCAMIAwgDCAMIAwgDCAMIAwcDBwMIAwgDCAMHAwcDCAMIAwcDBwMGAwcDCAMIAwgDCAMIAwgDBwMGAwYDBgMFAwQDBQMGAwYDBgM=";var jc=`
 vec3 solSwell(vec2 p,float time){
   vec2 u=vec2(.091,.037),v=vec2(-.029,.138);
   float a=dot(p,u)-1.14*time,b=dot(p,v)-1.46*time;
   vec2 grad=.113*cos(a)*u+.062*cos(b)*v;
   return vec3(.113*sin(a)+.062*sin(b),grad);
 }
`;function Nm(s,t,e){let{N:i,M:n,ys:r,st:o,dx:a,dz:c}=s,l=new Uint8Array(r.length*2);for(let d=0;d<r.length;d++)l[2*d]=Math.max(0,Math.min(255,Math.round(179+r[d]*8)));let[h,u]=t.zones.bridge;for(let d=h;d<u;d+=2.4){if(t.gap.voidAt(d))continue;let x=t.main.sample(d),g=x.x-x.y*e.x/e.y,p=x.z-x.y*e.z/e.y,y=Math.round((g-a)/o),A=Math.round((p-c)/o);for(let _=A-4;_<=A+4;_++)for(let M=y-4;M<=y+4;M++){let w=a+o*M-g,S=c+o*_-p,E=2*(_*(i+1)+M)+1,b=Math.abs(S*x.tx-w*x.tz),v=Math.abs(w*x.tx+S*x.tz),T=Math.min(1,(x.wall+3-b)*.23,(4.76-v)*.36);T>0&&(l[E]=Math.max(l[E],Math.round(255*T)))}}let f=new ki(l,i+1,n+1,ns,di);f.minFilter=f.magFilter=Ye,f.needsUpdate=!0;let m=new de(a-.5*o,c-.5*o,1/((i+1)*o),1/((n+1)*o));return{coast:{value:f},bounds:{value:m}}}var Jc=class{constructor(t){this.world=t,this.boats=new ie,this.origins=new Map,this.breakers=new ie,this.edge=new Me({uniforms:{foam:{value:t.foam},clock:t.m.time},transparent:!0,depthWrite:!1,side:Ce,forceSinglePass:!0,vertexColors:!0,vertexShader:jc+`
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
       }`})}moor(t,e,i,n,r,o,a=!1){let c=Math.sin(r),l=Math.cos(r);this.breakers.grid(this.edge,2,n>12?5:2,(h,u)=>{let f=i*(h*2-1),m=n*(u*2-1);return[t+l*f+c*m,0,e-c*f+l*m]},[a?1:0,o,0])}anchor(t,e,i,n,r){for(let[o,a]of this.boats.groups){let c=this.origins.get(o)||[];for(let l=c.length/2;l<a.p.length/3;l++)c.push(t,e);this.origins.set(o,c)}this.moor(t,e,i,n,r,.55)}finish(){let{scene:t,m:e}=this.world;for(let i of this.boats.flush(t,!1,!1)){let n=this.origins.get(i.material);i.geometry.setAttribute("mooring",new He(n,2));let r=i.material=i.material.clone();r.customProgramCacheKey=()=>"sol-buoyancy",r.onBeforeCompile=o=>{o.uniforms.tide=e.time,o.vertexShader=`uniform float tide;attribute vec2 mooring;
`+jc+o.vertexShader.replace("#include <begin_vertex>",`
         #include <begin_vertex>
         vec3 a=solSwell(mooring,tide);
         vec2 offset=position.xz-mooring;
         transformed.y+=a.x+dot(offset,a.yz);
         transformed.xz-=a.yz*position.y;
       `)}}this.breakers.flush(t,!1,!1),this.origins.clear()}};var{min:Ls,max:lr,abs:$c,sin:H2,cos:G2,exp:W2,sqrt:q2,floor:th,hypot:x3}=Math,Kc=(s,t)=>{let e=Math.imul(s,16369)^Math.imul(t,72467);return e=Math.imul(e^e>>>13,1274126177),((e^e>>>16)>>>0)/2147483648-1};function lo(s,t){let e=th(s),i=th(t),n=J(0,1,s-e),r=J(0,1,t-i);return Q(Q(Kc(e,i),Kc(e+1,i),n),Q(Kc(e,i+1),Kc(e+1,i+1),n),r)}function Ef(s,t){return lo(.006*s,.006*t)*.56+lo(.019*s,.019*t)*.25+lo(.039*s,.039*t)*.133+lo(.083*s,.083*t)*.057}function Tf(s,t,e,i,n,r){return r*W2(-(((s-e)**2+(t-i)**2)/(n*n)))}function X2(s,t){let e=Ef(s,t),i=lr(0,(1e3-t)*.089)+Tf(s,t,836,-180,369,195)+Tf(s,t,1520,-618,321,153)+Tf(s,t,527,210,271,121),n=1;return n*=J(-80,258,s+41*e),n*=1-J(1680,2190,s+120*e),n*=1-J(752,1080,t+146*e),-46+n*(i+37+e*(.53*i+38))}function km(s,t){if(t?.ys?.length===192237&&t?.dist?.length===192237)return Um(t.ys,t.dist,416,460,-376,-1510,6.5);let c=new Float32Array(192237).fill(290*290),l=new Array(192237),h=new Float32Array(192237),u=new Float32Array(192237),{inside:f}=s;for(let m of s.roads)for(let d=0;d<=m.N;d+=4){let x=m.list[d];x.roadId=m.id;let g=Math.round((x.x- -376)/6.5),p=Math.round((x.z- -1510)/6.5);for(let y=lr(0,p-44);y<=Ls(460,p+44);y++){let A=-1510+y*6.5,_=(x.z-A)**2;for(let M=lr(0,g-44),w=y*417+M;M<=Ls(416,g+44);M++,w++){let S=-376+M*6.5,E=(S-x.x)**2+_;E<c[w]&&(c[w]=E,l[w]=x)}}}for(let m=0,d=0;m<=460;m++)for(let x=0;x<=416;x++,d++){let g=-376+x*6.5,p=-1510+m*6.5,y=l[d],A=X2(g,p);if(c[d]=q2(c[d]),y){let _=g-y.x,M=p-y.z,w=M*y.tx-_*y.tz,S=c[d],E=w>0?1:-1,b=y.s+y.tx*_+y.tz*M,v=Ef(g*1.18,p*1.18),T=y.y+ft(b-y.s,-7,7)*y.grade+ft(w,-18,18)*y.bank,D=y.roadId;D&&(b=s.roads[D].base(y.s));let U=b<348||b>6360||b>3650&&b<4535,L=T-.415,B=E<0&&!D&&(b<1470||b>4570),j=U?33:17;if(b>4890&&b<5403&&(j=19),B){let V=j+5+v*8,O=J(V,V+(U?19:39),S);L=Q(L,-18+9*v,O),(g<200||p>900||g>1650)&&S>85&&(A=Ls(A,-10))}else{let V=J(19,U?93:78,S),O=U?lr(0,v*33+3):lr(-38,11+76*v);E>0&&b>361&&b<835&&(O+=57),!D&&f(b,"tunnel",73)&&(O+=39),L+=O*V}if(D){if(D===2){let V=y.s/Y2(s,D);L-=J(.13,.29,V)*(1-J(.74,.9,V))*31}}else for(let V of["bridge","viaduct"]){let[O,W]=s.zones[V];if(b>=O-45&&b<=W+45){let lt=J(55,148,S),ot=J(O-37,O+23,b)*(1-J(W-24,W+36,b)),Mt=V==="bridge"?-15:58+22*v;L=Q(L,Mt,ot*(1-lt)),V==="bridge"&&S>50&&S<132&&(A=Ls(A,Mt))}}if(A=Q(L,A,J(86,267,S)),!D&&w>88&&w<219){let{lip:V,end:O}=s.gap,W=J(V-57,V-6,b)*(1-J(O+130,O+178,b))*J(88,113,w)*(1-J(170,219,w));A=Q(A,Ls(A,-5+1.5*v),W)}}u[d]=A}for(let m=0,d=0;m<=460;m++)for(let x=0;x<=416;x++,d++){let g=u[d],p=J(19,56,c[d]);if(p>0&&x>2&&x<414&&m>2&&m<458){let y=0;for(let A=-2;A<=2;A++)for(let _=-2;_<=2;_++)y+=u[d+A*417+_];g=Q(g,y*.04,p*.756)}h[d]=g}for(let m of s.roads)for(let d of m.gaps||[]){if(!d.custom)continue;let x=m.sample((d.lip+d.end)/2),g=Math.round((x.x- -376)/6.5),p=Math.round((x.z- -1510)/6.5);for(let y=p-16;y<=p+16;y++)for(let A=g-16;A<=g+16;A++){if(A<0||A>416||y<0||y>460)continue;let _=-376+A*6.5,M=-1510+y*6.5,w=y*417+A,S=Math.hypot(_-x.x,M-x.z)+4*lo(_*.05,M*.05);d.sea&&(h[w]=Q(h[w],lr(h[w],d.sea+4),1-J(79,95,S))),h[w]=Q(Ls(h[w],d.sea-7),h[w],J(43,67,S))}}return Um(h,c,416,460,-376,-1510,6.5)}function Um(s,t,e,i,n,r,o){function a(c,l,h){let u=ft((l-n)/o,1e-5,e-.001),f=ft((h-r)/o,1e-5,i-.001),m=th(u),d=th(f),x=d*(e+1)+m;return Q(Q(c[x],c[x+1],u-m),Q(c[x+e+1],c[x+e+2],u-m),f-d)}return{y:(c,l)=>a(s,c,l),distance:(c,l)=>a(t,c,l),ys:s,dist:t,N:e,M:i,dx:n,dz:r,st:o}}function Y2(s,t){return s.roads[t].L}function Om(s,t,e,i){let{ys:n,N:r,M:o,dx:a,dz:c,st:l}=e,h=54;for(let p=0;p<o;p+=h)for(let y=0;y<r;y+=h){let A=Ls(r-y,h),_=Ls(o-p,h),M=!1;for(let S=p;!M&&S<=p+_;S++){let E=S*(r+1)+y;for(let b=E;b<=E+A;b++)if(n[b]>-.1){M=!0;break}}if(!M)continue;let w=new ie;w.grid(i.field,A,_,(S,E,b,v)=>{let T=(p+v)*(r+1)+y+b,D=a+(y+b)*l,U=c+(p+v)*l;return[D,n[T],U,D/54,U/54]},(S,E,b,v)=>{let T=(p+v)*(r+1)+y+b,D=n[T],U=$c(D-n[T+(b?-1:1)])+$c(D-n[T+(v?-r-1:r+1)]),L=a+(y+b)*l,k=c+(p+v)*l,B=Ef(L*.6,k*.6),j=J(3,12,U-.9+B*2),V=.89+.64*B;return D<2?[1.65,1.31,1.04]:[Q(.61*V,1.13,j),Q(.82*V,1.07,j),Q(.69*V,1.2,j)]},!0),w.flush(s,!1,!0)}let u=new Uint16Array(Uint8Array.from(atob(Pm),p=>p.charCodeAt(0)).buffer),f=xi(16777215,{fog:!1,map:i.range});f.onBeforeCompile=p=>{p.fragmentShader=p.fragmentShader.replace("#include <map_fragment>",`
       vec3 mineral=texture2D(map,vMapUv).rgb;
       float slope=smoothstep(.522,.659,vMapUv.y);
       float mist=vColor.g;
       vec3 haze=mix(vec3(.576,.672,.729),vec3(.133,.218,.313),mist);
       vec3 vegetation=mix(mineral,vec3(dot(vec3(.22,.68,.10),mineral)),.33);
       diffuseColor.rgb=vegetation*(.414+.664*slope)+haze;
     `).replace("#include <color_fragment>","")};let m=new ie,d=u.length,x=(p,y)=>{let A=-2.252+(.599-p)*ve,_=G2(A),M=H2(A),w=4173+213*lo(_*11,M*11),S=1-(u[y%d]+1.62)/2048,E=J(-.62,.673,-M+.57*_),b=lr(29,(S-.541)*w*1.983)*(.297+.697*E);return{x:_,z:M,depth:w,h:b,v:S,inland:E}};m.grid(f,d,6,(p,y,A,_)=>{let M=x(p,A),w=M.depth-165*(1-y);return[865+M.x*w,-32+y*(M.h+32),M.z*w,p,Q(.547,M.v,y)]},(p,y,A,_)=>{let M=x(p,A);return[1,(.25+.74*y)*(.57+.42*M.inland),1]}),m.flush(s,!1,!1);let g=new ie;for(let p of[-1,1])for(let y of[!1,!0])g.grid(i.field,y?r:o,1,(A,_,M)=>{let w=y?M:p<0?0:r,S=y?p<0?0:o:M,E=a+w*l,b=c+S*l;return[E+(y?0:p*(1-_)*167),Q(-63,n[S*(r+1)+w],_),b+(y?p*(1-_)*167:0),A*55,_*4]},8095342);g.flush(s,!1,!1)}function Fm(s,t,e,i,n,r){let o=new Me({uniforms:{clock:{value:0},sunDir:{value:t},mapN:{value:e.normal},foam:{value:n},caster:{value:new de},...Nm(i,r,t)},vertexShader:jc+`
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
 }`}),a=new ti(2700,3e3,110,112),c=a.attributes.position;for(let h=0;h<c.count;h++){let u=c.getX(h),f=c.getY(h);c.setXY(h,$c(u)>1349?Math.sign(u)*8e3:u,$c(f)>1499?Math.sign(f)*8e3:f)}let l=new ae(a,o);l.position.x=826,l.rotation.x=-Math.PI/2,s.add(l);for(let h of r.roads)for(let u of h.gaps||[])if(u.sea){let f=h.sample((u.lip+u.end)/2),m=new ae(new ti(146,146,32,32),o);m.rotation.x=-Math.PI/2,m.position.set(f.x,u.sea,f.z),s.add(m)}return o.uniforms}var Cf=309;function zm(s,t,e){let i=t.roads[1],n=i.sample(Cf),r=Ue(301),o=3424585,a=14981923,c=15128244,l=7896701,h=new ie,u=(p,y,A)=>ht(n,p,y,A),f=(p,y,A,_,M,w,S)=>Ot(h,e.solid,n,p,y,A,_,M,w,S),m=(p,y,A,_,M,w,S,E)=>h.beam(e.solid,u(p,y,A),u(_,M,w),S,S,E);for(let p of[-1,1]){let y=p*8.15;f(y,.26,0,2.77,3.2,7.18,8945518),f(y,10.12,0,2.43,.52,6.88,o);for(let A of[-1,1]){let _=A*2.95;f(y,5.46,_,.71,9.82,.57,a);for(let M of[-1,1])f(y+.38*M,5.46,_,.12,9.82,.72,a);for(let M=0;M<5;M++){let w=1.88+M*1.54;f(y,w,_,.88,.186,.76,o),M<4&&m(y,w,_,y,w+1.54,0,.127,l)}m(y,7,_,y-p*2.95,10.03,_,.235,a);for(let M=0;M<6;M++)f(y-p*.493,2+M*.415,_,.054,.218,.61,o);Ot(h,e.flat,n,y,10.92,_,.165,.341,.178,16744486)}for(let A=0;A<2;A++){let _=2.36+A*3.87;m(y,_,-2.95,y,_+3.75,2.95,.211,o),m(y,_,2.95,y,_+3.75,-2.95,.211,o)}for(let A=0;A<3;A++){let _=[];for(let M=0;M<=18;M++){let w=i.sample(n.s-48+M*5.33);_.push(ht(w,p*(w.wall+.68),1.31+A*.49))}h.tube(e.solid,_,.212,A===1?4355699:10855320,7,!0);for(let M=0;M<_.length;M+=2){let w=i.sample(n.s-48+M*5.33);Ot(h,e.solid,w,p*(w.wall+.68),1.31+A*.49,0,.48,.48,.147,o)}}for(let A=0;A<9;A++){let _=i.sample(n.s-48+A*10.66);Ot(h,e.solid,_,p*(_.wall+.88),.73,0,.39,3.71,.38,l),Ot(h,e.flat,_,p*(_.wall+.65),2.49,0,.167,.137,.27,16563029)}}for(let p of[-1,1]){let y=2.94*p;f(0,10.11,y,19.31,.567,.412,a),f(0,11.59,y,19.31,.182,.246,o);for(let A=-9;A<=9;A++)m(A,10.24,y,A+.5,11.54,y,.104,a),m(A+.5,11.54,y,A+1,10.24,y,.104,a)}for(let p=-3;p<=3;p++)f(p*2.92,10.14,0,.22,.291,6.56,o);f(0,9.76,0,17.04,.42,.561,o);for(let p of[-8,8])f(p,9.79,0,2.31,.26,5.8,l),Ot(h,e.flat,n,p,9.58,-1.57,1.23,.148,.335,16774339);s.addLocal(n,h,357);let d=new ie,x=new Ie,g=new Ie;for(let p of[-1,1]){d.box(e.solid,[0,0,p*.38],[2.42,.61,.19],o);for(let y of[-1,1])d.beam(e.solid,[p*.95,0,y*.25],[p*1.36,-1.45,y*.82],.084,.084,l),d.box(e.solid,[p*1.45,-2.12,y*.93],[.146,1.66,.16],o);d.box(e.solid,[0,-2.12,p*.965],[2.9,1.36,.13],a),d.box(e.solid,[p*1.43,-2.12,0],[.166,1.36,1.97],a);for(let y=-2;y<=2;y++)d.beam(e.solid,[y*.528+.105,-2.43,p*1.043],[y*.528-.125,-2.76,p*1.043],.185,.084,o);d.box(e.solid,[0,-1.48,p*1.012],[3.23,.135,.129],o)}d.box(e.solid,[0,-2.89,0],[2.95,.21,1.96],o);for(let p=0;p<19;p++)d.ball(e.solid,[(r()-.5)*2.26,-1.46+r()*.167,(r()-.5)*1.39],[.37+r()*.25,.29+r()*.29,.36],r()>.48?c:9406846,6,4);d.flush(x,!0,!0),g.position.set(...u(0,9.57,0)),g.rotation.y=-n.yaw,g.add(x),s.scene.add(g),s.detail.push({g,x:n.x,z:n.z,r:300,animate:p=>{x.position.x=6.88*Math.sin(p*.649+.38),x.rotation.z=.047*Math.sin(p*.649-.37)+.013*Math.cos(p*1.881)}})}var{cos:Vm,sin:Df,min:Hm,max:L3,abs:Q2,floor:Z2}=Math;function co(s,t,e,i,n,r,o=0,a=!1,c=!0){let l=[257,796,1345][r],h=[.584,.962,.304][r]*i*(.886+n()*.241),u=(n()-.5)*.153,f=c?2:1,m=n()<.5?-1:1,d=r===0?.77:r===1?.777:.88,x=.625+n()*.4,g=[x*(.97+n()*.18),x,x*(1.031+n()*.17)];for(let p=0;p<f;p++){let y=o+p*1.57,A=Vm(y),_=Df(y),M=a?i*1.142:i,w=c?5:3;s.grid(t.tree,1,w,(S,E)=>{let b=Q(a?433:994,2,E),v=r===0?0:r===1?b<290?476:493:b<309?1269:1197,T=r===0?475:r===1?b<307?1266:1209:1516,D=Q(v,T,S),U=(D-l)/(r===0?482:r===1?791:304)*h*m,L=e[0]+A*U+u*M*E,k=e[2]+_*U;return[L,e[1]+E*M,k,D/1536,1-b/1024]},(S,E)=>{let b=d+.21*E;return[g[0]*b,g[1]*b,g[2]*b]})}}function Bm(s,t,e,i,n,r,o){let a=7+Z2(o()*3),c=o()*6,l=i*(o()-.5)*.67,h=(i+n)*.042,u=Wt(a+1,m=>.719+o()*.455);u[a]=u[0];let f=.656+o()*.465;s.grid(t.cliff,a,6,(m,d,x,g)=>{let p=m*ve+c,y=[.87,1.061,1.036,.974,.917,.72,1e-4][g]*u[x],A=Vm(p)*y*i,_=Df(p)*y*r,M=[-.47,-.16,.233,.499,.762,.886,.944][g]+.082*Df(p*2+c+g*.47)*Hm(1,(1-d)*5);return[e[0]+A+l*d,e[1]+n*M,e[2]+_,m*h*2.52+.08*d,M*h*.886]},(m,d)=>{let x=f*Q(.317,.94,d);return[x*.873,x*.937,x*1.043]})}function Gm(s,t,e,i){let n=Ue(9345),{main:r,L:o,inside:a}=t,c=(h,u,f,m)=>{let d=r.project(f.x,f.z,h.base(u),7),x=h.project(f.x,f.z,u,7);return d.distance>d.wall+m&&x.distance>x.wall+m};for(let h=0;h<o;h+=122){let u=new ie,f=new ie;for(let m=0;m<11;m++){let d=h+11.09*m;if(d>=o||r.gap.voidAt(d,61)||a(d,"bridge",8)||a(d,"viaduct",12))continue;let x=d<355||d>o-449||d>6464&&d<6895;for(let g of[-1,1]){let p=r.sample(d);if(g===1&&d>4689&&d<4798)continue;let y=g===1&&d>346&&d<855||d>1450&&d<2557&&g<0||d>2690&&d<3690||g===1&&d>4759&&d<5482,A=g<0&&!(d>1500&&d<4698);if(!x&&(y||n()>.626)&&!A){let _=y?5.66+n()*12:3.5+n()*3.704,M=r.sample(d,g*(p.wall+6.55+_)),w=e.y(M.x,M.z);w>2&&e.distance(M.x,M.z)>_+17&&Bm(u,i,[M.x,w-1,M.z],_,y?9.9+_*.78+n()*18.8:3.51+n()*6.43,_*.84,n)}if(!a(d,"tunnel",23)){if(x){if(m%2===0||n()>.62){let _=g===1&&Hm(d,o-d)<141||g===-1&&(d>o-105||d>45&&d<99),M=r.sample(d,g*(p.wall+(_?12.6:4.1)+n()*2.05));e.distance(M.x,M.z)>p.wall+2&&co(u,i,[M.x,M.y-.94,M.z],11+n()*6,n,0,p.yaw+.125,!1,!0)}}else for(let _=0;_<7;_++){let M=r.sample(d+(n()-.5)*10,g*(p.wall+3+n()*(_&&_!==5?48:9))),w=e.y(M.x,M.z);if(e.distance(M.x,M.z)<17.67||w<.54||y&&_===0&&n()>.38)continue;let E=_===1||_===3||_===5,b=E?1:n()<(d<1688?.126:.56)?2:1,v=E?1.587+n()*2.689:b===1?6.743+n()*7.51:7.181+n()*10.38;co(u,i,[M.x,w-(E?.63:1.429),M.z],v,n,b,p.yaw+n()*.918,E,!0)}for(let _=0;_<3;_++){let M=r.sample(d+(n()-.5)*51,g*(61+n()*158)),w=e.y(M.x,M.z);e.distance(M.x,M.z)<55||w<2.71||co(f,i,[M.x,w-4,M.z],13.7+n()*18,n,n()<.23?2:1,p.yaw+n()*1.52,!1,!1)}}}}s.addLocal(r.sample(h+61),u,542),s.addLocal(r.sample(h+61),f,837,!1)}let l=Ue(24543);for(let h=-1440;h<1250;h+=246)for(let u=-198;u<2170;u+=246){let f=new ie;for(let m=0;m<12;m++){let d=u+l()*246,x=h+l()*246,g=e.y(d,x);if(g<4||g>249||e.distance(d,x)>307)continue;let p=l()>.36?1:2,y=5+Math.floor(14*l());for(let A=0;A<y;A++){let _=d+(l()+l()-1)*74,M=x+(l()+l()-1)*74,w=e.y(_,M);w<2||e.distance(_,M)<63||Q2(e.y(_+4,M+3)-w)>8||co(f,i,[_,w-2.2,M],7.1+l()*13.75,l,p,l()*3.13,!1,!1)}}s.addLocal({x:u+123,z:h+123},f,917,!1)}for(let h of t.cuts){let u=new ie;for(let f=92;f<h.L-103;f+=4.36)for(let m of[-1,1]){let d=h.sample(f,m*(10.6+n()*5.969)),x=e.distance(d.x,d.z);if(h.gap?.voidAt(f,61)||x<8.22||!c(h,f,d,2.22))continue;let g=e.y(d.x,d.z);if(h.id===1){if(Math.abs(f-Cf)<8)continue;f%57<14&&c(h,f,d,5.33)&&Bm(u,i,[d.x,g,d.z],3.07+n(),4.14+n()*10,3.58,n),n()<.783&&co(u,i,[d.x,g-1.61,d.z],n()*10+6,n,1,d.yaw)}else n()<.23&&co(u,i,[d.x,g-2,d.z],n()*14+14,n,2,d.yaw)}s.addLocal(h.sample(h.L/2),u,770)}}function j2(s){let t="#111b23",e="#ffc432",i="#fffcef",n=gi(1024,160,(r,o,a)=>{r.fillStyle=t,r.fillRect(0,0,o,a),r.lineWidth=4,r.strokeStyle=e,r.strokeRect(6,6,o-12,a-12),r.fillStyle=e,r.fillRect(12,12,186,a-24),r.fillStyle=t,r.beginPath(),r.moveTo(27,122),r.lineTo(95,93),r.lineTo(95,132),r.lineTo(27,132),r.fill(),r.fillRect(149,102,34,30),r.lineWidth=8,r.strokeStyle=t,r.setLineDash([10,7]),r.beginPath(),r.moveTo(38,98),r.quadraticCurveTo(119,18,174,82),r.stroke(),r.setLineDash([]),r.beginPath(),r.moveTo(174,60),r.lineTo(176,86),r.lineTo(150,84),r.stroke(),r.textBaseline="middle",r.textAlign="center",r.font='900 128px "Barlow Condensed", Impact, sans-serif',r.fillStyle=i,r.fillText("JUMP",360,74,262),r.fillStyle=e,r.fillRect(516,24,4,112),r.font='900 146px "Barlow Condensed", Impact, sans-serif',r.fillText(s.advice+"+",686,74,284),r.textAlign="left",r.fillStyle=i,r.font='900 59px "Barlow Condensed", Impact, sans-serif',r.fillText("KM/H",851,53,143),r.font='800 39px "Barlow Condensed", Impact, sans-serif',r.fillText(Math.ceil(s.advice/1.609344)+" MPH",852,105,143)});return xi(16777215,{map:n})}var ho=1779246,Ma=16757279,Wm=11958321,cr=6648186;function qm(s,t,e,i){let n=t.wall+.53,r=5.35,o=7.76;for(let c of[-1,1]){let l=n*c;Ot(s,e.solid,t,l,3.67,0,.53,8.19,.62,cr),Ot(s,e.solid,t,l,.65,0,.96,1.72,.96,ho);for(let h=0;h<3;h++)Ot(s,e.flat,t,l,1.84+.49*h,0,.557,.22,.646,Ma);s.beam(e.solid,ht(t,l,3.72),ht(t,l-c*2.12,5.62),.168,.23,cr)}for(let c of[r+.34,o-.52])Ot(s,e.solid,t,0,c,0,2*n,.253,.57,ho);for(let c=-10;c<10;c++)s.beam(e.solid,ht(t,c*n*.1,c%2?o-.52:r+.34),ht(t,(c+1)*n*.1,c%2?r+.34:o-.52),.098,.114,cr);let a=Math.min(7.43,n-.42);Ot(s,e.solid,t,0,(o+r)*.5,-.38,2*a+.13,o-r+.13,.26,ho),s.quad(i,ht(t,-a,r,-.68),ht(t,a,r,-.68),ht(t,a,o,-.68),ht(t,-a,o,-.68));for(let c of[-1,1])for(let l=0;l<(n>11?3:0);l++){let h=c*(a+1+l*1.26);for(let u of[-1,1])s.beam(e.flat,ht(t,h,6.47,-.41),ht(t,h+u*.46,5.67,-.41),.193,.21,Ma),s.beam(e.flat,ht(t,h,7.19,-.41),ht(t,h+u*.46,6.39,-.41),.193,.21,Ma)}}function Xm(s,t,e,i,n){let r=e.wall+.57,o=(l,h,u)=>ht(e,l,h,i*u),a=l=>[o(l,0,0),o(l,-.15,.06*n()),o(l,-.35-n()*.48,.62*n()),o(l,-1.12-n()*.44,n()*.35),o(l,-1.76,0)],c=a(-r);for(let l=1;l<=64;l++){let h=r*(l/32-1),u=a(h);for(let f=0;f<4;f++){let m=.21+n()*.15;s.quad(t.solid,c[f],u[f],u[f+1],c[f+1],f===0?3553852:[m,m*.937,m*.855])}if(l%2===1){let f=.43+n()*.74;for(let m of[0,1]){let d=-.36-m*.98,x=o(h,d,.35+f*.42);s.beam(t.solid,o(h,d,-.18),x,.046,.046,6501919),s.beam(t.solid,x,o(h+n()*.42-.21,d-.08-n()*.52,f+.62),.043,.043,Wm)}}l%8===4&&(Ot(s,t.solid,e,h,-.906,i*.46,1.24,.811,.42,ho),Ot(s,t.solid,e,h,-.875,i*.69,1.06,.11,.086,Wm)),c=u}for(let l of[-1,1]){let h=l*(e.wall+.32);Ot(s,t.solid,e,h,.17,0,.63,.81,.094,9079168),s.beam(t.solid,o(h,1,-.34),o(h+l*.45,.56,.91),.074,.12,cr),s.beam(t.solid,o(h+l*.45,.56,.91),o(h+l*.66,-.53,1.46),.074,.12,cr)}}function Ym(s,t,e){for(let i of t.roads)for(let n of i.gaps||[])J2(s,i,n,e)}function J2(s,t,e,i){let n=new ie,r=Ue(e.first+6077),o=j2(e);qm(n,t.sample(e.warning),i,o),qm(n,t.sample(e.lip-85),i,o),Xm(n,i,t.sample(e.lip),1,r),Xm(n,i,t.sample(e.end),-1,r);let a=(l,h,u)=>ht(t.sample(l),h,u),c=e.padWidth;for(let l=0;l<32;l++){let h=e.padStart+1.5*l,u=(f,m,d,x,g)=>n.quad(g,a(h,f,d),a(h,m,d),a(h+1.5,m,d),a(h+1.5,f,d),x);u(-c,c,.048,346198,i.flat);for(let f of[-1,1]){let m=f*c;if(u(m-.092,m+.092,.065,3538916,i.flat),l%4===0){let d=h+4.84;n.quad(i.flat,a(d,0,.079),a(d-1.37,0,.079),a(d-4.15,m*.86,.079),a(d-2.78,m*.86,.079),l%8?3735515:15073269)}}}if(e.custom)for(let l of[e.lip-27,e.end+29]){let h=t.sample(l),u=h.y-e.sea;Ot(n,i.solid,h,0,-2.23,0,2*h.wall,1.37,3.7,7962236);for(let f of[-1,1])Ot(n,i.solid,h,f*h.wall*.62,-u*.5-2,0,2.16,u,3.35,6909803)}for(let l of[-1,1]){for(let f of[40,27,16,8])for(let m of[0,1]){let d=e.lip-f-1.87*m,x=l*.12,g=l*3.24;n.quad(i.stripe,a(d,x,.042),a(d-1.035,x,.042),a(d-3.41,g,.042),a(d-2.375,g,.042),m?16757788:16769921)}for(let f=0;f<29;f++){let m=e.lip-1.98-f*2.45,d=(t.id?4.03:10.07-.044*Math.max(0,49-f*2.45))*l,x=t.sample(m),g=(p,y,A=0)=>{let _=t.sample(p);return ht(_,l*(_.wall+.18*y-.042-A),y)};n.quad(i.solid,g(m,.03),g(m-2.47,.03),g(m-2.47,.61),g(m,.61),ho);for(let p=0;p<2;p++){let y=m-.41-1.225*p;n.quad(i.flat,g(y,.04,.019),g(y-.58,.04,.019),g(y-.96,.576,.019),g(y-.38,.576,.019),Ma)}f<19&&(n.quad(i.stripe,ht(x,d,.026),ht(x,d+l*.88,.026,-.72),ht(x,d+l*.88,.026,-1.47),ht(x,d,.026,-.75),15113763),f%2===0&&Ot(n,i.flat,x,l*(x.wall+.234),.886,0,.163,.54,.2,16756018))}for(let f of[!0,!1]){let m=t.sample(f?e.lip-1.22:e.end+1.04),d=l*(m.wall+.36);Ot(n,i.solid,m,d,1.92,0,.59,3.84,.55,ho);for(let x=0;x<4;x++)Ot(n,i.flat,m,d,.83+x*.84,0,.62,.416,.588,f?Ma:9041628);Ot(n,i.flat,m,d,4.02,0,.372,.34,.373,16770723)}let h=28,u=(f,m)=>{let d=t.sample(e.end+.66+f*(e.catchLength-.66)/h);return ht(d,l*(d.wall+.21),m)};for(let f=0;f<=h;f++)if(n.beam(i.solid,u(f,.56),u(f,e.catcher+.04),.102,.105,cr),f%3===0&&n.beam(i.flat,u(f,e.catcher-.21),u(f,e.catcher+.08),.144,.148,8710864),f)for(let m of[1.5,e.catcher])n.beam(i.solid,u(f-1,m),u(f,m),.077,.068,cr);for(let f=0;f<4;f++){let m=e.end+1+f*3.27,d=a(m,l*(t.id?3:8.32),.024),x=a(m,l*(t.id?4.85:10.14),.024);n.quad(i.stripe,d,x,a(m+1.4,l*(t.id?4.85:10.14),.024),a(m+1.4,l*(t.id?3:8.32),.024),15393997)}}s.addLocal(t.sample(e.lip-86),n,537)}var{sin:hr,cos:ur,max:nS,min:K2,abs:sS,PI:Zm,sqrt:rS,floor:Rf,ceil:$2}=Math,If=1712682;var t_=13883090,eh=4804175,uo=15527143;function Qm(s,t,e,i,n,r,o,a=!1){let c=[16308907,16772821,15378809,11914954,14652794,14863533,15842702][Rf(o()*7)],l=[16774364,15788765,15127726][Rf(o()*3)],h=[9782057,12674111,8865333,11886914][Rf(o()*4)],u=Math.ceil(a?i/3.33:i/3.82),f=[0,1,0],m=e.yaw,d=[hr(m),0,-ur(m)],x=[ur(m),0,hr(m)],g=[0,1,0],p=(w,S,E)=>Te(Te(Te(Aa(e),Fi(d,E)),Fi(x,w)),Fi(g,S)),y=(w,S,E,b,v,T,D,U)=>s.box(w,p(S,E,b),[v,T,D],U,-m),A=Math.max(.25,Math.round(n/3.08)/4),_=u/4,M=Math.max(.25,Math.round(r/3.25)/4);for(let w of[-1,1])s.quad(t.house,p(w*n*.5,0,-w*r*.5),p(-w*n*.5,0,-w*r*.5),p(-w*n*.5,i,-w*r*.5),p(w*n*.5,i,-w*r*.5),c,[0,0,A,0,A,_,0,_]),s.quad(t.house,p(w*n*.5,0,w*r*.5),p(w*n*.5,0,-w*r*.5),p(w*n*.5,i,-w*r*.5),p(w*n*.5,i,w*r*.5),c,[0,0,M,0,M,_,0,_]);if(y(t.solid,0,-2.98,0,n+.071,6.15,r+.071,11705473),y(t.solid,0,i-.11,0,n+.657,.32,r+.657,l),a||o()<.63){let w=i+K2(3.7,n*.204),S=n*.22;for(let E of[-1,1]){let b=p(-n*.5-.43,i,r*E*.5+.43*E),v=p(n*.5+.43,i,r*E*.5+.43*E);s.quad(t.solid,b,v,p(S,w,0),p(-S,w,0),h),s.tri(t.solid,p((n*.5+.43)*E,i,r*.5+.43),p((n*.5+.43)*E,i,-r*.5-.43),p(S*E,w,0),h)}y(t.solid,0,w,.01,2*S+.193,.162,.22,h),y(t.solid,n*.236,w-.32,-.67,.73,2.42,.79,l)}else y(t.solid,0,i+.142,0,n-.123,.22,r-.119,12685426),y(t.solid,-n*.27,i+.57,r*.17,n*.2,.83,1.74,t_);if(a){for(let S=1;S<u;S++){let E=i*S/u;if(y(t.solid,0,E,0,n+.207,.124,r+.207,l),o()>.65)continue;let b=n*(o()>.5?.225:-.225);for(let v of[-1,1]){y(t.solid,b,E+.07,v*(r*.5+.53),n*.46,.202,1.371,l),y(t.solid,b,E+1.055,v*(r*.5+1.08),n*.42,.064,.12,eh);for(let T=-4;T<=4;T++)y(t.solid,b+T*n*.052,E+.61,v*(r*.5+1.08),.044,.909,.067,eh)}}let w=o()<.4?12077094:2645336;for(let S of[-1,1]){y(t.solid,0,2.96,S*(r*.5+.742),n*.917,.24,1.73,w),y(t.solid,0,2.811,S*(r*.5+1.493),n*.921,.29,.181,w);for(let E=-2;E<=2;E++)y(t.solid,n*.179*E,2.963,S*(r*.5+.75),n*.078,.244,1.781,l)}}}function e_(s,t,e,i,n,r,o){let a=o()<.65?15526107:13747630,c=Aa(e),l=(g,p,y,A,_,M,w,S=t.solid)=>{let E=hr(-e.yaw),b=ur(-e.yaw);s.box(S,Te(c,[g*b+y*E,p,y*b-g*E]),[A,_,M],w,-e.yaw)},h=o(),u=h<.75?12241356:12954003,f=$2(r/3.8),m=(g,p,y)=>[c[0]+g*ur(e.yaw)-y*hr(e.yaw),c[1]+p,c[2]+y*ur(e.yaw)+g*hr(e.yaw)];l(0,-5.89,0,i+.788,12,n+.63,6645610),l(0,r+.116,0,i+1.99,.372,n+1.81,a);let d=()=>(x=Math.imul(x,1664525)+1013904223>>>0,x/4294967296),x=Math.floor(h*1e6);for(let g of[-1,1]){let p=g*i*.5,y=g*n*.5,A=d();s.quad(t.facade,m(-p,0,y),m(p,0,y),m(p,r,y),m(-p,r,y),u,[A,0,A+1,0,A+1,f/4,A,f/4]),s.quad(t.facade,m(p,0,y),m(p,0,-y),m(p,r,-y),m(p,r,y),u,[A,.5,A+1,.5,A+1,f/4+.5,A,f/4+.5]),l(i*.464*g,r*.5,0,.49,r,n+1.85,a),l(0,r*.5,g*n*.441,i+1.69,r,.49,a);for(let _=-2;_<=2;_++)l(_*i/6,r*.5,y+.16*g,.093,r,.297,12960438),l(p+.18*g,r*.5,_*n/6,.298,r,.089,8031634)}for(let g=0;g<f;g++){let p=r*g/f;if(l(0,p+.099,0,i+1.57,.258,n+1.61,a),g!==0){l(0,p+1.082,0,i+1.391,.065,n+1.375,5400181);for(let y of[-1,1]){let A=y*.494*i,_=n*.5*y;for(let M of[-1,1])if(l(A*M*.438,p+.596,_+y*.663,.056,1.04,.051,7372928),d()<.345){let w=A*M*.522;l(w,p+.527,_+y*.353,i*.218,.707,.32,4740184);for(let S=0;S<3;S++)s.ball(t.solid,m(w+(S-1)*i*.077,p+.984,_+y*.343),[.821,.426,.411],S===0?3099445:5203772,6,3)}}}else{l(0,3.13,0,i+2.896,.427,n+2.457,3555142);for(let y of[-1,1])l(0,3.01,(n*.5+1.269)*y,i+2.696,.061,.087,16763265,t.flat)}}l(-i*.22,r+1.218,0,i*.347,2.448,n*.792,13748407);for(let g=0;g<3;g++)l(i*.187,r+.62,-n*.226+g*2.36,i*.203,1.04,1.91,7831684)}function i_(s,t,e,i){Ym(s,t,e);let[n,r]=t.zones.bridge,o=r-n,a=new ie,c=t.main,l=m=>c.sample(Q(n,r,m)),h=13713694;for(let m of[.18,.82]){let d=l(m),x=d.wall+2.42;for(let g of[-1,1]){let p=x*g,y=ht(d,p,-.15),A=ht(d,p,70);y[1]=-2,A[1]=d.y+73.5,a.beam(e.solid,y,A,3.68,3.11,h),a.box(e.solid,[y[0],1.9,y[2]],[7.58,9.45,8.4],11051913,-d.yaw),a.box(e.solid,[y[0],-.85,y[2]],[7.86,3.26,8.73],4411213,-d.yaw),a.box(e.solid,[y[0],5.94,y[2]],[7.96,.83,8.87],6645867,-d.yaw),i.moor(y[0],y[2],9,9.9,-d.yaw,1.16,!0);for(let _ of[-1,1]){let M=ht(d,p+1.58*_,0,-1.62);a.box(e.solid,[M[0],d.y+36.11,M[2]],[.251,73.77,.277],15888187,-d.yaw)}a.box(e.solid,[A[0],A[1]+.24,A[2]],[3.955,.64,3.58],If,-d.yaw),a.ball(e.flat,[A[0],A[1]+.76,A[2]],[.24,.4,.24],16730657,8,5)}for(let g of[13.7,36.1,57.8,70.1]){let p=(y,A,_)=>{let M=ht(d,y,0,_);return M[1]=d.y+A,M};if(a.beam(e.solid,p(-x,g,0),p(x,g,0),2.144,2.677,h),g<60)for(let y of[-1,1])a.beam(e.solid,p(x*y,g+.7,0),p(-x*y,g+19.6,0),.916,.9,h)}}for(let m of[-1,1]){let d=g=>{let p=l(g),y=g<.18?Q(1,68,(g/.18)**1.6):g>.82?Q(1,68,((1-g)/.18)**1.6):8.3+59.7*((g-.5)/.32)**2,A=ht(p,m*(p.wall+1.45),0);return A[1]=p.y+y,A},x=Wt(113,d);a.tube(e.solid,x,.273,12139556,7);for(let g=1;g<59;g++){let p=g/59,y=l(p);if(t.gap.voidAt(y.s,1.3))continue;let A=ht(y,m*(y.wall+1.07),-.78);a.beam(e.solid,A,d(p),.139,.139,11027504),g%3===0&&a.box(e.solid,A,[2.774,.751,1.512],4673878,-y.yaw)}}s.addLocal(l(.5),a,1581);let[u,f]=t.zones.viaduct;for(let[m,d,x]of[[c,u,f],[t.roads[2],82,t.roads[2].L-83]]){let g=new ie,p=Math.floor((x-d)/29);for(let y=0;y<p;y++){let A=m.sample(Q(d,x,y/p)),_=m.sample(Q(d,x,(y+1)/p));for(let M of[-1,1]){let S=ht(A,(A.wall-.792)*M);g.box(e.solid,[S[0],S[1]-29.061,S[2]],[2.768,55.6,3.332],14072975,-A.yaw),g.grid(e.wall,13,1,(E,b)=>[...zi(ht(A,M*(A.wall-.263),-1.29),ht(_,M*(_.wall-.263),-1.29),E).map((v,T)=>T===1?v-b*(17.2-13.47*Math.sin(E*Zm)**.58):v),E*4,b*2],14072975)}}s.addLocal(m.sample((d+x)/2),g,900)}}function n_(s,t,e,i,n,r,o){let a=ur(n),c=hr(n),l=(f,m,d)=>[e[0]+(f*a+d*c)*i,e[1]+m*i,e[2]+(-f*c+d*a)*i],h=(f,m,d,x,g,p,y,A)=>s.box(f,l(m,d,x),[g*i,p*i,y*i],A,n),u=r()>.35?15657696:1587028;for(let f of[-1,1])s.grid(t.solid,6,2,(m,d)=>l(.159*f*(1-.407*(1-d))*(1-(1-m)**3),Q(-.021,.145,d)+.038*(1-m)**3,Q(-.5,.476,m)),u),s.grid(t.solid,6,1,(m,d)=>l(.16*f*d*(1-(1-m)**3),.149+.038*(1-m)**3,Q(-.5,.476,m)),15327699),s.tube(t.solid,Wt(8,m=>l(.154*f*(1-(1-m)**3),.1+.036*(1-m)**3,Q(-.5,.473,m))),i*.008,3423812,4);o?(h(t.solid,0,.176,.07,.185,.066,.414,uo),h(t.solid,0,.568,0,.008,.898,.01,eh),s.tri(t.solid,l(.005,.269,.408),l(.01,.943,.018),l(0,.276,.024),uo),s.tri(t.solid,l(0,.206,-.419),l(.006,.874,-.018),l(0,.216,-.034),r()<.3?16017971:15725553)):(h(t.solid,0,.168,.05,.226,.104,.657,uo),h(t.glass,0,.227,.067,.219,.062,.544,2638418),h(t.solid,0,.271,.084,.25,.034,.6,uo),h(t.glass,0,.302,.074,.163,.031,.356,1782596),h(t.solid,0,.338,.049,.195,.035,.381,uo),h(t.solid,0,.396,.095,.014,.134,.024,eh),s.ball(t.solid,l(.063,.405,.051),[i*.027,i*.026,i*.027],uo,7,4))}function s_(s,t,e){let[i,n,r]=e;for(let o=0;o<6;o++)s.tube(t.solid,[[i,n+o*4,r],[i,n+(o+1)*4,r]],a=>5.116-(o+a)*.443,o%2?16510946:13976349,18,!0);s.tube(t.solid,[[i,n+24,r],[i,n+24.66,r]],3.8,If,20,!0),s.tube(t.flat,[[i,n+24.66,r],[i,n+28.1,r]],1.87,16774857,16,!0),s.tube(t.solid,[[i,n+28,r],[i,n+30.67,r]],o=>2.8-o*2.732,12003363,20);for(let o=0;o<8;o++){let a=ve*o/8;s.box(t.solid,[i+1.93*ur(a),n+26.32,r+1.93*hr(a)],[.16,3.7,.16],If)}}function jm(s,t,e,i){zm(s,t,i);let n=Ue(630),{L:r,main:o,T:a}=t;for(let u=0;u<r;u+=135){let f=new ie;for(let m=0;m<6;m++){let d=u+22.5*m;if(d>=r)break;let x=d<411||d>r-370||d>6430&&d<6910,g=d>1458&&d<1918||d>3683&&d<4473||d>6028&&d<6358;if(!x&&!g)continue;let p=d>3660&&d<4476||d>6e3&&d<6400?-1:1;for(let y=0;y<3;y++){if(y===0&&d<=169||n()<.19)continue;let A=(x&&d>r-270?41:29)+y*31+n()*5,_=o.sample(d,p*A);if(e.distance(_.x,_.z)<23.1||(_.y=e.y(_.x,_.z)-1.95,_.y<1.1))continue;_.yaw+=Zm*.5*p;let M=(x?16:10)+n()*(x?25:8);x&&(n()<.42||d<257)?e_(f,i,_,14+n()*6,14.865,M,n):Qm(f,i,_,M,13+n()*6.7,11+n()*5,n,y===0)}}s.addLocal(o.sample(u+55),f,788)}for(let[u,f,m]of[[451,364,156],[1037,-790,242],[747,858,293],[1526,-311,197],[310,804,183],[1630,337,190]]){let d=new ie;for(let x=0;x<62;x++){let g=u+(n()-.5)*m*2,p=f+(n()-.5)*m*2,y=e.y(g,p);y<4||e.distance(g,p)<76||Qm(d,i,{x:g,y:y-4,z:p,yaw:n()*.713},8+n()*21,12+n()*9,11+n()*9,n)}s.addLocal({x:u,z:f},d,972)}let c=new ie,l=new Jc(s);for(let u=0;u<91;u++){let f=u<46?r-320+n()*979:6150+n()*605,m=-77-n()*298,d=o.sample(f,m);if(e.y(d.x,d.z)>-3||e.distance(d.x,d.z)<60)continue;let x=9+n()*32,g=n()*4;n_(l.boats,i,[d.x,0,d.z],x,g,n,u%3!==0),l.anchor(d.x,d.z,.336*x,x,g)}for(let u of[-1,1]){let f=o.sample(t.gap.end+10,u*21),m=u===1?439440:14698016,d=l.boats;d.tube(i.solid,[[f.x,-.46,f.z],[f.x,.78,f.z]],x=>1.37-.47*x,m,14,!0),d.tube(i.solid,[[f.x,.78,f.z],[f.x,1.31,f.z]],.72,15068910,12,!0);for(let x of[-1,1])d.beam(i.solid,[f.x+x*.58,1.29,f.z],[f.x+x*.16,2.87,f.z],.15,.14,m);d.ball(i.flat,[f.x,2.95,f.z],[.24,.29,.24],m,8,6),l.anchor(f.x,f.z,2.61,2.61,0)}for(let u of[-120,23,135,242]){let f=o.sample(u,-42);if(e.y(f.x,f.z)<-.3){l.moor(f.x,f.z,65,5.7,0,1.04,!0),c.box(i.solid,[f.x,1.042,f.z],[63,1.682,4.352],7364954);for(let m=-3;m<=3;m++)c.box(i.solid,[f.x+10*m,1.32,f.z],[.372,4.482,.415],4406585)}}let h=o.sample(539,-62);c.tube(i.cliff,[[h.x,-16,h.z],[h.x,15,h.z]],u=>38-u*24,12493447,15,!0),s_(c,i,[h.x,14.5,h.z]),c.flush(s.scene,!1,!1),i_(s,t,i,l),l.finish()}var{sin:wa,cos:r_,max:_S,min:Jm,abs:o_,PI:ba,sqrt:AS,floor:MS,ceil:a_}=Math,as=1712682,ih=14286636,Km=16730645,Pf=13883090,Ps=4804175,$m=15527143;function l_(s,t,e,i,n,r,o=8,a=Ps){let c=_a(i,e),l=Math.hypot(...c),h=[-c[2]/l*r,0,c[0]/l*r],u=(f,m,d)=>Te(zi(e,i,f),[d*h[0],m*n,d*h[2]]);for(let f of[-.5,.5]){for(let m of[0,1])s.beam(t,u(0,m,f),u(1,m,f),.086,.087,a);for(let m=0;m<o;m++)s.beam(t,u(m/o,m%2,f),u((m+1)/o,(m+1)%2,f),.063,.067,a)}for(let f of[0,.5,1])s.beam(t,u(f,1,-.5),u(f,1,.5),.114,.115,a)}function Lf(s,t,e,i,n=6.84){let r=e.wall+1.19;for(let o of[-1,1]){let a=r*o;Ot(s,t.solid,e,a,n*.512,0,1.07,n+1.17,1.24,as),Ot(s,t.solid,e,a-o*.613,n*.581,0,.226,n*.97,.706,Pf),Ot(s,t.flat,e,a-o*.577,n*.325,-.696,.164,n*.732,.061,ih),Ot(s,t.solid,e,a,1.045,0,1.753,2.4,2.116,Ps);for(let c=0;c<3;c++)Ot(s,t.flat,e,a,1.074+.31*c,-1.067,1.674,.111,.044,c===0?Km:ih);s.beam(t.solid,ht(e,a,1.3,3.87),ht(e,a,n*.923,-.11),.264,.23,Ps)}l_(s,t.solid,ht(e,-r,n),ht(e,r,n),1.49,1.45,33,Ps),Ot(s,t.solid,e,0,n+1.01,0,2*r+1.2,2.08,1.706,as),Ot(s,t.flat,e,0,n-.046,-.794,r*2+1.12,.091,.136,ih),Ot(s,t.solid,e,0,n+2.125,0,2*r+1.361,.162,1.92,Pf);for(let o of[-1,1])ao(s,t,i,e,0,n+1.012,o*.866,r*2+.911,2.011,0,o>0);for(let o=-r+1.95;o<r;o+=3.6)Ot(s,t.flat,e,o,n-.087,0,1.92,.053,.26,16775388)}function Nf(s,t,e,i,n,r,o,a,c,l=1){let h=ht(e,i,n,r-o/2),u=ht(e,i,n,r+o/2),f=c?1:0,m=1-f;s.grid(t.crowd,26,1,(d,x)=>[...Te(zi(h,u,d),[0,a*x,0]),Q(f,m,d),x],(d,x)=>{let g=l*(.816+.153*wa(d*71.33+r*.717+e.x+.137*e.z)+.166*x);return[g,g,g]})}function c_(s,t,e,i,n,r=6,o=!0){let a=i*(e.wall+3.1),c=12.1;for(let l=0;l<r;l++){let h=a+l*i*1.24,u=.75+l*.724;Ot(s,t.solid,e,h,u-.247,0,1.239,.426,c,l%2?6711664:8619653),Nf(s,t,e,h,u-.115,(n()-.5)*1.31,11.09+n()*1.064,2.52+n()*.376,n()>.53,.69+n()*.18)}for(let l of[-c/2,c/2])s.beam(t.solid,ht(e,a,.041,l),ht(e,a+i*(r*1.24),r*.72,l),.173,.3,Ps),Ot(s,t.solid,e,a+i*r*1.24,4.6,l,.229,9.2,.226,Pf);if(o){let l=a-i*1.465,h=a+i*r*1.3,u=3.482+r*.733;for(let f of[-c/2+.261,c/2-.261])s.beam(t.solid,ht(e,l,u+.831,f),ht(e,h,u,f),.27,.194,Ps),s.beam(t.solid,ht(e,l+i*2.25,u+.651,f),ht(e,h,u-1.316,f),.12,.144,Ps);for(let f=0;f<2;f++){let m=f*c/2-c/2;s.grid(t.solid,2,6,(d,x)=>ht(e,Q(l,h,d),u+1.155-d*.817+.738*wa(x*ba),m+c/2*x),16249832)}Ot(s,t.solid,e,l,u+.956,0,.241,.413,c,as),ao(s,t,"brand",e,l-i*.146,u+.812,0,11.96,.721,i*ba*.5,!0)}}function h_(s,t,e,i,n=!1){let r=i*(e.wall+.897),o=n?9.1:6.42;Ot(s,t.solid,e,r,o/2,0,.134,o+.35,.134,Ps),Ot(s,t.solid,e,r,.528,0,.225,1.724,.225,3159616),s.beam(t.solid,ht(e,r,o,0),ht(e,r-i*2.29,o+.38,0),.121,.114,7239553),Ot(s,t.solid,e,r-i*2.497,o+.36,0,1.371,.166,.579,as),Ot(s,t.flat,e,r-i*2.497,o+.267,0,.941,.075,.417,16775638)}function u_(s,t,e,i,n,r=0,o=1){let a=Math.sign(i),c=6.64*o;Ot(s,t.solid,e,i,r+c*.5,0,.064,c,.064,4277843);let l=t.atlas.uv(n,a>0);s.grid(t.pennant,3,7,(h,u)=>{let f=o*h*(.856+.187*wa(u*ba));return[...ht(e,i+f*.5*a,r+c*(.231+.755*u)-f*u**7*.448,f+wa(u*6.27)*h*.14),Q(l[0],l[2],h),Q(l[1],l[5],u)]})}function f_(s,t,e,i,n=12){let r=i*(e.wall+.63),o=2.881;for(let a of[-n*.5,0,n*.5])Ot(s,t.solid,e,r,o*.5+.554,a,.083,o,.082,3357243),s.beam(t.solid,ht(e,r,o+.535,a),ht(e,r-i*.42,o+1.043,a),.078,.079,3357243);s.quad(t.wire,ht(e,r,1,-n*.5),ht(e,r,1,n*.5),ht(e,r,o+.535,n*.5),ht(e,r,o+.535,-n*.5),$m,[0,0,n*1.29,0,n*1.29,3.15,0,3.15]);for(let a of[1.074,o+.54])Ot(s,t.solid,e,r,a,0,.106,.073,n,as)}function d_(s,t,e,i,n){let r=a_((n-i)/3.36),o=(l,h,u=0)=>{let f=h*ba;return ht(l,(l.wall+.78+u)*r_(f),1.93+(8.15+u)*wa(f))},a=l=>e.sample(Q(i,n,l)),c=Wt(r+1,a);s.grid(t.wall,24,r,(l,h,u,f)=>[...o(c[f],l),l*7,h*38],(l,h)=>{let u=.132+.214*(1-J(0,.09,Jm(h,1-h)));return[u*.82,u*.92,u]});for(let l of[-1,1])for(let h=0;h<r;h++){let u=c[h],f=c[h+1],m=l*(u.wall+.76),d=l*(f.wall+.76);s.quad(t.solid,ht(u,m,0),ht(f,d,0),ht(f,d,2.2),ht(u,m,2.2),3028286);for(let g of[1.43,1.73])s.quad(t.flat,ht(u,m*.99,g),ht(f,d*.99,g),ht(f,d*.99,g+.092),ht(u,m*.99,g+.092),l>0?3791359:16746560);let x=l*6.15;h%4!==0&&(s.beam(t.flat,ht(u,x,8.83),ht(f,x,8.83),.42,.099,16774089),s.beam(t.flat,ht(u,l*11.7,6.24),ht(f,l*11.7,6.24),.121,.117,16750669)),h%11===3&&ao(s,t,"arrow",u,m*.946,2.401,0,1.454,1.372,l*1.12,l===1)}for(let l=0;l<=r;l+=4){let h=c[l];s.tube(t.solid,Wt(25,u=>o(h,u,-.17)),.179,5396578,5)}for(let l=0;l<2;l++){let h=c[l*r];s.grid(t.wall,28,2,(u,f)=>[...o(h,u,7.5*f),u*6,f],6515048),s.grid(t.wall,28,5,(u,f)=>[...o(a(l===0?.21*f:1-.21*f),u,7.5),u*7,f*4],5461843),s.tube(t.flat,Wt(31,u=>o(h,u,.2)),.115,l?ih:16749358,6);for(let u of[-1,1]){Ot(s,t.wall,h,u*(h.wall+6.31),3.1,0,10.16,8.2,5.11,7830134);for(let f=0;f<4;f++)Ot(s,t.flat,h,u*(h.wall+2.063),1.22+f*1.42,l?2.66:-2.66,1.314,.574,.111,f%2?as:Km)}Is(s,t,"district2",h,0,12.63,l?2.3:-2.3,13.73,2.76,l?ba:0,!1,!1)}}function t0(s,t,e){let{main:i,roads:n,L:r,T:o,inside:a,zones:c,open:l}=t,h=Ue(27354),u=new ie,f=i.sample(0);Lf(u,e,f,"start",6.53);for(let x=-16;x<16;x++)for(let g=0;g<3;g++){let p=x*.75;u.quad(e.stripe,ht(f,p,.016,g*.728),ht(f,p+.75,.016,g*.728),ht(f,p+.75,.016,(g+1)*.728),ht(f,p,.016,(g+1)*.728),(g+x)%2?as:$m)}for(let[x,g]of[[-8,-3.4],[-11,3.4],[-18,-3.4],[-21,3.4],[-30,0],[-38,-3.4],[-41,3.4],[-48,-3.4],[-51,3.4]]){let p=i.sample(x);for(let y of[-1,1])Ot(u,e.stripe,p,g+y*1.58,.016,1.733,.133,.006,1.447,15330016),Ot(u,e.stripe,p,g+y*1.58,.016,-1.877,.133,.006,1.042,13355708);Ot(u,e.stripe,p,g,.016,2.487,3.279,.008,.141,16052970),Ot(u,e.stripe,p,g,.016,-2.421,1.325,.008,.137,15774005)}Ot(u,e.solid,f,0,5.947,-.433,6.073,1.09,.564,922137);let m=[];for(let x=-2;x<=2;x++){let g=x*1.12;u.ball(e.solid,ht(f,g,5.947,-.752),[.463,.463,.13],329483,12,6);let p=new ae(new ia(.345,24),new fn({color:7476758,toneMapped:!1}));p.position.set(...ht(f,g,5.947,-.89)),p.rotation.y=-f.yaw,m.push(p),s.scene.add(p)}s.bulbs=m;for(let x of[16,184,840,1612,2678,3661,4632,5524,6525,7132]){let g=i.sample(x),p=new ie;x>300&&x!==840&&Lf(p,e,g,"district"+([1612,2678,0,6525,3661,5524,7132].indexOf(x)>=0?[1612,2678,0,6525,3661,5524,7132].indexOf(x):6),7.21),x===184&&Lf(p,e,g,"track",7.428),s.addLocal(g,p,575)}for(let x of t.cuts){let g=new ie,p=i.sample(x.start-43);Is(g,e,"cut",p,x.side*(p.wall+1.7),3.04,0,6.428,1.64,x.side*.29);let y=x.sample(89);for(let A of[-1,1])Ot(g,e.solid,y,A*(y.wall+.35),3.05,0,.347,6.21,.387,as),Ot(g,e.flat,y,A*(y.wall+.336),2.99,0,.435,5.853,.171,2293211);Ot(g,e.solid,y,0,6.366,.169,2*y.wall+1.16,1.51,.348,as),ao(g,e,"cut",y,0,6.37,-.025,6.127,1.425);for(let A=0;A<4;A++){let _=i.sample(x.start-6+11*A),M=8.514*x.side;for(let w of[-1,1]){let S=M+w*.714;g.quad(e.stripe,ht(_,S,.018,-.763),ht(_,S+.39,.018,-.763),ht(_,M+.53,.018,1.12),ht(_,M+.14,.018,1.12),1239491)}}s.addLocal(p,g,540)}s.addLocal(f,u,825);let d=new ie;d_(d,e,i,...c.tunnel),s.addLocal(i.sample((c.tunnel[0]+c.tunnel[1])*.5),d,716);for(let x=0;x<r;x+=108){let g=new ie;for(let p=0;p<9&&x+12*p<r;p++){let y=x+12*p,A=i.sample(y),_=Sf(y,r),M=y<103||y>r-138,w=y>6410&&y<6854||y>3750&&y<4221;if(!(i.gap.voidAt(y,47)||a(y,"tunnel",11)))for(let S of[-1,1]){let[E,,b]=ht(A,S*A.wall);if(l(i,y,S,E,b,4))continue;let v=(y>6520&&y<6607||y>3900&&y<3980)&&S<0;(M&&o_(A.k)<.004&&Math.min(y,r-y)>8&&(S===1||y>r-95||y>45&&y<90)||v)&&(c_(g,e,A,S,h,S===1?6:4,S===1||v),f_(g,e,A,S)),(_&&p%2===0||w&&p%3===0||p===3&&x%3===0&&h()<.34)&&Jm(y,r-y)>7&&u_(g,e,A,S*(A.wall+1.32),"flag"+(S>0?0:2),0,_?1.17:.97),!M&&(_||w||p%3===0&&h()>.742||a(y,"bridge"))&&p%3===0&&h_(g,e,A,S,_||w||a(y,"bridge")),w&&S===1&&p%3!==0&&Nf(g,e,A,S*(A.wall+2.48),-.233,0,10.1,2.73,p%2===0,.9),_&&!M&&p%2===0&&S===-1&&Nf(g,e,A,S*(A.wall+1.73),.007,0,9.27,2.636,p%4===0,.84)}}s.addLocal(i.sample(x+54),g,514)}}function nh(s,t,e,i,n=null){let r=t.geometry,o=r.attributes.position.array,a=r.attributes.color?.array,c=s.group(e),l=c.p.length/3,h=new Map,u=[],f=new Uint32Array(o.length/3);for(let d=0,x=0;d<o.length;d+=3,x++){let g=o[d],p=o[d+1],y=o[d+2],A=i?((Math.round(g/i)+100)*256+Math.round(p/i))*512+Math.round(y/i):x,_=h.get(A),M=(a?.[d]??1)*(n?.[0]??1),w=(a?.[d+1]??1)*(n?.[1]??1),S=(a?.[d+2]??1)*(n?.[2]??1);if(_===void 0)_=c.p.length/3,h.set(A,_),c.p.push(g,p,y),c.c.push(M,w,S),c.u.push(0,0),u.push(1);else{let E=_*3;c.p[E]+=g,c.p[E+1]+=p,c.p[E+2]+=y,c.c[E]+=M,c.c[E+1]+=w,c.c[E+2]+=S,u[_-l]++}f[x]=_}for(let d=0;d<u.length;d++){if(u[d]===1)continue;let x=1/u[d];for(let g=(d+l)*3;g<(d+l)*3+3;g++)c.p[g]*=x,c.c[g]*=x}let m=r.index.array;for(let d=0;d<m.length;d+=3){let x=f[m[d]],g=f[m[d+1]],p=f[m[d+2]];x!==g&&x!==p&&g!==p&&c.i.push(x,g,p)}}function e0(s,t,e,i,n,r,o,a){let c=new Ie,l=new ie,h=he(16777215,.401,.352,{envMapIntensity:.771});for(let u of t.children){if(!u.isMesh||u.isSprite)continue;let f=u.material;if(f===e||f===r)nh(l,u,f===e?e:o.glass,.043);else if(f===i||f===n||f===o.white)nh(l,u,f,.0139);else if(f===o.black||f===o.glass)nh(l,u,o.glass,.049);else if(!f.transparent){let m=f.color.toArray();f===o.grille&&(m=[.016,.022,.031]),f.map&&f!==o.grille&&(m=[.014,.014,.022]),nh(l,u,h,.051,m)}}for(let u of[-1,1])for(let f of s.axles){let m=(p,y,A)=>[u*(s.track+s.tire*A),s.radius*(1+y*Math.sin(p*ve)),f+s.radius*y*Math.cos(p*ve)],d=s.id===1?9859908:s.id===3?7368823:3750723,x=[[.964,-.44],[.998,.353],[.921,.455],[.791,.5],[.737,.488],[.646,.474],[.461,.474],[.31,.475],[0,.452]],g=[1513242,1579036,1973794,1908e3,d,3486779,3158067,d,d];l.grid(h,20,x.length-1,(p,y,A,_)=>m(p,...x[_]),(p,y,A,_)=>g[_])}return l.flush(c,!0,!0),c.add(a.clone()),c.visible=!1,c}var{min:PS,max:NS,sin:fo,cos:sh,PI:US,abs:kS}=Math;function i0(s,t,e,i,n){let{matte:r,black:o,rubber:a,chrome:c,glass:l,silver:h,dark:u}=n,[f,m,d,x]=t.glass,g=Q(m,d,.554),p=Un(t.roof,g,2),y=e*g,A=p-.38,_=.347,M=p-.202,w=he(16777215,.478,.12,{envMapIntensity:.477}),S=t.paint;s.box(r,[0,A-.193,y-.094],[1.367,.112,1.46]);let E=e*f+.354;s.ball(a,[0,A-.11,E],[.717,.17,.35],9212578,23,8),s.ball(o,[-_,A-.025,E+.139],[.264,.147,.222],7829888,20,8),s.box(r,[0,A-.161,y-.234],[.221,.18,.91]),s.box(a,[0,A-.174,y+.305],[1.339,.423,.156]);for(let D of[-1,1]){let U=_*D;s.ball(r,[U,A-.033,y+.159],[.224,.296,.088],11053224,15,9),s.ball(u,[U,M-.023,y+.167],[.144,.142,.072],6515061,16,8),s.box(o,[U,M-.123,y+.154],[.222,.237,.063],6316128,0,-.033);for(let k of[-1,1])s.ball(a,[U+.173*k,A-.056,y+.077],[.061,.19,.126],7632762,11,8),s.beam(w,[U+.106*k,A+.074,y+.096],[U+.074*k,A-.188,y+.051],.035,.014,S),s.box(o,[U+.073*k,A+.065,y+.074],[.068,.034,.019]);s.tube(r,[[D*.596,A-.228,y+.35],[D*.577,p-.165,y+.299],[D*.467,p-.114,y+.294],[D*.031,p-.098,y+.276]],.03,9346214),s.beam(o,[D*.558,A-.088,y+.246],[.054*D,p-.099,y+.288],.03,.047),s.box(r,[D*.691,A-.187,y-.062],[.077,.227,1.147]);let L=k=>{let B=.714-.693*k,j=f+.028+.014*fo(k*2.1);return i(j,B,D,.011)};s.tube(r,Wt(19,L),.008,11579568,5),s.tube(o,[i(f+.008,.551,D,.014),L(.59)],.007,10066329,5)}let b=[-_,M,y-.026];s.ball(w,b,[.129,.14,.157],12436936,26,15),s.grid(o,17,4,(D,U)=>{let L=(D-.5)*2.958,k=1-.05*(2*U-1)**2;return Te(b,[.134*fo(L)*k,-.046+U*.083,-.161*sh(L)*k])},9081243),s.tube(w,Wt(21,D=>Te(b,[.135*fo((D-.5)*4.85),.039,-.156*sh((D-.5)*4.85)])),.008,S,6),s.tube(w,Wt(17,D=>Te(b,[0,.14*sh((D-.5)*2.41),.156*fo((D-.5)*2.41)])),.012,2304567,5),s.ball(r,[-_,A-.1,y-.024],[.212,.181,.147]);let v=[-_,A-.013,y-.374];s.tube(a,Wt(29,D=>Te(v,[.157*sh(D*ve),.148*fo(D*ve),-.046*fo(D*ve)])),.022),s.ball(r,v,[.064,.052,.029]);for(let D of[-1,1]){let U=Te(v,[D*.144,.044,-.018]);s.beam(u,[-_+D*.161,A-.056,y-.073],U,.087,.081),s.ball(r,U,[.038,.052,.058]),s.beam(o,v,U,.034,.022)}let T=i(m-.036,0,1,-.049);s.box(r,T,[.215,.066,.041]),s.box(l,Te(T,[0,0,.022]),[.193,.048,.006]),s.beam(o,T,Te(T,[0,.044,-.027]),.028,.022)}function n0(){let s=he(596006,.101,.418,{envMapIntensity:1.428,transparent:!0,opacity:.558,depthWrite:!1});return s.forceSinglePass=!0,s.onBeforeCompile=t=>{t.fragmentShader=t.fragmentShader.replace("#include <opaque_fragment>",`
       float grazing=1.-max(dot(normal,normalize(vViewPosition)),0.);
       diffuseColor.a=clamp(diffuseColor.a+.40*pow(grazing,2.)+.22*smoothstep(.38,1.4,length(outgoingLight)),0.,.974);
       #include <opaque_fragment>
    `)},s}var oe=[1,1,1],Ii=s=>[s,s,s];var{sin:Fe,cos:Qi,max:Sa,min:Uf,abs:li,PI:ni,sqrt:p_}=Math,rh;function Ta(){if(rh)return rh;let s=gi(256,256,t=>{t.fillStyle="#424751",t.fillRect(0,0,256,256);for(let e=-1;e<=17;e++)for(let i=-1;i<=14;i++){let n=e*16+i%2*8,r=i*256/14;t.beginPath();for(let o=0;o<6;o++)t.lineTo(n+7.7*Fe(o*ni/3),r+8.2*Qi(o*ni/3));t.closePath(),t.fillStyle="#06080b",t.fill(),t.strokeStyle="#24282d",t.lineWidth=1.2,t.stroke()}});return s.wrapS=s.wrapT=ii,rh={dark:he(1514016,.34,.48),matte:he(790033,.49,.12),rubber:he(1842722,.72,.08),chrome:he(12962255,.213,.89),silver:he(7831431,.27,.77),glass:he(330513,.067,.54,{envMapIntensity:1.64}),black:he(1052948,.19,.52,{envMapIntensity:1.38}),slot:xi(526864),white:xi(15989503),grille:he(10921644,.64,.28,{map:s}),shadow:oo([[0,.95],[.48,.89],[.68,.63],[.81,.34],[1,0]]),glow:oo([[0,1],[.12,.85],[.29,.41],[.53,.14],[1,0]])},rh}function m_(s){let t=gi(512,132,(e,i,n)=>{e.fillStyle="#0d1118",e.fillRect(0,0,i,n),e.strokeStyle="#67727a",e.lineWidth=4,e.strokeRect(4,4,i-8,n-8),e.fillStyle="#1752b0",e.fillRect(10,10,27,n-20),e.textAlign="center",e.fillStyle="#e5edf3",e.font='900 86px "Barlow Condensed",sans-serif',e.fillText("PL "+String(s.number).padStart(2,"0")+"  "+s.badge,i/2+12,103,394),e.fillStyle="#909798";for(let r of[58,460])for(let o of[20,112])e.beginPath(),e.arc(r,o,4,0,ve),e.fill()});return he(16777215,.37,.23,{map:t})}function g_(s,t){let{rubber:e,silver:i,chrome:n,matte:r,dark:o,black:a}=Ta(),c=s.radius,l=s.tire*.5,h=he(s.rim,.184,.77,{envMapIntensity:1.12}),u=he([16754944,14822161,16760070,15485715,13897737][s.id],.38,.42),f=new ie,m=new ie,d=c-.067,x=gi(2048,128,(v,T,D)=>{v.fillStyle="#191b20",v.fillRect(0,0,T,D),v.fillStyle="#303136",v.fillRect(0,23,T,1),v.fillRect(0,D-20,T,3);for(let U=0;U<2;U++)v.save(),v.translate(U*T/2,0),v.font='italic 900 52px "Barlow Condensed",Arial',v.textAlign="left",v.fillStyle="#404146",v.fillText("STRATOS",15,86),v.font='800 26px "Barlow",Arial',v.fillText("P \u2022 C O R S A",227,75),v.fillText("315 / 30 ZR 21    105 Y",475,77),v.fillText("RADIAL    TUBELESS",740,77),v.restore()});x.wrapS=ii;let g=he(16777215,.63,.025,{map:x});function p(v,T,D,U=52,L=oe){v.grid(T,U,D.length-1,(k,B,j,V)=>{let[O,W]=D[V];return[O,Qi(ve*k)*W,Fe(ve*k)*W,k,B]},L)}p(f,e,[[-l+.021,.001],[-l,.23],[-l,.306],[-l+.007,c-.018],[-l+.021,c-.004],[-l+.04,c],[l-.04,c],[l-.021,c-.004],[l-.013,c-.012],[l-.006,c-.023]],52),p(f,g,[[l-.014,c-.012],[l-.005,c-.021],[l,c-.032],[l+.001,c-.047],[l,c-.057],[l-.003,c-.067]],56);for(let v of[-.085,-.034,.034,.085])p(f,r,[[v-.004,c+9e-4],[v+.004,c+9e-4]],48);p(f,r,[[l-.106,0],[l-.106,d],[l-.009,d]],48),p(f,h,[[l-.061,d-.024],[l-.007,d-.018],[l+.001,d-.012],[l+.006,d-.006],[l+.002,d-.001],[l-.018,d+.005]],56),p(f,n,[[l+.0064,d-.0075],[l+.0064,d-.004]],56,Ii(.66)),p(f,n,[[l+.001,d-.013],[l+.001,d-.011]],56,Ii(.49)),p(m,i,[[l-.084,.063],[l-.084,.223],[l-.072,.226],[l-.071,.09],[l-.067,.088],[l-.067,.019]],48,Ii(.215));for(let v=0;v<29;v++){let T=v*ve/29;for(let D of[.149,.175,.2]){let U=T+D*3.6,L=D*Qi(U),k=D*Fe(U);m.quad(r,[l-.07,L-.005,k],[l-.07,L,k-.005],[l-.07,L+.005,k],[l-.07,L,k+.005])}}for(let v of[1,-1]){let T=v*.081;m.box(u,[l-.059,T,.187],[.056,.09,.046],oe,0,v*-.36)}m.box(u,[l-.056,0,.197],[.057,.157,.073],oe);for(let v=0;v<3;v++)m.box(r,[l-.026,.048-v*.047,.203],[.004,.036,.007],oe,0,-.22);let{spokes:y,duo:A}=s;function _(v,T,D,U){let L=[0,-Fe(v[3]),Qi(v[3])],k=[[-.5,-.023],[-.56,-.008],[-.467,0],[-.37,.003],[.37,.003],[.467,0],[.56,-.008],[.5,-.023],[-.5,-.023]],B=(j,V,O)=>{let[W,lt]=k[V];return[j[0]+lt,j[1]+W*O*L[1],j[2]+W*O*L[2]]};f.grid(h,8,1,(j,V,O,W)=>W?B(T,O,U):B(v,O,D),j=>Ii(.43+.56*Fe(ni*j))),f.beam(i,B(v,2,D),B(T,2,U),.0027,.0029,Ii(.665),[1,0,0])}for(let v=0;v<y;v++){let T=ve*v/y,D=(B,j,V)=>[l-V,j*Qi(B),j*Fe(B),B],U=D(T,.031,.036),L=D(T,.098,.016),k=y>7?.032:A?.055:.067;_(U,L,k*.704,k);for(let B=0;B<(A?2:1);B++){let j=A?B?1:-1:0,V=A?j*(y>7?.12:A===2?.267:.192):s.id===1?.142:-.112,O=D(T+j*.128*(y>7?.58:1),.096,.016),W=D(T+V*.57,.193,.002),lt=D(T+V,d-.008,.009),ot=A?y===10?.011:.02:.051;_(O,W,k*(A?.52:.935),ot),_(W,lt,ot,ot*(A?.875:1.233))}}p(f,h,[[l-.046,0],[l-.042,.066],[l-.02,.053],[l-.02,0]],24),p(f,a,[[l-.015,.033],[l-.013,0]],16),p(f,n,[[l-.012,.027],[l-.012,.023]],18),p(f,h,[[l-.012,.02],[l-.005,.017],[l-.005,.003]],6);for(let v=0;v<5;v++){let T=ve*v/5;f.ball(n,[l-.018,.043*Qi(T),.043*Fe(T)],[.007,.006,.006],oe,5,3)}let M=new Ie,w=new Ie;f.flush(M,!1,!0),m.flush(w,!1,!0);let S=[],E=[];for(let v of[-1,1]){let T=new Ie;T.scale.x=v,t.add(T);let D=[M,w].map(U=>{let L=new sn(new Float32Array(32),16);L.setUsage(rs);for(let k of U.children){let B=new jo(k.geometry,k.material,2);B.instanceMatrix=L,B.receiveShadow=!0,B.boundingSphere=new $e(new z(s.track,c,0),2.63),T.add(B)}return L});E.push(D)}for(let v of[0,1])for(let T of[-1,1]){let D=new Ie,U=new Ie;D.position.set(s.track*T,c,s.axles[v]),D.scale.x=T;let L=new ae(new ti(.758,.861),new fn({color:131592,map:Ta().shadow,transparent:!0,opacity:.9,depthWrite:!1}));L.rotation.x=-ni/2,L.position.set(s.track*T,.026,s.axles[v]),t.add(L),S.push({knuckle:D,wheel:U,axis:v,side:T,shadow:L})}let b=new xe;return S.commit=()=>{for(let{knuckle:v,wheel:T,axis:D,side:U}of S){let[L,k]=E[U<0?0:1];v.updateMatrix(),T.updateMatrix(),b.makeScale(U,1,1).multiply(v.matrix),b.toArray(k.array,D*16),b.multiply(T.matrix).toArray(L.array,D*16),D&&(L.needsUpdate=!0,k.needsUpdate=!0)}},S.commit(),S}function x_(s,t){let e=t.len/2;for(let[i,n]of s.groups){let u=function(d,x){let g=Math.min(d,x)*1e6+Math.max(d,x);if(h.has(g))return h.get(g);let p=r.length/3;h.set(g,p);for(let y=0;y<3;y++)r.push((r[d*3+y]+r[x*3+y])*.5),a.push((a[d*3+y]+a[x*3+y])*.5);for(let y=0;y<2;y++)o.push((o[d*2+y]+o[x*2+y])*.5);return p},f=function(d,x){return Sa(li(r[d*3]-r[x*3]),li(r[d*3+1]-r[x*3+1]),li(r[d*3+2]-r[x*3+2])*.62)},m=function(d,x,g,p=0){if(p>7){l.push(d,x,g);return}let y=f(d,x),A=f(x,g),_=f(g,d),M=Sa(y,A,_);if(M<.102){l.push(d,x,g);return}if(M===A){let S=d;d=x,x=g,g=S}else if(M===_){let S=g;g=x,x=d,d=S}let w=u(d,x);m(d,w,g,p+1),m(w,x,g,p+1)},r=n.p,o=n.u,a=n.c,c=n.i,l=[],h=new Map;for(let d=0;d<c.length;d+=3){let x=c[d],g=c[d+1],p=c[d+2];Uf(li(r[x*3+2]),li(r[g*3+2]),li(r[p*3+2]))>e-.63?m(x,g,p):l.push(x,g,p)}n.i=l;for(let d=0;d<r.length;d+=3){let x=r[d],g=r[d+1],p=r[d+2],y=p>0?1:-1,A=J(e-.49,e-.014,li(p));if(A>0){let _=[1,.71,1.07,1.03,.63][t.id],M=li(x)**3*(y>0?.231:.264)*_,w=y>0?.033*Math.exp(-((g-.61)**2)/.008)+.083*(1-J(.092,.235,g)):.044*Math.exp(-((g-.31)**2)/.011)+.026*J(.43,.67,g);r[d+2]-=y*A*(M+w),r[d]=x*(1-A*.037*(1-J(.12,.44,g)))}if(i.isMeshStandardMaterial){let _=.69+.31*J(.08,.445,g);a[d]*=_,a[d+1]*=_,a[d+2]*=_}}}}function s0(s){let{id:t,shape:e,roof:i,axles:n,radius:r}=s,o=s.len/2,a=s.width/2,{dark:c,matte:l,chrome:h,silver:u,rubber:f,glass:m,black:d,white:x,slot:g,grille:p,shadow:y,glow:A}=Ta(),_=new sa({color:s.paint,metalness:t===4?.34:.635,roughness:.199,clearcoat:1,clearcoatRoughness:.09,vertexColors:!0,side:Ce,envMapIntensity:1.13}),M=xi(16718130),w=he(5767697,.19,.38),S=xi(5046282),E=new Ie,b=new Ie,v=new ie;E.add(b);let T=r+.036,D=.139,U=R=>Un(e,R,1)*a,L=R=>Un(e,R,3),k=R=>Un(e,R,2),B=R=>Uf(...n.map(P=>li(R-P)));function j(R){let P=B(R);return P<=T?r+p_(Sa(0,T*T-P*P))+.011:P<T+.035?Q(r+.011,D,J(T,T+.035,P)):D}function V(R,P){let Y=k(R),Z=L(R);return Q(Y,Z,J(.39,.856,li(P)))-.013*J(0,.5,li(P))-.071*J(.83,1.02,li(P))+.012*Math.exp(-((li(P)-.792)**2)/.006)}function O(R,P,Y=0){return[P*U(R),V(R,P)+Y,o*R]}function W(R,P,Y,Z=0){let at=j(o*R),$=V(R,.905),K=B(o*R),Dt=Q($,at,P),fe=be(($-Dt)/Sa(.001,$-D)),St=Sa(0,Dt-r-.011),Ee=Math.hypot(K,St),Re=1-J(T+.003,T+.149,Ee),ci=Fe(ni*fe)**2*J(.383,.773,fe),wi=Un([[0,.905],[.084,.956],[.201,.988],[.361,.997],[.777,.962],[1,.948]],fe)-ci*(t===0?.0386:t===2?.032:.025);return wi=Q(wi,1.004,Re*(1-(1-P)**3)),[Y*(U(R)*wi+Z),Dt,o*R]}let lt=Wt(84,R=>R*2-1);for(let R of n){for(let P=0;P<=34;P++)lt.push((R+T*Qi(ni*P/34))/o);for(let P of[-1,1])for(let Y of[.006,.019,.033,.037,.075])lt.push((R+P*(T+Y))/o)}lt.push(...e.map(R=>R[0]));let ot=Array.from(new Set(lt.map(R=>+R.toFixed(6)))).sort((R,P)=>R-P),Mt=[-.905,-.87,-.8,-.731,-.64,-.51,-.43,-.31,-.17,0,.17,.31,.43,.51,.64,.731,.8,.87,.905],$t=(R,P)=>J(s.glass[0]-.009,s.glass[0]+.083,R)*(1-J(s.glass[3]-.14,s.glass[3]+.008,R))*(1-J(.62,.849,li(P)));v.grid(_,Mt.length-1,ot.length-1,(R,P,Y,Z)=>O(ot[Z],Mt[Y],-.441*$t(ot[Z],Mt[Y])),(R,P,Y,Z)=>Ii(1-.99*J(.001,.22,$t(ot[Z],Mt[Y]))),!0);for(let R of[-1,1]){v.grid(_,17,ot.length-1,(P,Y,Z,at)=>W(ot[at],P,R),P=>Ii(1-.28*P*P),R>0),v.grid(l,1,ot.length-1,(P,Y,Z,at)=>{let $=W(ot[at],1,R);return $[0]-=P*.31*R,$[1]-=P*.026,$},oe,R>0);for(let P of n){let Y=Wt(40,at=>{let $=P-T*Qi(ni*at);return[R*(U($/o)*1.002+.003),r+.011+T*Fe(at*ni),$]});for(let at of[-1,1]){let $=P+at*(T+.035),K=[R*U($/o)*.995,D,$];at<0?Y.unshift(K):Y.push(K)}v.tube(_,Y,t===1||t===4?.017:.008,oe,6);let Z=Y.slice(1,-1);v.grid(g,1,Z.length-1,(at,$,K,Dt)=>[R*.869,Q(.18,Z[Dt][1],at),Z[Dt][2]])}}v.box(l,[0,.145,0],[1.57,.082,s.len-.21]);for(let R of[-1,1]){v.grid(_,28,4,(P,Y)=>{let Z=P*2-1;return[U(R)*Z*(.95+.05*Fe(ni*Y)),Q(.125,V(R,Z*.906),Y),R*o]},Ft,R===-1);for(let P of[-1,1])v.grid(_,1,10,(Y,Z)=>{let at=W(R,Z,P);return zi(at,[P*U(R)*(.95+.05*Fe(ni*Z)),Q(V(R,.906),.125,Z),R*o+5e-4*R],Y)})}function Ft(R,P){return Ii(.46+.54*P)}let st=i[0][0],rt=i.at(-1)[0],[mt,zt,yt,vt]=s.glass;function te(R,P,Y,Z=0){let at=Un(i,R,1),$=Un(i,R,2),K=U(R)*(.866-(t===2?.041:0)),Dt=V(R,K/U(R))-.025,fe=Math.max(.002,$-Dt),St=Uf(fe*.87,.05),Ee=P<=.77?at*P/.77:Q(at,K,(P-.77)/.23),Re=P<=.77?$-St*(P/.77)**2.45:Q($-St,Dt,((P-.77)/.23)**1.45);return[Y*(Ee+Z*P),Re+Z*(1-.63*P),R*o]}let F=t===2||t===1||t===0,le=n0();i0(v,s,o,te,Ta());for(let R of[-1,1]){let K=function(Rt,we){let ji=Q(at,Y,we),Ke=Q($,Z,we),yi=Q(ji,Ke,Rt);return te(yi,Q(.806,.975,we),R,.009)},P=[[st,mt,_],[mt,zt,le],[zt,yt,F?d:_],[yt,vt,le],[vt,rt,_]];for(let[Rt,we,ji]of P){let Ke=Math.max(4,Math.ceil((we-Rt)*42));v.grid(ji,9,Ke,(yi,Os)=>te(Q(Rt,we,Os),yi*.754,R),oe,R>0),v.grid(_,3,Ke,(yi,Os)=>te(Q(Rt,we,Os),Q(.754,.806,yi),R),oe,R>0),v.grid(_,2,Ke,(yi,Os)=>te(Q(Rt,we,Os),Q(.975,1,yi),R),oe,R>0)}let Y=mt+.052,Z=vt-(t===2?.23:t===4?.083:.098),at=zt-.003,$=yt-.022;v.grid(_,12,8,(Rt,we)=>te(Q(st,Q(at,Y,we),Rt),Q(.806,.975,we),R),oe,R>0),v.grid(_,12,8,(Rt,we)=>te(Q(Q($,Z,we),rt,Rt),Q(.806,.975,we),R),oe,R>0),v.grid(le,24,8,K,oe,R>0);let Dt=t===3?h:l;for(let Rt=0;Rt<=1;Rt++)v.tube(Dt,Wt(31,we=>K(we,Rt)),.008,oe,6),v.tube(l,Wt(10,we=>K(Rt,we)),.009,oe,6);t!==2&&v.tube(d,Wt(10,Rt=>K(.802-Rt*.059,Rt)),t===4?.027:.016);for(let Rt of[mt,zt,yt,vt])v.tube(l,Wt(14,we=>te(Rt,we*.755,R,.003)),.008,oe,5);v.tube(l,Wt(36,Rt=>te(Q(mt,zt,Rt),.75,R,.003)),.008,oe,5),v.tube(l,Wt(36,Rt=>te(Q(yt,vt,Rt),.75,R,.003)),.008,oe,5);let fe=W(t===3?-.18:-.26,.08,R,-.028),St=[R*(a+.101),fe[1]+.134,-.59+(t===3?.225:0)];v.beam(d,fe,Te(St,[-R*.049,-.02,0]),.055,.038),v.ball(d,St,[.152,.061,.089]),v.ball(t===2?d:_,Te(St,[0,.017,-.006]),[.151,.055,.091]),v.ball(u,Te(St,[0,.006,.073]),[.113,.041,.017]),v.tube(x,[[St[0]+R*.05,St[1],St[2]-.08],[St[0]+R*.139,St[1]+.002,St[2]-.033]],.005);let Ee=n[0]+T+.046,Re=n[1]-T-.046,ci=(Rt,we,ji=0)=>[R*(U(Rt/o)*.969+ji),we,Rt],Bi=Wt(18,Rt=>ci(Q(Ee,Re,Rt),.135+.072*Rt**4,.021));v.grid(c,1,Bi.length-1,(Rt,we,ji,Ke)=>Te(Bi[Ke],[R*(Rt*.04-.018),Rt*.044,0])),v.tube(d,Bi,.027),v.tube(_,Bi.map(Rt=>Te(Rt,[R*.018,.032,0])),.012);let wi=t===2?.145:t===0?.205:.318,zn=_f([[-.33,.052,0],[-.363,.28,0],[-.305,.86,0],[-.26,.91,0],[wi-.032,.91,0],[wi,.699,0],[wi+.049,.19,0],[wi+.049,.03,0]],31);if(v.tube(l,zn.map(([Rt,we])=>W(Rt,we,R,.0035)),.0046,oe,4),v.tube(t===3?h:d,Wt(6,Rt=>W(wi-.06+.071*Rt,.215,R,.008)),.012),t===0||t===2||t===1){let Rt=(Ke,yi)=>W(Ke,yi,R,.019),we=t===1?[Rt(-.39,.45),Rt(-.296,.42),Rt(-.329,.72),Rt(-.389,.85)]:t===2?[Rt(.04,.796),Rt(.31,.286),Rt(.39,.32),Rt(.356,.877),Rt(.21,.886)]:[Rt(.145,.59),Rt(.276,.358),Rt(.365,.29),Rt(.332,.805),Rt(.314,.87),Rt(.193,.82)],ji=t===1?[[[-.39,.45],[-.296,.42]],[[-.389,.85],[-.329,.72]]]:t===2?[[[.04,.796],[.31,.286]],[[.21,.886],[.356,.877]]]:[[[.145,.59],[.365,.29]],[[.193,.82],[.314,.87]]];if(v.grid(g,9,8,(Ke,yi)=>Rt(...zi(zi(ji[0][0],ji[0][1],Ke),zi(ji[1][0],ji[1][1],Ke),yi))),t===2&&v.grid(l,7,6,(Ke,yi)=>Rt(Q(.31,.356,yi)+.056*Ke*(1-yi),Q(.286,.877,yi))),v.tube(t===2?c:_,we.slice(0,3),.017),v.tube(c,we.slice(2),.014),t===0)for(let Ke=0;Ke<3;Ke++)v.tube(u,[Rt(.253,.51+Ke*.11),Rt(.339,.474+Ke*.112)],.005,Ii(.51))}else for(let Rt=0;Rt<3;Rt++)v.tube(h,Wt(7,we=>W(-.401+we*.11,.24+Rt*.047,R,.012)),.009);v.tube(l,Wt(32,Rt=>O(Q(-.891,mt,Rt),R*Q(.498,.61,Rt),.002)),.004,oe,4)}if(t===4||t===3){let R=t===4?d:he(16772813,.32,.42);for(let P of[-1,1]){let Y=P*(t===4?.143:.128),Z=t===4?.109:.018;for(let[at,$]of[[-1,mt-.008],[vt+.01,1]])v.grid(R,3,23,(K,Dt)=>{let fe=Q(at,$,Dt);return O(fe,(Y+Q(-Z,Z,K))/U(fe),.004)},oe,!0);v.grid(R,3,16,(at,$)=>{let K=Q(zt+.007,yt-.006,$);return te(K,(li(Y)+Q(-Z,Z,at))*.77/Un(i,K,1),P,.005)},oe,P>0)}}if(t===1||t===4)for(let R of[-1,1])for(let P=0;P<5;P++){let Y=-.739+P*.029,Z=t===4?.29:t===2?.487:.33;v.grid(d,5,1,(at,$)=>O(Y+$*.017+at*(t===2?.042:-.03),R*Q(Z,Z+.218,at),.005),oe,R>0)}if(t===0||t===2)for(let R=0;R<(t===2?8:4);R++){let P=yt+.094+R*(t===2?.041:.061);v.grid(t===2?c:d,16,2,(Y,Z)=>{let at=Y*2-1;return te(P+Z*.016,li(at)*.752,at>0?1:-1,.015+Z*.013)},oe,!0)}function Bt(R,P,Y,Z=.015){return[P,Y,R*(o+Z-.035*P*P)]}function It(R,P,Y,Z=.035,at=0,$=d){let K=P.map(([St,Ee])=>Bt(R,St,Ee,Z)),Dt=P.reduce((St,Ee)=>St+Ee[0],0)/P.length,fe=P.reduce((St,Ee)=>St+Ee[1],0)/P.length;if(Y===p)for(let St=0;St<P.length;St++){let Ee=P[St],Re=P[(St+1)%P.length];v.quad(Y,Bt(R,Dt,fe,Z-.003),K[St],K[(St+1)%K.length],Bt(R,Dt,fe,Z-.003),oe,[Dt*3,fe*3,Ee[0]*3,Ee[1]*3,Re[0]*3,Re[1]*3,Dt*3,fe*3])}else v.face(Y,K);at>0&&v.tube($,[...K,K[0]],at,oe,6)}function Et(R,P,Y,Z,at,$,K,Dt=.05,fe=0,St=d){let Ee=[];for(let Re=0;Re<4;Re++){let ci=P+(Re===0||Re===3?1:-1)*(Z/2-$),Bi=Y+(Re<2?1:-1)*(at/2-$);for(let wi=0;wi<5;wi++){let zn=(Re+wi/4)*ni*.5;Ee.push([ci+Qi(zn)*$,Bi+Fe(zn)*$])}}It(R,Ee,K,Dt,fe,St)}function qt(R,P,Y,Z=.009,at=.055,$=oe){v.tube(P,Y.map(([K,Dt])=>Bt(R,K,Dt,at)),Z,$,7,!0)}function Ct(R,P,Y,Z,at,$=.012,K=.051,Dt=1){qt(R,at,Wt(29,fe=>[P+Qi(ve*fe)*Z,Y+Fe(ve*fe)*Z*Dt]),$,K)}function ne(R){return R.concat(R.slice().reverse().map(([P,Y])=>[-P,Y]))}let bt=s.rear;for(let R of[-1,1]){let P=R<0?.075:.054,Y=R<0?.96:.965;v.grid(c,20,2,(Z,at)=>{let $=(Z*2-1)*Y;return[$,.098+.049*$*$+at*.036,R*(o+P-.294*$**8-.468*at)]},oe,R<0),v.tube(d,Wt(31,Z=>{let at=(Z*2-1)*Y;return[at,.112+.049*at*at,R*(o+P-.294*at**8)]}),.021)}let ue=[[[.258,.365],[.392,.339],[.503,.176],[.219,.159]],[[.386,.483],[.521,.407],[.424,.193]],[[.221,.267],[.367,.289],[.52,.157]],[[.339,.496],[.471,.448],[.527,.391],[.478,.267],[.404,.212],[.28,.181]],[[.418,.602],[.488,.553],[.484,.39],[.344,.353]]][t];if(It(-1,ne(ue),p,.049,t===3?.013:.016,t===3?h:d),t===3||t===4)for(let R=0;R<(t===3?5:3);R++){let P=(t===3?.25:.411)+R*.054;qt(-1,t===3?h:u,[[-.48,P],[0,P],[.48,P]],.005,.067)}for(let R of[-1,1]){let P=$=>$.map(([K,Dt])=>[K*R,Dt]);if(v.tube(l,Wt(9,$=>W(-.908+.083*$,.395,R,.007)),.012,oe,5),v.tube(x,Wt(9,$=>W(-.902+.063*$,.394,R,.016)),.006,16686902,5),t!==3&&t!==4){let $=t===2?.314:t===1?.374:.423;It(-1,P([[.492,$-.074],[.781,$],[.809,.222],[.606,.153]]),g,.044,.013);for(let K=0;K<3;K++)qt(-1,c,P([[.653,.215+.039*K],[.782,.227+.039*K]]),.009,.055)}else It(-1,P([[.63,.351],[.824,.346],[.804,.19],[.599,.193]]),p,.042,.012);let Y=t===2?-.964:-.969,Z=t===2?-.793:-.784,at=($,K,Dt=0)=>{let fe=Q(Y,Z,K)+.033*($-.5)+.023*Math.pow($-.5,2),St=Q(Q(.484,.716,K),Q(.851,.903,K),$)+.013*Fe(ni*K);return O(fe,St*R,.012+Dt+.008*Fe($*ni)*Fe(K*ni))};if(t===0||t===2){v.grid(m,12,18,(K,Dt)=>at(K,Dt),oe,R>0);let $=[...Wt(16,K=>at(K,0)),...Wt(15,K=>at(1,K)),...Wt(9,K=>at(1-K,1)),...Wt(16,K=>at(0,1-K))];v.tube(d,$,.009,oe,5),v.tube(u,Wt(22,K=>at(.945,K,.008)),.006);for(let K=0;K<(t===2?3:2);K++){let Dt=t===2?.267+.233*K:.309+.337*K,fe=t===2?.421:.278+K*.118,St=t===2?.089:.122,Ee=(Re,ci=1,Bi=.012)=>at(Dt+Qi(Re*ve)*St*ci,fe+Fe(Re*ve)*.088*ci,Bi);v.tube(h,Wt(17,Re=>Ee(Re)),.006,Ii(.687),5),v.grid(d,16,3,(Re,ci)=>Ee(Re,ci,.013+ci*.006),Ii(.6)),v.grid(x,16,4,(Re,ci)=>Ee(Re,ci*.615,.029-.005*ci*ci),12770796)}if(v.tube(x,Wt(18,K=>at(.077+.864*K,.082,.013)),t===2?.008:.011),v.tube(x,Wt(18,K=>at(t===2?.077:.905,.081+.823*K,.013)),.007),t===2)v.tube(x,Wt(18,K=>at(.089+.724*K,.103+.743*K,.018)),.007);else for(let K=0;K<4;K++)v.tube(u,Wt(6,Dt=>at(.121+.341*Dt,.539+K*.087,.01)),.004,Ii(.48),5)}if(t===3){let $=(K,Dt,fe=0)=>O(-.886+.069*Dt*Fe(K*ve),R*(.695+.172*Dt*Qi(K*ve)),fe);v.grid(m,28,6,(K,Dt)=>$(K,Dt,.013),oe,R>0),v.tube(h,Wt(32,K=>$(K,1,.017)),.012),v.tube(x,Wt(29,K=>$(K,.83,.024)),.009);for(let K=0;K<2;K++)v.ball(u,$(K*.5,.344,.022),[.047,.012,.045],Ii(.4),16,6),v.ball(x,$(K*.5,.344,.028),[.029,.012,.029],oe,16,7)}if(t===1||t===4){let $=t===1?.501:.524;if(t===1){It(-1,P([[.405,$+.021],[.77,$+.065],[.822,$+.028],[.789,$-.063],[.533,$-.059]]),m,.043,.014),qt(-1,x,P([[.435,$+.013],[.746,$+.041],[.798,$+.013]]),.012,.065);for(let K=0;K<3;K++)qt(-1,x,P([[.568+K*.076,$-.03],[.588+K*.076,$+.006]]),.012,.064);v.tube(x,Wt(16,K=>O(Q(-.968,-.852,K),R*Q(.784,.855,K),.009)),.008)}else{Et(-1,R*.674,$,.385,.19,.054,m,.046,.011);for(let K of[.587,.759])Ct(-1,K*R,$,.062,u,.012,.062),Ct(-1,K*R,$,.053,x,.009,.075);It(-1,P([[.075,.283],[.547,.268],[.509,.161],[.023,.176]]),p,.037,.01)}}if((t===0||t===2)&&(v.tube(d,Wt(17,$=>O(Q(-.875,-.672,$),R*Q(.42,.39,$),.005)),.006),t===2))for(let $=0;$<3;$++)v.grid(d,5,2,(K,Dt)=>O(-.746+.043*$+.024*Dt+.035*K,R*Q(.468,.697,K),.012),oe,R>0)}let N=[[[.378,.382],[.717,.339],[.83,.213],[.885,.138]],[[.46,.385],[.75,.343],[.89,.225],[.892,.13]],[[.411,.478],[.824,.437],[.886,.264],[.928,.135]],[[.464,.374],[.771,.334],[.817,.178],[.862,.134]],[[.444,.413],[.825,.339],[.858,.154]]][t];It(1,ne(N),l,.042,.015,c);for(let R=-3;R<=3;R++){let P=R*.122;v.box(c,[P,.181,o+.036],[.016,.142-.015*li(R),.182],oe,R*.057,-.22),v.tube(u,[[P,.123,o+.121],[P,.228-li(R)*.01,o+.102]],.003,Ii(.54),5)}function C(R,P,Y,Z=1){let at=o+.065;v.grid(h,26,3,($,K,Dt,fe)=>{let St=Y*[1.012,1,.928,.84][fe];return[R+St*Qi($*ve),P+St*Fe($*ve)*Z,at+[-.104,-.003,.002,-.027][fe]]}),Ct(1,R,P,Y*.888,c,.006,.063,Z),Ct(1,R,P,Y*1.088,l,.01,.044,Z),v.grid(g,23,1,($,K)=>[R+K*Y*.91*Qi($*ve),P+K*Y*.91*Fe($*ve)*Z,at-.021])}let G=[];for(let R of[-1,1]){let P=[[.568,.704],[.55,.721],[.094],[.622],[.56,.727]][t];for(let Y of P){let Z=t===2?.394:t===3?.248:.267;C(Y*R,Z,t===3?.121:t===2?.082:.061,t===3?.6:1),G.push([Y*R,Z,o+.1])}qt(1,w,[[.739*R,.398],[.827*R,.417]],.014,.051)}let nt=[];if(t===0){It(1,ne([[.278,.752],[.704,.766],[.876,.704],[.893,.618],[.803,.477],[.612,.47],[.47,.507],[.266,.541]]),l,.036,.016),It(1,ne([[.325,.73],[.721,.749],[.861,.693],[.799,.498],[.612,.492],[.345,.562]]),p,.052);for(let R of[-1,1]){let P=$=>$.map(([K,Dt])=>[K*R,Dt]),Y=P([[.158,.663],[.351,.676],[.506,.693],[.731,.709],[.858,.682],[.843,.631],[.783,.59],[.588,.575],[.472,.584],[.261,.625]]);It(1,Y,d,.071,.007);let Z=P([[.18,.651],[.391,.676],[.612,.694],[.746,.695],[.834,.671],[.813,.641],[.743,.615],[.597,.607],[.502,.612]]);qt(1,w,Z,.022,.082),qt(1,M,Z,.009,.1),qt(1,S,P([[.266,.644],[.413,.654],[.665,.668],[.779,.659]]),.009,.097);for(let $=0;$<12;$++){let K=.447+$*.026,Dt=.63+.008*Fe($*.26);qt(1,S,P([[K,Dt],[K+.008,Dt+.017]]),.003,.099)}nt.push(Bt(1,.627*R,.678,.111));let at=P([[.73,.459],[.835,.474],[.88,.404],[.86,.301],[.802,.319]]);It(1,at,p,.054,.009);for(let $=0;$<2;$++)qt(1,l,P([[.776+$*.03,.417-$*.046],[.856,.423-$*.048]]),.006,.072);qt(1,_,P([[.255,.505],[.433,.46],[.61,.437],[.757,.451]]),.012,.033)}Et(1,0,.411,.535,.181,.032,c,.046,.007,d)}else if(t===1){Et(1,0,.672,1.72,.247,.064,d,.048,.011);for(let R of[-1,1]){for(let P=0;P<3;P++){let Y=R*(.404+.154*P),Z=.667+P*.006,at=[[Y+R*.066,Z+.066],[Y-R*.058,Z+.056],[Y-R*.101,Z-.053],[Y+R*.029,Z-.047]];It(1,at,w,.058),qt(1,M,at.concat([at[0]]),.012,.072),qt(1,S,[[Y+R*.023,Z+.018],[Y-R*.046,Z-.011]],.018,.077)}nt.push(Bt(1,.625*R,.684,.096))}}else if(t===2){It(1,ne([[.66,.745],[.846,.713],[.869,.57],[.61,.495],[.405,.502]]),p,.047,.022);for(let R of[-1,1]){let P=[[.012*R,.632],[.45*R,.632],[.66*R,.697],[.827*R,.693]];qt(1,w,P,.033,.072),qt(1,M,P,.014,.097),qt(1,S,[[.447*R,.633],[.57*R,.57],[.748*R,.57]],.015,.096),nt.push(Bt(1,.631*R,.661,.106))}}else if(t===3)for(let R of[-1,1]){let P=[[.22*R,.652],[.577*R,.74],[.761*R,.738],[.805*R,.701],[.761*R,.617],[.548*R,.592]];It(1,P,w,.052,.015,d);let Y=_f(P.map(([Z,at])=>[Z,at,0]),40,!0);qt(1,M,Y,.012,.074),qt(1,S,[[R*.411,.649],[R*.599,.671],[R*.741,.669]],.018,.078),nt.push(Bt(1,.61*R,.658,.094))}else{It(1,ne([[.852,.802],[.881,.575],[.695,.534]]),d,.041,.015);for(let R of[-1,1]){for(let P=0;P<3;P++){let Y=(.398+.151*P)*R;Et(1,Y,.674,.104,.188,.021,w,.064,.009);for(let Z of[-1,1])qt(1,M,[[Y+.031*Z,.607],[Y+.031*Z,.743]],.013,.08);qt(1,S,[[Y,.61],[Y,.736]],.012,.09)}nt.push(Bt(1,.557*R,.672,.106))}}let ct=t===2?.53:t===0?.41:.462;v.box(d,[0,ct,o+.057],[.464,.139,.03]),v.quad(m_(s),[-.219,ct-.055,o+.074],[.219,ct-.055,o+.074],[.219,ct+.055,o+.074],[-.219,ct+.055,o+.074]);let it=[.647,.661,.708,.713,.697][t];for(let R of[-1,1])qt(1,h,[[.114*R,it+.034],[.048*R,it+.028],[0,it-.034]],.009,.082),qt(1,h,[[.084*R,it+.011],[.039*R,it-.001],[0,it-.034]],.006,.082),v.tube(h,[O(-.924,R*.058,.017),O(-.96,0,.014)],.008);if(qt(1,S,[[-.173,bt-.051],[.173,bt-.051]],.011,.056),t===1||t===2){let R=t===1?1.203:1.015,P=o-.128,Y=t===1?1.074:.979;for(let Z of[-1,1])v.beam(c,[Z*.564,bt-.055,P-.156],[Z*.559,R,P+.021],.05,.053),v.beam(u,[Z*.576,bt,P-.12],[Z*.576,R,P+.03],.012,.022),v.box(d,[Z*Y,R+.017,P],[.019,t===1?.149:.094,.303],oe,0,.13),v.box(_,[Z*(Y+.007),R+.061,P],[.018,.017,.287],oe,0,.16);v.grid(d,26,5,(Z,at)=>[(Z*2-1)*Y,R+.025*(Z*2-1)**2+.036*at*at-.012*Fe(at*ni),P+Q(-.147,.128,at)]),v.tube(t===2?_:c,Wt(25,Z=>[(Z*2-1)*Y,R+.034+.025*(Z*2-1)**2,P+.125]),.018)}else{let R=t===4?.922:.926,P=Wt(37,Y=>{let Z=Y*2-1;return O(R+.029*(1-Z*Z),Z*.922,(t===4?.057:t===3?.009:.018)+.009*(1-Z*Z))});v.grid(t===4?d:_,36,3,(Y,Z,at)=>Te(P[at],[0,-Z*(t===4?.088:.05),-.136*Z])),v.tube(t===3?h:t===4||t===0?d:_,P,t===3?.005:.016)}let Vt=he(1710881,.35,.51,{envMapIntensity:.66}),gt=gi(1024,200,R=>{R.fillStyle=t===4?"#171e28":"#eee9dc",R.textAlign="left",R.font='italic 900 117px "Barlow Condensed",Arial',R.fillText(String(s.number).padStart(2,"0"),32,150),R.fillRect(198,53,6,96),R.font='700 56px "Barlow",Arial',R.fillText("PORTO LUME",221,94),R.font='600 32px "Barlow",Arial',R.fillText("G T    /    C H A M P I O N S H I P",221,143)}),kt=he(16777215,.38,.12,{map:gt,alphaTest:.31,depthWrite:!0});for(let R of[-1,1]){let P=R>0?1:-1;v.grid(kt,19,4,(K,Dt)=>W(-.109+(.5-K)*.315*P,.837-Dt*.204,R,.008),oe,R<0);let Y=Wt(29,K=>W(Q(-.359,.314,K),.322+.031*Fe(K*ni),R,.00165));v.tube(_,Y,.0039,Ii(.806),4);let Z=Wt(28,K=>W(Q(-.371,.359,K),.954-.2*K**6,R,.018));if(v.grid(Vt,27,2,(K,Dt,fe)=>Te(Z[fe],[R*Dt*.016,-Dt*.05,0]),oe,R<0),v.tube(d,Z,.008),v.tube(l,Wt(14,K=>W(.831+.061*K-.034*Fe(ni*K),K,R,.004)),.0029,oe,4),t===0||t===2||t===3){let K=(St,Ee,Re)=>[St*R,Ee,Re],Dt=Wt(19,St=>W(Q(.764,.931,St),.522-.057*St,R,.007));v.grid(l,18,4,(St,Ee,Re)=>W(Q(.764,.931,St),.503-.058*St+.389*Ee*(1-St),R,.009)),v.tube(_,Dt,.008);for(let St=0;St<2;St++)v.tube(c,Wt(13,Ee=>W(Q(.783,.865-.036*St,Ee),.593+St*.071,R,.011)),.008);let fe=Wt(21,St=>O(.421+St*.46,R*(.713-.11*St),.011));v.tube(l,fe,.0034,oe,4),v.tube(l,Wt(17,St=>W(-.81-.043*St,St,R,.004)),.0029,oe,4)}let at=Wt(22,K=>O(.834+.051*(1-K)**1.3,R*K*.904,.007));v.tube(l,at,.003,oe,4);let $=n[0]+.008;for(let K=0;K<(t===3?0:3);K++){let Dt=$+K*.043;v.grid(d,4,1,(fe,St)=>O((Dt+.046*fe+.023*St)/o,(.767+fe*.122)*R,.007),oe,R>0)}}if(t===0)for(let R of[-1,1]){v.grid(_,8,24,(P,Y)=>{let Z=.248+Y*.509,at=te(Z,.766,R,.002),$=O(Z,.891*R,0),K=zi(at,$,P);return Te(K,[0,.057*Fe(P*ni)*Fe(Y*ni),0])},oe,R>0),v.tube(d,Wt(21,P=>te(Q(.266,.634,P),.756,R,.011)),.012),v.grid(Vt,6,19,(P,Y)=>O(Q(.636,.837,Y),R*P*(.701-.068*Y),.04),oe,R>0);for(let P=0;P<6;P++){let Y=.654+P*.029;v.grid(l,7,2,(Z,at)=>O(Y+.022*at,R*(.042+.561*Z),.048+.012*at),oe,R>0),v.tube(u,Wt(11,Z=>O(Y+.021,R*(.045+.553*Z),.061)),.0027,Ii(.46),4)}}x_(v,s),v.flush(b);let Lt=g_(s,E),ut=new ae(new ti(3.85,s.len+2.07),new fn({transparent:!0,depthWrite:!1,color:592148,map:y,opacity:.95,polygonOffset:!0,polygonOffsetFactor:-1}));ut.rotation.x=-ni/2,ut.position.y=.038,E.add(ut);let _t=[],Yt=new Ys({map:A,color:16717602,transparent:!0,opacity:.338,blending:Es,depthWrite:!1,toneMapped:!1});for(let R of nt){let P=new Yr(Yt);P.position.set(...Te(R,[0,0,-.019-.185*li(R[0])**3])),P.scale.set(.68,.405,1),b.add(P),_t.push(P)}let Gt=new Ys({map:A,color:4831999,transparent:!0,opacity:.92,blending:Es,depthWrite:!1,toneMapped:!1}),At=G.map(R=>{let P=new Yr(Gt);return P.position.set(...Te(R,[0,0,.107])),P.scale.set(.388,.278,1),b.add(P),P.visible=!1,P}),se=new Ie;se.add(...E.children.slice()),E.add(se);let H=e0(s,b,_,M,S,le,Ta(),ut);E.add(H);function dt(R=!0){se.visible=R,H.visible=!R}let xt=0;function Pt(R,P,Y,Z,at,$,K,Dt,fe){xt=(xt-R*Dt/r)%ve;for(let St of Lt)St.wheel.rotation.x=xt,St.knuckle.rotation.y=St.axis?0:-P;se.visible&&Lt.commit(),b.rotation.z=Z,b.rotation.x=at,b.position.y=$,M.color.set(Y?16737630:16717105),S.color.set(Y?16722975:7209748),Yt.opacity=Y?.77:.338;for(let St of At)St.visible=!!K;Gt.opacity=.89+.1*Fe(fe*143)}return{spec:s,base:E,shell:b,wheels:Lt,paint:_,animate:Pt,tail:M,brake:S,soft:ut,detail:dt,far:H,near:se,exhaust:G,flames:At}}var Ea=class s extends ae{constructor(t,e={}){super(t),this.isReflector=!0,this.type="Reflector",this.forceUpdate=!1,this.camera=new qe;let i=this,n=e.color!==void 0?new Zt(e.color):new Zt(8355711),r=e.textureWidth||512,o=e.textureHeight||512,a=e.clipBias||0,c=e.shader||s.ReflectorShader,l=e.multisample!==void 0?e.multisample:4,h=new Gi,u=new z,f=new z,m=new z,d=new xe,x=new z(0,0,-1),g=new de,p=new z,y=new z,A=new de,_=new xe,M=this.camera,w=new Ci(r,o,{samples:l,type:Di}),S=new Me({name:c.name!==void 0?c.name:"unspecified",uniforms:Oc.clone(c.uniforms),fragmentShader:c.fragmentShader,vertexShader:c.vertexShader});S.uniforms.tDiffuse.value=w.texture,S.uniforms.color.value=n,S.uniforms.textureMatrix.value=_,this.material=S,this.onBeforeRender=function(E,b,v){if(f.setFromMatrixPosition(i.matrixWorld),m.setFromMatrixPosition(v.matrixWorld),d.extractRotation(i.matrixWorld),u.set(0,0,1),u.applyMatrix4(d),p.subVectors(f,m),p.dot(u)>0===!0&&this.forceUpdate===!1)return;p.reflect(u).negate(),p.add(f),d.extractRotation(v.matrixWorld),x.set(0,0,-1),x.applyMatrix4(d),x.add(m),y.subVectors(f,x),y.reflect(u).negate(),y.add(f),M.position.copy(p),M.up.set(0,1,0),M.up.applyMatrix4(d),M.up.reflect(u),M.lookAt(y),M.far=v.far,M.updateMatrixWorld(),M.projectionMatrix.copy(v.projectionMatrix),_.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),_.multiply(M.projectionMatrix),_.multiply(M.matrixWorldInverse),_.multiply(i.matrixWorld),h.setFromNormalAndCoplanarPoint(u,f),h.applyMatrix4(M.matrixWorldInverse),g.set(h.normal.x,h.normal.y,h.normal.z,h.constant);let D=M.projectionMatrix;A.x=(Math.sign(g.x)+D.elements[8])/D.elements[0],A.y=(Math.sign(g.y)+D.elements[9])/D.elements[5],A.z=-1,A.w=(1+D.elements[10])/D.elements[14],g.multiplyScalar(2/g.dot(A)),D.elements[2]=g.x,D.elements[6]=g.y,D.elements[10]=g.z+1-a,D.elements[14]=g.w,i.visible=!1;let U=E.getRenderTarget(),L=E.xr.enabled,k=E.shadowMap.autoUpdate;E.xr.enabled=!1,E.shadowMap.autoUpdate=!1,E.setRenderTarget(w),E.state.buffers.depth.setMask(!0),E.autoClear===!1&&E.clear(),E.render(b,M),E.xr.enabled=L,E.shadowMap.autoUpdate=k,E.setRenderTarget(U);let B=v.viewport;B!==void 0&&E.state.viewport(B),i.visible=!0,this.forceUpdate=!1},this.getRenderTarget=function(){return w},this.dispose=function(){w.dispose(),i.material.dispose()}}};Ea.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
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

		}`};function r0(s,t=!0){let e=new Ie,i=new ie,n=he(1448223,.45,.42),r=he(4804699,.28,.75),o=xi(16646143),a=xi(16740633),c=he(593168,.36,.15),l=s.concrete.clone();l.wrapS=l.wrapT=ii,l.repeat.set(4,2),l.needsUpdate=!0;let h=s.asphalt.clone();h.wrapS=h.wrapT=ii,h.repeat.set(4.5,4.5),h.needsUpdate=!0,h.anisotropy=8;let u=s.normal.clone();u.wrapS=u.wrapT=ii,u.repeat.set(7,7),u.needsUpdate=!0,u.anisotropy=4;let f=he(6646642,.77,.08,{map:l}),m=new ae(new ti(24,24),new ws({color:7042178,roughness:.46,metalness:.16,map:h,normalMap:u,normalScale:new Kt(.222,.222),transparent:t,opacity:t?.904:1,side:Ce}));if(m.rotation.x=-Math.PI/2,m.receiveShadow=!0,e.add(m),t){let S=new Ea(new ti(23,23),{clipBias:.001,textureWidth:720,textureHeight:480,color:6515321,multisample:0});S.rotation.x=-Math.PI/2,S.position.y=-.012,e.add(S)}let d=he(16760375,.5,.32),x=he(9607578,.71,.21),g=gi(1536,256,(S,E,b)=>{S.fillStyle="#151b23",S.fillRect(0,0,E,b),S.save(),S.transform(1,0,-.22,1,44,0),S.font='900 155px "Barlow Condensed",Arial',S.fillStyle="#e4e5df",S.fillText("BREAKWATER",284,179,1162);for(let v=0;v<3;v++)S.fillStyle=v<2?"#e1ff30":"#fff",S.fillRect(61+v*54,67,41,112);S.restore()}),p=he(16777215,.59,.17,{map:g,emissive:3290677,emissiveMap:g}),y=gi(512,512,(S,E,b)=>{S.fillStyle="#15191e",S.fillRect(0,0,E,b),S.fillStyle="#d1d5d6",S.textAlign="center",S.font='900 425px "Barlow Condensed",Arial',S.fillText("01",E/2,373),S.fillStyle="#a6a9ad",S.font='700 46px "Barlow",Arial',S.fillText("P I T    L A N E",E/2,456)}),A=he(16777215,.48,.25,{map:y,emissive:2368810,emissiveMap:y});for(let S=0;S<4;S++){let E=S*Math.PI/2,b=Math.cos(E),v=Math.sin(E),T=(L,k,B)=>[L*b+B*v,k,-L*v+B*b],D=(L,k,B,j,V,O,W,lt)=>i.box(L,T(k,B,j),[V,O,W],lt,E),U=(L,k,B,j,V,O)=>i.quad(L,T(k-V/2,B-O/2,j),T(k+V/2,B-O/2,j),T(k+V/2,B+O/2,j),T(k-V/2,B+O/2,j));D(f,0,3,-7.6,15,6,.36);for(let L of[-6,-3.99,3.99,6])D(n,L,2.8,-7.25,.42,5.6,.34),D(r,L,2.5,-7.045,.39,5,.052),D(c,L,.36,-6.987,.462,.717,.18),D(d,L,.54,-6.88,.438,.04,.02);D(c,0,2,-7.33,7.7,4,.15);for(let L=0;L<36;L++)D(n,0,.111*L+.06,-7.205,7.62,.096,.12);D(n,0,.047,-7.081,7.84,.091,.2),D(r,0,4.13,-7.21,8.7,.19,.27);for(let L of[-5.06,5.06]){if(L>0)U(A,L,2.01,-7.132,1.05,1.05);else for(let k=0;k<7;k++)D(r,L,2.25-k*.086,-7.119,.92,.022,.012);for(let k of[-1,1])D(a,L,.49+k*.054,-7.123,1.75,.033,.05)}S%2===1&&U(p,0,2.27,-7.101,4.71,.786);for(let L of[-3.56,3.56])D(c,L,1.88,-7.04,.271,3.8,.185),D(o,L,1.968,-6.928,.053,3.148,.06),D(r,L,3.748,-6.937,.18,.172,.029);D(o,0,3.58,-7.012,6.63,.048,.053);for(let L=0;L<5;L++)D(n,0,4.52+L*.125,-7.04,14.8,.063,.17)}for(let S of[-1,1]){i.box(x,[S*2.366,.001,0],[.059,.003,14]),i.box(d,[S*2.53,.001,0],[.025,.003,14]);for(let E=-7;E<=7;E+=.45)i.box(x,[S*2.688,.001,E],[.199,.003,.047],7368816,-S*.54);for(let E of[-4.61,-1.7,1.7,4.61])i.box(n,[E,4.95,S*3.55],[.39,.14,6.99]),i.box(o,[E,4.81,S*3.55],[.18,.016,6.8]);for(let E of[-1.8,1.8])i.box(x,[E,.002,S*3.32],[1.2,.004,.062]);for(let E of[-4.22,4.22])i.box(c,[E,.001,0],[.32,.004,15])}i.box(c,[0,5.35,0],[15.5,.12,15.5]),i.flush(e,!1,!0);let _=new Dn(16772053,1.64);_.position.set(-3.1,6,4.75),_.castShadow=!0,Object.assign(_.shadow.camera,{left:-4.2,right:4.2,top:4.2,bottom:-4.2,near:1.5,far:16}),_.shadow.mapSize.set(1024,1024),_.shadow.normalBias=.009,_.shadow.bias=-28e-5,_.shadow.radius=3,e.add(_,_.target,new $n(15201535,10392449,.53));let M=new Ts(13099775,64,8,2);M.position.set(2,3.2,-2.7),e.add(M);let w=new Ts(16762506,45,7,2);return w.position.set(-3.7,2.3,-2),e.add(w),e}var oh=class{constructor(t,e){let n=new ti(1,1),r=this.geo=new Rn;r.index=n.index,r.setAttribute("position",n.attributes.position),this.items=Array.from({length:96},()=>({life:0})),this.wet=new Float32Array(2);for(let c of["origin","planeData"]){let l=new sn(new Float32Array(384),4);l.setUsage(rs),r.setAttribute(c,l)}let o=new Me({uniforms:{foam:{value:e}},transparent:!0,depthWrite:!1,side:Ce,forceSinglePass:!0,vertexShader:`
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
       }`}),a=new ae(r,o);a.frustumCulled=!1,a.renderOrder=4,t.add(a),this.reset()}reset(){this.next=0,this.total=0,this.geo.instanceCount=0,this.active=!1;for(let t of this.items)t.life=0}add(t,e,i,n,r,o,a,c,l=!1){let h=l?88+(this.seaIndex=((this.seaIndex||0)+1)%8):this.next++%88,u=this.items[h];u.x=t,u.y=e,u.z=i,u.gx=n,u.gz=r,u.size=o,u.alpha=a,u.life=u.duration=c,u.sea=l,this.active=!0,this.total++}contact(t,e){let i=e.roads[t.path],n=i.project(t.x,t.z,t.station,2),r=i.wetAt(n.s);if(!r||Math.abs(n.lat)>n.w-.47||i.gap?.voidAt(n.s,1)||(sr(r,n.s,n.lat,this.wet),this.wet[0]<.29&&this.wet[1]<.03))return;let o=Math.min(.59,.148+Math.abs(t.vy)*.036);this.add(t.x,n.surface+.034,t.z,n.tx*n.grade-n.tz*n.bank,n.tz*n.grade+n.tx*n.bank,o,.22+.44*this.wet[1],.23+o*.46)}update(t){if(!this.active)return;let e=0,i=this.geo.attributes.origin,n=this.geo.attributes.planeData;for(let r of this.items){if(r.life<=0||(r.life-=t,r.life<=0))continue;let o=1-r.life/r.duration,a=r.sea?1.62+r.size*(1-(1-o)**2):.068+r.size*o;i.setXYZW(e,r.x,r.y,r.z,a),n.setXYZW(e,r.gx,r.gz,o,r.alpha*(1-o)**1.31),e++}this.geo.instanceCount=e,this.active=!!e,e&&(i.needsUpdate=!0,n.needsUpdate=!0)}};var{max:y_,min:ah,cos:fr,sin:kn,sqrt:kf,abs:an,PI:v_}=Math;function o0(){let t=new Uint8Array(131072),e=Ue(78),i=[4,8,16,32,64,128].map(o=>({n:o,a:Float32Array.from({length:o*o},e)})),n=({a:o,n:a},c,l)=>{let h=c*a,u=l*a,f=h|0,m=u|0,d=J(0,1,h-f),x=J(0,1,u-m),g=(f+1)%a,p=(m+1)%a;return Q(Q(o[f+m*a],o[g+m*a],d),Q(o[f+p*a],o[g+p*a],d),x)};for(let o=0;o<256*256;o++){let a=0,c=0;for(let l=0;l<i.length;l++){let h=n(i[l],o%256/256,(o>>8)/256);a+=h*[.356,.267,.177,.106,.061,.033][l],c+=h*[0,0,.27,.25,.25,.23][l]}t[o*2]=be((a-.5)*1.62+.5)*255,t[o*2+1]=be((c-.5)*1.89+.5)*255}let r=new ki(t,256,256,ns);return r.wrapS=r.wrapT=ii,r.magFilter=Ye,r.generateMipmaps=!0,r.minFilter=Xi,r.needsUpdate=!0,r}function zf(s){let t=new Rn,e=new ti(1,1);return t.index=e.index,t.setAttribute("position",e.attributes.position),t.setAttribute("uv",e.attributes.uv),t.instanceCount=s,t}function ln(s,t,e,i,n=!1){let r=new sn(new Float32Array(e*i),i);return n&&r.setUsage(rs),s.setAttribute(t,r),r.array}var __=`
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
`,A_=`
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
 }`;function a0(s,t,e={}){return new Me({uniforms:{foam:{value:s},...e},vertexShader:__+t,fragmentShader:A_,transparent:!0,depthWrite:!1,depthTest:!0})}var M_=`
 attribute vec4 source;
 attribute vec4 speed;
 attribute vec4 style;
 void main(){
    vec3 tint=mix(vec3(.42,.785,1.16),vec3(1.32,1.52,1.68),style.z);
    drop(source.xyz,speed.xyz,vec2(source.w,speed.w),style.x,tint*style.w,style.y,style.z);
 }`,Of=class{constructor(t,e){let i=new ti(1,1,14,10),n=this.geo=new Rn;n.setIndex(i.index),n.setAttribute("position",i.attributes.position),n.setAttribute("uv",i.attributes.uv),this.root=ln(n,"root",20,4,!0),this.outward=ln(n,"outward",20,4,!0),this.trail=ln(n,"trail",20,4,!0),this.flow=ln(n,"flow",20,4,!0);let r=this.material=new Me({side:Ce,transparent:!0,depthWrite:!1,forceSinglePass:!0,uniforms:{foam:{value:e},time:{value:0}},vertexShader:`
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
       }`});this.object=new ae(n,r),this.object.frustumCulled=!1,this.object.renderOrder=7,t.add(this.object),this.reset()}reset(){this.n=this.geo.instanceCount=0,this.material.uniforms.time.value=0}push(t,e,i,n,r,o,a,c,l,h,u,f,m,d,x){let g=this.n++*4,p=this.root,y=this.outward,A=this.trail,_=this.flow;p[g]=t,p[g+1]=e,p[g+2]=i,p[g+3]=m,y[g]=h*n,y[g+1]=h*o,y[g+2]=h*r,y[g+3]=.27+m*(u?1.65:2.47);let M=x>0?-1:1;A[g]=M*a,A[g+1]=M*l,A[g+2]=M*c,A[g+3]=.64+m*(u?5.27:3.82),_[g]=.733*f,_[g+1]=2.2+.034*an(x),_[g+2]=d,_[g+3]=.79*J(.08,.83,m)}draw(t){if(this.material.uniforms.time.value+=t,this.geo.instanceCount=this.n,this.n)for(let e of["root","outward","trail","flow"])this.geo.attributes[e].needsUpdate=!0;this.n=0}},lh=class{constructor(t,e){this.ripples=new oh(t,e),this.fans=new Of(t,e),this.lens=new Ff(t);let i=4608,n=this.geo=zf(i);this.source=ln(n,"source",i,4,!0),this.speed=ln(n,"speed",i,4,!0),this.style=ln(n,"style",i,4,!0),this.mesh=new ae(n,a0(e,M_)),this.mesh.frustumCulled=!1,this.mesh.renderOrder=8,t.add(this.mesh),this.pool=Array.from({length:i},()=>({life:0})),this.emission=new Float32Array(20),this.reset()}reset(){this.ripples.reset(),this.impacts=Array(5).fill(null),this.plunges=Array(5).fill(null),this.exposure=this.bias=0,this.fans.reset(),this.lens.reset(),this.random=Ue(675),this.i=0,this.live=0,this.geo.instanceCount=0,this.emission.fill(0);for(let t of this.pool)t.life=0}impact(t,e,i){let n=t.seaHit||t.strike;if(!n)return;let r=n===t.seaHit,o=r?this.plunges:this.impacts;if(o[t.idx]===n)return;o[t.idx]=n;let a=e.race.time-n.time;if(a>.16||a<0)return;let c=this.random,l=[.5,.78,1][e.quality]*(t.isPlayer?1:.62),h=r?Math.min(1,n.drop/17):n.strength,u=kn(n.yaw||0),f=fr(n.yaw||0),m=Math.ceil((r?1030:16+190*h)*l);r&&(this.ripples.add(n.x,n.y+.095,n.z,0,0,8.9,.91,1.54,!0),this.ripples.add(n.x,n.y+.13,n.z,0,0,4.1,.82,1.17,!0));for(let d=0;d<m;d++){let x=this.pool[this.i];this.i=(this.i+1)%this.pool.length;let g=r||c()<.5+.5*n.side?1:-1,p=x.kind=c()<.48?0:c()<.77?1:2,y=r?.85+c()*.78:(g-n.side)*t.spec.track,A=r?2*v_*c():0,_=r?fr(A):g*f,M=r?kn(A):g*u,w=r?y*_:y*f,S=r?y*M:y*u;x.x=n.x+w,x.z=n.z+S,x.y=r?n.y+.087+c()*.43:n.y+n.gx*w+n.gz*S+.082;let E=r?1.4+c()*8:(1.1+h*(4+c()*13))*(1+n.slip*g*.66),b=r?n.speed*.12:n.v*(.34+c()*.6);x.vx=_*E+kn(n.dir)*b,x.vz=M*E-fr(n.dir)*b;let v=r?((p===2?3.1:5.2)+c()*9.6)*(1+.24*kn(7*A)):1+h*(1.6+c()*6.84);x.vy=v+(r?0:x.vx*n.gx+x.vz*n.gz),x.max=r?.62+c()*.79:.19+c()*.34,x.life=x.max,x.alpha=(p===0?.935:p===1?.52:r?.235:.09)*(.23+.77*h),x.size=(p===0?.018+c()*.048:p===1?.129+c()*.28:.59+c()*.69)*(r?1.74:.28+.86*h),x.ratio=p===0?2.92:p===1?1.81:1.13,x.grain=c(),x.light=(i?.39:1)*(.74+c()*.39),x.sea=r,x.owner=t.idx,x.secondary=!1,!r&&d%8===1&&p!==2&&(x.secondary=!0,x.gx=n.gx,x.gz=n.gz,x.ground=x.y-.082,x.path=n.path,x.station=n.s),this.live=1}}emit(t,e,i,n){let r=an(t.v),o=J(2,39,r);if(t.flight||r<1.7||t.blink>0||!(t.wet||t.pool||t.wake))return;let a=kn(t.yaw),c=fr(t.yaw),l=kn(t.dir),h=-fr(t.dir),u=t.track,f=kn(t.dir-t.yaw)*(t.v<0?-1:1),m=this.random,d=n?.37:1,x=[.48,.8,1][i]*(t.isPlayer?1:.62),g=u.grade*(c*u.tx+a*u.tz)+u.bank*(a*u.tx-c*u.tz),p=u.grade*(l*u.tx+h*u.tz)+u.bank*(h*u.tx-l*u.tz);for(let y=0;y<4;y++){let A=y%2?1:-1,_=y>>1,M=t.idx*4+y,w=t.water[y*2+1],S=t.water[y*2],E=_===(t.v<0?0:1),b=1+A*f*.73,v=be((.135*S+.91*w+.113*t.trails[y])*b);if(v<.017)continue;let T=A*(t.spec.track+.069),D=t.spec.axles[_],U=t.x+c*T-a*D,L=t.z+a*T+c*D,k=t.y+g*T-D*(fr(t.yaw-u.yaw)*u.grade+kn(t.yaw-u.yaw)*u.bank)+.059,B=kf(v)*(.115+.885*o),j=ah(1.16,(.073*S+.096*t.trails[y]+.91*kf(w))*(.123+.877*o)*b);j>.138&&this.fans.push(U,k,L,c,a,g,l,h,p,A,E,M,j,d,t.v),this.emission[M]+=e*x*B*(E?1212:764)*(1+.3*an(f));let V=Math.floor(this.emission[M]);this.emission[M]-=V;for(let O=0;O<V;O++){let W=this.pool[this.i];this.i=(this.i+1)%this.pool.length;let lt=e*(O+m())/V,ot=W.kind=m()<.683?0:m()<.824?1:2,Mt=E&&ot===2,$t=Mt?A*(m()-.31)*2.4*B:A*(.77+(E?11.74:15.82)*(.25+m()*.94)*B),Ft=t.v*(Mt?.12+m()*.21:ot===2?.23+m()*.32:.28+m()*.54);W.vx=Ft*l+$t*c,W.vz=Ft*h+$t*a,W.vy=Ft*p+$t*g+.39+B*(ot===2?1.2+m()*2.34:(E?12.7:10.8)*(.19+m()*.89)),W.x=U-l*t.v*lt+(m()-.5)*.142,W.z=L-h*t.v*lt+(m()-.5)*.14,W.y=k-t.v*lt*p,W.sea=!1,W.owner=t.idx,W.secondary=ot!==2&&m()<(i?.066:.029),W.secondary&&(W.gx=u.tx*u.grade-u.tz*u.bank,W.gz=u.tz*u.grade+u.tx*u.bank,W.ground=W.y-.059,W.station=u.s,W.path=u.path,W.vy=Ft*p+$t*g+.38+m()*2.83),W.max=W.secondary?.45:ot===2?.47+m()*.49:ot===1?.174+m()*.223:.178+m()*.38,W.life=W.max+e-lt,W.light=d*(.837+.246*m()),W.grain=m(),W.alpha=(Mt?.048:ot===2?.085:ot===1?.327:.944)*(.34+.66*B)*(t.isPlayer?1:.84),W.size=ot===2?.62+m()*.95:ot===1?.122+m()*.364:.017+.057*m()**2,W.size*=.54+B*.63,W.ratio=ot===2?1.176:ot===1?1.92:1.79+m()*2.29,this.live=1}}}render(t,e){this.fans.draw(t),this.ripples.update(t),this.exposure*=Math.exp(-t*6);let i=e.race.player,n=fr(i.yaw),r=kn(i.yaw),o=0,a=0;if(!this.live)return;let c=0;for(let l of this.pool){if(l.life<=0)continue;let h=ah(l.life,t,l.max-l.life+t);if(l.life-=t,l.life<=0)continue;let u=1-l.life/l.max;if(l.vy-=(l.kind===2?l.sea?9.81:1.29:18.95)*h,l.x+=l.vx*h,l.z+=l.vz*h,l.y+=l.vy*h,l.secondary&&(l.ground+=(l.vx*l.gx+l.vz*l.gz)*h,l.y<l.ground)){this.ripples.contact(l,e.course),l.life=0;continue}if(l.kind===2&&!l.sea&&(l.vx+=.97*h,l.vz+=.69*h,l.owner!==i.idx&&!i.flight)){let x=l.x-i.x,g=l.z-i.z,p=l.y-i.y;if(an(x)<3.2&&an(g)<3.2&&p>.09&&p<2.39){let y=x*n+g*r,A=x*r-g*n;if(an(y)<1.69&&an(A)<2.55){let _=1-J(.41,1.69,an(y)),M=(y>=0?1:-1)*_*h*ah(17,an(i.v)*.46);l.x+=n*M,l.z+=r*M,l.y+=an(M)*.33,l.alpha*=Math.exp(-t*8.1*_),o+=_*l.alpha,a+=_*l.alpha*y}}}let f=Math.exp(-(l.kind===0?1.81:2.65)*h);l.vx*=f,l.vz*=f;let m=c*4,d=l.size*(l.kind===0?1:l.kind===1?.659+1.74*u:.41+1.21*kf(u));this.source[m]=l.x,this.source[m+1]=l.y,this.source[m+2]=l.z,this.source[m+3]=d,this.speed[m]=l.vx,this.speed[m+1]=l.vy,this.speed[m+2]=l.vz,this.speed[m+3]=d*l.ratio,this.style[m]=l.alpha*(1-J(.069,1,u)),this.style[m+1]=l.kind,this.style[m+2]=l.grain,this.style[m+3]=l.light,c++}if(o>.004&&(this.exposure=y_(this.exposure,be(o*2.4)),this.bias=Math.max(-1,Math.min(1,a/o))),this.live=c,this.geo.instanceCount=c,c)for(let l of["source","speed","style"]){let h=this.geo.attributes[l];h.clearUpdateRanges(),h.addUpdateRange(0,c*4),h.needsUpdate=!0}}},Ff=class{constructor(t){this.count=54;let e=this.geo=zf(this.count);this.place=ln(e,"place",this.count,4,!0),this.detail=ln(e,"detail",this.count,4,!0),this.drops=Array.from({length:this.count},()=>({life:0}));let i=new Me({transparent:!0,depthWrite:!1,depthTest:!1,toneMapped:!1,vertexShader:`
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
        }`}),n=this.mesh=new ae(e,i);n.frustumCulled=!1,n.renderOrder=128,t.add(n),this.reset()}reset(){this.amt=0,this.hit=null,this.index=0,this.geo.instanceCount=0,this.random=Ue(733);for(let t of this.drops)t.life=0}update(t,e,i){let n=i.race.player,r=an(n.v),o=this.random;if(e.motion===!1||n.blink>0||e.phase==="finish"||e.phase==="roll"){this.geo.instanceCount&&this.reset();return}let a=J(3,49,r),c=n.lastDepth,l=i.fx.spray,h=n.flight?0:l.exposure,u=n.strike,f=u&&this.hit!==u&&i.race.time-u.time<.145;this.hit=u;let m=(e.back?-1:1)*(f?u.side:h>c?l.bias:n.waterBias),d=f?2+u.strength*10:0;for(this.amt+=((f?d:0)+a*t*(c*33+29*h))*(i.mode===2?1.21:1);this.amt>=1;){this.amt--;let _=this.drops[this.index];this.index=(this.index+1)%this.count;let M=o()<.5+.5*m?1:-1;_.x=M*(.26+o()*.71),_.y=o()*1.86-.97,an(_.y)<.43&&an(_.x)<.43&&(_.x+=M*.23),_.size=.006+.035*o()**3,_.seed=o()*8,_.life=_.max=.29+.68*o(),_.rate=.17+o()*.44}let x=this.place,g=this.detail,p=i.camera.aspect,y=i.course.inside(n.s,"tunnel")?.52:1,A=0;for(let _ of this.drops){if(_.life<=0||(_.life-=t,_.life<=0))continue;let M=1-_.life/_.max;_.x+=t*(_.x*.46*a*M+.015*kn(_.seed)),_.y+=t*(_.y*.33*a*M+.062*a-M*_.rate);let w=A*4,S=_.size*(1-.38*M)*ah(1,p);x[w]=_.x,x[w+1]=_.y,x[w+2]=S/p,x[w+3]=S*(1+M*_.rate),g[w]=_.seed,g[w+1]=.73*(1-J(.22,1,M)),g[w+2]=y,g[w+3]=0,A++}this.geo.instanceCount=A,A&&(this.geo.attributes.place.needsUpdate=!0,this.geo.attributes.detail.needsUpdate=!0)}},w_=`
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
`;function ch(s,t,e,i,n=e.jets){if(!n)return;let r=n.findIndex(([y])=>y>n[0][0]+53);if(r>0){ch(s,t,e,i,n.slice(0,r)),ch(s,t,e,i,n.slice(r));return}let o=1776*n.length,a=Ue(2209+n[0][0]),c=zf(o),l=ln(c,"start",o,4),h=ln(c,"across",o,4),u=ln(c,"forward",o,4),f=ln(c,"params",o,4),m=e.sea||e.falls;for(let y=0;y<n.length;y++){let[A,_,M,w]=n[y],S=t.sample(A),b=[...ht(S,_*(S.wall+(m?1.23:.333))),A],v=[_*S.tz,-_*S.bank,-_*S.tx,M],T=[S.tx,S.grade,S.tz,w];for(let D=y;D<o;D+=n.length)l.set(b,4*D),h.set(v,4*D),u.set(T,4*D),f.set([a(),a(),a(),a()],4*D)}let d=new ae(c,a0(i,w_,{clock:s.m.time,surge:{value:m?1:0}}));d.renderOrder=5;let x=new Ie;x.add(d),s.scene.add(x);let g=(n.at(-1)[0]-n[0][0])*.5,p=t.sample(n[0][0]+g);c.boundingSphere=new $e(new z(p.x,p.y+4,p.z),g+29),s.detail.push({g:x,x:p.x,z:p.z,r:225+g,jet:c,count:o,spread:g})}var{sin:dr,cos:po,abs:c0,min:mo,max:l0,sqrt:b_,PI:hT,hypot:h0}=Math;function pr(s,t,e,i,n=!1){let r=new Float32Array(e*i),o=n?new sn(r,i):new Xe(r,i);return o.setUsage(rs),s.setAttribute(t,o),r}function Gf(s,t){for(let e of t)s.attributes[e].needsUpdate=!0}function Ca(s,t,e,i){let n=dr(s.yaw),r=po(s.yaw),o=s.track,a=r*t-n*e,c=n*t+r*e,l=o.grade*(a*o.tx+c*o.tz)+o.bank*(c*o.tx-a*o.tz);return[s.x+a,s.y+l+i,s.z+c]}var Bf=class{constructor(t){let e=this.n=1520,i=this.geo=new je;this.vertices=pr(i,"position",e*4,3),this.life=pr(i,"fade",e*4,2);let n=[],r=[];for(let c=0;c<e;c++){let l=c*4;n.push(l,l+1,l+3,l+3,l+2,l),r.push(0,0,1,0,0,1,1,1)}i.setAttribute("uv",new He(r,2)),i.setIndex(n);let o=new Me({side:Ce,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1,uniforms:{raceTime:{value:0}},vertexShader:`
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
        }`});this.material=o;let a=this.obj=new ae(i,o);a.frustumCulled=!1,a.renderOrder=1,t.add(a),this.reset()}reset(){this.index=0,this.count=0,this.geo.setDrawRange(0,0),this.previous=new Array(10).fill(null)}update(t,e,i,n){let r=t.idx*2+e;if(i<.029||t.blink>0){this.previous[r]=null;return}let{track:o,tire:a,axles:c}=t.spec,l=e?o:-o,h=Ca(t,l-a*.49,c[1],.02),u=Ca(t,l+a*.49,c[1],.02),f=this.previous[r];if(f){let m=h0(f.left[0]-h[0],f.left[2]-h[2]);if(m<.21)return;if(m<8.176){let d=this.index;this.vertices.set(f.left,d*12),this.vertices.set(f.right,d*12+3),this.vertices.set(h,d*12+6),this.vertices.set(u,d*12+9);for(let x=0;x<4;x++)this.life[d*8+2*x]=n,this.life[d*8+2*x+1]=x<2?f.alpha:i;this.index=(d+1)%this.n,this.count=mo(this.count+1,this.n),this.changed=!0}}this.previous[r]={left:h,right:u,alpha:i}}render(t){this.changed&&(this.geo.setDrawRange(0,this.count*6),this.changed=!1,Gf(this.geo,["position","fade"])),this.material.uniforms.raceTime.value=t}};function S_(){let s=Ue(7514),t=128;return gi(t,t,(i,n,r)=>{let o=i.createImageData(t,t),a=o.data,c=[4,8,16,32,64].map(h=>({n:h,t:Array.from({length:(h+1)*(h+1)},()=>s()-.5)}));function l({n:h,t:u},f,m){let d=h*f,x=h*m,g=d|0,p=x|0,y=g+p*(h+1),A=J(0,1,d-g),_=J(0,1,x-p);return Q(Q(u[y],u[y+1],A),Q(u[y+h+1],u[y+h+2],A),_)}for(let h=0;h<t*t;h++){let u=h%t/t,f=Math.floor(h/t)/t,m=0;for(let g=0;g<5;g++)m+=l(c[g],u,f)*.61**g;let d=2*h0(u-.5,f-.5),x=(1-J(.088,.982,d+m*.28))*(1-J(.82,1,d));a[h*4]=a[h*4+1]=a[h*4+2]=255,a[h*4+3]=be(x*(.7+m*.84))*255}i.putImageData(o,0,0)})}var Vf=class{constructor(t){let i=this.geo=new Rn,n=new ti(1,1);i.index=n.index,i.setAttribute("position",n.attributes.position),i.setAttribute("uv",n.attributes.uv),this.points=pr(i,"cloud",384,4,!0),this.tint=pr(i,"shade",384,4,!0),this.angle=pr(i,"turn",384,1,!0);let r=new Me({transparent:!0,depthWrite:!1,uniforms:{map:{value:S_()}},vertexShader:`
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
        }`}),o=new ae(i,r);o.frustumCulled=!1,o.renderOrder=7,t.add(o),this.pool=Array.from({length:384},()=>({life:0})),this.i=0,i.instanceCount=0}reset(){for(let t of this.pool)t.life=0;this.geo.instanceCount=0}spawn(t,e,i,n,r,o,a,c,l,h){let u=this.pool[this.i];this.i=(this.i+1)%this.pool.length,u.x=t,u.y=e,u.z=i,u.vx=n,u.vy=r,u.vz=o,u.life=u.max=l,u.alpha=a,u.size=c,u.tint=h,u.spin=Math.random()*6.28}render(t){let e=0;for(let i of this.pool){if(i.life<=0)continue;i.life-=t;let n=1-i.life/i.max,r=e*4,o=t*(1-n*.864);i.x+=i.vx*o,i.y+=i.vy*t,i.z+=i.vz*o,this.points[r]=i.x,this.points[r+1]=i.y,this.points[r+2]=i.z,this.points[r+3]=i.size*(.219+b_(n)*.978),this.tint[r]=i.tint[0],this.tint[r+1]=i.tint[1],this.tint[r+2]=i.tint[2],this.tint[r+3]=i.alpha*(1-J(.061,1,n)),this.angle[e]=i.spin+dr(i.spin)*n*1.6,e++}this.geo.instanceCount=e,e&&Gf(this.geo,["cloud","shade","turn"])}},Hf=class{constructor(t){let i=this.geo=new je;this.p=pr(i,"position",392,3),this.c=pr(i,"color",392,3);let n=new Ko(i,new Qr({vertexColors:!0,depthWrite:!1,transparent:!0,blending:Es,toneMapped:!1}));n.frustumCulled=!1,n.renderOrder=6,i.setDrawRange(0,0),t.add(n),this.pool=Array.from({length:196},()=>({life:0})),this.i=0}reset(){for(let t of this.pool)t.life=0;this.geo.setDrawRange(0,0)}burst(t,e,i,n){let r=Math.random;for(let o=0;o<n;o++){let a=this.pool[this.i];this.i=(this.i+1)%this.pool.length,a.x=t[0]+.063*r(),a.y=t[1]+.157*r(),a.z=t[2]+.086*r();let c=e.v*(.161+r()*.417),l=(r()-.5)*mo(22,4+i);a.dx=dr(e.dir)*c+po(e.dir)*l,a.dz=-po(e.dir)*c+dr(e.dir)*l,a.dy=r()*(3+mo(i*.15,6)),a.life=.087+r()*.365,a.ground=e.y}}render(t){let e=0;for(let i of this.pool){if(i.life<=0)continue;i.life-=t;let n=e*6,r=be(i.life*9);i.x+=i.dx*t,i.z+=i.dz*t,i.y+=i.dy*t,i.dy-=t*17.7,i.y<i.ground&&(i.dy=c0(i.dy)*.35,i.y=i.ground+.04),this.p[n]=i.x,this.p[n+1]=i.y,this.p[n+2]=i.z,this.p[n+3]=i.x-i.dx*.022,this.p[n+4]=i.y-i.dy*.022,this.p[n+5]=i.z-i.dz*.022,this.c[n]=r*2,this.c[n+1]=r,this.c[n+2]=r*.319,this.c[n+3]=r*.309,this.c[n+4]=r*.025,this.c[n+5]=r*.005,e++}this.geo.setDrawRange(0,e*2),e&&Gf(this.geo,["position","color"])}},T_=[.584,.402,.249],E_=[.797,.829,.883],C_=[.664,.641,.614],D_=[.218,.238,.278],hh=class{constructor(t,e){this.smoke=new Vf(t),this.treads=new Bf(t),this.spray=new lh(t,e),this.sparks=new Hf(t),this.reset()}reset(){this.sparks.reset(),this.smoke.reset(),this.treads.reset(),this.spray.reset(),this.emission=new Float32Array(5)}impact(t){let e=t.car,i;if(t.type==="wall")i=Ca(e,t.side*e.spec.width*.48,-.65,.33);else if(t.type==="contact")i=[(e.x+t.other.x)*.5,e.y+.41,(e.z+t.other.z)*.5];else return;this.sparks.burst(i,e,t.strength,mo(61,4+t.strength*3.16));for(let n=0;n<mo(5,t.strength*.38);n++)this.smoke.spawn(...i,2*(Math.random()-.5),1.448,1.1,.235,1.76,.74,C_)}update(t,e,i){if(!i.race.go||e.paused||t===0)return;let n=i.race,r=n.player;for(let o of n.grid){let a=c0(o.v),c=o.isPlayer||(o.x-r.x)**2+(o.z-r.z)**2<131**2,l=i.course.inside(o.s,"tunnel");if(c&&o.blink<=0&&this.spray.impact(o,i,l),o.flight){this.treads.update(o,0,0,n.time),this.treads.update(o,1,0,n.time),this.emission[o.idx]=0;continue}let h=(o.track.path===1&&!o.merge?1:o.off)*J(4,36,a),u=c?l0(J(.09,.8,o.skid||0),o.burn*1.313,o.brake*J(24,61,a)*.33):0,f=1-be(.91*o.wet+1.45*o.pool),m=l0(u,h*.723)*f,d=mo(.612,u*.52+h*.116)*f;if(this.treads.update(o,0,d,n.time),this.treads.update(o,1,d,n.time),!c||o.blink>0||(this.spray.emit(o,t,i.quality,l),o.touch>.045&&o.v>11&&Math.random()<.59&&this.sparks.burst(Ca(o,o.wallSide*o.spec.width*.48,1.56,.23),o,3,4),m<.087))continue;let x=h>.35?T_:i.course.inside(o.s,"tunnel")?D_:E_;this.emission[o.idx]+=t*(11+m*34)*(o.isPlayer?1:.698);let g=Math.random;for(;this.emission[o.idx]>=1;){this.emission[o.idx]--;for(let p of[-1,1]){let y=Ca(o,o.spec.track*p,o.spec.axles[1]+.18,.162+g()*.095),A=g()*t*a;y[0]-=dr(o.dir)*A,y[2]+=po(o.dir)*A;let _=a*(.083+.17*g()),M=(g()-.467)*2.008+p*.62;this.smoke.spawn(...y,dr(o.dir)*_+po(o.yaw)*M,.48+g()*.79,-po(o.dir)*_+dr(o.yaw)*M,(.153+.361*m)*(.637+.36*g()),(.977+1.23*g())*(.61+.48*m),.624+g()*.69,x)}}}this.treads.render(n.time),this.sparks.render(t),this.smoke.render(t),this.spray.render(t,i),this.spray.lens.update(t,e,i)}};var ls=.08,p0=420,uh=12,R_=(s,t)=>"breakwater.1.ghost.tides-air."+s+"-"+t,u0=(s,t)=>{let{x:e,y:i,z:n,yaw:r,total:o}=s,{grade:a,bank:c}=ya(s);return{x:e,y:i,z:n,yaw:r,d:o-t,grade:a,bank:c}};function m0(s,t,e){return{x:Q(s.x,t.x,e),y:Q(s.y,t.y,e),z:Q(s.z,t.z,e),d:Q(s.d,t.d,e),yaw:De(s.yaw+De(t.yaw-s.yaw)*e),grade:Q(s.grade,t.grade,e),bank:Q(s.bank,t.bank,e)}}function f0(s){if(!s)return null;let t=new Uint8Array(s.frames.length*uh),e=new DataView(t.buffer);s.frames.forEach((n,r)=>{let o=r*uh;e.setUint16(o,Math.round((n.x+128)*30)),e.setUint16(o+2,Math.round((n.z+1200)*26)),e.setUint16(o+4,Math.round(n.y*256)),e.setInt16(o+6,Math.round(De(n.yaw)*1e4)),e.setUint16(o+8,Math.round((n.d+64)*8)),e.setInt8(o+10,ft(Math.round(n.grade*500),-127,127)),e.setInt8(o+11,ft(Math.round(n.bank*500),-127,127))});let i="";for(let n=0;n<t.length;n+=4096)i+=String.fromCharCode(...t.subarray(n,n+4096));return{time:s.time,data:btoa(i)}}function d0(s,t,e){if(!s||!Number.isFinite(s.time)||s.time<60||s.time>p0||typeof s.data!="string"||s.data.length>85e3)return null;let i=Uint8Array.from(atob(s.data),a=>a.charCodeAt(0));if(i.length/uh!==Math.ceil(s.time/ls)+1)return null;let r=new DataView(i.buffer),o=[];for(let a=0;a<i.length;a+=uh){let c={x:r.getUint16(a)/30-128,z:r.getUint16(a+2)/26-1200,y:r.getUint16(a+4)/256,yaw:r.getInt16(a+6)/1e4,d:r.getUint16(a+8)/8-64,grade:r.getInt8(a+10)/500,bank:r.getInt8(a+11)/500},l=o.at(-1);if(l&&(c.d<l.d||c.d-l.d>25||Math.hypot(c.x-l.x,c.y-l.y,c.z-l.z)>14))return null;o.push(c)}return Math.abs(o[0].d-(e?-30:0))>.15||Math.abs(o.at(-1).d-t.L)>.15?null:{time:s.time,frames:o}}function g0(s,t){if(!s||t<0||t>s.time)return null;let e=Math.min(s.frames.length-2,Math.floor(t/ls)),i=Math.min((e+1)*ls,s.time);return m0(s.frames[e],s.frames[e+1],ft((t-e*ls)/(i-e*ls),0,1))}function I_(s,t){let e=s.frames;if(t<e[0].d)return 0;let i=0,n=e.length-1;for(;n-i>1;){let o=i+n>>1;e[o].d<t?i=o:n=o}let r=ft((t-e[i].d)/Math.max(.001,e[n].d-e[i].d),0,1);return Q(i*ls,Math.min(s.time,n*ls),r)}var Da=class{constructor(t){this.key=R_(t.level,t.selected),this.course=t.course,this.best=[null,null],this.dirty=!1,this.closed=!1;try{let i=JSON.parse(localStorage.getItem(this.key));i?.version===2&&i.length===Math.round(this.course.L)&&(this.best[0]=d0(i.grid,this.course,!0),this.best[1]=d0(i.flying,this.course,!1))}catch{}let e=t.player;this.begin(u0(e,(e.lap-1)*this.course.L),e.lap,e.lapStart),this.valid=t.time===0}begin(t,e,i){this.lap=e,this.start=i,this.offset=(e-1)*this.course.L,this.reference=this.best[e===1?0:1],this.frames=[t],this.previous=t,this.last=0,this.valid=!0}tick(t){if(this.closed)return;let e=t.player,i=t.time-this.start,n=!!e.finish||e.lap!==this.lap,r=n?e.lapStart-this.start:i;if((e.blink>0||e.flight?.fall||e.v<-.5||r>p0)&&(this.valid=!1),!this.valid&&!n){this.previous=null;return}let o=u0(e,this.offset),a=c=>m0(this.previous||o,o,ft((c-this.last)/Math.max(1e-8,i-this.last),0,1));if(this.valid)for(;this.frames.length*ls<r;){let c=a(this.frames.length*ls);c.d=Math.max(this.frames.at(-1).d,Math.min(this.course.L,c.d)),this.frames.push(c)}if(n){let c=a(r);c.d=this.course.L;let l=this.lap===1?0:1;if(this.valid&&r>=60&&(!this.best[l]||r<this.best[l].time)&&(this.frames.push(c),this.best[l]={frames:this.frames,time:r},this.dirty=!0),e.finish){this.closed=!0,this.reference=null;return}this.begin({...c,d:0},e.lap,e.lapStart),o.d-=this.course.L}this.previous=o,this.last=t.time-this.start}delta(t){if(!this.reference||t.player.wrong>.3||t.player.v<0)return null;let e=t.player.total-this.offset;return t.time-this.start-I_(this.reference,e)}save(){if(!(!this.dirty||!this.closed)){this.dirty=!1;try{let t={version:2,length:Math.round(this.course.L),grid:f0(this.best[0]),flying:f0(this.best[1])};localStorage.setItem(this.key,JSON.stringify(t))}catch{return!1}return!0}}};var fh=class{constructor(t){this.view=t,this.models=[],this.fade={value:0},this.glass=new Me({transparent:!0,side:Ce,depthWrite:!1,depthFunc:Zn,uniforms:{fade:this.fade},vertexShader:`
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
        }`}),this.glass.forceSinglePass=!0,this.depth=this.glass.clone(),this.depth.colorWrite=!1,this.depth.depthWrite=!0,this.depth.fragmentShader="void main(){gl_FragColor=vec4(0.);}"}build(t){let e=new Ie;for(let i of t.far.children)if(!(!i.isMesh||i.material.transparent))for(let n of[this.depth,this.glass]){let r=new ae(i.geometry,n);r.renderOrder=n===this.depth?41:42,e.add(r)}return e.visible=!1,this.view.scene.add(e),{base:e}}update(t,e){let i=this.view.race,n=i.ghost;if(this.active&&(this.active.base.visible=!1),t.phase!=="race"||!n?.reference||t.ghost!==1)return;let r=i.time-n.start,o=g0(n.reference,r);if(!o)return;let a=i.player,c=Math.hypot(o.x-a.x,o.z-a.z),l=J(4.4,9,c)*(1-J(86,132,c))*J(.1,.65,r)*(1-J(n.reference.time-1,n.reference.time,r));if(l<.01)return;for(let f of i.grid)f.isPlayer||(l*=J(3.8,7,Math.hypot(f.x-o.x,f.z-o.z)));let h=(o.x-a.x)*Math.sin(a.dir)-(o.z-a.z)*Math.cos(a.dir);if(l*=J(-1,4,t.back?-h:h),l<.01)return;let u=a.spec.id;this.active=this.models[u]??=this.build(this.view.fleet[u]),this.active.base.visible=!0,this.fade.value=l,o.track=o,e(this.active,o)}};var dh=class{constructor(){this.reset()}reset(){this.elapsed=this.frames=this.slow=this.late=this.stable=this.thirty=0}update(t,e){if(t<=0||t>.18||(this.elapsed+=t,this.frames++,t>.026&&this.slow++,t>.043&&this.late++,Math.abs(t-1/30)<.0015&&this.thirty++,this.elapsed<1.58))return!1;let i=this.frames/this.elapsed,r=!(this.thirty>=.89*this.frames&&this.late<=1)&&(i<35||i<46&&(this.slow>.27*this.frames||this.late>.067*this.frames)),o=i>=55.5&&this.slow<.075*this.frames;this.stable=o?this.stable+1:0,this.elapsed=this.frames=this.slow=this.late=this.thirty=0;let a=e.qualityState,c=a;if(r){let l=e.quality===2?.76:.68;c=Math.max(l,a-(i<30?.16:.08))}else this.stable>=3&&a<1&&(c=Math.min(1,a+.08));return Math.abs(c-a)<.001?!1:(this.stable=0,e.qualityState=Math.round(100*c)*.01,e.resize(),!0)}};function L_(s){let{start:t,across:e,forward:i}=s.jet.attributes;if(!t||!e||!i)return;let n=new Ei,r=new z,o=new z;for(let c=0;c<t.count&&!(c&&t.getW(c)===t.getW(0)&&t.getX(c)===t.getX(0)&&t.getZ(c)===t.getZ(0));c++)r.fromBufferAttribute(t,c),n.expandByPoint(r),r.y+=1.6*i.getW(c)+2,n.expandByPoint(r),o.fromBufferAttribute(e,c),r.addScaledVector(o,e.getW(c)*1.32),n.expandByPoint(r),r.y-=1.6*i.getW(c)+2,n.expandByPoint(r);let a=n.expandByScalar(12).getBoundingSphere(new $e);if(!(!Number.isFinite(a.radius)||a.radius<=0)){s.jet.boundingSphere=a;for(let c of s.g.children)c.geometry===s.jet&&(c.frustumCulled=!0)}}var ph=class{constructor(t){this.streams=t.detail.filter(e=>e.jet);for(let e of this.streams)L_(e);this.lastShadow=-1,t.scene.updateMatrix(),t.scene.matrixAutoUpdate=!1;for(let e of t.detail)!e.animate&&e.g.isObject3D&&(e.g.updateMatrixWorld(!0),e.g.traverse(i=>{i.matrixAutoUpdate=!1,i.matrixWorldAutoUpdate=!1}))}prepare(t,e){let i=t.sun.shadow;i.autoUpdate=e.phase!=="grid",!i.autoUpdate&&(e.snap||!i.map||t.t-this.lastShadow>.14)&&(i.needsUpdate=!0,this.lastShadow=t.t);for(let n of this.streams){if(!n.g.visible||!n.jet.boundingSphere)continue;let r=n.jet.boundingSphere.distanceToPoint(t.camera.position),o=t.quality===2?145:t.quality?95:70;if(r>o){let a=1-Math.min(.57,(r-o)*.0038);n.jet.instanceCount=Math.ceil(n.jet.instanceCount*a)}}}};var mh=2,Wf=3,x0=4,P_=`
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
`,N_=`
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
`;function qf(s,t){let e=new Map,i={value:0},n={value:s.sunDir};function r(a,c,l=a){let h=a.material;if(!a.isMesh||!h?.color||h.transparent||a.geometry.isInstancedBufferGeometry||!a.geometry.attributes.normal)return;let u=e.get(h);u||(u=new Me({uniforms:{albedo:{value:h.color},emission:{value:h.emissive||new Zt(0)},imageMap:{value:h.map||null},mapped:{value:!!h.map},cut:{value:h.alphaTest||0},lit:{value:h.isMeshBasicMaterial?0:1},indoor:i,sun:n},vertexShader:P_,fragmentShader:N_,vertexColors:!0,side:Ce,toneMapped:!1}),e.set(h,u));let f=new ae(a.geometry,u);f.layers.set(c),f.matrixAutoUpdate=!1,l!==a&&(a.updateMatrix(),f.matrix.copy(a.matrix)),l.add(f)}t.layers.set(mh),t.layers.enable(Wf),s.roadWater.camera.layers.set(mh),s.roadWater.camera.layers.enable(x0),s.sky.layers.enable(mh);let o=[];for(let{g:a}of s.detail)a.traverse(c=>{c.isMesh&&o.push(c)});for(let a of o)r(a,a.userData.tarmac?Wf:mh);for(let a of s.scene.children)a.material===s.m.field&&!a.isBatchedMesh&&r(a,Wf);for(let a of s.fleet)for(let c of a.far.children)r(c,x0,a.base);return i}function y0(s,t){if(t.phase==="grid"||!s.quality||s.race.player.flight?.fall)return!1;let e=s.roadWater,i=s.race.player.track,n=s.course.roads[i.path].wetZones;for(let r=0;r<n.length;r++){let o=n[r];if(!(i.s<=o.from-108||i.s>=o.to+64))return t.snap||e.zone!==o||e.last.distanceToSquared(s.camera.position)>5.7*5.7?!0:s.t>=e.next}return!1}var gh=class{constructor(t){this.view=t,this.face=0,this.last=NaN,this.lastX=0,this.lastZ=0,this.next=0;let e=t.renderer.extensions.has("EXT_color_buffer_float");this.cube=new _s(192,{format:ui,type:e?Di:di,generateMipmaps:!0,minFilter:Xi,magFilter:Ye}),this.camera=new vs(.095,379,this.cube),this.camera.coordinateSystem=Wi,this.camera.updateCoordinateSystem(),this.budget=new ph(t),this.indoor=t.quality?qf(t,this.camera):null,this.wetFrames=0,this.wetTime=-1,this.pending=0,this.local={value:this.cube.texture},this.amount={value:0};let i=new Set;for(let a of t.fleet)a.shell.traverse(c=>{c.material?.isMeshStandardMaterial&&c.material.roughness<.24&&i.add(c.material)});let n=this.local,r=this.amount,o=ce.envmap_physical_pars_fragment.replace("return envMapColor.rgb * envMapIntensity;",`
       float fraction=bwReflect*(1.-smoothstep(.235,.556,roughness));
       vec3 localRGB=textureLod(bwCube, reflectVec, .15+roughness*7.4).rgb;
       vec3 light=mix(envMapColor.rgb*envMapIntensity,localRGB*1.016,fraction);
       return light;`);for(let a of i){let c=a.customProgramCacheKey(),l=a.onBeforeCompile.bind(a);a.customProgramCacheKey=()=>c+"-dynamic-coat",a.onBeforeCompile=(h,u)=>{l(h,u),h.uniforms.bwCube=n,h.uniforms.bwReflect=r,h.fragmentShader=h.fragmentShader.replace("#include <envmap_physical_pars_fragment>",`uniform samplerCube bwCube;uniform float bwReflect;
`+o)}}}off(){this.amount.value=0}update(t,e){let i=this.view,n=i.renderer,r=i.race.player;if(this.budget.prepare(i,t),!i.quality){this.off();return}this.indoor??=qf(i,this.camera),this.indoor.value=e;let o=(this.lastX-r.x)**2+(this.lastZ-r.z)**2,a=!Number.isFinite(this.last);!a&&o>3844&&!this.pending&&(this.pending=6),this.amount.value=(.493+.31*e)*(i.qualityState<.74?.678:1)*(1-this.pending/6);let c=i.t-this.wetTime,l=i.roadWater;if(this.wetFrames&&(c<.028||this.wetFrames>=2&&c<.05)&&(l.next=Math.max(l.next,i.t+1e-4)),y0(i,t)){a&&this.off(),this.wetTime=i.t,this.wetFrames++;return}if(this.wetFrames=0,!a&&!this.pending&&(i.t<this.next||o<.003&&Math.abs(r.v)<.11))return;this.last=r.total,this.lastX=r.x,this.lastZ=r.z,this.next=i.t+(i.quality===2?0:i.qualityState>.87?.025:.05);let h=i.sky,u=n.getRenderTarget(),f=n.shadowMap.autoUpdate;n.shadowMap.autoUpdate=!1,this.camera.position.set(r.x,r.y+1.039,r.z),this.camera.updateMatrixWorld(),h.position.copy(this.camera.position);try{a?(this.camera.update(n,i.scene),this.face=0):(n.setRenderTarget(this.cube,this.face),n.render(i.scene,this.camera.children[this.face]),this.face=(this.face+1)%6,this.pending&&this.pending--)}finally{h.position.copy(i.camera.position),n.setRenderTarget(u),n.shadowMap.autoUpdate=f}}};var xh=class{constructor(t){this.view=t,this.materials=new Map,this.camera=new qe,this.camera.layers.set(1),this.normal=new z,this.point=new z,this.ray=new z,this.plane=new Gi,this.clip=new de,this.corner=new de,this.target=new Ci(448,256,{type:t.renderer.extensions.has("EXT_color_buffer_float")?Di:di,minFilter:Ye,magFilter:Ye,generateMipmaps:!1}),this.uniforms={bwReflection:{value:this.target.texture},bwMatrix:{value:new xe},bwAmount:{value:0},bwTime:t.m.time,bwNoise:{value:t.foam},bwSides:{value:Array.from({length:5},()=>new Kt)},bwCar:{value:Array.from({length:5},()=>new de)},bwTyre:{value:Array.from({length:5},()=>new de)}},this.next=-1,this.last=new z(0,-100,0)}surface(t,e){if(!t)return e;if(this.materials.has(t))return this.materials.get(t);let i=e.clone(),{width:n,height:r,data:o,across:a,lengthwise:c}=t.tile,l=new ki(o,n,r,ns,di);l.minFilter=Xi,l.magFilter=Ye,l.generateMipmaps=!0,l.anisotropy=4,l.needsUpdate=!0;let h=new de(a/n,c/r,t.from,.5/r);return i.customProgramCacheKey=()=>t.path===1?"gravel-pools":"wet-asphalt",i.onBeforeCompile=(u,f)=>{e.onBeforeCompile(u,f),Object.assign(u.uniforms,this.uniforms,{bwTile:{value:l},bwArea:{value:h},bwIndoor:{value:t.tunnel?1:0},bwJets:{value:t.jets?1:0}}),u.vertexShader=`varying vec3 bwPosition;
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
       `)},this.materials.set(t,i),i}enable(){let t=this.view;t.sky.layers.enable(1);for(let e of[t.hemi,t.sun,t.lamp])e.layers.enable(1);for(let{g:e}of t.detail)e.traverse(i=>{i.isMesh&&!i.userData.tarmac&&i.layers.enable(1)});for(let e of t.fleet)e.base.traverse(i=>{i.isMesh&&!i.material.transparent&&i.layers.enable(1)})}update(t,e){let i=this.view,{renderer:n,scene:r,camera:o}=i,a=i.race.player,c=e||a.track,l=i.course.roads[c.path],h=c.s,u=l.wetZones.find(L=>h>L.from-108&&h<L.to+64),f=this.uniforms;if(f.bwAmount.value=0,!u||t.phase==="grid")return;for(let L of i.race.grid){let k=f.bwCar.value[L.idx],B=f.bwTyre.value[L.idx],j=Math.abs(L.v),V=L.v<0?-1:1,O=L.spec.axles[V===1?1:0];k.set(L.x-Math.sin(L.yaw)*O,L.z+Math.cos(L.yaw)*O,V*Math.sin(L.dir),-V*Math.cos(L.dir));let W=L.flight||L.blink>0?0:J(2,34,j),lt=L.trails,ot=Math.sin(L.dir-L.yaw)*V,Mt=W*Math.min(1,(.28*L.water[4]+.75*lt[2]+.28*lt[0])*(1-.66*ot)),$t=W*Math.min(1,(.28*L.water[6]+.75*lt[3]+.28*lt[1])*(1+.66*ot));f.bwSides.value[L.idx].set(V>0?Mt:$t,V>0?$t:Mt),B.set(L.spec.track*Math.cos(L.dir-L.yaw),Math.min(22,.36*j+1),Math.max(Mt,$t),ft(.5*L.turn/Math.max(j,6),-.012,.012))}if(!i.quality||a.flight?.fall)return;let m=J(u.from-108,u.from-33,h)*(1-J(u.to+18,u.to+64,h));f.bwAmount.value=m;let d=i.quality===2&&i.qualityState>.72,x=d?672:448;if(!(t.snap||this.zone!==u||this.last.distanceToSquared(o.position)>5.7*5.7)&&i.t<this.next)return;this.zone=u,this.next=i.t+(d?0:i.qualityState<.8?.051:.03),this.last.copy(o.position),this.target.width!==x&&this.target.setSize(x,x*9/16);let p=ft(h+(t.back?-3:3),0,l.L),y=l.gaps?.find(L=>L.voidAt(p));y&&(p=t.back?y.lip:y.end);let A=l.sample(p,c.lat),_=this.normal.set(A.tz*A.bank-A.tx*A.grade,1,-A.tx*A.bank-A.tz*A.grade).normalize(),M=this.point.set(A.x,A.y+.012,A.z),w=this.camera;w.position.subVectors(o.position,M).reflect(_).add(M),w.up.set(0,1,0).applyQuaternion(o.quaternion).reflect(_),this.ray.set(0,0,-1).applyQuaternion(o.quaternion).reflect(_).add(w.position),w.lookAt(this.ray),w.updateMatrixWorld(),w.projectionMatrix.copy(o.projectionMatrix),f.bwMatrix.value.multiplyMatrices(w.projectionMatrix,w.matrixWorldInverse);let S=this.plane.setFromNormalAndCoplanarPoint(_,M).applyMatrix4(w.matrixWorldInverse),E=this.clip.set(S.normal.x,S.normal.y,S.normal.z,S.constant),b=w.projectionMatrix.elements,v=this.corner.set((Math.sign(E.x)+b[8])/b[0],(Math.sign(E.y)+b[9])/b[5],-1,(1+b[10])/b[14]);E.multiplyScalar(2/E.dot(v)),b[2]=E.x,b[6]=E.y,b[10]=E.z+1-.002,b[14]=E.w,w.projectionMatrixInverse.copy(w.projectionMatrix).invert();let T=n.getRenderTarget(),D=n.shadowMap.autoUpdate,U=[];for(let L of i.detail)L.g.visible&&(L.x-a.x)**2+(L.z-a.z)**2>(L.r>950?520:251)**2&&(L.g.visible=!1,U.push(L.g));n.shadowMap.autoUpdate=!1,i.sky.position.copy(w.position);try{n.setRenderTarget(this.target),n.render(r,w)}finally{n.setRenderTarget(T),n.shadowMap.autoUpdate=D;for(let L of U)L.visible=!0;i.sky.position.copy(o.position)}}};var{cos:Xf,sin:Ns,PI:RT,max:IT,min:U_,abs:k_}=Math,Yf=5560319,v0=1385523,O_=8951966;function F_(s,t,e,i){let n=e.wall,r=(c,l,h=0)=>ht(e,i*(n+c),l,h);Ot(s,t.solid,e,i*(n+.85),.8,0,1.08,1.56,1.42,v0);for(let c of[-.58,.58])Ot(s,t.flat,e,i*(n+.255),1.16,c,.065,.728,.107,Yf),Ot(s,t.solid,e,i*(n+.846),1.431,c,.996,.24,.15,O_);let o=r(.939,.837),a=r(.333,1.58);s.tube(t.solid,[o,a],c=>.345-.139*c,2391995,12,!0);for(let c of[.41,.73,.91])s.tube(c>.8?t.flat:t.solid,[zi(o,a,c-.06),zi(o,a,c+.047)],.389-.151*c,c>.8?Yf:13557213,12)}function z_(s,t,e){for(let i of t.roads)for(let n of i.wetZones){let r=new ie,o=i.id,a=n.from-(n.from===101?4:o?17:25),c=i.sample(a);for(let l of[-1,1]){let h=n.tunnel?c.wall-.15:c.wall+.97,u=n.from===101&&l===1?5.52:n.tunnel?2.92:2.447;Is(r,e,"wet",c,l*h,u,0,o?2.64:3.74,o?1.22:1.73,l*(n.tunnel?.725:.36),!1,!n.tunnel);for(let f=n.from;f<n.to;f+=11.52){if(i.gap?.voidAt(f,1))continue;let m=i.sample(f),d=l*(m.wall+.195);Ot(r,e.solid,m,d,1.159,0,.143,.58,.156,v0),Ot(r,e.flat,m,d-l*.061,1.317,-.074,.123,.196,.09,Yf),Ot(r,e.flat,m,d-l*.061,1.106,-.074,.123,.069,.09,16777215);let x=l*(m.w+(o?.48:1.64));if(!o){Ot(r,e.solid,m,x,.002,0,.61,.039,1.58,3358281);for(let g=0;g<9;g++)Ot(r,e.solid,m,x,.027,g*.166-.664,.497,.011,.069,923940)}}}if(n.jets&&!n.falls&&!n.sea)for(let[l,h]of n.jets)F_(r,e,i.sample(l),h);s.addLocal(i.sample((n.from+n.to)*.5),r,453)}for(let i of[2581,6489]){let n=t.main.sample(i),r=new ie;for(let o of[-1,1])Is(r,e,"switch",n,o*(n.wall+1.18),2.345,0,3.8,1.76,o*.344);s.addLocal(n,r,375)}}function B_(s,t,e,i){let n=new ie,r=new ie,o=t.main,a=Ue(129),c=(d,x,g)=>ht(o.sample(d),x,g),l=33.2,h=o.sample(4747),u=(d,x)=>{let g=1-J(31,82,k_(d-4744)),p=g*(l+4.6*Ns(d*.136)+3.85*Xf(d*.321)+4.04),A=23.7+(.27*Xf(d*.911)+1.64*Ns(d*.449+.76*x)+1.22*Xf(d*.188+1.85*x))+1.41*x+18*J(.94,1,x)+5.3*(1-g);return[...c(d,A,-4+(p+4)*U_(1,x*1.063)-7*J(.942,1,x)),d*.064,x*2.74]};n.grid(e.cliff,112,25,(d,x)=>u(4663+d*164,x),(d,x)=>{let g=.36+.39*x+.095*a();return[g*.815,g*.931,g*1.052]});let f=[[4715,4.7,21],[4722,7,27],[4735,13.8,31.8],[4746,6.3,31.1],[4757,6.1,24.4],[4766,9.3,26.7],[4774,3.3,19.6]],m=new Me({side:Ce,transparent:!0,depthWrite:!1,forceSinglePass:!0,uniforms:{clock:e.time,foam:{value:i}},vertexShader:`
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
       }`});for(let[d,x,g]of f){let p=o.sample(d).y+g;n.grid(e.cliff,9,5,(y,A)=>{let _=d+x*1.29*(y-.5),M=o.sample(_),w=21.67+.58*Ns(y*18+d)+3.03*(1-A)**2,S=ht(M,w,0);return S[1]=Q(M.y-2,p+.21,A),[...S,y*.95,A*1.66]},8293261),n.grid(e.cliff,12,4,(y,A)=>{let _=d+x*1.34*(y-.5),M=c(_,21.144+6.22*A,0);return M[1]=p+.18+.419*Ns(11*y+d)*A,[...M,y,.61*A]},11842216);for(let y=0;y<2;y++)r.grid(m,20,32,(A,_)=>{let M=d+x*(A-.5)*(1+_*.154)+_*_*.79+Ns(A*19.16+d)*_*.261,w=o.sample(M),S=21.4-5.78*_+.37*Ns(A*9.27+d)+.15*Ns(_*14+A*9.73)-y*_*.596,E=ht(w,S,0);return E[1]=Q(p+.47,E[1]-.58,_*_)+.019*Ns(d+A*23),[...E,A,_]})}for(let d=0;d<50;d++){let x=4700+a()*91,g=16.61+a()*4.97;n.ball(e.cliff,c(x,g,-.3),[1.156+a()*1.49,.94+a()*3.6,1.64+a()*2.62],9277577,7,5)}s.addLocal(h,n,556,!0),s.addLocal(h,r,516,!1)}function _0(s,t,e,i){z_(s,t,e),B_(s,t,e,i)}var{sin:Mi,cos:pn,min:mr,max:Mn,abs:On,atan:V_,PI:Qf,sqrt:$T}=Math;function H_(s,t,e){t.wrapS=ii;let i=new Me({depthWrite:!1,depthTest:!0,side:_i,uniforms:{skyMap:{value:t},sun:{value:e}},vertexShader:"varying vec3 ray;void main(){ray=position;vec4 p=projectionMatrix*modelViewMatrix*vec4(position,1.);gl_Position=p.xyww;}",fragmentShader:`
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
   `}),n=new ae(new na(3550,44,23),i);return n.frustumCulled=!1,n.renderOrder=500,s.add(n),n}var Ra=new z,go=new z,Ia=new z,G_=new xe;function A0(s,t){let{grade:e,bank:i}=ya(t);Ra.set(-Mi(t.yaw),-e,pn(t.yaw)).normalize(),go.set(pn(t.yaw),i,Mi(t.yaw)).normalize(),Ia.crossVectors(Ra,go).normalize(),go.crossVectors(Ia,Ra),s.base.quaternion.setFromRotationMatrix(G_.makeBasis(go,Ia,Ra)),s.base.position.set(t.x,t.y+.015,t.z)}var yh=class{constructor(t,e,i,n,r=1){this.canvas=t,this.art=e,this.race=n,this.course=i,this.quality=r,this.renderer=new Hc({canvas:t,antialias:!0,powerPreference:"high-performance",alpha:!1,stencil:!1}),this.renderer.toneMapping=tc,this.renderer.toneMappingExposure=.927,this.renderer.shadowMap.type=Xl,this.renderer.shadowMap.enabled=!0;let o=ce.shadowmap_pars_fragment;o.includes("float shadowFadeEdge")||(ce.shadowmap_pars_fragment=o.replace("return mix( 1.0, shadow, shadowIntensity );",`
        float shadowFadeEdge = 2.0*max(abs(shadowCoord.x-.5),abs(shadowCoord.y-.5));
        return mix( 1.0, shadow, shadowIntensity*(1.0-smoothstep(.78,.998,shadowFadeEdge)) );`)),this.camera=new qe(53,1,.092,7400);let a=this.scene=new As;a.background=new Zt(15264220),a.environment=e.light,a.environmentIntensity=.706,a.environmentRotation.y=-.52,a.fog=new Qo(12176338,.001973);let c=this.sunDir=new z(-.617,.387,-.757).normalize();this.sky=H_(a,e.sky,c),this.sun=new Dn(16768952,2.89),this.sun.castShadow=!0,this.sun.shadow.normalBias=.024,this.sun.shadow.bias=-104e-6,this.sun.shadow.intensity=1,this.sun.shadow.mapSize.set(2048,2048);let l=this.sun.shadow.camera;Object.assign(l,{left:-51,right:51,top:51,bottom:-51,near:2.1,far:284}),l.updateProjectionMatrix(),this.lamp=new Ts(16773071,0,30,2),a.add(this.lamp),this.hemi=new $n(14411775,14003105,.85),a.add(this.sun,this.sun.target,this.hemi),this.t=0,this.mode=0,this.lastY=0,this.shake=0,this.orbit=.759,this.autoDistance=1,this.detail=[],this.yaw=NaN,this.gridIn=0,this.gridTempo=0,this.orbitY=1.56,this.qualityState=1,this.resize()}async create(t=()=>{},e){let i=async c=>{t(c),await new Promise(l=>setTimeout(l,0))},n=this,r=this.art,o=this.course,a=this.scene;this.m=Cm(r),this.foam=o0(),this.roadWater=new xh(this),this.land=km(o,e),Om(a,o,this.land,this.m),this.ocean=Fm(a,this.sunDir,r,this.land,this.foam,o),this.waterClock=this.ocean.clock,await i(.16),Lm(n,o,this.m),await i(.34),t0(n,o,this.m),jm(n,o,this.land,this.m),await i(.57),Gm(n,o,this.land,this.m),await i(.81),this.fx=new hh(a,this.foam),_0(n,o,this.m,this.foam),Mm(this);for(let c of o.roads)for(let l of c.wetZones)ch(n,c,l,this.foam);this.fleet=pi.map(c=>s0(c));for(let c of this.fleet)a.add(c.base);this.roadWater.enable(),this.reflect=new gh(this),this.ghost=new fh(this),await i(.96),this.qualityMode(this.quality),this.reset()}addChunk(t,e,i,n,r){let o=new Ie;for(let a of e.flush(o,!1,!0))a.userData.tarmac=!0;for(let a of i.flush(o,!1,!0))a.userData.tarmac=!0;n.flush(o,!0,!0),r.flush(o,!1,!0),this.scene.add(o),this.detail.push({g:o,x:t.x,z:t.z,r:811,road:!0})}addLocal(t,e,i,n=!0){let r=new Ie;e.flush(r,n,!0),r.children.length&&(this.scene.add(r),this.detail.push({g:r,x:t.x,z:t.z,r:i}))}reset(){if(this.broadcastRig=null,this.filmSide=void 0,this.clearance=0,this.yaw=NaN,this.shake=0,this.gridIn=0,this.gridTempo=0,this.lastLook=!1,this.camera.fov=50,this.fleet)for(let t of this.fleet)t.base.visible=!0,t.detail(),this.scene.add(t.base);this.inspecting=!1,this.photo=!1,this.revTime=-10,this.renderer.toneMappingExposure=.927,this.fx&&this.fx.reset()}resize(){let t=this.canvas.clientWidth||innerWidth,e=this.canvas.clientHeight||innerHeight,i=mr(window.devicePixelRatio||1,this.quality===0?1.36:1.65),n=[628e3,156e4,288e4][this.quality],r=mr(i,Math.sqrt(n/(t*e)))*this.qualityState;this.renderer.setPixelRatio(r),this.renderer.setSize(t,e,!1),this.camera.aspect=t/e,this.camera.updateProjectionMatrix()}qualityMode(t){this.quality=t,this.qualityState=1;let e=[1024,1536,2048][t];this.sun.shadow.mapSize.x!==e&&(this.sun.shadow.map&&(this.sun.shadow.map.dispose(),this.sun.shadow.map=null),this.sun.shadow.mapSize.set(e,e)),this.scene.fog.density=[.00268,.00202,.00182][t],this.resize()}hit(t){this.shake=Math.min(.32,this.shake+t*.009)}carFrame(t,e){let i=this.fleet[t.spec.id],n=(t.x-this.race.player.x)**2+(t.z-this.race.player.z)**2;if(i.base.visible=(t.isPlayer||n<510*510)&&(!t.blink||Math.cos(t.blink*34)<.6),!i.base.visible)return;A0(i,t);let r=[10.5,37,60][this.quality]+(i.near.visible?2.25:0);i.detail(t.isPlayer||n<r*r);let o=Math.sign(t.track.lat),a=J(1,32,On(t.v)),c=t.flight,l=t.landing,h=c?J(0,.13,c.age):0,u=l?Math.exp(-7.7*l.age):0,f=l?Math.sin(26*l.age)*u*(.079+.102*l.severity):0,m=l?u*(l.tilt*Math.cos(l.age*19)-.018*Math.sin(l.age*26)):0,d=c?0:a*(t.off*.021*Mi(this.t*38.2)+.0031*Mi(t.total*.36)+.0016*Mi(t.total*.89)),x=t.kerb*(.027+.006*a*Mi(t.total*1.8));i.soft.material.visible=!c;for(let p of i.wheels){p.shadow.visible=!c;let y=p.side===o?p.axis?t.rearLift:t.frontLift:0;p.knuckle.position.y=t.spec.radius+y*.062-h*.058}let g=c?c.speed*Math.exp(-c.age*.25)*(c.water?.28:1):t.v+(t.burn>.3?t.burn*8:0);i.animate(g,t.steer*.33-t.slip*.43,t.brake>.09||t.lever,t.roll+o*t.kerb*.021+(l?u*l.side:0),t.pitch+m+(t.frontLift-t.rearLift)*.011,t.rebound+d+x-f+h*.012,t.boost,e,this.t)}broadcastFrame(t,e,i){let n=this.camera,r=n.aspect,o=t.track,a=i.rollTime;if(a<1.94||a>4.64||i.phase!=="roll"||!i.broadcast||!i.motion)return!1;let c=this.course.roads[o.path];if(!this.broadcastRig){let _=0,M=-1/0;if(t.lineSpeed>16&&t.v>16&&!o.path&&On(De(t.dir-o.yaw))<.65)for(let w of[1,-1]){let S=o.wall-1.72-w*o.lat;if(S<8)continue;let E=.16*On(S-14);for(let b of this.race.grid)if(b!==t){let v=(b.track.lat-o.lat)*w,T=On(b.total-t.total);v>.6&&T<27&&(E+=6*(1-J(3,27,T)))}-E>M&&(_=w,M=-E)}this.broadcastRig={side:_,speed:ft(t.v*.65,10,18.5),lift:0}}let l=this.broadcastRig;if(!l.side)return!1;let h=(3.29-a)*l.speed,u=o.s+h,f=c.sample(u,l.side*(c.sample(u).wall-1.76)),m=f.x-t.x,d=f.z-t.z,x=Math.hypot(m,d);if(x<5.4||o.path)return l.side=0,!1;let g=0;for(let _ of this.race.grid)if(_!==t){let M=ft(((_.x-t.x)*m+(_.z-t.z)*d)/(x*x),.12,1),w=Math.hypot(t.x+m*M-_.x,t.z+d*M-_.z);g=Mn(g,(1-J(2.62,5,w))*mr(6.6,1.1/M))}l.lift=Mn(g,ze(l.lift,g,2.4,e)),n.position.set(f.x,f.y+1.19+.046*On(h)+l.lift,f.z);let p=1-J(.66,1.15,r),y=J(0,27,On(h));n.lookAt(t.x,t.y+.86+p*.51,t.z);let A=Mn(6.68/r,4.33)+.95*y+.2*l.lift;return n.fov=ft(360/Qf*V_(.5*A/x),7.4,84),n.updateProjectionMatrix(),this.sky.position.copy(n.position),!0}filmFrame(t,e,i){if(this.broadcastFrame(t,e,i))return;let n=this.camera,r=n.aspect,o=i.rollTime,a=!i.motion,c=t.track,l=this.course.roads[c.path],h=a?1:J(0,1.68,o),u=i.phase==="finish"?a?1:J(0,.86,i.resultTime):0;this.filmSide===void 0&&(this.filmSide=c.lat>4?-1:1);let f=a?.61:.25+.65*J(.18,5.78,o)+.14*Mi(o*.395),m=Q(this.mode===1?9.05:7.1,6.36+u*1.49+(a?0:.52*pn(o*.81)),h)+Mn(0,1.25-r)*4.32,d=Q(0,this.filmSide*f,h),x=t.dir+De(t.yaw-t.dir)*h-d,g=t.x-Mi(x)*m,p=t.z+pn(x)*m,y=l.project(g,p,c.s),A=y.lat-ft(y.lat,-y.wall+1.48,y.wall-1.48);g+=y.tz*A,p-=y.tx*A;let _=0;for(let b of this.race.grid){if(b===t)continue;let v=ft(((b.x-t.x)*(g-t.x)+(b.z-t.z)*(p-t.z))/(m*m),.08,1),T=Math.hypot(t.x+(g-t.x)*v-b.x,t.z+(p-t.z)*v-b.z);_=Mn(_,2.75*(1-J(2.5,5.7,T)))}this.clearance=Mn(_,ze(this.clearance||0,_,2.5,e));let M=Q(this.mode===1?4.18:2.73,1.12+(a?.58:.39*(1+pn(o*.85)))+u*.45,h);n.position.set(g,y.surface-A*y.bank+M+this.clearance,p);let w=1-J(.58,1.1,r),S=1-h;n.lookAt(t.x+Mi(t.dir)*5.23*S,t.y+.72+.67*S+.46*w,t.z-pn(t.dir)*5.23*S),n.fov=Q(59,36.8+2.46*u+w*24.5,h);let E=u*J(.96,1.57,r)*.417;n.rotateY(Math.atan(E*r*Math.tan(n.fov*Qf/360))),r<1&&n.rotateX(u*(.123+.048*w)),n.updateProjectionMatrix(),this.sky.position.copy(n.position)}cameraFrame(t,e,i){if(i.phase==="roll"||i.phase==="finish"){this.filmFrame(t,e,i);return}this.filmSide=void 0,this.clearance=0,this.broadcastRig=null;let n=this.camera,r=this.mode,o=i.back,a=i.phase==="grid",c=n.aspect,l=t.track,h=J(9,81,On(t.v)),u=r===1,f=De(l.yaw-t.dir),m=t.dir+t.slip*.236+ft(f,-.302,.302)*.201,d=!Number.isFinite(this.yaw)||o!==this.lastLook||i.snap;this.lastLook=o,d&&(this.yaw=m,this.lastY=t.y),this.yaw=De(this.yaw+De(m-this.yaw)*(1-Math.exp(-e*(o?17:9.54)))),this.lastY=ze(this.lastY,t.y,27,e),a&&i.motion!==!1&&(this.gridTempo+=e);let x=a?1:0,g=(-.146+Mi(this.gridTempo*.207)*.042)*x,p=this.yaw+(o?Qf:0)+g,y=6.547+h*.587+(u?1.89:0)+(t.boost?.272:0),A=2.369+(u?1.448:0)+h*.383,_=-.023*t.steer*t.v/68,M=50.5+h*9.6+(t.boost?6.58:0);i.motion===!1&&(_=0,M=54+h*3);let w=0,S=x;S&&(y=Q(y,6.867,S),A=Q(A,2.036,S),M=Q(M,39.25,S));let E=1-J(.5,1.13,c);c<1.22&&(M+=mr(24,(1.22-c)*34),y+=E*.736);let b=r===2&&!o&&!S;b&&(p=t.yaw,y=-.742,A=1.18,M=69+7*h,_=t.roll*.516,this.fleet[t.spec.id].base.visible=!1);let v=this.course.roads[l.path],T=t.flight,D=on(v,T?.edge??l.s),U=D?J(D.lip-50,D.lip-5,l.s)*(1-J(D.end,D.end+44,l.s)):0,L=l.grade*pn(p-l.yaw)+l.bank*Mi(p-l.yaw),k=T?ft(T.grade,-.15,.12)*(o?-1:1):L,B=i.motion&&t.landing?Math.sin(23*t.landing.age)*Math.exp(-8.2*t.landing.age)*(.055+.14*t.landing.severity):0;b||(A+=U*(u?1.27:.89),A-=B);let j=i.motion===!1?0:this.shake+h*.007+t.off*.034+(t.boost?.018:0);this.shake=ze(this.shake,0,7,e);let V=k*(1-U*.6),O=t.y+A-y*V;!S&&!b&&(O+=ft(this.lastY-t.y,-.191,.266));let W=Mi(p),lt=-pn(p),ot=t.x-W*y,Mt=t.z-lt*y;n.position.set(ot+pn(this.t*106)*j,O+Mi(this.t*74)*j,Mt);let $t=Q(u?.229:.157,.137,S)+E*Q(.13,.061,S),Ft=b?k*.7-.077-U*.045-B*.13:V-$t-U*(u?.109:.079);if(T?.distress){let rt=J(0,.46,T.distress),mt=o?-1:1,zt=ft(l.s-6*mt,D.lip+2,D.end-2),yt=v.sample(zt,l.lat+4*mt),vt=On(l.lat)>14||l.s>D.end+4?t.x-6*W+4*lt:yt.x,te=On(l.lat)>14||l.s>D.end+4?t.z-6*lt-4*W:yt.z;n.position.lerp(Ra.set(vt,Mn(D.sea+.18,t.y)+5.13,te),rt),Ia.set(t.x+W*.42,Mn(D.sea+.28,t.y+.68),t.z+lt*.42),go.set(ot+W*12,O+12*Ft,Mt+lt*12).lerp(Ia,rt),n.lookAt(go),n.fov=Q(M,61+E*14,rt),n.updateProjectionMatrix(),this.sky.position.copy(n.position),this.fleet[t.spec.id].base.visible=!0;return}n.lookAt(ot+W*12,O+12*Ft+w,Mt+lt*12),S&&c>1.12&&n.rotateY(S*.17*J(1.12,1.57,c)),n.rotateZ(_);let st=a||d?M:ze(n.fov,M,6.7,e);On(n.fov-st)>.002&&(n.fov=st,n.updateProjectionMatrix()),this.sky.position.copy(n.position)}render(t,e){if(this.t+=t,this.inspecting){this.showGarage(t);return}let i=this.race.player,n=this.course.zones.tunnel,r=J(n[0]-10,n[0]+13,i.s)*(1-J(n[1]-21,n[1]+8,i.s));if(this.scene.environmentIntensity=.706-.393*r,r>0){let u=(i.s-n[0])%13.4,f=this.course.main.sample(i.s+6.7-u,i.track.lat*.52+.72);this.lamp.position.set(f.x,f.y+8.9,f.z)}this.lamp.intensity=r*151,this.hemi.intensity=.81-.37*r,this.sun.intensity=3.82-3.2*r,this.renderer.toneMappingExposure=.927+.17*r,this.waterClock.value=this.t,this.m.time.value=this.t;let o=this.ocean.caster.value;if(i.flight&&!i.flight.water){let u=Mn(0,i.y-(this.course.roads[i.track.path].gap?.sea||0)),f=u/this.sunDir.y;o.set(i.x-this.sunDir.x*f,i.z-this.sunDir.z*f,u,.73*(1-J(1,17,u)))}else o.w=0;let a=[.733,.936,1.12][this.quality];for(let u of this.detail){let f=(i.x-u.x)**2+(i.z-u.z)**2;if(wm(u,f<(u.r*a)**2),u.animate&&u.g.visible&&u.animate(this.t),u.jet&&u.g.visible){let m=Math.max(0,Math.sqrt(f)-u.spread),d=[.46,.84,1][this.quality]*(1-J(36,220*a,m));u.jet.instanceCount=Math.round(u.count*d),u.jet.instanceCount||(u.g.visible=!1)}}for(let u of this.race.grid)this.carFrame(u,t);this.cameraFrame(i,t,e);let c=this.sun.target.position,l=i.x+Mi(i.dir)*16,h=i.z-pn(i.dir)*16;c.set(Math.round(l*8)/8,i.y,Math.round(h*8)/8),this.sun.position.copy(c).addScaledVector(this.sunDir,143),this.sun.target.updateMatrixWorld();for(let u=0;u<5;u++)this.bulbs[u].material.color.setHex(e.phase==="grid"?6555652:this.race.go?this.race.time<9?4718470:2306871:16722194);this.fx?.update(t,e,this),this.ghost.active&&(this.ghost.active.base.visible=!1),this.roadWater.uniforms.bwAmount.value=0,this.reflect.update(e,r),this.roadWater.update(e),this.ghost.update(e,A0),this.renderer.render(this.scene,this.camera)}enterGarage(){if(this.reflect.off(),!this.showroom){this.showroom=new As;let t=r0(this.art,this.quality>0);this.showroom.add(t),this.showroom.environment=this.art.light,this.showroom.environmentIntensity=.931;let e=new vs(.1,46,new _s(256,{type:Di}));e.position.y=.85,t.traverse(i=>{i.isReflector&&(i.visible=!1),i.material?.color?.g>.8&&i.material?.isMeshBasicMaterial&&i.material.color.multiplyScalar(5)}),e.update(this.renderer,this.showroom),t.traverse(i=>{i.isReflector&&(i.visible=!0),i.material?.color?.g>1&&i.material?.isMeshBasicMaterial&&i.material.color.multiplyScalar(.2)}),this.showroom.environment=e.renderTarget.texture,this.showroom.environmentIntensity=1.58}this.inspecting=!0,this.renderer.toneMappingExposure=.883,this.orbit=.807,this.orbitY=1.68,this.garagePick(this.race.selected)}garagePick(t){this.display&&this.scene.add(this.display.base);let e=this.display=this.fleet[t];this.showroom.add(e.base),e.soft.material.visible=!0;for(let i of e.wheels)i.shadow.visible=!0,i.knuckle.position.y=e.spec.radius;e.detail(),e.base.visible=!0,e.base.position.set(0,0,0),e.base.quaternion.identity(),e.animate(0,0,!1,0,0,0,!1,0,this.t)}showGarage(t){let e=this.camera,i=e.aspect,n=mr(6.52,6.426*this.autoDistance);e.position.set(n*Mi(this.orbit),this.orbitY,n*pn(this.orbit));let r=this.t-this.revTime;if(r<=2.967){let a=J(.031,.437,r)*(1-J(.546,2.578,r));this.display.animate(0,0,!1,.0036*a*Mi(r*38),.009*a,.002*a*pn(r*54),!1,t,this.t)}let o=mr(1.38,i);e.fov=(37.68+Mn(0,1.38-o)*49)*(1+Mn(0,this.autoDistance-1)*.916),e.fov=mr(103,e.fov+7.83*(1-J(.53,1,i))),e.lookAt(0,.546,0),i>1.14&&!this.photo&&e.rotateY(.142*J(1.14,1.57,i)*J(.505,.87,this.autoDistance)),i<1.1&&e.rotateY(.037*Mi(this.orbit*2)*(1-J(.58,1.1,i))),e.updateProjectionMatrix(),this.renderer.render(this.showroom,e)}};var La="survey",M0="current";function w0(s){let t=5977;for(let e of s){if(!ArrayBuffer.isView(e)||e.byteOffset%4!==0)return null;let i=new Uint32Array(e.buffer,e.byteOffset,Math.floor(e.byteLength/4));for(let n=0;n<i.length;n++)t=Math.imul(t^i[n],31)}return t}function b0(){let s=document.currentScript?.src.match(/game\.([0-9a-f]{16})\.js(?:\?|$)/)?.[1];if(!s||!/^https?:$/.test(location.protocol))return null;let t,e=!1,i,n=()=>{e=!0,t?.close(),t=null},r=new Promise(o=>{try{let a=indexedDB.open("breakwater.1.generated",1);a.onupgradeneeded=()=>a.result.createObjectStore(La),a.onerror=a.onblocked=()=>{n(),o(null)},a.onsuccess=()=>{if(e){a.result.close(),o(null);return}t=a.result,t.onversionchange=n;try{let c=t.transaction(La).objectStore(La).get(M0);c.onerror=()=>o(null),c.onsuccess=()=>{let l=c.result;l?.stamp===s&&l.ys instanceof Float32Array&&l.dist instanceof Float32Array&&Array.isArray(l.tiles)&&l.tiles.length===9&&l.tiles.every(h=>h instanceof Uint8Array)&&typeof l.sum=="number"&&l.sum===w0([l.ys,l.dist,...l.tiles])&&(i=l,n()),o(i)}}catch{n(),o(null)}}}catch{n(),o(null)}});return{read(){return Promise.race([r,new Promise(o=>setTimeout(o,75))])},save(o,a){if(!t||i){n();return}try{let c=o.roads.flatMap(f=>f.wetZones.map(m=>m.tile.data)),{ys:l,dist:h}=a,u={stamp:s,ys:l,dist:h,tiles:c,sum:w0([l,h,...c])};t.transaction(La,"readwrite").objectStore(La).put(u,M0)}catch{}finally{n()}}}}function S0(s,t,e){if(!s.ctx)return t(1),async()=>{};let i=Object.keys(s.files).filter(h=>!["Afterburn","Riviera","Slipstream"].includes(h)),n=0,r=!1,o=Promise.all(i.map(h=>s.read(h).then(()=>{r||t(++n/i.length)})));s.prepareEffects();let a=(h,u)=>{let f;return Promise.race([h,new Promise(m=>{f=setTimeout(m,u)})]).finally(()=>clearTimeout(f))},c=a(e,2200).then(()=>s.read("Slipstream")),l=a(o,16e3);return async()=>{await Promise.all([l,a(c,1500)]),r=!0,t(1)}}function T0(s){s.renderer.extensions.has("KHR_parallel_shader_compile")&&s.renderer.compile(s.scene,s.camera)}async function E0(s,t,e){let{renderer:i,scene:n,camera:r}=s,o=i.compileAsync(n,r);if(await Promise.all([t(i),o]),e(.86,"Preparing lighting"),s.quality){let a=s.roadWater.target,c=s.quality===2?672:448;a.setSize(c,c*9/16),i.initRenderTarget(a)}e(.93,"Preparing the grid")}function C0(){let s=['900 56px "Barlow Condensed"','italic 900 82px "Barlow Condensed"',"700 18px Barlow","900 25px Barlow","500 16px Barlow",'700 20px "Barlow Condensed"'],t,e=Promise.allSettled(s.map(i=>document.fonts.load(i)));return Promise.race([e,new Promise(i=>{t=setTimeout(i,6e3)})]).finally(()=>clearTimeout(t))}async function D0(s){let t=s.getContext(),e=t.fenceSync(t.SYNC_GPU_COMMANDS_COMPLETE,0);if(!e)return;t.flush();let i=performance.now()+2600;try{for(;performance.now()<i&&t.clientWaitSync(e,0,0)===t.TIMEOUT_EXPIRED;)await new Promise(requestAnimationFrame)}finally{t.deleteSync(e)}}function R0(s){let t=s.fx,e=[];for(let a of[t?.smoke,t?.spray,t?.spray?.fans,t?.spray?.lens,t?.spray?.ripples]){let c=a?.geo;c?.isInstancedBufferGeometry&&c.instanceCount===0&&(c.instanceCount=1,e.push(c))}let i=t?.treads?.geo,n=t?.sparks?.geo,r=i?.drawRange.count===0,o=n?.drawRange.count===0;r&&i.setDrawRange(0,3),o&&n.setDrawRange(0,2);try{if(s.render(0,{phase:"race",snap:!0,motion:!1}),s.quality){let a=s.course.main,c=a.wetZones[0];c&&s.roadWater.update({phase:"race",snap:!0},{path:0,s:c.from,lat:0})}s.render(.01,{phase:"grid",snap:!0})}finally{for(let a of e)a.instanceCount=0;r&&i.setDrawRange(0,0),o&&n.setDrawRange(0,0)}}var{sin:Ua,cos:Zf,min:xo,max:Pa,abs:Na,hypot:I0}=Math,gr=["Slipstream","Riviera","Afterburn"],W_={3:[.109,.71],2:[1.076,.702],1:[2.018,.735],0:[3.032,.943],lap2:[4.727,1.27],lap3:[6.752,1.34],lead:[8.931,1.85],fast:[11.5,2.05],win:[14.32,2.18],podium:[17.22,1.639],done:[19.248,1.67]},wn=(s,t,e,i=.057)=>s.setTargetAtTime(t,e,i);function Fn(s,t,e=1){let i=s.createGain();return i.gain.value=e,i.connect(t),i}function L0(s){if(Array.isArray(s))return Promise.all(s.map(L0)).then(n=>new Blob(n).arrayBuffer());if(!s.startsWith("data:"))return fetch(s,{priority:s.includes("Slipstream")?"low":"auto"}).then(n=>{if(!n.ok)throw Error("Audio unavailable "+n.status);return n.arrayBuffer()});let t=s.slice(s.indexOf(",")+1);if(Uint8Array.fromBase64)return Promise.resolve(Uint8Array.fromBase64(t).buffer);let e=atob(t),i=new Uint8Array(e.length);for(let n=0;n<e.length;n++)i[n]=e.charCodeAt(n);return Promise.resolve(i.buffer)}function q_(s){let t=s.sampleRate,e=s.createBuffer(1,Math.ceil(t*.41),t),i=e.getChannelData(0),n=0,r=33;for(let o=0;o<i.length;o++){let a=o/t;r=Math.imul(1664525,r)+1013904223>>>0,n+=.14*(r/2147483648-1-n);let c=l=>l<0?0:(1-Math.exp(-700*l))*Math.exp(-19*l)*(.46*Ua(327*l+3.2*(1-Math.exp(-73*l)))+.19*Ua(542*l)+n*.95);i[o]=c(a)+.6*c(a-.037)}return e}var vh=class{constructor(t,e,i){i&&new Audio().canPlayType('audio/ogg; codecs="opus"')&&(this.opening=i),this.options=e,this.files=t,this.buffers={},this.waiting={},this.lastBoost=new Float64Array(5).fill(-10),this.drivers=[],this.musicId=0,this.song=null,this.armed=!1,this.talking=-2;let n=window.AudioContext||window.webkitAudioContext;if(!n)return;let r=this.ctx=new n({latencyHint:"interactive",sampleRate:44100}),o=r.createDynamicsCompressor();o.threshold.value=-10,o.knee.value=9,o.ratio.value=5,o.attack.value=.003,o.release.value=.176,o.connect(r.destination),this.finalMix=o,this.out=Fn(r,o),this.music=Fn(r,this.out,0),this.sfx=Fn(r,this.out),this.voices=Fn(r,this.sfx),this.field=Fn(r,this.sfx,0),this.environment=Fn(r,this.field),this.echo=Fn(r,this.field,0);let a=r.createDelay(.28),c=r.createBiquadFilter(),l=Fn(r,a,.39);a.delayTime.value=.107,c.type="lowpass",c.frequency.value=3550,this.environment.connect(a),a.connect(c),c.connect(l),c.connect(this.echo),this.settings()}settings(){if(!this.ctx)return;let t=this.ctx.currentTime,e=this.options;wn(this.out.gain,e.mute?0:.867,t,.021),wn(this.sfx.gain,e.sfx/85,t,.03)}async read(t){if(this.buffers[t])return this.buffers[t];if(this.waiting[t])return this.waiting[t];let e=async()=>{let i=this.files[t],n=t==="Slipstream"&&this.opening;for(let r=0;r<2;r++)try{let o=await this.ctx.decodeAudioData(await L0(!r&&n?n:i));return this.buffers[t]=o,this.armed&&this.loops&&this.restoreLoop(t),o}catch(o){if(r||i.startsWith("data:"))return console.warn("Could not decode",t,o.message),null;n||await new Promise(a=>setTimeout(a,160))}};return this.waiting[t]=e(),this.waiting[t]}async load(){if(!this.ctx)return;let t=Object.keys(this.files).filter(e=>!gr.includes(e));await Promise.all(t.map(e=>this.read(e))),this.read(gr[0])}prepareEffects(){if(!this.ctx||this.buffers.air)return;let t=this.ctx.createBuffer(2,2*this.ctx.sampleRate,this.ctx.sampleRate);for(let e=0;e<2;e++){let i=t.getChannelData(e),n=0,r=0;for(let o=0;o<i.length;o++){let a=Math.random()*2-1;n+=(a-n)*.038,r+=(a-r)*.26,i[o]=r-n}}this.buffers.air=t,this.buffers.suspension=q_(this.ctx)}restoreLoop(t){["spray","falls","slide","road","grit","stands"].includes(t)&&!this.loops[t]&&(this.loops[t]=this.voice(t,0,1,0,0,!0,this.environment,["spray","falls"].includes(t)?0:null));for(let e of this.race?.grid||[]){let i=this.drivers[e.idx];i&&(t===e.spec.engine&&!i.engine&&(i.engine=this.voice(t,0,.41,0,0,!0,this.environment,0)),t==="idle"&&!i.idle&&(i.idle=this.voice(t,0,.86,0,0,!0,this.environment,0)))}}arm(){if(this.ctx&&(this.ctx.state!=="running"&&this.ctx.resume().catch(()=>{}),!this.armed)){this.armed=!0,this.loops={},this.prepareEffects(),this.loops.air=this.voice("air",0,1,0,0,!0,this.environment);for(let t of["spray","falls"])this.loops[t]=this.voice(t,0,1,0,0,!0,this.environment,0);for(let t of["slide","road","grit","stands"])this.loops[t]=this.voice(t,0,1,0,0,!0,this.environment);this.race?this.reset(this.race):this.selectSong(this.musicId)}}hide(){this.ctx?.state==="running"&&this.ctx.suspend().catch(()=>{})}async selectSong(t){if(this.musicId=t,!this.ctx||!this.armed||this.song?.index===t||!await this.read(gr[t])||this.musicId!==t||this.song?.index===t)return;let i=this.ctx.currentTime;if(this.song){let{gain:r,source:o,index:a}=this.song;wn(r.gain,0,i,.526),o.stop(i+2.55),a!==0&&(delete this.buffers[gr[a]],delete this.waiting[gr[a]])}let n=this.song=this.voice(gr[t],0,1,0,0,!0,this.music);n.index=t,wn(n.gain.gain,.92,i,.478)}voice(t,e=1,i=1,n=0,r=0,o=!1,a=this.sfx,c=null){let l=this.buffers[t],h=this.ctx;if(!l||!h)return null;let u=h.createBufferSource();u.loop=o,u.buffer=l,u.playbackRate.value=i;let f=Fn(h,a,e),m;if(c!==null&&h.createStereoPanner?(m=h.createStereoPanner(),m.pan.value=ft(c,-1,1),u.connect(m),m.connect(f)):u.connect(f),r>0){let d=xo(l.duration-n,r)/i,x=h.currentTime;f.gain.setValueAtTime(e,x+Pa(.003,d-.068)),f.gain.linearRampToValueAtTime(0,x+d),u.start(x,n,r)}else u.start(0,n);return u.onended=()=>{u.disconnect(),f.disconnect(),m?.disconnect()},{gain:f,source:u,panner:m}}halt(t,e=.026){if(!t||!this.ctx)return;let i=this.ctx.currentTime;t.gain.gain.cancelScheduledValues(i),wn(t.gain.gain,0,i,e);try{t.source.stop(i+.011+e*5)}catch{}}modulate(t,e,i,n=0,r=.048){if(!t)return;let o=this.ctx.currentTime;wn(t.gain.gain,e,o,r),wn(t.source.playbackRate,i,o,.029),t.panner&&wn(t.panner.pan,ft(n,-.98,.98),o,.047)}reset(t){if(this.race=t,this.lastBoost.fill(-10),!(!this.ctx||!this.armed)){for(let e of this.drivers)this.halt(e.engine),this.halt(e.idle);this.drivers=t.grid.map(e=>({engine:this.voice(e.spec.engine,0,.41,Math.random()*.45,0,!0,this.environment,0),idle:this.voice("idle",0,.86,Math.random()*.68,0,!0,this.environment,0),distance:0})),this.halt(this.cheers,.08),this.halt(this.announcement),this.halt(this.braking),this.halt(this.slide),this.halt(this.reving),this.selectSong(0),this.lastLead=-22,this.lastSkid=-20,this.stopping=!1,this.talking=-2,this.fast=0,this.lastScrape=-22,this.lastWater=-1,this.back=!1,this.dunk=-1}}tell(t,e=!1){if(!this.ctx||!this.options.voice)return;let i=this.ctx.currentTime;if(!e&&this.talking>i)return;this.halt(this.announcement,.009);let[n,r]=W_[t];this.talking=i+r,this.announcement=this.voice("Announcer",1.05,1,n,r,!1,this.voices)}beep(t,e,i,n,r="sine",o=0){let a=this.ctx;if(!a)return;let c=a.currentTime+o,l=a.createOscillator(),h=Fn(a,this.sfx,0);l.type=r,l.frequency.setValueAtTime(t,c),l.frequency.exponentialRampToValueAtTime(e,c+i),h.gain.setValueAtTime(0,c),h.gain.linearRampToValueAtTime(n,c+.004),h.gain.exponentialRampToValueAtTime(1e-4,c+i),l.connect(h),l.start(c),l.stop(c+i+.01),l.onended=()=>{l.disconnect(),h.disconnect()}}green(){this.armed&&(this.tell(0,!0),this.beep(1291,1380,.642,.193),this.voice("Turbo",.374,1.16,6.743,1.719))}ui(t="select"){if(this.armed){if(t==="hover"){this.beep(1500,910,.053,.061,"triangle");return}t==="choose"?(this.voice("Turbo",.59,1.379,.05,.392),this.beep(294,165,.23,.117)):t==="back"?(this.beep(640,338,.188,.136,"triangle"),this.beep(139,88,.164,.123)):t==="start"?(this.beep(731,1088,.131,.097),this.beep(147,73,.257,.21),this.voice("Turbo",.45,1.24,1.5,.507)):t==="warn"?this.beep(854,853,.143,.078):(this.beep(860,987,.086,.104,"triangle"),this.beep(237,116,.155,.151))}}rev(t){this.halt(this.reving),this.reving=this.voice("Rev",.635,t.pitch,0,2.77)}event(t,e){if(!this.ctx)return;let i=t.car,n=i.isPlayer||t.other?.isPlayer,r=e.player,o=this.ctx.currentTime,a=n?1:.31/(1+I0(i.x-r.x,i.z-r.z)*.058),c=r.lookingBack??this.back?-1:1,l=c*ft(((i.x-r.x)*Zf(r.dir)+(i.z-r.z)*Ua(r.dir))*.115,-.78,.78),h=(...u)=>this.voice(...u,!1,this.environment,l);if(t.type==="splash"&&this.armed&&a>.091&&(n||o>this.lastWater+.127)){let u=n?c*ft(t.side*.79+t.slip*.31,-.92,.92):l,f=a*(.13+1.12*t.strength),m=1.08-.31*t.depth+.18*be(Na(t.v)/76)-.09*Na(t.slip);this.voice("puddle",f,m,t.strength>.42?.75:0,.54+.17*t.strength,!1,this.environment,u),this.lastWater=o}if(this.armed&&a>.066){if(t.type==="takeoff"&&h("suspension",a*.193,1.84,0,.157),t.type==="land"){let u=i.spec.mass/1500;h("suspension",a*xo(1.16,.23+.112*t.strength)*u,1.09/u,0,.398),h("grit",a*xo(.38,.045*t.strength),1.32,.18,.19)}t.type==="lipHit"&&h("Impacts",a*.89,.81,1.73,.86),t.type==="sea"&&(h("puddle",a*1.24,.56,.75,.74),h("suspension",a*.815,.66,0,.403),h("falls",a*.64,.78,.36,.88),n&&(this.dunk=o+.93))}if(t.type==="contact"||t.type==="wall"){let u=t.strength>13,f=t.strength<4.58;a>.066&&h("Impacts",a*(f?.523:u?1.003:.819),.905+Math.random()*.193,f?.054:u?7.56:1.73,f?.95:1.69),n&&t.type==="wall"&&o>this.lastScrape+.89&&(this.lastScrape=o,h("Scrape",.44,.916+Math.random()*.27,.014,u?2.39:.71))}if(t.type==="shift"&&a>.12&&h("Turbo",a*(i.spec.engine==="Rumble"?.145:.219),.807+Math.random()*.388,[3.439,5.11,11.06,1.535][i.gear%4],.574),t.type==="boost"&&a>.089&&o-this.lastBoost[i.idx]>.5&&(h("Turbo",a*.674,1,6.767,3.64),this.lastBoost[i.idx]=o),!!n)switch(t.type){case"lever":h("Lever",.58,1.092,0,.98);break;case"cut":this.beep(949,1782,.252,.093);break;case"pass":h("Impacts",.507,1.423,4.09,1.529),t.rank===1&&t.time>12&&o-this.lastLead>24&&(this.tell("lead"),this.lastLead=o);break;case"lap":this.tell("lap"+t.lap,!0),this.selectSong(t.lap-1),this.beep(1102,1257,.42,.121),this.fast=i.lapTimes.length>1&&t.split===xo(...i.lapTimes)?o+1.73:0;break;case"finish":this.tell(r.position===1?"win":r.position<4?"podium":"done",!0),this.fast=0,this.cheers=this.voice("stands",.67,1.075,.34,4.42),this.beep(1028,1548,.64,.095),this.beep(1548,2056,.86,.072,"sine",.14);break;case"recover":this.ui("back");break}}update(t,e,i,n){let r=this.ctx;if(!r||!this.armed||!this.loops)return;let o=r.currentTime,a=e.phase,c=e.paused;this.back=!!e.back;let l=a==="roll"||a==="finish",h=a==="race"||l,u=a==="grid";this.fast&&o>=this.fast&&(h&&!c&&this.tell("fast"),this.fast=0);let f=t.player,m=Na(f.v),d=be(m/86),x=a==="finish"?.514:a==="roll"?.62:c?.132:h?.538:.327;wn(this.music.gain,(o<this.dunk?.43:1)*x*this.options.music/53*(o<this.talking?.435:1),o,.118),wn(this.field.gain,c?0:l?a==="roll"?.66:.365:h?1:u?.77:.052,o,c?.045:.14);let g=t.course.inside(f.s,"tunnel");wn(this.echo.gain,g?.467:0,o,.118);let p=0,y=0,A=0;if(h&&this.song&&this.song.index===f.lap-1&&f.lap<3&&f.s>t.course.L*.76&&f.entered){let k=gr[f.lap];this.waiting[k]||this.read(k)}for(let k of t.grid){let B=this.drivers[k.idx];if(!B)continue;let j=k.isPlayer,V=k.x-f.x,O=k.z-f.z,W=I0(V,O),lt=B.distance>0?(B.distance-W)/Pa(i,.003):0;B.distance=W;let ot=(k.flight?.water?.035:k.flight?.fall?.44:1)*(j?1:.391/(1+W*.048+W*W*.00108)),Mt=j?0:(V*Zf(f.dir)+O*Ua(f.dir))/Pa(W,4);e.back&&(Mt*=-1);let $t=k.spec.pitch*ft(1+lt/338,.817,1.242),Ft=k.rpm,st=k.gas;h||(Ft=.13+.016*Zf(o*3.9+k.seed));let mt=((k.spec.engine==="Rumble"?.405:k.spec.engine==="Charge"?.259:.314)+Ft*(k.spec.engine==="Charge"?1.014:1.158))*$t,zt=J(.11,.63,Ft),yt=(.423+.425*st+.101*Number(k.boost))*(k.shift>0?.57:1),vt=(1-zt*.86)*(.441+.057*st);this.modulate(B.engine,ot*zt*yt*.737,mt,Mt,.032),this.modulate(B.idle,ot*vt,(.67+1.648*Ft)*$t,Mt),j||(p=Pa(p,(k.skid||0)*ot)),!j&&k.hiss*ot>y&&(y=k.hiss*ot,A=Mt)}let _=h?J(22,88,m)*(1-f.draft*.4):0,M=!!f.flight,w=M&&!f.flight.water?.117+.086*d:0;this.modulate(this.loops.air,_*(f.boost?.219:.134)+w,.68+.44*d+(M?.155:0),0,.072);let S=f.kerb*(.15+.08*Ua(f.total*1.797))*J(3,20,m),E=f.track.path===1&&!f.merge?1:f.off,b=h?Pa((f.skid||0)*(1-f.wet*.57),f.burn,.939*p):0;this.modulate(this.loops.slide,b*.447,.77+.497*d),this.modulate(this.loops.road,h&&!M?(.067+.315*d+S)*J(0,17,m)*(1-.48*f.wet):0,.655+.612*d);let v=M?0:f.hiss,T=v>y?f.waterBias*.78*(e.back?-1:1):A;this.modulate(this.loops.spray,h?xo(.84,v+y*.76):0,.71+.47*d+.14*Na(f.slip)-.09*f.pool,T,.033);let D=0,U=0;if(h){for(let k of t.course.roads[f.track.path].wetZones)if(!(!k.jets||f.track.s<k.from-86||f.track.s>k.to+86))for(let[B,j]of k.jets){let V=(1-J(4,k.falls?88:43,Na(f.track.s-B)))*(k.falls?.56:k.sea?.368:.218);V>D&&(D=V,U=j)}}this.modulate(this.loops.falls,D,D>.39?.848:1.062,U*(e.back?-.53:.53),.12),this.modulate(this.loops.grit,h?E*J(2,37,m)*.556+S*.81:0,.69+.512*d);let L=1-J(24,186,xo(f.s,t.course.L-f.s));this.modulate(this.loops.stands,(u?.131:.357+(f.lap===3&&!f.finish?.18:0))*L,1+.026*d),h&&!c&&((b>.49||f.burn>.57)&&o-this.lastSkid>2.1&&(this.lastSkid=o,this.halt(this.slide),this.slide=this.voice("Drift",.415,.863+Math.random()*.272,.065,0,!1,this.environment)),this.slide&&b<.206&&(this.halt(this.slide,.084),this.slide=null),!M&&f.brake>.29&&m>5.6&&!this.stopping&&(this.stopping=!0,this.halt(this.braking),this.braking=this.voice("Braking",.343+d*.215,1.157-.213*d,.018,0,!1,this.environment)),(M||f.brake<.152||m<2)&&(this.stopping&&this.halt(this.braking,.083),this.stopping=!1,this.braking=null))}};var{PI:ka,abs:c4,cos:jf,sin:Jf,min:P0,max:h4,round:u4,hypot:f4}=Math,_h=ka*2,U0="#0b1321",Kf="#fafcf4",$f="#d8ff32",td="#43eed5",xr=(s,t,e,i,n,r,o,a)=>{s.beginPath(),s.arc(t,e,i,n,r),s.strokeStyle=o,s.lineWidth=a,s.stroke()};function N0(s,t,e,i,n){s.save(),s.translate(t,e),s.scale(i,i),s.fillStyle=n,s.strokeStyle=U0,s.lineWidth=1.65,s.beginPath(),s.moveTo(0,-11),s.lineTo(8,7),s.lineTo(0,4),s.lineTo(-8,7),s.closePath(),s.fill(),s.stroke(),s.restore()}var Ah=class{constructor(t,e,i){this.course=t,this.m=e.getContext("2d"),this.d=i.getContext("2d"),this.timer=0,this.paths=[],this.wet=[];for(let c of t.roads){let h=[];for(let u=0;u<c.N;u+=32){let f=new Path2D,m=c.get(u),d=c.get(P0(c.N,u+16));f.moveTo(m.x,m.z);for(let x=2;x<=32;x+=2){let g=c.get(u+x);if(f.lineTo(g.x,g.z),u+x>=c.N)break}h.push({x:d.x,z:d.z,path:f})}this.paths.push(h);for(let u of c.wetZones){let{from:f,to:m}=u,d=new Path2D,x=c.sample(f+4),g=c.sample((f+m)*.5);d.moveTo(x.x,x.z);for(let p=f+8;p<m-4;p+=4){let y=c.sample(p);d.lineTo(y.x,y.z)}this.wet.push({path:d,x:g.x,z:g.z,r:(m-f)*.5,width:c.id?2.68:3.9})}}this.background=document.createElement("canvas"),this.background.width=i.width,this.background.height=i.height;let n=this.background.getContext("2d");n.scale(2,2),n.translate(137.5,135);let r=n.createRadialGradient(0,0,25,0,0,130);r.addColorStop(0,"#060e1bac"),r.addColorStop(.67,"#08111a86"),r.addColorStop(.82,"#07102271"),r.addColorStop(1,"#070f1900"),n.fillStyle=r,n.fillRect(-137,-135,275,270);let o=this.from=ka*.815,a=this.span=ka*1.371;xr(n,0,0,103,o,o+a,"#0a121e6e",13),xr(n,0,0,103,o,o+a,"#dde3ea6f",9),xr(n,0,0,111,o+a*.849,o+a,"#ff583b",3);for(let c=0;c<51;c++){let l=o+a*c/50,h=c%5===0?8:3,u=95;n.strokeStyle=c>=43?"#ff603e":c%5===0?Kf:"#b8c3d1",n.lineWidth=c%5===0?2:1,n.beginPath(),n.moveTo(jf(l)*u,Jf(l)*u),n.lineTo(jf(l)*(u-h),Jf(l)*(u-h)),n.stroke()}}dial(t,e){let i=this.d;i.clearRect(0,0,550,540),i.drawImage(this.background,0,0),i.save(),i.scale(2,2),i.translate(137.5,135);let n=this.from,r=this.span*.856,o=this.span*be(e);xr(i,0,0,103,n,n+P0(r,o),t.boost?td:Kf,9),o>r&&xr(i,0,0,103,n+r,n+o,"#ff532f",9);let a=n+o;i.rotate(a),i.fillStyle=o>r?"#ff532f":$f,i.fillRect(85,-2,27,4),i.restore()}minimap(t){let e=this.m,i=t.player;e.clearRect(0,0,448,448),e.save(),e.scale(2,2),e.translate(112,112),e.beginPath(),e.arc(0,0,109,0,_h),e.clip();let n=e.createRadialGradient(0,22,21,0,0,118);n.addColorStop(0,"#0a121ec3"),n.addColorStop(.78,"#0a1423ac"),n.addColorStop(1,"#05101c73"),e.fillStyle=n,e.fillRect(-112,-112,224,224);let r=30,o=Q(.718,.438,J(10,79,i.v)),a=Jf(i.dir),c=jf(i.dir),l=(m,d)=>[((m-i.x)*c+(d-i.z)*a)*o,((d-i.z)*c-(m-i.x)*a)*o+r];e.save(),e.translate(0,r),e.rotate(-i.dir),e.scale(o,o),e.translate(-i.x,-i.z);let h=(162/o+48)**2;e.lineJoin="round",e.lineCap="round";let u=this.paths.map(m=>m.filter(d=>(d.x-i.x)**2+(d.z-i.z)**2<h));for(let m of[0,1])for(let d=0;d<u.length;d++){e.strokeStyle=m?d===0?"#ecf0f2":td:"#070e19",e.lineWidth=((m?7.75:11.3)-(d===0?0:2))/o;for(let x of u[d])e.stroke(x.path)}e.strokeStyle="#137dd4";for(let m of this.wet)(m.x-i.x)**2+(m.z-i.z)**2>(160/o+m.r)**2||(e.lineWidth=m.width/o,e.stroke(m.path));for(let m of this.course.roads)for(let d of m.gaps||[]){let x=m.list[d.first];if((x.x-i.x)**2+(x.z-i.z)**2>h)continue;let g=(p,y,A,_)=>{e.beginPath(),e.strokeStyle=A,e.lineWidth=_/o;for(let M=p;M<y;M+=3){let w=m.sample(M);e.lineTo(w.x,w.z)}e.stroke()};g(d.padStart,d.padEnd,"#2dffcc",4),g(d.lip,d.end,"#ffad27",8)}let f=this.course.main.list[0];e.save(),e.translate(f.x,f.z),e.rotate(f.yaw),e.scale(1/o,1/o);for(let m=0;m<6;m++)for(let d=0;d<2;d++)e.fillStyle=(m+d)%2?U0:Kf,e.fillRect((m-3)*3.8,d*3.8-3.8,3.83,3.83);e.restore(),e.restore();for(let m of t.grid){if(m.isPlayer||m.finish)continue;let[d,x]=l(m.x,m.z);if(m.remoteDriver){e.save(),e.translate(d,x),e.rotate(m.yaw-i.dir),N0(e,0,0,1.06,td),e.restore();continue}e.beginPath(),e.arc(d,x,5.16,0,_h),e.fillStyle=m.spec.hud,e.strokeStyle="#09101c",e.lineWidth=1.64,e.fill(),e.stroke()}e.save(),e.translate(0,r),e.rotate(i.yaw-i.dir),N0(e,0,0,1.23,$f),e.restore(),xr(e,0,0,108,0,_h,"#e7eef43b",1.45),xr(e,0,0,107,-ka*.5,-ka*.5+_h*(i.entered?i.s/this.course.L:.001),$f,2.68),e.restore()}update(t,e,i){this.timer-=e,this.dial(t.player,i),(this.timer<=0||!e)&&(this.timer=.044,this.minimap(t))}};var X_={sound:"M3 9h4l5-5v16l-5-5H3z M16 8q3.7 4 0 8m3-11q6.1 7 0 14",mute:"M3 9h4l5-5v16l-5-5H3z M16 9l6 6m0-6-6 6",settings:"M10 2h4l.7 2.5 2 .98L19.4 5l2 3.6-1.76 1.9v3l1.76 2-2 3.5-2.75-.5-1.95 1.1L14 22h-4l-.7-2.4-2-1.1-2.7.5-2-3.5 1.8-2v-3L2.6 8.6 4.7 5l2.6.48 2-.98z M15.4 12a3.4 3.4 0 1 1-6.8 0 3.4 3.4 0 1 1 6.8 0",controls:"M7.3 5.1h9.4c2 0 3.2 1.2 3.7 3.2l2 8.4c.61 3.4-2.02 4.2-4.32 1.8L15.5 16h-7l-2.62 2.5c-2.4 2.25-4.88 1.4-4.19-1.9l1.9-8.3q.7-3.2 3.71-3.2 M5.7 10.7h4.4M7.9 8.5v4.4M15 11.6h.15M17.7 9.1h.15",full:"M3 9V3h6 M15 3h6v6 M21 15v6h-6M9 21H3v-6",flag:"M4 22V3M4 4c5-4.1 10 3.7 16 0v11c-6 3.7-11-4.1-16 0 M4 9c5-4.1 10 3.7 16 0 M10 4v11m5-10v10",level:"M3 19v-4h3v4zm7 0v-9h3v9zm7 0V5h3v14z",down:"M6 9l6 6 6-6",left:"M15.5 4 7.5 12l8 8",right:"M8.5 4l8 8-8 8",fast:"M3 4l8 8-8 8M13 4l8 8-8 8",check:"M3 12l6 6L21 5",tach:"M3.5 18a10 10 0 1 1 17 0H3.5zM12 14l5-6",camera:"M2 7.7h5L9 4h6l2 3.7h5v12H2zM16 13a4 4 0 1 1-8 0 4 4 0 1 1 8 0",orbit:"M18 7.2c6 2.2 6 7.4 0 9.6-6.4 2.4-16 .6-16-4.8 0-2.8 4.1-5.8 10.8-5.8m-2.6-3 3.1 3-3.1 3",back:"M9 4l-7 7 7 7M2 11h12q7 0 7 9",pause:"M7 4h2v16H7zm8 0h2v16h-2z",pin:"M12 22C9 18 4 14 4 9a8 8 0 1 1 16 0c0 5-5 9-8 13zM15 9a3 3 0 1 1-6 0 3 3 0 1 1 6 0",bolt:"M13 1 4 14h7l-1 9 10-14h-7z",turn:"M6 21v-9q0-4 4-4h10M14 2l6 6-6 6",slight:"M6 21v-5l13-13M9.8 3H19v9",hairpin:"M4 21V9a7 7 0 0 1 14 0v11M12.5 14l5.5 6 5-6",warn:"M12 3 1 21h22L12 3zM12 10v4m0 3v.15",brake:"M4 3h16v18H4zM9 8v8m6-8v8",close:"M5 5l14 14M19 5 5 19",restart:"M3 4v6h6M3 10a9.3 9.3 0 1 1 1.1 7"};function ed(s){let t=["fast","turn","hairpin","left","right","slight"].includes(s)?2.92:1.84;return'<svg viewBox="0 0 24 24" aria-hidden="true" fill="'+(s==="bolt"||s==="pause"?"currentColor":"none")+'" stroke="currentColor" stroke-width="'+t+'" stroke-linecap="round" stroke-linejoin="round"><path d="'+X_[s]+'"/></svg>'}function k0(){for(let s of document.querySelectorAll("[data-icon]"))s.innerHTML=ed(s.dataset.icon)}var{min:id,max:O0,round:nd,abs:Oa,ceil:b4,sqrt:S4}=Math,Xt=s=>document.getElementById(s),me=(s,t)=>{let e=Xt(s);e.textContent!==String(t)&&(e.textContent=t)},F0=s=>String(s).padStart(2,"0"),z0=s=>s.name+" "+s.badge,bn=(s,t=0)=>Number(s).toFixed(t),Y_=["Assisted steering and braking. Slower rivals.","Light steering assist. You control the brakes.","Minimal assist. Rivals take more risks."],Mh=class{constructor(t,e,i){this.race=t,this.p=e,this.audio=i,this.course=t.course,this.game=Xt("game"),k0(),this.gauges=new Ah(this.course,Xt("map"),Xt("dial")),Xt("choices").innerHTML=pi.map(n=>'<button class="choice" data-act="preview" data-id="'+n.id+'" style="--tint:'+n.hud+'"><i></i><span><b>'+n.name+" </b>"+n.badge+"</span></button>").join(""),this.settings(),this.reset()}bindings(t=this.input){if(!t)return;this.input=t;let e=t.device==="pad",i=o=>t.label(o),n=(o,a)=>{document.querySelector(o+" kbd").textContent=a};n("#launch [data-act=start]",e?"A":i("gas")),n("#launch [data-act=garage]",e?"Y":"G"),n("#online-btn",e?"X":"O"),Xt("online-btn").querySelector("kbd").hidden=!e&&["gas","sound","full"].some(o=>t.config.keys[o].includes("KeyO")),n("#boost-label",i("nitro")),n("#wrong",i("reset")),n("#pause-recover",i("reset")),n("#skip-film",e?"A":i("skip")),n("[data-act=again].primary",e?"A":"R");let r=this.game.classList.contains("duel")?"Race menu":"Pause";Xt("pause-btn").title=r+" (Esc / "+i("pause")+")",Xt("pause-btn").setAttribute("aria-label",r),Xt("sound-button").title=(this.p.mute?"Unmute":"Mute")+" ("+i("sound")+")",document.querySelector(".full").title="Full screen ("+i("full")+")",document.querySelector("#top [data-act=controls]").title=e?"Controls (View)":"Controls (H)"}setPhase(t){this.game.dataset.phase=t,this.game.classList.remove("boost","photo"),Xt("flash").style.opacity=0,Xt("toast").hidden=!0}padNotice(){Xt("pad-loss").hidden=!this.input?.lostPad}modal(t){!t&&this.input&&(this.input.lostPad=!1),this.padNotice(),Xt("modal").hidden=!t,Xt("modal").classList.toggle("editing",t==="controls");for(let e of["pause","settings","controls","online"])Xt(e).hidden=e!==t;t&&(Xt("panel").scrollTop=0);for(let e of["gate","top","garage","result","hud","flag"])Xt(e).inert=!!t;if(t==="pause"){let e=this.race.player,i=e.track.path?this.course.roads[e.track.path].name:this.course.getZone(e.s);me("pause-info",i+"   /   Lap "+e.lap+" of 3   /   "+Nn(this.race.time)),Xt("pause-recover").disabled=e.blink>0}t==="settings"&&this.settings()}settings(){let t=this.p,e=this.game.dataset.phase==="race";Xt("difficulty-option").disabled=e,me("difficulty-hint",e?"Difficulty can be changed on the grid.":Y_[t.level]),me("level",An[t.level]),me("difficulty",An[t.level]),me("quality",["Performance","Balanced","High"][t.quality]),me("motion",t.motion?"On":"Off"),me("voice",t.voice?"On":"Off"),me("ghost-mode",["Off","Car + delta","Delta only"][t.ghost]),Xt("ghost-note").hidden=!t.ghost,Xt("film-option").disabled=!t.motion,me("film-mode",t.motion&&t.broadcast?"Broadcast":"Tracking"),me("unit",t.miles?"MPH":"KM/H"),me("units",t.miles?"MPH":"KM/H"),me("distance",bn(this.course.L*(t.miles?621371e-9:.001),2)+(t.miles?" MI":" KM"));for(let i of["music","sfx"])Xt(i).value=t[i],me(i+"-value",t[i]);Xt("sound-button").innerHTML="<i>"+ed(t.mute?"mute":"sound")+"</i>",this.bindings(),this.game.classList.toggle("reduced",!t.motion)}speed(t){return nd(Oa(t)*(this.p.miles?2.23694:3.6))}velocity(t){return this.speed(t)+(this.p.miles?" MPH":" KM/H")}range(t){let e=O0(0,t);return this.p.miles?nd(e*3.28084)+" FT":nd(e)+" M"}preview(t){let e=pi[t];this.game.style.setProperty("--car",e.hud),me("race-no",F0(e.number)),me("race-car",z0(e)),me("model-index",F0(t+1)),Xt("model-name").innerHTML=e.name+" <b>"+e.badge+"</b>",me("model-detail",e.layout+"   \u2022   "+e.drive),me("power",e.hp),me("weight",e.mass.toLocaleString("en-US"));let i=[["Top speed",this.velocity(e.max),e.max/100],["Acceleration",bn(e.accel,1)+" m/s\xB2",e.accel/13],["Grip",bn(e.grip/9.81,2)+" g",e.grip/21]];Xt("metrics").innerHTML=i.map(([n,r,o])=>'<div class="metric"><div><span>'+n+"</span><b>"+r+'</b></div><span><b style="width:'+bn(o*100,2)+'%"></b></span></div>').join("");for(let n of Xt("choices").children){let r=+n.dataset.id===t;n.classList.toggle("selected",r),n.setAttribute("aria-pressed",r)}}reset(){this.preview(this.race.selected),this.showUntil=0,this.driftDistance=0,this.clearAt=0,this.impact=0,Xt("banner").hidden=Xt("wrong").hidden=!0,Xt("racers").innerHTML=this.race.grid.map(t=>'<div class="driver '+(t.isPlayer?"me":"")+'" style="--tint:'+t.spec.hud+'"><em></em><i></i>'+t.name+"<small></small></div>").join(""),this.rows=Array.from(Xt("racers").children),me("bonus",""),this.preferred=0,this.best=1/0,this.list()}toast(t,e=1350){clearTimeout(this.message);let i=Xt("toast");i.textContent=t,i.hidden=!1,this.message=setTimeout(()=>{i.hidden=!0},e)}announce(t,e,i=2.39){me("banner-text",t),me("banner-detail",e),Xt("banner").hidden=!1,this.showUntil=this.race.time+i}event(t){if(!t.car.isPlayer&&!t.other?.isPlayer)return;let e=this.race.player;switch(t.type){case"wall":case"contact":this.impact=be(.091+t.strength*.0157);break;case"cut":this.announce(t.name,"Shortcut",1.53);break;case"recover":this.announce("Back on track","Recovery",1.12);break;case"lap":{let i=id(this.personal,this.best),n=Number.isFinite(i)?t.split-i:null,r=n===null?"":n<0?"   \u2022   PB  \u2212"+bn(-n,3)+" s":"   \u2022   +"+bn(n,3)+" s";this.announce(t.lap===3?"Final lap":"Lap 2 / 3",Nn(t.split)+r,2.876),this.best=id(this.best,t.split);break}case"pass":t.rank===1&&t.time>8&&this.showUntil<t.time&&this.announce("In the lead","P1   /   5",1.475);break}}list(){let t=this.race.player;for(let e of this.race.grid){let i=this.rows[e.idx],n=e.position;+i.dataset.rank!==n&&(i.style.transform="translateY("+(n-1)*1.684+"rem)",i.dataset.rank=n,i.firstElementChild.textContent=n);let r=e.total-t.total,o=e.isPlayer?"":e.finish?"FIN":this.race.go?(r>=0?"+":"\u2212")+this.range(Oa(r)).replace(" ",""):"";i.lastElementChild.textContent!==o&&(i.lastElementChild.textContent=o)}}update(t,e){let i=this.race,n=i.player,r=i.time,o=t.phase==="race";this.impact>0&&(this.impact=O0(0,this.impact-e*1.18),Xt("flash").style.opacity=this.impact),r>=this.showUntil&&(Xt("banner").hidden=!0);let a=n.rpm;if(this.gauges.update(i,e,a),Xt("gas-held").hidden=!this.input?.latched,me("speed",this.speed(n.v)),me("gear",n.v<-.21?"R":n.gear),Xt("gear").classList.toggle("rev",a>.923),me("lap",n.lap),me("rank",n.position),me("lap-time",Nn(r-n.lapStart)),me("best-time",Nn(this.best)),me("district",n.track.path?this.course.roads[n.track.path].name:this.course.getZone(n.s)),Xt("nitrous").style.transform="scaleX("+bn(n.nitro,3)+")",this.game.classList.toggle("boost",n.boost),this.preferred-=e,this.preferred<=0||e===0){this.list(),Xt("wrong").hidden=n.wrong<.746,this.preferred=.074;let m=o&&t.ghost&&r>1.3?i.ghost?.delta(i):null,d=Xt("pace-delta");d.hidden=!Number.isFinite(m),d.hidden||(d.querySelector("b").textContent=(m<-.005?"\u2212":"+")+bn(Oa(m),2)+" s",d.classList.toggle("ahead",m<0))}let c="";Oa(n.slip)>.169&&n.v>6&&(r>this.clearAt&&(this.driftDistance=0),this.driftDistance+=n.v*e,this.clearAt=r+.64),n.boost?c="Nitro":this.clearAt>r&&this.driftDistance>2?c="Drift   +"+this.range(this.driftDistance):n.draft>.37&&(c="Slipstream");let l=this.course.roads[n.track.path],h=n.track.s,u=on(l,h),f=this.course.cuts.find(m=>m.gap);if(n.flight)c=n.flight.fall?"Missed jump":bn(n.flight.age,2)+" s   \u2022   Airtime";else if(n.landing)c=n.landing.clean?"Clean landing   +14% nitro":"Landed";else if(u&&h<u.lip&&n.v>0){let m=h>=u.padStart&&h<=u.padEnd&&Oa(n.track.lat)<=u.padWidth,d=this.velocity(u.advice/3.6);c=m&&n.boost?"Boost strip   \xBB   "+d+"+":"Jump   "+this.range(u.lip-h)+"   \u2022   "+d+"+"}else f&&!l.id&&h>f.start-185&&h<f.start+16&&(c="Skyline Run   \u2022   Shortcut  \u2197");me("bonus",c)}finish(t,e){let i=this.race,n=i.player;me("final-mode",An[i.level]),me("final-time",Nn(n.finish)),me("result-title",["","1st place","2nd place","3rd place","4th place","5th place"][n.position]),Xt("record").hidden=!t,me("flag-title",n.position===1?"Victory":Xt("result-title").textContent),me("flag-time",Nn(n.finish)+(t?"   \u2022   Personal best":"")),me("record",Number.isFinite(e)?"PB   \u2212"+bn(e-n.finish,3)+" s":"Personal best"),this.atLine=0,me("flag-place","Porto Lume"),me("final-place","Porto Lume"),this.margin(),this.lastOrder="",this.classify();let{laps:r,stats:o}=i.result;Xt("splits").innerHTML=r.map((a,c)=>'<div class="'+(a===id(...r)?"fast":"")+'">Lap 0'+(c+1)+"<b>"+Nn(a)+"</b></div>").join(""),me("final-stats",this.velocity(o.speed)+" top   \u2022   "+this.range(o.drift)+" drift   \u2022   "+o.cuts+" shortcuts")}margin(){let t=this.race,e=t.winOrder;if(this.atLine===e.length||(this.atLine=e.length,t.player.position>2||e.length<2))return;let n=e[1].finish-e[0].finish;if(n>.5)return;let o="Photo finish   \u2022   "+(n<.001?"< 0.001":bn(n,3))+" s";me("flag-place",o),me("final-place",o)}classify(){let t=this.race,e=t.order.map(i=>i.idx).join();if(e===this.lastOrder){if(this.boardFinal)return;for(let i of t.order){let n=Xt("classification").children[i.position-1].lastElementChild,r=i.finish?Nn(i.finish):"\u2212"+this.range(this.course.L*3-i.total);n.textContent!==r&&(n.textContent=r)}this.boardFinal=t.winOrder.length===5;return}this.lastOrder=e,this.boardFinal=t.winOrder.length===5,Xt("classification").innerHTML=t.order.map(i=>{let n=i.finish?Nn(i.finish):"\u2212"+this.range(this.course.L*3-i.total);return'<div class="'+(i.isPlayer?"me":"")+'"><em>'+i.position+'</em><i style="--tint:'+i.spec.hud+'"></i><b>'+i.name+"</b><small>"+z0(i.spec)+"</small><span>"+n+"</span></div>"}).join("")}};var B0="ABCDEFGHJKLMNPQRSTUVWXYZ23456789";function yr(s=10){return Array.from(crypto.getRandomValues(new Uint8Array(s)),t=>B0[t&31]).join("")}function Th(s){let t=String(s).trim().split("#race=").at(-1).toUpperCase().replace(/[\s-]/g,"");return t.length===10&&[...t].every(e=>B0.includes(e))?t:""}var yo=6,bh="bw-tide-v"+yo+"-",Q_=bh+"quick",Z_="wss://0.peerjs.com/peerjs?key=peerjs",j_=new RegExp("^"+bh+"g-[A-Z2-9]{16}$"),wh="Unable to reach the race service. Check your connection and try again.",Sh=class{constructor(t,e,i,n,r){this.mode=t,this.id=e,this.onStatus=i,this.onPair=n,this.onFail=r,this.target=t==="quick"?Q_:bh+"p-"+e,this.retries=0,this.closed=!1,this.pending=[],this.searchUntil=0}open(t=this.mode!=="join"){if(this.closed)return;if(!globalThis.RTCPeerConnection||!globalThis.WebSocket)return this.fail("This browser does not support online racing.");if(this.searchUntil||(this.searchUntil=performance.now()+3e5),performance.now()>=this.searchUntil)return this.fail("Search expired. Try again.");this.host=t,this.stopSignal(),this.remote=t?"":this.target;let e=t?this.target:bh+"g-"+yr(16);this.onStatus(this.mode==="quick"?"Looking for a driver\u2026":t?"Creating your room\u2026":"Joining room\u2026"),this.timeout(13e3,wh);let i;try{let n=Z_;this.local=!1,i=this.ws=new WebSocket(n+"&id="+e+"&token="+yr(22)+"&version=1.5.5")}catch{return this.fail(wh)}i.onmessage=n=>{if(this.ws!==i||this.closed||typeof n.data!="string"||n.data.length>32768)return;let r;try{r=JSON.parse(n.data)}catch{return}this.receive(r,i).catch(()=>{this.ws===i&&this.fail("Could not connect the two browsers. Try a different network.")})},i.onclose=n=>{this.ws===i&&!this.linked&&this.fail(n.code===1008?"The race service declined this connection. Try later or return to solo.":wh)},i.onerror=()=>{this.ws===i&&this.fail(wh)}}timeout(t,e){clearTimeout(this.timer),this.timer=setTimeout(()=>this.fail(e),t)}signal(t,e){this.ws?.readyState===1&&(this.ws.send(JSON.stringify(t==="HEARTBEAT"?{type:t}:{type:t,dst:this.remote,payload:e})),(t==="OFFER"||t==="ANSWER")&&this.afterDescription())}async receive(t,e){if(!t||this.closed||this.linked)return;let{type:i,src:n,payload:r}=t;if(i==="ID-TAKEN"&&this.host&&this.mode==="quick"){this.open(!1);return}if(i==="ID-TAKEN"||i==="ERROR"||i==="INVALID-KEY")return this.fail("Room unavailable. Try again.");if(i==="OPEN"){if(clearInterval(this.beat),this.beat=setInterval(()=>this.signal("HEARTBEAT"),5e3),this.host){this.acceptAfter=performance.now()+(this.mode==="quick"?210:0),this.timeout(this.searchUntil-performance.now(),"Search expired. Try again."),this.onStatus(this.mode==="quick"?"Looking for a driver\u2026":"Room open. Share the code with a friend.",!0);return}if(this.mode==="quick"&&(await new Promise(c=>setTimeout(c,360+Math.random()*150)),this.ws!==e||this.closed))return;this.connectionId="dc_"+yr(16).toLowerCase();let o=this.makeConnection();this.channel(o.createDataChannel("breakwater",{ordered:!0}));let a=await o.createOffer();if(await o.setLocalDescription(a),this.ws!==e)return;this.signal("OFFER",{sdp:a,type:"data",connectionId:this.connectionId,label:"breakwater",reliable:!0,serialization:"raw"}),this.mode==="quick"&&(this.offerTimer=setTimeout(()=>{this.ws===e&&!this.closed&&!this.linked&&!o.remoteDescription&&this.retry()},2300));return}if(i==="EXPIRE"||i==="LEAVE"&&n===this.remote){if(i==="LEAVE"&&this.pc?.remoteDescription)return;if(this.mode==="quick"){this.retry();return}return this.fail("Room closed or not found. Check the code and try again.")}if(i==="OFFER"&&this.host&&!this.remote&&performance.now()>=this.acceptAfter&&j_.test(n)&&r?.sdp?.type==="offer"){if(typeof r.connectionId!="string"||!/^dc_[a-z0-9]{16}$/.test(r.connectionId))return;this.remote=n,this.connectionId=r.connectionId;let o=this.makeConnection();o.ondatachannel=c=>{this.pc===o?this.channel(c.channel):c.channel.close()},await o.setRemoteDescription(r.sdp);let a=await o.createAnswer();if(await o.setLocalDescription(a),this.ws!==e)return;this.signal("ANSWER",{sdp:a,type:"data",connectionId:this.connectionId})}else{if(!this.pc||n!==this.remote||r?.connectionId!==this.connectionId)return;i==="ANSWER"&&!this.host&&r?.sdp?.type==="answer"?(clearTimeout(this.offerTimer),await this.pc.setRemoteDescription(r.sdp)):i==="CANDIDATE"&&r?.candidate&&this.pending.length<64&&this.pending.push(r.candidate)}if(this.ws===e&&this.pc?.remoteDescription)for(let o of this.pending.splice(0))await this.pc.addIceCandidate(o)}makeConnection(){this.mode==="quick"&&this.host&&this.retries<4?(clearTimeout(this.timer),this.timer=setTimeout(()=>this.retry(),8200)):this.timeout(18500,"No direct connection. Try a different network."),this.onStatus("Connecting drivers\u2026");let t=this.pc=new RTCPeerConnection({iceServers:this.local?[]:[{urls:"stun:stun.l.google.com:19302"}]}),e=[];return t.onicecandidate=({candidate:i})=>{if(!(!i||this.pc!==t)){if(!this.sentDescription){e.push(i);return}this.signal("CANDIDATE",{candidate:i,type:"data",connectionId:this.connectionId})}},this.afterDescription=()=>{this.sentDescription=!0;for(let i of e.splice(0))t.onicecandidate({candidate:i})},t.onconnectionstatechange=()=>{this.pc===t&&["failed","closed"].includes(t.connectionState)&&this.interrupted()},t}channel(t){if(this.closed||this.ch||t.label!=="breakwater"){t.close();return}this.ch=t,t.binaryType="arraybuffer",t.onopen=()=>{this.closed||this.ch!==t||(clearTimeout(this.timer),this.linked=!0,this.stopSignal(),this.onPair(this.host,t))},t.onclose=t.onerror=()=>{this.ch===t&&this.interrupted()}}interrupted(){this.mode==="quick"&&!this.closed&&!this.linked&&this.retries<4?this.retry():this.fail(this.linked?"The other driver disconnected. You can start another race.":"Direct connection failed. Try a hosted private room.")}stopSignal(){clearInterval(this.beat),clearTimeout(this.offerTimer);let t=this.ws;this.ws=null,t&&(t.onmessage=t.onopen=t.onclose=t.onerror=null,t.close())}release(){this.stopSignal(),clearTimeout(this.timer);let t=this.pc,e=this.ch;this.pc=this.ch=null,e&&(e.onopen=e.onmessage=e.onclose=e.onerror=null,e.close()),t?.close(),this.pending=[],this.sentDescription=!1,this.afterDescription=null}retry(){this.release(),this.retries++,this.onStatus("Looking for the next available driver\u2026"),this.timer=setTimeout(()=>this.open(!0),180+Math.random()*Math.min(1200,300*this.retries))}fail(t){this.closed||(this.close(),this.onFail(t))}close(){this.closed=!0,this.release()}};var Us=()=>performance.now(),sd="Private server unavailable. Check your connection or try the latest game link.",J_=new Set(["input","events","ping"]),Eh=class{constructor(t,e,i,n,r){Object.assign(this,{mode:t,id:e,onStatus:i,onPair:n,onFail:r}),this.token=yr(28),this.host=t==="host",this.outbox=new Map,this.seq=0,this.received=0,this.attempt=0;let o=this;this.ch={readyState:"connecting",get bufferedAmount(){return o.ws?.bufferedAmount||0},send:a=>this.send(a)}}open(){if(!globalThis.WebSocket)return this.fail("This browser does not support private racing.");this.expires=Us()+3e5,this.deadline=Us()+18e3,this.onStatus(this.host?"Creating your room\u2026":"Joining room\u2026"),this.watch=setInterval(()=>this.check(),500),this.dial()}dial(){if(this.closed)return;let t=new URL("/api/race",location.origin);t.protocol=t.protocol==="https:"?"wss:":"ws:";let e;try{e=this.ws=new WebSocket(t.href)}catch{return this.fail(sd)}e.binaryType="arraybuffer",this.last=Us(),this.registered=!1,e.onopen=()=>{this.ws===e&&e.send(JSON.stringify({op:"enter",v:yo,side:this.mode,room:this.id,token:this.token}))},e.onmessage=i=>{if(!(this.ws!==e||this.closed)){this.last=Us();try{this.handle(i.data)}catch{this.fail("Room could not sync. Open the same game link on both devices.")}}},e.onerror=()=>{},e.onclose=()=>{this.ws===e&&this.retry()}}check(){let t=Us();if(!this.peer&&this.host&&t>=this.expires)return this.fail("Invite expired. Create a new room.");if(this.deadline&&t>=this.deadline)return this.fail(this.peer?"Could not reconnect to the race. Create a new room.":this.foundService&&!this.host?"Room not found. Check the code and keep the host\u2019s room open.":sd);if(this.ws){if(t-this.last>(this.registered?10500:6e3))return this.retry();!this.host&&!this.connected&&this.registered&&t-this.probing>1750&&this.retry()}}retry(){this.closed||(this.detach(!1),this.pause(),clearTimeout(this.timer),this.timer=setTimeout(()=>this.dial(),Math.min(1600,220*2**Math.min(3,this.attempt++))+Math.random()*180))}pause(){this.connected=!1,this.reconnecting=!0,this.probing=Us(),this.deadline||(this.deadline=Us()+17500),this.onStatus(this.peer?"Reconnecting\u2026":this.host?"Restoring private room\u2026":"Finding your friend\u2019s room\u2026")}handle(t){if(t instanceof ArrayBuffer){this.connected&&this.ch.onmessage({data:t});return}let e=JSON.parse(t);if(!Array.isArray(e)){if(e.op==="error")return this.fail({busy:"Room already has two drivers.",version:"Open the same updated game link on both devices.",invalid:"Invalid room code.",expired:"Room expired. Create a new invite."}[e.reason]||sd);if(e.op==="tick")return;if(e.op==="waiting"){this.sparse=e.sparse===1,this.registered=this.foundService=!0,this.probing=Us(),this.host&&!this.peer&&(this.attempt=0,this.deadline=0,this.reconnecting=!1,this.onStatus("Room open. Send the code or invite link.",!0));return}if(e.op==="left")return this.fail("The other driver left the room.");if(e.op==="pause"){this.pause();return}if(e.op!=="pair"||typeof e.peer!="string")throw Error();if(this.peer&&this.peer!==e.peer)return this.fail("Your friend left. Create a new room.");let i=!this.peer;if(this.peer=e.peer,this.connected=!0,this.reconnecting=!1,this.deadline=0,this.attempt=0,i)this.ch.readyState="open",this.onStatus("Drivers connected."),this.onPair(this.host,this.ch);else{for(let n of this.outbox.values())this.raw(n);this.onStatus("Connected.")}return}if(this.connected){if(e[0]==="ack"){this.outbox.delete(e[1]);return}if(e[0]==="seq"){if(!Number.isSafeInteger(e[1])||e[1]>this.received+1)throw Error();if(this.raw(JSON.stringify(["ack",e[1]])),e[1]<=this.received)return;this.received=e[1],t=JSON.stringify(e[2])}this.ch.onmessage({data:t})}}raw(t){this.connected&&this.ws?.readyState===1&&this.ws.send(t)}send(t){if(!this.closed){if(typeof t=="string"){let e=JSON.parse(t);if(!J_.has(e[0])){if(this.outbox.size>=64)throw Error("Too many pending changes");t=JSON.stringify(["seq",++this.seq,e]),this.outbox.set(this.seq,t)}}this.raw(t)}}detach(t){let e=this.ws;this.ws=null,e&&(e.onmessage=e.onopen=e.onclose=e.onerror=null,t&&e.readyState===1&&e.send('{"op":"leave"}'),e.close())}fail(t){this.closed||(this.close(),this.onFail(t))}close(){this.closed||(this.closed=!0,this.ch.readyState="closed",this.ch.onmessage=null,clearTimeout(this.timer),clearInterval(this.watch),this.detach(!0),this.outbox.clear())}};var Rh=(s,t)=>t<.886&&!s.stop&&!s.drift&&s.gas!==1?{...s,gas:1}:s,vr=["x","y","z","yaw","dir"],K_="v turn steer slip gear rpm gas brake roll pitch drift boost skid shift burn off frontLift rearLift kerb rebound track s flight landing".split(" "),Ch=36,Dh=class{constructor(t){this.r=t,this.tick=0,this.acc=0,this.age=0,this.lead=0,this.history=new Array(Ch),this.error=new Float64Array(5);let e=this.sim=Object.create(t);e.grid=t.grid.slice(),e.signal=()=>{},e.player=e.grid[t.player.idx]={},e.resetCar=()=>{this.halted=!0},this.water=new Float32Array(8),this.trails=new Float32Array(4),this.stats={},this.seed()}seed(t){let e=this.sim,i=this.r.player,n=e.player;if(e.time=this.r.time,this.halted=!1,this.water.set(i.water),this.trails.set(i.trails),Object.assign(n,i,{water:this.water,trails:this.trails,stats:Object.assign(this.stats,i.stats),track:{...i.track},flight:i.flight&&{...i.flight},landing:i.landing&&{...i.landing}}),t)for(let r=0;r<vr.length;r++)n[vr[r]]=t[r]}drive(t){if(this.halted)return;let e=this.sim,i=Rh(t,e.time);e.time+=ai,e.drive(e.player,i,ai)}pause(){this.parked=!0,this.error.fill(0),this.age=1,this.acc=0,this.history.fill(null)}rebase(t,e,i){let n=this.sim.player,r=this.error,o=e<0,a=i||this.age>.32||this.parked||o;for(let l=0;l<vr.length;l++)r[l]+=n[vr[l]];this.seed(t);let c=o?0:ft(this.tick-e,0,Ch);for(let l=this.tick-c;l<this.tick;l++){let h=this.history[l%Ch];h&&this.drive(h)}for(let l=0;l<vr.length;l++)r[l]-=n[vr[l]],l>2&&(r[l]=De(r[l]));(a||Math.hypot(r[0],r[1],r[2])>11||Math.abs(r[3])>.72)&&r.fill(0),this.parked=o,this.age=0,this.targetLead=o?0:Math.min(.24,c*ai+.028)}advance(t,e){if(this.age+=t,this.lead=ze(this.lead,this.targetLead||0,6,t),this.age>.32||this.parked)return;for(this.acc+=t;this.acc+1e-9>=ai;)this.history[this.tick++%Ch]=e,this.drive(e),this.acc-=ai;let i=this.error,n=this.sim.player,r=Math.sin(n.dir),o=-Math.cos(n.dir),a=(i[0]*r+i[2]*o)*(Math.exp(-t*4)-Math.exp(-t*10));for(let c=0;c<vr.length;c++)i[c]*=Math.exp(-t*(c<3?10:15));i[0]+=a*r,i[2]+=a*o}render(t){let e=this.sim.player,i=this.error,n=(e.flight?.recoil??e.v)*this.acc;t.x=e.x+i[0]+Math.sin(e.dir)*n,t.y=e.y+i[1]+(e.flight?.vy||0)*this.acc,t.z=e.z+i[2]-Math.cos(e.dir)*n,t.yaw=De(e.yaw+i[3]),t.dir=De(e.dir+i[4]);for(let r of K_)t[r]=e[r]}};var vo="x y z yaw dir v turn steer slip gear rpm gas brake wet pool hydro wake lastDepth kerb frontLift rearLift drift burn roll pitch rebound nitro boost draft shift off touch wrong blink s total lap position lever skid merge cut slipTime wallSide lineSpeed lineGas lineBrake runLane entered waterBias hiss lead".split(" "),od=["speed","drift","cuts","passes","contacts","nitro","air","jumps","misses"],rd=["wall","contact","recover","cut","lever","boost","shift","lap","finish","splash","takeoff","land","lipHit","sea","pass"],za="age vy grade bank speed distress direction spin".split(" "),V0="age s rate severity tilt side clean".split(" "),Ba="x y z yaw dir v slip side left right axle strength depth path s gx gz".split(" "),H0="x y z dir speed drop".split(" "),Ih=5,$_=vo.length+od.length+8+4+2+2+za.length+Ba.length,Va=32,ad=Va*8+($_*5+8)*4,cs=ad,Nh=()=>({gas:.11,stop:1,steer:0,drift:!1,nitro:!1}),Fa=(s,t,e)=>Number.isFinite(s)&&s>=t&&s<=e,Pi=(s,t)=>Number.isInteger(s)&&s>=0&&s<t,Li=s=>{if(!s)throw Error("Invalid online race data")};function G0(s,t=!1){return[s.gas||0,s.stop||0,s.steer||0,s.sensitivity??1,+!!s.nitro,+!!s.drift,+!!t]}function tA(s){return Li(Array.isArray(s)&&s.length===7&&s.every(Number.isFinite)),{gas:ft(s[0],0,1),stop:ft(s[1],0,1),steer:ft(s[2],-1,1),sensitivity:ft(s[3],.6,1.55),nitro:s[4]===1,drift:s[5]===1,reset:s[6]===1}}function W0(s,t,e,i,n,r,o=!1){Li(Pi(i,5)&&Pi(n,5)&&i!==n&&Pi(r,3)&&Pi(e,1e9)),s.reset(i,r,e);let a=s.grid,c=a.find(l=>l.spec.id===n);[a[1].spec,c.spec]=[c.spec,a[1].spec],s.player=a[t?0:1],s.selected=s.player.spec.id;for(let l=0;l<5;l++){let h=a[l];if(h.isPlayer=h===s.player,h.remoteDriver=l<2&&!h.isPlayer,h.name=h.isPlayer?"YOU":h.remoteDriver?"RIVAL":h.spec.driver,l>=2)continue;let u=l?2.75:-2.75,f=s.course.main.sample(-30,u);h.x=f.x,h.z=f.z,h.y=f.y,h.dir=h.yaw=f.yaw,h.total=-30,h.track=s.course.main.project(h.x,h.z,f.s),h.s=h.track.s,h.targetLane=h.waterLine=u}s.order.sort((l,h)=>h.total-l.total||l.idx-h.idx),s.order.forEach((l,h)=>l.position=h+1),o||s.launch(1)}function eA(s,t=s.frame){let e=new ArrayBuffer(ad),i=new Float64Array(e,0,Va),n=new Float32Array(e,Va*8),r=0,o=0;i[r++]=s.time,i[r++]=t+1;for(let l of s.grid){i[r++]=l.finish||0,i[r++]=l.lapStart;for(let g=0;g<3;g++)i[r++]=l.lapTimes[g]||0;n[o++]=l.track.path,n[o++]=l.track.s;for(let g of vo)n[o++]=Number(l[g])||0;for(let g of od)n[o++]=l.stats[g]||0;n.set(l.water,o),o+=8,n.set(l.trails,o),o+=4;let h=l.flight,u=l.landing;n[o++]=h?h.water?3:h.fall?2:1:u?4:0;let f=h||u,m=h?za:V0;if(f)for(let g=0;g<m.length;g++)n[o+g]=f[m[g]]||0;o+=za.length;let d=l.seaHit||l.strike,x=l.seaHit?H0:Ba;if(i[r++]=d?.time||0,n[o++]=l.seaHit?2:l.strike?1:0,d)for(let g=0;g<x.length;g++)n[o+g]=d[x[g]]||0;o+=Ba.length}let a=s.grid[1],c=a.flight;return n.set([a.revWait||0,a.stuck,a.splashDelay,a.wallCd,c?.origin||0,c?.edge||0,c?.recoil||0,c?.since||0],o),e}var Lh=class{constructor(t,e=!1){e&&(this.local=new Dh(t)),this.r=t,this.pose=t.grid.map(i=>vo.slice(0,Ih).map(n=>i[n])),this.velocity=t.grid.map(()=>new Float64Array(Ih)),this.clock=null,this.fresh=!1}receive(t){Li(t instanceof ArrayBuffer&&t.byteLength===ad);let e=this.r,i=new Float64Array(t,0,Va),n=new Float32Array(t,Va*8);Li(i.every(h=>Fa(h,0,1e6))&&n.every(h=>Fa(h,-1e6,1e6))&&i[0]>=e.time);let r=i[0]-e.time,o=0,a=0;e.time=i[o++],e.frame=Math.round(e.time/ai),this.ack=i[o++]-1,Li(Number.isInteger(this.ack));let c=new Set;for(let h of e.grid){h.finish=i[o++]||null,h.lapStart=i[o++],h.lapTimes.length=0;for(let E=0;E<3;E++){let b=i[o++];b&&h.lapTimes.push(b)}let u=n[a++],f=n[a++],m=e.course.roads[u];Li(Pi(u,e.course.roads.length)&&f>=-.01&&f<=m.L+.01);let d=this.pose[h.idx],x=this.velocity[h.idx],g=h.blink,p=r>.2||Math.hypot(d[0]-n[a],d[2]-n[a+2])>22;for(let E=0;E<vo.length;E++){let b=n[a++];if(E<Ih){let v=b-d[E],T=E<3?126:3.6;r>0&&(x[E]=ft((E<3?v:De(v))/r,-T,T)),d[E]=b}else h[vo[E]]=b}Li(Pi(h.position-1,5)&&Pi(h.lap-1,3)&&Pi(h.gear,9)&&(!h.finish||h.lapTimes.length===3)),Li(h.entered===0||h.entered===1),h.entered=!!h.entered,c.add(h.position);for(let E of od)h.stats[E]=n[a++];for(let E=0;E<8;E++)h.water[E]=n[a++];for(let E=0;E<4;E++)h.trails[E]=n[a++];let y=n[a++];Li(Pi(y,5));let A=y>0&&y<4;h.flight=A?h.flight||{}:null,h.landing=y===4?h.landing||{}:null;let _=h.flight||h.landing,M=A?za:V0;if(_)for(let E=0;E<M.length;E++)_[M[E]]=n[a+E];A&&(h.flight.water=y===3,h.flight.fall=y>=2,h.flight.water&&x.fill(0)),a+=za.length;let w=i[o++],S=n[a++];if(Li(Pi(S,3)&&w<=e.time+1e-4),S!==1&&(h.strike=null),S!==2&&(h.seaHit=null),S){let E=S===2?"seaHit":"strike",b=S===2?H0:Ba;if(h[E]?.time!==w){let v=h[E]={time:w};for(let T=0;T<b.length;T++)v[b[T]]=n[a+T];S===1&&Li(Pi(v.path,e.course.roads.length)&&Pi(v.axle,2)&&Fa(v.strength,0,1)&&Fa(v.depth,0,1))}}a+=Ba.length,h.track=m.project(d[0],d[2],f),(p||h.blink>g+.25)&&(x.fill(0),h.isPlayer&&(this.snap=!0))}let l=e.grid[1];if(l.revWait=n[a++],l.stuck=n[a++],l.splashDelay=n[a++],l.wallCd=n[a++],l.flight&&Object.assign(l.flight,{origin:n[a],edge:n[a+1],recoil:n[a+2]||void 0,since:n[a+3]}),Li(c.size===5),this.fresh=!0,e.order.sort((h,u)=>h.position-u.position),e.winOrder=e.order.filter(h=>h.finish),!e.complete&&e.player.finish){let h=e.player;e.complete=!0,e.result=Object.freeze({time:h.finish,position:h.position,laps:Object.freeze([...h.lapTimes]),stats:Object.freeze({...h.stats})})}}interpolate(t,e){let i=this.r.time;this.clock===null||i-this.clock>.2?this.clock=i:(this.clock+=t,this.fresh&&(this.clock+=ft((i-.028-this.clock)*.065,-t*.09,t*.09)));let n=this.local,r=this.r.player;n&&e&&!r.finish&&(this.fresh&&n.rebase(this.pose[r.idx],this.ack,this.snap),n.advance(t,e)),this.fresh=!1,this.clock=ft(this.clock,i-.085,i+.06);let o=this.clock-i+(n?.lead||0);for(let a of this.r.grid){if(a===r&&n&&e&&!a.finish&&!n.parked){n.render(a);continue}let c=this.pose[a.idx],l=this.velocity[a.idx],h=a.touch>0||a.blink>0?Math.min(.02,o):o;for(let u=0;u<Ih;u++){let f=c[u]+h*l[u];a[vo[u]]=u<3?f:De(f)}}}events(t){Li(Array.isArray(t)&&t.length<=128);for(let e of t){Li(Array.isArray(e)&&e.length===12&&e.every(A=>Fa(A,-1e6,1e6)));let[i,n,r,o,a,c,l,h,u,f,m,d]=e,x=rd[i],g=this.r,p=g.grid[n];Li(Pi(i,rd.length)&&Pi(n,5)&&(r===-1||Pi(r,5))&&(x!=="contact"||r!==-1));let y={type:x,car:p,other:g.grid[r],strength:o,side:a,lap:c,split:l,time:h,rank:u,station:f,speed:m,air:d};x==="splash"&&Object.assign(y,p.strike||{slip:p.slip,v:p.v,depth:p.pool}),x==="sea"&&p.seaHit&&Object.assign(y,p.seaHit),x==="cut"&&(y.name=g.course.roads[p.track.path]?.name||"Shortcut"),x==="recover"&&p.isPlayer&&(this.snap=!0),g.events.push(y)}}},Ph=class{constructor(t,e){this.r=t,this.send=e,this.remote={},this.acc=0,this.reset=!1,this.lastPass=-1/0,this.queue=[],this.ack=0,this.lastTick=-1,this.nextAt=0;let i=t.computer,n=t.drive,r=t.grid[1];t.computer=(o,a,...c)=>o===r&&!o.finish?Rh(this.remote,t.time-ai):i.call(t,o,a,...c),t.drive=(o,a,c)=>{if(o!==r||o.finish)return n.call(t,o,a,c);o.isPlayer=!0;try{return n.call(t,o,a,c)}finally{o.isPlayer=!1}},this.restore=()=>{t.computer=i,t.drive=n}}input(t,e=this.r.frame){let i=tA(t),n=this.r.frame;if(Li(Pi(e,99e4)),e<this.lastTick)return;this.reset||=i.reset;let r=this.queue;if(i.gas===.11&&i.stop===1&&!i.steer||n===0||this.lastTick<0)r.length=0,this.nextAt=n;else{let a=r[r.length-1],c=a?.cmd;if(c&&c.gas===i.gas&&c.stop===i.stop&&c.steer===i.steer&&c.drift===i.drift&&c.nitro===i.nitro&&c.sensitivity===i.sensitivity){a.tick=this.lastTick=e;return}r.length>=4&&r.shift(),this.nextAt=ft(this.nextAt+(e-this.lastTick),n+r.length,n+3);let l=this.nextAt;for(let h=r.length-1;h>=0;h--)l=r[h].at=Math.min(r[h].at,l-1)}r.push({at:this.nextAt,tick:e,cmd:i}),this.lastTick=e}park(){this.remote=Nh(),this.reset=!1,this.queue.length=0,this.ack=-1,this.lastTick=-1}advance(t,e){let i=this.r,n=i.grid[1];this.reset&&!n.finish&&!n.blink&&i.resetCar(n),this.reset=!1,this.acc+=t;let r=i.frame;for(;this.acc+1e-9>=ai;){for(;this.queue.length&&this.queue[0].at<=i.frame;){let a=this.queue.shift();this.remote=a.cmd,this.ack=a.tick}let o=n.position;i.tick(Rh(e,i.time)),this.acc-=ai,this.ack>=0&&this.ack++,n.position<o&&i.time>1&&!n.finish&&(n.stats.passes+=o-n.position,i.time-this.lastPass>1.4&&(i.signal("pass",n,{rank:n.position}),this.lastPass=i.time))}if(this.pacer?this.pacer.due(i.frame,i.events.length):i.events.length||Math.floor(r/4)!==Math.floor(i.frame/4)){this.send(eA(i,this.ack));let o=[];for(let a of i.events){let c=rd.indexOf(a.type);c!==-1&&o.push([c,a.car.idx,a.other?.idx??-1,a.strength||0,a.side||0,a.lap||0,a.split||0,a.time,a.rank||0,a.station||0,a.speed||0,a.air||0])}o.length&&this.send(["events",o])}}};var Uh=cs/4,iA=Math.ceil(Uh/8),_r=3+iA;function q0(s){if(!(s instanceof ArrayBuffer)||s.byteLength!==cs)throw Error("Invalid race frame");let t=new Uint32Array(s),e=new ArrayBuffer(cs),i=new Uint8Array(e,0,_r),n=new Uint32Array(e,_r);i.set([66,87,1]);let r=0;for(let o=0;o<Uh;o++){let a=t[o];if(a){if(r+1>=n.length)return s;i[3+(o>>3)]|=1<<(o&7),n[r++]=a}}return e.slice(0,_r+r*4)}function X0(s){if(!(s instanceof ArrayBuffer))throw Error("Invalid race frame");if(s.byteLength===cs)return s;if(s.byteLength<_r||s.byteLength>cs||s.byteLength%4)throw Error("Bad packet size");let t=new Uint8Array(s,0,_r);if(t[0]!==66||t[1]!==87||t[2]!==1||t[_r-1]>>6)throw Error("Bad race header");let e=new Uint32Array(s,_r),i=new Uint32Array(Uh),n=0;for(let r=0;r<Uh;r++)t[3+(r>>3)]&1<<(r&7)&&(i[r]=e[n++]);if(n!==e.length)throw Error("Incomplete race update");return i.buffer}var kh=class{constructor(){this.received=0,this.last=-100}confirm(t,e){Number.isSafeInteger(t)&&t>this.received&&t<=e&&(this.received=t)}due(t,e){let i=t-this.received,n=i>90?16:i>55?10:i>30?7:5;return!e&&t-this.last<n?!1:(this.last=t,!0)}};var ld=new Map;function nA(s,t){let e=s.renderer,i=new As,n=new qe(15,2.25,.1,32),r=s.fleet[t].near.clone(!0);r.visible=!0,i.add(r),i.environment=s.scene.environment,i.environmentIntensity=.63,i.environmentRotation.y=-.65;let o=new Dn(16774372,2.15),a=new Dn(9822207,2.5);o.position.set(4,7,-5),a.position.set(-3,4,4),i.add(o,a,new $n(14872575,11910091,.62)),n.position.set(-7.74,2.96,-5.44),n.lookAt(0,.64,0);let c=540,l=240,h=document.createElement("canvas");h.width=c,h.height=l;let u=new Ci(c,l,{colorSpace:si,samples:2}),f=e.getRenderTarget(),m=e.getClearColor(new Zt),d=e.getClearAlpha();try{e.setRenderTarget(u),e.setClearColor(0,0),e.render(i,n);let x=new Uint8Array(c*l*4);e.readRenderTargetPixels(u,0,0,c,l,x);let g=h.getContext("2d"),p=g.createImageData(c,l);for(let y=0;y<l;y++)p.data.set(x.subarray(y*c*4,(y+1)*c*4),(l-1-y)*c*4);return g.putImageData(p,0,0),h}finally{e.setRenderTarget(f),e.setClearColor(m,d),u.dispose(),r.traverse(x=>{x.isInstancedMesh&&x.dispose()})}}function Y0(s,t,e){let i=t.querySelector("canvas");if(i.dataset.car!==String(e.id)){t.querySelector("small").textContent=e.hp+" HP  /  "+e.drive;try{ld.has(e.id)||ld.set(e.id,nA(s,e.id));let n=i.getContext("2d");n.clearRect(0,0,i.width,i.height),n.drawImage(ld.get(e.id),0,0),i.dataset.car=e.id,i.hidden=!1,matchMedia("(prefers-reduced-motion: reduce)").matches||i.animate([{opacity:.45,transform:"translateX(5%)"},{opacity:1,transform:"none"}],{duration:190,easing:"ease-out"})}catch(n){i.hidden=!0,console.warn("Car preview unavailable",n)}}}var Qe=s=>document.getElementById(s),mn=(s,t)=>{Qe(s).textContent=t},Fh=(s,t)=>document.querySelector(s+' [data-act="'+t+'"]'),Oh=s=>Number.isInteger(s)&&s>=0&&s<pi.length,cd=s=>s.slice(0,5)+"-"+s.slice(5),_o=(s,t,e)=>Fh(s,t).querySelector("span").textContent=e,Zi=()=>performance.now(),zh=class{constructor(t){this.g=t,this.active=!1;let e=t.act.bind(t);t.act=(n,r)=>{if(!this.action(n))return e(n,r)},Qe("room-code").addEventListener("click",n=>n.target.select()),Qe("room-input").addEventListener("input",()=>mn("online-status",""));let i=()=>{if(!location.hash.startsWith("#race=")||this.room)return;let n=Th(location.hash);if(!(!n||t.state.phase!=="grid")){Qe("room-input").value=cd(n),this.menu("Invite received. Choose Join to connect.");try{history.replaceState(null,"",location.pathname+location.search)}catch{}}};queueMicrotask(i),window.addEventListener("hashchange",i),window.addEventListener("pagehide",()=>{this.room&&(this.leave(),t.state.modal==="online"&&t.modal(""))}),document.addEventListener("visibilitychange",()=>{this.active&&(document.hidden&&!this.host&&this.controls(Nh(),!0),document.hidden||(t.state.snap=!0,this.sent=-1/0))})}menu(t=""){this.g.modal("online"),this.panel("choice"),mn("online-status",t)}panel(t){for(let e of["choice","search","pair"])Qe("online-"+e).hidden=e!==t;Qe("share-room").hidden=!0,Qe("panel").scrollTop=0,this.g.input?.device==="pad"&&queueMicrotask(()=>{this.g.state.modal==="online"&&this.defaultButton()?.focus({preventScroll:!0})})}defaultButton(){return this.hello?this.meReady?Fh("#online-pair","cancel-match"):Qe("online-ready"):this.room?Fh("#online-search","cancel-match"):Fh("#online-choice",Th(Qe("room-input").value)?"join":"quick")}accept(){if(this.hello){this.ready();return}this.room||this.defaultButton()?.focus()}action(t){let e=this.g,i=e.state;return t==="online"&&i.phase==="grid"&&!i.modal?(e.audio.ui(),this.menu(),!0):i.modal==="online"?t==="back"?(this.leave(),e.modal(""),!0):t==="cancel-match"?(this.leave(),this.menu(),!0):t==="copy"?(this.copy(),!0):t==="ready"?(this.ready(),!0):t==="duel-prev"||t==="duel-next"?(this.pick(t==="duel-next"?1:-1),!0):["host","quick","join"].includes(t)?(this.connect(t),!0):!["sound","full"].includes(t):this.active?t==="grid"||t==="back"&&i.phase==="finish"&&!i.modal?(this.leave(),!0):t==="again"?(i.phase==="finish"&&!this.wants&&(this.wants=!0,this.send(["again"]),this.rematch()),!0):t==="reset"&&this.startAt?!0:t==="reset"&&!this.host?(e.racing&&!e.race.player.blink&&(this.recover=!0),!0):t==="ghost"||t==="difficulty"||t==="start":!1}async copy(){let t=this.room;if(!t||t.mode!=="host")return;let e=/^https?:$/.test(location.protocol),i=e?location.origin+location.pathname+"#race="+t.id:cd(t.id);try{await navigator.clipboard.writeText(i),this.room===t&&mn("online-status",e?"Invite link copied.":"Room code copied.")}catch{if(this.room!==t)return;Qe("room-code").select(),mn("online-status","Select and copy the room code above.")}}connect(t){if(this.room)return;let e=t==="join"?Th(Qe("room-input").value):yr();if(!e){mn("online-status","Enter a 10-character room code or paste an invite link."),Qe("room-input").focus();return}if(!navigator.onLine){mn("online-status","You\u2019re offline. Reconnect or return to the grid for a solo race.");return}this.panel("search"),this.meReady=this.otherReady=this.pendingCar=!1;let i=t!=="quick"?Eh:Sh,n=this.room=new i(t,e,(r,o)=>{if(this.room===n){if(this.hello){this.active||this.lobby(),n.reconnecting||(this.sent=-1/0,this.probe());return}mn("online-status",r),t==="host"&&o&&(Qe("room-code").value=cd(e),Qe("share-room").hidden=!1,mn("copy-label",location.protocol==="file:"?"Copy room code":"Copy invite link"))}},(r,o)=>this.pair(r,o),r=>{this.room===n&&this.leave(r)});n.open()}send(t){let e=this.ch;if(!(!e||e.readyState!=="open")){if(e.bufferedAmount>262144){this.failLater("Connection too slow. Try another network.");return}try{e.send(t instanceof ArrayBuffer?t:JSON.stringify(t))}catch{this.failLater("The connection was lost.")}}}failLater(t){let e=this.room;e&&queueMicrotask(()=>{this.room===e&&this.leave(t)})}pair(t,e){this.host=t,this.ch=e,this.last=Zi(),this.lastInput=Zi(),this.hello=!1,this.mine=this.g.p.id,this.level=this.g.p.level,this.opened=this.window=Zi(),this.count=0,this.samples=[],this.skew=null,this.rtt=0,this.beat=setInterval(()=>{Zi()-this.last>24e3?this.leave("The other driver stopped responding."):!this.hello&&Zi()-this.opened>1e4?this.leave("Incompatible version. Update both games."):this.probe()},2500),e.onmessage=({data:i})=>{if(e!==this.ch)return;let n=Zi();if(n-this.window>1e3&&(this.window=n,this.count=0),++this.count>280)return this.leave("Unexpected connection traffic.");this.last=n;try{if(i instanceof ArrayBuffer){if(!this.active||t)throw Error();this.remote.receive(this.sparse?X0(i):i),this.lastFrame=n;return}if(typeof i!="string"||i.length>8192)throw Error();let r=JSON.parse(i);if(!Array.isArray(r))throw Error();this.message(r)}catch{this.leave("Incompatible race data. Use the same build on both devices.")}},this.send(["hello",this.mine,this.level,cs,yo,this.room.sparse?1:0]),this.probe()}probe(){this.send(["ping",Zi()])}message([t,e,i,n,r,o]){if(t==="ping"){if(!Number.isFinite(e))return;let a=Zi();if(i===void 0){this.send(["ping",e,a]);return}if(!Number.isFinite(i)||e>a||a-e>4e3)return;this.samples.push({rtt:a-e,offset:i-(e+a)*.5}),this.samples.length>6&&this.samples.shift();let c=this.samples.reduce((l,h)=>l.rtt<h.rtt?l:h);this.skew=c.offset,this.rtt=c.rtt;return}if(t==="hello"){if(this.hello||!Oh(e)||!Number.isInteger(i)||!An[i]||n!==cs||r!==yo)throw Error();this.sparse=!!this.room.sparse&&o===1,this.hello=!0,this.first=this.host?this.mine:e,this.second=this.host?e:this.mine,this.conflict=this.second===this.first,this.conflict&&(this.second=(this.first+1)%pi.length),this.level=this.room.mode==="quick"?1:this.host?this.level:i,this.panel("pair"),this.lobby(),this.probe();return}if(!this.hello)throw Error();if(t==="pick"&&!this.active&&this.host&&!this.otherReady&&Oh(e)){this.first!==e&&(this.second=e),this.send(["cars",this.first,this.second,!0]),this.lobby();return}if(t==="cars"&&!this.active&&!this.host&&Oh(e)&&Oh(i)&&e!==i){if(this.meReady&&i!==this.second)throw Error();this.first=e,this.second=i,n===!0&&(this.pendingCar=!1,this.conflict=!1),this.lobby();return}if(t==="ready"&&!this.active){this.otherReady=!0,this.lobby(),this.tryStart();return}if(t==="go"&&!this.host&&this.meReady&&this.otherReady&&!this.active){this.begin(e,i,n);return}if(!this.active)throw Error();if(t==="input"&&this.host){n===this.g.race.seed&&(this.engine.input(e,i),this.lastInput=Zi(),this.engine.pacer?.confirm(r,this.g.race.frame));return}if(t==="events"&&!this.host){this.remote.events(e);return}if(t==="again"){this.theyWant=!0,this.rematch();return}if(t==="next"&&this.wants&&this.theyWant&&!this.host&&this.g.state.phase==="finish"){this.begin(e,i,n);return}throw Error()}pick(t){if(!this.hello||this.active||this.meReady||this.pendingCar)return;let e=this.host?this.second:this.first,i=this.host?this.first:this.second;do i=(i+t+pi.length)%pi.length;while(i===e);this.host?(this.first=i,this.send(["cars",this.first,this.second,!1])):(this.pendingCar=!0,this.send(["pick",i])),this.g.audio.ui("choose"),this.lobby()}lobby(){for(let r of[!0,!1]){let o=pi[r===this.host?this.first:this.second],a=Qe(r?"duel-you":"duel-rival");a.querySelector("b").textContent=o.name+" "+o.badge,a.style.setProperty("--tint",o.hud),Y0(this.g.view,a,o),a.querySelector("em").textContent=(r?this.meReady:this.otherReady)?"Ready":"\u2026"}let t=this.room.mode!=="quick",e=t&&this.host,i=this.meReady||this.pendingCar||this.room.reconnecting;for(let r of document.querySelectorAll("#duel-you button"))r.disabled=!!i;Qe("online-ready").disabled=!!i||e&&!this.otherReady,_o("#online-pair","ready",e?"Start race":this.meReady?"Ready":"Ready to race"),document.querySelector("#duel-you span").textContent=e?"Host":"You",document.querySelector("#duel-rival span").textContent=t&&!this.host?"Host":"Rival";let n=this.room.reconnecting?"Reconnecting\u2026":e?this.otherReady?"Your friend is ready. Start the race.":"Waiting for your friend to get ready\u2026":this.meReady?t?"Ready. Waiting for the host to start\u2026":"Waiting for the other driver\u2026":!this.host&&this.conflict?"Same car selected. Pick another or keep the "+pi[this.second].name+".":t?"Choose a car and get ready. The host starts.":"Both drivers must be ready.";mn("online-status",An[this.level]+"  /  "+n)}ready(){!this.hello||this.meReady||this.pendingCar||this.room.reconnecting||this.host&&this.room.mode!=="quick"&&!this.otherReady||(this.meReady=!0,this.send(["ready"]),this.lobby(),this.tryStart())}tryStart(){this.host&&this.meReady&&this.otherReady&&this.launch("go")}launch(t){let e=Math.floor(Math.random()*1e8),i=this.room.mode==="quick"?0:Zi()+3e3+Math.min(950,Math.max(240,this.rtt*.7+90));this.send([t,e,i,this.skew===null?null:i+this.skew]),this.begin(e,i)}begin(t,e,i){let n=this.g,r=n.race,o=n.state;this.engine?.restore(),this.active||(this.oldAdvance=n.advance,this.oldModal=n.modal,n.advance=(h,u)=>this.advance(h,u),n.modal=h=>{this.oldModal.call(n,h),o.paused=!1}),this.active=!0,this.theyWant=this.wants=this.recover=!1,this.lastFrame=this.lastInput=Zi(),this.sent=-1/0,this.lastPacket=null;let a=Zi(),c=this.room.mode!=="quick",l=this.host?e:i??(this.skew===null?a+3e3:e-this.skew);this.startAt=c&&Number.isFinite(l)?Math.max(a,Math.min(a+4050,l)):0,this.fadeAt=0,this.light=null,W0(r,this.host,t,this.first,this.second,this.level,c),this.host?(this.engine=new Ph(r,h=>this.send(this.sparse&&h instanceof ArrayBuffer?q0(h):h)),this.sparse&&(this.engine.pacer=new kh)):this.remote=new Lh(r,!0),n.view.reset(),n.audio.reset(r),n.ui.reset(),n.acc=0,n.input.clear(),n.ui.game.classList.add("duel"),Qe("online-live").hidden=!1,n.ui.bindings(),n.ui.rows[this.host?1:0].classList.add("remote"),document.querySelector("#pause h2").textContent="Online",_o("#result","again","Rematch"),_o("#pause","grid","Leave race"),o.rollTime=o.resultTime=0,n.phase("race"),o.ghost=0,n.ui.personal=1/0,n.ui.update(o,0),c?this.lights(a):(n.audio.green(),n.ui.toast("Online  /  "+An[this.level]+"  /  "+r.player.spec.name,1900))}lights(t){let e=this.g,i=Qe("duel-lights"),n=Math.min(3,Math.max(0,Math.ceil((this.startAt-t)/1e3)));if(n!==this.light){if(this.light=n,i.hidden=!1,i.dataset.step=n,mn("duel-count",n||"GO"),n){e.audio.armed&&(e.audio.tell(n,!0),e.audio.beep(690,640,.19,.14));return}e.race.launch(1),this.remote?.local.seed(),this.fadeAt=t+780,this.startAt=0,this.lastFrame=this.lastInput=t,e.audio.green()}}controls(t,e=!1){let i=Zi(),n=G0(t,this.recover),r=this.lastPacket,o=!r||n.some((c,l)=>c!==r[l]),a=!r||n.some((c,l)=>Math.sign(c)!==Math.sign(r[l]));(e||this.recover||a||i-this.sent>=40||o&&i-this.sent>=10)&&(this.send(["input",n,this.remote.local.tick,this.g.race.seed,this.g.race.frame]),this.sent=i,this.recover=!1,this.lastPacket=n)}advance(t,e){let i=this.g,n=i.race,r=i.state,o=Zi(),a=r.modal||!i.focused?Nh():e;if(this.startAt&&!this.room.reconnecting){let h=(o-this.startAt)*.001;if(this.lights(o),this.startAt){this.host||this.controls(a);return}t=Math.min(.105,Math.max(0,h))}this.fadeAt&&o>=this.fadeAt&&(Qe("duel-lights").hidden=!0,this.fadeAt=0);let c=o-(this.host?this.lastInput:this.lastFrame);if(c>2e4){this.failLater("The race stopped responding. Try another connection.");return}let l=this.room.reconnecting||c>1100;if(l!==this.waiting&&(this.waiting=l,Qe("connection-status").hidden=!l,l?mn("connection-status",this.room.reconnecting?"Reconnecting\u2026":this.host?"Rival connection interrupted":"Waiting for host\u2026"):this.host||(r.snap=!0)),this.room.reconnecting){this.host?this.engine.park():this.remote.local.pause();return}if(this.host?(c>320&&this.engine.park(),this.engine.advance(t,a)):(this.controls(a),n.player.lookingBack=!!a.back,this.remote.interpolate(t,a),this.remote.snap&&(r.snap=!0,this.remote.snap=!1)),i.dispatch(),i.racing){if(r.back=a.back,n.complete){i.phase("roll"),r.rollTime=0,i.ui.finish(!1,1/0),mn("final-mode","Online  /  "+An[this.level]);return}i.ui.update(r,t);return}if(r.rollTime+=t,i.ui.margin(),r.phase==="roll"&&r.rollTime>=6.4&&i.results(),r.phase==="finish"){let h=r.resultTime;r.resultTime+=t,Math.floor(h*6)!==Math.floor(r.resultTime*6)&&i.ui.classify()}}rematch(){this.wants&&this.theyWant&&this.host&&this.g.state.phase==="finish"?this.launch("next"):_o("#result","again",this.wants?"Waiting\u2026":"Accept rematch")}leave(t=""){clearInterval(this.beat),this.ch=null,this.startAt=this.fadeAt=0,Qe("duel-lights").hidden=!0,this.waiting=!1,Qe("connection-status").hidden=!0,this.room?.close(),this.room=null,this.hello=!1;let e=this.g;this.active&&(this.active=!1,this.engine?.restore(),this.engine=this.remote=null,e.advance=this.oldAdvance,e.modal=this.oldModal,e.state.ghost=e.p.ghost,e.ui.game.classList.remove("duel"),Qe("online-live").hidden=!0,document.querySelector("#pause h2").textContent="Paused",_o("#result","again","Race again"),_o("#pause","grid","Return to grid"),e.input.clear(),e.showGrid(),e.ui.settings()),t&&this.menu(t)}};var _e=s=>document.getElementById(s),Z0="breakwater.1.controls",Mo=[["gas","Accelerate","KeyW","ArrowUp",7],["stop","Brake / reverse","KeyS","ArrowDown",6],["left","Steer left","KeyA","ArrowLeft",14],["right","Steer right","KeyD","ArrowRight",15],["drift","Handbrake / drift","Space",null,0],["nitro","Nitro","ShiftLeft","ShiftRight",2],["camera","Camera","KeyC",null,3],["back","Look back","KeyQ",null,1],["reset","Recover car","KeyR",null,4],["pause","Pause","KeyP",null,9],["sound","Mute","KeyM",null,null],["full","Full screen","KeyF",null,null],["skip","Skip to results","Enter",null,8]],sA=["A","B","X","Y","LB","RB","LT","RT","View","Start","LS","RS","D-pad \u2191","D-pad \u2193","D-pad \u2190","D-pad \u2192","Home"],j0={ArrowLeft:"\u2190",ArrowRight:"\u2192",ArrowUp:"\u2191",ArrowDown:"\u2193",ShiftLeft:"L Shift",ShiftRight:"R Shift",Equal:"=",Minus:"\u2212",BracketLeft:"[",BracketRight:"]",Semicolon:";",Comma:",",Period:".",Slash:"/",Backquote:"`",Quote:"'",Backslash:"\\",CapsLock:"Caps lock",Backspace:"Backspace",PageDown:"PgDn",PageUp:"PgUp"},rA={left:"\u2039",right:"\u203A",drift:"Drift",gas:"Throttle",stop:"Brake",nitro:"\u26A1",camera:"Camera",pause:"\u2161",reset:"Recover"},hd=s=>typeof s=="string"&&(/^Key[A-Z]$|^Digit[0-9]$|^Numpad(\d|Add|Subtract|Decimal|Multiply|Divide|Enter)$|^F([1-9]|1[0-2])$/.test(s)||Object.hasOwn(j0,s)||["Space","Enter","Home","End","Insert","Delete","IntlBackslash","IntlRo","IntlYen"].includes(s)),Ao=s=>s?j0[s]||s.replace(/^(Key|Digit)/,"").replace("Numpad","Num "):"\uFF0B",Ha=s=>s==null?"\uFF0B":sA[s]||"Button "+(s+1),Q0=s=>Mo.find(t=>t[0]===s)[1],J0=()=>({keys:Object.fromEntries(Mo.map(([s,,t,e])=>[s,[t,e]])),pad:Object.fromEntries(Mo.map(([s,,,,t])=>[s,t])),toggleGas:!1,sensitivity:100,dead:12.2,size:100,inset:3,lift:4}),ud={sensitivity:[60,155,5,"Steering response"],dead:[0,35,.1,"Stick dead zone"],size:[85,125,5,"Button size"],inset:[1,10,1,"Side inset"],lift:[1,12,1,"Height above edge"]};function K0(){let s=J0();try{let t=JSON.parse(localStorage.getItem(Z0));if(!t||typeof t!="object")return s;s.toggleGas=t.toggleGas===!0;for(let[e,[i,n]]of Object.entries(ud))Number.isFinite(t[e])&&(s[e]=ft(t[e],i,n));for(let e of["keys","pad"]){let i=new Set,n={},r=!0;for(let[o]of Mo){let a=t[e]?.[o];if(e==="keys"&&(!Array.isArray(a)||a.length!==2||!hd(a[0]))){r=!1;break}for(let c of e==="keys"?a:[a])if(c!==null){if(i.has(c)||(e==="keys"?!hd(c):!Number.isInteger(c)||c<0||c>63)){r=!1;break}i.add(c)}n[o]=a}r&&(s[e]=n)}}catch{}return s}function fd(s,t,e,i=!1){if(t==="touch")return rA[e]||"";if(t==="pad"){if(e==="left"||e==="right"){let r="Stick "+(e==="left"?"\u2190":"\u2192");return i&&s.pad[e]!=null&&s.pad[e]!==(e==="left"?14:15)?r+" / "+Ha(s.pad[e]):r}if(s.pad[e]!=null)return Ha(s.pad[e])}let n=s.keys[e];return e==="nitro"&&n[0]==="ShiftLeft"&&n[1]==="ShiftRight"?"Shift":i?n.filter(Boolean).map(Ao).join(" / "):Ao(n[0])}var Bh=class{constructor(t){this.input=t,_e("controls").addEventListener("click",e=>{let i=e.target.closest("button");if(i){if(i.dataset.tab){this.tab=i.dataset.tab,this.render();return}if(i.dataset.bind){this.capture(i.dataset.bind,Number(i.dataset.slot));return}switch(i.id){case"gas-mode":this.draft.toggleGas=!this.draft.toggleGas,this.throttleNote();break;case"restore":this.draft=J0(),this.render(),this.notice("Defaults ready. Apply to save.");break;case"bind-cancel":this.dismiss();break;case"bind-clear":this.assign(null);break;case"bind-swap":this.commit(this.conflict);break;case"apply-controls":{t.config=this.draft;let n=!0;try{localStorage.setItem(Z0,JSON.stringify(t.config))}catch{n=!1}t.refresh(),t.game.act("back"),t.game.ui.toast(n?"Controls saved":"Applied for this session");break}}}}),_e("tuning").addEventListener("input",e=>{let i=e.target.name;Object.hasOwn(ud,i)&&(this.draft[i]=+e.target.value,_e("out-"+i).textContent=e.target.value+"%",this.preview())})}open(){this.draft=structuredClone(this.input.config),this.tab=this.input.device,this.render(),this.connection()}close(){this.dismiss(!1),this.draft=null,this.input.layout(this.input.config)}notice(t){_e("control-note").textContent=t}connection(){_e("pad-state").textContent=this.input.pad?"Connected":this.input.padUnavailable||!navigator.getGamepads?"Controller access unavailable. Use keyboard or touch.":"Connect a controller and press a button",!this.input.pad&&this.waiting&&this.tab==="pad"&&this.dismiss()}throttleNote(){let t=this.draft,e=t.toggleGas,i=fd(t,"keys","gas",!0),n=_e("gas-mode");n.querySelector("b").textContent=e?"Tap to toggle":"Hold",n.setAttribute("aria-pressed",e);let r=t.keys.stop[1]&&[t.keys.gas[0],t.keys.stop[1],t.keys.left[0],t.keys.right[0]].map(Ao);this.notice(e?"Tap "+i+" once to accelerate. Hold brake and steer, then release brake to speed up. Tap again to coast or reverse. Pausing releases the throttle.":"Select a key to change it. Esc always goes back or pauses. If your keyboard misses a third key, try "+(r?r[0]+" + "+r[1]+" + "+r[2]+" or "+r[3]+", or switch to Tap to toggle.":"Tap to toggle."))}render(){let t=this.tab==="keys",e=this.tab==="touch",i=this.draft;for(let r of document.querySelectorAll("[data-tab]"))r.setAttribute("aria-pressed",r.dataset.tab===this.tab);_e("pad-state").hidden=this.tab!=="pad",_e("bindings").hidden=e,_e("touch-preview").hidden=!e,_e("bindings").innerHTML=e?"":'<div class="bind-head"><span>Action</span><span>'+(t?"Primary":"Button")+"</span>"+(t?"<span>Alternate</span>":"")+"</div>"+Mo.map(([r,o])=>{let a=(c,l)=>'<button data-bind="'+r+'" data-slot="'+c+'" aria-label="'+o+", "+(t?c?"alternate":"primary":"gamepad")+" "+l+'">'+l+"</button>";return"<div><span>"+o+"</span>"+(t?i.keys[r].map((c,l)=>a(l,Ao(c))).join(""):a(0,Ha(i.pad[r])))+"</div>"}).join(""),_e("bindings").classList.toggle("pad-bind",!t);let n=e?["size","inset","lift","sensitivity"]:t?["sensitivity"]:["sensitivity","dead"];_e("tuning").innerHTML=n.map(r=>{let[o,a,c,l]=ud[r];return'<label class="row">'+l+'<input type="range" name="'+r+'" min="'+o+'" max="'+a+'" step="'+c+'" value="'+i[r]+'"><b id="out-'+r+'">'+i[r]+"%</b></label>"}).join(""),t?(_e("tuning").insertAdjacentHTML("afterbegin",'<button type="button" class="row" id="gas-mode"><span>Keyboard throttle</span><b></b></button>'),this.throttleNote()):this.notice(e?"Use the left arrows to steer and the right pedals to drive. Tap Drift while turning. The lightning bolt activates nitro.":"The left stick always steers. Triggers keep analog pressure. Use the D-pad to navigate menus, A to select and B to go back."),_e("control-scroll").scrollTop=0,this.preview()}preview(){let t=this.draft;this.input.layout(t);let e=_e("touch-preview");e.style.setProperty("--sz",t.size*.01),e.style.setProperty("--side",t.inset+"%"),e.style.setProperty("--lift",t.lift+"%")}capture(t,e){this.waiting={id:t,slot:e},this.conflict=null;let i=this.tab==="keys";_e("bind-question").textContent=Q0(t),_e("bind-message").textContent=i?"Press a key. Esc cancels.":"Press a controller button.",_e("bind-clear").hidden=i?!e:!1,_e("bind-swap").hidden=!0,_e("bind-dialog").hidden=!1,_e("control-body").inert=!0,_e("bind-cancel").focus({preventScroll:!0})}dismiss(t=!0){let e=this.waiting;this.waiting=this.conflict=null,_e("bind-dialog").hidden=!0,_e("control-body").inert=!1,e&&t&&document.querySelector('[data-bind="'+e.id+'"][data-slot="'+e.slot+'"]')?.focus({preventScroll:!0})}key(t){if(t==="Escape"){this.dismiss();return}if(this.conflict){(t==="Enter"||t==="Space")&&(document.activeElement===_e("bind-cancel")?this.dismiss():this.commit(this.conflict));return}if((t==="Enter"||t==="Space")&&document.activeElement===_e("bind-clear")&&!_e("bind-clear").hidden){this.assign(null);return}if(this.tab==="keys"){if(!hd(t)){_e("bind-message").textContent="That key is reserved. Choose another.";return}this.assign(t)}}button(t){this.conflict?(t===0&&this.commit(this.conflict),t===1&&this.dismiss()):this.tab==="pad"?this.assign(t):t===1&&this.dismiss()}assign(t){let{id:e,slot:i}=this.waiting,n=this.tab==="keys",r=this.draft[this.tab],o=(a,c)=>n?r[a][c]:r[a];if(o(e,i)===t){this.dismiss();return}if(t!==null)for(let[a]of Mo)for(let c=0;c<(n?2:1);c++){if(o(a,c)!==t)continue;let l=o(e,i)??(n&&a!==e&&!c&&!r[a][1]?r[e][0]:null);this.conflict={code:t,other:a,index:c};let h=n?Ao(t):Ha(t),u=l==null?"":" with "+(n?Ao(l):Ha(l));_e("bind-message").textContent=h+" is assigned to "+Q0(a)+". Swap"+u+"?",_e("bind-clear").hidden=!0,_e("bind-swap").hidden=!1,_e("bind-swap").focus();return}this.commit({code:t})}commit({code:t,other:e,index:i}){let{id:n,slot:r}=this.waiting,o=this.tab==="keys",a=this.draft[this.tab];o?(e&&e!==n&&r===1&&!a[n][1]&&!i&&!a[e][1]&&(r=0),e&&(a[e][i]=a[n][r]),a[n][r]=t,e&&!a[e][0]&&a[e].reverse()):(e&&(a[e]=a[n]),a[n]=t);let c=_e("control-scroll").scrollTop;this.render(),_e("control-scroll").scrollTop=c,this.dismiss()}live(){let t=this.input.read(this.draft);for(let[e,i]of[["gas",t.gas],["stop",t.stop],["left",-t.steer],["right",t.steer],["drift",+t.drift],["nitro",+t.nitro]]){let n=_e("meter-"+e),r=Math.max(0,Math.round(i*100));n.dataset.value!==String(r)&&(n.dataset.value=r,n.classList.toggle("on",r>0),n.style.setProperty("--level",r+"%"))}}};var{max:oA,min:$4,abs:Ga,sign:aA,hypot:$0}=Math,dd=.05,Vh=class{constructor(t){this.game=t,this.latched=!1,this.stickBusy=!1,this.triggerBusy=!1,this.keys=new Set,this.touches=new Map,this.drag=new Map,this.previous=[],this.pad=null,this.blockedPad=new Set,this.stickBlocked=!1,this.recheckFocus=!1,this.padUnavailable=!1,this.lostPad=!1,this.waitForPad=!1,this.device=t.ui.game.classList.contains("touch")?"touch":"keys",this.config=K0(),this.editor=new Bh(this),this.refresh(),this.online=new zh(t);let e=t.view.canvas,i=t.state,n=(l,h)=>{if(l==="reset"&&i.modal==="pause"){if(document.getElementById("pause-recover").disabled)return;t.act("resume")}t.act(l,h)},r=()=>t.audio.arm();document.addEventListener("keydown",l=>{if(l.isComposing||l.ctrlKey||l.metaKey||l.altKey)return;r();let h=l.code,u=l.target?.matches("button:focus-visible");if(i.modal==="online"&&l.target?.matches("input")&&h!=="Escape"){h==="Enter"&&l.target.id==="room-input"&&(l.preventDefault(),l.repeat||n("join"));return}let f=d=>this.config.keys[d].includes(h),m=()=>{f("gas")&&this.config.toggleGas&&!this.keys.has(h)&&(this.latched=!this.latched),this.keys.add(h)};if(this.editor.waiting){if(h==="Tab"){l.preventDefault(),this.menuFocus(l.shiftKey?-1:1);return}l.preventDefault(),l.repeat||this.editor.key(h);return}if(i.modal&&l.target?.matches("input")&&h.startsWith("Arrow")){i.modal==="controls"&&(this.keys.add(h),this.editor.live());return}if(!(h==="Tab"&&(i.modal||!t.racing&&i.phase!=="garage"))){if((h==="Enter"||h==="Space")&&u&&(i.modal||!t.racing)){l.repeat&&l.preventDefault();return}if((h==="Escape"||h==="Tab"||h==="Enter"||h==="Space"||h.startsWith("Arrow")||Object.values(this.config.keys).some(d=>d.includes(h)))&&l.preventDefault(),!l.repeat){if(this.setDevice("keys"),h==="Escape")return n("back");if(i.modal){if(i.modal==="controls"){this.keys.add(h),this.editor.live();return}if(i.modal==="online"){if(this.online.hello&&(h==="ArrowLeft"||h==="ArrowRight"))return n(h==="ArrowLeft"?"duel-prev":"duel-next");if(h==="Enter"||h==="Space")return this.online.accept();(h==="ArrowUp"||h==="ArrowDown")&&this.menuFocus(h==="ArrowUp"?-1:1);return}if(f("sound"))return n("sound");if(f("full"))return n("full");if(f("pause")&&i.modal==="pause")return n("resume");if(f("reset")&&i.modal==="pause")return n("reset");h==="Enter"&&n(i.modal==="pause"?"resume":"back"),(h==="ArrowUp"||h==="ArrowDown")&&this.menuFocus(h==="ArrowUp"?-1:1);return}if(i.phase==="roll"){if(["Enter","Space","KeyR"].includes(h)||f("skip"))return n("results")}else if(i.phase==="finish"){if(["KeyR","Enter","Space"].includes(h))return n("again");if(h==="KeyG")return n("grid")}else if(t.racing){if(f("pause"))return n("pause");if(f("reset"))return n("reset");if(f("camera"))return n("camera");m()}else if(i.phase==="grid"||i.phase==="garage"){if(i.phase==="grid"&&f("gas"))return m(),n("start");if(h==="ArrowLeft"||h==="KeyA")return n("prev");if(h==="ArrowRight"||h==="KeyD")return n("next");if(i.phase==="garage"){if(["Enter","Space","KeyG"].includes(h))return n("pick");if(h==="KeyR")return n("rev");if(h==="Tab")return n("photo")}else{if(h==="KeyH")return n("controls");if(h==="KeyG")return n("garage");if(h==="KeyO"&&!f("full")&&!f("sound"))return n("online");if(h==="Enter"||h==="Space")return n("start")}}if(f("sound"))return n("sound");if(f("full"))return n("full")}}}),document.addEventListener("keyup",l=>{this.keys.delete(l.code),this.editor.draft&&this.editor.live()}),document.addEventListener("pointerdown",l=>{if(r(),l.pointerType==="touch"?this.setDevice("touch"):l.pointerType==="mouse"&&this.device==="pad"&&this.setDevice("keys"),l.pointerType==="touch"&&l.isPrimary&&i.phase==="grid"&&!i.modal&&l.target.closest('#launch [data-act="start"]')){l.preventDefault(),n("start");return}let h=l.target.closest("[data-pad]");h&&!i.modal&&(l.preventDefault(),h.setPointerCapture(l.pointerId),this.touches.set(l.pointerId,h),h.classList.add("held"))},{capture:!0});let o=l=>{l.target?.matches("input[type=range]")&&l.type==="pointerup"&&l.target.blur(),this.drag.delete(l.pointerId);let h=this.touches.get(l.pointerId);h&&(this.touches.delete(l.pointerId),[...this.touches.values()].includes(h)||h.classList.remove("held"))};for(let l of["pointerup","pointercancel","lostpointercapture"])document.addEventListener(l,o);document.addEventListener("click",l=>{let h=l.target.closest("[data-act]");!h||h.disabled||h.dataset.act==="start"&&i.phase!=="grid"||(l.detail>0&&h.blur(),r(),n(h.dataset.act,h.dataset.id))});let a=-100;document.addEventListener("pointerover",l=>{if(l.pointerType==="touch"||performance.now()-a<64)return;let h=l.target.closest("button[data-act]");h&&!h.contains(l.relatedTarget)&&(t.audio.ui("hover"),a=performance.now())});for(let l of["sfx","music"]){let h=document.getElementById(l);h.addEventListener("input",()=>n(l,Number(h.value))),h.addEventListener("change",()=>t.audio.ui())}e.addEventListener("pointerdown",l=>{i.modal||i.phase!=="garage"||(e.setPointerCapture(l.pointerId),this.drag.set(l.pointerId,[l.clientX,l.clientY]))}),e.addEventListener("pointermove",l=>{let h=this.drag.get(l.pointerId);if(!h||i.phase!=="garage")return;let u=t.view,f=h[0]-l.clientX,m=l.clientY-h[1];if(this.drag.size===1)u.orbit-=f*7.126/e.clientWidth,u.orbitY=ft(u.orbitY+m*6/e.clientHeight,.385,4.476);else{let d=Array.from(this.drag.values()).find(x=>x!==h);d&&this.zoom(($0(d[0]-h[0],d[1]-h[1])-$0(d[0]-l.clientX,d[1]-l.clientY))*.004)}h[0]=l.clientX,h[1]=l.clientY}),e.addEventListener("wheel",l=>{i.phase==="garage"&&(l.preventDefault(),this.zoom(l.deltaY*986e-6))},{passive:!1}),document.addEventListener("contextmenu",l=>{l.target.closest("canvas,button")&&l.preventDefault()});let c=()=>{this.recheckFocus=!0,this.clear(),t.focus(!1)};window.addEventListener("blur",c),window.addEventListener("focus",()=>t.focus(!0)),window.addEventListener("gamepadconnected",()=>{this.padUnavailable=!1}),document.addEventListener("visibilitychange",()=>{document.hidden?c():t.focus(!0)})}setDevice(t){t!==this.device&&(t!=="keys"&&(this.latched=!1),this.device=t,this.refresh())}label(t,e=!1){return fd(this.config,this.device,t,e)}refresh(){this.game.ui.game.classList.toggle("touch",this.device==="touch"),this.game.ui.bindings(this),this.layout(this.config)}layout(t){let e=this.game.ui.game.style;e.setProperty("--pad-size",t.size*.01),e.setProperty("--pad-side",t.inset+"vw"),e.setProperty("--pad-lift",t.lift+"vh")}zoom(t){let e=this.game.view;e.autoDistance=ft(e.autoDistance+t,.505,1.27)}clear(){this.latched=!1;for(let t of this.touches.values())t.classList.remove("held");this.touches.clear(),this.drag.clear(),this.keys.clear(),this.blockHeld()}blockHeld(){this.pad?.buttons.forEach((t,e)=>{(t.value>dd||t.pressed)&&this.blockedPad.add(e)}),this.stickBlocked=Ga(this.pad?.axes[0]||0)>this.config.dead/100}menuFocus(t){let e=this.editor.waiting?"#bind-dialog":"#modal",i=Array.from(document.querySelector(e).querySelectorAll("button:not(:disabled),input")).filter(r=>!r.closest("[inert]")&&r.getClientRects().length);if(!i.length)return;let n=i.indexOf(document.activeElement);i[n<0?Math.min(1,i.length-1):(n+t+i.length)%i.length].focus({preventScroll:!1})}poll(){if(!this.game.focused||document.hidden||this.padUnavailable)return;let t=this.pad,e=this.editor,i;try{let d=navigator.getGamepads?.();if(d){for(let x of d)if(x?.connected&&x.buttons.length>=12&&(i||(i=x),t&&x.index===t.index&&x.id===t.id)){i=x;break}}}catch{this.padUnavailable=!0}if(this.pad=i,t?.index!==i?.index||t?.id!==i?.id){let d=t&&(this.device==="pad"||this.stickBusy||this.triggerBusy);this.previous=[],this.blockedPad.clear(),this.stickBusy=this.triggerBusy=this.stickBlocked=!1,t&&(this.waitForPad=!0),t&&e.waiting&&e.tab==="pad"&&e.dismiss(),d&&(this.setDevice(matchMedia("(pointer:coarse)").matches?"touch":"keys"),this.game.racing&&(this.lostPad=!0,this.game.state.modal?this.game.ui.padNotice():this.game.act("pause"))),i&&this.waitForPad&&(this.blockHeld(),this.waitForPad=!1),e.connection()}if(this.recheckFocus&&(this.blockHeld(),this.recheckFocus=!1),!i){e.draft&&e.live();return}let n=i.buttons.map(d=>d.pressed||d.value>.54);for(let d of this.blockedPad)!n[d]&&!(i.buttons[d]?.value>dd)&&this.blockedPad.delete(d);Ga(i.axes[0]||0)<=this.config.dead/100&&(this.stickBlocked=!1),e.draft&&e.live();let r=this.previous,o=d=>d!=null&&n[d]&&!r[d]&&!this.blockedPad.has(d);this.previous=n;let a=n.findIndex((d,x)=>o(x)),c=this.game,l=c.state,h=d=>c.act(d),u=d=>o(this.config.pad[d]);a>=0&&(c.audio.arm(),this.setDevice("pad"));let f=!this.stickBlocked&&Ga(i.axes[0])>oA(.24,this.config.dead/100),m=i.buttons.some((d,x)=>!this.blockedPad.has(x)&&d.value>.14);if((f&&!this.stickBusy||m&&!this.triggerBusy)&&this.setDevice("pad"),this.stickBusy=f,this.triggerBusy=m,e.waiting){a>=0&&e.button(a);return}if(l.modal){if(o(1)||o(9))h("back");else if(l.modal==="pause"&&u("reset")&&!o(0)&&!o(12)&&!o(13))document.getElementById("pause-recover").click();else if(o(12)||o(13))this.menuFocus(o(12)?-1:1);else if(o(0))document.activeElement?.closest("#modal")?document.activeElement.click():l.modal==="online"?this.online.accept():h("back");else if(o(14)||o(15)){let d=document.activeElement;if(l.modal==="online"&&this.online.hello)return h(o(14)?"duel-prev":"duel-next");if(d?.matches("input[type=range]")){let x=d.name==="dead"?10:d.name?1:5;o(14)?d.stepDown(x):d.stepUp(x),d.dispatchEvent(new Event("input",{bubbles:!0}))}else this.menuFocus(o(14)?-1:1)}}else if(l.phase==="garage"||l.phase==="grid")o(14)||o(4)?h("prev"):o(15)||o(5)?h("next"):o(0)||o(9)?(this.blockedPad.add(a),h(l.phase==="garage"?"pick":"start")):o(1)?h("back"):l.phase==="grid"&&o(2)?h("online"):o(3)?h(l.phase==="grid"?"garage":"photo"):o(8)&&l.phase==="grid"&&h("controls"),l.phase==="garage"&&!this.stickBlocked&&Ga(i.axes[0])>this.config.dead/100&&(c.view.orbit+=i.axes[0]*.033);else if(l.phase==="roll")(o(0)||o(9)||o(1)||u("skip"))&&h("results");else if(l.phase==="finish")o(0)?h("again"):o(1)&&h("grid");else for(let d of["pause","reset","camera","sound","full"])if(u(d)){h(d);break}}read(t=this.config){let e=this.keys,i=this.game.focused&&!this.recheckFocus?this.pad:null,n={};for(let f of this.touches.values())n[f.dataset.pad]=1;let r=f=>n[f]||(f==="gas"&&t.toggleGas&&!this.editor.draft?this.latched:t.keys[f].some(m=>e.has(m))),o=f=>{if(r(f))return 1;let m=t.pad[f];if(m==null||this.blockedPad.has(m))return 0;let d=i?.buttons[m];return d&&d.value>dd?d.value:0},a=+!!r("left"),c=+!!r("right"),l=this.stickBlocked?0:i?.axes[0]||0,h=t.dead/100,u=aA(l)*ft((Ga(l)-h)/(1-h),0,1)**1.267;return{gas:o("gas"),stop:o("stop"),steer:a||c?c-a:ft(u+o("right")-o("left"),-1,1),sensitivity:t.sensitivity/100,nitro:o("nitro")>.52,drift:o("drift")>.5,back:o("back")>.5}}};var ks={options:"breakwater.1.options",times:"breakwater.1.records"},tg=s=>"tides-air-"+s.level+"-"+s.player.spec.id;function eg(s,t){try{return JSON.parse(localStorage.getItem(s))||t}catch{return t}}function wo(s,t){try{localStorage.setItem(s,JSON.stringify(t))}catch{}}var Hh=()=>new Promise(s=>requestAnimationFrame(s)),ig=matchMedia("(pointer:coarse)").matches;function lA(){let s=eg(ks.options,{}),t={quality:ig?0:1,level:1,id:0,voice:!0,motion:!matchMedia("(prefers-reduced-motion: reduce)").matches,mute:!1,sfx:84,music:52,miles:!1,ghost:0,broadcast:!1};for(let e of Object.keys(t))typeof t[e]==typeof s[e]&&(t[e]=s[e]);for(let[e,i]of[["id",4],["level",2],["ghost",2],["sfx",100],["music",100],["quality",2]])t[e]=ft(Math.round(t[e]),0,i);return t}function Ar(s,t){Xt("load-fill").style.transform="scaleX("+s+")",Xt("stage").textContent=t,Xt("percent").textContent=Math.floor(s*100)+"%"}function ng(s){console.error(s.stack||s),Xt("game").dataset.phase="boot",Xt("stage").textContent="Start interrupted",Xt("percent").textContent="";let t=Xt("boot-error");t.hidden=!1,t.innerHTML="This game needs a browser with WebGL 2 and hardware acceleration. Reopen in a current browser if the graphics device is unavailable.<button>Try again</button>",t.querySelector("button").onclick=()=>location.reload()}var pd=class{constructor(t,e,i,n){this.p=t,this.race=i,this.audio=n,this.view=e,this.selected=t.id,this.records=eg(ks.times,{}),(typeof this.records!="object"||Array.isArray(this.records))&&(this.records={}),this.state={phase:"boot",modal:"",paused:!1,back:!1,snap:!1,motion:t.motion,ghost:t.ghost,broadcast:t.broadcast,rollTime:0,resultTime:0},ig&&Xt("game").classList.add("touch"),document.fullscreenEnabled||(document.querySelector(".full").hidden=!0),this.ui=new Mh(i,t,n),this.input=new Vh(this),this.last=0,this.acc=0,this.focused=!0,this.budget=new dh,this.drawn=!1,this.qualityGrace=0,this.run=this.run.bind(this),this.showGrid(!1),this.ui.gauges.update(i,0,i.player.rpm),window.addEventListener("resize",()=>{e.resize(),this.drawn=!1,this.state.snap=!0,this.qualityGrace=1}),e.canvas.addEventListener("webglcontextlost",r=>{r.preventDefault(),this.focus(!1),ng(new Error("Graphics context lost"))}),requestAnimationFrame(this.run)}phase(t){this.state.phase=t,this.state.snap=!0,this.state.back=!1,this.ui.setPhase(t),document.activeElement?.blur(),this.modal(""),this.qualityGrace=1.037}modal(t){let e=this.state.modal;e==="controls"&&this.input.editor.close(),this.state.modal=t,this.state.paused=!!t,this.ui.modal(t),this.drawn=!1,this.last=performance.now(),this.qualityGrace=.98,(t||e||!this.racing)&&this.input.clear(),document.activeElement?.blur(),t==="controls"&&this.input.editor.open()}focus(t){this.focused=t,t?(this.audio.armed&&this.audio.arm(),this.last=performance.now()):(!this.state.modal&&this.racing&&this.modal("pause"),document.hidden&&this.audio.hide())}get racing(){return this.state.phase==="race"}showGrid(t=!0){this.state.rollTime=this.state.resultTime=0,t&&this.race.reset(this.p.id,this.p.level),this.selected=this.p.id,this.view.reset(),this.audio.reset(this.race),this.ui.reset(),this.phase("grid"),this.acc=0,this.state.back=!1}start(t=performance.now()){this.state.phase!=="grid"&&(this.showGrid(),t=performance.now()),this.phase("race"),this.race.launch(1),this.launchAssist=.886,this.acc=0;let e=this.records[tg(this.race)]?.best;this.ui.personal=Number.isFinite(e)&&e>0?e:1/0,this.race.ghost=this.p.ghost?new Da(this.race):null,this.audio.green(),this.last=performance.now();let i=ft((this.last-t)*.001,0,.105);i>=ai?this.advance(i,this.input.read()):(this.acc=i,this.ui.update(this.state,0))}end(){if(this.state.phase!=="race")return;let{result:t}=this.race,e=tg(this.race),i=this.records[e],n=Number.isFinite(i?.time)&&i.time>0?i.time:1/0,r=Math.min(...t.laps,this.ui.personal);this.records[e]={best:r,time:Math.min(n,t.time)},wo(ks.times,this.records),this.phase("roll"),this.state.rollTime=0,this.ui.finish(t.time<n,n),this.p.ghost&&this.race.ghost?.save()===!1&&this.ui.toast("Ghost storage unavailable")}results(){this.state.phase==="roll"&&(this.phase("finish"),this.state.resultTime=0,this.ui.classify())}act(t,e){let i=this.state,n=this.p,r=this.view,o=this.ui,a=this.audio,c=i.phase==="garage";if(t==="results"||t==="back"&&i.phase==="roll"){this.results();return}if(t==="back")if(o.game.classList.contains("photo"))t="photo";else if(i.modal==="pause")t="resume";else if(i.modal){a.ui("back"),this.modal(this.racing?"pause":"");return}else if(this.racing)t="pause";else if(c||i.phase==="finish")t="grid";else return;if(t==="sound"){n.mute=!n.mute,a.settings(),o.settings(),o.toast(n.mute?"Sound off":"Sound on"),wo(ks.options,n),n.mute||a.ui();return}if(t==="full"){a.ui(),(document.fullscreenElement?document.exitFullscreen?.():document.documentElement.requestFullscreen?.())?.catch(()=>o.toast("Full screen unavailable"));return}if(t==="music"||t==="sfx"){n[t]=e,n.mute=!1,a.settings(),o.settings(),wo(ks.options,n);return}if(["quality","difficulty","units","voice","motion","ghost","broadcast"].includes(t)){t==="quality"&&(n.quality=(n.quality+1)%3,r.qualityMode(n.quality),this.drawn=!1),t==="difficulty"&&!this.racing&&(n.level=(n.level+1)%An.length,this.race.reset(n.id,n.level,this.race.seed),a.reset(this.race),o.reset(),i.modal||o.toast(["Club  /  Assisted braking","Sport  /  Manual braking","Expert  /  Quickest rivals"][n.level])),t==="ghost"&&(i.ghost=n.ghost=(n.ghost+1)%3,n.ghost?this.racing&&!this.race.ghost&&(this.race.ghost=new Da(this.race)):this.race.ghost=null),t==="broadcast"&&n.motion&&(i.broadcast=n.broadcast=!n.broadcast),t==="units"&&(n.miles=!n.miles),t==="voice"&&(n.voice=!n.voice),t==="motion"&&(i.motion=n.motion=!n.motion),a.ui("choose"),o.settings(),wo(ks.options,n);return}switch(t){case"start":case"again":{let l=performance.now();a.ui("start"),this.start(l);break}case"grid":a.ui("back"),this.showGrid();break;case"pause":this.racing&&(a.ui("back"),this.modal("pause"));break;case"resume":a.ui("start"),this.modal("");break;case"settings":case"controls":a.ui(),this.modal(t);break;case"garage":if(i.phase!=="grid")return;a.ui("choose"),r.autoDistance=1,r.enterGarage(),this.phase("garage"),o.preview(this.selected);break;case"pick":n.id=this.selected,wo(ks.options,n),a.ui("choose"),this.showGrid();break;case"prev":case"next":case"preview":if(!c&&i.phase!=="grid")return;this.selected=t==="preview"?Number(e):so(this.selected+(t==="prev"?-1:1),pi.length),c?(r.garagePick(this.selected),o.preview(this.selected)):(n.id=this.selected,wo(ks.options,n),this.race.reset(n.id,n.level,this.race.seed),r.reset(),a.reset(this.race),o.reset(),i.snap=!0),a.ui("choose");break;case"photo":c&&(o.game.classList.toggle("photo"),r.photo=o.game.classList.contains("photo"),a.ui());break;case"rev":c&&(a.rev(pi[this.selected]),r.revTime=r.t);break;case"camera":if(!this.racing)return;r.mode=(r.mode+1)%3,i.snap=!0,a.ui("choose"),o.toast(["Chase","Wide chase","Bumper"][r.mode],900);break;case"reset":i.phase==="race"&&!this.race.player.blink&&(this.race.resetCar(),i.snap=!0);break}}dispatch(){for(let t of this.race.events)this.audio.event(t,this.race),this.ui.event(t),(t.type==="wall"||t.type==="contact")&&(this.view.fx.impact(t),(t.car.isPlayer||t.other?.isPlayer)&&this.view.hit(t.strength));this.race.events.length=0}advance(t,e){let i=this.state,n=this.race;if(i.phase==="race"){for(i.back=e.back,this.acc+=t,this.launchAssist>0&&(this.launchAssist-=t,!e.stop&&!e.drift&&(e.gas=1));this.acc>=ai&&!n.complete;)n.tick(e),this.acc-=ai;if(this.dispatch(),n.complete){this.end();return}}else if(i.phase==="roll"||i.phase==="finish"){for(i.rollTime+=t,this.acc+=t;this.acc>=ai;)n.tick(),this.acc-=ai;if(this.dispatch(),this.ui.margin(),i.phase==="roll"&&i.rollTime>=6.4&&this.results(),i.phase==="finish"){let r=i.resultTime;i.resultTime+=t,Math.floor(r*6)!==Math.floor(i.resultTime*6)&&this.ui.classify()}}this.racing&&this.ui.update(i,t)}adapt(t){if(this.qualityGrace>0){this.qualityGrace-=t,this.budget.reset();return}!this.focused||!this.racing||this.budget.update(t,this.view)&&(this.qualityGrace=1.46)}run(t){let e=this.state;if(document.hidden){requestAnimationFrame(this.run);return}this.input.poll(),(t<this.last||this.racing&&this.race.frame===0)&&(t=performance.now());let i=this.last===0?.016:(t-this.last)*.001,n=ft(i,0,.105);this.last=t;let r=this.input.read();e.paused||this.advance(n,r),this.audio.update(this.race,e,n,r),(!e.paused||!this.drawn)&&(this.view.render(e.paused?0:n,e),this.drawn=!0,e.snap=!1),e.paused||this.adapt(i),requestAnimationFrame(this.run)}};function cA(s){let t=document.currentScript?.src;if(s===2||!t)return!1;let e=navigator.connection,i=performance.getEntriesByName(t).at(-1),n=e?.saveData||["slow-2g","2g","3g"].includes(e?.effectiveType)||i?.transferSize>0&&i.duration>1800;try{let r="breakwater.1.lightDownload";if(!i?.transferSize)return!!n||sessionStorage.getItem(r)==="1";sessionStorage.setItem(r,n?"1":"0")}catch{}return!!n}async function hA(){let s=b0(),t=lA(),e=cA(t.quality);Ar(.02,"Unpacking race data"),await Hh();let i=Xt("content"),n=JSON.parse(i.textContent);i.remove();let r=new vh(n.sound,t,n.opening);Ar(.057,"Preparing Porto Lume");let o=0,a=0,c=0,l=!1,h=()=>!l&&Ar(.06+.41*o+.21*a+.12*c,o===0?"Surveying the circuit":o<.45?"Building the track":o<.83?"Opening the harbor":a<1?"Loading the coast":c<1?"Preparing race audio":"Preparing the cars"),u=C0(),{art:f,ready:m,upload:d}=Em(e?{...n.art,...n.compact}:n.art,t.quality,M=>{a=M,h()},n.compact),x=S0(r,M=>{c=M,h()},m);await Hh();let g=await s?.read(),p=ym(g?.tiles),y=new Yc(p,t.id,t.level,1+Math.floor(Math.random()*34056)),A=new yh(Xt("world"),f,p,y,t.quality);await u,await A.create(M=>{o<.34&&M>=.34&&T0(A),o=M,h()},g),s?.save(p,A.land),await E0(A,d,(M,w)=>{l=!0,Ar(M,w)}),await Hh(),R0(A),Ar(.98,"Finishing the first frame"),await D0(A.renderer),Ar(.99,"Preparing race audio"),await x(),Ar(1,"Ready to race"),await Hh();let _=new pd(t,A,y,r)}hA().catch(ng);})();
