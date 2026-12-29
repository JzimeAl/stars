(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n).catch(()=>{})}})();var ur=1e3,bs=1001,wu=1002,od=1003,i=1004,a=1005,o=1006,s=1007,c=1008,l=1009,u=1010,d=1011,f=1012,p=1013,m=1014,h=1015,g=1016,_=1017,v=1018,y=1020,b=35902,x=35899,S=1021,C=1022,w=1023,T=1026,E=1027,D=1028,O=1029,ee=1030,k=1031,te=1033,ne=33776,re=33777,A=33778,ie=33779,ae=35840,oe=35841,j=35842,se=35843,ce=36196,le=37492,ue=37496,de=37488,fe=37489,pe=37490,me=37491,he=37808,ge=37809,_e=37810,ve=37811,ye=37812,be=37813,xe=37814,Se=37815,Ce=37816,we=37817,Te=37818,Ee=37819,et=37820,tt=37821,nt=36492,rt=36494,it=36495,at=36283,ot=36284,st=36285,ct=36286,lt=2300,ut=2301,dt=2302,ft=2303,M=2400,pt=2401,mt=2402,ht=3200,gt=`srgb`,N=`srgb-linear`,_t=`linear`,vt=`srgb`,yt=7680,bt=35044,xt=35048,St=2e3;function Ct(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}var wt={};function Tt(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function Et(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function en(...e){e=Et(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function tn(...e){e=Et(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function nn(...e){let t=e.join(` `);t in wt||(wt[t]=!0,en(...e))}var rn={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},an=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},on=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),sn=Math.PI/180,cn=180/Math.PI;function ln(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(on[e&255]+on[e>>8&255]+on[e>>16&255]+on[e>>24&255]+`-`+on[t&255]+on[t>>8&255]+`-`+on[t>>16&15|64]+on[t>>24&255]+`-`+on[n&63|128]+on[n>>8&255]+`-`+on[n>>16&255]+on[n>>24&255]+on[r&255]+on[r>>8&255]+on[r>>16&255]+on[r>>24&255]).toLowerCase()}function un(e,t,n){return Math.max(t,Math.min(n,e))}function dn(e,t,n){return(1-n)*e+n*t}function fn(e){switch(e.constructor){case Uint32Array:return 0xffffffff;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 0x7fffffff;case Int16Array:return 32767;case Int8Array:return 127}}function pn(e,t){if(t.constructor===Float32Array)return e;let n=fn(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}function mn(e,t){if(t.constructor===Float32Array)return e;let n=fn(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}var P=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=un(this.x,e.x,t.x),this.y=un(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=un(this.x,e,t),this.y=un(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(un(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(un(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},hn=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:en(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0):(this._x=0,this._y=-e.z,this._z=e.y)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x),this._w=n,this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(un(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},F=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(_n.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(_n.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=un(this.x,e.x,t.x),this.y=un(this.y,e.y,t.y),this.z=un(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=un(this.x,e,t),this.y=un(this.y,e,t),this.z=un(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(un(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return gn.copy(this).projectOnVector(e),this.sub(gn)}reflect(e){return this.sub(gn.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(un(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},gn=new F,_n=new hn,vn=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return nn(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(yn.makeScale(e,t)),this}rotate(e){return nn(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(yn.makeRotation(-e)),this}translate(e,t){return nn(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(yn.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},yn=new vn,bn=new vn().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),xn=new vn().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715),Sn=function(){let e={enabled:!0,workingColorSpace:N,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=Cn(e.r),e.g=Cn(e.g),e.b=Cn(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=wn(e.r),e.g=wn(e.g),e.b=wn(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?_t:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[N]:{primaries:t,whitePoint:r,transfer:_t,toXYZ:bn,fromXYZ:xn,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:gt},outputColorSpaceConfig:{drawingBufferColorSpace:gt}},[gt]:{primaries:t,whitePoint:r,transfer:vt,toXYZ:bn,fromXYZ:xn,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:gt}}}),e}();function Cn(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function wn(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var Tn,En=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Tn===void 0&&(Tn=Ct(`canvas`)),Tn.width=e.width,Tn.height=e.height;let t=Tn.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=Tn}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=Ct(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=Cn(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(Cn(t[e]/255)*255):t[e]=Cn(t[e]);return{data:t,width:e.width,height:e.height}}return en(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},er=0,tr=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:er++}),this.uuid=ln(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(nr(r[t].image)):e.push(nr(r[t]))}else e=nr(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function nr(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?En.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(en(`Texture: Unable to serialize Texture.`),{})}var rr=0,ir=new F,ar=class e extends an{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,r=bs,i=bs,a=o,s=c,u=w,d=l,f=e.DEFAULT_ANISOTROPY,p=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:rr++}),this.uuid=ln(),this.name=``,this.source=new tr(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=r,this.wrapT=i,this.magFilter=a,this.minFilter=s,this.anisotropy=f,this.format=u,this.internalFormat=null,this.type=d,this.offset=new P(0,0),this.repeat=new P(1,1),this.center=new P(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new vn,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=p,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(ir).x}get height(){return this.source.getSize(ir).y}get depth(){return this.source.getSize(ir).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){en(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?en(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ur:e.x-=Math.floor(e.x);break;case bs:e.x=e.x<0?0:1;break;case wu:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case ur:e.y-=Math.floor(e.y);break;case bs:e.y=e.y<0?0:1;break;case wu:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};ar.DEFAULT_IMAGE=null,ar.DEFAULT_MAPPING=300,ar.DEFAULT_ANISOTROPY=1;var or=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=e.elements,o=a[0],s=a[4],c=a[8],l=a[1],u=a[5],d=a[9],f=a[2],p=a[6],m=a[10];if(Math.abs(s-l)<.01&&Math.abs(c-f)<.01&&Math.abs(d-p)<.01){if(Math.abs(s+l)<.1&&Math.abs(c+f)<.1&&Math.abs(d+p)<.1&&Math.abs(o+u+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let e=(o+1)/2,a=(u+1)/2,h=(m+1)/2,g=(s+l)/4,_=(c+f)/4,v=(d+p)/4;return e>a&&e>h?e<.01?(n=0,i=r=.707106781):(n=Math.sqrt(e),r=g/n,i=_/n):a>h?a<.01?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(a),n=g/r,i=v/r):h<.01?(r=n=.707106781,i=0):(i=Math.sqrt(h),n=_/i,r=v/i),this.set(n,r,i,t),this}let h=Math.sqrt((p-d)*(p-d)+(c-f)*(c-f)+(l-s)*(l-s));return Math.abs(h)<.001&&(h=1),this.x=(p-d)/h,this.y=(c-f)/h,this.z=(l-s)/h,this.w=Math.acos((o+u+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=un(this.x,e.x,t.x),this.y=un(this.y,e.y,t.y),this.z=un(this.z,e.z,t.z),this.w=un(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=un(this.x,e,t),this.y=un(this.y,e,t),this.z=un(this.z,e,t),this.w=un(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(un(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},sr=class extends an{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:o,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new or(0,0,e,t),this.scissorTest=!1,this.viewport=new or(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new ar({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:o,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new tr(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},cr=class extends sr{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},lr=class extends ar{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=od,this.minFilter=od,this.wrapR=bs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},e=class extends ar{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=od,this.minFilter=od,this.wrapR=bs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},dr=class e{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1)):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2)),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/fr.setFromMatrixColumn(e,0).length(),i=1/fr.setFromMatrixColumn(e,1).length(),a=1/fr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(mr,e,hr)}lookAt(e,t,n){let r=this.elements;return vr.subVectors(e,t),vr.lengthSq()===0&&(vr.z=1),vr.normalize(),gr.crossVectors(n,vr),gr.lengthSq()===0&&(Math.abs(n.z)===1?vr.x+=1e-4:vr.z+=1e-4,vr.normalize(),gr.crossVectors(n,vr)),gr.normalize(),_r.crossVectors(vr,gr),r[0]=gr.x,r[4]=_r.x,r[8]=vr.x,r[1]=gr.y,r[5]=_r.y,r[9]=vr.y,r[2]=gr.z,r[6]=_r.z,r[10]=vr.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],ee=r[2],k=r[6],te=r[10],ne=r[14],re=r[3],A=r[7],ie=r[11],ae=r[15];return i[0]=a*x+o*T+s*ee+c*re,i[4]=a*S+o*E+s*k+c*A,i[8]=a*C+o*D+s*te+c*ie,i[12]=a*w+o*O+s*ne+c*ae,i[1]=l*x+u*T+d*ee+f*re,i[5]=l*S+u*E+d*k+f*A,i[9]=l*C+u*D+d*te+f*ie,i[13]=l*w+u*O+d*ne+f*ae,i[2]=p*x+m*T+h*ee+g*re,i[6]=p*S+m*E+h*k+g*A,i[10]=p*C+m*D+h*te+g*ie,i[14]=p*w+m*O+h*ne+g*ae,i[3]=_*x+v*T+y*ee+b*re,i[7]=_*S+v*E+y*k+b*A,i[11]=_*C+v*D+y*te+b*ie,i[15]=_*w+v*O+y*ne+b*ae,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,ee=_*O-v*D+y*E+b*T-x*w+S*C;if(ee===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let k=1/ee;return e[0]=(o*O-s*D+c*E)*k,e[1]=(r*D-n*O-i*E)*k,e[2]=(m*S-h*x+g*b)*k,e[3]=(d*x-u*S-f*b)*k,e[4]=(s*T-a*O-c*w)*k,e[5]=(t*O-r*T+i*w)*k,e[6]=(h*y-p*S-g*v)*k,e[7]=(l*S-d*y+f*v)*k,e[8]=(a*D-o*T+c*C)*k,e[9]=(n*T-t*D-i*C)*k,e[10]=(p*x-m*y+g*_)*k,e[11]=(u*y-l*x-f*_)*k,e[12]=(o*w-a*E-s*C)*k,e[13]=(t*E-n*w+r*C)*k,e[14]=(m*v-p*b-h*_)*k,e[15]=(l*b-u*v+d*_)*k,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=fr.set(r[0],r[1],r[2]).length(),o=fr.set(r[4],r[5],r[6]).length(),s=fr.set(r[8],r[9],r[10]).length();i<0&&(a=-a),pr.copy(this);let c=1/a,l=1/o,u=1/s;return pr.elements[0]*=c,pr.elements[1]*=c,pr.elements[2]*=c,pr.elements[4]*=l,pr.elements[5]*=l,pr.elements[6]*=l,pr.elements[8]*=u,pr.elements[9]*=u,pr.elements[10]*=u,t.setFromRotationMatrix(pr),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=St,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=St,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},fr=new F,pr=new dr,mr=new F(0,0,0),hr=new F(1,1,1),gr=new F,_r=new F,vr=new F,yr=new dr,br=new hn,xr=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(un(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-un(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(un(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-un(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(un(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-un(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:en(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return yr.makeRotationFromQuaternion(e),this.setFromRotationMatrix(yr,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return br.setFromEuler(this),this.setFromQuaternion(br,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};xr.DEFAULT_ORDER=`XYZ`;var Sr=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},Cr=0,wr=new F,Tr=new hn,Er=new dr,ei=new F,ti=new F,ni=new F,ri=new hn,ii=new F(1,0,0),ai=new F(0,1,0),oi=new F(0,0,1),si={type:`added`},ci={type:`removed`},li={type:`childadded`,child:null},ui={type:`childremoved`,child:null},di=class e extends an{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Cr++}),this.uuid=ln(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new F,n=new xr,r=new hn,i=new F(1,1,1);n._onChange(function(){r.setFromEuler(n,!1)}),r._onChange(function(){n.setFromQuaternion(r,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new dr},normalMatrix:{value:new vn}}),this.matrix=new dr,this.matrixWorld=new dr,this.matrixAutoUpdate=e.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Sr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Tr.setFromAxisAngle(e,t),this.quaternion.multiply(Tr),this}rotateOnWorldAxis(e,t){return Tr.setFromAxisAngle(e,t),this.quaternion.premultiply(Tr),this}rotateX(e){return this.rotateOnAxis(ii,e)}rotateY(e){return this.rotateOnAxis(ai,e)}rotateZ(e){return this.rotateOnAxis(oi,e)}translateOnAxis(e,t){return wr.copy(e).applyQuaternion(this.quaternion),this.position.add(wr.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(ii,e)}translateY(e){return this.translateOnAxis(ai,e)}translateZ(e){return this.translateOnAxis(oi,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Er.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?ei.copy(e):ei.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),ti.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Er.lookAt(ti,ei,this.up):Er.lookAt(ei,ti,this.up),this.quaternion.setFromRotationMatrix(Er),r&&(Er.extractRotation(r.matrixWorld),Tr.setFromRotationMatrix(Er),this.quaternion.premultiply(Tr.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?tn(`Object3D.add: object can't be added as a child of itself.`,e):e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(si),li.child=e,this.dispatchEvent(li),li.child=null):tn(`Object3D.add: object not an instance of THREE.Object3D.`,e),this}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(ci),ui.child=e,this.dispatchEvent(ui),ui.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Er.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Er.multiply(e.parent.matrixWorld)),e.applyMatrix4(Er),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(si),li.child=e,this.dispatchEvent(li),li.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ti,e,ni),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ti,ri,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}};di.DEFAULT_UP=new F(0,1,0),di.DEFAULT_MATRIX_AUTO_UPDATE=!0,di.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var fi=class extends di{constructor(){super(),this.isGroup=!0,this.type=`Group`}},pi={type:`move`},mi=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new fi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new fi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new fi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n))!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this}));o!==null&&((r=t.getPose(e.targetRaySpace,n))===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(pi)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new fi;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},hi={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},gi={h:0,s:0,l:0},_i={h:0,s:0,l:0};function vi(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var yi=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){return t===void 0&&n===void 0?e&&e.isColor?this.copy(e):typeof e==`number`?this.setHex(e):typeof e==`string`&&this.setStyle(e):this.setRGB(e,t,n),this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=gt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Sn.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=Sn.workingColorSpace){return this.r=e,this.g=t,this.b=n,Sn.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=Sn.workingColorSpace){if(e=function(e,t){return(e%t+t)%t}(e,1),t=un(t,0,1),n=un(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=vi(i,r,e+1/3),this.g=vi(i,r,e),this.b=vi(i,r,e-1/3)}return Sn.colorSpaceToWorking(this,r),this}setStyle(e,t=gt){function n(t){t!==void 0&&parseFloat(t)<1&&en(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:en(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);en(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=gt){let n=hi[e.toLowerCase()];return n===void 0?en(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Cn(e.r),this.g=Cn(e.g),this.b=Cn(e.b),this}copyLinearToSRGB(e){return this.r=wn(e.r),this.g=wn(e.g),this.b=wn(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=gt){return Sn.workingToColorSpace(bi.copy(this),e),Math.round(un(bi.r*255,0,255))*65536+Math.round(un(bi.g*255,0,255))*256+Math.round(un(bi.b*255,0,255))}getHexString(e=gt){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Sn.workingColorSpace){Sn.workingToColorSpace(bi.copy(this),t);let n=bi.r,r=bi.g,i=bi.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)c=s=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=Sn.workingColorSpace){return Sn.workingToColorSpace(bi.copy(this),t),e.r=bi.r,e.g=bi.g,e.b=bi.b,e}getStyle(e=gt){Sn.workingToColorSpace(bi.copy(this),e);let t=bi.r,n=bi.g,r=bi.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(gi),this.setHSL(gi.h+e,gi.s+t,gi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(gi),e.getHSL(_i);let n=dn(gi.h,_i.h,t),r=dn(gi.s,_i.s,t),i=dn(gi.l,_i.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},bi=new yi;yi.NAMES=hi;var xi=class extends di{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new xr,this.environmentIntensity=1,this.environmentRotation=new xr,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Si=new F,Ci=new F,wi=new F,Ti=new F,Ei=new F,ea=new F,ta=new F,na=new F,ra=new F,ia=new F,aa=new or,oa=new or,sa=new or,ca=class e{constructor(e=new F,t=new F,n=new F){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),Si.subVectors(e,t),r.cross(Si);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){Si.subVectors(r,t),Ci.subVectors(n,t),wi.subVectors(e,t);let a=Si.dot(Si),o=Si.dot(Ci),s=Si.dot(wi),c=Ci.dot(Ci),l=Ci.dot(wi),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,Ti)!==null&&Ti.x>=0&&Ti.y>=0&&Ti.x+Ti.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,Ti)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,Ti.x),s.addScaledVector(a,Ti.y),s.addScaledVector(o,Ti.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return aa.setScalar(0),oa.setScalar(0),sa.setScalar(0),aa.fromBufferAttribute(e,t),oa.fromBufferAttribute(e,n),sa.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(aa,i.x),a.addScaledVector(oa,i.y),a.addScaledVector(sa,i.z),a}static isFrontFacing(e,t,n,r){return Si.subVectors(n,t),Ci.subVectors(e,t),Si.cross(Ci).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Si.subVectors(this.c,this.b),Ci.subVectors(this.a,this.b),Si.cross(Ci).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;Ei.subVectors(r,n),ea.subVectors(i,n),na.subVectors(e,n);let s=Ei.dot(na),c=ea.dot(na);if(s<=0&&c<=0)return t.copy(n);ra.subVectors(e,r);let l=Ei.dot(ra),u=ea.dot(ra);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(Ei,a);ia.subVectors(e,i);let f=Ei.dot(ia),p=ea.dot(ia);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(ea,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return ta.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(ta,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(Ei,a).addScaledVector(ea,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},la=class{constructor(e=new F(1/0,1/0,1/0),t=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(da.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(da.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=da.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,da):da.fromBufferAttribute(r,t),da.applyMatrix4(e.matrixWorld),this.expandByPoint(da);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),fa.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),fa.copy(e.boundingBox)),fa.applyMatrix4(e.matrixWorld),this.union(fa)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,da),da.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ya),ba.subVectors(this.max,ya),pa.subVectors(e.a,ya),ma.subVectors(e.b,ya),ha.subVectors(e.c,ya),ga.subVectors(ma,pa),_a.subVectors(ha,ma),va.subVectors(pa,ha);let t=[0,-ga.z,ga.y,0,-_a.z,_a.y,0,-va.z,va.y,ga.z,0,-ga.x,_a.z,0,-_a.x,va.z,0,-va.x,-ga.y,ga.x,0,-_a.y,_a.x,0,-va.y,va.x,0];return!Ca(t,pa,ma,ha,ba)||(t=[1,0,0,0,1,0,0,0,1],!Ca(t,pa,ma,ha,ba))?!1:(xa.crossVectors(ga,_a),t=[xa.x,xa.y,xa.z],Ca(t,pa,ma,ha,ba))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,da).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(da).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(ua[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ua[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ua[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ua[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ua[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ua[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ua[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ua[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ua)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},ua=[new F,new F,new F,new F,new F,new F,new F,new F],da=new F,fa=new la,pa=new F,ma=new F,ha=new F,ga=new F,_a=new F,va=new F,ya=new F,ba=new F,xa=new F,Sa=new F;function Ca(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){Sa.fromArray(e,a);let o=i.x*Math.abs(Sa.x)+i.y*Math.abs(Sa.y)+i.z*Math.abs(Sa.z),s=t.dot(Sa),c=n.dot(Sa),l=r.dot(Sa);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var wa=new F,Ta=new P,Ea=0,eo=class extends an{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Ea++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=bt,this.updateRanges=[],this.gpuType=h,this.version=0,this._normalizationScale=e===void 0?void 0:fn(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Ta.fromBufferAttribute(this,t),Ta.applyMatrix3(e),this.setXY(t,Ta.x,Ta.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)wa.fromBufferAttribute(this,t),wa.applyMatrix3(e),this.setXYZ(t,wa.x,wa.y,wa.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)wa.fromBufferAttribute(this,t),wa.applyMatrix4(e),this.setXYZ(t,wa.x,wa.y,wa.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)wa.fromBufferAttribute(this,t),wa.applyNormalMatrix(e),this.setXYZ(t,wa.x,wa.y,wa.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)wa.fromBufferAttribute(this,t),wa.transformDirection(e),this.setXYZ(t,wa.x,wa.y,wa.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?pn(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?mn(e,this.array):Math.round(e*t)}},to=class extends eo{constructor(e,t,n){super(new Uint16Array(e),t,n)}},no=class extends eo{constructor(e,t,n){super(new Uint32Array(e),t,n)}},ro=class extends eo{constructor(e,t,n){super(new Float32Array(e),t,n)}},io=new la,ao=new F,oo=new F,so=class{constructor(e=new F,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?io.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?e.makeEmpty():(e.set(this.center,this.center),e.expandByScalar(this.radius)),e}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ao.subVectors(e,this.center);let t=ao.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(ao,n/e),this.radius+=n}return this}union(e){return e.isEmpty()||(this.isEmpty()?this.copy(e):this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(oo.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ao.copy(e.center).add(oo)),this.expandByPoint(ao.copy(e.center).sub(oo)))),this}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},co=0,lo=new dr,uo=new di,fo=new F,po=new la,mo=new la,ho=new F,go=class e extends an{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:co++}),this.uuid=ln(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(function(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}(e)?no:to)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new vn().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return lo.makeRotationFromQuaternion(e),this.applyMatrix4(lo),this}rotateX(e){return lo.makeRotationX(e),this.applyMatrix4(lo),this}rotateY(e){return lo.makeRotationY(e),this.applyMatrix4(lo),this}rotateZ(e){return lo.makeRotationZ(e),this.applyMatrix4(lo),this}translate(e,t,n){return lo.makeTranslation(e,t,n),this.applyMatrix4(lo),this}scale(e,t,n){return lo.makeScale(e,t,n),this.applyMatrix4(lo),this}lookAt(e){return uo.lookAt(e),uo.updateMatrix(),this.applyMatrix4(uo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(fo).negate(),this.translate(fo.x,fo.y,fo.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new ro(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&en(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new la);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)tn(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];po.setFromBufferAttribute(n),this.morphTargetsRelative?(ho.addVectors(this.boundingBox.min,po.min),this.boundingBox.expandByPoint(ho),ho.addVectors(this.boundingBox.max,po.max),this.boundingBox.expandByPoint(ho)):(this.boundingBox.expandByPoint(po.min),this.boundingBox.expandByPoint(po.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&tn(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new so);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)tn(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new F,1/0);else if(e){let n=this.boundingSphere.center;if(po.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];mo.setFromBufferAttribute(n),this.morphTargetsRelative?(ho.addVectors(po.min,mo.min),po.expandByPoint(ho),ho.addVectors(po.max,mo.max),po.expandByPoint(ho)):(po.expandByPoint(mo.min),po.expandByPoint(mo.max))}po.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)ho.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(ho));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)ho.fromBufferAttribute(a,t),o&&(fo.fromBufferAttribute(e,t),ho.add(fo)),r=Math.max(r,n.distanceToSquared(ho))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&tn(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){tn(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new eo(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new F,s[e]=new F;let l=new F,u=new F,d=new F,f=new P,p=new P,m=new P,h=new F,g=new F;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=r+i;t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new F,b=new F,x=new F,S=new F;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new eo(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new F,i=new F,a=new F,o=new F,s=new F,c=new F,l=new F,u=new F;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)ho.fromBufferAttribute(e,t),ho.normalize(),e.setXYZ(t,ho.x,ho.y,ho.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new eo(a,r,i)}if(this.index===null)return en(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},_o=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e===void 0?0:e.length/t,this.usage=bt,this.updateRanges=[],this.version=0,this.uuid=ln()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,i=this.stride;r<i;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=vo(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),r=new this.constructor(n,this.stride);return r.setUsage(this.usage),r}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=vo(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function vo(e){return e.buffer._uuid===void 0&&(e.buffer._uuid=ln()),e.byteOffset===0&&e.byteLength===e.buffer.byteLength?e.buffer._uuid:e.buffer._uuid+`:`+e.byteOffset+`:`+e.byteLength}var yo=new F,bo=class e{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name=``,this.data=e,this.itemSize=t,this.offset=n,this.normalized=r,this._normalizationScale=e===void 0?void 0:fn(e.array)}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)yo.fromBufferAttribute(this,t),yo.applyMatrix4(e),this.setXYZ(t,yo.x,yo.y,yo.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)yo.fromBufferAttribute(this,t),yo.applyNormalMatrix(e),this.setXYZ(t,yo.x,yo.y,yo.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)yo.fromBufferAttribute(this,t),yo.transformDirection(e),this.setXYZ(t,yo.x,yo.y,yo.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=i,this}clone(t){if(t===void 0){Tt(`InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return new eo(new this.array.constructor(e),this.itemSize,this.normalized)}return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new e(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Tt(`InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t===void 0?pn(e,this.data.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?mn(e,this.data.array):Math.round(e*t)}},xo=new F,So=new F,Co=new vn,wo=class{constructor(e=new F(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=xo.subVectors(n,t).cross(So.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(xo),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Co.getNormalMatrix(e),r=this.coplanarPoint(xo).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},To=0,Eo=class extends an{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:To++}),this.uuid=ln(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new yi(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=yt,this.stencilZFail=yt,this.stencilZPass=yt,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){en(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?en(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new yi().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new wo().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new P().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new P().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},es=class extends Eo{constructor(e){super(),this.isSpriteMaterial=!0,this.type=`SpriteMaterial`,this.color=new yi(0xffffff),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},ts,ns=new F,rs=new F,is=new F,as=new P,os=new P,ss=new dr,cs=new F,ls=new F,us=new F,ds=new P,fs=new P,ps=new P,ms=class extends di{constructor(e=new es){if(super(),this.isSprite=!0,this.type=`Sprite`,ts===void 0){ts=new go;let e=new _o(new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),5);ts.setIndex([0,1,2,0,2,3]),ts.setAttribute(`position`,new bo(e,3,0,!1)),ts.setAttribute(`uv`,new bo(e,2,3,!1))}this.geometry=ts,this.material=e,this.center=new P(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&tn(`Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.`),rs.setFromMatrixScale(this.matrixWorld),ss.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),is.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&rs.multiplyScalar(-is.z);let n=this.material.rotation,r,i;n!==0&&(i=Math.cos(n),r=Math.sin(n));let a=this.center;hs(cs.set(-.5,-.5,0),is,a,rs,r,i),hs(ls.set(.5,-.5,0),is,a,rs,r,i),hs(us.set(.5,.5,0),is,a,rs,r,i),ds.set(0,0),fs.set(1,0),ps.set(1,1);let o=e.ray.intersectTriangle(cs,ls,us,!1,ns);if(o===null&&(hs(ls.set(-.5,.5,0),is,a,rs,r,i),fs.set(0,1),(o=e.ray.intersectTriangle(cs,us,ls,!1,ns))===null))return;let s=e.ray.origin.distanceTo(ns);s<e.near||s>e.far||t.push({distance:s,point:ns.clone(),uv:ca.getInterpolation(ns,cs,ls,us,ds,fs,ps,new P),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t}};function hs(e,t,n,r,i,a){as.subVectors(e,n).addScalar(.5).multiply(r),i===void 0?os.copy(as):(os.x=a*as.x-i*as.y,os.y=i*as.x+a*as.y),e.copy(t),e.x+=os.x,e.y+=os.y,e.applyMatrix4(ss)}var gs=new F,_s=new F,vs=new F,ys=new F,t=class{constructor(e=new F,t=new F(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,gs)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=gs.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(gs.copy(this.origin).addScaledVector(this.direction,t),gs.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){_s.copy(e).add(t).multiplyScalar(.5),vs.copy(t).sub(e).normalize(),ys.copy(this.origin).sub(_s);let i=e.distanceTo(t)*.5,a=-this.direction.dot(vs),o=ys.dot(this.direction),s=-ys.dot(vs),c=ys.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(_s).addScaledVector(vs,d),f}intersectSphere(e,t){if(e.radius<0)return null;gs.subVectors(e.center,this.origin);let n=gs.dot(this.direction),r=gs.dot(gs)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,gs)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,O,ee,k,te,ne,re;if(y>=b&&y>=x?(w=s,D=u,k=p,re=g,s>=0?(S=c,C=l,T=d,E=f,O=m,ee=h,te=_,ne=v):(S=l,C=c,T=f,E=d,O=h,ee=m,te=v,ne=_)):b>=x?(w=c,D=d,k=m,re=_,c>=0?(S=l,C=s,T=f,E=u,O=h,ee=p,te=v,ne=g):(S=s,C=l,T=u,E=f,O=p,ee=h,te=g,ne=v)):(w=l,D=f,k=h,re=v,l>=0?(S=s,C=c,T=u,E=d,O=p,ee=m,te=g,ne=_):(S=c,C=s,T=d,E=u,O=m,ee=p,te=_,ne=g)),w===0)return null;let A=S/w,ie=C/w,ae=1/w,oe=T-A*D,j=E-ie*D,se=O-A*k,ce=ee-ie*k,le=te-A*re,ue=ne-ie*re,de=le*ce-ue*se,fe=oe*ue-j*le,pe=se*j-ce*oe;if(r){if(de<0||fe<0||pe<0)return null}else if((de<0||fe<0||pe<0)&&(de>0||fe>0||pe>0))return null;let me=de+fe+pe;if(me===0)return null;let he=ae*(de*D+fe*k+pe*re);return(me>0?he<0:he>0)?null:this.at(he/me,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},xs=class extends Eo{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new yi(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new xr,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Ss=new dr,Cs=new t,ws=new so,Ts=new F,Es=new F,ec=new F,tc=new F,nc=new F,rc=new F,ic=new F,ac=new F,I=class extends di{constructor(e=new go,t=new xs){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,i=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(i&&o){rc.set(0,0,0);for(let n=0,r=i.length;n<r;n++){let r=o[n],s=i[n];r!==0&&(nc.fromBufferAttribute(s,e),a?rc.addScaledVector(nc,r):rc.addScaledVector(nc.sub(t),r))}t.add(rc)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ws.copy(n.boundingSphere),ws.applyMatrix4(i),Cs.copy(e.ray).recast(e.near),ws.containsPoint(Cs.origin)===!1&&(Cs.intersectSphere(ws,Ts)===null||Cs.origin.distanceToSquared(Ts)>(e.far-e.near)**2)||(Ss.copy(i).invert(),Cs.copy(e.ray).applyMatrix4(Ss),(n.boundingBox===null||Cs.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,Cs)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);(r=oc(this,p,e,n,c,l,u,a,d,f))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);(r=oc(this,a,e,n,c,l,u,i,s,f))&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;(r=oc(this,p,e,n,c,l,u,a,s,d))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;(r=oc(this,a,e,n,c,l,u,i,o,d))&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function oc(e,t,n,r,i,a,o,s,c,l){e.getVertexPosition(s,Es),e.getVertexPosition(c,ec),e.getVertexPosition(l,tc);let u=function(e,t,n,r,i,a,o,s){if((t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s))===null)return null;ac.copy(s),ac.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(ac);return c<n.near||c>n.far?null:{distance:c,point:ac.clone(),object:e}}(e,t,n,r,Es,ec,tc,ic);if(u){let e=new F;ca.getBarycoord(ic,Es,ec,tc,e),i&&(u.uv=ca.getInterpolatedAttribute(i,s,c,l,e,new P)),a&&(u.uv1=ca.getInterpolatedAttribute(a,s,c,l,e,new P)),o&&(u.normal=ca.getInterpolatedAttribute(o,s,c,l,e,new F),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let t={a:s,b:c,c:l,normal:new F,materialIndex:0};ca.getNormal(Es,ec,tc,t.normal),u.face=t,u.barycoord=e}return u}var sc=class extends ar{constructor(e=null,t=1,n=1,r,i,a,o,s,c=od,l=od,u,d){super(null,a,o,s,c,l,r,i,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},cc=new so,lc=new P(.5,.5),uc=new F,dc=class{constructor(e=new wo,t=new wo,n=new wo,r=new wo,i=new wo,a=new wo){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=St,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),cc.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),cc.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(cc)}intersectsSprite(e){return cc.center.set(0,0,0),cc.radius=.7071067811865476+lc.distanceTo(e.center),cc.applyMatrix4(e.matrixWorld),this.intersectsSphere(cc)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(uc.x=r.normal.x>0?e.max.x:e.min.x,uc.y=r.normal.y>0?e.max.y:e.min.y,uc.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(uc)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},fc=new dr,pc=class e{constructor(){this.coordinateSystem=St,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];fc.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new dc),n[e].setFromProjectionMatrix(fc,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new dc),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},mc=class extends Eo{constructor(e){super(),this.isLineBasicMaterial=!0,this.type=`LineBasicMaterial`,this.color=new yi(0xffffff),this.map=null,this.linewidth=1,this.linecap=`round`,this.linejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},hc=new F,gc=new F,_c=new dr,vc=new t,yc=new so,bc=new F,xc=new F,Sc=class extends di{constructor(e=new go,t=new mc){super(),this.isLine=!0,this.type=`Line`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let e=1,r=t.count;e<r;e++)hc.fromBufferAttribute(t,e-1),gc.fromBufferAttribute(t,e),n[e]=n[e-1],n[e]+=hc.distanceTo(gc);e.setAttribute(`lineDistance`,new ro(n,1))}else en(`Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),yc.copy(n.boundingSphere),yc.applyMatrix4(r),yc.radius+=i,e.ray.intersectsSphere(yc)===!1)return;_c.copy(r).invert(),vc.copy(e.ray).applyMatrix4(_c);let o=i/((this.scale.x+this.scale.y+this.scale.z)/3),s=o*o,c=this.isLineSegments?2:1,l=n.index,u=n.attributes.position;if(l!==null){let n=Math.max(0,a.start),r=Math.min(l.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=l.getX(i),r=l.getX(i+1),a=Cc(this,e,vc,s,n,r,i);a&&t.push(a)}if(this.isLineLoop){let i=l.getX(r-1),a=l.getX(n),o=Cc(this,e,vc,s,i,a,r-1);o&&t.push(o)}}else{let n=Math.max(0,a.start),r=Math.min(u.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=Cc(this,e,vc,s,i,i+1,i);n&&t.push(n)}if(this.isLineLoop){let i=Cc(this,e,vc,s,r-1,n,r-1);i&&t.push(i)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function Cc(e,t,n,r,i,a,o){let s=e.geometry.attributes.position;if(hc.fromBufferAttribute(s,i),gc.fromBufferAttribute(s,a),n.distanceSqToSegment(hc,gc,bc,xc)>r)return;bc.applyMatrix4(e.matrixWorld);let c=t.ray.origin.distanceTo(bc);if(!(c<t.near||c>t.far))return{distance:c,point:xc.clone().applyMatrix4(e.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:e}}var wc=new F,Tc=new F,Ec=class extends Sc{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type=`LineSegments`}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let e=0,r=t.count;e<r;e+=2)wc.fromBufferAttribute(t,e),Tc.fromBufferAttribute(t,e+1),n[e]=e===0?0:n[e-1],n[e+1]=n[e]+wc.distanceTo(Tc);e.setAttribute(`lineDistance`,new ro(n,1))}else en(`LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}},el=class extends Eo{constructor(e){super(),this.isPointsMaterial=!0,this.type=`PointsMaterial`,this.color=new yi(0xffffff),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},tl=new dr,nl=new t,rl=new so,il=new F,al=class extends di{constructor(e=new go,t=new el){super(),this.isPoints=!0,this.type=`Points`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),rl.copy(n.boundingSphere),rl.applyMatrix4(r),rl.radius+=i,e.ray.intersectsSphere(rl)===!1)return;tl.copy(r).invert(),nl.copy(e.ray).applyMatrix4(tl);let o=i/((this.scale.x+this.scale.y+this.scale.z)/3),s=o*o,c=n.index,l=n.attributes.position;if(c!==null){let n=Math.max(0,a.start),i=Math.min(c.count,a.start+a.count);for(let a=n,o=i;a<o;a++){let n=c.getX(a);il.fromBufferAttribute(l,n),ol(il,n,s,r,e,t,this)}}else{let n=Math.max(0,a.start),i=Math.min(l.count,a.start+a.count);for(let a=n,o=i;a<o;a++)il.fromBufferAttribute(l,a),ol(il,a,s,r,e,t,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function ol(e,t,n,r,i,a,o){let s=nl.distanceSqToPoint(e);if(s<n){let n=new F;nl.closestPointToPoint(e,n),n.applyMatrix4(r);let c=i.ray.origin.distanceTo(n);if(c<i.near||c>i.far)return;a.push({distance:c,distanceToRay:Math.sqrt(s),point:n,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var sl=class extends ar{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},cl=class extends ar{constructor(e,t,n,r,i,a,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},ll=class extends ar{constructor(e,t,n=m,r,i,a,o=od,s=od,c,l=T,u=1){if(l!==1026&&l!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:u},r,i,a,o,s,l,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new tr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},ul=class extends ll{constructor(e,t=m,n=301,r,i,a=od,o=od,s,c=T){let l={width:e,height:e,depth:1},u=[l,l,l,l,l,l];super(e,e,t,n,r,i,a,o,s,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},dl=class extends ar{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},fl=class e extends go{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new ro(c,3)),this.setAttribute(`normal`,new ro(l,3)),this.setAttribute(`uv`,new ro(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new F;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},pl=class e extends go{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;(function(){let a=new F,_=new F,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let n=0;n<r;n++)for(let r=0;r<i;r++){let a=m[r][n],o=m[r+1][n],s=m[r+1][n+1],c=m[r][n+1];(e>0||r!==0)&&(l.push(a,o,c),v+=3),(t>0||r!==i-1)&&(l.push(o,s,c),v+=3)}c.addGroup(g,v,0),g+=v})(),a===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(l),this.setAttribute(`position`,new ro(u,3)),this.setAttribute(`normal`,new ro(d,3)),this.setAttribute(`uv`,new ro(f,2));function _(n){let i=p,a=new P,m=new F,_=0,v=n===!0?e:t,y=n===!0?1:-1;for(let e=1;e<=r;e++)u.push(0,h*y,0),d.push(0,y,0),f.push(.5,.5),p++;let b=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*y,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,y,0),a.x=n*.5+.5,a.y=i*.5*y+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=b+e;n===!0?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,n===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},ml=class e extends go{constructor(e=[],t=[],n=1,r=0){super(),this.type=`PolyhedronGeometry`,this.parameters={vertices:e,indices:t,radius:n,detail:r};let i=[],a=[];(function(e){let n=new F,r=new F,i=new F;for(let a=0;a<t.length;a+=3)c(t[a+0],n),c(t[a+1],r),c(t[a+2],i),o(n,r,i,e)})(r),function(e){let t=new F;for(let n=0;n<i.length;n+=3)t.x=i[n+0],t.y=i[n+1],t.z=i[n+2],t.normalize().multiplyScalar(e),i[n+0]=t.x,i[n+1]=t.y,i[n+2]=t.z}(n),function(){let e=new F;for(let t=0;t<i.length;t+=3){e.x=i[t+0],e.y=i[t+1],e.z=i[t+2];let n=u(e)/2/Math.PI+.5,r=d(e)/Math.PI+.5;a.push(n,1-r)}(function(){let e=new F,t=new F,n=new F,r=new F,o=new P,s=new P,c=new P;for(let d=0,f=0;d<i.length;d+=9,f+=6){e.set(i[d+0],i[d+1],i[d+2]),t.set(i[d+3],i[d+4],i[d+5]),n.set(i[d+6],i[d+7],i[d+8]),o.set(a[f+0],a[f+1]),s.set(a[f+2],a[f+3]),c.set(a[f+4],a[f+5]),r.copy(e).add(t).add(n).divideScalar(3);let p=u(r);l(o,f+0,e,p),l(s,f+2,t,p),l(c,f+4,n,p)}})(),function(){for(let e=0;e<a.length;e+=6){let t=a[e+0],n=a[e+2],r=a[e+4];Math.max(t,n,r)>.9&&Math.min(t,n,r)<.1&&(t<.2&&(a[e+0]+=1),n<.2&&(a[e+2]+=1),r<.2&&(a[e+4]+=1))}}()}(),this.setAttribute(`position`,new ro(i,3)),this.setAttribute(`normal`,new ro(i.slice(),3)),this.setAttribute(`uv`,new ro(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(e,t,n,r){let i=r+1,a=[];for(let r=0;r<=i;r++){a[r]=[];let o=e.clone().lerp(n,r/i),s=t.clone().lerp(n,r/i),c=i-r;for(let e=0;e<=c;e++)e===0&&r===i?a[r][e]=o:a[r][e]=o.clone().lerp(s,e/c)}for(let e=0;e<i;e++)for(let t=0;t<2*(i-e)-1;t++){let n=Math.floor(t/2);t%2==0?(s(a[e][n+1]),s(a[e+1][n]),s(a[e][n])):(s(a[e][n+1]),s(a[e+1][n+1]),s(a[e+1][n]))}}function s(e){i.push(e.x,e.y,e.z)}function c(t,n){let r=t*3;n.x=e[r+0],n.y=e[r+1],n.z=e[r+2]}function l(e,t,n,r){r<0&&e.x===1&&(a[t]=e.x-1),n.x===0&&n.z===0&&(a[t]=r/2/Math.PI+.5)}function u(e){return Math.atan2(e.z,-e.x)}function d(e){return Math.atan2(-e.y,Math.sqrt(e.x*e.x+e.z*e.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.vertices,t.indices,t.radius,t.detail)}};function hl(e,t,n=2){let r=t&&t.length,i=r?t[0]*n:e.length,a=gl(e,0,i,n,!0),o=[],s,c,l;if(!a||a.next===a.prev)return o;if(r&&(a=function(e,t,n,r){let i=[];for(let n=0,a=t.length;n<a;n++){let o=gl(e,t[n]*r,n<a-1?t[n+1]*r:e.length,r,!1);o===o.next&&(o.steiner=!0),i.push(eu(o))}i.sort(Cl);for(let e=0;e<i.length;e++)n=wl(i[e],n);return n}(e,t,a,n)),e.length>80*n){s=e[0],c=e[1];let t=s,r=c;for(let a=n;a<i;a+=n){let n=e[a],i=e[a+1];n<s&&(s=n),i<c&&(c=i),n>t&&(t=n),i>r&&(r=i)}l=Math.max(t-s,r-c),l=l===0?0:32767/l}return vl(a,o,n,s,c,l,0),o}function gl(e,t,n,r,i){let a;if(i===function(e,t,n,r){let i=0;for(let a=t,o=n-r;a<n;a+=r)i+=(e[o]-e[a])*(e[a+1]+e[o+1]),o=a;return i}(e,t,n,r)>0)for(let i=t;i<n;i+=r)a=du(i/r|0,e[i],e[i+1],a);else for(let i=n-r;i>=t;i-=r)a=du(i/r|0,e[i],e[i+1],a);return a&&au(a,a.next)&&(fu(a),a=a.next),a}function _l(e,t){if(!e)return e;t||=e;let n=e,r;do if(r=!1,!n.steiner&&(au(n,n.next)||iu(n.prev,n,n.next)===0)){if(fu(n),(n=t=n.prev)===n.next)break;r=!0}else n=n.next;while(r||n!==t);return t}function vl(e,t,n,r,i,a,o){if(!e)return;!o&&a&&function(e,t,n,r){let i=e;do i.z===0&&(i.z=El(i.x,i.y,t,n,r)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==e);i.prevZ.nextZ=null,i.prevZ=null,function(e){let t,n=1;do{let r=e,i;e=null;let a=null;for(t=0;r;){t++;let o=r,s=0;for(let e=0;e<n&&(s++,o=o.nextZ);e++);let c=n;for(;s>0||c>0&&o;)s!==0&&(c===0||!o||r.z<=o.z)?(i=r,r=r.nextZ,s--):(i=o,o=o.nextZ,c--),a?a.nextZ=i:e=i,i.prevZ=a,a=i;r=o}a.nextZ=null,n*=2}while(t>1);return e}(i)}(e,r,i,a);let s=e;for(;e.prev!==e.next;){let c=e.prev,l=e.next;if(a?bl(e,r,i,a):yl(e))t.push(c.i,e.i,l.i),fu(e),e=l.next,s=l.next;else if((e=l)===s){o?o===1?(e=xl(_l(e),t),vl(e,t,n,r,i,a,2)):o===2&&Sl(e,t,n,r,i,a):vl(_l(e),t,n,r,i,a,1);break}}}function yl(e){let t=e.prev,n=e.next;if(iu(t,e,n)>=0)return!1;let r=t.x,i=e.x,a=n.x,o=t.y,s=e.y,c=n.y,l=Math.min(r,i,a),u=Math.min(o,s,c),d=Math.max(r,i,a),f=Math.max(o,s,c),p=n.next;for(;p!==t;){if(p.x>=l&&p.x<=d&&p.y>=u&&p.y<=f&&nu(r,o,i,s,a,c,p.x,p.y)&&iu(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function bl(e,t,n,r){let i=e.prev,a=e.next;if(iu(i,e,a)>=0)return!1;let o=i.x,s=e.x,c=a.x,l=i.y,u=e.y,d=a.y,f=Math.min(o,s,c),p=Math.min(l,u,d),m=Math.max(o,s,c),h=Math.max(l,u,d),g=El(f,p,t,n,r),_=El(m,h,t,n,r),v=e.prevZ,y=e.nextZ;for(;v&&v.z>=g&&y&&y.z<=_;){if(v.x>=f&&v.x<=m&&v.y>=p&&v.y<=h&&v!==i&&v!==a&&nu(o,l,s,u,c,d,v.x,v.y)&&iu(v.prev,v,v.next)>=0||(v=v.prevZ,y.x>=f&&y.x<=m&&y.y>=p&&y.y<=h&&y!==i&&y!==a&&nu(o,l,s,u,c,d,y.x,y.y)&&iu(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;v&&v.z>=g;){if(v.x>=f&&v.x<=m&&v.y>=p&&v.y<=h&&v!==i&&v!==a&&nu(o,l,s,u,c,d,v.x,v.y)&&iu(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;y&&y.z<=_;){if(y.x>=f&&y.x<=m&&y.y>=p&&y.y<=h&&y!==i&&y!==a&&nu(o,l,s,u,c,d,y.x,y.y)&&iu(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function xl(e,t){let n=e;do{let r=n.prev,i=n.next.next;!au(r,i)&&ou(r,n,n.next,i)&&lu(r,i)&&lu(i,r)&&(t.push(r.i,n.i,i.i),fu(n),fu(n.next),n=e=i),n=n.next}while(n!==e);return _l(n)}function Sl(e,t,n,r,i,a){let o=e;do{let e=o.next.next;for(;e!==o.prev;){if(o.i!==e.i&&ru(o,e)){let s=uu(o,e);o=_l(o,o.next),s=_l(s,s.next),vl(o,t,n,r,i,a,0),vl(s,t,n,r,i,a,0);return}e=e.next}o=o.next}while(o!==e)}function Cl(e,t){let n=e.x-t.x;return n===0&&(n=e.y-t.y)===0&&(n=(e.next.y-e.y)/(e.next.x-e.x)-(t.next.y-t.y)/(t.next.x-t.x)),n}function wl(e,t){let n=function(e,t){let n=t,r=e.x,i=e.y,a=-1/0,o;if(au(e,n))return n;do{if(au(e,n.next))return n.next;if(i<=n.y&&i>=n.next.y&&n.next.y!==n.y){let e=n.x+(i-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(e<=r&&e>a&&(a=e,o=n.x<n.next.x?n:n.next,e===r))return o}n=n.next}while(n!==t);if(!o)return null;let s=o,c=o.x,l=o.y,u=1/0;n=o;do{if(r>=n.x&&n.x>=c&&r!==n.x&&tu(i<l?r:a,i,c,l,i<l?a:r,i,n.x,n.y)){let t=Math.abs(i-n.y)/(r-n.x);lu(n,e)&&(t<u||t===u&&(n.x>o.x||n.x===o.x&&Tl(o,n)))&&(o=n,u=t)}n=n.next}while(n!==s);return o}(e,t);if(!n)return t;let r=uu(n,e);return _l(r,r.next),_l(n,n.next)}function Tl(e,t){return iu(e.prev,e,t.prev)<0&&iu(t.next,e,e.next)<0}function El(e,t,n,r,i){return e=(e-n)*i|0,t=(t-r)*i|0,e=(e|e<<8)&0xff00ff,e=(e|e<<4)&0xf0f0f0f,e=(e|e<<2)&858993459,e=(e|e<<1)&0x55555555,t=(t|t<<8)&0xff00ff,t=(t|t<<4)&0xf0f0f0f,t=(t|t<<2)&858993459,t=(t|t<<1)&0x55555555,e|t<<1}function eu(e){let t=e,n=e;do(t.x<n.x||t.x===n.x&&t.y<n.y)&&(n=t),t=t.next;while(t!==e);return n}function tu(e,t,n,r,i,a,o,s){return(i-o)*(t-s)>=(e-o)*(a-s)&&(e-o)*(r-s)>=(n-o)*(t-s)&&(n-o)*(a-s)>=(i-o)*(r-s)}function nu(e,t,n,r,i,a,o,s){return(e!==o||t!==s)&&tu(e,t,n,r,i,a,o,s)}function ru(e,t){return e.next.i!==t.i&&e.prev.i!==t.i&&!function(e,t){let n=e;do{if(n.i!==e.i&&n.next.i!==e.i&&n.i!==t.i&&n.next.i!==t.i&&ou(n,n.next,e,t))return!0;n=n.next}while(n!==e);return!1}(e,t)&&(lu(e,t)&&lu(t,e)&&function(e,t){let n=e,r=!1,i=(e.x+t.x)/2,a=(e.y+t.y)/2;do n.y>a!=n.next.y>a&&n.next.y!==n.y&&i<(n.next.x-n.x)*(a-n.y)/(n.next.y-n.y)+n.x&&(r=!r),n=n.next;while(n!==e);return r}(e,t)&&(iu(e.prev,e,t.prev)||iu(e,t.prev,t))||au(e,t)&&iu(e.prev,e,e.next)>0&&iu(t.prev,t,t.next)>0)}function iu(e,t,n){return(t.y-e.y)*(n.x-t.x)-(t.x-e.x)*(n.y-t.y)}function au(e,t){return e.x===t.x&&e.y===t.y}function ou(e,t,n,r){let i=cu(iu(e,t,n)),a=cu(iu(e,t,r)),o=cu(iu(n,r,e)),s=cu(iu(n,r,t));return!!(i!==a&&o!==s||i===0&&su(e,n,t)||a===0&&su(e,r,t)||o===0&&su(n,e,r)||s===0&&su(n,t,r))}function su(e,t,n){return t.x<=Math.max(e.x,n.x)&&t.x>=Math.min(e.x,n.x)&&t.y<=Math.max(e.y,n.y)&&t.y>=Math.min(e.y,n.y)}function cu(e){return e>0?1:e<0?-1:0}function lu(e,t){return iu(e.prev,e,e.next)<0?iu(e,t,e.next)>=0&&iu(e,e.prev,t)>=0:iu(e,t,e.prev)<0||iu(e,e.next,t)<0}function uu(e,t){let n=pu(e.i,e.x,e.y),r=pu(t.i,t.x,t.y),i=e.next,a=t.prev;return e.next=t,t.prev=e,n.next=i,i.prev=n,r.next=n,n.prev=r,a.next=r,r.prev=a,r}function du(e,t,n,r){let i=pu(e,t,n);return r?(i.next=r.next,i.prev=r,r.next.prev=i,r.next=i):(i.prev=i,i.next=i),i}function fu(e){e.next.prev=e.prev,e.prev.next=e.next,e.prevZ&&(e.prevZ.nextZ=e.nextZ),e.nextZ&&(e.nextZ.prevZ=e.prevZ)}function pu(e,t,n){return{i:e,x:t,y:n,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}var mu=class{static triangulate(e,t,n=2){return hl(e,t,n)}},hu=class e{static area(e){let t=e.length,n=0;for(let r=t-1,i=0;i<t;r=i++)n+=e[r].x*e[i].y-e[i].x*e[r].y;return n*.5}static isClockWise(t){return e.area(t)<0}static triangulateShape(e,t){let n=[],r=[],i=[];gu(e),_u(n,e);let a=e.length;t.forEach(gu);for(let e=0;e<t.length;e++)r.push(a),a+=t[e].length,_u(n,t[e]);let o=mu.triangulate(n,r);for(let e=0;e<o.length;e+=3)i.push(o.slice(e,e+3));return i}};function gu(e){let t=e.length;t>2&&e[t-1].equals(e[0])&&e.pop()}function _u(e,t){for(let n=0;n<t.length;n++)e.push(t[n].x),e.push(t[n].y)}var vu=class e extends ml{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1];super(r,[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type=`IcosahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},yu=class e extends go{constructor(e=[new P(0,-.5),new P(.5,0),new P(0,.5)],t=12,n=0,r=Math.PI*2){super(),this.type=`LatheGeometry`,this.parameters={points:e,segments:t,phiStart:n,phiLength:r},t=Math.floor(t),r=un(r,0,Math.PI*2);let i=[],a=[],o=[],s=[],c=[],l=1/t,u=new F,d=new P,f=new F,p=new F,m=new F,h=0,g=0;for(let t=0;t<=e.length-1;t++)switch(t){case 0:h=e[t+1].x-e[t].x,g=e[t+1].y-e[t].y,f.x=+g,f.y=-h,f.z=g*0,m.copy(f),f.normalize(),s.push(f.x,f.y,f.z);break;case e.length-1:m.normalize(),s.push(m.x,m.y,m.z);break;default:h=e[t+1].x-e[t].x,g=e[t+1].y-e[t].y,f.x=+g,f.y=-h,f.z=g*0,p.copy(f),f.x+=m.x,f.y+=m.y,f.z+=m.z,f.normalize(),s.push(f.x,f.y,f.z),m.copy(p)}for(let i=0;i<=t;i++){let f=n+i*l*r,p=Math.sin(f),m=Math.cos(f);for(let n=0;n<=e.length-1;n++){u.x=e[n].x*p,u.y=e[n].y,u.z=e[n].x*m,a.push(u.x,u.y,u.z),d.x=i/t,d.y=n/(e.length-1),o.push(d.x,d.y);let r=s[3*n+0]*p,l=s[3*n+1],f=s[3*n+0]*m;c.push(r,l,f)}}for(let n=0;n<t;n++)for(let t=0;t<e.length-1;t++){let r=t+n*e.length,a=r+e.length,o=r+e.length+1,s=r+1;i.push(r,a,s),i.push(o,s,a)}this.setIndex(i),this.setAttribute(`position`,new ro(a,3)),this.setAttribute(`uv`,new ro(o,2)),this.setAttribute(`normal`,new ro(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.points,t.segments,t.phiStart,t.phiLength)}},bu=class e extends ml{constructor(e=1,t=0){super([1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2],e,t),this.type=`OctahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},xu=class e extends go{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new ro(p,3)),this.setAttribute(`normal`,new ro(m,3)),this.setAttribute(`uv`,new ro(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},Su=class e extends go{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new F,d=new F,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=a+_*o,y=e*Math.cos(v),b=Math.sqrt(e*e-y*y),x=0;f===0&&a===0?x=.5/t:f===n&&s===Math.PI&&(x=-.5/t);for(let e=0;e<=t;e++){let n=e/t,a=r+n*i;u.x=-b*Math.cos(a),u.y=y,u.z=b*Math.sin(a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(n+x,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new ro(p,3)),this.setAttribute(`normal`,new ro(m,3)),this.setAttribute(`uv`,new ro(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};function Cu(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(Tu(i))i.isRenderTargetTexture?(en(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(Tu(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function n(e){let t={};for(let n=0;n<e.length;n++){let r=Cu(e[n]);for(let e in r)t[e]=r[e]}return t}function Tu(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function Eu(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Sn.workingColorSpace}var ed={clone:Cu,merge:n},td=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,nd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,rd=class extends Eo{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=td,this.fragmentShader=nd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Cu(e.uniforms),this.uniformsGroups=function(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new yi().setHex(r.value);break;case`v2`:this.uniforms[n].value=new P().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new F().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new or().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new vn().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new dr().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},id=class extends rd{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},ad=class extends Eo{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type=`MeshStandardMaterial`,this.defines={STANDARD:``},this.color=new yi(0xffffff),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new yi(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new P(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new xr,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:``},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},r=class extends Eo{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type=`MeshLambertMaterial`,this.color=new yi(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new yi(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new P(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new xr,this.combine=0,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},sd=class extends Eo{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=ht,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},cd=class extends Eo{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function ld(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function ud(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var dd=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],(i=t[n-1])===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},fd=class extends dd{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:M,endingEnd:M}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case pt:i=e,o=2*t-n;break;case mt:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case pt:a=e,s=2*n-t;break;case mt:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},pd=class extends dd{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},md=class extends dd{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},hd=class extends dd{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=vd(n,t,g,y,r);i[p]=gd(x,o,_,b,m)}return i}};function gd(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function _d(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function vd(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=gd(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=_d(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var yd=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=ld(t,this.TimeBufferType),this.values=ld(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:ld(e.times,Array),values:ld(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),ud(e.settings)&&(n.settings={inTangents:ld(e.settings.inTangents,Array),outTangents:ld(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new md(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new pd(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new fd(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new hd(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case lt:t=this.InterpolantFactoryMethodDiscrete;break;case ut:t=this.InterpolantFactoryMethodLinear;break;case dt:t=this.InterpolantFactoryMethodSmooth;break;case ft:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return en(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return lt;case this.InterpolantFactoryMethodLinear:return ut;case this.InterpolantFactoryMethodSmooth:return dt;case this.InterpolantFactoryMethodBezier:return ft}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;ud(this.settings)&&(bd(this.settings.inTangents,e),bd(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;ud(this.settings)&&(xd(this.settings.inTangents,e),xd(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(tn(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(tn(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){tn(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){tn(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&ArrayBuffer.isView(r)&&!(r instanceof DataView))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){tn(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===dt,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,ud(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function bd(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function xd(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}yd.prototype.ValueTypeName=``,yd.prototype.TimeBufferType=Float32Array,yd.prototype.ValueBufferType=Float32Array,yd.prototype.DefaultInterpolation=ut;var Sd=class extends yd{constructor(e,t,n){super(e,t,n)}};Sd.prototype.ValueTypeName=`bool`,Sd.prototype.ValueBufferType=Array,Sd.prototype.DefaultInterpolation=lt,Sd.prototype.InterpolantFactoryMethodLinear=void 0,Sd.prototype.InterpolantFactoryMethodSmooth=void 0;var Cd=class extends yd{constructor(e,t,n,r){super(e,t,n,r)}};Cd.prototype.ValueTypeName=`color`;var wd=class extends yd{constructor(e,t,n,r){super(e,t,n,r)}};wd.prototype.ValueTypeName=`number`;var Td=class extends dd{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)hn.slerpFlat(i,0,a,c-o,a,c,s);return i}},Ed=class extends yd{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new Td(this.times,this.values,this.getValueSize(),e)}};Ed.prototype.ValueTypeName=`quaternion`,Ed.prototype.InterpolantFactoryMethodSmooth=void 0;var ef=class extends yd{constructor(e,t,n){super(e,t,n)}};ef.prototype.ValueTypeName=`string`,ef.prototype.ValueBufferType=Array,ef.prototype.DefaultInterpolation=lt,ef.prototype.InterpolantFactoryMethodLinear=void 0,ef.prototype.InterpolantFactoryMethodSmooth=void 0;var tf=class extends yd{constructor(e,t,n,r){super(e,t,n,r)}};tf.prototype.ValueTypeName=`vector`;var nf={enabled:!1,files:{},add:function(e,t){this.enabled!==!1&&(rf(e)||(this.files[e]=t))},get:function(e){if(this.enabled!==!1&&!rf(e))return this.files[e]},remove:function(e){delete this.files[e]},clear:function(){this.files={}}};function rf(e){try{let t=e.slice(e.indexOf(`:`)+1);return new URL(t).protocol===`blob:`}catch{return!1}}var af=new class{constructor(e,t,n){let r=this,i=!1,a=0,o=0,s,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(e){o++,i===!1&&r.onStart!==void 0&&r.onStart(e,a,o),i=!0},this.itemEnd=function(e){a++,r.onProgress!==void 0&&r.onProgress(e,a,o),a===o&&(i=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(e){r.onError!==void 0&&r.onError(e)},this.resolveURL=function(e){return e=e.normalize(`NFC`),s?s(e):e},this.setURLModifier=function(e){return s=e,this},this.addHandler=function(e,t){return c.push(e,t),this},this.removeHandler=function(e){let t=c.indexOf(e);return t!==-1&&c.splice(t,2),this},this.getHandler=function(e){for(let t=0,n=c.length;t<n;t+=2){let n=c[t],r=c[t+1];if(n.global&&(n.lastIndex=0),n.test(e))return r}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||=new AbortController,this._abortController}},of=class{constructor(e){this.manager=e===void 0?af:e,this.crossOrigin=`anonymous`,this.withCredentials=!1,this.path=``,this.resourcePath=``,this.requestHeader={},this.priority=`auto`,this.cache=`default`,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,i){n.load(e,r,t,i)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};of.DEFAULT_MATERIAL_NAME=`__DEFAULT`;var sf=new WeakMap,cf=class extends of{constructor(e){super(e)}load(e,t,n,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let i=this,a=nf.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)i.manager.itemStart(e),setTimeout(function(){t&&t(a),i.manager.itemEnd(e)},0);else{let e=sf.get(a);e===void 0&&(e=[],sf.set(a,e)),e.push({onLoad:t,onError:r})}return a}let o=Ct(`img`);function s(){l(),t&&t(this);let n=sf.get(this)||[];for(let e=0;e<n.length;e++){let t=n[e];t.onLoad&&t.onLoad(this)}sf.delete(this),i.manager.itemEnd(e)}function c(t){l(),r&&r(t),nf.remove(`image:${e}`);let n=sf.get(this)||[];for(let e=0;e<n.length;e++){let r=n[e];r.onError&&r.onError(t)}sf.delete(this),i.manager.itemError(e),i.manager.itemEnd(e)}function l(){o.removeEventListener(`load`,s,!1),o.removeEventListener(`error`,c,!1)}return o.addEventListener(`load`,s,!1),o.addEventListener(`error`,c,!1),e.slice(0,5)!==`data:`&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),nf.add(`image:${e}`,o),i.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}},lf=class extends di{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new yi(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},uf=new dr,df=new F,ff=new F,pf=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new P(512,512),this.mapType=l,this.map=null,this.mapPass=null,this.matrix=new dr,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new dc,this._frameExtents=new P(1,1),this._viewportCount=1,this._viewports=[new or(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;df.setFromMatrixPosition(e.matrixWorld),t.position.copy(df),ff.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(ff),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){uf.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(uf,e.coordinateSystem,e.reversedDepth);let i=this._frameExtents,a=r?r.z/i.x:1,o=r?r.w/i.y:1,s=r?r.x/i.x:0,c=r?r.y/i.y:0;e.coordinateSystem===2001||e.reversedDepth?t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(uf)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},mf=new F,hf=new hn,gf=new F,_f=class extends di{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new dr,this.projectionMatrix=new dr,this.projectionMatrixInverse=new dr,this.coordinateSystem=St,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(mf,hf,gf),gf.x===1&&gf.y===1&&gf.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(mf,hf,gf.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(mf,hf,gf),gf.x===1&&gf.y===1&&gf.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(mf,hf,gf.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},vf=new F,yf=new P,bf=new P,xf=class extends _f{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=cn*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(sn*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return cn*2*Math.atan(Math.tan(sn*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){vf.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(vf.x,vf.y).multiplyScalar(-e/vf.z),vf.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(vf.x,vf.y).multiplyScalar(-e/vf.z)}getViewSize(e,t){return this.getViewBounds(e,yf,bf),t.subVectors(bf,yf)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(sn*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Sf=class extends pf{constructor(){super(new xf(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=cn*2*e.angle*this.focus,r=this.mapSize.width/this.mapSize.height*this.aspect,i=e.distance||t.far;(n!==t.fov||r!==t.aspect||i!==t.far)&&(t.fov=n,t.aspect=r,t.far=i,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},Cf=class extends lf{constructor(e,t,n=0,r=Math.PI/3,i=0,a=2){super(e,t),this.isSpotLight=!0,this.type=`SpotLight`,this.position.copy(di.DEFAULT_UP),this.updateMatrix(),this.target=new di,this.distance=n,this.angle=r,this.penumbra=i,this.decay=a,this.map=null,this.shadow=new Sf}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},wf=class extends pf{constructor(){super(new xf(90,1,.5,500)),this.isPointLightShadow=!0}},Tf=class extends lf{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type=`PointLight`,this.distance=n,this.decay=r,this.shadow=new wf}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},Ef=class extends _f{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},ep=class extends pf{constructor(){super(new Ef(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},tp=class extends lf{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type=`DirectionalLight`,this.position.copy(di.DEFAULT_UP),this.updateMatrix(),this.target=new di,this.shadow=new ep}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},np=class extends lf{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type=`AmbientLight`}},rp=-90,ip=1,ap=class extends di{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new xf(rp,ip,e,t);r.layers=this.layers,this.add(r);let i=new xf(rp,ip,e,t);i.layers=this.layers,this.add(i);let a=new xf(rp,ip,e,t);a.layers=this.layers,this.add(a);let o=new xf(rp,ip,e,t);o.layers=this.layers,this.add(o);let s=new xf(rp,ip,e,t);s.layers=this.layers,this.add(s);let c=new xf(rp,ip,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},op=class extends xf{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},sp=RegExp(`[\\[\\]\\.:\\/]`,`g`),cp=`[^\\[\\]\\.:\\/]`,lp=`((?:WC+[\\/:])*)`.replace(`WC`,cp),up=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,cp),dp=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,cp),fp=RegExp(`^`+lp+`([^\\[\\]:\\/]+)?`+up+dp+`$`),pp=[`material`,`materials`,`bones`,`map`],mp=class{constructor(e,t,n){let r=n||hp.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},hp=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(sp,``)}static parseTrackName(e){let t=fp.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);pp.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){en(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){tn(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){tn(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){tn(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){tn(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){tn(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){tn(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){tn(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){tn(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){tn(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){tn(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};function gp(e,t,n,r){let i=function(e){switch(e){case l:case u:return{byteLength:1,components:1};case f:case d:case g:return{byteLength:2,components:1};case _:case v:return{byteLength:2,components:4};case m:case p:case h:return{byteLength:4,components:1};case b:case x:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}(r);switch(n){case S:return e*t;case D:case O:return e*t/i.components*i.byteLength;case ee:case k:return e*t*2/i.components*i.byteLength;case C:return e*t*3/i.components*i.byteLength;case w:case te:return e*t*4/i.components*i.byteLength;case ne:case re:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case A:case ie:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case oe:case se:return Math.max(e,16)*Math.max(t,8)/4;case ae:case j:return Math.max(e,8)*Math.max(t,8)/2;case ce:case le:case de:case fe:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case ue:case pe:case me:case he:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case ge:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case _e:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case ve:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case ye:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case be:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case xe:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case Se:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case Ce:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case we:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case Te:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case Ee:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case et:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case tt:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case nt:case rt:case it:return Math.ceil(e/4)*Math.ceil(t/4)*16;case at:case ot:return Math.ceil(e/4)*Math.ceil(t/4)*8;case st:case ct:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}hp.Composite=mp,hp.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},hp.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},hp.prototype.GetterByBindingType=[hp.prototype._getValue_direct,hp.prototype._getValue_array,hp.prototype._getValue_arrayElement,hp.prototype._getValue_toArray],hp.prototype.SetterByBindingTypeAndVersioning=[[hp.prototype._setValue_direct,hp.prototype._setValue_direct_setNeedsUpdate,hp.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[hp.prototype._setValue_array,hp.prototype._setValue_array_setNeedsUpdate,hp.prototype._setValue_array_setMatrixWorldNeedsUpdate],[hp.prototype._setValue_arrayElement,hp.prototype._setValue_arrayElement_setNeedsUpdate,hp.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[hp.prototype._setValue_fromArray,hp.prototype._setValue_fromArray_setNeedsUpdate,hp.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]],class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`187`}})),typeof window<`u`&&(window.__THREE__?en(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`187`);function _p(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function vp(e){let t=new WeakMap;return{get:function(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)},remove:function(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))},update:function(n,r){if(n.isInterleavedBufferAttribute&&(n=n.data),n.isGLBufferAttribute){let e=t.get(n);(!e||e.version<n.version)&&t.set(n,{buffer:n.buffer,type:n.type,bytesPerElement:n.elementSize,version:n.version});return}let i=t.get(n);if(i===void 0)t.set(n,function(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer(),s;if(e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback(),r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=t.isFloat16BufferAttribute?e.HALF_FLOAT:e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}(n,r));else if(i.version<n.version){if(i.size!==n.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);(function(t,n,r){let i=n.array,a=n.updateRanges;if(e.bindBuffer(r,t),a.length===0)e.bufferSubData(r,0,i);else{a.sort((e,t)=>e.start-t.start);let t=0;for(let e=1;e<a.length;e++){let n=a[t],r=a[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,a[t]=r)}a.length=t+1;for(let t=0,n=a.length;t<n;t++){let n=a[t];e.bufferSubData(r,n.start*i.BYTES_PER_ELEMENT,i,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()})(i.buffer,n,r),i.version=n.version}}}}var yp={alphahash_fragment:`#ifdef USE_ALPHAHASH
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
#endif`,colorspace_fragment:`gl_FragColor = linearToOutputTexel( gl_FragColor );`,colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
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
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ENVMAP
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
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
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
		return vec3( texture2D( gradientMap, coord ).r );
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
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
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
#endif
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
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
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
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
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
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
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
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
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
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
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
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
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
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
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
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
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
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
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
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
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
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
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
			float depth = textureCube( shadowMap, bd3D ).r;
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
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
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
}`},L={common:{diffuse:{value:new yi(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new vn},alphaMap:{value:null},alphaMapTransform:{value:new vn},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new vn}},envmap:{envMap:{value:null},envMapRotation:{value:new vn},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new vn}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new vn}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new vn},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new vn},normalScale:{value:new P(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new vn},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new vn}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new vn}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new vn}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new yi(0xffffff)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new yi(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new vn},alphaTest:{value:0},uvTransform:{value:new vn}},sprite:{diffuse:{value:new yi(0xffffff)},opacity:{value:1},center:{value:new P(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new vn},alphaMap:{value:null},alphaMapTransform:{value:new vn},alphaTest:{value:0}}},bp={basic:{uniforms:n([L.common,L.specularmap,L.envmap,L.aomap,L.lightmap,L.fog]),vertexShader:yp.meshbasic_vert,fragmentShader:yp.meshbasic_frag},lambert:{uniforms:n([L.common,L.specularmap,L.envmap,L.aomap,L.lightmap,L.emissivemap,L.bumpmap,L.normalmap,L.displacementmap,L.fog,L.lights,{emissive:{value:new yi(0)},envMapIntensity:{value:1}}]),vertexShader:yp.meshlambert_vert,fragmentShader:yp.meshlambert_frag},phong:{uniforms:n([L.common,L.specularmap,L.envmap,L.aomap,L.lightmap,L.emissivemap,L.bumpmap,L.normalmap,L.displacementmap,L.fog,L.lights,{emissive:{value:new yi(0)},specular:{value:new yi(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:yp.meshphong_vert,fragmentShader:yp.meshphong_frag},standard:{uniforms:n([L.common,L.envmap,L.aomap,L.lightmap,L.emissivemap,L.bumpmap,L.normalmap,L.displacementmap,L.roughnessmap,L.metalnessmap,L.fog,L.lights,{emissive:{value:new yi(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:yp.meshphysical_vert,fragmentShader:yp.meshphysical_frag},toon:{uniforms:n([L.common,L.aomap,L.lightmap,L.emissivemap,L.bumpmap,L.normalmap,L.displacementmap,L.gradientmap,L.fog,L.lights,{emissive:{value:new yi(0)}}]),vertexShader:yp.meshtoon_vert,fragmentShader:yp.meshtoon_frag},matcap:{uniforms:n([L.common,L.bumpmap,L.normalmap,L.displacementmap,L.fog,{matcap:{value:null}}]),vertexShader:yp.meshmatcap_vert,fragmentShader:yp.meshmatcap_frag},points:{uniforms:n([L.points,L.fog]),vertexShader:yp.points_vert,fragmentShader:yp.points_frag},dashed:{uniforms:n([L.common,L.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:yp.linedashed_vert,fragmentShader:yp.linedashed_frag},depth:{uniforms:n([L.common,L.displacementmap]),vertexShader:yp.depth_vert,fragmentShader:yp.depth_frag},normal:{uniforms:n([L.common,L.bumpmap,L.normalmap,L.displacementmap,{opacity:{value:1}}]),vertexShader:yp.meshnormal_vert,fragmentShader:yp.meshnormal_frag},sprite:{uniforms:n([L.sprite,L.fog]),vertexShader:yp.sprite_vert,fragmentShader:yp.sprite_frag},background:{uniforms:{uvTransform:{value:new vn},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:yp.background_vert,fragmentShader:yp.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new vn}},vertexShader:yp.backgroundCube_vert,fragmentShader:yp.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:yp.cube_vert,fragmentShader:yp.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:yp.equirect_vert,fragmentShader:yp.equirect_frag},distance:{uniforms:n([L.common,L.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:yp.distance_vert,fragmentShader:yp.distance_frag},shadow:{uniforms:n([L.lights,L.fog,{color:{value:new yi(0)},opacity:{value:1}}]),vertexShader:yp.shadow_vert,fragmentShader:yp.shadow_frag}};bp.physical={uniforms:n([bp.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new vn},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new vn},clearcoatNormalScale:{value:new P(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new vn},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new vn},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new vn},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new vn},sheen:{value:0},sheenColor:{value:new yi(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new vn},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new vn},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new vn},transmissionSamplerSize:{value:new P},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new vn},attenuationDistance:{value:0},attenuationColor:{value:new yi(0)},specularColor:{value:new yi(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new vn},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new vn},anisotropyVector:{value:new P},anisotropyMap:{value:null},anisotropyMapTransform:{value:new vn}}]),vertexShader:yp.meshphysical_vert,fragmentShader:yp.meshphysical_frag};var xp={r:0,b:0,g:0},Sp=new dr,Cp=new vn;Cp.set(-1,0,0,0,1,0,0,0,1);function wp(e,t,n,r,i,a){let o=new yi(0),s=i===!0?0:1,c,l,u=null,d=0,f=null;function p(e){let n=e.isScene===!0?e.background:null;if(n&&n.isTexture){let r=e.backgroundBlurriness>0;n=t.get(n,r)}return n}function m(t,r){t.getRGB(xp,Eu(e)),n.buffers.color.setClear(xp.r,xp.g,xp.b,r,a)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,m(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,m(o,s)},render:function(t){let r=!1,i=p(t);i===null?m(o,s):i&&i.isColor&&(m(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))},addToRenderList:function(t,n){let i=p(n);i&&i.isCubeTexture?(l===void 0&&(l=new I(new fl(1,1,1),new rd({name:`BackgroundCubeMaterial`,uniforms:Cu(bp.backgroundCube.uniforms),vertexShader:bp.backgroundCube.vertexShader,fragmentShader:bp.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(Sp.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(Cp),l.material.toneMapped=Sn.getTransfer(i.colorSpace)!==vt,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new I(new xu(2,2),new rd({name:`BackgroundMaterial`,uniforms:Cu(bp.background.uniforms),vertexShader:bp.background.vertexShader,fragmentShader:bp.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=Sn.getTransfer(i.colorSpace)!==vt,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))},dispose:function(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}}}function Tp(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=l(null),a=i,o=!1;function s(t){return e.bindVertexArray(t)}function c(t){return e.deleteVertexArray(t)}function l(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function u(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function d(e){f(e,0)}function f(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function p(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function m(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function h(){g(),o=!0,a!==i&&(a=i,s(a.object))}function g(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(n,i,c,h,g){let _=!1,v=function(t,n,i,a){let o=a.wireframe===!0,s=r[n.id];s===void 0&&(s={},r[n.id]=s);let c=t.isInstancedMesh===!0?t.id:0,u=s[c];u===void 0&&(u={},s[c]=u);let d=u[i.id];d===void 0&&(d={},u[i.id]=d);let f=d[o];return f===void 0&&(f=l(e.createVertexArray()),d[o]=f),f}(n,h,c,i);a!==v&&(a=v,s(a.object)),(_=function(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}(n,h,c,g))&&function(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}(n,h,c,g),g!==null&&t.update(g,e.ELEMENT_ARRAY_BUFFER),(_||o)&&(o=!1,function(n,r,i,a){u();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,p=c.bytesPerElement,h=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,g=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)f(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,c*p,(g+o/i.locationSize*e)*p,h)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)f(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,o*p,o/i.locationSize*e*p,h)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}p()}(n,i,c,h),g!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(g).buffer))},reset:h,resetDefaultState:g,dispose:function(){h();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e]}},releaseStatesOfGeometry:function(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e.id]},releaseStatesOfObject:function(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)c(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}},releaseStatesOfProgram:function(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)c(i[e].object),delete i[e];delete r[e.id]}}},initAttributes:u,enableAttribute:d,disableUnusedAttributes:p}}function Ep(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function em(e,t,n,r){let i;function a(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let o=n.precision===void 0?`highp`:n.precision,s=a(o);s!==o&&(en(`WebGLRenderer:`,o,`not supported, using`,s,`instead.`),o=s);let c=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),l=n.logarithmicDepthBuffer===!0&&c===!1;n.reversedDepthBuffer===!0&&c===!1&&en(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&c===!0&&en(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let u=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),d=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),h=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),g=e.getParameter(e.MAX_VARYING_VECTORS),_=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),v=e.getParameter(e.MAX_SAMPLES),y=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:a,textureFormatReadable:function(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))},precision:o,logarithmicDepthBuffer:l,reversedDepthBuffer:c,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:h,maxVaryings:g,maxFragmentUniforms:_,maxSamples:v,samples:y}}function tm(e){let t=this,n=null,r=0,i=!1,a=!1,o=new wo,s=new vn,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,l(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=l(e,t,0)},this.setState=function(o,s,u){let d=o.clippingPlanes,f=o.clipIntersection,p=o.clipShadows,m=e.get(o);if(!i||d===null||d.length===0||a&&!p)a?l(null):(c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0);else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=l(d,s,t,u);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var nm=class extends cr{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new sl(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new fl(5,5,5),i=new rd({name:`CubemapFromEquirect`,uniforms:Cu(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new I(r,i),s=t.minFilter;return t.minFilter===1008&&(t.minFilter=o),new ap(1,10,this).update(e,a),t.minFilter=s,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},rm=256,im=3,am=20,om=256,sm=16,cm=3,lm=new F,um=new yi,dm=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new ap(1,10,null),this._boxMesh=new I(new fl(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=lm}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(um));let h=new ap(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=hm(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=mm(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(rm,function(e){return 2**Math.floor(Math.log(e)/Math.LN2)}(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?rm:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=fm(e,!1,!1),n=Math.log2(e)-im;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=fm(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=hm()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=mm()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=pm(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${om}u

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
	`),this._integrationMaterial=pm(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:sm}},`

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
	`));let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/sm);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-cm)a.roughness.value=s,this._renderCube(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(om*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._renderCube(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=pm(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${am}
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
	`));let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._renderCube(e,0,n),r.envMap.value=e.texture,this._renderCube(i,0,n)}};function fm(e,t,n){return new nm(e,{minFilter:c,generateMipmaps:t,type:g,colorSpace:N,depthBuffer:n})}function pm(e,t,n){return new rd({name:e,uniforms:t,vertexShader:yp.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function mm(){return pm(`PMREMEquirectangularToCubemap`,{envMap:{value:null}},`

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
	`)}function hm(){return pm(`PMREMCubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function gm(e){let t=new WeakMap,n=new WeakMap,r=null;function i(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function a(e){let n=e.target;n.removeEventListener(`dispose`,a);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function o(e){let t=e.target;t.removeEventListener(`dispose`,o);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}return{get:function(s,c=!1){return s==null?null:c?function(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,s=i===301||i===302;if(a||s){let i=n.get(t),c=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==c)return r===null&&(r=new dm(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let c=t.image;return a&&c&&c.height>0||s&&c&&function(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}(c)?(r===null&&(r=new dm(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,o),i.texture):null}}}return t}(s):function(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return i(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let o=new nm(r.height);return o.fromEquirectangularTexture(e,n),t.set(n,o),n.addEventListener(`dispose`,a),i(o.texture,n.mapping)}return null}}}return n}(s)},dispose:function(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}}}function _m(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&nn(`WebGLRenderer: `+e+` extension not supported.`),t}}}function vm(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.array.length/3-1:n.array.length,s=new(r.count>=65535?no:to)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}return{get:function(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t},update:function(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)},getWireframeAttribute:function(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&l(e)}else l(e);return a.get(e)},dispose:function(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}}}function ym(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function bm(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:t,render:n,programs:null,autoReset:!0,reset:function(){n.calls=0,n.triangles=0,n.points=0,n.lines=0},update:function(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:tn(`WebGLInfo: Unknown draw mode:`,r)}}}}function xm(e,t,n){let r=new WeakMap,i=new or;return{update:function(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let g=new Float32Array(p*m*4*u),_=new lr(g,p,m,u);_.type=h,_.needsUpdate=!0;let v=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*v;e===!0&&(i.fromBufferAttribute(r,t),g[d+s+0]=i.x,g[d+s+1]=i.y,g[d+s+2]=i.z,g[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),g[d+s+4]=i.x,g[d+s+5]=i.y,g[d+s+6]=i.z,g[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),g[d+s+8]=i.x,g[d+s+9]=i.y,g[d+s+10]=i.z,g[d+s+11]=u.itemSize===4?i.w:1)}}function y(){_.dispose(),r.delete(o),o.removeEventListener(`dispose`,y)}d={count:u,texture:_,size:new P(p,m)},r.set(o,d),o.addEventListener(`dispose`,y)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}}}function Sm(e,t,n,r,i){let a=new WeakMap;function o(e){let t=e.target;t.removeEventListener(`dispose`,o),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:function(r){let s=i.render.frame,c=r.geometry,l=t.get(r,c);if(a.get(l)!==s&&(t.update(l),a.set(l,s)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,o)===!1&&r.addEventListener(`dispose`,o),a.get(r)!==s&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,s))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==s&&(e.update(),a.set(e,s))}return l},dispose:function(){a=new WeakMap}}}var Cm={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function wm(e,t,n,r,i,a){let o=new cr(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new go;u.setAttribute(`position`,new ro([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new ro([0,2,0,0,2,0],2));let d=new id({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new I(u,d),p=new Ef(-1,1,1,-1,0,1),m=null,h=null,_=!1,v,b=null,x=[],S=!1;this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<x.length;n++){let r=x[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){x=e,S=x.length>0&&x[0].isRenderPass===!0;let t=o.width,n=o.height;x.length>0&&s===null&&(s=new cr(t,n,{type:g,depthBuffer:!1,stencilBuffer:!1}),c=new cr(t,n,{type:g,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&x.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new ll(t,n),a===!0&&(l.format=E,l.type=y)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<x.length;e++){let i=x[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(_||e.toneMapping===0&&x.length===0)return!1;if(b=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return S===!1&&e.setRenderTarget(o),v=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return S},this.end=function(e,t){e.toneMapping=v,_=!0;let n=o,r=s;for(let i=0;i<x.length;i++){let a=x[i];a.enabled!==!1&&(a.render(e,r,n,t),a.needsSwap!==!1&&(n=r,r=r===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},Sn.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=Cm[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=n.texture,e.setRenderTarget(b),e.render(f,p),b=null,_=!1},this.isCompositing=function(){return _},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),u.dispose(),d.dispose()}}var Tm=new ar,Em=new ll(1,1),eh=new ul(1),th=new lr,nh=new e,rh=new sl,ih=[],ah=[],oh=new Float32Array(16),sh=new Float32Array(9),ch=new Float32Array(4);function lh(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=ih[i];if(a===void 0&&(a=new Float32Array(i),ih[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function uh(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function dh(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function fh(e,t){let n=ah[t];n===void 0&&(n=new Int32Array(t),ah[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function ph(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function mh(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(uh(n,t))return;e.uniform2fv(this.addr,t),dh(n,t)}}function hh(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(uh(n,t))return;e.uniform3fv(this.addr,t),dh(n,t)}}function gh(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(uh(n,t))return;e.uniform4fv(this.addr,t),dh(n,t)}}function _h(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(uh(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),dh(n,t)}else{if(uh(n,r))return;ch.set(r),e.uniformMatrix2fv(this.addr,!1,ch),dh(n,r)}}function vh(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(uh(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),dh(n,t)}else{if(uh(n,r))return;sh.set(r),e.uniformMatrix3fv(this.addr,!1,sh),dh(n,r)}}function yh(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(uh(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),dh(n,t)}else{if(uh(n,r))return;oh.set(r),e.uniformMatrix4fv(this.addr,!1,oh),dh(n,r)}}function bh(e,t){let n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function xh(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(uh(n,t))return;e.uniform2iv(this.addr,t),dh(n,t)}}function Sh(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(uh(n,t))return;e.uniform3iv(this.addr,t),dh(n,t)}}function Ch(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(uh(n,t))return;e.uniform4iv(this.addr,t),dh(n,t)}}function wh(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function Th(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(uh(n,t))return;e.uniform2uiv(this.addr,t),dh(n,t)}}function Eh(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(uh(n,t))return;e.uniform3uiv(this.addr,t),dh(n,t)}}function eg(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(uh(n,t))return;e.uniform4uiv(this.addr,t),dh(n,t)}}function tg(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function ng(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_2D_SHADOW?tg(Em):Tm,n.setTexture2D(t||a,i)}function rg(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||nh,i)}function ig(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_CUBE_SHADOW?tg(eh):rh,n.setTextureCube(t||a,i)}function ag(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||th,i)}function og(e,t){e.uniform1fv(this.addr,t)}function sg(e,t){let n=lh(t,this.size,2);e.uniform2fv(this.addr,n)}function cg(e,t){let n=lh(t,this.size,3);e.uniform3fv(this.addr,n)}function lg(e,t){let n=lh(t,this.size,4);e.uniform4fv(this.addr,n)}function ug(e,t){let n=lh(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function dg(e,t){let n=lh(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function fg(e,t){let n=lh(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function pg(e,t){e.uniform1iv(this.addr,t)}function mg(e,t){e.uniform2iv(this.addr,t)}function hg(e,t){e.uniform3iv(this.addr,t)}function gg(e,t){e.uniform4iv(this.addr,t)}function _g(e,t){e.uniform1uiv(this.addr,t)}function vg(e,t){e.uniform2uiv(this.addr,t)}function yg(e,t){e.uniform3uiv(this.addr,t)}function bg(e,t){e.uniform4uiv(this.addr,t)}function xg(e,t,n){let r=this.cache,i=t.length,a=fh(n,i),o;uh(r,a)||(e.uniform1iv(this.addr,a),dh(r,a)),o=this.type===e.SAMPLER_2D_SHADOW?tg(Em):Tm;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function Sg(e,t,n){let r=this.cache,i=t.length,a=fh(n,i);uh(r,a)||(e.uniform1iv(this.addr,a),dh(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||nh,a[e])}function Cg(e,t,n){let r=this.cache,i=t.length,a=fh(n,i),o;uh(r,a)||(e.uniform1iv(this.addr,a),dh(r,a)),o=this.type===e.SAMPLER_CUBE_SHADOW?tg(eh):rh;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function wg(e,t,n){let r=this.cache,i=t.length,a=fh(n,i);uh(r,a)||(e.uniform1iv(this.addr,a),dh(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||th,a[e])}var Tg=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=function(e){switch(e){case 5126:return ph;case 35664:return mh;case 35665:return hh;case 35666:return gh;case 35674:return _h;case 35675:return vh;case 35676:return yh;case 5124:case 35670:return bh;case 35667:case 35671:return xh;case 35668:case 35672:return Sh;case 35669:case 35673:return Ch;case 5125:return wh;case 36294:return Th;case 36295:return Eh;case 36296:return eg;case 35678:case 36198:case 36298:case 36306:case 35682:return ng;case 35679:case 36299:case 36307:return rg;case 35680:case 36300:case 36308:case 36293:return ig;case 36289:case 36303:case 36311:case 36292:return ag}}(t.type)}},Eg=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=function(e){switch(e){case 5126:return og;case 35664:return sg;case 35665:return cg;case 35666:return lg;case 35674:return ug;case 35675:return dg;case 35676:return fg;case 5124:case 35670:return pg;case 35667:case 35671:return mg;case 35668:case 35672:return hg;case 35669:case 35673:return gg;case 5125:return _g;case 36294:return vg;case 36295:return yg;case 36296:return bg;case 35678:case 36198:case 36298:case 36306:case 35682:return xg;case 35679:case 36299:case 36307:return Sg;case 35680:case 36300:case 36308:case 36293:return Cg;case 36289:case 36303:case 36311:case 36292:return wg}}(t.type)}},e_=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},t_=/(\w+)(\])?(\[|\.)?/g;function n_(e,t){e.seq.push(t),e.map[t.id]=t}function r_(e,t,n){let r=e.name,i=r.length;for(t_.lastIndex=0;;){let a=t_.exec(r),o=t_.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){n_(n,l===void 0?new Tg(s,e,t):new Eg(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new e_(s),n_(n,e)),n=e}}}var i_=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);r_(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function a_(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var o_=37297,s_=0,c_=new vn;function l_(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+function(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}(e.getShaderSource(t),r)}return i}var u_={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`},d_=new F;function f_(e){return e!==``}function p_(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function m_(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var h_=/^[ \t]*#include +<([\w\d./]+)>/gm;function g_(e){return e.replace(h_,__)}function __(e,t){let n=yp[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return g_(n)}var v_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function y_(e){return e.replace(v_,b_)}function b_(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function x_(e){let t=`precision ${e.precision} float;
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
	`;return e.precision===`highp`?t+=`
#define HIGH_PRECISION`:e.precision===`mediump`?t+=`
#define MEDIUM_PRECISION`:e.precision===`lowp`&&(t+=`
#define LOW_PRECISION`),t}var S_={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`},C_={302:`ENVMAP_MODE_REFRACTION`},w_={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function T_(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=function(e){return S_[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=n.envMap===!1?`ENVMAP_MODE_REFLECTION`:C_[n.envMapMode]||`ENVMAP_MODE_REFLECTION`,d=n.envMap===!1?`ENVMAP_BLENDING_NONE`:w_[n.combine]||`ENVMAP_BLENDING_NONE`,f=[n.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,n.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(f_).join(`
`),p=function(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?((h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(f_).join(`
`)).length>0&&(h+=`
`),(g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(f_).join(`
`)).length>0&&(g+=`
`)):(h=[x_(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(f_).join(`
`),g=[x_(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:yp.tonemapping_pars_fragment,n.toneMapping===0?``:function(e,t){let n=u_[t];return n===void 0?(en(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 toneMapping( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 toneMapping( vec3 color ) { return `+n+`ToneMapping( color ); }`}(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,yp.colorspace_pars_fragment,function(e,t){let n=function(e){Sn._getMatrix(c_,Sn.workingColorSpace,e);let t=`mat3( ${c_.elements.map(e=>e.toFixed(4))} )`;switch(Sn.getTransfer(e)){case _t:return[t,`LinearTransferOETF`];case vt:return[t,`sRGBTransferOETF`];default:return en(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}(`linearToOutputTexel`,n.outputColorSpace),(Sn.getLuminanceCoefficients(d_),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${d_.x.toFixed(4)}, ${d_.y.toFixed(4)}, ${d_.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(f_).join(`
`)),o=g_(o),o=p_(o,n),o=m_(o,n),s=g_(s),s=p_(s,n),s=m_(s,n),o=y_(o),s=y_(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=a_(i,i.VERTEX_SHADER,v),x=a_(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=l_(i,b,`vertex`),n=l_(i,x,`fragment`);tn(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):en(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new i_(i,m),w=function(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,o_)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=s_++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var E_=0,e1=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new t1(e),t.set(e,n)),n}},t1=class{constructor(e){this.id=E_++,this.code=e,this.usedTimes=0}};function n1(e,t,n,r,i,a){let o=new Sr,s=new e1,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}return{getParameters:function(i,o,l,u,m,h){var g;let _=u.fog,v=m.geometry,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,b=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,x=t.get(i.envMap||y,b),S=f[i.type],C=r.precision;i.precision!==null&&(C=r.getMaxPrecision(i.precision))!==i.precision&&en(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,C,`instead.`);let w=v.morphAttributes.position||v.morphAttributes.normal||v.morphAttributes.color,T=w===void 0?0:w.length,E=0,D,O,ee,k;if(v.morphAttributes.position!==void 0&&(E=1),v.morphAttributes.normal!==void 0&&(E=2),v.morphAttributes.color!==void 0&&(E=3),S){let e=bp[S];D=e.vertexShader,O=e.fragmentShader}else{D=i.vertexShader,O=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),ee=e.id,k=t.id}let te=e.getRenderTarget(),ne=e.state.buffers.depth.getReversed(),re=m.isInstancedMesh===!0,A=m.isBatchedMesh===!0,ie=!!i.map,ae=!!i.matcap,oe=!!x,j=oe&&x.isPMREMTexture===!0,se=!!i.aoMap,ce=!!i.lightMap,le=!!i.bumpMap&&i.wireframe===!1,ue=!!i.normalMap,de=!!i.displacementMap,fe=!!i.emissiveMap,pe=!!i.metalnessMap,me=!!i.roughnessMap,he=i.anisotropy>0,ge=i.clearcoat>0,_e=i.diffuseRoughness>0,ve=i.dispersion>0,ye=i.retroreflectivity>0,be=i.iridescence>0,xe=i.sheen>0,Se=i.transmission>0,Ce=he&&!!i.anisotropyMap,we=ge&&!!i.clearcoatMap,Te=ge&&!!i.clearcoatNormalMap,Ee=ge&&!!i.clearcoatRoughnessMap,et=_e&&!!i.diffuseRoughnessMap,tt=be&&!!i.iridescenceMap,nt=be&&!!i.iridescenceThicknessMap,rt=xe&&!!i.sheenColorMap,it=xe&&!!i.sheenRoughnessMap,at=!!i.specularMap,ot=!!i.specularColorMap,st=!!i.specularIntensityMap,ct=Se&&!!i.transmissionMap,lt=Se&&!!i.thicknessMap,ut=!!i.gradientMap,dt=!!i.alphaMap,ft=i.alphaTest>0,M=!!i.alphaHash,pt=!!i.extensions,mt=0;i.toneMapped&&(te===null||te.isXRRenderTarget===!0)&&(mt=e.toneMapping);let ht=j?x.isCompressedCubeTexture?x.image[0].mipmaps:x.mipmaps:null,gt={shaderID:S,shaderType:i.type,shaderName:i.name,vertexShader:D,fragmentShader:O,defines:i.defines,customVertexShaderID:ee,customFragmentShaderID:k,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:C,batching:A,batchingColor:A&&m._colorsTexture!==null,instancing:re,instancingColor:re&&m.instanceColor!==null,instancingMorph:re&&m.morphTexture!==null,outputColorSpace:te===null?e.outputColorSpace:te.isXRRenderTarget===!0?te.texture.colorSpace:Sn.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:ie,matcap:ae,envMap:oe,envMapMode:oe&&x.mapping,envMapPMREM:j,envMapMaxLod:j?ht.length-1:null,envMapSize:j?ht[0].width:null,aoMap:se,lightMap:ce,bumpMap:le,normalMap:ue,displacementMap:de,emissiveMap:fe,normalMapObjectSpace:ue&&i.normalMapType===1,normalMapTangentSpace:ue&&i.normalMapType===0,packedNormalMap:ue&&i.normalMapType===0&&((g=i.normalMap.format)===1030||g===37490||g===36285),metalnessMap:pe,roughnessMap:me,anisotropy:he,anisotropyMap:Ce,clearcoat:ge,clearcoatMap:we,clearcoatNormalMap:Te,clearcoatRoughnessMap:Ee,diffuseRoughness:_e,diffuseRoughnessMap:et,dispersion:ve,retroreflection:ye,iridescence:be,iridescenceMap:tt,iridescenceThicknessMap:nt,sheen:xe,sheenColorMap:rt,sheenRoughnessMap:it,specularMap:at,specularColorMap:ot,specularIntensityMap:st,transmission:Se,transmissionMap:ct,thicknessMap:lt,gradientMap:ut,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:dt,alphaTest:ft,alphaHash:M,combine:i.combine,mapUv:ie&&p(i.map.channel),aoMapUv:se&&p(i.aoMap.channel),lightMapUv:ce&&p(i.lightMap.channel),bumpMapUv:le&&p(i.bumpMap.channel),normalMapUv:ue&&p(i.normalMap.channel),displacementMapUv:de&&p(i.displacementMap.channel),emissiveMapUv:fe&&p(i.emissiveMap.channel),metalnessMapUv:pe&&p(i.metalnessMap.channel),roughnessMapUv:me&&p(i.roughnessMap.channel),anisotropyMapUv:Ce&&p(i.anisotropyMap.channel),clearcoatMapUv:we&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:Te&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ee&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:et&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:tt&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:nt&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:rt&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:it&&p(i.sheenRoughnessMap.channel),specularMapUv:at&&p(i.specularMap.channel),specularColorMapUv:ot&&p(i.specularColorMap.channel),specularIntensityMapUv:st&&p(i.specularIntensityMap.channel),transmissionMapUv:ct&&p(i.transmissionMap.channel),thicknessMapUv:lt&&p(i.thicknessMap.channel),alphaMapUv:dt&&p(i.alphaMap.channel),vertexTangents:!!v.attributes.tangent&&(ue||he),vertexNormals:!!v.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!v.attributes.color&&v.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!v.attributes.uv&&(ie||dt),fog:!!_,useFog:i.fog===!0,fogExp2:!!_&&_.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||v.attributes.normal===void 0&&ue===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:ne,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:v.attributes.position!==void 0,morphTargets:v.morphAttributes.position!==void 0,morphNormals:v.morphAttributes.normal!==void 0,morphColors:v.morphAttributes.color!==void 0,morphTargetsCount:T,morphTextureStride:E,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbes:o.numLightProbes,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:mt,decodeVideoTexture:ie&&i.map.isVideoTexture===!0&&Sn.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:fe&&i.emissiveMap.isVideoTexture===!0&&Sn.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:pt&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(pt&&i.extensions.multiDraw===!0||A)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return gt.vertexUv1s=c.has(1),gt.vertexUv2s=c.has(2),gt.vertexUv3s=c.has(3),c.clear(),gt},getProgramCacheKey:function(t){let n=[];if(t.shaderID?n.push(t.shaderID):(n.push(t.customVertexShaderID),n.push(t.customFragmentShaderID)),t.defines!==void 0)for(let e in t.defines)n.push(e),n.push(t.defines[e]);return t.isRawShaderMaterial===!1&&(n.push(t.precision),n.push(t.outputColorSpace),n.push(t.envMapMode),n.push(t.envMapPMREM),n.push(t.envMapMaxLod),n.push(t.envMapSize),n.push(t.mapUv),n.push(t.alphaMapUv),n.push(t.lightMapUv),n.push(t.aoMapUv),n.push(t.bumpMapUv),n.push(t.normalMapUv),n.push(t.displacementMapUv),n.push(t.emissiveMapUv),n.push(t.metalnessMapUv),n.push(t.roughnessMapUv),n.push(t.anisotropyMapUv),n.push(t.clearcoatMapUv),n.push(t.clearcoatNormalMapUv),n.push(t.clearcoatRoughnessMapUv),n.push(t.diffuseRoughnessMapUv),n.push(t.iridescenceMapUv),n.push(t.iridescenceThicknessMapUv),n.push(t.sheenColorMapUv),n.push(t.sheenRoughnessMapUv),n.push(t.specularMapUv),n.push(t.specularColorMapUv),n.push(t.specularIntensityMapUv),n.push(t.transmissionMapUv),n.push(t.thicknessMapUv),n.push(t.combine),n.push(t.fogExp2),n.push(t.sizeAttenuation),n.push(t.morphTargetsCount),n.push(t.numSunLights),n.push(t.numDirLights),n.push(t.numPointLights),n.push(t.numSpotLights),n.push(t.numSpotLightMaps),n.push(t.numHemiLights),n.push(t.numRectAreaLights),n.push(t.numSunLightShadows),n.push(t.numDirLightShadows),n.push(t.numPointLightShadows),n.push(t.numSpotLightShadows),n.push(t.numSpotLightShadowsWithMaps),n.push(t.numLightProbes),n.push(t.numLightProbeGrids),n.push(t.shadowMapType),n.push(t.toneMapping),n.push(t.numClippingPlanes),n.push(t.numClipIntersection),n.push(t.depthPacking),o.disableAll(),t.instancing&&o.enable(0),t.instancingColor&&o.enable(1),t.instancingMorph&&o.enable(2),t.matcap&&o.enable(3),t.envMap&&o.enable(4),t.normalMapObjectSpace&&o.enable(5),t.normalMapTangentSpace&&o.enable(6),t.clearcoat&&o.enable(7),t.iridescence&&o.enable(8),t.alphaTest&&o.enable(9),t.vertexColors&&o.enable(10),t.vertexAlphas&&o.enable(11),t.vertexUv1s&&o.enable(12),t.vertexUv2s&&o.enable(13),t.vertexUv3s&&o.enable(14),t.vertexTangents&&o.enable(15),t.anisotropy&&o.enable(16),t.alphaHash&&o.enable(17),t.batching&&o.enable(18),t.dispersion&&o.enable(19),t.retroreflection&&o.enable(24),t.diffuseRoughness&&o.enable(25),t.batchingColor&&o.enable(20),t.gradientMap&&o.enable(21),t.packedNormalMap&&o.enable(22),t.vertexNormals&&o.enable(23),n.push(o.mask),o.disableAll(),t.fog&&o.enable(0),t.useFog&&o.enable(1),t.flatShading&&o.enable(2),t.logarithmicDepthBuffer&&o.enable(3),t.reversedDepthBuffer&&o.enable(4),t.skinning&&o.enable(5),t.morphTargets&&o.enable(6),t.morphNormals&&o.enable(7),t.morphColors&&o.enable(8),t.premultipliedAlpha&&o.enable(9),t.shadowMapEnabled&&o.enable(10),t.doubleSided&&o.enable(11),t.flipSided&&o.enable(12),t.useDepthPacking&&o.enable(13),t.dithering&&o.enable(14),t.transmission&&o.enable(15),t.sheen&&o.enable(16),t.opaque&&o.enable(17),t.pointsUvs&&o.enable(18),t.decodeVideoTexture&&o.enable(19),t.decodeVideoTextureEmissive&&o.enable(20),t.alphaToCoverage&&o.enable(21),t.numLightProbeGrids>0&&o.enable(22),t.hasPositionAttribute&&o.enable(23),n.push(o.mask),n.push(e.outputColorSpace)),n.push(t.customProgramCacheKey),n.join()},getUniforms:function(e){let t=f[e.type],n;if(t){let e=bp[t];n=ed.clone(e.uniforms)}else n=e.uniforms;return n},acquireProgram:function(t,n){let r=u.get(n);return r===void 0?(r=new T_(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r},releaseProgram:function(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}},releaseShaderCache:function(e){s.remove(e)},programs:l,dispose:function(){s.dispose()}}}function r1(){let e=new WeakMap;return{has:function(t){return e.has(t)},get:function(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n},remove:function(t){e.delete(t)},update:function(t,n,r){e.get(t)[n]=r},dispose:function(){e=new WeakMap}}}function i1(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function a1(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function o1(){let e=[],t=0,n=[],r=[],i=[];function a(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function o(n,r,i,o,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:a(n),groupOrder:o,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=a(n),l.groupOrder=o,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}return{opaque:n,transmissive:r,transparent:i,init:function(){t=0,n.length=0,r.length=0,i.length=0},push:function(e,t,a,s,c,l,u){u.reversedDepth===!0&&(c=-c);let d=o(e,t,a,s,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)},unshift:function(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)},finish:function(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}},sort:function(e,t){n.length>1&&n.sort(e||i1),r.length>1&&r.sort(t||a1),i.length>1&&i.sort(t||a1)}}}function s1(){let e=new WeakMap;return{get:function(t,n){let r=e.get(t),i;return r===void 0?(i=new o1,e.set(t,[i])):n>=r.length?(i=new o1,r.push(i)):i=r[n],i},dispose:function(){e=new WeakMap}}}function c1(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new F,color:new yi};break;case`SpotLight`:n={position:new F,direction:new F,color:new yi,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new F,color:new yi,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new F,skyColor:new yi,groundColor:new yi};break;case`RectAreaLight`:n={color:new yi,position:new F,halfWidth:new F,halfHeight:new F}}return e[t.id]=n,n}}}var l1=0;function u1(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function d1(e){let t=new c1,n=function(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new P};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new P,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let e=0;e<9;e++)r.probe.push(new F);let i=new F,a=new dr,o=new dr;return{setup:function(i){let a=0,o=0,s=0;for(let e=0;e<9;e++)r.probe[e].set(0,0,0);let c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0,x=0;i.sort(u1);for(let e=0,S=i.length;e<S;e++){let S=i[e],C=S.color,w=S.intensity,T=S.distance,E=null;if(S.shadow&&S.shadow.map&&(E=S.shadow.map.texture.format===1030?S.shadow.map.texture:S.shadow.map.depthTexture||S.shadow.map.texture),S.isAmbientLight)a+=C.r*w,o+=C.g*w,s+=C.b*w;else if(S.isLightProbe){for(let e=0;e<9;e++)r.probe[e].addScaledVector(S.sh.coefficients[e],w);x++}else if(S.isSunLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=E;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(S.isDirectionalLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=E,r.directionalShadowMatrix[d]=S.shadow.matrix,g++}r.directional[d]=e,d++}else if(S.isSpotLight){let e=t.get(S);e.position.setFromMatrixPosition(S.matrixWorld),e.color.copy(C).multiplyScalar(w),e.distance=T,e.coneCos=Math.cos(S.angle),e.penumbraCos=Math.cos(S.angle*(1-S.penumbra)),e.decay=S.decay,r.spot[p]=e;let i=S.shadow;if(S.map&&(r.spotLightMap[y]=S.map,y++,i.updateMatrices(S),S.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,S.castShadow){let e=n.get(S);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=E,v++}p++}else if(S.isRectAreaLight){let e=t.get(S);e.color.copy(C).multiplyScalar(w),e.halfWidth.set(S.width*.5,0,0),e.halfHeight.set(0,S.height*.5,0),r.rectArea[m]=e,m++}else if(S.isPointLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),e.distance=S.distance,e.decay=S.decay,S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=E,r.pointShadowMatrix[f]=S.shadow.matrix,_++}r.point[f]=e,f++}else if(S.isHemisphereLight){let e=t.get(S);e.skyColor.copy(S.color).multiplyScalar(w),e.groundColor.copy(S.groundColor).multiplyScalar(w),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=L.LTC_FLOAT_1,r.rectAreaLTC2=L.LTC_FLOAT_2):(r.rectAreaLTC1=L.LTC_HALF_1,r.rectAreaLTC2=L.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let S=r.hash;(S.sunLength!==c||S.directionalLength!==d||S.pointLength!==f||S.spotLength!==p||S.rectAreaLength!==m||S.hemiLength!==h||S.numSunShadows!==l||S.numDirectionalShadows!==g||S.numPointShadows!==_||S.numSpotShadows!==v||S.numSpotMaps!==y||S.numLightProbes!==x)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,r.numLightProbes=x,S.sunLength=c,S.directionalLength=d,S.pointLength=f,S.spotLength=p,S.rectAreaLength=m,S.hemiLength=h,S.numSunShadows=l,S.numDirectionalShadows=g,S.numPointShadows=_,S.numSpotShadows=v,S.numSpotMaps=y,S.numLightProbes=x,r.version=l1++)},setupView:function(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}},state:r}}function f1(e){let t=new d1(e),n=[],r=[],i=[],a={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:function(e){a.camera=e,n.length=0,r.length=0,i.length=0},state:a,setupLights:function(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)},setupLightsView:function(e){t.setupView(n,e)},pushLight:function(e){e.isLightProbeGrid?i.push(e):n.push(e)},pushShadow:function(e){r.push(e)}}}function p1(e){let t=new WeakMap;return{get:function(n,r=0){let i=t.get(n),a;return i===void 0?(a=new f1(e),t.set(n,[a])):r>=i.length?(a=new f1(e),i.push(a)):a=i[r],a},dispose:function(){t=new WeakMap}}}var m1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,h1=`uniform sampler2D shadow_pass;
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
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,g1=[new F(1,0,0),new F(-1,0,0),new F(0,1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1)],_1=[new F(0,-1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1),new F(0,-1,0),new F(0,-1,0)],v1=new dr,y1=new F,b1=new F;function x1(e,t,n){let r=new dc,i=new P,a=new P,s=new or,c=new sd,l=new cd,u={},d=n.maxTextureSize,f={0:1,1:0,2:2},p=new rd({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new P},radius:{value:4}},vertexShader:m1,fragmentShader:h1}),_=p.clone();_.defines.HORIZONTAL_PASS=1;let v=new go;v.setAttribute(`position`,new eo(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new I(v,p),b=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let x=this.type;this.render=function(t,n,c){if(b.enabled===!1||b.autoUpdate===!1&&b.needsUpdate===!1||t.length===0)return;this.type===2&&(en(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let l=e.getRenderTarget(),u=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.state;p.setBlending(0),p.buffers.depth.getReversed()===!0?p.buffers.color.setClear(0,0,0,0):p.buffers.color.setClear(1,1,1,1),p.buffers.depth.setTest(!0),p.setScissorTest(!1);let _=x!==this.type;_&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let l=0,u=t.length;l<u;l++){let u=t[l],f=u.shadow;if(f===void 0){en(`WebGLShadowMap:`,u,`has no shadow.`);continue}if(f.autoUpdate===!1&&f.needsUpdate===!1)continue;i.copy(f.mapSize);let v=f.getFrameExtents();i.multiply(v),a.copy(f.mapSize),(i.x>d||i.y>d)&&(i.x>d&&(a.x=Math.floor(d/v.x),i.x=a.x*v.x,f.mapSize.x=a.x),i.y>d&&(a.y=Math.floor(d/v.y),i.y=a.y*v.y,f.mapSize.y=a.y));let y=e.state.buffers.depth.getReversed();if(f.camera._reversedDepth=y,f.map===null||_===!0){if(f.map!==null&&(f.map.depthTexture!==null&&(f.map.depthTexture.dispose(),f.map.depthTexture=null),f.map.dispose()),this.type===3){if(u.isPointLight){en(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}f.map=new cr(i.x,i.y,{format:ee,type:g,minFilter:o,magFilter:o,generateMipmaps:!1}),f.map.texture.name=u.name+`.shadowMap`,f.map.depthTexture=new ll(i.x,i.y,h),f.map.depthTexture.name=u.name+`.shadowMapDepth`,f.map.depthTexture.format=T,f.map.depthTexture.compareFunction=null,f.map.depthTexture.minFilter=od,f.map.depthTexture.magFilter=od}else u.isPointLight?(f.map=new nm(i.x),f.map.depthTexture=new ul(i.x,m)):(f.map=new cr(i.x,i.y),f.map.depthTexture=new ll(i.x,i.y,m)),f.map.depthTexture.name=u.name+`.shadowMap`,f.map.depthTexture.format=T,this.type===1?(f.map.depthTexture.compareFunction=y?518:515,f.map.depthTexture.minFilter=o,f.map.depthTexture.magFilter=o):(f.map.depthTexture.compareFunction=null,f.map.depthTexture.minFilter=od,f.map.depthTexture.magFilter=od);f.camera.updateProjectionMatrix()}f.map.isWebGLCubeRenderTarget!==!0&&(f.map.width!==i.x||f.map.height!==i.y)&&f.map.setSize(i.x,i.y);let b=f.map.isWebGLCubeRenderTarget?6:f.getViewportCount();u.isPointLight!==!0&&f.updateMatrices(u,c);let x=f.camera.layers.mask&0xfffffffe?f.camera.layers:c.layers;for(let t=0;t<b;t++){let i=f.getCamera(t);if(u.isPointLight){let e=f.camera,n=f.matrix,r=u.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),y1.setFromMatrixPosition(u.matrixWorld),e.position.copy(y1),b1.copy(e.position),b1.add(g1[t]),e.up.copy(_1[t]),e.lookAt(b1),e.updateMatrixWorld(),n.makeTranslation(-y1.x,-y1.y,-y1.z),v1.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),f._frustum.setFromProjectionMatrix(v1,e.coordinateSystem,e.reversedDepth)}if(f.map.isWebGLCubeRenderTarget)e.setRenderTarget(f.map,t),e.clear();else{t===0&&(e.setRenderTarget(f.map),e.clear());let n=f.getViewport(t);s.set(a.x*n.x,a.y*n.y,a.x*n.z,a.y*n.w),p.viewport(s)}r=f.getFrustum(t),w(n,c,i,u,x,this.type)}f.isPointLightShadow!==!0&&this.type===3&&S(f,c),f.needsUpdate=!1}x=this.type,b.needsUpdate=!1,e.setRenderTarget(l,u,f)};function S(n,r){let a=t.update(y);p.defines.VSM_SAMPLES!==n.blurSamples&&(p.defines.VSM_SAMPLES=n.blurSamples,_.defines.VSM_SAMPLES=n.blurSamples,p.needsUpdate=!0,_.needsUpdate=!0),n.mapPass===null?n.mapPass=new cr(i.x,i.y,{format:ee,type:g}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),p.uniforms.shadow_pass.value=n.map.depthTexture,p.uniforms.resolution.value.set(n.map.width,n.map.height),p.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,p,y,null),_.uniforms.shadow_pass.value=n.mapPass.texture,_.uniforms.resolution.value.set(n.map.width,n.map.height),_.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,_,y,null)}function C(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?l:c,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=u[e];r===void 0&&(r={},u[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,E)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?f[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function w(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=C(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=C(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)w(l[e],i,a,o,s,c)}function E(e){e.target.removeEventListener(`dispose`,E);for(let t in u){let n=u[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function S1(e,t){let n=new function(){let t=!1,n=new or,r=null,i=new or(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}},r=new function(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?le(e.DEPTH_TEST):ue(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=rn[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}},i=new function(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?le(e.STENCIL_TEST):ue(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}},a={},o=new WeakMap,s={},c={},l={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new yi(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,ee=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),k=!1,te=0,ne=e.getParameter(e.VERSION);ne.indexOf(`WebGL`)===-1?ne.indexOf(`OpenGL ES`)!==-1&&(te=parseFloat(/^OpenGL ES (\d)/.exec(ne)[1]),k=te>=2):(te=parseFloat(/^WebGL (\d)/.exec(ne)[1]),k=te>=1);let re=null,A={},ie=e.getParameter(e.SCISSOR_BOX),ae=e.getParameter(e.VIEWPORT),oe=new or().fromArray(ie),j=new or().fromArray(ae);function se(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let ce={};ce[e.TEXTURE_2D]=se(e.TEXTURE_2D,e.TEXTURE_2D,1),ce[e.TEXTURE_CUBE_MAP]=se(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),ce[e.TEXTURE_2D_ARRAY]=se(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),ce[e.TEXTURE_3D]=se(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),r.setClear(1),i.setClear(0),le(e.DEPTH_TEST),r.setFunc(3),me(!1),he(1),le(e.CULL_FACE),pe(0);function le(t){s[t]!==!0&&(e.enable(t),s[t]=!0)}function ue(t){s[t]!==!1&&(e.disable(t),s[t]=!1)}let de={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};de[103]=e.MIN,de[104]=e.MAX;let fe={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function pe(t,n,r,i,a,o,s,c,l,u){if(t===0)p===!0&&(ue(e.BLEND),p=!1);else if(p===!1&&(le(e.BLEND),p=!0),t!==5){if(t!==m||u!==C){if((h!==100||v!==100)&&(e.blendEquation(e.FUNC_ADD),h=100,v=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:tn(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:tn(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:tn(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:tn(`WebGLState: Invalid blending: `,t)}g=null,_=null,y=null,b=null,x.set(0,0,0),S=0,m=t,C=u}}else a||=n,o||=r,s||=i,(n!==h||a!==v)&&(e.blendEquationSeparate(de[n],de[a]),h=n,v=a),(r!==g||i!==_||o!==y||s!==b)&&(e.blendFuncSeparate(fe[r],fe[i],fe[o],fe[s]),g=r,_=i,y=o,b=s),(c.equals(x)===!1||l!==S)&&(e.blendColor(c.r,c.g,c.b,l),x.copy(c),S=l),m=t,C=!1}function me(t){w!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),w=t)}function he(t){t===0?ue(e.CULL_FACE):(le(e.CULL_FACE),t!==T&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),T=t}function ge(t,n,i){t?(le(e.POLYGON_OFFSET_FILL),(D!==n||O!==i)&&(D=n,O=i,r.getReversed()&&(n=-n,i=-i),e.polygonOffset(n,i))):ue(e.POLYGON_OFFSET_FILL)}return{buffers:{color:n,depth:r,stencil:i},enable:le,disable:ue,bindFramebuffer:function(t,n){return l[t]!==n&&(e.bindFramebuffer(t,n),l[t]=n,t===e.DRAW_FRAMEBUFFER&&(l[e.FRAMEBUFFER]=n),t===e.FRAMEBUFFER&&(l[e.DRAW_FRAMEBUFFER]=n),!0)},drawBuffers:function(t,n){let r=d,i=!1;if(t){(r=u.get(n))===void 0&&(r=[],u.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)},useProgram:function(t){return f!==t&&(e.useProgram(t),f=t,!0)},setBlending:pe,setMaterial:function(t,a){t.side===2?ue(e.CULL_FACE):le(e.CULL_FACE);let o=t.side===1;a&&(o=!o),me(o),t.blending===1&&t.transparent===!1?pe(0):pe(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),r.setFunc(t.depthFunc),r.setTest(t.depthTest),r.setMask(t.depthWrite),n.setMask(t.colorWrite);let s=t.stencilWrite;i.setTest(s),s&&(i.setMask(t.stencilWriteMask),i.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),i.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),ge(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?le(e.SAMPLE_ALPHA_TO_COVERAGE):ue(e.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:me,setCullFace:he,setLineWidth:function(t){t!==E&&(k&&e.lineWidth(t),E=t)},setPolygonOffset:ge,setScissorTest:function(t){t?le(e.SCISSOR_TEST):ue(e.SCISSOR_TEST)},activeTexture:function(t){t===void 0&&(t=e.TEXTURE0+ee-1),re!==t&&(e.activeTexture(t),re=t)},bindTexture:function(t,n,r){r===void 0&&(r=re===null?e.TEXTURE0+ee-1:re);let i=A[r];i===void 0&&(i={type:void 0,texture:void 0},A[r]=i),(i.type!==t||i.texture!==n)&&(re!==r&&(e.activeTexture(r),re=r),e.bindTexture(t,n||ce[t]),i.type=t,i.texture=n)},unbindTexture:function(){let t=A[re];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)},compressedTexImage2D:function(){try{e.compressedTexImage2D(...arguments)}catch(e){tn(`WebGLState:`,e)}},compressedTexImage3D:function(){try{e.compressedTexImage3D(...arguments)}catch(e){tn(`WebGLState:`,e)}},texImage2D:function(){try{e.texImage2D(...arguments)}catch(e){tn(`WebGLState:`,e)}},texImage3D:function(){try{e.texImage3D(...arguments)}catch(e){tn(`WebGLState:`,e)}},pixelStorei:function(t,n){c[t]!==n&&(e.pixelStorei(t,n),c[t]=n)},getParameter:function(t){return c[t]===void 0?e.getParameter(t):c[t]},updateUBOMapping:function(t,n){let r=o.get(n);r===void 0&&(r=new WeakMap,o.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))},uniformBlockBinding:function(t,n,r){let i=o.get(n).get(t);a[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),a[i]=r)},texStorage2D:function(){try{e.texStorage2D(...arguments)}catch(e){tn(`WebGLState:`,e)}},texStorage3D:function(){try{e.texStorage3D(...arguments)}catch(e){tn(`WebGLState:`,e)}},texSubImage2D:function(){try{e.texSubImage2D(...arguments)}catch(e){tn(`WebGLState:`,e)}},texSubImage3D:function(){try{e.texSubImage3D(...arguments)}catch(e){tn(`WebGLState:`,e)}},compressedTexSubImage2D:function(){try{e.compressedTexSubImage2D(...arguments)}catch(e){tn(`WebGLState:`,e)}},compressedTexSubImage3D:function(){try{e.compressedTexSubImage3D(...arguments)}catch(e){tn(`WebGLState:`,e)}},scissor:function(t){oe.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),oe.copy(t))},viewport:function(t){j.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),j.copy(t))},reset:function(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),r.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),s={},c={},re=null,A={},l={},a={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new yi(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,oe.set(0,0,e.canvas.width,e.canvas.height),j.set(0,0,e.canvas.width,e.canvas.height),n.reset(),r.reset(),i.reset()}}}function C1(e,t,n,r,l,u,d){let f=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,p=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),m=new P,h=new WeakMap,g=new Set,_,v=new WeakMap,y=new Set,b=new FinalizationRegistry(e=>y.delete(e)),x=!1;try{x=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function S(e,t){return x?new OffscreenCanvas(e,t):Ct(`canvas`)}function C(e,t,n){let r=1,i=we(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);_===void 0&&(_=S(n,a));let o=t?S(n,a):_;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),en(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&en(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function w(e){return e.generateMipmaps}function T(t){e.generateMipmap(t)}function D(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function O(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];en(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&((c=t.get(`EXT_texture_norm16`))||en(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?_t:Sn.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function ee(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,en(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function k(e,t){return w(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function te(e){let t=new WeakRef(e);r.get(e).__ref=t,y.add(t),b.register(e,t,t)}function ne(e){let t=r.get(e).__ref;t!==void 0&&(y.delete(t),b.unregister(t))}function re(e){ie(e.target)}function A(e){ae(e.target)}function ie(e){e.removeEventListener(`dispose`,re),ne(e),function(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=v.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&oe(e),Object.keys(i).length===0&&v.delete(n)}r.remove(e)}(e),e.isVideoTexture&&h.delete(e),e.isHTMLTexture&&g.delete(e)}function ae(t){t.removeEventListener(`dispose`,A),ne(t),function(t){let n=r.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let i=t.depthTexture;if(i&&i.renderTarget===t&&ie(i),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let a=t.textures;for(let t=0,n=a.length;t<n;t++){let n=r.get(a[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),d.memory.textures--),r.remove(a[t])}r.remove(t)}(t)}function oe(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=v.get(i);delete a[n.__cacheKey],d.memory.textures--}let j=0;function se(t,i){let a=r.get(t);if(t.isVideoTexture&&function(e){let t=d.render.frame;h.get(e)!==t&&(h.set(e,t),e.update())}(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)en(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)en(`WebGLRenderer: Texture marked for update but image is incomplete`);else{he(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}function ce(t,i){let a=r.get(t);t.version>0&&a.__version!==t.version?function(t,i,a){if(i.image.length!==6)return;let o=pe(t,i),s=i.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+a);let c=r.get(s);if(s.version!==c.__version||o===!0){n.activeTexture(e.TEXTURE0+a);let t=Sn.getPrimaries(Sn.workingColorSpace),r=i.colorSpace===``?null:Sn.getPrimaries(i.colorSpace),d=i.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,i.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,i.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,i.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,d);let f=i.isCompressedTexture||i.image[0].isCompressedTexture,p=i.image[0]&&i.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!f&&!p?m[e]=C(i.image[e],!0,l.maxCubemapSize):m[e]=p?i.image[e].image:i.image[e],m[e]=Ce(i,m[e]);let h=m[0],g=u.convert(i.format,i.colorSpace),_=u.convert(i.type),v=O(i.internalFormat,g,_,i.normalized,i.colorSpace),y=i.isVideoTexture!==!0,b=c.__version===void 0||o===!0,x=s.dataReady,S=k(i,h),D;if(fe(e.TEXTURE_CUBE_MAP,i),i.isDepthTexture){if(v=ee(i.format===E,i.type),b){if(y)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,v,h.width,h.height);else for(let t=0;t<6;t++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,h.width,h.height,0,g,_,null)}}else if(f){y&&b&&n.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,h.width,h.height);for(let t=0;t<6;t++){D=m[t].mipmaps;for(let r=0;r<D.length;r++){let a=D[r];i.format===1023?y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,a.width,a.height,g,_,a.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,a.width,a.height,0,g,_,a.data):g===null?en(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):y?x&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,a.width,a.height,g,a.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,a.width,a.height,0,a.data)}}}else{if(D=i.mipmaps,y&&b){D.length>0&&S++;let t=we(m[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,t.width,t.height)}for(let t=0;t<6;t++)if(p){y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,g,_,m[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,m[t].width,m[t].height,0,g,_,m[t].data);for(let r=0;r<D.length;r++){let i=D[r].image[t].image;y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,v,i.width,i.height,0,g,_,i.data)}}else{y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,m[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,g,_,m[t]);for(let r=0;r<D.length;r++){let i=D[r];y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,g,_,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,v,g,_,i.image[t])}}}w(i)&&i.mipmapsAutoUpdate===!0&&T(e.TEXTURE_CUBE_MAP),c.__version=s.version,i.onUpdate&&i.onUpdate(i)}t.__version=i.version}(a,t,i):n.bindTexture(e.TEXTURE_CUBE_MAP,a.__webglTexture,e.TEXTURE0+i)}let le={[ur]:e.REPEAT,[bs]:e.CLAMP_TO_EDGE,[wu]:e.MIRRORED_REPEAT},ue={[od]:e.NEAREST,[i]:e.NEAREST_MIPMAP_NEAREST,[a]:e.NEAREST_MIPMAP_LINEAR,[o]:e.LINEAR,[s]:e.LINEAR_MIPMAP_NEAREST,[c]:e.LINEAR_MIPMAP_LINEAR},de={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function fe(n,i){if(i.type===1015&&t.has(`OES_texture_float_linear`)===!1&&(i.magFilter===1006||i.magFilter===1007||i.magFilter===1005||i.magFilter===1008||i.minFilter===1006||i.minFilter===1007||i.minFilter===1005||i.minFilter===1008)&&en(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.`),e.texParameteri(n,e.TEXTURE_WRAP_S,le[i.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,le[i.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,le[i.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,ue[i.magFilter]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,ue[i.minFilter]),i.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,de[i.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(i.magFilter===1003||i.minFilter!==1005&&i.minFilter!==1008||i.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(i.anisotropy>1||r.get(i).__currentAnisotropy){let a=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,a.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(i.anisotropy,l.getMaxAnisotropy())),r.get(i).__currentAnisotropy=i.anisotropy}}}function pe(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,re),te(n));let i=n.source,a=v.get(i);a===void 0&&(a={},v.set(i,a));let o=function(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}(n);if(o!==t.__cacheKey){a[o]===void 0&&(a[o]={texture:e.createTexture(),usedTimes:0},d.memory.textures++,r=!0),a[o].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&oe(n)),t.__cacheKey=o,t.__webglTexture=a[o].texture}return r}function me(e,t,n){return Math.floor(Math.floor(e/n)/t)}function he(t,i,a){let o=e.TEXTURE_2D;(i.isDataArrayTexture||i.isCompressedArrayTexture)&&(o=e.TEXTURE_2D_ARRAY),i.isData3DTexture&&(o=e.TEXTURE_3D);let s=pe(t,i),c=i.source;n.bindTexture(o,t.__webglTexture,e.TEXTURE0+a);let d=r.get(c);if(c.version!==d.__version||s===!0){if(n.activeTexture(e.TEXTURE0+a),!(typeof ImageBitmap<`u`&&i.image instanceof ImageBitmap)){let t=Sn.getPrimaries(Sn.workingColorSpace),r=i.colorSpace===``?null:Sn.getPrimaries(i.colorSpace),a=i.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,i.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,i.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,a)}n.pixelStorei(e.UNPACK_ALIGNMENT,i.unpackAlignment);let t=C(i.image,!1,l.maxTextureSize);t=Ce(i,t);let r=u.convert(i.format,i.colorSpace),f=u.convert(i.type),p=O(i.internalFormat,r,f,i.normalized,i.colorSpace,i.isVideoTexture);fe(o,i);let m,h=i.mipmaps,_=i.isVideoTexture!==!0,v=d.__version===void 0||s===!0,y=c.dataReady,b=k(i,t);if(i.isDepthTexture)p=ee(i.format===E,i.type),v&&(_?n.texStorage2D(e.TEXTURE_2D,1,p,t.width,t.height):n.texImage2D(e.TEXTURE_2D,0,p,t.width,t.height,0,r,f,null));else if(i.isDataTexture){if(h.length>0){_&&v&&n.texStorage2D(e.TEXTURE_2D,b,p,h[0].width,h[0].height);for(let t=0,i=h.length;t<i;t++)m=h[t],_?y&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,m.width,m.height,r,f,m.data):n.texImage2D(e.TEXTURE_2D,t,p,m.width,m.height,0,r,f,m.data);i.generateMipmaps=!1}else _?(v&&n.texStorage2D(e.TEXTURE_2D,b,p,t.width,t.height),y&&function(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=me(n.start,r.width,4),c=me(t.start,r.width,4);n.start<=i+1&&a===c&&me(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width);n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,l,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}(i,t,r,f)):n.texImage2D(e.TEXTURE_2D,0,p,t.width,t.height,0,r,f,t.data)}else if(i.isCompressedTexture){if(i.isCompressedArrayTexture){_&&v&&n.texStorage3D(e.TEXTURE_2D_ARRAY,b,p,h[0].width,h[0].height,t.depth);for(let a=0,o=h.length;a<o;a++)if(m=h[a],i.format!==1023){if(r!==null){if(_){if(y){if(i.layerUpdates.size>0){let t=gp(m.width,m.height,i.format,i.type);for(let o of i.layerUpdates){let i=m.data.subarray(o*t/m.data.BYTES_PER_ELEMENT,(o+1)*t/m.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,a,0,0,o,m.width,m.height,1,r,i)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,a,0,0,0,m.width,m.height,t.depth,r,m.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,a,p,m.width,m.height,t.depth,0,m.data,0,0)}else en(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else _?y&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,a,0,0,0,m.width,m.height,t.depth,r,f,m.data):n.texImage3D(e.TEXTURE_2D_ARRAY,a,p,m.width,m.height,t.depth,0,r,f,m.data);i.layerUpdates.size>0&&i.clearLayerUpdates()}else{_&&v&&n.texStorage2D(e.TEXTURE_2D,b,p,h[0].width,h[0].height);for(let t=0,a=h.length;t<a;t++)m=h[t],i.format===1023?_?y&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,m.width,m.height,r,f,m.data):n.texImage2D(e.TEXTURE_2D,t,p,m.width,m.height,0,r,f,m.data):r===null?en(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):_?y&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,m.width,m.height,r,m.data):n.compressedTexImage2D(e.TEXTURE_2D,t,p,m.width,m.height,0,m.data)}}else if(i.isDataArrayTexture){if(_){if(v&&n.texStorage3D(e.TEXTURE_2D_ARRAY,b,p,t.width,t.height,t.depth),y){if(i.layerUpdates.size>0){let a=gp(t.width,t.height,i.format,i.type);for(let o of i.layerUpdates){let i=t.data.subarray(o*a/t.data.BYTES_PER_ELEMENT,(o+1)*a/t.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,o,t.width,t.height,1,r,f,i)}i.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,t.width,t.height,t.depth,r,f,t.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,p,t.width,t.height,t.depth,0,r,f,t.data)}else if(i.isData3DTexture)_?(v&&n.texStorage3D(e.TEXTURE_3D,b,p,t.width,t.height,t.depth),y&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,t.width,t.height,t.depth,r,f,t.data)):n.texImage3D(e.TEXTURE_3D,0,p,t.width,t.height,t.depth,0,r,f,t.data);else if(i.isFramebufferTexture){if(v){if(_)n.texStorage2D(e.TEXTURE_2D,b,p,t.width,t.height);else{let i=t.width,a=t.height;for(let t=0;t<b;t++)n.texImage2D(e.TEXTURE_2D,t,p,i,a,0,r,f,null),i>>=1,a>>=1}}}else if(i.isHTMLTexture){if(`texElementImage2D`in e){let n=e.canvas;if(n.hasAttribute(`layoutsubtree`)||n.setAttribute(`layoutsubtree`,`true`),t.parentNode!==n){n.appendChild(t),g.add(i),n.onpaint=e=>{let t=e.changedElements;for(let e of g)t.includes(e.image)&&(e.needsUpdate=!0)},n.requestPaint();return}if(e.texElementImage2D.length===3)e.texElementImage2D(e.TEXTURE_2D,e.RGBA8,t);else{let n=e.RGBA,r=e.RGBA,i=e.UNSIGNED_BYTE;e.texElementImage2D(e.TEXTURE_2D,0,n,r,i,t)}e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(h.length>0){if(_&&v){let t=we(h[0]);n.texStorage2D(e.TEXTURE_2D,b,p,t.width,t.height)}for(let t=0,i=h.length;t<i;t++)m=h[t],_?y&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,r,f,m):n.texImage2D(e.TEXTURE_2D,t,p,r,f,m);i.generateMipmaps=!1}else if(_){if(v){let r=we(t);n.texStorage2D(e.TEXTURE_2D,b,p,r.width,r.height)}y&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,r,f,t)}else n.texImage2D(e.TEXTURE_2D,0,p,r,f,t);w(i)&&i.mipmapsAutoUpdate===!0&&T(o),d.__version=c.version,i.onUpdate&&i.onUpdate(i)}t.__version=i.version}function ge(t,i,a,o,s,c){let l=u.convert(a.format,a.colorSpace),d=u.convert(a.type),p=O(a.internalFormat,l,d,a.normalized,a.colorSpace),m=r.get(i),h=r.get(a);if(h.__renderTarget=i,!m.__hasExternalTextures){let t=Math.max(1,i.width>>c),r=Math.max(1,i.height>>c);s===e.TEXTURE_3D||s===e.TEXTURE_2D_ARRAY?n.texImage3D(s,c,p,t,r,i.depth,0,l,d,null):n.texImage2D(s,c,p,t,r,0,l,d,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),Se(i)?f.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,o,s,h.__webglTexture,0,xe(i)):(s===e.TEXTURE_2D||s>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&s<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,o,s,h.__webglTexture,c),n.bindFramebuffer(e.FRAMEBUFFER,null)}function _e(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=ee(n.stencilBuffer,a),s=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;Se(n)?f.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,xe(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,xe(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,s,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let a=t[i],o=u.convert(a.format,a.colorSpace),s=u.convert(a.type),c=O(a.internalFormat,o,s,a.normalized,a.colorSpace);Se(n)?f.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,xe(n),c,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,xe(n),c,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,c,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function ve(t,i,a){let o=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let s=r.get(i.depthTexture);s.__renderTarget=i;let c=o?i.depthTexture.image[0]:i.depthTexture.image;s.__webglTexture&&c.width===i.width&&c.height===i.height||(c.width=i.width,c.height=i.height,i.depthTexture.needsUpdate=!0),o?ce(i.depthTexture,0):se(i.depthTexture,0);let l=s.__webglTexture,u=xe(i),d=o?e.TEXTURE_CUBE_MAP_POSITIVE_X+a:e.TEXTURE_2D,p=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)Se(i)?f.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,d,l,0,u):e.framebufferTexture2D(e.FRAMEBUFFER,p,d,l,0);else if(i.depthTexture.format===1027)Se(i)?f.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,d,l,0,u):e.framebufferTexture2D(e.FRAMEBUFFER,p,d,l,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function ye(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)ve(i.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?ve(i.__webglFramebuffer[0],t,0):ve(i.__webglFramebuffer,t,0)}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),_e(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),_e(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}n.bindFramebuffer(e.FRAMEBUFFER,null)}let be=[];function xe(e){return Math.min(l.maxSamples,e.samples)}function Se(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function Ce(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(Sn.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&en(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):tn(`WebGLTextures: Unsupported texture color space:`,n)),t}function we(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(m.width=e.naturalWidth||e.width,m.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(m.width=e.displayWidth,m.height=e.displayHeight):(m.width=e.width,m.height=e.height),m}this.allocateTextureUnit=function(){let e=j;return e>=l.maxTextures&&en(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+l.maxTextures),j+=1,e},this.resetTextureUnits=function(){j=0},this.getTextureUnits=function(){return j},this.setTextureUnits=function(e){j=e},this.setTexture2D=se,this.setTexture2DArray=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?he(a,t,i):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i))},this.setTexture3D=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?he(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)},this.setTextureCube=ce,this.rebindTextures=function(t,n,i){let a=r.get(t);n!==void 0&&ge(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&ye(t)},this.setupRenderTarget=function(t){let i=t.texture,a=r.get(t),o=r.get(i);t.addEventListener(`dispose`,A),te(t);let s=t.textures,c=t.isWebGLCubeRenderTarget===!0,l=s.length>1;if(l||(o.__webglTexture===void 0&&(o.__webglTexture=e.createTexture()),o.__version=i.version,d.memory.textures++),c){a.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps.length>0){a.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)a.__webglFramebuffer[t][n]=e.createFramebuffer()}else a.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps.length>0){a.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)a.__webglFramebuffer[t]=e.createFramebuffer()}else a.__webglFramebuffer=e.createFramebuffer();if(l)for(let t=0,n=s.length;t<n;t++){let n=r.get(s[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),d.memory.textures++)}if(t.samples>0&&Se(t)===!1){a.__webglMultisampledFramebuffer=e.createFramebuffer(),a.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,a.__webglMultisampledFramebuffer);for(let n=0;n<s.length;n++){let r=s[n];a.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,a.__webglColorRenderbuffer[n]);let i=u.convert(r.format,r.colorSpace),o=u.convert(r.type),c=O(r.internalFormat,i,o,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),l=xe(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,l,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,a.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(a.__webglDepthRenderbuffer=e.createRenderbuffer(),_e(a.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(c){n.bindTexture(e.TEXTURE_CUBE_MAP,o.__webglTexture),fe(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)ge(a.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else ge(a.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);w(i)?T(e.TEXTURE_CUBE_MAP):i.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}else if(l){for(let i=0,o=s.length;i<o;i++){let o=s[i],c=r.get(o),l=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(l=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(l,c.__webglTexture),fe(l,o),ge(a.__webglFramebuffer,t,o,e.COLOR_ATTACHMENT0+i,l,0),w(o)&&T(l)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,o.__webglTexture),fe(r,i),i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)ge(a.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else ge(a.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);w(i)?T(r):i.mipmaps.length>0&&e.texParameteri(r,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}t.depthBuffer&&ye(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(w(a)&&a.mipmapsAutoUpdate===!0){let t=D(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),T(t),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(Se(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,c=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,l=r.get(t),u=i.length>1;if(u)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,l.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,l.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,l.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),u){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,l.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),p===!0&&(be.length=0,be.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&be.push(c),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,be))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),u)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,l.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,l.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,l.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&p){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=ye,this.setupFrameBufferTexture=ge,this.useMultisampledRTT=Se,this.dispose=function(){for(let e of y){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?ae(t):ie(t))}y.clear(),g.clear()}}function w1(e,t){return{convert:function(n,r=``){let i,a=Sn.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if((i=t.get(`WEBGL_compressed_texture_s3tc_srgb`))!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if((i=t.get(`WEBGL_compressed_texture_s3tc`))!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if((i=t.get(`WEBGL_compressed_texture_pvrtc`))!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if((i=t.get(`WEBGL_compressed_texture_etc`))!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if((i=t.get(`WEBGL_compressed_texture_astc`))!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if((i=t.get(`EXT_texture_compression_bptc`))!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if((i=t.get(`EXT_texture_compression_rgtc`))!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}}}var T1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,E1=`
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

}`,e0=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new dl(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new rd({vertexShader:T1,fragmentShader:E1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new I(new xu(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},t0=class extends an{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,u=null,d=null,f=null,p=null,h=null,g=typeof XRWebGLBinding<`u`,_=new e0,v={},b=t.getContextAttributes(),x=null,S=null,C=[],D=[],O=new P,ee=null,k=null,te=new xf;te.viewport=new or;let ne=new xf;ne.viewport=new or;let re=[te,ne],A=new op,ie=null,ae=null;function oe(e){let t=D.indexOf(e.inputSource);if(t===-1)return;let n=C[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function j(){r.removeEventListener(`select`,oe),r.removeEventListener(`selectstart`,oe),r.removeEventListener(`selectend`,oe),r.removeEventListener(`squeeze`,oe),r.removeEventListener(`squeezestart`,oe),r.removeEventListener(`squeezeend`,oe),r.removeEventListener(`end`,j),r.removeEventListener(`inputsourceschange`,se);for(let e=0;e<C.length;e++){let t=D[e];t!==null&&(D[e]=null,C[e].disconnect(t))}ie=null,ae=null,_.reset();for(let e in v)delete v[e];if(e.setRenderTarget(x),p=null,f=null,d=null,r=null,S=null,ue.stop(),n.isPresenting=!1,e.setPixelRatio(ee),e.setSize(O.width,O.height,!1),k!==null){let e=k.camera;e.fov=k.fov,e.zoom=k.zoom,e.updateProjectionMatrix(),k=null}n.dispatchEvent({type:`sessionend`})}function se(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=D.indexOf(n);r>=0&&(D[r]=null,C[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=D.indexOf(n);if(r===-1){for(let e=0;e<C.length;e++)if(e>=D.length){D.push(n),r=e;break}else if(D[e]===null){D[e]=n,r=e;break}if(r===-1)break}let i=C[r];i&&i.connect(n)}}function ce(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=C[e];return t===void 0&&(t=new mi,C[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=C[e];return t===void 0&&(t=new mi,C[e]=t),t.getGripSpace()},this.getHand=function(e){let t=C[e];return t===void 0&&(t=new mi,C[e]=t),t.getHandSpace()},this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&en(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&en(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return f===null?p:f},this.getBinding=function(){return d===null&&g&&(d=new XRWebGLBinding(r,t)),d},this.getFrame=function(){return h},this.getSession=function(){return r},this.setSession=async function(u){if((r=u)!==null){if(x=e.getRenderTarget(),r.addEventListener(`select`,oe),r.addEventListener(`selectstart`,oe),r.addEventListener(`selectend`,oe),r.addEventListener(`squeeze`,oe),r.addEventListener(`squeezestart`,oe),r.addEventListener(`squeezeend`,oe),r.addEventListener(`end`,j),r.addEventListener(`inputsourceschange`,se),b.xrCompatible!==!0&&await t.makeXRCompatible(),ee=e.getPixelRatio(),e.getSize(O),g&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;b.depth&&(o=b.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=b.stencil?E:T,a=b.stencil?y:m);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};d=this.getBinding(),f=d.createProjectionLayer(s),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),S=new cr(f.textureWidth,f.textureHeight,{format:w,type:l,depthTexture:new ll(f.textureWidth,f.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:b.stencil,colorSpace:e.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let n={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:i};p=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),S=new cr(p.framebufferWidth,p.framebufferHeight,{format:w,type:l,colorSpace:e.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),ue.setContext(r),ue.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()},this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;_.texture!==null&&(_.depthNear>0&&(t=_.depthNear),_.depthFar>0&&(n=_.depthFar)),A.near=ne.near=te.near=t,A.far=ne.far=te.far=n,(ie!==A.near||ae!==A.far)&&(r.updateRenderState({depthNear:A.near,depthFar:A.far}),ie=A.near,ae=A.far),A.layers.mask=e.layers.mask|6,te.layers.mask=A.layers.mask&-5,ne.layers.mask=A.layers.mask&-3;let i=e.parent,a=A.cameras;ce(A,i);for(let e=0;e<a.length;e++)ce(a[e],i);A.projectionMatrix.copy(te.projectionMatrix),A.projectionMatrixInverse.copy(te.projectionMatrixInverse),k===null&&e.isPerspectiveCamera&&(k={camera:e,fov:e.fov,zoom:e.zoom}),function(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=cn*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}(e,A,i)},this.getCamera=function(){return A},this.getFoveation=function(){if(f!==null||p!==null)return s},this.setFoveation=function(e){s=e,f!==null&&(f.fixedFoveation=e),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=e)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(A)},this.getCameraTexture=function(e){return v[e]};let le=null,ue=new _p;ue.setAnimationLoop(function(t,i){if(u=i.getViewerPose(c||a),h=i,u!==null){let t=u.views;p!==null&&(e.setRenderTargetFramebuffer(S,p.framebuffer),e.setRenderTarget(S));let i=!1;t.length!==A.cameras.length&&(A.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(p!==null)a=p.getViewport(r);else{let t=d.getViewSubImage(f,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(S,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(S))}let o=re[n];o===void 0&&(o=new xf,o.layers.enable(n),o.viewport=new or,re[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(A.matrix.copy(o.matrix),A.matrix.decompose(A.position,A.quaternion,A.scale)),i===!0&&A.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&g){d=n.getBinding();let e=d.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&_.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&g){e.state.unbindTexture(),d=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=v[n];e||(e=new dl,v[n]=e);let t=d.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<C.length;e++){let t=D[e],n=C[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}le&&le(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),h=null}),this.setAnimationLoop=function(e){le=e},this.dispose=function(){}}},n0=new dr,r0=new vn;r0.set(-1,0,0,0,1,0,0,0,1);function i0(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(n0.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(r0),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}return{refreshFogUniforms:function(t,n){n.color.getRGB(t.fogColor.value,Eu(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)},refreshMaterialUniforms:function(e,i,a,o,s){i.isNodeMaterial?i.uniformsNeedUpdate=!1:i.isMeshBasicMaterial?r(e,i):i.isMeshLambertMaterial?(r(e,i),i.envMap&&(e.envMapIntensity.value=i.envMapIntensity)):i.isMeshToonMaterial?(r(e,i),function(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}(e,i)):i.isMeshPhongMaterial?(r(e,i),function(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}(e,i),i.envMap&&(e.envMapIntensity.value=i.envMapIntensity)):i.isMeshStandardMaterial?(r(e,i),function(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}(e,i),i.isMeshPhysicalMaterial&&function(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}(e,i,s)):i.isMeshMatcapMaterial?(r(e,i),function(e,t){t.matcap&&(e.matcap.value=t.matcap)}(e,i)):i.isMeshDepthMaterial?r(e,i):i.isMeshDistanceMaterial?(r(e,i),function(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}(e,i)):i.isMeshNormalMaterial?r(e,i):i.isLineBasicMaterial?(function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}(e,i),i.isLineDashedMaterial&&function(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}(e,i)):i.isPointsMaterial?function(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i,a,o):i.isSpriteMaterial?function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i):i.isShadowMaterial?(e.color.value.copy(i.color),e.opacity.value=i.opacity):i.isShaderMaterial&&(i.uniformsNeedUpdate=!1)}}}function a0(e,t,n,r){let i={},a={};function o(t,n,r,i){if(function(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)c(i[n],e,n)===!0&&(t=!0);return t}return c(i,r,a)}(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=l(i,!0);s(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else s(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function s(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function c(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function l(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?en(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):en(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function u(t){let n=t.target;n.removeEventListener(`dispose`,u),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}return{bind:function(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])},update:function(n,s){let c=i[n.id];c===void 0&&(function(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=l(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}(n),c=function(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}(n),i[n.id]=c,n.addEventListener(`dispose`,u));let d=s.program;r.updateUBOMapping(n,d);let f=t.render.frame;a[n.id]!==f&&(function(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)o(t[n],e,n,a);else o(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}(n),a[n.id]=f)},dispose:function(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}}}var o0=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),s0=null,c0=class{constructor(e={}){let{canvas:t=function(){let e=Ct(`canvas`);return e.style.display=`block`,e}(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:s=!1,premultipliedAlpha:u=!0,preserveDrawingBuffer:d=!1,powerPreference:p=`default`,failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:b=!1,outputBufferType:x=l}=e;this.isWebGLRenderer=!0;let S;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);S=n.getContextAttributes().alpha}else S=a;let C=x,w=new Set([te,k,O]),T=new Set([l,m,f,y,_,v]),E=new Uint32Array(4),D=new Int32Array(4),ne={textures:[],min:[],max:[],resolution:[]},re=null,A=null,ie=[],ae=[],oe=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let j=this,se=!1,ce=null,le=null,ue=null,de=null;this._outputColorSpace=gt;let fe=0,pe=0,me=null,he=-1,ge=null,_e=new or,ve=new or,ye=null,be=new yi(0),xe=0,Se=t.width,Ce=t.height,we=1,Te=null,Ee=null,et=new or(0,0,Se,Ce),tt=new or(0,0,Se,Ce),nt=!1,rt=new dc,it=new pc,at=!1,ot=!1,st=new dr,ct=new F,lt=new or,ut={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},dt=!1;function ft(){return me===null?we:1}let M=n;function pt(e,n){return t.getContext(e,n)}let mt,ht,N,_t,vt,yt,bt,xt,wt,Et,nn,rn,an,on,sn,cn,ln,un,dn,fn,pn,mn,P;try{let e={alpha:!0,depth:r,stencil:i,antialias:s,premultipliedAlpha:u,preserveDrawingBuffer:d,powerPreference:p,failIfMajorPerformanceCaveat:h};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r187`),t.addEventListener(`webglcontextlost`,_n,!1),t.addEventListener(`webglcontextrestored`,vn,!1),t.addEventListener(`webglcontextcreationerror`,yn,!1),M===null){let t=`webgl2`;if((M=pt(t,e))===null)throw pt(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}hn()}catch(e){throw t.removeEventListener(`webglcontextlost`,_n,!1),t.removeEventListener(`webglcontextrestored`,vn,!1),t.removeEventListener(`webglcontextcreationerror`,yn,!1),tn(`WebGLRenderer: `+e.message),e}function hn(){mt=new _m(M),mt.init(),pn=new w1(M,mt),ht=new em(M,mt,e,pn),N=new S1(M,mt),ht.reversedDepthBuffer&&b&&N.buffers.depth.setReversed(!0),le=M.createFramebuffer(),ue=M.createFramebuffer(),de=M.createFramebuffer(),_t=new bm(M),vt=new r1,yt=new C1(M,mt,N,vt,ht,pn,_t),bt=new gm(j),xt=new vp(M),mn=new Tp(M,xt),wt=new vm(M,xt,_t,mn),Et=new Sm(M,wt,xt,mn,_t),un=new xm(M,ht,yt),sn=new tm(vt),nn=new n1(j,bt,mt,ht,mn,sn),rn=new i0(j,vt),an=new s1,on=new p1(mt),ln=new wp(j,bt,N,Et,S,u),cn=new x1(j,Et,ht),P=new a0(M,_t,ht,N),dn=new Ep(M,mt,_t),fn=new ym(M,mt,_t),_t.programs=nn.programs,j.capabilities=ht,j.extensions=mt,j.properties=vt,j.renderLists=an,j.shadowMap=cn,j.state=N,j.info=_t}C!==1009&&(oe=new wm(C,t.width,t.height,s,r,i));let gn=new t0(j,M);function _n(e){e.preventDefault(),Tt(`WebGLRenderer: Context Lost.`),se=!0}function vn(){Tt(`WebGLRenderer: Context Restored.`),se=!1;let e=_t.autoReset,t=cn.enabled,n=cn.autoUpdate,r=cn.needsUpdate,i=cn.type;hn(),_t.autoReset=e,cn.enabled=t,cn.autoUpdate=n,cn.needsUpdate=r,cn.type=i}function yn(e){tn(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function bn(e){let t=e.target;t.removeEventListener(`dispose`,bn),function(e){(function(e){let t=vt.get(e).programs;t!==void 0&&(t.forEach(function(e){nn.releaseProgram(e)}),e.isShaderMaterial&&nn.releaseShaderCache(e))})(e),vt.remove(e)}(t)}function xn(e,t,n,r){ce!==null&&e.isNodeMaterial&&ce.setObject(r,e),at===!0&&sn.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,sr(e,t,r),e.side=0,e.needsUpdate=!0,sr(e,t,r),e.side=2):sr(e,t,r)}this.xr=gn,this.getContext=function(){return M},this.getContextAttributes=function(){return M.getContextAttributes()},this.forceContextLoss=function(){let e=mt.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=mt.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return we},this.setPixelRatio=function(e){e!==void 0&&(we=e,this.setSize(Se,Ce,!1))},this.getSize=function(e){return e.set(Se,Ce)},this.setSize=function(e,n,r=!0){gn.isPresenting?en(`WebGLRenderer: Can't change size while VR device is presenting.`):(Se=e,Ce=n,t.width=Math.floor(e*we),t.height=Math.floor(n*we),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),oe!==null&&oe.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(Se*we,Ce*we).floor()},this.setDrawingBufferSize=function(e,n,r){Se=e,Ce=n,we=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(C===1009)tn(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){en(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}oe.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(_e)},this.getViewport=function(e){return e.copy(et)},this.setViewport=function(e,t,n,r){e.isVector4?et.set(e.x,e.y,e.z,e.w):et.set(e,t,n,r),N.viewport(_e.copy(et).multiplyScalar(ft()).round())},this.getScissor=function(e){return e.copy(tt)},this.setScissor=function(e,t,n,r){e.isVector4?tt.set(e.x,e.y,e.z,e.w):tt.set(e,t,n,r),N.scissor(ve.copy(tt).multiplyScalar(ft()).round())},this.getScissorTest=function(){return nt},this.setScissorTest=function(e){N.setScissorTest(nt=e)},this.setOpaqueSort=function(e){Te=e},this.setTransparentSort=function(e){Ee=e},this.getClearColor=function(e){return e.copy(ln.getClearColor())},this.setClearColor=function(){ln.setClearColor(...arguments)},this.getClearAlpha=function(){return ln.getClearAlpha()},this.setClearAlpha=function(){ln.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(me!==null){let t=me.texture.format;e=w.has(t)}if(e){let e=me.texture.type,t=T.has(e),n=ln.getClearColor(),r=ln.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(E[0]=i,E[1]=a,E[2]=o,E[3]=r,M.clearBufferuiv(M.COLOR,0,E)):(D[0]=i,D[1]=a,D[2]=o,D[3]=r,M.clearBufferiv(M.COLOR,0,D))}else r|=M.COLOR_BUFFER_BIT}t&&(r|=M.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=M.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&M.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),ce=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,_n,!1),t.removeEventListener(`webglcontextrestored`,vn,!1),t.removeEventListener(`webglcontextcreationerror`,yn,!1),ln.dispose(),an.dispose(),on.dispose(),yt.dispose(),vt.dispose(),bt.dispose(),Et.dispose(),wt.dispose(),mn.dispose(),P.dispose(),nn.dispose(),gn.dispose(),gn.removeEventListener(`sessionstart`,wn),gn.removeEventListener(`sessionend`,Tn),En.stop()},this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=ut);let s=i.isMesh&&i.matrixWorld.determinantAffine()<0,c=function(e,t,n,r,i){t.isScene!==!0&&(t=ut),yt.resetTextureUnits();let a=t.fog,s=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,c=me===null?j.outputColorSpace:me.isXRRenderTarget===!0?me.texture.colorSpace:Sn.workingColorSpace,l=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,u=bt.get(r.envMap||s,l),d=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,f=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),p=!!n.morphAttributes.position,m=!!n.morphAttributes.normal,h=!!n.morphAttributes.color,_=0;r.toneMapped&&(me===null||me.isXRRenderTarget===!0)&&(_=j.toneMapping);let v=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,y=v===void 0?0:v.length,b=vt.get(r),x=A.state.lights;if(at===!0&&(ot===!0||e!==ge)){let t=e===ge&&r.id===he;sn.setState(r,e,t)}let S=!1,C=!1;r.version===b.__version?b.needsLights&&b.lightsStateVersion!==x.state.version||i.isBatchedMesh&&b.batching===!1||!i.isBatchedMesh&&b.batching===!0||i.isBatchedMesh&&b.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&b.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&b.instancing===!1||!i.isInstancedMesh&&b.instancing===!0||i.isSkinnedMesh&&b.skinning===!1||!i.isSkinnedMesh&&b.skinning===!0||i.isInstancedMesh&&b.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&b.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&b.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&b.instancingMorph===!1&&i.morphTexture!==null?S=!0:b.envMap===u?r.fog===!0&&b.fog!==a||b.numClippingPlanes!==void 0&&(b.numClippingPlanes!==sn.numPlanes||b.numIntersection!==sn.numIntersection)?S=!0:b.vertexAlphas===d&&b.vertexTangents===f&&b.morphTargets===p&&b.morphNormals===m&&b.morphColors===h&&b.morphTargetsCount===y&&b.numLightProbeGrids===ar(A.state.lightProbeGridArray)?(b.outputColorSpace!==c||b.toneMapping!==_)&&(C=!0):S=!0:S=!0:(S=!0,b.__version=r.version);let w=b.currentProgram;(S===!0||C===!0)&&(w=C===!0?function(e,t,n,r,i){let a=vt.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=sr(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}(r,t,i,c,_):sr(r,t,i),ce&&r.isNodeMaterial&&ce.onUpdateProgram(r,w,b));let T=!1,E=!1,D=!1,O=w.getUniforms(),k=b.uniforms;if(N.useProgram(w.program)&&(D=E=T=!0),r.id!==he&&(he=r.id,E=!0),T||ge!==e){N.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),O.setValue(M,`projectionMatrix`,e.projectionMatrix),O.setValue(M,`viewMatrix`,e.matrixWorldInverse);let t=O.map.cameraPosition;t!==void 0&&t.setValue(M,ct.setFromMatrixPosition(e.matrixWorld)),ht.logarithmicDepthBuffer&&O.setValue(M,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&O.setValue(M,`isOrthographic`,e.isOrthographicCamera===!0),ge!==e&&(ge=e,D=E=!0)}if(b.needsLights&&(x.state.sunShadowMap.length>0&&O.setValue(M,`sunShadowMap`,x.state.sunShadowMap,yt),x.state.directionalShadowMap.length>0&&O.setValue(M,`directionalShadowMap`,x.state.directionalShadowMap,yt),x.state.spotShadowMap.length>0&&O.setValue(M,`spotShadowMap`,x.state.spotShadowMap,yt),x.state.pointShadowMap.length>0&&O.setValue(M,`pointShadowMap`,x.state.pointShadowMap,yt)),i.isSkinnedMesh){O.setOptional(M,i,`bindMatrix`),O.setOptional(M,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),O.setValue(M,`boneTexture`,e.boneTexture,yt))}i.isBatchedMesh&&(O.setOptional(M,i,`batchingTexture`),O.setValue(M,`batchingTexture`,i._matricesTexture,yt),O.setOptional(M,i,`batchingIdTexture`),O.setValue(M,`batchingIdTexture`,i._indirectTexture,yt),O.setOptional(M,i,`batchingColorTexture`),i._colorsTexture!==null&&O.setValue(M,`batchingColorTexture`,i._colorsTexture,yt));let te=n.morphAttributes;if((te.position!==void 0||te.normal!==void 0||te.color!==void 0)&&un.update(i,n,w),(E||b.receiveShadow!==i.receiveShadow)&&(b.receiveShadow=i.receiveShadow,O.setValue(M,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(k.envMapIntensity.value=t.environmentIntensity),k.dfgLUT!==void 0&&(k.dfgLUT.value=(s0===null&&(s0=new sc(o0,16,16,ee,g),s0.name=`DFG_LUT`,s0.minFilter=o,s0.magFilter=o,s0.wrapS=bs,s0.wrapT=bs,s0.generateMipmaps=!1,s0.needsUpdate=!0),s0)),E){if(O.setValue(M,`toneMappingExposure`,j.toneMappingExposure),b.needsLights&&function(e,t){e.ambientLightColor.needsUpdate=t,e.lightProbe.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}(k,D),a&&r.fog===!0&&rn.refreshFogUniforms(k,a),rn.refreshMaterialUniforms(k,r,we,Ce,A.state.transmissionRenderTarget[e.id]),b.needsLights&&b.numLightProbeGrids>0){let e=ne,t=0;for(let n of A.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,t++);for(let n in e)e[n].length=t;k.probesSH.value=e.textures,k.probesMin.value=e.min,k.probesMax.value=e.max,k.probesResolution.value=e.resolution}i_.upload(M,lr(b),k,yt)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(i_.upload(M,lr(b),k,yt),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&O.setValue(M,`center`,i.center),O.setValue(M,`modelViewMatrix`,i.modelViewMatrix),O.setValue(M,`normalMatrix`,i.normalMatrix),O.setValue(M,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];P.update(n,w),P.bind(n,w)}}return w}(e,t,n,r,i);N.setMaterial(r,s);let l=n.index,u=1;if(r.wireframe===!0){if((l=wt.getWireframeAttribute(n))===void 0)return;u=2}let d=n.drawRange,f=n.attributes.position,p=d.start*u,m=(d.start+d.count)*u;a!==null&&(p=Math.max(p,a.start*u),m=Math.min(m,(a.start+a.count)*u)),l===null?f!=null&&(p=Math.max(p,0),m=Math.min(m,f.count)):(p=Math.max(p,0),m=Math.min(m,l.count));let h=m-p;if(h<0||h===1/0)return;mn.setup(i,r,c,n,l);let _,v=dn;if(l!==null&&(_=xt.get(l),(v=fn).setIndex(_)),i.isMesh)r.wireframe===!0?(N.setLineWidth(r.wireframeLinewidth*ft()),v.setMode(M.LINES)):v.setMode(M.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),N.setLineWidth(e*ft()),i.isLineSegments?v.setMode(M.LINES):i.isLineLoop?v.setMode(M.LINE_LOOP):v.setMode(M.LINE_STRIP)}else i.isPoints?v.setMode(M.POINTS):i.isSprite&&v.setMode(M.TRIANGLES);if(i.isBatchedMesh){if(mt.get(`WEBGL_multi_draw`))v.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=l?xt.get(l).bytesPerElement:1,o=vt.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(M,`_gl_DrawID`,r),v.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)v.renderInstances(p,h,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);v.renderInstances(p,h,t)}else v.render(p,h)},this.compile=function(e,t,n=null){n===null&&(n=e),ce!==null&&ce.renderStart(e,t,n),A=on.get(n),A.init(t),ae.push(A),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(A.pushLight(e),e.castShadow&&A.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(A.pushLight(e),e.castShadow&&A.pushShadow(e))}),A.setupLights(),ce!==null&&ce.updateLights(A.state.lightsArray),ot=this.localClippingEnabled,(at=sn.init(this.clippingPlanes,ot))===!0&&sn.setGlobalState(this.clippingPlanes,t),ce!==null&&cn.render(A.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];xn(o,n,t,e),r.add(o)}else xn(i,n,t,e),r.add(i)}}),A=ae.pop(),ce!==null&&ce.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=vt.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}mt.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let Cn=null;function wn(){En.stop()}function Tn(){En.start()}let En=new _p;function er(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)A.pushLight(e),e.castShadow&&A.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?it:rt;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&lt.setFromMatrixPosition(e.matrixWorld).applyMatrix4(st);let i=Et.update(e),a=e.material;a.visible&&re.push(e,i,a,n,lt.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?it:rt;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=Et.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),lt.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),lt.copy(e.boundingSphere.center)),lt.applyMatrix4(e.matrixWorld).applyMatrix4(st)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&re.push(e,i,c,n,lt.z,s,t)}}else a.visible&&re.push(e,i,a,n,lt.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)er(i[e],t,n,r)}function tr(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;A.setupLightsView(n),at===!0&&sn.setGlobalState(j.clippingPlanes,n),r&&N.viewport(_e.copy(r)),i.length>0&&rr(i,t,n),a.length>0&&rr(a,t,n),o.length>0&&rr(o,t,n),N.buffers.depth.setTest(!0),N.buffers.depth.setMask(!0),N.buffers.color.setMask(!0),N.setPolygonOffset(!1)}function nr(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(A.state.transmissionRenderTarget[r.id]===void 0){let e=mt.has(`EXT_color_buffer_half_float`)||mt.has(`EXT_color_buffer_float`);A.state.transmissionRenderTarget[r.id]=new cr(1,1,{generateMipmaps:!0,type:e?g:l,minFilter:c,samples:Math.max(4,ht.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Sn.workingColorSpace})}let a=A.state.transmissionRenderTarget[r.id],o=r.viewport||_e;a.setSize(o.z*j.transmissionResolutionScale,o.w*j.transmissionResolutionScale);let s=j.getRenderTarget(),u=j.getActiveCubeFace(),d=j.getActiveMipmapLevel();j.setRenderTarget(a),j.getClearColor(be),(xe=j.getClearAlpha())<1&&j.setClearColor(0xffffff,.5),j.clear(),dt&&ln.render(n);let f=j.toneMapping;j.toneMapping=0;let p=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),A.setupLightsView(r),at===!0&&sn.setGlobalState(j.clippingPlanes,r),rr(e,n,r),yt.updateMultisampleRenderTarget(a),yt.updateRenderTargetMipmap(a),mt.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,ir(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(yt.updateMultisampleRenderTarget(a),yt.updateRenderTargetMipmap(a))}j.setRenderTarget(s,u,d),j.setClearColor(be,xe),p!==void 0&&(r.viewport=p),j.toneMapping=f}function rr(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&ir(o,t,n,s,l,c)}}function ir(e,t,n,r,i,a){ce!==null&&i.isNodeMaterial&&ce.setObject(e,i),e.onBeforeRender(j,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(j,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,j.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,j.renderBufferDirect(n,t,r,i,e,a),i.side=2):j.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(j,t,n,r,i,a)}function ar(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function sr(e,t,n){t.isScene!==!0&&(t=ut);let r=vt.get(e),i=A.state.lights,a=A.state.shadowsArray,o=i.state.version,s=nn.getParameters(e,i.state,a,t,n,A.state.lightProbeGridArray),c=nn.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=bt.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,bn),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return ur(e,s),d}else s.uniforms=nn.getUniforms(e),ce!==null&&e.isNodeMaterial&&ce.build(e,n,s),e.onBeforeCompile(s,j),d=nn.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=sn.uniform),ur(e,s),r.needsLights=e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0,r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.lightProbe.value=i.state.probe,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=ar(A.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function lr(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=i_.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function ur(e,t){let n=vt.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function fr(e){let t=vt.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=ht.textureFormatReadable(e.format),t.__typeReadable=ht.textureTypeReadable(e.type)),t}En.setAnimationLoop(function(e){Cn&&Cn(e)}),typeof self<`u`&&En.setContext(self),this.setAnimationLoop=function(e){Cn=e,gn.setAnimationLoop(e),e===null?En.stop():En.start()},gn.addEventListener(`sessionstart`,wn),gn.addEventListener(`sessionend`,Tn),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){tn(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(se===!0)return;ce!==null&&ce.renderStart(e,t);let n=gn.enabled===!0&&gn.isPresenting===!0,r=oe!==null&&(me===null||n)&&oe.begin(j,me);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),gn.enabled===!0&&gn.isPresenting===!0&&(oe===null||oe.isCompositing()===!1)&&(gn.cameraAutoUpdate===!0&&gn.updateCamera(t),t=gn.getCamera()),e.isScene===!0&&e.onBeforeRender(j,e,t,me),A=on.get(e,ae.length),A.init(t),A.state.textureUnits=yt.getTextureUnits(),ae.push(A),st.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?it.setFromArrayCamera(t):rt.setFromProjectionMatrix(st,St,t.reversedDepth),ot=this.localClippingEnabled,at=sn.init(this.clippingPlanes,ot),re=an.get(e,ie.length),re.init(),ie.push(re),this.info.render.frame++,gn.enabled===!0&&gn.isPresenting===!0){let e=j.xr.getDepthSensingMesh();e!==null&&er(e,t,-1/0,j.sortObjects)}er(e,t,0,j.sortObjects),re.finish(),ce!==null&&ce.updateLights(A.state.lightsArray),j.sortObjects===!0&&re.sort(Te,Ee),(dt=gn.enabled===!1||gn.isPresenting===!1||gn.hasDepthSensing()===!1)&&ln.addToRenderList(re,e),this.info.autoReset===!0&&this.info.reset(),at===!0&&sn.beginShadows();let i=A.state.shadowsArray;if(cn.render(i,e,t),at===!0&&sn.endShadows(),(r&&oe.hasRenderPass())===!1){let n=re.opaque,r=re.transmissive;if(A.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)nr(n,r,e,i[t]);dt&&ln.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];tr(re,e,n,n.viewport)}}else r.length>0&&nr(n,r,e,t),dt&&ln.render(e),tr(re,e,t)}me!==null&&pe===0&&(yt.updateMultisampleRenderTarget(me),yt.updateRenderTargetMipmap(me)),r&&oe.end(j),e.isScene===!0&&e.onAfterRender(j,e,t),mn.resetDefaultState(),he=-1,ge=null,ae.pop(),ae.length>0?(A=ae[ae.length-1],yt.setTextureUnits(A.state.textureUnits),at===!0&&sn.setGlobalState(j.clippingPlanes,A.state.camera)):A=null,ie.pop(),re=ie.length>0?ie[ie.length-1]:null,ce!==null&&ce.renderEnd()},this.getActiveCubeFace=function(){return fe},this.getActiveMipmapLevel=function(){return pe},this.getRenderTarget=function(){return me},this.setRenderTargetTextures=function(e,t,n){let r=vt.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),vt.get(e.texture).__webglTexture=t,vt.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=vt.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){me=e,fe=t,pe=n;let r=null,i=!1,a=!1;if(e){let o=vt.get(e);if(o.__useDefaultFramebuffer!==void 0){N.bindFramebuffer(M.FRAMEBUFFER,o.__webglFramebuffer),_e.copy(e.viewport),ve.copy(e.scissor),ye=e.scissorTest,N.viewport(_e),N.scissor(ve),N.setScissorTest(ye),he=-1;return}if(o.__webglFramebuffer===void 0)yt.setupRenderTarget(e);else if(o.__hasExternalTextures)yt.rebindTextures(e,vt.get(e.texture).__webglTexture,vt.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&vt.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);yt.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=vt.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&yt.useMultisampledRTT(e)===!1?vt.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,_e.copy(e.viewport),ve.copy(e.scissor),ye=e.scissorTest}else _e.copy(et).multiplyScalar(we).floor(),ve.copy(tt).multiplyScalar(we).floor(),ye=nt;if(n!==0&&(r=le),N.bindFramebuffer(M.FRAMEBUFFER,r)&&N.drawBuffers(e,r),N.viewport(_e),N.scissor(ve),N.setScissorTest(ye),i){let r=vt.get(e.texture);M.framebufferTexture2D(M.FRAMEBUFFER,M.COLOR_ATTACHMENT0,M.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a)for(let r=0;r<e.textures.length;r++){let i=vt.get(e.textures[r]);M.framebufferTextureLayer(M.FRAMEBUFFER,M.COLOR_ATTACHMENT0+r,i.__webglTexture,n,t)}else if(e!==null&&n!==0){let t=vt.get(e.texture);M.framebufferTexture2D(M.FRAMEBUFFER,M.COLOR_ATTACHMENT0,M.TEXTURE_2D,t.__webglTexture,n)}he=-1},this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){tn(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=vt.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){N.bindFramebuffer(M.FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&M.readBuffer(M.COLOR_ATTACHMENT0+s);let u=fr(o);if(u.__formatReadable===!1){tn(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){tn(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&M.readPixels(t,n,r,i,pn.convert(c),pn.convert(l),a)}finally{let e=me===null?null:vt.get(me).__webglFramebuffer;N.bindFramebuffer(M.FRAMEBUFFER,e)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=vt.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){N.bindFramebuffer(M.FRAMEBUFFER,c);let o=e.textures[s],l=o.format,u=o.type;e.textures.length>1&&M.readBuffer(M.COLOR_ATTACHMENT0+s);let d=fr(o);if(d.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(d.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let f=M.createBuffer();M.bindBuffer(M.PIXEL_PACK_BUFFER,f),M.bufferData(M.PIXEL_PACK_BUFFER,a.byteLength,M.STREAM_READ),M.readPixels(t,n,r,i,pn.convert(l),pn.convert(u),0),M.bindBuffer(M.PIXEL_PACK_BUFFER,null);let p=me===null?null:vt.get(me).__webglFramebuffer;N.bindFramebuffer(M.FRAMEBUFFER,p);let m=M.fenceSync(M.SYNC_GPU_COMMANDS_COMPLETE,0);return M.flush(),await function(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}(M,m,4),M.bindBuffer(M.PIXEL_PACK_BUFFER,f),M.getBufferSubData(M.PIXEL_PACK_BUFFER,0,a),M.bindBuffer(M.PIXEL_PACK_BUFFER,null),M.deleteBuffer(f),M.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;yt.setTexture2D(e,0),M.copyTexSubImage2D(M.TEXTURE_2D,n,0,0,o,s,i,a),N.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(h.width*t),s=Math.floor(h.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,d=u=l=0}r===null?m=p=f=0:(f=r.x,p=r.y,m=r.z);let g=pn.convert(t.format),_=pn.convert(t.type),v;t.isData3DTexture?(yt.setTexture3D(t,0),v=M.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(yt.setTexture2DArray(t,0),v=M.TEXTURE_2D_ARRAY):(yt.setTexture2D(t,0),v=M.TEXTURE_2D),N.activeTexture(M.TEXTURE0),N.pixelStorei(M.UNPACK_FLIP_Y_WEBGL,t.flipY),N.pixelStorei(M.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),N.pixelStorei(M.UNPACK_ALIGNMENT,t.unpackAlignment);let y=N.getParameter(M.UNPACK_ROW_LENGTH),b=N.getParameter(M.UNPACK_IMAGE_HEIGHT),x=N.getParameter(M.UNPACK_SKIP_PIXELS),S=N.getParameter(M.UNPACK_SKIP_ROWS),C=N.getParameter(M.UNPACK_SKIP_IMAGES);N.pixelStorei(M.UNPACK_ROW_LENGTH,h.width),N.pixelStorei(M.UNPACK_IMAGE_HEIGHT,h.height),N.pixelStorei(M.UNPACK_SKIP_PIXELS,l),N.pixelStorei(M.UNPACK_SKIP_ROWS,u),N.pixelStorei(M.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=vt.get(e),r=vt.get(t),h=vt.get(n.__renderTarget),g=vt.get(r.__renderTarget);N.bindFramebuffer(M.READ_FRAMEBUFFER,h.__webglFramebuffer),N.bindFramebuffer(M.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(M.framebufferTextureLayer(M.READ_FRAMEBUFFER,M.COLOR_ATTACHMENT0,vt.get(e).__webglTexture,i,d+n),M.framebufferTextureLayer(M.DRAW_FRAMEBUFFER,M.COLOR_ATTACHMENT0,vt.get(t).__webglTexture,a,m+n)),M.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,M.DEPTH_BUFFER_BIT,M.NEAREST);N.bindFramebuffer(M.READ_FRAMEBUFFER,null),N.bindFramebuffer(M.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||vt.has(e)){let n=vt.get(e),r=vt.get(t);N.bindFramebuffer(M.READ_FRAMEBUFFER,ue),N.bindFramebuffer(M.DRAW_FRAMEBUFFER,de);for(let e=0;e<c;e++)w?M.framebufferTextureLayer(M.READ_FRAMEBUFFER,M.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):M.framebufferTexture2D(M.READ_FRAMEBUFFER,M.COLOR_ATTACHMENT0,M.TEXTURE_2D,n.__webglTexture,i),T?M.framebufferTextureLayer(M.DRAW_FRAMEBUFFER,M.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):M.framebufferTexture2D(M.DRAW_FRAMEBUFFER,M.COLOR_ATTACHMENT0,M.TEXTURE_2D,r.__webglTexture,a),i===0?T?M.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):M.copyTexSubImage2D(v,a,f,p,l,u,o,s):M.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,M.COLOR_BUFFER_BIT,M.NEAREST);N.bindFramebuffer(M.READ_FRAMEBUFFER,null),N.bindFramebuffer(M.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?M.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?M.compressedTexSubImage3D(v,a,f,p,m,o,s,c,g,h.data):M.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?M.texSubImage2D(M.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?M.compressedTexSubImage2D(M.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):M.texSubImage2D(M.TEXTURE_2D,a,f,p,o,s,g,_,h);N.pixelStorei(M.UNPACK_ROW_LENGTH,y),N.pixelStorei(M.UNPACK_IMAGE_HEIGHT,b),N.pixelStorei(M.UNPACK_SKIP_PIXELS,x),N.pixelStorei(M.UNPACK_SKIP_ROWS,S),N.pixelStorei(M.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&M.generateMipmap(v),N.unbindTexture()},this.initRenderTarget=function(e){vt.get(e).__webglFramebuffer===void 0&&yt.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?yt.setTextureCube(e,0):e.isData3DTexture?yt.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?yt.setTexture2DArray(e,0):yt.setTexture2D(e,0),N.unbindTexture()},this.resetState=function(){fe=0,pe=0,me=null,N.reset(),mn.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return St}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Sn._getDrawingBufferColorSpace(e),t.unpackColorSpace=Sn._getUnpackColorSpace()}},l0={estacao:`Estação Vésper`,carga:`Ursa`,caca:`Corvus`,arraia:`Draco`,jipe:`Lince`,picape:`Manta`},R=(e=0,t=0,n=0)=>({x:e,y:t,z:n}),z=(e,t)=>R(e.x+t.x,e.y+t.y,e.z+t.z),B=(e,t)=>R(e.x-t.x,e.y-t.y,e.z-t.z),V=(e,t)=>R(e.x*t,e.y*t,e.z*t),H=(e,t)=>e.x*t.x+e.y*t.y+e.z*t.z,u0=(e,t)=>R(e.y*t.z-e.z*t.y,e.z*t.x-e.x*t.z,e.x*t.y-e.y*t.x),U=e=>Math.hypot(e.x,e.y,e.z),W=e=>V(e,1/(U(e)||1)),d0=(e,t,n)=>R(e.x+(t.x-e.x)*n,e.y+(t.y-e.y)*n,e.z+(t.z-e.z)*n);function f0(e,t){return{x:e.w*t.x+e.x*t.w+e.y*t.z-e.z*t.y,y:e.w*t.y-e.x*t.z+e.y*t.w+e.z*t.x,z:e.w*t.z+e.x*t.y-e.y*t.x+e.z*t.w,w:e.w*t.w-e.x*t.x-e.y*t.y-e.z*t.z}}function p0(e){let t=1/Math.hypot(e.x,e.y,e.z,e.w);return{x:e.x*t,y:e.y*t,z:e.z*t,w:e.w*t}}var m0=e=>({x:-e.x,y:-e.y,z:-e.z,w:e.w});function G(e,t){let n=V(u0(e,t),2);return z(z(t,V(n,e.w)),u0(e,n))}function h0(e){let t=U(e),n=t<1e-9?.5:Math.sin(t/2)/t;return p0({x:e.x*n,y:e.y*n,z:e.z*n,w:Math.cos(t/2)})}function g0(e,t){let n=V(W(e),-1),r=W(u0(t,n)),i=u0(n,r),a=r.x+i.y+n.z;if(a>0){let e=Math.sqrt(a+1)*2;return{w:e/4,x:(i.z-n.y)/e,y:(n.x-r.z)/e,z:(r.y-i.x)/e}}if(r.x>i.y&&r.x>n.z){let e=Math.sqrt(1+r.x-i.y-n.z)*2;return{w:(i.z-n.y)/e,x:e/4,y:(i.x+r.y)/e,z:(n.x+r.z)/e}}if(i.y>n.z){let e=Math.sqrt(1+i.y-r.x-n.z)*2;return{w:(n.x-r.z)/e,x:(i.x+r.y)/e,y:e/4,z:(n.y+i.z)/e}}let o=Math.sqrt(1+n.z-r.x-i.y)*2;return{w:(r.y-i.x)/o,x:(n.x+r.z)/o,y:(n.y+i.z)/o,z:o/4}}var _0=(e,t,n)=>{let r=2*Math.PI/(e*3600)/Math.hypot(t,1,n);return R(t*r,r,n*r)},v0=R(3e9,0,0),y0=[{id:`sol`,name:`Sol`,kind:`sol`,pos:R(),radius:3e7,gravity:30,spin:R(),seed:0,relief:0,air:null},{id:`azura`,name:`Azura`,kind:`oceano`,pos:v0,radius:6e5,gravity:8,spin:_0(1.5,.3,0),seed:11,relief:9e3,air:{color:7320063,height:.045}},{id:`nix`,name:`Nix`,kind:`lua`,pos:R(v0.x-5e6,9e5,65e5),radius:17e4,gravity:2,spin:_0(1,0,.1),seed:23,relief:5e3,air:null},{id:`rubra`,name:`Rubra`,kind:`deserto`,pos:R(14e8,12e7,-39e8),radius:42e4,gravity:5,spin:_0(-2,-.2,.2),seed:37,relief:9e3,air:{color:0xe0a070,height:.03}},{id:`estacao`,name:l0.estacao,kind:`estacao`,pos:R(v0.x-96e4,25e4,58e4),radius:230,gravity:0,spin:R(),seed:0,relief:0,air:null}],b0=[];function x0(e){let t=y0[0].pos,n=R(t.x-e.pos.x,t.y-e.pos.y,t.z-e.pos.z),r=Math.hypot(n.x,n.y,n.z)||1;return R(n.x/r,n.y/r,n.z/r)}function S0(e,t){if(!e.air)return 0;let n=Math.hypot(t.x-e.pos.x,t.y-e.pos.y,t.z-e.pos.z)-e.radius;return Math.min(1,Math.max(0,1-n/(e.radius*e.air.height))**2)}function C0(e){let t=y0.find(t=>t.id===e)??b0.find(t=>t.id===e);if(!t)throw Error(`astro desconhecido: ${e}`);return t}var w0={x:31.5,z:19.5,r:18.5,deck:7},T0={x:w0.x,half:4.5,top:w0.z-w0.r,foot:w0.z-w0.r-16.5},E0=170,ev=520;function tv(e,t,n){let r=C0(e);t=W(t);let i=W(V(r.pos,-1)),a=W(B(i,V(t,H(i,t)))),o=W(z(V(a,.75),V(u0(t,a),.66))),s=u0(t,o),c=V(t,r.radius+n),l=z(c,z(z(V(s,w0.x),V(t,w0.deck)),V(o,w0.z))),u=z(l,V(t,3e3));return{id:`base-${e}`,name:`Base ${r.name}`,body:r,dir:t,height:n,front:o,right:s,get pos(){return z(r.pos,c)},get pad(){return z(r.pos,l)},get above(){return z(r.pos,u)}}}var nv=(e,t)=>{let n=B(t,e.pos);return R(H(n,e.right),H(n,e.dir),H(n,e.front))},rv=(e,t)=>z(e.pos,z(z(V(e.right,t.x),V(e.dir,t.y)),V(e.front,t.z))),iv=[tv(`azura`,R(-.728,.053,.684),710),tv(`nix`,R(-.782,.03,.623),-217),tv(`rubra`,R(-.802,.451,.391),555)],av=e=>iv.find(t=>t.body.id===e),ov=e=>iv.find(t=>t.id===e),sv=(e,t)=>{let n=Math.abs(e-w0.x),r=Math.abs(t-w0.z);return Math.max(n,r,(n+r)*Math.SQRT1_2)<=w0.r},cv=e=>Math.min(1,Math.max(0,(e-T0.foot)/(T0.top-T0.foot)))*w0.deck;function lv(e,t){let n=av(e.id);if(!n||H(t,n.dir)<.9999999)return 0;let r=nv(n,z(e.pos,V(t,e.radius+n.height)));return sv(r.x,r.z)?w0.deck:Math.abs(r.x-T0.x)<=T0.half?r.z>T0.top?0:cv(r.z):0}var uv=[[-13,45],[-40,45],[-55,32],[-55,-35],[-40,-49],[40,-49],[55,-35],[55,32],[40,45],[13,45]],dv=(e,t,n,r,i,a=0)=>({x0:e,x1:t,z0:n,z1:r,y0:a,y1:i}),fv=[dv(-44,9,-26,-10,19),dv(-26,-11,-26,-11,46),dv(-31,-6,-31,-6,47,34),dv(-20,-16,-20,-16,62,46),dv(-33,3,-6,10,9.5),dv(-33,-8,14,30,9.5),dv(-50,-39,4,25,8),dv(-35,-3,-43,-34,6),dv(-49,-41,-36,-28,13),dv(6,14,-44,-36,13),dv(16,37,-45,-27,10),dv(-20,-13,41,48,20),dv(48,55,-20,-13,20)];function pv(e,t,n){if(U(B(t,e.pos))>200)return null;let r=nv(e,t),i=r,a=(e,t)=>{let r=B(i,e),a=U(r);a>=n||(i=a<1e-6?R(i.x,t+n,i.z):z(e,V(r,n/a)))},o=(e,t,n)=>Math.min(n,Math.max(t,e));for(let e of fv)a(R(o(i.x,e.x0,e.x1),o(i.y,e.y0,e.y1),o(i.z,e.z0,e.z1)),e.y1);for(let e=0;e+1<uv.length;e+=1){let[t,n]=uv[e],[r,s]=uv[e+1],c=o(((i.x-t)*(r-t)+(i.z-n)*(s-n))/((r-t)**2+(s-n)**2),0,1);a(R(t+(r-t)*c,o(i.y,0,9),n+(s-n)*c),9)}let s=i.x-T0.x,c=i.z<T0.top+1&&i.z>T0.foot-1&&Math.abs(s)<T0.half+n,l=i.y<cv(i.z)+.3;c&&l&&(i=R(T0.x+Math.sign(s||1)*(T0.half+n),i.y,i.z));let u=i.x-w0.x,d=i.z-w0.z,f=Math.hypot(u,d);i.y<w0.deck+.4&&!(c&&!l&&Math.abs(s)<T0.half)&&f<w0.r+n&&(i=f<1?R(i.x,w0.deck+5,i.z):R(w0.x+u/f*(w0.r+n),i.y,w0.z+d/f*(w0.r+n)));let p=B(i,r);return U(p)<1e-6?null:z(z(V(e.right,p.x),V(e.dir,p.y)),V(e.front,p.z))}var mv=e=>{let t=Math.sin(e*127.1+3.7)*43758.5453;return t-Math.floor(t)},hv=Array.from({length:46},(e,t)=>{let n=mv(t)*Math.PI*2,r=74+mv(t+100)*70;return{x:Math.cos(n)*r,z:Math.sin(n)*r,size:.8+mv(t+200)**3*8,seed:t}}).filter(e=>Math.abs(e.x)>=16||e.z<=0),gv=mv,_v=[[-11,32,1.4],[-14.4,32.2,1.4],[-17.6,31.8,1.2],[-6,12,1.2],[-3.2,12.2,.9],[48,2,2],[48.2,-3,2],[51.5,1.5,1.6],[44,1,1.3],[46,-9,1.3],[43.4,-10,1.1],[-36,38,1.4],[-39.5,37,1.2],[-33,38.6,1.1],[-49,-22,1.4],[-46,-22.6,1.2],[13,-31,1.3],[41,-13,3],[42,-35,2],[42,-30,2],[47,-35,2],[47,-30,2],...[[-26,53],[-34,54],[24,53],[31,55],[38,57]].flatMap(([e,t])=>[[e-2,t,1.2],[e,t,1.2],[e+2,t,1.2]]),...hv.map(e=>[e.x,e.z,e.size])];function vv(e,t,n){if(U(B(t,e.pos))>200)return null;let r=nv(e,t);if(r.y>4)return null;let{x:i,z:a}=r;for(let[e,t,r]of _v){let o=Math.hypot(i-e,a-t);if(o>=r+n)continue;let s=o<1e-6?1:(r+n)/o;i=e+(i-e)*s+(o<1e-6?r+n:0),a=t+(a-t)*s}return i===r.x&&a===r.z?null:z(V(e.right,i-r.x),V(e.front,a-r.z))}function yv(e){let t=ov(e);if(t)return{name:t.name,pos:t.pad,radius:0,body:t.body.id};let n=C0(e);return{name:n.name,pos:n.pos,radius:n.radius,body:n.id}}function bv(e,t){let n=B(t,e.body.pos),r=B(e.above,t),i=W(r),a=-H(n,i);return a>0&&a<U(r)&&U(z(n,V(i,a)))<e.body.radius+2500}var xv=.045,Sv={rot:{x:0,y:0,z:0,w:1}},Cv=y0.map(e=>e.pos);function wv(){Sv.rot={x:0,y:0,z:0,w:1},y0.forEach((e,t)=>{e.pos=Cv[t]})}function Tv(e,t){if(!U(e.spin))return 0;let n=Math.min(1,Math.max(0,(U(B(t,e.pos))/e.radius-1-xv)/.015));return n*n*(3-2*n)}var Ev=(e,t)=>V(u0(e.spin,B(t,e.pos)),-1),ey=`estacao`,ty=`cais`,ny=-Math.atan2(-.55,.8),ry=g0(R(-Math.cos(ny)*Math.cos(.62),-Math.sin(.62),-Math.sin(ny)*Math.cos(.62)),R(-Math.cos(ny)*Math.sin(.62),Math.cos(.62),-Math.sin(ny)*Math.sin(.62))),iy=()=>f0(Sv.rot,ry),ay=()=>C0(ey),oy=e=>z(ay().pos,G(iy(),R(-e.x,e.y,-e.z))),sy=e=>G(iy(),R(-e.x,e.y,-e.z)),cy=e=>{let t=G(m0(iy()),e);return R(-t.x,t.y,-t.z)},ly=e=>cy(B(e,ay().pos)),uy=[{name:`hangar`,x0:-46,x1:46,z0:-52,z1:148,y:-26,top:58,roof:70,back:!0},{name:`doca`,x0:-158,x1:-107,z0:8,z1:121,y:-18,top:23,roof:86,back:!1},{name:`heliponto`,x0:164,x1:215,z0:74,z1:109,y:1,top:45,roof:74,back:!0}],dy=uy[0],fy=[44,8,-28].flatMap(e=>[0,-30,30].map(t=>R(t,dy.y,e))),py=2e5,my={id:ty,name:l0.estacao,kind:`estacao`,radius:py,gravity:5,spin:R(),seed:0,relief:0,air:null,get pos(){return oy(R(0,dy.y-py,0))},set pos(e){}};b0.push(my);var hy=(e,t=0)=>uy.find(n=>e.x>n.x0+t&&e.x<n.x1-t&&e.z>n.z0+t&&e.z<n.z1-t);function gy(e){if(U(B(e,ay().pos))>400)return null;let t=ly(e),n=hy(t);return n&&t.y>n.y-3&&t.y<n.y+n.top?n:null}var _y=[[-99,-46,-44,44,-128,128],[46,99,-44,44,-128,128],[-46,46,32,44,-112,70],[-46,46,-44,-30,-112,148],[-46,46,-44,44,-124,-53],[-46,48,44,60,-55,8],[-33,3,44,100,-54,-18],[-165,-99,10,39,-54,-7],[99,165,10,39,-54,-7],[-173,-159,-28,21,8,86],[-106,-99,-28,21,8,86],[-173,-99,5,21,8,86],[-173,-99,-28,-22,8,121],[117,139,-36,60,3,99],[99,170,6,18,45,57],[164,215,1,24,31,73],[164,215,-9,-3,12,109],[-18,18,-115,-44,-33,3],[-170,-99,8,12,-90,-71],[99,170,8,12,-90,-71]],vy=(e,t,n)=>Math.min(n,Math.max(t,e));function yy(e,t){if(U(B(e,ay().pos))>420)return null;let n=ly(e),r=n;for(let[e,n,i,a,o,s]of _y){let c=R(vy(r.x,e,n),vy(r.y,i,a),vy(r.z,o,s)),l=B(r,c),u=U(l);if(u>=t)continue;if(u>1e-6){r=z(c,V(l,t/u));continue}let[d,f,p]=[[e-t-r.x,0,0],[n+t-r.x,0,0],[0,i-t-r.y,0],[0,a+t-r.y,0],[0,0,o-t-r.z],[0,0,s+t-r.z]].sort((e,t)=>Math.hypot(...e)-Math.hypot(...t))[0];r=z(r,R(d,f,p))}let i=B(r,n);return U(i)<1e-6?null:sy(i)}function by(e){let t=ly(e);return Math.min(..._y.map(([e,n,r,i,a,o])=>U(B(t,R(vy(t.x,e,n),vy(t.y,r,i),vy(t.z,a,o))))))}function xy(e){return{seed:e>>>0}}function Sy(e){e.seed=e.seed+0x6d2b79f5>>>0;let t=e.seed;return t=Math.imul(t^t>>>15,t|1),(((t^=t+Math.imul(t^t>>>7,t|61))^t>>>14)>>>0)/4294967296}function Cy(e,t,n){return t+Math.floor(Sy(e)*(n-t))}var wy=e=>e<0?0:e>1?1:e,Ty=(e,t,n)=>{let r=wy((n-e)/(t-e));return r*r*(3-2*r)};function Ey(e,t,n,r){let i=Math.imul(e,374761393)^Math.imul(t,668265263)^Math.imul(n,0x7fffffff)^Math.imul(r,0x4bf19f61);return i=Math.imul(i^i>>>13,0x41c64e6d),(((i=Math.imul(i^i>>>16,668265263))^i>>>15)>>>0)/4294967296}var e2=e=>[((e>>16)/255)**2.2,((e>>8&255)/255)**2.2,((e&255)/255)**2.2],t2=[[[1,0,0],[0,1,0]],[[-1,0,0],[0,0,1]],[[0,1,0],[0,0,1]],[[0,-1,0],[1,0,0]],[[0,0,1],[1,0,0]],[[0,0,-1],[0,1,0]]].map(([e,t])=>({n:e,u:t,v:[e[1]*t[2]-e[2]*t[1],e[2]*t[0]-e[0]*t[2],e[0]*t[1]-e[1]*t[0]]}));function n2(e,t,n){let{n:r,u:i,v:a}=t2[e],o=Math.tan((t*2-1)*Math.PI/4),s=Math.tan((n*2-1)*Math.PI/4),c=1/Math.sqrt(1+o*o+s*s);return[(r[0]+i[0]*o+a[0]*s)*c,(r[1]+i[1]*o+a[1]*s)*c,(r[2]+i[2]*o+a[2]*s)*c]}var r2=(e,t)=>e*Math.PI/2/2**t;function i2(e,t){return e===0?t:e===1?t*41+40:e===2?1680-t:(40-t)*41}var a2=e=>Math.max(0,Math.ceil(Math.log2(r2(e,0)/40/14))),o2=new Map(y0.map(e=>[e.id,function(e){let t=function(e){let t=xy(e),n=Uint8Array.from({length:256},(e,t)=>t);for(let e=255;e>0;--e){let r=Cy(t,0,e+1),i=n[e];n[e]=n[r],n[r]=i}let r=new Uint8Array(512);for(let e=0;e<512;e+=1)r[e]=n[e&255];let i=(e,t,n,r)=>{let i=e&15,a=i<8?t:n,o=i<4?n:i===12||i===14?t:r;return(i&1?-a:a)+(i&2?-o:o)},a=e=>e*e*e*(e*(e*6-15)+10);return(e,t,n)=>{let o=Math.floor(e),s=Math.floor(t),c=Math.floor(n),l=o&255,u=s&255,d=c&255;e-=o,t-=s,n-=c;let f=a(e),p=a(t),m=a(n),h=r[l]+u,g=r[l+1]+u,_=r[h]+d,v=r[h+1]+d,y=r[g]+d,b=r[g+1]+d,x=(e,t,n)=>e+(t-e)*n;return x(x(x(i(r[_],e,t,n),i(r[y],e-1,t,n),f),x(i(r[v],e,t-1,n),i(r[b],e-1,t-1,n),f),p),x(x(i(r[_+1],e,t,n-1),i(r[y+1],e-1,t,n-1),f),x(i(r[v+1],e,t-1,n-1),i(r[b+1],e-1,t-1,n-1),f),p),m)}}(e.seed),n=(e,n,r,i,a)=>{let o=0,s=.5;for(let c=0;c<a;c+=1)o+=s*t(e*i,n*i,r*i),s*=.5,i*=2.03;return o},r=(e,n,r,i,a)=>{let o=0,s=.5,c=1;for(let l=0;l<a;l+=1){let a=1-Math.abs(t(e*i,n*i,r*i));a*=a*c,c=wy(a*1.8),o+=a*s,s*=.5,i*=2.03}return o},i=(t,n,r,i,a)=>{t*=i,n*=i,r*=i;let o=Math.floor(t),s=Math.floor(n),c=Math.floor(r),l=0;for(let i=-1;i<=1;i+=1)for(let u=-1;u<=1;u+=1)for(let d=-1;d<=1;d+=1){let f=o+i,p=s+u,m=c+d;if(Ey(f,p,m,e.seed)>a)continue;let h=.25+.5*Ey(f,p,m,e.seed+1),g=Math.hypot(f+Ey(f,p,m,e.seed+2)-t,p+Ey(f,p,m,e.seed+3)-n,m+Ey(f,p,m,e.seed+4)-r)/h;g>=1||(l+=h*(g<.75?-1+1.45*(g/.75)**3:.45*(1-Ty(.75,1,g))))}return l},a=(e,t,n,r,i,a)=>{for(let o=0;o<3;o+=1)e[t+o]=(n[o]+(r[o]-n[o])*i)*a},o=(e,t,n,r)=>{for(let i=0;i<3;i+=1)e[t+i]+=(n[i]-e[t+i])*r},s=t=>Math.max(-e.relief,Math.min(e.relief,t)),c=av(e.id),l=e=>(t,n,r,i=13)=>{let a=c?function(e,t,n,r){let i=Math.hypot(t-e.dir.x,n-e.dir.y,r-e.dir.z)*e.body.radius;if(i>=ev)return 1;let a=Math.max(0,(i-E0)/350);return a*a*(3-2*a)}(c,t,n,r):1;return a===0?c.height:a===1?e(t,n,r,i):c.height+(e(t,n,r,i)-c.height)*a};if(e.kind===`sol`)return{raw:()=>0,surface:()=>0,sea:()=>!1,color:(e,t)=>e.fill(1,t,t+3)};if(e.kind===`oceano`){let e=l((e,t,i,a)=>{let o=n(e,t,i,1.4,Math.min(a,9))+.03,c=Ty(.02,.2,o),l=o*5200;return s(c>0?l+c*r(e+7,t,i,5,a)**2*9e3:l)}),i=e2(731733),c=e2(2983584),u=e2(0xc9b98a),d=e2(5012026),f=e2(9668943),p=e2(7169372),m=e2(0xeef3f8);return{raw:e,surface:(t,n,r,i)=>Math.max(0,e(t,n,r,i)),sea:(n,r,i)=>Math.abs(r)+t(n*9,r*9,i*9)*.08<.89&&e(n,r,i)<=0,color(e,n,r,s,l,h,g){let _=t(l*9,h*9,g*9),v=Math.abs(h)+_*.08;if(r<=0){a(e,n,c,i,wy(-r/500),1),o(e,n,m,Ty(.87,.91,v));return}let y=t(l*900,h*900,g*900);a(e,n,d,f,Ty(-.25,.35,_+(.4-Math.abs(h))*.6),1+y*.25),o(e,n,u,1-Ty(20,130,r+y*60)),o(e,n,p,Math.max(Ty(.1,.25,s),Ty(1900,3200,r))),o(e,n,m,Ty(3e3,3900,r+v*1800+y*300)*(1-Ty(.3,.5,s))),o(e,n,m,Ty(.8,.9,v))}}}if(e.kind===`deserto`){let e=l((e,t,a,o)=>{let c=n(e,t,a,1.7,Math.min(o,9)),l=c*7,u=(Math.floor(l)+Ty(.55,.95,l-Math.floor(l)))/7;return s(u*6e3+r(e,t+3,a,6,o)**2*3500*Ty(-.05,.25,c)+i(e,t,a,6,.12)*1800+n(e,t,a,60,Math.min(o,8))*260)}),c=e2(7221023),u=e2(0xc9774a),d=e2(0xe2b184),f=e2(5057056),p=e2(0xf1e6de);return{raw:e,surface:e,sea:()=>!1,color(e,n,r,i,s,l,m){let h=t(s*700,l*700,m*700),g=t(s*5,l*16,m*5);a(e,n,c,u,Ty(-2200,2200,r+g*1400),1+h*.2),o(e,n,d,Ty(.15,.6,g)*.6),o(e,n,f,Ty(.08,.3,i)*.8),o(e,n,p,Ty(.9,.94,Math.abs(l)+h*.02+g*.03))}}}let u=l((e,t,r,a)=>s(n(e,t,r,2,Math.min(a,12))*2600+i(e,t,r,4,.2)*2600+i(e,t,r,13,.25)*900+(a>7?i(e,t,r,60,.3)*220:0)+(a>10?i(e,t,r,420,.3)*32:0))),d=e2(5592668),f=e2(0xb4b2ad);return{raw:u,surface:u,sea:()=>!1,color(e,n,r,i,o,s,c){let l=t(o*1.7+4,s*1.7,c*1.7);a(e,n,d,f,wy(.5+r/5e3+l*.7),1+t(o*300,s*300,c*300)*.15-i*.3)}}}(e)])),s2=e=>o2.get(e.id);function c2(e,t){if(e.id===`cais`)return function(e){let t=cy(e),n=R(t.x/t.y*py,0,t.z/t.y*py),r=hy(n)??hy(n,-14);return(py+(r?r.y-dy.y:-400))/t.y}(t);let n=0;for(let e=1;e<6;e+=1)H(t,l2(e,`n`))>H(t,l2(n,`n`))&&(n=e);let r=H(t,l2(n,`n`)),i=40*2**a2(e.radius),a=e=>(Math.atan(H(t,l2(n,e))/r)*4/Math.PI+1)/2*i,o=Math.min(i-1e-6,Math.max(0,a(`u`))),s=Math.min(i-1e-6,Math.max(0,a(`v`))),c=Math.floor(o),l=Math.floor(s),u=s2(e),d=(t,r)=>{let[a,o,s]=n2(n,(c+t)/i,(l+r)/i);return V(R(a,o,s),e.radius+u.surface(a,o,s,13))},f=d(1,0),p=d(0,1),m=o-c+(s-l)<1?d(0,0):d(1,1),h=u0(B(p,f),B(m,f));return H(f,h)/H(t,h)+lv(e,t)}var l2=(e,t)=>R(...t2[e][t]);function u2(e,t,n,r){let i=B(t,e.pos),a=W(i),o=(t,a)=>{let o=W(z(i,G(n,R(t,-r.stand,a))));return V(o,c2(e,o))},s=o(-(r.nose??r.x),r.front),c=o(r.nose??r.x,r.front),l=o(-r.x,r.rear),u=o(r.x,r.rear),d=W(u0(B(c,l),B(u,s)));H(d,a)<0&&(d=V(d,-1));let f=-1/0;for(let e of[s,c,l,u])f=Math.max(f,H(e,d));return{radius:(f+r.stand)/H(a,d),normal:d,slope:Math.acos(Math.min(1,H(d,a))),water:e.kind===`oceano`&&[s,c,l,u].every(t=>U(t)<=e.radius+.5)&&s2(e).sea(a.x,a.y,a.z)}}var d2={up:.9,droop:-.4,base:3,tilt:.35,wheel:[90,11],body:[24,4.2],level:.055},f2=()=>({list:Array.from({length:4},()=>({y:0,v:0,tilt:0})),dip:0,sink:0,ground:null}),p2=(e,t,n)=>Math.min(n,Math.max(t,e));function m2(e,t){if(e.kind!==`oceano`)return!1;let n=W(B(t,e.pos));return s2(e).sea(n.x,n.y,n.z)}function h2(e,t){let n=e.x*.05+e.z*.04+t*1.1,r=e.y*.07-e.x*.03+t*.8;return{height:.22*Math.sin(n)+.16*Math.sin(r),tilt:R(.03*Math.cos(n)-.02*Math.cos(r),.03*Math.cos(r),.03*Math.cos(n))}}function g2(e,t,n){let r=B(t,e.pos);return Math.min(1,Math.max(0,(3.2-(U(r)-e.radius-h2(r,n).height))/3.2))}function _2(e,t,n,r,i){let a=U(e),o=H(e,t),s=Math.exp(-n*(.5+.003*a)*i);return z(V(B(e,V(t,o)),s),V(t,o*s*Math.exp(-n*1.1*i)+2*r*n*i))}var v2=1/60,K={turn:{pitch:.8,yaw:.8,roll:1.6},maxSpeed:1500,accel:140,boost:4,strafe:200,freeAccel:60,back:.4,drag:12e-5,grip:.004,lift:8e-4,level:350,sink:.12,rise:.1,tail:150,tailMin:.3,stall:120,eco:.5,plasma:2500,burnDrag:1300,cruiseAir:1700,hold:1.4,settle:2.2,gust:.5,cruiseLow:500,cruisePerMeter:.45,cruiseMin:1500,cruiseMax:1e8,cruiseOn:.1,cruiseOff:.08,clearance:25},y2=4.56,b2={x:8.6,front:-4.6,rear:3.8,stand:y2},x2=[`carga`,`caca`,`arraia`],S2={x:2.88,nose:.17,front:-6.41,rear:4.79,stand:y2},C2={x:6.16,nose:3.7,front:-15.96,rear:.56,stand:y2},w2=e=>e.model===`caca`?S2:e.model===`arraia`?C2:b2;function T2(e){return e.landing!==`landed`||e.ramp>0?!1:(e.model=x2[(x2.indexOf(e.model)+1)%x2.length],e.legs=f2(),e.legs.sink=-.8,!0)}var E2={high:.05,sun:2e6,slope:.26,hover:15,floor:9,ring:25,rings:40,clear:45,gear:2.4,soft:3},e4=()=>({pitch:0,yaw:0,roll:0,strafeX:0,strafeY:0,throttle:0,power:null,boost:!1,brake:!1,align:!1});function t4(e,t){if(e.kind===`estacao`)return function(e,t){if(e.id===`estacao`)return Math.max(0,U(B(t,e.pos))-e.radius);let n=ly(t);return n.y-(hy(n)?.y??dy.y)}(e,t);let n=B(t,e.pos),r=U(n);return r-e.radius-s2(e).surface(n.x/r,n.y/r,n.z/r)-lv(e,V(n,1/r))}var n4=6e4;function r4(e){let t=y0[0],n=1/0;for(let r of y0){let i=U(B(e,r.pos))-r.radius;i<n&&(r.kind!==`estacao`||i<n4)&&(n=i,t=r)}return t}function i4(){let e=C0(`azura`),t=W(V(e.pos,-1)),n=z(e.pos,V(W(R(t.x*.75,.25,.75)),e.radius*2.6)),r={pos:n,vel:R(),rot:g0(z(B(e.pos,n),R(0,e.radius*.5,0)),R(0,1,0)),spin:R(),throttle:0,notch:!1,still:!1,hold:null,hover:0,lift:0,eco:0,heat:0,wet:0,splashes:0,splash:0,clock:0,cruise:!1,slow:0,assist:!0,landing:``,jets:R(),twist:0,gear:0,legs:f2(),car:`jipe`,cargo:!0,model:`carga`,ramp:0,slope:0,blocked:``,scan:0,spot:null,pad:!1,manual:!1,touch:0,reverse:0,braking:!1,burn:0,auto:!1,target:``,near:`azura`,altitude:0,notice:``};return a4(r),r}function a4(e){let t=e.landing&&gy(e.pos)?C0(ty):r4(e.pos);return e.near=t.id,e.altitude=t4(t,e.pos),t}function o4(e){if(e.cruise)d4(e,`Cruzeiro desligado`);else if(e.auto)e.auto=!1,e.notice=`Viagem cancelada`;else if(e.target===`estacao`&&u4(e,`estacao`)&&!gy(e.pos))p4(e);else if(e.still=!1,e.slow=0,!e.target||u4(e,e.target)){if(e.altitude<K.cruiseLow){e.landing&&e.landing!==`hover`&&e.landing!==`dock`&&(e.landing=`up`),e.notice=`Suba até ${K.cruiseLow} m para o cruzeiro`;return}e.landing=``,e.cruise=!0,e.throttle=1,e.notice=`Cruzeiro livre: siga o nariz`}else e.landing&&=e.landing===`hover`||e.landing===`dock`?``:`up`,e.auto=!0,e.notice=`Viagem para ${yv(e.target).name}`}function s4(e){e.still?(e.still=!1,e.notice=`Solta`):e.landing!==`landed`&&(e.landing===`hover`?e.notice=`Modo hover: solte os controles e ela para`:e.landing===`dock`?e.notice=`Docking: solte os controles e ela para`:(e.cruise&&d4(e,``),e.auto=!1,e.still=!0,e.throttle=0,e.notice=`Estagnar`))}function c4(e){if(e.landing===`dock`){e.landing=``,e.throttle=0,e.notice=`Modo voo`;return}if(e.landing===`hover`){e.landing=``,e.throttle=e.assist?.2:K.eco,e.notice=`Modo voo`;return}if(e.landing===`landed`){p4(e);return}let t=C0(e.near),n=t.id===`estacao`?!gy(e.pos):t.kind===`sol`||Tv(t,e.pos)>0;e.cruise&&d4(e,``),e.auto=!1,e.still=!1,e.throttle=0,e.blocked=``,e.landing=n?`dock`:`hover`,e.notice=n?`Modo docking`:`Modo hover`,a4(e)}function l4(e){let t=C0(e.near),n=t.gravity*t.radius**2,r=B(e.pos,t.pos),i=U(r),a=H(e.vel,e.vel)/2-n/i,o=U(u0(r,e.vel)),s=Math.sqrt(Math.max(0,1+2*a*o*o/(n*n))),c=o*o/n/(1+s)-t.radius,l=a<0?-n/(2*a)*(1+s)-t.radius:1/0,u=Math.max(t.relief,t.air?t.radius*t.air.height:0),d=a>=0&&(c>u||H(r,e.vel)>0)?`escapa`:c>u?`orbita`:`cai`,f=a<0?2*Math.PI*Math.sqrt((-n/(2*a))**3/n):1/0;return{round:Math.sqrt(n/i),escape:Math.sqrt(2*n/i),low:c,high:l,state:d,period:f}}var u4=(e,t)=>t===`estacao`?U(B(e.pos,yv(t).pos))<2e3:ov(t)?U(B(e.pos,yv(t).pos))<3e3:e.near===t&&e.altitude<C0(t).radius*.15;function d4(e,t){e.auto=!1,e.cruise=!1,e.throttle=0;let n=Math.log(Math.max(1,U(e.vel)/f4(e)));e.slow=n>.02?Math.max(2,n/2.2):0,e.notice=t}function f4(e){return!e.assist&&C0(e.near).gravity>0&&e.altitude<C0(e.near).radius*2?l4(e).round:K.maxSpeed}function p4(e){if(e.landing===`down`||e.landing===`landed`){e.landing=`up`,e.notice=`Decolando`;return}let t=C0(e.near);t.kind===`estacao`?function(e){if(!gy(e.pos)&&U(B(e.pos,C0(`estacao`).pos))>8e3){e.notice=`Longe demais: escolha a estação com Z e aperte X`;return}e.cruise&&d4(e,``),e.still=!1,e.auto=!1,e.throttle=0,e.landing=`down`,e.blocked=``,e.touch=0;let t=gy(e.pos);e.pad=!t||!e.manual&&t.name===`hangar`,e.notice=t?`Pousando na estação`:`Acoplando: qualquer comando cancela`,a4(e)}(e):(e.cruise&&d4(e,``),e.still=!1,e.auto=!1,e.throttle=0,e.landing=`down`,e.blocked=``,e.touch=0,e.pad=!e.manual&&h4(e)<2500,e.notice=e.pad?`Pouso no heliponto da base`:t.kind===`sol`?`Modo pouso: pairando`:`Modo pouso: ${t.name}`)}function m4(e,t,n){let r=C0(ey).pos,i=U(B(e.pos,r)),[a,o,s]=[R(1,0,0),R(0,1,0),R(0,0,-1)].map(t=>G(e.rot,t)),c=i<3e3?sy(R(0,1,0)):o,l=B(s,V(c,H(s,c)));U(l)<.2&&(l=B(o,V(c,H(o,c)))),l=W(l),c=W(B(c,V(l,H(c,l))));let u=u0(l,c);x4(e,g0(W(B(l,V(u,t.yaw*.3))),c),n);let d=i<2e4?_4(5+Math.max(0,by(e.pos)-8)*.12,5,150):80,f=t.brake?R():z(z(V(l,t.pitch),V(u,t.strafeX)),V(c,t.throttle)),p=V(f,d/Math.max(1,U(f))),m=B(p,e.vel);e.vel=z(e.vel,V(m,1-Math.exp(-n*(U(p)<U(e.vel)?3:1.8)))),e.pos=z(e.pos,V(e.vel,n));let h=e=>{let t=H(m,e)/Math.max(3,d*.5);return Math.abs(t)<.04?0:_4(t,-1,1)};e.jets=R(h(a),h(o),-h(s)),e.twist=_4(t.yaw,-1,1),e.throttle=0,a4(e);let g=C0(e.near);if(g.id===`cais`){let t=hy(ly(e.pos),6);if(!t)return;e.landing=`hover`,e.notice=`Dentro ${t.name===`doca`?`da doca`:`do ${t.name}`}: G pousa`}else g.id!==`estacao`&&g.kind!==`sol`&&Tv(g,e.pos)<=0&&(e.landing=`hover`,e.notice=`Modo hover`)}function h4(e){let t=av(e.near);return t?U(B(e.pos,t.pad)):1/0}function g4(e){let t=[``,...[...y0,...iv].map(e=>e.id).filter(t=>!u4(e,t))];e.target=t[(t.indexOf(e.target)+1)%t.length],e.target||(e.auto=!1)}var _4=(e,t,n)=>Math.min(n,Math.max(t,e));function v4(e,t,n){return Math.max(0,n*S0(e,t)**.13/K.plasma-1)}function y4(e,t,n=v2){e.clock+=n;let r=e.wet,i=-H(e.vel,W(B(e.pos,C0(e.near).pos)));e.wet=0,e.jets=R(),e.twist=0;let a=C0(e.near);(function(e,t,n){if(!U(e.spin)||U(B(t.pos,e.pos))>e.radius*4)return;let r=h0(V(e.spin,-n));Sv.rot=p0(f0(r,Sv.rot));let i=(t,n)=>z(e.pos,G(t,B(n,e.pos)));for(let t of y0)t!==e&&(t.pos=i(r,t.pos));let a=Tv(e,t.pos);if(!a)return;let o=h0(V(e.spin,-n*a));t.pos=i(o,t.pos),t.vel=G(o,t.vel),t.rot=p0(f0(o,t.rot)),t.hold&&=i(o,t.hold)})(a,e,n);let o=Tv(a,e.pos);(function(e,t,n){if(e.still&&(Math.abs(t.throttle)>.3||t.boost||Math.abs(t.power??0)>.05?e.still=!1:t={...t,brake:!0}),e.gear=_4(e.gear+(e.landing&&e.landing!==`hover`&&e.landing!==`dock`&&!e.slow?n:-n)/E2.gear,0,1),e.landing&&!e.slow){e.braking=!1,e.reverse=Math.max(0,e.reverse-n/.8),e.burn=0,function(e,t,n){if(e.landing===`dock`){m4(e,t,n);return}let r=C0(e.near);if(e.landing===`hover`&&(r.id===`estacao`||Tv(r,e.pos)>.5)){e.landing=`dock`,e.notice=`Modo docking`,m4(e,t,n);return}if(r.id===`estacao`){(function(e,t,n){let r=ly(e.pos),i=t=>{e.landing=``,e.pad=!1,e.notice=t,e.still=!e.auto},a=sy(R(0,1,0));if(e.landing!==`down`){if(r.z>235||r.z<-20){i(e.auto?`Voo liberado`:`Fora da ${C0(ey).name}`),a4(e);return}e.vel=z(e.vel,V(B(sy(R(0,0,45)),e.vel),1-Math.exp(-n*1.5))),e.pos=z(e.pos,V(e.vel,n)),a4(e);return}if(Math.abs(t.pitch)+Math.abs(t.yaw)+Math.abs(t.strafeX)>.4||t.throttle!==0||t.brake||t.boost){e.pad=!1,e.landing=`dock`,e.notice=`Docking: você no comando`,m4(e,t,n);return}let{goal:o,speed:s,lined:c}=function(e,t){let n=e.z>0&&Math.abs(e.x)<14&&Math.abs(e.y-t)<9;if(n)return{goal:R(0,t,fy[0].z),speed:vy(16+(e.z-150)*.3,16,70),lined:n};let r=R(0,t,340),i=U(e);if(i<275&&!(e.z>150&&i>180))return{goal:z(e,V(W(i>1?e:R(0,0,1)),100)),speed:45,lined:n};let a=B(r,e),o=W(a),s=-H(e,o),c=z(e,V(o,s));return s>0&&s<U(a)&&U(c)<275?{goal:V(U(c)>1?W(c):W(u0(o,R(.3,1,.2))),343.75),speed:vy(i*.35,90,260),lined:n}:{goal:r,speed:vy(U(a)*.5,5,260),lined:n}}(r,fy[0].y+y2+12),l=B(o,r),u=sy(V(W(l),Math.min(s,U(l))));e.vel=z(e.vel,V(B(u,e.vel),1-Math.exp(-n*2.2))),e.pos=z(e.pos,V(e.vel,n));let d=c||U(l)<60?sy(R(0,0,-1)):W(sy(l));Math.abs(H(d,a))<.98&&x4(e,g0(d,a),n),e.burn=Math.min(1,U(e.vel)/200),a4(e)})(e,t,n);return}let i=r.id===ty,a=B(e.pos,r.pos),o=W(a),s=e.altitude<1500,c=s?u2(r,e.pos,e.rot,w2(e)):null,l=Math.max(0,c?U(a)-c.radius:e.altitude);if(e.landing===`landed`&&t.throttle>.3&&(e.landing=`up`,e.notice=`Decolando`),c?.water&&e.landing!==`up`&&U(a)-r.radius<4.56){e.blocked=``,function(e,t,n,r){let i=B(e.pos,t.pos);e.wet=Math.max(1e-6,g2(t,e.pos,e.clock));let a=-H(e.vel,n);e.vel=_2(B(e.vel,V(n,t.gravity*r)),n,e.wet,t.gravity,r),e.pos=z(e.pos,V(e.vel,r));let o=-4-(U(B(e.pos,t.pos))-t.radius);o>0&&(e.pos=z(e.pos,V(n,o)),e.vel=z(e.vel,V(n,Math.max(0,a)))),b4(e,n,h2(i,e.clock).tilt,r),e.landing===`down`&&(a>e.touch&&(e.touch=a),e.gear>=1&&U(e.vel)<8&&(e.landing=`landed`,e.still=!1,e.throttle=0,e.notice=`Pousou na água: a nave flutua`)),a4(e)}(e,r,o,n);return}let u=e=>B(e,V(o,H(e,o))),d=u(G(e.rot,R(0,0,-1)));U(d)<.2&&(d=u(G(e.rot,R(0,H(G(e.rot,R(0,0,-1)),o)>0?-1:1,0)))),d=W(d);let f=u0(d,o),p=e.landing===`landed`;(e.landing!==`down`||t.pitch!==0||t.strafeX!==0||t.yaw!==0||t.throttle>0||t.brake)&&(e.pad=!1);let m=i?hy(ly(e.pos)):void 0,h=i?{pad:oy(fy[0]),front:sy(R(0,0,1)),name:r.name}:av(e.near),g=e.pad?_4(Math.atan2(-H(h.front,f),H(h.front,d))*2,-1,1):t.yaw;d=p?G(e.rot,R(0,0,-1)):W(B(d,V(f,g*.35)));let _=c&&c.slope<E2.slope?_4(1-l/12,0,1):0,v=c?W(z(V(o,Math.min(1,d2.level/Math.max(c.slope,1e-6))),V(c.normal,Math.max(0,1-d2.level/Math.max(c.slope,1e-6))))):o,y=p?0:.14*(1-_),b=W(z(z(V(o,1-_),c?V(v,_):R()),z(V(d,t.pitch*y),V(f,t.strafeX*y))));if(x4(e,g0(B(d,V(b,H(d,b))),b),n),p){e.vel=R(),e.pos=z(r.pos,V(o,c.radius+e.legs.dip)),a4(e);return}let x=i&&!e.pad&&!hy(ly(e.pos),9)?`Na beirada: venha mais para dentro`:!c||l>60||c.water?``:c.slope>E2.slope?`Muito inclinado: procure um lugar plano`:``,S=t.pitch!==0||t.strafeX!==0||t.yaw!==0||t.throttle>0||t.brake;if(e.pad)e.spot=h.pad;else if(!x||S||e.manual||e.landing!==`down`)x&&e.manual&&x!==e.blocked&&(e.notice=x),e.scan=0,e.spot=null;else if(!e.spot&&e.scan<E2.rings){e.scan+=1;let t=e.scan*E2.ring;for(let n=0;n<12&&!e.spot;n+=1){let a=n/12*Math.PI*2,o=z(e.pos,z(V(d,Math.cos(a)*t),V(f,Math.sin(a)*t)));u2(r,o,e.rot,w2(e)).slope<E2.slope*.8&&(!i||hy(ly(o),9))&&(e.spot=o)}e.spot?e.notice=`Indo para um lugar plano`:e.scan===E2.rings&&(e.notice=x)}e.blocked=x;let C=Math.max(K.maxSpeed,l*E2.high),w;e.landing===`up`?w=i?_4((13-l)*1.2,-3,5):Math.min(60,4+l):t.brake?w=0:e.manual||e.landing===`hover`?(w=t.throttle*(t.throttle>0?Math.min(C,10+l*.3):Math.min(C,7+l*.35)),x&&(w=Math.max(w,2-l)),e.landing===`hover`&&(w=Math.max(w,E2.floor-l))):t.throttle>0?w=Math.min(C,10+l*.3)*t.throttle:(w=-_4(l*.25,.9,C)*(1-Math.min(0,t.throttle)),x&&(w=Math.max(w,E2.hover-l)));let T=e.spot?u(B(e.spot,e.pos)):R();e.pad&&U(T)>(i?1.5:6)&&(w=i?_4((12-l)*.6,-5,5):Math.max(w,_4((100-l)*.5,-C,30)));let E=i&&e.landing===`up`&&e.auto&&l>9;r.kind===`sol`&&w<0&&(t.throttle>=0||l<E2.sun)&&(w=0);let D=_4(18+l*.3,0,600)*_4(l/3,0,1)*+!t.brake,O=E?sy(R(((m?(m.x0+m.x1)/2:0)-ly(e.pos).x)*.5,0,32)):V(W(T),Math.min(i?26:e.pad?220:45,U(T)*.8)),ee=z(z(V(o,w),O),z(V(d,t.pitch*D),V(f,t.strafeX*D)));if(e.vel=z(e.vel,V(B(ee,e.vel),1-Math.exp(-n*2.2))),e.pos=z(e.pos,V(e.vel,n)),s){let t=B(e.pos,r.pos),n=u2(r,e.pos,e.rot,w2(e)),a=U(t)-n.radius;if(a<=.02&&!n.water){e.pos=z(r.pos,V(W(t),n.radius));let a=H(e.vel,o);a<-.3&&(e.touch=-a),a<0&&(e.vel=B(e.vel,V(o,a))),e.landing===`down`&&!x&&U(e.vel)<3&&e.gear>=1&&(e.landing=`landed`,e.legs.sink=-.9-Math.min(4,e.touch)*.8,e.still=!1,e.throttle=0,e.notice=e.manual?e.touch>E2.soft?`Toque forte: ${e.touch.toFixed(1).replace(`.`,`,`)} m/s`:`Toque suave`:i||h4(e)<15?`Pousou na ${h.name}`:`Pousou em ${r.name}`)}e.landing===`up`&&a>(i?11:E2.clear)&&!(i&&e.auto)&&(e.landing=e.auto?``:`hover`,e.notice=e.auto?`Voo liberado`:`Modo hover: B passa para voo`)}else e.landing===`up`&&(e.landing=e.auto?``:`hover`);a4(e)}(e,t,n);return}e.reverse=_4(e.reverse+(e.braking||e.throttle<0&&!t.boost?n:-n)/.8,0,1);let{pitch:r,yaw:i}=t;if(e.auto&&(Math.abs(r)>.4||Math.abs(i)>.4||t.brake||t.throttle!==0||t.power!==null)&&(e.auto=!1,e.notice=e.cruise?`Cruzeiro livre: siga o nariz`:`Piloto automático desligado`),t.align&&e.target||e.auto){let n=G(m0(e.rot),e.auto?function(e){let t=C0(e.near),n=ov(e.target);if(n&&t===n.body){let r=B(e.pos,t.pos);if(!bv(n,e.pos))return B(n.above,e.pos);if(e.altitude<t.radius*K.cruiseOn*1.15)return z(W(r),V(W(B(n.above,e.pos)),.25));let i=W(r),a=B(n.dir,V(i,H(n.dir,i)));return B(V(U(a)>.01?W(a):W(u0(i,R(.3,1,.2))),t.radius*1.6),r)}let r=B(yv(e.target).pos,e.pos);if(t.id===e.target)return r;let i=B(e.pos,t.pos);if(e.altitude<t.radius*K.cruiseOn*1.15)return z(W(i),V(W(r),.25));let a=W(r),o=-H(i,a);if(o<=0)return r;let s=z(i,V(a,o));return U(s)>t.radius*1.35?r:B(V(U(s)>1?W(s):W(u0(a,R(.3,1,.2))),t.radius*1.6),i)}(e):B(yv(e.target).pos,e.pos));if(e.auto){let r=-n.z>U(n)*.985,i=e.altitude>C0(e.near).radius*K.cruiseOn;if(e.target===`estacao`&&!e.landing&&U(B(yv(`estacao`).pos,e.pos))<2600){d4(e,`Chegada: acoplando`),e.landing=`down`,e.pad=!0,e.touch=0;return}let a=ov(e.target),o=a&&e.near===a.body.id?U(B(a.above,e.pos)):1/0;if(o<1500){d4(e,`Chegada: pouso no heliponto`),e.throttle=0,e.landing=`down`,e.pad=!0,e.manual=!1,e.touch=0;return}let s=o<1/0&&!bv(a,e.pos)&&!i;r&&i&&!e.cruise&&(e.cruise=!0,e.notice=`Cruzeiro ligado`),t=e.cruise?{...t,power:1,throttle:0}:s?{...t,power:r?_4(o/8e3,.15,1):0,throttle:0,boost:!1}:{...t,power:0,throttle:0,boost:r&&!i}}i=_4(Math.atan2(-n.x,-n.z)*2,-1,1),r=_4(Math.atan2(n.y,Math.hypot(n.x,n.z))*2,-1,1)}let a=t.roll,o=e.still&&e.hover>0;if((o||(e.assist||e.auto)&&!e.still)&&a===0){let t=C0(e.near),n=G(m0(e.rot),o||e.altitude<t.radius*.4?W(B(e.pos,t.pos)):R(0,1,0));a=_4(Math.atan2(-n.x,n.y)*1.2,-.6,.6)*Math.min(1,Math.hypot(n.x,n.y)*1.5)}let s=e.assist||e.auto||e.cruise||e.still||e.wet>0?1:function(e){let t=S0(C0(e.near),e.pos);return 1-Math.min(1,t*3)*(1-_4(U(e.vel)*Math.sqrt(t)/K.tail,K.tailMin,1))}(e),c=V(R(r*K.turn.pitch,i*K.turn.yaw,a*K.turn.roll),s);e.spin=z(e.spin,V(B(c,e.spin),1-Math.exp(-n*6))),e.rot=p0(f0(e.rot,h0(V(e.spin,n))));let l=e.throttle;t.throttle===0&&(e.notch=!1),e.notch||(e.throttle=_4(l+t.throttle*n*.7,-1,1),l*e.throttle<0&&(e.throttle=0,e.notch=!0)),t.power!==null&&(e.throttle=_4(t.power,-1,1)),t.brake&&(e.throttle=0);let u=G(e.rot,R(0,0,-1)),d=C0(e.near),f=W(B(e.pos,d.pos));if(e.cruise&&(t.brake||e.throttle<-.05)){let t=e.throttle;d4(e,`Cruzeiro desligado`),e.throttle=t}if(e.slow){let t=U(e.vel),r=f4(e),i=t*Math.exp(-e.slow*n);e.braking=!0,e.throttle=0,e.vel=V(e.vel,Math.max(i,Math.min(t,r))/t),i<=r&&(e.slow=0)}else if(e.cruise){let t=-H(u,f),r=Math.min(function(e){return Math.min(K.cruiseMax,Math.max(K.cruiseMin,e*K.cruisePerMeter))}(e.altitude),t>.02?(150+e.altitude*.6)/t:1/0,K.cruiseAir/S0(d,e.pos)**.25,e.auto&&ov(e.target)?.body===d?Math.max(150,U(B(ov(e.target).above,e.pos))*.35):1/0),i=U(e.vel),a=i+(Math.min(r,e.auto&&e.target===`estacao`?Math.max(400,U(B(yv(ey).pos,e.pos))*.35):1/0)*e.throttle-i)*(1-Math.exp(-n*1.2));e.vel=V(u,Math.min(a,r)),e.braking=i>100&&(i-Math.min(a,r))/n>i*(e.braking?.03:.12)}else{let r=G(e.rot,R(t.strafeX,t.strafeY,0)),i=t.boost?K.boost:1;if(e.still)(function(e,t,n,r){let i=S0(t,e.pos),a=t.gravity*(t.radius/U(B(e.pos,t.pos)))**2,o=a>.02;if(!e.hold){let n=U(e.vel);if(n>(e.wet>0?3:.5)){e.vel=V(e.vel,Math.max(0,1-(K.accel+n*4)*r/n)),e.braking=n>4&&H(e.vel,G(e.rot,R(0,0,-1)))>n*.3;return}e.hold=e.pos,e.notice=Tv(t,e.pos)>.5&&o?`Estagnada: ${t.name} gira embaixo`:o?`Estagnada: motores seguram o peso`:`Estagnada: ponto fixo no espaço`}let s=B(V(B(e.hold,e.pos),K.hold),V(e.vel,K.settle)),c=g2(t,e.pos,e.clock)>0&&m2(t,e.pos);c&&(s=B(s,V(n,H(s,n))));let l=U(s);l>K.freeAccel&&(s=V(s,K.freeAccel/l));let u=e.clock,d=W(u0(n,R(.3,1,.2))),f=V(z(z(V(d,Math.sin(u*.7)+.6*Math.sin(u*1.9+1)),V(u0(n,d),Math.sin(u*.53+2)+.5*Math.sin(u*2.3))),V(n,.5*Math.sin(u*.9+4))),K.gust*i);e.vel=z(e.vel,V(z(z(s,f),c?V(n,-a):R()),r)),e.braking=!1;let p=U(c?s:z(s,V(n,a)));e.hover+=_4((o&&!c?1:0)-e.hover,-r/.8,r/.8),e.lift=o&&!c?Math.min(1,.3+p/20):0,e.burn=o?c?0:(1-e.hover)*.5:Math.min(1,p/K.freeAccel)})(e,d,f,n);else if(e.assist||e.auto||t.brake){let a=t.brake?R():z(V(u,t.boost?K.maxSpeed*i:e.throttle*K.maxSpeed*(e.throttle<0?K.back:1)),V(r,K.strafe)),o=B(a,e.vel),s=U(e.vel),c=s-Math.max(0,H(a,u));e.braking=H(e.vel,u)>s*.3&&s>4&&c>(e.braking?2:25);let l=e.braking?.25+.75*e.reverse:1,d=K.accel*l*(t.boost||t.brake||s>K.maxSpeed?K.boost:1)*n,f=U(o);e.vel=f<=d?a:z(e.vel,V(o,d/f))}else{e.braking=!1;let a=U(B(e.pos,d.pos)),o=d.gravity*(d.radius/a)**2,s=t.boost?i*(1-e.reverse):e.throttle*(e.throttle<0?e.reverse:1-e.reverse);e.vel=z(e.vel,V(z(V(f,-o*(1-e.hover)),z(V(u,s*K.freeAccel),V(r,K.freeAccel/2))),n));let c=S0(d,e.pos);c>0&&function(e,t,n,r,i,a,o){let s=U(e.vel);if(s<.1)return;let c=H(e.vel,t),l=Math.sqrt(Math.max(0,s*s-c*c)),u=r*K.drag*s*(1+3*l/s+ +(c<0)),d=V(e.vel,Math.exp(-u*o)),f=G(e.rot,R(0,1,0));if(c>0){let e=W(z(t,V(f,_4((r*c*c*8/(K.level**2*Math.max(.1,i))-1)*K.sink,-K.sink,K.rise)*Math.min(1,r*4)))),n=U(d),a=1-Math.exp(-r*K.grip*s*o);d=V(W(z(V(d,1-a),V(e,n*a))),n)}let p=s*s-H(e.vel,n)**2,m=Math.min(Math.max(0,i-p/a),r*K.lift*Math.max(0,c)**2);if(e.vel=z(d,V(f,Math.max(0,m-i*e.hover)*o)),s<K.stall&&s>5){let n=r*(1-s/K.stall)*Math.min(1,s/30)*.6*(1-e.hover);e.rot=p0(f0(h0(V(u0(t,V(e.vel,1/s)),n*o)),e.rot))}e.rot=p0(f0(h0(V(u0(n,e.vel),Math.min(1,r*4)*o/a)),e.rot))}(e,u,f,c,o,a,n)}let a=v4(d,e.pos,U(e.vel));a>0&&(e.vel=V(e.vel,Math.exp(-K.burnDrag*a*Math.sqrt(S0(d,e.pos))*n/U(e.vel))))}e.burn=e.hold?e.burn:e.braking?1:t.brake?0:t.boost?1:Math.abs(e.throttle)*.75,e.pos=z(e.pos,V(e.vel,n));let p=a4(e),m=W(B(e.pos,p.pos)),h=H(e.vel,m);if(e.cruise&&e.auto&&p.id===e.target&&h<0&&e.altitude<p.radius*K.cruiseOff&&(d4(e,`Chegada: ${p.name}`),e.still=!e.assist),p.kind!==`estacao`){if(p.kind===`oceano`&&!e.assist&&!e.auto&&!e.cruise)e.altitude<K.clearance&&function(e,t,n,r,i){let a=m2(n,e.pos);if(a&&(e.wet=g2(n,e.pos,e.clock),e.wet>0)){let a=B(e.pos,n.pos);e.vel=_2(e.vel,r,e.wet,n.gravity,i),U(e.vel)<40&&Math.abs(t.pitch)+Math.abs(t.roll)<.05&&b4(e,r,h2(a,e.clock).tilt,i)}let o=(a?-4:Math.min(K.clearance,5+Math.max(0,U(B(e.pos,n.pos))-e.altitude-n.radius)*1.5))-e.altitude;if(o<=0)return;let s=o<6?o*(1-Math.exp(-i*6)):o;e.pos=z(e.pos,V(r,s)),e.altitude+=s;let c=H(e.vel,r);c<0&&(e.vel=B(e.vel,V(r,c)))}(e,t,p,m,n);else if(e.altitude<K.clearance){e.pos=z(e.pos,V(m,K.clearance-e.altitude)),e.altitude=K.clearance;let t=H(e.vel,m);t<0&&(e.vel=B(e.vel,V(m,t)))}{let r=t;e.slow||e.auto||e.cruise||e.still||e.wet>0||r.boost||Math.abs(e.throttle)>.05||e.altitude>K.clearance+.5||H(e.vel,m)>1||m2(C0(e.near),e.pos)||C0(e.near).kind===`sol`||C0(e.near).kind===`estacao`||(e.vel=V(e.vel,Math.exp(-n*.4)),U(e.vel)>60||(e.landing=`down`,e.blocked=``,e.touch=0,e.pad=!e.manual&&h4(e)<45,e.notice=e.manual?`Perto do chão: trem aberto, desça`:`Perto do chão: pousando`))}}})(e,t,n);let s=o-Tv(a,e.pos);s&&(e.vel=z(e.vel,V(Ev(a,e.pos),s)));let c=S0(a,e.pos)>.08&&U(e.vel)>K.stall&&!e.landing&&!e.cruise&&!e.still&&!e.braking&&!t.boost&&e.wet===0&&e.throttle>=0&&e.throttle<=K.eco;if(e.eco=_4(e.eco+(c?n:-n)/.8,0,1),e.landing!==`landed`&&function(e){let t=av(e.near),n=e.model===`arraia`?G(e.rot,R(0,0,-28)):null,r=C0(e.near).kind===`estacao`?yy(e.pos,8)??(n&&yy(z(e.pos,n),7)):t&&pv(t,e.pos,8);if(!r)return;e.pos=z(e.pos,r);let i=W(r),a=H(e.vel,i);a<0&&(e.vel=B(e.vel,V(i,a))),a4(e)}(e),e.wet>0&&r===0&&(i>.8||U(e.vel)>20)&&(e.splashes+=1,e.splash=Math.max(i,U(e.vel)*.3),e.landing||(e.notice=`Na água`)),function(e,t,n){let{legs:r}=e;if(e.landing===`landed`){let[e,t]=d2.body;r.sink+=(-r.dip*e-r.sink*t)*n,r.dip=p2(r.dip+r.sink*n,-.6,.3)}else r.dip=r.sink=0;if(e.gear<=0)return;let i=C0(e.near),a=e.gear>.9&&e.altitude<20&&i.kind!==`sol`&&i.id!==`estacao`,o=[[1,t.front],[-1,t.front],[1,t.rear],[-1,t.rear]].flatMap(([n,r])=>[-1,1].map(i=>z(e.pos,G(e.rot,R((r===t.front?t.nose??t.x:t.x)*n,-t.stand,r+i*d2.base/2)))));if(a){let t=W(B(e.pos,i.pos)),n=G(e.rot,R(0,0,-1)),a=r.ground;(!a||U(B(a.at,t))*i.radius>.03||U(B(a.nose,n))>.002)&&(r.ground={at:t,nose:n,radii:o.map(e=>c2(i,W(B(e,i.pos))))})}else r.ground=null;let[s,c]=d2.wheel;r.list.forEach((e,t)=>{let a=e=>r.ground?p2(r.ground.radii[e]-U(B(o[e],i.pos)),d2.droop,d2.up):d2.droop,[l,u]=[a(t*2),a(t*2+1)],d=(l+u)/2;e.v+=((d2.droop-e.y)*s-e.v*c)*n,e.y+=e.v*n,e.y<d&&(e.y=d,e.v=Math.max(0,e.v));let f=p2(Math.atan2(l-u,d2.base),-d2.tilt,d2.tilt);e.tilt+=(f-e.tilt)*(1-Math.exp(-n*14))})}(e,w2(e),n),(!e.still||e.landing)&&(e.hold=null),e.landing===`hover`)e.hover=Math.min(1,e.hover+n/.8);else if(!((e.landing===`down`||e.landing===`up`)&&e.gear<1)&&(!e.hold||e.wet>0)){let t=e.throttle>0&&e.wet===0&&!e.landing?_4(1-U(e.vel)/K.stall,0,1):0;e.hover=Math.min(e.hover,Math.max(t,e.hover-n/.8))}(e.landing||!e.hold)&&(e.lift=e.landing===`up`?1:(e.landing===`down`||e.landing===`hover`)&&e.wet===0?.75:e.hover*.7);let l=Math.min(1,Math.sqrt(v4(C0(e.near),e.pos,U(e.vel)))*1.4);l>.05&&e.heat<.03&&!e.notice&&(e.notice=`Plasma: o ar está freando a nave`),e.heat+=(l-e.heat)*(1-Math.exp(-n*(l>e.heat?3:.8))),e.heat<.002&&(e.heat=0)}function b4(e,t,n,r){let i=function(e,t,n){let r=W(z(e,B(n,V(e,H(n,e))))),i=B(t,V(r,H(t,r)));return U(i)<.1&&(i=u0(r,Math.abs(r.x)<.9?R(1,0,0):R(0,1,0))),{ahead:W(i),roof:r}}(t,G(e.rot,R(0,0,-1)),n);x4(e,g0(i.ahead,i.roof),r)}function x4(e,t,n){let r=f0(m0(e.rot),t);r.w<0&&(r={x:-r.x,y:-r.y,z:-r.z,w:-r.w});let i=Math.hypot(r.x,r.y,r.z),a=2*Math.atan2(i,r.w);e.spin=i<1e-9?R():V(R(r.x,r.y,r.z),Math.min(1.2,a*3)/i),e.rot=p0(f0(e.rot,h0(V(e.spin,n))))}function S4(e){return[...e,...e.filter(e=>e[0]!==0).reverse().map(e=>[-e[0],e[1],e[2]])]}var C4=(e,t)=>e<t?e:e===2*t-1?-1:2*t-2-e,q=class{at;tex=null;bend=null;painted=!1;uv=[];pos=[];col=[];constructor(e){this.at=e}put(e,t,n,r){for(let r of[e,t,n]){let e=this.bend?this.bend(r):r;this.pos.push(e.x,e.y,e.z)}if(this.tex){this.painted=!0;let r=new F().subVectors(t,e).cross(new F().subVectors(n,e)).normalize();for(let[i,a]of this.tex([e,t,n],r))this.uv.push(i,a),this.col.push(1,1,1)}else for(let e=0;e<3;e+=1)this.uv.push(0,0),this.col.push(r.r,r.g,r.b)}piece(e,t,n,r=!1){let i=0,a=new F;e.forEach(([t])=>a.addScaledVector(t,1/e.length));let[o,s,c]=[new F,new F,new F];for(let[t,n,r]of e)i+=o.subVectors(t,a).dot(s.subVectors(n,a).cross(c.subVectors(r,a)));let l=new yi;for(let[a,o,s,c]of e){if(c<0)continue;let[e,u]=i<0===r?[o,s]:[s,o],d=Math.sin((a.x+e.x+u.x)*12.9898+(a.y+e.y+u.y)*78.233+(a.z+e.z+u.z)*37.719)*43758.5453;if(l.setHex(c).multiplyScalar(1+(d-Math.floor(d)-.5)*n),this.put(a,e,u,l),!t)continue;let f=e=>new F(-e.x,e.y,e.z);this.put(f(a),f(u),f(e),l)}}loft(e,t,{mirror:n=!1,shade:r=.3,caps:i=void 0,inside:a=!1}={}){let o=e.map(e=>e.map(this.at)),s=[],c=new F,l=new F,u=(e,n,r,i,a)=>typeof t==`number`?t:t(e,n,c.subVectors(i,r).cross(l.subVectors(a,r)).normalize());for(let e=0;e+1<o.length;e+=1){let t=o[e],n=o[e+1];for(let r=0;r<t.length;r+=1){let i=(r+1)%t.length,[a,o,c,l]=[t[r],t[i],n[i],n[r]],d=(e+r)%2?[[a,o,c],[a,c,l]]:[[a,o,l],[o,c,l]];for(let[t,n,i]of d)s.push([t,n,i,u(e,r,t,n,i)])}}for(let[e,t]of[[o[0],0],[o.at(-1),1]]){let n=e.reduce((e,t)=>e.add(t),new F).divideScalar(e.length);e.forEach((r,a)=>{let c=e[(a+1)%e.length],[l,d]=t?[r,c]:[c,r];s.push([n,l,d,i??u(t?o.length-2:0,a,n,l,d)])})}return this.piece(s,n,r,a),this}face(e,t,n=0xffffff){let r=e.map(this.at),i=new F(...t),a=new yi(n);for(let e=1;e+1<r.length;e+=1){let[t,n,o]=[r[0],r[e],r[e+1]];new F().subVectors(n,t).cross(new F().subVectors(o,t)).dot(i)<0?this.put(t,o,n,a):this.put(t,n,o,a)}return this}sheet(e,t,n=.15){for(let r of e){let[e,i,a]=r.map(this.at),o=new F().subVectors(i,e).cross(new F().subVectors(a,e)),s=new yi(t).multiplyScalar(1+((e.z*7.3+i.y*11.7)%1-.5)*n);for(let[t,n,r,c]of[[e,o.x<0?a:i,o.x<0?i:a,1],[e,o.x<0?i:a,o.x<0?a:i,-1]]){let[e,i,a]=[t,n,r].map(e=>new F(e.x*c,e.y,e.z));this.put(e,i,a,s)}}return this}bar(e,t,n,{mirror:r=!1,sides:i=4,shade:a=.15,end:o=t}={}){let s=e.map((n,r)=>{let a=e[Math.max(0,r-1)],s=e[Math.min(e.length-1,r+1)],c=new F(s[0]-a[0],s[1]-a[1],s[2]-a[2]).normalize(),l=new F(...Math.abs(c.y)<.9?[0,1,0]:[1,0,0]).cross(c).normalize(),u=new F().crossVectors(c,l),d=t+(o-t)*(r/(e.length-1));return Array.from({length:i},(e,t)=>{let r=(t+.5)/i*Math.PI*2;return[0,1,2].map(e=>n[e]+(l.getComponent(e)*Math.cos(r)+u.getComponent(e)*Math.sin(r))*d)})});return this.loft(s,n,{mirror:r,shade:a})}plate(e,t,n,r=!1){return this.loft([e,e.map(e=>[e[0]+t[0],e[1]+t[1],e[2]+t[2]])],n,{mirror:r,shade:.15})}box([e,t,n],[r,i,a],o,s=!1){return this.plate([[e,t,n],[r,t,n],[r,i,n],[e,i,n]],[0,0,a-n],o,s)}build(){let e=new go;return e.setAttribute(`position`,new ro(this.pos,3)),e.setAttribute(`color`,new ro(this.col,3)),this.painted&&e.setAttribute(`uv`,new ro(this.uv,2)),e.computeVertexNormals(),e}},w4=()=>new ad({vertexColors:!0,flatShading:!0,transparent:!0,opacity:.3,roughness:.12,metalness:.2,emissive:2759686,depthWrite:!1,side:2});function T4(e){let t=e.clone(),n=t.getAttribute(`position`),r=e.getAttribute(`uv`);for(let i=0;i<n.count;i+=3)[0,2,1].map(t=>[-e.getAttribute(`position`).getX(i+t),e.getAttribute(`position`).getY(i+t),e.getAttribute(`position`).getZ(i+t)]).forEach((e,t)=>n.setXYZ(i+t,...e)),r&&[0,2,1].forEach((e,n)=>t.getAttribute(`uv`).setXY(i+n,r.getX(i+e),r.getY(i+e)));return t.computeVertexNormals(),t}var E4=e=>new F(e[0],e[1],e[2]),e3=6250595,t3=7632250,n3=9145487,r3=4539978,i3=2763567,a3=0xc0924a,o3=0xa8743a,s3=0xc9c6bb,c3=0xffb648,l3=0xffe2a0,u3=5889279,d3=(e,t,n,r)=>e===`x`?[t,r,n]:[n,r,t],f3=(e,t,n,r,i,a,o,s=0)=>{let c=r+s,l=i-s*.2,u=a+s;return[[-c+o,l],[c-o,l],[c,l+o*.6],[c,u-o],[c-o,u],[-c+o,u],[-c,u-o],[-c,l+o*.6]].map(([r,i])=>d3(e,t,n+r,i))},J=(e,t,n,r,i=8,a=Math.PI/8)=>Array.from({length:i},(o,s)=>{let c=a+s/i*Math.PI*2;return[e+Math.cos(c)*r,n,t+Math.sin(c)*r]}),p3=class{solid=new q(E4);glow=new q(E4);module(e,t,n,r,i,a,o,s){let c=this.solid,l=(o-a)*.27;c.loft([f3(e,t,r,i,a,o,l,-.7),f3(e,t+.9,r,i,a,o,l),f3(e,n-.9,r,i,a,o,l),f3(e,n,r,i,a,o,l,-.7)],(e,t)=>t===4?t3:t===3||t===5?6974319:t===2||t===6?e3:r3,{shade:.12,caps:r3});let u=Math.max(2,Math.round((n-t)/6));for(let s=0;s<=u;s+=1){let d=t+1.3+(n-t-2.6)*s/u;if(c.loft([f3(e,d-.5,r,i,a,o,l,.32),f3(e,d+.5,r,i,a,o,l,.32)],(e,t)=>t===4?n3:t3,{shade:.1}),s===u)break;let f=d+(n-t-2.6)/u/2,p=(n-t-2.6)/u/2-1.1,m=(a+o)/2;for(let t of[-1,1]){let n=(n,a,o)=>d3(e,f+a,r+t*(i+o),n),a=(r,i,a,o,s,c,l)=>{c.plate([n(i,-r,o),n(i,r,o),n(a,r,o),n(a,-r,o)],e===`x`?[0,0,t*s]:[t*s,0,0],l)};a(p,m-1.7,m+1.6,-.05,.18,c,r3),a(p*.72,m+.1,m+1,.1,.16,s%3==1?c:this.glow,s%3==1?i3:c3),a(p*.5,m-1.2,m-.7,.1,.14,c,s%2?a3:t3)}let h=(t,n,i)=>d3(e,f+t,r+n,i);c.plate([h(-p*.8,-i*.42,o),h(p*.8,-i*.42,o),h(p*.8,i*.42,o),h(-p*.8,i*.42,o)],[0,.3,0],n3),s%2==0&&c.plate([h(-p*.4,-i*.25,o),h(p*.4,-i*.25,o),h(p*.4,i*.25,o),h(-p*.4,i*.25,o)],[0,.9,0],e3)}s&&this.door(e,s>0?n:t,r,a,Math.min(i*.62,3.4),Math.min(o-a-2.6,5.6),s)}door(e,t,n,r,i,a,o){let s=this.solid,c=(i,a,s)=>d3(e,t+o*s,n+i,r+a),l=t=>e===`x`?[o*t,0,0]:[0,0,o*t],u=(e,t)=>[c(-i-e,.5,t),c(i+e,.5,t),c(i+e,a-.9,t),c(i*.6+e,a+e,t),c(-i*.6-e,a+e,t),c(-i-e,a-.9,t)];s.plate(u(.75,-.3),l(.75),t3),s.plate(u(.38,.4),l(.14),a3),s.plate(u(.1,.5),l(.12),i3);for(let e of[-1,1])s.plate([c(e*.12,.6,.6),c(e*(i-.15),.6,.6),c(e*(i-.15),a-1,.6),c(e*i*.55,a-.15,.6),c(e*.12,a-.15,.6)],l(.14),e3),s.bar([c(e*i*.2,1,.8),c(e*i*.8,a*.75,.8)],.13,a3),s.bar([c(e*i*.8,1,.8),c(e*i*.2,a*.75,.8)],.13,t3);this.glow.plate([c(-i*.55,a+.95,.35),c(i*.55,a+.95,.35),c(i*.55,a+1.25,.35),c(-i*.55,a+1.25,.35)],l(.25),l3),r<1&&s.loft([[c(-i,.6,.4),c(i,.6,.4),c(i,0,.4),c(-i,0,.4)],[c(-i*1.1,.12,3.4),c(i*1.1,.12,3.4),c(i*1.1,0,3.4),c(-i*1.1,0,3.4)]],(e,t)=>t===0?n3:r3)}crate(e,t,n,r,i,a=0){let o=Math.cos(a),s=Math.sin(a),c=(r,i,a)=>[e+r*o-a*s,n+i,t+r*s+a*o],l=(e,t,n)=>[t,n].map(t=>[c(-e,t,-e),c(e,t,-e),c(e,t,e),c(-e,t,e)]);this.solid.loft(l(r*.93,0,r*1.7),i,{shade:.12});for(let e of[0,r*1.5])this.solid.loft(l(r,e,e+r*.25),i===r3?t3:a3,{shade:.1});for(let e of[-1,1])for(let t of[-1,1])this.solid.bar([c(e*r*.93,0,t*r*.93),c(e*r*.93,r*1.7,t*r*.93)],r*.13,i===r3?t3:a3)}tank(e,t,n,r){this.solid.loft([[0,.8],[.1,1],[.8,1],[.92,.82],[1,.4]].map(([i,a])=>J(e,t,i*r+.4,n*a,12)),e=>e===1?t3:e>2?n3:r3,{shade:.1});for(let i of[.22,.5,.76])this.solid.loft([J(e,t,i*r,n*1.05,12),J(e,t,i*r+.5,n*1.05,12)],i===.5?a3:r3,{shade:.05});for(let i=0;i<4;i+=1){let a=i*1.57+.4;this.solid.bar([[e+Math.cos(a)*n*1.12,0,t+Math.sin(a)*n*1.12],[e+Math.cos(a)*n*1.12,r*.85,t+Math.sin(a)*n*1.12]],.18,r3)}}mast(e,t,n,r,i=.35){this.solid.bar([[e,n,t],[e,n+(r-n)*.55,t],[e,r,t]],i,t3,{end:.08}),this.glow.loft([J(e,t,r-.1,.12,6),J(e,t,r+.3,.42,6),J(e,t,r+.75,.1,6)],c3)}guard(e,t){let n=this.solid,r=(n,r,i,a)=>[e+n*a,i,t+r*a];for(let[e,t]of[[-1,-1],[1,-1],[1,1],[-1,1]])n.bar([r(e,t,0,3.1),r(e,t,11,2.3)],.45,e3);for(let[e,t,i,a]of[[-1,-1,1,-1],[1,-1,1,1],[1,1,-1,1],[-1,1,-1,-1]])for(let[o,s]of[[.6,5.4],[5.4,10.6]]){let c=e=>3.1-.8*e/11;n.bar([r(e,t,o,c(o)),r(i,a,s,c(s))],.2,r3),n.bar([r(i,a,o,c(o)),r(e,t,s,c(s))],.2,r3),n.bar([r(e,t,s,c(s)),r(i,a,s,c(s))],.24,e3)}n.loft([J(e,t,10.6,3),J(e,t,11.4,4.1),J(e,t,12,4.1)],e=>e?t3:r3),this.rail(J(e,t,12,3.9),!0,1.1,.09),n.loft([J(e,t,12,2.7),J(e,t,13.1,2.8)],e3),this.glow.loft([J(e,t,13.1,2.6),J(e,t,15,2.75)],l3,{shade:.35});for(let r of J(e,t,0,2.85))n.bar([[r[0],13,r[2]],[r[0],15.1,r[2]]],.17,r3);n.loft([J(e,t,15,3.8),J(e,t,15.5,3.9),J(e,t,16.9,1.3)],e=>e?t3:r3),this.mast(e,t,16.9,23,.14)}rail(e,t,n=1.2,r=.09){let i=t?e.length:e.length-1;for(let t=0;t<i;t+=1){let i=e[t],a=e[(t+1)%e.length],o=Math.max(1,Math.round(Math.hypot(a[0]-i[0],a[2]-i[2])/3));for(let e of[n,n*.5])this.solid.bar([[i[0],i[1]+e,i[2]],[a[0],a[1]+e,a[2]]],r,t3,{sides:3});for(let e=0;e<o;e+=1){let t=e/o,s=[i[0]+(a[0]-i[0])*t,i[1]+(a[1]-i[1])*t,i[2]+(a[2]-i[2])*t];this.solid.bar([s,[s[0],s[1]+n,s[2]]],r,t3,{sides:3})}}}},m3=[[-15,47,-20,5,.06],[-24.5,46,-20,2,-.1],[31.5,9.6,-31,4,.04]],h3=null,g3=new ad({vertexColors:!0,flatShading:!0,roughness:.7,metalness:.1,emissive:1776153}),_3=new xs({vertexColors:!0}),v3=new xs({color:0,transparent:!0,opacity:.5,depthWrite:!1,side:2,stencilWrite:!0,stencilFunc:514,stencilRef:0,stencilZPass:7682}),y3={rubra:0xa5603c,azura:8024675,nix:8750730},b3=6e4,x3=class{base;group=new fi;made=!1;spinning=[];near=[];constructor(e){this.base=e;let t=e=>new F(e.x,e.y,e.z);this.group.quaternion.setFromRotationMatrix(new dr().makeBasis(t(e.right),t(e.dir),t(e.front))),this.group.visible=!1}make(){this.made=!0,h3??=function(){let e=new p3;(function(e){let[t,n]=[-18.5,-18.5],r=e.solid;r.loft([J(t,n,0,9.5),J(t,n,9,8.6),J(t,n,20,7.4),J(t,n,31,7),J(t,n,34,10.5)],(e,t)=>e===3?r3:t%2?e3:6974319,{shade:.1});for(let e=0;e<4;e+=1){let i=e*Math.PI/2,a=(e,r,a)=>[t+Math.cos(i)*a-Math.sin(i)*e,r,n+Math.sin(i)*a+Math.cos(i)*e],o=e=>7.25-(e-20)/11*.45+.05;for(let e of[-2.2,2.2])r.bar([a(e,20,o(20)),a(e,31,o(31))],.35,t3);for(let[e,t]of[[20.4,25.6],[25.6,30.8]])r.bar([a(-2.2,e,o(e)),a(2.2,t,o(t))],.22,r3),r.bar([a(2.2,e,o(e)),a(-2.2,t,o(t))],.22,r3)}r.loft([J(t,n,33.4,12.2),J(t,n,34.6,12.8),J(t,n,35.2,12.8)],e=>e?t3:r3),e.rail(J(t,n,35.2,12.4),!0,1.5,.12),r.loft([J(t,n,35.2,9.6),J(t,n,37,9.9)],e3),e.glow.loft([J(t,n,37,9.7),J(t,n,41.6,11.4)],(e,t)=>[0xd8952a,0xb87a1f,0xe0a63c,0xc4872a][t%4],{shade:.45});let i=J(t,n,37,9.95),a=J(t,n,41.7,11.65);i.forEach((e,t)=>{let n=i[(t+1)%8],o=a[t],s=a[(t+1)%8];r.bar([e,o],.38,r3),r.bar([[(e[0]+n[0])/2,37,(e[2]+n[2])/2],[(o[0]+s[0])/2,41.7,(o[2]+s[2])/2]],.2,r3)}),r.loft([J(t,n,41.5,12.2),J(t,n,42.4,12.7),J(t,n,45,9.6),J(t,n,45.8,9)],(e,t)=>e===1?t%2?t3:n3:e3,{shade:.12}),e.rail(J(t,n,45.8,8.4),!0,1.2,.08),r.box([t-4,45.8,n-1],[t+1,47.6,n+4],t3),r.box([t+2,45.8,n-5],[t+5,47,n-2],e3),e.mast(t-5,n+1,45.8,64,.3),e.mast(t-6.5,n-2,45.8,55,.18),e.mast(t-3.4,n-3,45.8,53,.18)})(e),function(e){let t=e.solid,{x:n,z:r,r:i,deck:a}=w0,o=i/Math.cos(Math.PI/8);t.loft([J(n,r,a-1.5,o*.96),J(n,r,a-.5,o),J(n,r,a,o)],e=>e?t3:r3,{shade:.08,caps:5987424});for(let e=0;e<8;e+=1){let i=Math.PI/8+e*Math.PI/4;t.bar([[n+Math.cos(i)*3,a,r+Math.sin(i)*3],[n+Math.cos(i)*o*.97,a,r+Math.sin(i)*o*.97]],.07,r3);let s=e*Math.PI/4;for(let e of[-.5,.5])t.bar([[n+Math.cos(s)*13.4-Math.sin(s)*e,a,r+Math.sin(s)*13.4+Math.cos(s)*e],[n+Math.cos(s)*16.4-Math.sin(s)*e,a,r+Math.sin(s)*16.4+Math.cos(s)*e]],.07,s3)}for(let e=0;e<40;e+=1){let[i,o]=[e/40*Math.PI*2,(e+1)/40*Math.PI*2],s=(e,t)=>[n+Math.cos(e)*t,a,r+Math.sin(e)*t];t.plate([s(i,11.6),s(i,12.2),s(o,12.2),s(o,11.6)],[0,.06,0],0xd0a040)}let s=J(n,r,a,o*.97);s.forEach((i,o)=>{let c=s[(o+1)%8];o!==1&&o!==5&&e.rail([i,c],!1,1.3,.09);for(let t of[.12,.5,.88]){let o=[i[0]+(c[0]-i[0])*t*1,a,i[2]+(c[2]-i[2])*t],s=[n+(o[0]-n)*.95,a,r+(o[2]-r)*.95];e.glow.loft([J(s[0],s[2],a,.42,6),J(s[0],s[2],a+.35,.25,6)],l3)}let l=(e,t,i)=>[n+(e[0]-n)*i,t,r+(e[2]-r)*i];t.bar([l(i,0,.84),l(i,a-1.4,.9)],.6,e3),t.bar([l(i,.4,.84),l(c,a-1.6,.9)],.26,r3),t.bar([l(c,.4,.84),l(i,a-1.6,.9)],.26,r3)});for(let t of[-1,1])e.rail([[n+t*2.2,a,r+i-.5],[n+t*7.4,a,r+i-.5]],!1,1.3,.09);t.loft([J(n,r,0,5),J(n,r,a-1.4,4)],r3);let{half:c,top:l,foot:u}=T0,d=(e,t,r=0)=>[n+e,a*(1-t)+r,l+(u-l)*t];t.plate([d(-c,0,-.03),d(c,0,-.03),d(c,1,-.03),d(-c,1,-.03)],[0,-.45,0],(e,t)=>t%2?r3:5987424);for(let e=1;e<20;e+=1)t.plate([d(-c+.5,e/20),d(c-.5,e/20),d(c-.5,e/20+.012),d(-c+.5,e/20+.012)],[0,.04,0],e%5?r3:s3);for(let r of[-1,1]){t.bar([d(r*c,0,.12),d(r*c,1,.12)],.16,0xd0a040),e.rail([d(r*(c+.25),0),d(r*(c+.25),.72)],!1,1.1,.09),e.rail([[n+r*(c+.3),a,l+.5],[n+r*7.4,a,l+.5]],!1,1.3,.09);for(let t of[.06,.35,.64,.94]){let n=d(r*(c-.35),t);e.glow.loft([J(n[0],n[2],n[1],.28,6),J(n[0],n[2],n[1]+.22,.16,6)],l3)}for(let e of[.2,.45,.68])t.bar([d(r*(c-.8),e,-.4),[n+r*(c-.4),0,l+(u-l)*e]],.32,e3);t.bar([d(r*(c-.8),.2,-.5),[n+r*(c-.4),.3,l+(u-l)*.45]],.16,r3)}for(let e of[1]){for(let o=0;o<9;o+=1)t.box([n-1.8,a-.5-o*.78,r+e*(i+o*.75)],[n+1.8,a-.2-o*.78,r+e*(i+.85+o*.75)],t3);for(let o of[-1.9,1.9])t.bar([[n+o,a-.4,r+e*i],[n+o,0,r+e*(i+7)]],.22,r3),t.bar([[n+o,a+1,r+e*i],[n+o,1.3,r+e*(i+7)]],.09,t3)}}(e),function(e){let t=e.solid,n=(e,n,r=1,i=9.7)=>{t.loft([J(e,n,0,1.9*r,4,Math.PI/4),J(e,n,1.4,1.9*r,4,Math.PI/4),J(e,n,2.4,1.35*r,4,Math.PI/4),J(e,n,i-.7,1.35*r,4,Math.PI/4),J(e,n,i,+r,4,Math.PI/4)],e=>e<2?r3:t3,{shade:.1})};for(let e=0;e+1<uv.length;e+=1){let[r,i]=uv[e],[a,o]=uv[e+1],s=Math.hypot(a-r,o-i),c=Math.max(2,Math.round(s/8)),[l,u]=[(a-r)/s,(o-i)/s],[d,f]=[-u,l],p=d*((r+a)/2)+f*((i+o)/2)>0?1:-1,m=(e,t,n)=>[r+l*e+d*t*p,n,i+u*e+f*t*p];t.loft([0,s].map(e=>[m(e,-1.3,0),m(e,1.3,0),m(e,1.1,1.6),m(e,.65,2.1),m(e,.65,7.8),m(e,.95,8.2),m(e,.95,9),m(e,-.8,9),m(e,-.8,1.6)]),(e,t)=>t===6?t3:t<3?r3:e3,{shade:.1});for(let a=0;a<c;a+=1){let o=s*a/c,h=s/c;(a||e)&&n(r+l*o,i+u*o);for(let n of[1,-1]){let r=n>0?.62:-.78,i=[d*p*n*.16,0,f*p*n*.16];t.plate([m(o+2,r,2.7),m(o+h-2,r,2.7),m(o+h-1.6,r,3.3),m(o+h-1.6,r,7.1),m(o+1.6,r,7.1),m(o+1.6,r,3.3)],i,a%3?6842989:5790045),(a+e)%2==0&&t.plate([m(o+1.9,r+n*.16,7),m(o+3,r+n*.16,7),m(o+1.9,r+n*.16,5.9)],[i[0]*.4,0,i[2]*.4],a3)}}}for(let t of[-1,1])n(t*12.2,45,1.7,11.5),e.glow.box([t*12.2-.35,5,46.75],[t*12.2+.35,8,46.95],c3),e.glow.box([t*10.5-.1,5,44.6],[t*10.5+.1,8,45.3],c3);t.box([-11,0,44.4],[11,.12,45.6],r3);for(let[e,n,r]of[[-26,53,.05],[-34,54,-.06],[24,53,.3],[31,55,.25],[38,57,.1]]){let[i,a]=[Math.cos(r),Math.sin(r)],o=(t,r,o)=>[e+t*i-r*a,o,n+t*a+r*i];t.loft([-3.2,3.2].map(e=>[o(e,-1,0),o(e,1,0),o(e,.9,.7),o(e,.4,2.2),o(e,-.4,2.2),o(e,-.9,.7)]),8223348,{shade:.12}),t.box(o(-2.4,.5,1.4),o(-.8,.75,1.8),a3)}}(e),function(e){let t=e.solid;e.module(`x`,-44,-8,-18,7,0,9.4,-1),e.module(`x`,-10,9,-18,6.6,0,9.4,1),e.module(`x`,-43,-22,-18,6.4,9.6,19,-1),e.module(`x`,-14,8.5,-18,6.4,9.6,19,1),e.module(`x`,-33,3,2,7.8,0,9.4,1),e.module(`x`,-33,-8,22,7.8,0,9.4,1),e.module(`z`,7,16,-26,3,0,6,0),e.module(`x`,-35,-20,-38.5,4.2,0,6.2,1),e.module(`x`,-18,-3,-38.5,4.2,0,6.2,1),e.mast(-34,-18,19.6,33,.35);for(let e of[-1.2,1.2])t.bar([[-34+e,19.6,-18],[-34+e,25,-18]],.22,t3);e.mast(-3,2,9.8,18,.15),e.tank(-45,-32,4.2,13),e.tank(10,-40,4,12.5),e.module(`z`,4,25,-44.5,5,0,7.6,1);for(let n of[10,18]){e.glow.loft([-2,-1.1,-.2,.7,1.6,2.2].map((e,t)=>f3(`z`,n+e,-44.5,5,0,7.6,2.05,t%2?.62:.5)),e=>e%2?2795744:u3,{shade:.2});for(let e of[-2.8,2.6])t.loft([f3(`z`,n+e,-44.5,5,0,7.6,2.05,.75),f3(`z`,n+e+.6,-44.5,5,0,7.6,2.05,.75)],t3)}let[n,r,i,a]=[16,37,-45,-27],o=(e,t)=>[[n+t,e,i+t],[r-t,e,i+t],[r-t,e,a-t],[n+t,e,a-t]];t.loft([o(0,0),o(7,0),o(9.4,1.8),o(9.6,2)],e=>e===0?e3:e===1?t3:n3,{shade:.1}),t.plate([[19.5,0,a],[33.5,0,a],[33.5,5.4,a],[32.3,6.6,a],[20.7,6.6,a],[19.5,5.4,a]],[0,0,.12],3811866),e.glow.box([20.5,5.7,a+.1],[32.5,6.1,a+.35],l3);for(let e of[19,34])t.box([e-.6,0,a-.4],[e+.6,6.9,a+1.1],t3);t.box([18.4,6.7,a-.4],[34.6,7.7,a+1.2],t3);for(let e=0;e<5;e+=1){let n=20+e*3.2;t.box([n,7,a-.2],[n+1.6,7.35,a+1.35],e%2?a3:r3)}for(let e of[-41,-35,-29])for(let[i,a]of[[n,-1],[r,1]])t.loft([[[i,0,e-.8],[i+a*1.7,0,e-.8],[i+a*1.7,0,e+.8],[i,0,e+.8]],[[i,6.4,e-.8],[i+a*.4,6.4,e-.8],[i+a*.4,6.4,e+.8],[i,6.4,e+.8]]],t3);for(let[e,n]of[[21,-40],[21,-30],[27,-41]])t.box([e-2,9.6,n-2],[e+2,10.6,n+2],e3),t.box([e-1.4,10.6,n-1.4],[e+1.4,10.8,n+1.4],i3);let s=(e,t,n)=>[25+e*(1.5-n*.03),9.6+n,-35+t*(1.5-n*.03)];for(let[e,n,r,i]of[[-1,-1,1,-1],[1,-1,1,1],[1,1,-1,1],[-1,1,-1,-1]]){t.bar([s(e,n,0),s(e,n,17)],.2,t3);for(let a=0;a<16;a+=4)t.bar([s(e,n,a),s(r,i,a+4)],.11,r3,{sides:3});t.box([25+e*1.9-.45,21,-35+n*1.9-.45],[25+e*1.9+.45,27,-35+n*1.9+.45],s3)}e.mast(25,-35,26,35,.2);for(let e=0;e<3;e+=1)for(let n=0;n<4;n+=1)for(let r=0;r<2;r+=1)r&&e===2&&n===3||t.box([40.2+e*3,.1+r*2.5,-38+n*3],[42.9+e*3,2.4+r*2.5,-35.3+n*3],(e+n+r)%5?s3:0xaeb0a6);let c=[[-11,32,0,1.4,r3,.2],[-14.4,32.2,0,1.4,r3,-.1],[-17.6,31.8,0,1.2,r3,.4],[-14.2,32,2.4,1.1,r3,.1],[-6,12,0,1.2,o3,.3],[-3.2,12.2,0,.9,o3,-.2],[48,2,0,2,r3,.05],[48.2,-3,0,2,r3,-.05],[48,-.4,3.4,1.9,r3,.1],[51.5,1.5,0,1.6,r3,.2],[44,1,0,1.3,r3,.5],[46,-9,0,1.3,o3,.2],[43.4,-10,0,1.1,o3,-.3],[-36,38,0,1.4,o3,.1],[-39.5,37,0,1.2,6119237,.3],[-33,38.6,0,1.1,o3,.5],[-49,-22,0,1.4,6119237,.1],[-46,-22.6,0,1.2,6119237,-.2],[13,-31,0,1.3,o3,.2]];for(let[t,n,r,i,a,o]of c)e.crate(t,n,r,i,a,o);t.bar([[-40,1,14],[-36,1,14],[-36,1,20]],.45,t3,{sides:6}),t.bar([[-45,1.2,-27],[-45,1.2,-22],[-43,1.2,-20]],.4,t3,{sides:6}),function(e){let[t,n]=[Math.cos(-.7),Math.sin(-.7)],r=(e,r,i)=>[41+e*t-i*n,r,-13+e*n+i*t],i=e.solid,a=(e,t,n,i)=>[r(e,n,-t),r(e,n,t),r(e,i,t),r(e,i,-t)];i.loft([a(-3.4,1.3,1,1.9),a(-3,1.5,.8,2.2),a(1.2,1.5,.8,2.2),a(3.2,1.3,.9,1.7)],(e,t)=>t===2?9076836:7169871),i.loft([a(-2,1.35,2.2,2.3),a(-1.6,1.2,2.2,3.5),a(.4,1.2,2.2,3.5),a(1.4,1.35,2.2,2.3)],(e,t)=>t===2?9076836:i3);for(let e of[-2.2,2.1])for(let t of[-1,1]){let n=(n,i)=>Array.from({length:10},(a,o)=>{let s=o/10*Math.PI*2;return r(e+Math.cos(s)*i,.85+Math.sin(s)*i,t*n)});i.loft([n(1.4,.7),n(1.5,.85),n(2,.85),n(2.1,.65)],i3)}for(let r of[-1,1])e.glow.loft([a(3.1,.2,1.25,1.5),a(3.3,.2,1.25,1.5)].map(e=>e.map(e=>[e[0]-r*n*.8,e[1],e[2]+r*t*.8])),l3)}(e)}(e),e.guard(-17,44),e.guard(51.5,-17);let t=e.solid.build(),n=t.getAttribute(`position`),r=t.getAttribute(`color`);for(let e=0;e<n.count;e+=1){let t=.62+.38*Math.min(1,Math.max(0,n.getY(e)/5));r.setXYZ(e,r.getX(e)*t,r.getY(e)*t,r.getZ(e)*t)}return{solid:t,glow:e.glow.build(),dishes:m3.map(([,,,e])=>function(e){let t=new q(E4),n=(t,n)=>Array.from({length:12},(r,i)=>{let a=i/12*Math.PI*2;return[Math.cos(a)*e*n,Math.sin(a)*e*n,t*e]});t.loft([n(-.12,.06),n(-.04,.55),n(.22,1),n(.28,1),n(.04,.55),n(-.04,.05)],e=>e<2?t3:e===2?n3:s3,{shade:.12});for(let n=0;n<3;n+=1){let r=n*2.094+.5;t.bar([[Math.cos(r)*e*.7,Math.sin(r)*e*.7,e*.1],[0,0,e*.75]],e*.025,r3,{sides:3})}t.bar([[0,0,e*.68],[0,0,e*.84]],e*.07,i3);let r=new dr().makeRotationX(-.55),i=t.build().applyMatrix4(r).translate(0,e*.75,0),a=new q(E4);a.bar([[0,-e*.12,0],[0,e*.7,0]],e*.16,r3,{sides:6});let o=a.build(),s=new go;for(let e of[`position`,`color`,`normal`])s.setAttribute(e,new ro([...i.getAttribute(e).array,...o.getAttribute(e).array],3));return s}(e))}}(),this.group.add(new I(h3.solid,g3),new I(h3.glow,_3)),m3.forEach(([e,t,n],r)=>{let i=new I(h3.dishes[r],g3);i.position.set(e,t,n),i.rotation.y=r*1.3+.4,this.spinning.push(i),this.group.add(i)});let e=new I(function(e){let t=new q(E4),n=gv;for(let{x:r,z:i,size:a,seed:o}of hv){let s=(e,t,s)=>J(r,i,e*a,a*t,7,n(o)*6).map(([e,t,a],c)=>{let l=.75+n(o*9+c+s*31)*.5;return[r+(e-r)*l,t,i+(a-i)*l]});t.loft([s(-.3,1.1,0),s(.25,1.15,1),s(.75,.8,2),s(1.05,.35,3)],e,{shade:.3})}return t.build()}(y3[this.base.body.id]),g3);this.near.push(e,new I(this.makeShadow(h3.solid),v3)),this.near[1].renderOrder=1,this.group.add(...this.near)}update(e,t){let n=B(this.base.pos,e),r=U(n);if(this.group.visible=r<b3,this.group.visible){this.made||this.make(),this.group.position.set(n.x,n.y,n.z);for(let e of this.near)e.visible=r<5e3;this.spinning.forEach((e,n)=>{e.rotation.y=n*1.3+.4+t*m3[n][4]})}}makeShadow(e){let t=this.base,n=x0(t.body),[r,i,a]=[H(n,t.right),H(n,t.dir),H(n,t.front)],o=e.getAttribute(`position`),s=new Float32Array(o.count*3);for(let e=0;e<o.count;e+=1){let t=Math.max(0,o.getY(e));s.set([o.getX(e)-r/i*t,.1,o.getZ(e)-a/i*t],e*3)}let c=new go;return c.setAttribute(`position`,new eo(s,3)),c}},S3=[1,.8,.65],C3=3e3,w3=6e4,T3=3,E3=.92,e6=class{step=0;gaps=[];sum=0;before=0;wait=0;fails=0;get scale(){return S3[this.step]}reset(){Object.assign(this,{step:0,gaps:[],sum:0,before:0,wait:0,fails:0})}frame(e,t){if(e<=0||e>500||(this.wait-=e,this.gaps.push(e),this.sum+=e,this.sum<C3||this.gaps.length<8))return!1;let n=this.gaps.sort((e,t)=>e-t)[this.gaps.length>>1];if(this.gaps=[],this.sum=0,this.before>0){let e=n<=this.before*E3;if(this.before=0,!e)return--this.step,this.fails+=1,this.wait=w3,!0}return n<=t||this.wait>0||this.fails>=T3||this.step>=S3.length-1?!1:(this.before=n,this.step+=1,!0)}},t6=class{workers;waiting=new Map;arrived=[];wishes=[];next=0;constructor(){let e=Math.max(1,Math.min(3,(navigator.hardwareConcurrency||4)-2));this.workers=Array.from({length:e},()=>{let e={worker:new Worker(new URL(new URL(`chunk-worker-BxxuWnRh.js`,import.meta.url).href,``+import.meta.url),{type:`module`}),busy:0};return e.worker.onmessage=({data:t})=>{--e.busy;let n=this.waiting.get(t.job);this.waiting.delete(t.job),this.arrived.push(()=>n(t))},e})}get pending(){return this.waiting.size+this.arrived.length+this.wishes.length}ask(e){this.wishes.push(e)}begin(){this.wishes=[];for(let e of this.arrived.splice(0,5))e()}end(){let e=this.workers.reduce((e,t)=>e+Math.max(0,2-t.busy),0);if(e!==0){this.wishes.sort((e,t)=>t.urgency-e.urgency);for(let t of this.wishes.splice(0,e)){let e=this.workers.reduce((e,t)=>t.busy<e.busy?t:e);e.busy+=1;let n=this.next++;this.waiting.set(n,t.done),t.start(),e.worker.postMessage({job:n,body:t.body,id:t.id})}}}},n6=2.4,r6=6,i6=4,a6=600,o6=new eo(function(){let e=[];for(let t=0;t<40;t+=1)for(let n=0;n<40;n+=1){let r=t*41+n;e.push(r,r+1,r+41,r+1,r+41+1,r+41)}for(let t=0;t<4;t+=1)for(let n=0;n<40;n+=1){let r=i2(t,n),i=i2(t,n+1),a=1681+t*41+n;e.push(r,a,i,i,a,a+1)}return Uint16Array.from(e)}(),1),s6=new r({vertexColors:!0}),c6={uTime:{value:0},uSea:{value:new F},uSunDir:{value:new F(1,0,0)},uStir:{value:new or(0,0,0,0)}};s6.onBeforeCompile=e=>{Object.assign(e.uniforms,c6),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
varying vec3 vSoil;
varying vec3 vRel;
varying float vFar;`).replace(`#include <project_vertex>`,`#include <project_vertex>
vSoil = position;
vRel = (modelMatrix * vec4(position, 1.0)).xyz;
vFar = -mvPosition.z;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
varying vec3 vSoil;
varying vec3 vRel;
varying float vFar;
uniform float uTime;
uniform vec3 uSea;
uniform vec3 uSunDir;
uniform vec4 uStir;
float vSeaness;
float seaFoam;
vec3 seaNormal;
float soilHash(vec3 p) { p = fract(p * vec3(0.1031, 0.1030, 0.0973)); p += dot(p, p.yxz + 33.33); return fract((p.x + p.y) * p.z); }
float soil(vec3 p) {
  vec3 i = floor(p), f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(mix(mix(soilHash(i), soilHash(i + vec3(1,0,0)), f.x), mix(soilHash(i + vec3(0,1,0)), soilHash(i + vec3(1,1,0)), f.x), f.y),
    mix(mix(soilHash(i + vec3(0,0,1)), soilHash(i + vec3(1,0,1)), f.x), mix(soilHash(i + vec3(0,1,1)), soilHash(i + vec3(1,1,1)), f.x), f.y), f.z);
}`).replace(`#include <color_fragment>`,`#include <color_fragment>
// A cor diz o que é água: só ela tem muito mais azul que vermelho.
vSeaness = smoothstep(3.0, 6.0, vColor.b / max(vColor.r, 0.002));
seaFoam = 0.0;
seaNormal = vec3(0.0);
if (vSeaness > 0.01 && vFar < 6000.0) {
  vec3 p = vRel + uSea;
  float near = 1.0 - smoothstep(500.0, 6000.0, vFar);
  float fine = 1.0 - smoothstep(60.0, 500.0, vFar);
  seaNormal += vec3(0.8, 0.1, 0.6) * cos(dot(p, vec3(0.050, 0.010, 0.040)) + uTime * 1.1) * 0.07 * near;
  seaNormal += vec3(-0.3, 0.9, 0.2) * cos(dot(p, vec3(-0.030, 0.070, 0.013)) + uTime * 0.8) * 0.07 * near;
  float chop = soil(p * 0.32 + vec3(uTime * 0.5, 0.0, uTime * 0.35));
  float chop2 = soil(p * 0.32 - vec3(17.0 - uTime * 0.4, uTime * 0.5, 9.0));
  seaNormal += (vec3(chop, chop2, chop + chop2 - 0.5) - 0.5) * 0.34 * fine;
  if (uStir.w > 0.01) {
    // Anéis que correm para fora de onde a nave mexe na água, e espuma.
    vec3 away = vRel - uStir.xyz;
    float d = length(away);
    float power = uStir.w * exp(-d * 0.028);
    seaNormal += away / max(d, 0.5) * sin(d * 0.75 - uTime * 7.0) * 0.3 * power * smoothstep(2.0, 9.0, d);
    float patchy = soil(p * 0.7 + uTime * 0.5) * 0.55 + soil(p * 2.3 - uTime * 0.7) * 0.45;
    seaFoam = clamp(uStir.w * 1.25 * exp(-max(0.0, d - 9.0) * 0.09) * smoothstep(0.42, 0.85, patchy + 0.12 * sin(d * 0.75 - uTime * 7.0)), 0.0, 0.8) * smoothstep(0.05, 0.6, uStir.w);
  }
  diffuseColor.rgb = mix(diffuseColor.rgb * (1.0 + (chop - 0.5) * 0.5 * fine), vec3(0.75, 0.85, 0.9), seaFoam);
}
if (vFar < 900.0 && vSeaness < 0.99) {
  float grain = (soil(vSoil * 0.16) - 0.5) * 0.5 + (soil(vSoil * 1.1) - 0.5) * 0.45 * (1.0 - smoothstep(60.0, 260.0, vFar));
  diffuseColor.rgb *= 1.0 + grain * (1.0 - smoothstep(300.0, 900.0, vFar)) * (1.0 - vSeaness);
}`).replace(`#include <normal_fragment_maps>`,`#include <normal_fragment_maps>
if (vSeaness > 0.01) normal = normalize(normal + (viewMatrix * vec4(seaNormal * vSeaness, 0.0)).xyz);`).replace(`#include <opaque_fragment>`,`if (vSeaness > 0.01) {
  // Reflexo do Sol.
  vec3 sunView = (viewMatrix * vec4(uSunDir, 0.0)).xyz;
  float glint = pow(max(0.0, dot(reflect(-sunView, normal), normalize(vViewPosition))), 48.0);
  outgoingLight += vec3(1.0, 0.92, 0.78) * glint * 0.55 * vSeaness * (1.0 - seaFoam) * smoothstep(0.0, 0.15, dot(normal, sunView));
}
#include <opaque_fragment>`)};var l6=class{body;pool;group=new fi;roots;maxLevel;frame=0;day=0;shown=[];air=null;constructor(e,t){var n,r;this.body=e,this.pool=t,this.maxLevel=a2(e.radius),this.roots=Array.from({length:6},(e,t)=>this.node({face:t,level:0,ix:0,iy:0})),e.air&&(this.air=(n=1+e.air.height,r=new I(new Su(e.radius*n*1.003,96,64),new rd({side:1,transparent:!0,depthWrite:!1,uniforms:{uCam:{value:new F},uSun:{value:new F},uColor:{value:new yi(e.air.color)},uDay:{value:0},uTop:{value:n},uRadius:{value:e.radius}},vertexShader:`
#include <common>
#include <logdepthbuf_pars_vertex>
uniform vec3 uCam;
uniform float uRadius;
varying vec3 vDir;
void main() {
  vDir = position / uRadius - uCam;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  #include <logdepthbuf_vertex>
}`,fragmentShader:`
#include <common>
#include <logdepthbuf_pars_fragment>
uniform vec3 uCam;
uniform vec3 uSun;
uniform vec3 uColor;
uniform float uTop;
uniform float uDay;
varying vec3 vDir;
void main() {
  #include <logdepthbuf_fragment>
  vec3 d = normalize(vDir);
  float b = dot(uCam, d);
  vec3 q = uCam - d * b;
  float s = uTop * uTop - dot(q, q);
  if (s <= 0.0 && uDay < 0.01) discard;
  s = sqrt(max(s, 0.0));
  float t1 = max(0.0, -b - s);
  float t2 = -b + s;
  vec3 low = uCam + d * clamp(-b, t1, t2);
  float h = max(0.0, length(low) - 1.0) / (uTop - 1.0);
  float a = (t2 - t1) / (2.0 * sqrt(uTop * uTop - 1.0)) * exp(-3.5 * h) * (1.0 - smoothstep(0.75, 1.0, h));
  float light = smoothstep(-0.18, 0.3, dot(normalize(low), uSun));
  a = clamp(a * 1.5, 0.0, 1.0) * light;
  vec3 halo = uColor * (0.7 + 0.5 * light);
  // Céu de dia: claro no horizonte, mais fundo no alto, com o Sol e o brilho em volta dele.
  float rise = max(0.0, dot(d, normalize(uCam)));
  float toSun = max(0.0, dot(d, uSun));
  vec3 sky = mix(mix(uColor, vec3(1.0), 0.25), uColor * uColor * 0.95, pow(rise, 0.4));
  sky += vec3(1.0, 0.9, 0.7) * (0.35 * pow(toSun, 24.0) + 0.8 * pow(toSun, 600.0) + 12.0 * smoothstep(0.99985, 0.99994, toSun));
  gl_FragColor = vec4(mix(halo, sky, uDay), mix(a, 0.96, uDay));
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`})),r.renderOrder=2,r),this.group.add(this.air))}node(e){let t=r2(this.body.radius,e.level);return{id:e,center:function(e){let t=2**e.level;return n2(e.face,(e.ix+.5)/t,(e.iy+.5)/t)}(e),size:t,spread:t*.75/this.body.radius,mesh:null,asked:!1,dead:!1,children:null,used:0}}update(e){this.frame+=1;for(let e of this.shown)e.visible=!1;this.shown=[];let{pos:t,radius:n,relief:r}=this.body,i=e.x-t.x,a=e.y-t.y,o=e.z-t.z,s=Math.hypot(i,a,o),c=Math.acos(Math.min(1,n/s))+Math.acos(n/(n+r));for(let e of this.roots)this.visit(e,i,a,o,s,c);this.day=0;let l=x0(this.body);if(this.air){let e=Math.min(1,Math.max(0,(s/n-1)/this.body.air.height)),t=(e,t,n)=>{let r=Math.min(1,Math.max(0,(n-e)/(t-e)));return r*r*(3-2*r)},r=(i*l.x+a*l.y+o*l.z)/s;this.day=(1-t(.25,.8,e))*t(-.12,.22,r),this.air.material.uniforms.uDay.value=this.day;let c=s<n*60;if(this.air.visible=c,c){this.air.position.set(-i,-a,-o);let e=this.air.material.uniforms;e.uCam.value.set(i/n,a/n,o/n),e.uSun.value.set(l.x,l.y,l.z)}}return this.shown.length}visit(e,t,n,r,i,a){let{radius:o}=this.body,s=e.center,c=(t*s[0]+n*s[1]+r*s[2])/i;if(e.mesh&&Math.acos(Math.max(-1,Math.min(1,c)))-e.spread>a)return;let l=Math.max(1,Math.hypot(t-s[0]*o,n-s[1]*o,r-s[2]*o)-e.size*.4);if(!e.mesh){this.ask(e,e.size/l+10);return}if(e.used=this.frame,e.id.level<this.maxLevel&&l<e.size*(e.id.level<i6?r6:n6)){if(!e.children){let{face:t,level:n,ix:r,iy:i}=e.id;e.children=[0,1,2,3].map(e=>this.node({face:t,level:n+1,ix:r*2+(e&1),iy:i*2+(e>>1)}))}let o=!0;for(let t of e.children)t.used=this.frame,t.mesh||(o=!1,this.ask(t,e.size/l));if(o){for(let o of e.children)this.visit(o,t,n,r,i,a);return}}else e.children&&e.children.every(e=>this.frame-e.used>a6)&&(e.children.forEach(e=>this.drop(e)),e.children=null);let u=e.mesh;u.visible=!0,u.position.set(s[0]*o-t,s[1]*o-n,s[2]*o-r),u.updateMatrix(),this.shown.push(u)}ask(e,t){e.asked||this.pool.ask({body:this.body.id,id:e.id,urgency:t,start:()=>{e.asked=!0},done:t=>{if(e.dead)return;let n=new go;n.setAttribute(`position`,new eo(t.positions,3)),n.setAttribute(`normal`,new eo(t.normals,3)),n.setAttribute(`color`,new eo(t.colors,3)),n.setIndex(o6),n.computeBoundingSphere(),e.mesh=new I(n,s6),e.mesh.matrixAutoUpdate=!1,e.mesh.visible=!1,this.group.add(e.mesh)}})}drop(e){e.dead=!0,e.children?.forEach(e=>this.drop(e)),e.mesh&&(this.group.remove(e.mesh),e.mesh.geometry.setIndex(null),e.mesh.geometry.dispose())}},u6=[[.001,-14],[2.5,-13.8],[5,-13.1],[7.5,-11.8],[9.8,-9.6],[11.6,-6.4],[12.6,-2],[12.8,4],[12.2,11],[10.6,20],[8.2,31],[5.5,44]],d6=new F(0,0,-1),f6=class{group=new fi;heat={value:0};time={value:0};way=new F;constructor(){let e=new yu(u6.map(([e,t])=>new P(e,t)),48).rotateX(Math.PI/2),t=new rd({side:2,transparent:!0,depthWrite:!1,blending:2,uniforms:{uHeat:this.heat,uTime:this.time},vertexShader:`
#include <common>
#include <logdepthbuf_pars_vertex>
varying vec3 vAt;
varying vec3 vN;
varying vec3 vV;
void main() {
  vAt = position;
  vN = normalMatrix * normal;
  vec4 mv = modelViewMatrix * vec4(position, 1.0);
  vV = -mv.xyz;
  gl_Position = projectionMatrix * mv;
  #include <logdepthbuf_vertex>
}`,fragmentShader:`
#include <common>
#include <logdepthbuf_pars_fragment>
uniform float uHeat;
uniform float uTime;
varying vec3 vAt;
varying vec3 vN;
varying vec3 vV;
float hash(vec3 p) { p = fract(p * vec3(0.1031, 0.1030, 0.0973)); p += dot(p, p.yxz + 33.33); return fract((p.x + p.y) * p.z); }
float noise(vec3 p) {
  vec3 i = floor(p), f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(mix(mix(hash(i), hash(i + vec3(1,0,0)), f.x), mix(hash(i + vec3(0,1,0)), hash(i + vec3(1,1,0)), f.x), f.y),
    mix(mix(hash(i + vec3(0,0,1)), hash(i + vec3(1,0,1)), f.x), mix(hash(i + vec3(0,1,1)), hash(i + vec3(1,1,1)), f.x), f.y), f.z);
}
void main() {
  #include <logdepthbuf_fragment>
  float t = clamp((vAt.z + 14.0) / 58.0, 0.0, 1.0);
  vec2 round = normalize(vAt.xy + 1e-4);
  // Línguas compridas que correm para trás.
  float a = noise(vec3(round * 4.0, vAt.z * 0.07 - uTime * 7.0 + 500.0));
  float b = noise(vec3(round * 11.0, vAt.z * 0.12 - uTime * 11.0 + 900.0));
  float streak = smoothstep(0.35, 0.95, a * 0.6 + b * 0.55);
  float rim = 1.0 - abs(dot(normalize(vN), normalize(vV)));
  // A borda da casca se desfaz, sem contorno duro.
  float soft = rim * rim * (1.0 - smoothstep(0.7, 1.0, rim));
  float front = exp(-t * 7.0);
  float tail = 1.0 - smoothstep(0.35 + 0.35 * uHeat, 0.65 + 0.35 * uHeat, t);
  float glow = (front * (0.05 + 1.1 * soft) + streak * (0.05 + 0.75 * soft)) * tail * (0.35 + 0.65 * smoothstep(0.0, 0.08, t));
  vec3 hot = mix(vec3(1.0, 0.22, 0.05), vec3(1.0, 0.55, 0.22), front * uHeat + streak * 0.3);
  vec3 color = mix(hot, vec3(0.75, 0.16, 0.5), smoothstep(0.3, 0.8, t) * 0.7);
  gl_FragColor = vec4(color * glow * uHeat * 1.3, 1.0);
  #include <colorspace_fragment>
}`});this.group.add(new I(e,t)),this.group.renderOrder=5,this.group.children[0].renderOrder=5,this.group.visible=!1}update(e,t,n,r){this.group.visible=e>.02,this.group.visible&&(this.heat.value=e,this.time.value=r%40,this.group.position.copy(n),this.group.quaternion.setFromUnitVectors(d6,this.way.set(t.x,t.y,t.z).normalize()))}},p6=null,m6={head:0xfff0d0,red:0xff3a2a,green:3538800,white:0xffffff,amber:0xffa63c},h6=class{list=[];add(e,t,n,r,i,a=0){let o=new ms(new es({map:function(){if(p6)return p6;let e=document.createElement(`canvas`);e.width=e.height=64;let t=e.getContext(`2d`),n=t.createRadialGradient(32,32,0,32,32,32);return n.addColorStop(0,`rgba(255,255,255,1)`),n.addColorStop(.14,`rgba(255,255,255,0.75)`),n.addColorStop(.4,`rgba(255,255,255,0.16)`),n.addColorStop(1,`rgba(255,255,255,0)`),t.fillStyle=n,t.fillRect(0,0,64,64),p6=new cl(e)}(),color:n,transparent:!0,blending:2,depthWrite:!1,toneMapped:!1}));o.position.copy(t),o.scale.setScalar(r),o.renderOrder=4,e.add(o),this.list.push({sprite:o,kind:i,phase:a})}update(e,t,n){for(let r of this.list){let i=r.kind===`head`?e:r.kind===`nav`||(n+r.phase)%1.4<.09?t:0;r.sprite.visible=i>.01,r.sprite.material.opacity=i}}},g6=65535,_6=(e,t,n)=>v6(e,t,n).catch(()=>void 0);async function v6(e,t,n){let r=[...function(e){let t=new Map;return e.traverse(e=>{e instanceof I&&e.material instanceof ad&&!e.material.transparent&&!e.userData.own&&e.geometry.getAttribute(`color`)&&t.set(e.geometry,[...t.get(e.geometry)??[],e])}),t}(e)],[i,a]=await Promise.all([new cf().loadAsync(t),fetch(n).then(e=>e.ok?e.arrayBuffer():Promise.reject(Error(n)))]),o=new ar(i);o.colorSpace=gt,o.anisotropy=4,o.needsUpdate=!0;let s=new Uint32Array(a,0,1)[0],c=s%65536,l=s>=65536?1/new yi(170/255,0,0).convertSRGBToLinear().r:0,u=new Uint32Array(a,4,c),d=new Uint16Array(a,4+c*4),f=0;r.forEach(([e,t],n)=>{let i=u[n]??0,a=e.getAttribute(`color`);if(c===r.length&&i===a.count){let t=new Float32Array(i*2);for(let e=0;e<i;e+=1){let n=d[(f+e)*2];n!==g6&&(t[e*2]=n/g6,t[e*2+1]=d[(f+e)*2+1]/g6,l?a.setXYZ(e,a.getX(e)*l,a.getY(e)*l,a.getZ(e)*l):a.setXYZ(e,1,1,1))}a.needsUpdate=!0,e.setAttribute(`uv`,new eo(t,2))}f+=i;for(let e of t){let t=e.material;t.map!==o&&(t.map=o,t.needsUpdate=!0)}})}var y6=.0155,b6={along:230,height:590},x6=e=>new F(e[0]*y6,(b6.height-e[2])*y6,(e[1]-b6.along)*y6),S6=6315870,C6=7500143,w6=4539719,T6=2237223,E6=0xb98f4d,eb=6178368,tb=0xd19a2c,nb=5987424,rb=7331071,ib=[[58,[[13,567],[19,569],[24,576],[26,588],[23,602],[17,612]]],[82,[[16,548],[30,552],[46,561],[54,574],[44,606],[26,616]]],[115,[[18,530],[35,535],[57,551],[70,561],[52,606],[28,616]]],[150,[[20,512],[40,518],[62,543],[80,556],[56,604],[30,616]]],[176,[[22,499],[46,503],[66,536],[86,558],[62,604],[32,618]]],[215,[[22,494],[49,497],[68,535],[87,556],[64,604],[32,619]]],[262,[[22,491],[49,494],[66,535],[76,553],[58,602],[30,619]]],[292,[[22,492],[46,495],[61,528],[67,548],[52,590],[28,606]]],[316,[[22,514],[43,515],[54,519],[60,545],[47,574],[26,590]]],[322,[[22,533],[41,532],[46,514],[60,543],[47,571],[26,586]]],[380,[[22,533],[41,532],[46,514],[57,540],[44,562],[24,574]]],[424,[[22,533],[40,532],[45,514],[55,535],[40,550],[22,558]]],[428,[[22,517],[38,516],[45,515],[53,533],[40,547],[22,554]]],[436,[[20,520],[34,520],[42,521],[47,532],[37,540],[20,545]]]];function ab(e,t,n=.6){let r=0;for(;r<ib.length-2&&ib[r+1][0]<e;)r+=1;let i=e=>{let n=e[2][1]<e[1][1]?2:1;for(;n<4&&e[n+1][1]<t;)n+=1;let[r,i]=e[n],[a,o]=e[n+1];return r+(a-r)*Math.min(1,Math.max(0,(t-i)/(o-i)))},[a,o]=ib[r],[s,c]=ib[r+1],l=Math.min(1,Math.max(0,(e-a)/(s-a)));return[i(o)*(1-l)+i(c)*l+n,e,t]}var ob=(e,t,n=.5)=>Array.from({length:e},(r,i)=>[Math.cos((i+n)/e*Math.PI*2)*t,Math.sin((i+n)/e*Math.PI*2)*t]),sb={x:152,front:122,rear:334,tilt:.05},cb={root:[62,151,548.5],tip:[114,168,529]},lb={root:[44,391,553],tip:[84,407,570]},ub=[[64,408,551,13],[47,384,584,9]],db=[[203,507],[243,505],[250,517],[234,522],[224,531],[187,533]],fb=[[80,[[15,546],[25,549],[36,559],[20,566]]],[116,[[20,525.5],[33,529],[48,546],[20,560]]],[138,[[21,514],[37,518],[53,540],[20,552]]],[163,[[23,502],[40,506],[56,528],[20,540]]]],pb={front:[66,sb.front,558],rear:[64,sb.rear,550]};function mb(e){let t=e?cb.root:lb.root,n=new q(e=>new F((e[0]-t[0])*y6,(t[2]-e[2])*y6,(e[1]-t[1])*y6));return e?(n.plate([[60,128,554],[60,174,542],[110,178,528],[110,160,530]],[0,0,3],S6),n.plate([[109,160,529.5],[109,178,527.5],[120,180,524.5],[120,166,526]],[0,0,4],E6),n.bar([[62,164,544],[109,172,528]],.7,T6)):(n.plate([[42,370,556],[40,412,547],[86,420,568],[86,398,573]],[0,0,3],S6),n.plate([[85,398,572.5],[85,420,567.5],[91,421,570.5],[91,402,574.5]],[0,0,3.4],E6),n.bar([[44,401,549],[85,412,569]],.7,T6)),n.build()}function hb(e,t){let n=x6([e.tip[0],e.root[1],e.tip[2]]).sub(x6(e.root)).normalize();return t>0?n:new F(n.x,-n.y,-n.z)}function gb(e,t){let n=[],r=[];for(let[i,a,o]of[[20,34,.22],[15,28,.3],[9,22,.4]])for(let s=0;s<16;s+=1){let[c,l]=[s/16*Math.PI*2,(s+1)/16*Math.PI*2],u=(s,c)=>{let l=(c?i*.8:i)*y6;n.push(Math.cos(s)*l,c?-a*y6:0,Math.sin(s)*l),r.push(...e,c?0:o*t)};for(let[e,t]of[[c,!1],[l,!1],[l,!0],[c,!1],[l,!0],[c,!0]])u(e,t)}let i=new go;return i.setAttribute(`position`,new ro(n,3)),i.setAttribute(`color`,new ro(r,4)),i}var _b=new F(0,0,1),vb=class{group=new fi;seats=[[-30,154],[30,154],[-30,236],[30,236]].map(([e,t])=>x6([e,t,517]));walks=[[-13,13,112,250],[-46,46,191,207]].map(([e,t,n,r])=>[e*y6,t*y6,(n-b6.along)*y6,(r-b6.along)*y6]);stand=x6([0,0,518]).y;pace=1.3;glass=w4();lamps=new h6;shine(e,t,n){this.lamps.update(e,t,n)}pods=[];painted;vents=[];fins=[];glow=new xs({vertexColors:!0,toneMapped:!1});spin=new hn;tilt={drive:0,turn:0,brake:0};constructor(){for(let e of[-1,1])this.lamps.add(this.group,new F(.3*e,.2,-2.85),m6.head,.9,`head`),this.lamps.add(this.group,new F(.6*e,.75,3.3),m6.red,.5,`nav`);let e=new ad({vertexColors:!0,flatShading:!0,roughness:.62,metalness:.15,emissive:1907998}),t=e.clone();t.side=2,this.group.add(new I(function(){let e=new q(x6),t=(e,t)=>S4(t.map(([t,n])=>[t,e,n]));e.loft(ib.map(([e,n])=>t(e,n)),(e,t)=>{let n=C4(t,6);return(e===4||e===5)&&n===1||e>=1&&e<=3&&n<=1?-1:e>=9&&e<=10&&n<=1?n===1?w6:T6:n<=0?C6:n<=2?S6:n===3?5526354:w6},{caps:T6});let n=fb,r=n.map(([e,t])=>[t[2][0],e,t[2][1]]),i=[[46,82,561],[57,115,551],[62,150,543],[66,176,536]];for(let t=0;t<3;t+=1)e.sheet([[r[t],i[t],i[t+1]],[r[t],i[t+1],r[t+1]]],S6);e.loft([t(163,n[3][1].slice(0,3).concat([[60,540]])),t(176,[[22,499],[46,503],[66,536],[70,545]])],(e,t)=>C4(t,4)<=1?C6:-1,{caps:-1}),e.bar(n.map(([e,t])=>[t[1][0]+.1,e,t[1][1]-.2]),.7,3815995,{mirror:!0}),e.bar(n.map(([e,t])=>[t[2][0]+.6,e,t[2][1]]),1.6,eb,{mirror:!0}),e.bar([[57,163,528],[41,164,505],[23,164,501]],2.2,S6,{mirror:!0}),e.box([-13,60,561],[13,78,552],C6);let a=[[19,577],[29,564.5],[51,563.5],[61,575],[53,598],[30,596]],o=(e,t,n=.42)=>a.map(([r,i])=>[40+(r-40)*t,e+(r-19)*n,580+(i-580)*t]);e.loft([o(54,1),o(80,1.08),o(115,1.02,.2),o(158,.7,0)],(e,t)=>t<2?C6:t<4?S6:w6,{mirror:!0,caps:T6}),e.loft([o(49,.94),o(51,1.03),o(64,1.06),o(65,.95)],E6,{mirror:!0,shade:.35}),e.loft([o(48.2,.76),o(50,.76)],657932,{mirror:!0,shade:0});for(let t of[574,580,586])e.bar([[29,52,t],[52,61,t-1]],.9,nb,{mirror:!0});e.bar([[13,57,574],[15,49,580],[15,49,604]],2.6,S6,{mirror:!0}),e.box([-13,52,576],[13,58,600],T6),e.bar([ab(90,572,3),ab(104,560,3),ab(146,562,3),ab(166,578,3),ab(168,600,3)],4,S6,{mirror:!0});for(let t of[cb,lb])e.loft([-6,5].map(e=>ob(8,4.5).map(([n,r])=>[t.root[0]+e,t.root[1]+n,t.root[2]+r])),nb,{mirror:!0});let s=(t,n,r,i=.4)=>{e.bar(t.map(([e,t])=>ab(e,t,i)),n,r,{mirror:!0})};s([[262,498],[274,540],[252,580],[190,580],[180,560],[180,536],[202,503]],.6,T6);let c=[[176,503],[215,497],[262,494],[262,535],[215,535],[176,536]],l=[...c,...db],u=e=>e.map(([e,t])=>new P(e,t)),d=l.map(([e,t],n)=>n<6?[[46,49,49,66,68,66][n],e,t]:ab(e,t,0));e.sheet(hu.triangulateShape(u(c),[u(db)]).map(([e,t,n])=>[d[e],d[t],d[n]]),S6),s([...db,db[0]],1.3,T6,-1.6),s([...db,db[0]],1.5,E6,1);let f=(t,n,r=.1,i=1)=>{e.plate(t.map(([e,t])=>ab(e,t,r)),[i,0,0],n,!0)};f([[188,541],[228,537],[233,553],[188,553]],C6),f([[236,537],[264,541],[260,553],[238,553]],5526354),f([[190,562],[222,562],[219,576],[194,576]],5526354),f([[226,562],[257,562],[249,576],[223,576]],S6),f([[239,541],[259,541],[257,549],[240,549]],T6,.9,.5),s([[241,545],[256,544.5]],1.5,C6,2.6),s([[190,556.8],[258,555]],1.1,E6,.6);for(let e of[543,568])f([[179,e-3],[186,e-3],[186,e+3],[179,e+3]],nb,.3,2),s([[182.5,e-4],[182.5,e+4]],1.2,T6,2.4);for(let e of[229,234,239,244])s([[e+1.5,565],[e-1,573]],.8,T6,1.4);for(let[e,t]of[[191,543.5],[225,540.5],[191,551],[230,551],[193,564],[219,564],[253,564]])s([[e-.8,t],[e+.8,t]],.9,nb,1.3);for(let e of[198,204,210])f([[e,566],[e+3,566],[e+1,573],[e-2,573]],E6,1,.4);e.bar([ab(186,536,0),[80,182,531]],1.2,T6,{mirror:!0}),e.box([77,178,525],[86,184,533],S6,!0);let p=[[288,547],[300,555],[284,578],[272,580]];e.plate(p.map(([e,t])=>ab(e,t,0)),[1.6,0,0],T6,!0),s([...p,p[0]],1.6,E6,1.6);for(let e of[.25,.5,.75])s([[288-16*e,547+33*e],[300-16*e,555+23*e]],.9,nb,1.8);e.box([51,274,504],[64,298,521],S6,!0);for(let t of[507,514])e.box([54,270,t],[61,275,t+5],0xe0b060,!0);e.bar([ab(199,588,1),[76,199,604],[76,274,602],ab(274,586,1)],3,C6,{mirror:!0}),e.loft([t(166,[[14,498],[17,501]]),t(196,[[17,490],[20,497]]),t(290,[[17,486],[21,494]]),t(300,[[15,494],[18,502]])],C6,{caps:w6}),e.box([-41,258,486],[-30,276,494],nb),e.bar([[31,211,499],[31,211,490]],2,T6),e.box([23,203,481],[39,222,492],nb),e.loft([199,204].map((e,t)=>ob(8,5+t).map(([t,n])=>[31+t,e,486.5+n])),T6),e.loft([198.4,199.4].map(e=>ob(8,3.4).map(([t,n])=>[31+t,e,486.5+n])),0xcfe6ee,{shade:0}),e.bar([[20,279,487],[20,279,456]],.6,T6),e.bar([[13,285,487],[13,285,474]],.6,T6),e.bar([[42,314,513],[40,328,497],[40,408,495],[44,423,513]],2,S6,{mirror:!0}),e.bar([[23,318,531],[24,330,498],[24,406,496],[24,420,531]],1.5,S6,{mirror:!0});for(let t of[328,360,408])e.bar([[-40,t,496],[40,t,496]],1.8,S6);for(let t of[359,398])e.bar([[40,t,496],[45,t,515]],1.8,S6,{mirror:!0});let m=(e,t)=>[[-9,-10],[-5,-14],[5,-14],[9,-10],[9,10],[5,14],[-5,14],[-9,10]].map(([n,r])=>[66+n*t,e,529+r*t]);e.loft([m(326,.85),m(330,1),m(384,1),m(388,.85)],(e,t)=>t<3?C6:S6,{mirror:!0});for(let t of[340,371])e.loft([m(t,1.08),m(t+6,1.08)],nb,{mirror:!0});e.plate([ab(408,516,0),ab(422,516,0),ab(422,536,0),ab(408,538,0)],[1.4,0,0],E6,!0);let h=(e,t)=>ob(6,13*t,0).map(([t,n])=>[38+t,e,523+n*.95]);e.loft([h(420,1),h(436,1),h(441,.82)],S6,{mirror:!0,caps:w6});for(let t of[518,523,528])e.box([32,440,t],[44,441.8,t+2],T6,!0);for(let[t,n,r,i]of ub){let a=(e,n)=>ob(6,i*n).map(([n,i])=>[t+n,e,r+i]);e.loft([a(n-58,.7),a(n-34,1.15),a(n-3,1.1),a(n,.9)],(e,t)=>t<3?w6:S6,{mirror:!0}),e.loft([a(n-1,.72),a(n+.6,.72)],657932,{mirror:!0,shade:0});for(let a of[-.36,0,.36])e.box([t-i*.55,n,r+i*a-.7],[t+i*.55,n+1.8,r+i*a+.7],nb,!0)}return e.box([-30,212,604],[30,276,620],T6),e.plate([[-22,437,524],[22,437,524],[18,437,541],[-18,437,541]],[0,1,0],T6),e.build()}(),t));let n=function(){let e=new q(e=>new F(e[0]*y6,-e[2]*y6,e[1]*y6)),t=(e,t,n,r,i)=>[[n,-t],[r,-t],[r,t],[n,t]].map(([t,n])=>[Math.cos(e+n)*t,Math.sin(e+n)*t,i]);for(let n=0;n<18;n+=1){let r=n/18*Math.PI*2;e.loft([t(r,.09,14,19,-24.8),t(r,.09,14,19,-23.5)],rb,{shade:0})}for(let n=0;n<12;n+=1){let r=n/12*Math.PI*2;e.loft([t(r,.13,30,33.4,15.5),t(r,.13,29,32.4,18.5)],rb,{shade:0})}return e.loft([ob(12,21).map(([e,t])=>[e,t,23.4]),ob(12,20).map(([e,t])=>[e,t,24.8])],0xc4f4ff,{shade:0}),e.build()}(),r=gb([.16,.68,1],1),i=gb([.85,.88,.92],.3),a=new xs({vertexColors:!0,transparent:!0,depthWrite:!1,side:2,toneMapped:!1}),o=new Map([sb.front,sb.rear].map(e=>{let t=function(e){let t=e?pb.front:pb.rear,n=new q(e=>new F((e[0]-t[0])*y6,(t[2]-e[2])*y6,(e[1]-t[1])*y6)),r=(e,t,n,r,i)=>{let a=(r+i)/2;return[[e,t,a],[e,t+(n-t)*.25,r],[e,t+(n-t)*.75,r],[e,n,a],[e,t+(n-t)*.75,i],[e,t+(n-t)*.25,i]]};return n.loft(e?[r(58,98,186,556,592),r(88,108,164,566,592),r(122,112,134,574,594)]:[r(46,284,366,546,586),r(82,304,360,560,588),r(122,323,345,574,594)],(e,t)=>t<3?S6:w6),n.loft([112,124].map(e=>ob(8,12).map(([n,r])=>[e,t[1]+n,584+r])),T6),n.build()}(e===sb.front);return[e,{right:t,left:T4(t)}]})),s=new Map([1,-1].map(e=>[e,function(e){let t=new q(t=>new F(t[0]*e*y6,-t[2]*y6,t[1]*y6)),n=(e,t,n=12)=>ob(n,t).map(([t,n])=>[t,n,e]);t.loft([n(-24,22),n(-20,29),n(-8,36),n(6,36),n(18,32),n(24,25)],(e,t)=>e<1?nb:e<2?C6:e===2?t%2?S6:6973799:w6,{caps:T6}),t.loft([n(-23,11),n(-27,9)],nb);for(let[e,n]of[[0,1],[0,-1],[1,0]]){let r=(t,r,i)=>e?[r,t,i]:[t,n*r,i];t.loft([[r(-13,28,-20),r(13,28,-20),r(13,34,-20),r(-13,34,-20)],[r(-14,34,-8),r(14,34,-8),r(14,38.5,-8),r(-14,38.5,-8)],[r(-9,34,12),r(9,34,12),r(9,37.5,12),r(-9,37.5,12)]],C6),t.bar([r(-7,38,-12),r(-7,40,-12),r(7,40,-12),r(7,38,-12)],.9,T6)}return t.plate([[34,-15,-12],[34,15,-12],[54,9,9],[54,-9,9]],[0,0,3],S6),t.build()}(e)]));for(let[t,i]of[[1,sb.front],[-1,sb.front],[1,sb.rear],[-1,sb.rear]]){let c=new fi,l=i===sb.front?pb.front:pb.rear,u=new fi;u.position.copy(x6([l[0]*t,l[1],l[2]]));let d=o.get(i);u.add(new I(t>0?d.right:d.left,e),c),c.position.copy(x6([sb.x*t,i,597])).sub(u.position);let f=new I(r,a);f.position.y=-24*y6,f.renderOrder=3,c.add(new I(s.get(t),e),new I(n,this.glow),f),this.group.add(u),this.pods.push({turn:c,jet:f,arm:u})}for(let[e,t,n,r]of ub)for(let o of[1,-1]){let s=new I(i,a);s.position.copy(x6([e*o,t+1,n])),s.rotation.x=-Math.PI/2,s.scale.setScalar(r*.7/20),s.renderOrder=3,this.vents.push(s),this.group.add(s)}for(let t of[!0,!1]){let n=t?cb:lb,r=mb(t),i=T4(r);for(let a of[1,-1]){let o=new I(a>0?r:i,e);o.position.copy(x6([n.root[0]*a,n.root[1],n.root[2]])),this.fins.push({mesh:o,axis:hb(n,a),x:a,front:t}),this.group.add(o)}}let c=function(){let e=(e,t)=>S4(t.map(([t,n])=>[t,e,n])),t=new q(x6),n=[[20,500],[43,503],[63,537],[70,558],[56,582],[24,584]];t.loft([e(168,[[20,507],[40,510],[60,539],[68,558],[54,582],[24,584]]),e(180,n),e(261,n)],(e,t)=>{let n=C4(t,6);return n===1?-1:n<=0?5591370:n===5?2828842:4867648},{caps:-1}),t.loft([e(260,n),e(262,n)],3815219);let r=new q(x6);r.plate([[-18,98,584],[18,98,584],[18,168,584],[50,168,584],[50,261,584],[-50,261,584],[-50,168,584],[-18,168,584]],[0,0,1.5],3486255),r.plate([[17,98,562],[46,98,562],[50,112,562],[57,170,562],[17,170,562]],[0,0,1.5],4538684,!0),r.box([17,98,562],[18.2,170,584],3815219,!0),r.plate([[17,170,562],[57,170,562],[50,170,584],[17,170,584]],[0,1.2,0],3815219,!0),r.box([55,168,542],[68,188,584],4867648,!0),r.box([-18,97,560],[18,98.5,585],2894634),r.plate([[49,112,551],[54,138,543],[56,170,541],[56,170,562],[49,112,562]],[1,0,0],4867648,!0),r.plate([[49,112,551],[54,138,543],[56,170,541],[69,170,541],[62,150,543],[57,116,551]],[0,0,1],5591370,!0);let i=(e,t,n)=>{let i=Math.sign(e);r.box([e-9,t+4,564],[e+9,t+30,n],3354669),r.plate([[e-13,t,556],[e+13,t,556],[e+13,t+32,560],[e-13,t+32,560]],[0,0,8],8014380),r.loft([[[e-13,t+28,560],[e+13,t+28,560],[e+13,t+38,562],[e-13,t+38,562]],[[e-14,t+36,532],[e+14,t+36,532],[e+14,t+44,532],[e-14,t+44,532]],[[e-9,t+39,520],[e+9,t+39,520],[e+9,t+45,520],[e-9,t+45,520]]],9066035);for(let n of[-3.5,3.5])r.bar([[e+n,t+42,521],[e+n,t+42,514]],.7,nb);r.loft([[[e-7,t+39,516],[e+7,t+39,516],[e+7,t+45,516],[e-7,t+45,516]],[[e-6,t+40,508],[e+6,t+40,508],[e+6,t+45,508],[e-6,t+45,508]]],6174752),r.bar([[e+i*9,t+38,521],[e+i*8,t+34.5,533],[e-i*8,t+27,557]],.8,E6),r.box([e+i*14,t+12,545],[e+i*17,t+36,548],3354669)};for(let e of[-1,1])i(e*30,128,563),i(e*30,210,584);r.plate([[-33,84,559],[33,84,559],[40,100,550],[-40,100,550]],[0,0,1.5],2894634),r.loft([[[-40,98,550],[40,98,550],[44,98,562],[-44,98,562]],[[-40,105,551],[40,105,551],[44,103,562],[-44,103,562]]],3815735);for(let e of[-30,30])r.bar([[e,104,556],[e,117,549]],1,nb),r.bar([[e-7,118,542],[e-7,118,548.5],[e+7,118,548.5],[e+7,118,542]],1.2,T6);let a=new q(x6);for(let e of[-30,30])a.box([e-10,104.6,552.5],[e+10,105.4,559],5818600);return a.box([-8,104.6,552.5],[8,105.4,559],0xe0a040),a.box([-16,206,500.8],[16,214,502],0xffe2b0),{lining:t.build(),seats:r.build(),lights:a.build()}}(),l={vertexColors:!0,flatShading:!0,roughness:.8,emissive:2760727},u=new I(function(){let e=new q(x6);return e.sheet(hu.triangulateShape(db.map(([e,t])=>new P(e,t)),[]).map(e=>e.map(e=>ab(...db[e],0))),tb,0),e.loft(fb.map(([e,t])=>S4(t.map(([t,n])=>[t,e,n]))),(e,t)=>C4(t,4)<=1?tb:-1,{shade:.5,caps:-1}),e.sheet([[ab(214,506.8,.3),ab(222,506.3,.3),ab(206,531,.3)],[ab(206,531,.3),ab(222,506.3,.3),ab(212,530.5,.3)]],0xffffff,0),e.build()}(),this.glass);u.renderOrder=3,this.group.add(new I(c.lining,new ad({...l,side:1})),new I(c.seats,new ad(l)),new I(c.lights,this.glow),u),this.painted=_6(this.group,new URL(new URL(`picape-vww4nBbH.webp`,import.meta.url).href,``+import.meta.url).href,new URL(new URL(`picape-c7e7_xvp.bin`,import.meta.url).href,``+import.meta.url).href)}update(e,t,n){let r=1-Math.exp(-n*7);this.tilt.drive+=(e.drive-this.tilt.drive)*r,this.tilt.turn+=(e.turn-this.tilt.turn)*r,this.tilt.brake+=(Number(e.brake)-this.tilt.brake)*r;let i=e.fold??0,a=i*i*(3-2*i),o=Math.min(1,e.speed/60)*.025;for(let e of this.fins){let n=e.front?1:-1,r=.5*e.x*this.tilt.turn+n*(.2*Math.max(0,this.tilt.drive)*(1-this.tilt.brake)-.7*this.tilt.brake)+o*Math.sin(t*31+e.x*2+n);e.mesh.quaternion.setFromAxisAngle(e.axis,Math.max(-.8,Math.min(.8,r))*(1-a)),e.front&&e.mesh.quaternion.premultiply(this.spin.setFromAxisAngle(_b,e.x*1.1*a))}this.pods.forEach((n,r)=>{let i=r%2?-1:1;n.arm.rotation.z=i*1.57*a,n.jet.visible=a<.95,n.turn.rotation.x=-.2*this.tilt.drive-.16*this.tilt.turn*i,n.turn.rotation.z=sb.tilt*i,n.jet.scale.set(1,(1-a)*(e.flying?1.6:1)*(1+.06*Math.sin(t*23+r*2)),1)}),this.vents.forEach((n,r)=>{n.scale.y=n.scale.x*(.5+e.burn*2.2)*(1+.08*Math.sin(t*19+r))})}},Y={ride:1.6,rise:.012,riseMax:.8,air:1.4,least:.8,belly:.5,foldTime:1.6,pods:{x:2.36,front:-1.9,rear:1.4},accel:14,boost:26,brake:24,max:45,fast:80,back:14,turn:1.7,grip:3,slide:1.3,board:42,stage:9,steep:.45};function yb(e,t,n){if(m2(e,t))return e.radius+h2(B(t,e.pos),n).height;let r=W(B(t,e.pos)),i=c2(e,r),a=lv(e,r);return a>0&&U(B(t,e.pos))<i-.6?i-a:i}function bb(e,t,n,r){let{x:i,front:a,rear:o}=Y.pods,s=(i,a)=>{let o=z(t,G(n,R(i,0,a)));return V(W(B(o,e.pos)),yb(e,o,r))},[c,l,u,d]=[s(-i,a),s(i,a),s(-i,o),s(i,o)],f=W(B(t,e.pos)),p=W(u0(B(l,u),B(d,c)));return H(p,f)<0&&(p=V(p,-1)),{radius:Math.max(yb(e,t,r),(U(c)+U(l)+U(u)+U(d))/4),normal:p}}function xb(e,t=e.car){if(e.landing!==`landed`)return null;let n=C0(e.near),r=W(B(e.pos,n.pos)),i=av(e.near),a=W(u0(G(e.rot,R(0,0,-1)),r)),o=W(u0(r,a)),s=(r,i)=>({kind:t,rig:null,pos:r,vel:R(),rot:i,near:e.near,height:Y.ride,sea:m2(n,r),flying:!1,parked:!0,folded:!1,fold:0,burn:0,splashes:0,splash:0,clock:e.clock,dock:null});if(i&&lv(n,r)>0){let e=rv(i,R(8,Y.ride,32));return s(e,g0(B(rv(i,R(0,Y.ride,50)),e),i.dir))}for(let t of[15,25,29])for(let r=0;r<16;r+=1){let c=Math.ceil(r/2)*(r%2?1:-1)*Math.PI/8,l=z(V(a,Math.cos(c)),V(o,Math.sin(c))),u=z(e.pos,V(l,t)),d=W(B(u,n.pos));if(lv(n,d)>0||!Tb(n,u))continue;let f=g0(o,d),p=bb(n,u,f,e.clock);if(!(H(p.normal,d)<Math.cos(Y.steep))&&(u=z(n.pos,V(d,p.radius+Y.ride)),!(Math.abs(U(B(e.pos,n.pos))-4.56-p.radius)>9||i&&(pv(i,u,3)||vv(i,u,3)))))return s(u,f)}return null}function Sb(e){return!e.folded&&(U(e.vel)>1.5||e.flying)?!1:(e.folded=!e.folded,e.parked=!0,!0)}var Cb=(e,t)=>U(B(e.pos,t.pos))<Y.board&&U(e.vel)<12;function wb(e,t,n,r){e.clock+=r;let i=C0(e.near),a=B(e.pos,i.pos),o=W(a),s=i.gravity*(i.radius/U(a))**2,c=bb(i,e.pos,e.rot,e.clock),l=U(a)-c.radius,u=e.flying;(t.drive!==0||t.boost)&&(e.folded=!1),e.fold=t8(e.fold+(e.folded?r:-r)/Y.foldTime,0,1),e.fold>.3&&(t={drive:0,turn:0,boost:!1});let d=(Y.ride+Math.min(Y.riseMax,U(e.vel)*Y.rise))*(1-e.fold)+Y.belly*e.fold;e.flying=l>d+Y.air,e.sea=m2(i,e.pos),(t.drive!==0||t.boost)&&(e.parked=!1);let f=U(e.vel),p=G(e.rot,R(0,0,-1)),m=G(e.rot,R(0,1,0)),h=W(u0(p,m)),g=z(p,V(h,-(t.turn*Y.turn/(1+f/45))*r)),_=t8(t.turn*f*.008,-.34,.34),v=W(z(m,V(B(W(z(e.flying?o:c.normal,V(h,-_))),m),1-Math.exp(-r*(e.flying?1.5:8)))));e.rot=g0(B(g,V(v,H(g,v))),v);let y=G(e.rot,R(0,0,-1)),b=G(e.rot,R(1,0,0)),x=H(e.vel,y),S=0,C=t.boost&&t.drive>=0;S=e.parked?-t8(x/r,-Y.brake,Y.brake):C||t.drive>0?(C?Y.boost:Y.accel*t.drive)-(C?Y.boost:Y.accel)*x*Math.abs(x)/(C?Y.fast:Y.max)**2:t.drive<0?x>.5?t.drive*Y.brake:t.drive*Y.accel*.6*Math.max(0,1+x/(Y.back*-t.drive)):-x*.35,e.flying&&(S*=.25);let w=H(e.vel,b),T=e.flying?.1:e.sea?Y.slide:Y.grip;e.vel=z(e.vel,z(V(y,S*r),V(b,-w*(1-Math.exp(-r*(e.parked?5:T))))));let E=H(e.vel,o),D=-H(B(e.vel,V(o,E)),c.normal)/Math.max(.3,H(c.normal,o)),O=0;l<d+Y.air&&(O=Math.max(-5,s+(d-l)*60-(E-D)*15)),e.vel=z(e.vel,V(o,(O-s)*r));let ee=Math.acos(Math.min(1,H(c.normal,o)));if(!e.flying&&ee>Y.steep){let t=W(B(V(c.normal,H(c.normal,o)),o));e.vel=z(e.vel,V(t,Math.min(1,(ee-Y.steep)*3)*(s+Y.accel)*Math.sin(ee)*r))}e.pos=z(e.pos,V(e.vel,r)),Eb(e,n,av(e.near),o,r);let k=B(e.pos,i.pos),te=yb(i,e.pos,e.clock)+Y.least+(Y.belly-.02-Y.least)*e.fold-U(k);if(te>0){let t=W(k),n=H(e.vel,t);e.pos=z(e.pos,V(t,te)),n<D&&(e.vel=z(e.vel,V(t,Math.max(0,D)-Math.min(n,0))))}u&&!e.flying&&E<-2&&(e.splash=-E,e.sea&&(e.splashes+=1)),e.height=U(B(e.pos,i.pos))-c.radius;let ne=e.parked?0:C?1:Math.abs(t.drive)*.55;e.burn+=(ne-e.burn)*(1-Math.exp(-r*6))}var Tb=(e,t)=>e.id!==`cais`||hy(ly(t),3)!==void 0;function Eb(e,t,n,r,i){if(n&&function(e,t){if(U(B(t,e.pos))>200)return!1;let n=nv(e,t);return sv(n.x,n.z)?n.y>w0.deck:Math.abs(n.x-T0.x)<=T0.half&&n.z>T0.foot&&n.z<w0.z&&n.y>cv(n.z)}(n,e.pos)){let t=B(e.vel,V(r,H(e.vel,r))),n=U(t);n>Y.stage&&(e.vel=B(e.vel,V(t,(1-Y.stage/n)*(1-Math.exp(-i*5))))),e.flying&&(e.vel=B(e.vel,V(r,18*i)))}let a=e.near===`cais`&&function(e,t){let n=ly(e),r=hy(n)??uy.find(e=>n.x>e.x0-5&&n.x<e.x1+5&&n.z>e.z0-5&&n.z<e.z1+5);if(!r)return null;let[i,a]=[vy(n.x,r.x0+t,r.x1-t),vy(n.z,r.z0+t,r.z1-t)];return i===n.x&&a===n.z?null:sy(R(i-n.x,0,a-n.z))}(e.pos,2.6);a&&e8(e,a);let o=n&&pv(n,e.pos,2.7);o&&e8(e,B(o,V(r,H(o,r))));let s=n&&vv(n,e.pos,2.3);s&&e8(e,s);let c=n&&function(e,t,n){if(U(B(t,e.pos))>200)return null;let r=nv(e,t),i=r.x-T0.x,{x:a,z:o}=r;if(o<=T0.foot&&o>T0.foot-2.5&&(Math.abs(i)>=T0.half||Math.abs(H(n,e.front))<Math.abs(H(n,e.right))))return null;if(o<=T0.top+1.5&&o>T0.foot-2.5){let t=cv(o),n=Math.abs(i);if(n>=T0.half){let a=T0.half+2.4*Math.min(1,Math.max(0,t-.3)*2);return r.y>t+2||n>=a?null:V(e.right,Math.sign(i)*(a-n))}if(r.y<t+.3)return null;let s=T0.half-1.8*Math.min(1,(o-T0.foot+2.5)/2.5);a=T0.x+Math.min(s,Math.max(-s,i))}else if(sv(a,o)&&r.y>w0.deck+.3&&r.y<w0.deck+4){let e=w0.r-1.8,[t,n]=[i,o-w0.z];n<0&&Math.abs(t)<T0.half-1.8||(n=Math.min(e,Math.max(-e,n))),t=Math.min(e,Math.max(-e,t));let r=(Math.abs(t)+Math.abs(n))*Math.SQRT1_2-e;r>0&&(t-=Math.sign(t)*r*Math.SQRT1_2,n-=Math.sign(n)*r*Math.SQRT1_2),a=w0.x+t,o=w0.z+n}return Math.abs(a-r.x)+Math.abs(o-r.z)<1e-6?null:z(V(e.right,a-r.x),V(e.front,o-r.z))}(n,e.pos,e.vel);c&&e8(e,c);let l=B(e.pos,t.pos),u=B(l,V(r,H(l,r)));U(u)<13&&Math.abs(H(l,r))<7&&e8(e,V(W(u),13-U(u)))}function e8(e,t){e.pos=z(e.pos,t);let n=W(t),r=H(e.vel,n);r<0&&(e.vel=B(e.vel,V(n,r)))}var t8=(e,t,n)=>Math.min(n,Math.max(t,e)),X={radius:{front:.75,rear:.8625},hub:{front:-.85,rear:-.7375},x:{front:1.5,rear:1.393},front:-1.692,rear:1.692,up:.24,droop:.3,damping:.36,inertia:2,accel:9,boost:15,brake:14,max:33,fast:48,back:9,steer:.58,grip:1.35,weight:7,draught:.8,belly:.88},n8=()=>({y:[0,0,0,0],touch:[!0,!0,!0,!0],roll:0,steer:0,spin:R()}),r8=[`front`,`rear`].flatMap(e=>[1,-1].map(t=>[X.x[e]*t,X[e],X.hub[e],X.radius[e]])),i8=(e,t,n)=>Math.min(n,Math.max(t,e));function a8(e,t,n,r){let i=e.rig??=n8();e.clock+=r;let a=C0(e.near),o=B(e.pos,a.pos),s=W(o),c=a.gravity*(a.radius/U(o))**2,l=G(e.rot,R(0,0,-1)),u=G(e.rot,R(0,1,0));e.sea=m2(a,e.pos),(t.drive!==0||t.boost)&&(e.parked=!1);let d=Math.max(.35,H(u,s)),f=[],p=r8.map(([t,n,r,i])=>{let o=z(e.pos,G(e.rot,R(t,r,n))),s=W(B(o,a.pos)),c=m2(a,o),l=yb(a,o,e.clock)-(c?X.draught:0);return f.push(V(s,l)),(l+i-U(B(o,a.pos)))/d}),[m,h,g,_]=f,v=W(u0(B(m,h),B(g,h))),y=W(u0(B(g,_),B(m,_)));v=W(z(H(v,s)<0?V(v,-1):v,H(y,s)<0?V(y,-1):y));let b=Math.max(...p)>-10?Math.max(c,X.weight):c,x=b/(4*X.droop),S=2*X.damping*Math.sqrt(4*x)/4,C=0,w=0,T=R();p.forEach((t,n)=>{let a=i.y[n];if(t<=-X.droop){i.touch[n]=!1,i.y[n]=a+(-X.droop-a)*(1-Math.exp(-r*12));return}let o=i8((t-a)/r,-7,7),s=x*(t+X.droop)+S*o;t>X.up&&(s+=(t-X.up)*x*8+Math.max(0,o)*S*2),s=Math.max(0,s),i.touch[n]=!0,i.y[n]=Math.min(t,X.up),C+=s,w+=.25;let[c,l,u]=r8[n];T=z(T,u0(G(e.rot,R(c,u,l)),V(v,s)))});let E=e.flying,D=-H(e.vel,s);e.flying=w===0;let O=W(B(l,V(v,H(l,v)))),ee=W(u0(O,v)),k=H(e.vel,O),te=H(e.vel,ee),ne=V(s,-b),re=t.boost&&t.drive>=0,A=(re?X.fast:X.max)*(e.sea?.28:1),ie=(re?X.boost:X.accel)*(e.sea?.45:1),ae=0;ae=e.parked||t.drive===0&&!re&&Math.abs(k)<1.2?i8(-k/r,-X.brake,X.brake)-H(ne,O):re||t.drive>0?k<-.5?X.brake:ie*(re?1:t.drive)-ie*k*Math.abs(k)/A**2:t.drive<0?k>.5?t.drive*X.brake:t.drive*ie*.6*Math.max(0,1+k/(X.back*-t.drive)):-k*.3;let oe=-te*9-H(ne,ee),j=X.grip*Math.max(C,X.weight*w)*(e.sea?.5:1);oe=i8(oe,-j,j);let se=Math.max(j*.35,Math.sqrt(Math.max(0,j**2-oe**2)));ae=i8(ae*w,-se,se),e.flying&&(ae=oe=0);let ce=z(V(O,ae),V(ee,oe));T=z(T,u0(V(u,-.38),ce)),e.vel=z(e.vel,V(z(z(V(v,C),ne),ce),r));let le=z(i.spin,V(T,r/X.inertia)),ue=Math.acos(i8(H(u,e.flying?s:v),-1,1));le=z(le,V(u0(u,e.flying?s:v),(e.flying?5:Math.max(0,ue-.3)*30)*r)),le=V(le,Math.exp(-r*(e.flying?1.4:.8)));let de=Math.abs(k),fe=t.turn*X.steer/(1+(de/15)**2);i.steer+=(fe-i.steer)*(1-Math.exp(-r*8));let pe=H(le,u),me=X.grip*Math.max(b,X.weight)/Math.max(de,1),he=i8(k*Math.tan(i.steer)/(X.rear-X.front),-me,me);le=z(le,V(u,e.flying?0:(he-pe)*(1-Math.exp(-r*10*w))));let ge=U(le);i.spin=ge>4?V(le,4/ge):le;let _e=W(z(u,V(u0(i.spin,u),r))),ve=z(l,V(u0(i.spin,l),r));e.rot=g0(W(B(ve,V(_e,H(ve,_e)))),_e),i.roll+=k*r,e.pos=z(e.pos,V(e.vel,r)),Eb(e,n,av(e.near),s,r);let ye=B(e.pos,a.pos),be=yb(a,e.pos,e.clock)-(e.sea?X.draught:0)+X.belly-U(ye);if(be>0){e.pos=z(e.pos,V(s,be));let t=H(e.vel,v);t<0&&(e.vel=B(e.vel,V(v,t)))}E&&!e.flying&&D>2&&(e.splash=D,e.sea&&(e.splashes+=1)),e.height=U(B(e.pos,a.pos))-(U(m)+U(h)+U(g)+U(_))/4;let xe=e.parked?0:re?1:Math.abs(t.drive)*.55;e.burn+=(xe-e.burn)*(1-Math.exp(-r*6))}var o8=X.radius.front/137,s8={along:671,height:380},c8=e=>new F(e[0]*o8,(s8.height-e[2])*o8,(s8.along-e[1])*o8),l8=0x9c8a70,u8=0xab9a80,d8=8351834,f8=4011563,p8=3422010,m8=5922403,h8=4672335,g8=4013114,_8=5328715,v8=5171967;function y8(e,t){let[n,r]=[0,1].map(t=>e.reduce((e,n)=>e+n[t],0)/e.length);return e.map(([e,i])=>{let a=Math.hypot(e-n,i-r)||1;return[e-(e-n)/a*t,i-(i-r)/a*t]})}function b8(e,t,n,r,i,a,o=0){let s=Math.min(...t.map(e=>e[1])),c=(e,n)=>y8(t,n).map(([t,n])=>[e+(n-s)*o,t,n]);e.loft([c(n,0),c(r-i,0),c(r,i)],a,{mirror:!0,shade:.05})}function x8(e,t,n,r,i){let a=(e,n)=>y8(t,n).map(([t,n])=>[e,t,n]);e.loft([a(-n,r),a(-n+r,0),a(n-r,0),a(n,r)],i,{shade:.05})}var S8=e=>e.map(([e,t])=>t.map(([t,n])=>[t,e,n])),C8=(e,t,n,r,i=16)=>Array.from({length:i},(a,o)=>[e,t+Math.cos(o/i*Math.PI*2)*r,n+Math.sin(o/i*Math.PI*2)*r]),w8=(e,t,n,r,i=12)=>Array.from({length:i},(a,o)=>[e+Math.cos(o/i*Math.PI*2)*r,t,n+Math.sin(o/i*Math.PI*2)*r]),T8=[[250,[[104,240],[150,241],[176,258],[183,300],[170,344],[104,344]]],[266,[[104,226],[156,228],[187,251],[195,300],[181,349],[104,349]]],[334,[[106,222],[163,224],[196,250],[204,300],[189,353],[106,353]]],[342,[[106,221],[164,224],[197,250],[205,300],[193,336],[106,336]]],[435,[[110,215],[168,219],[203,251],[208,303],[198,348],[110,348]]],[498,[[118,212],[169,220],[204,254],[209,312],[197,384],[118,384]]],[545,[[126,236],[169,242],[203,264],[208,325],[195,406],[126,406]]],[610,[[128,270],[166,275],[198,295],[204,345],[192,404],[128,404]]],[668,[[128,306],[163,309],[190,323],[196,351],[185,398],[128,398]]],[682,[[128,322],[160,325],[182,338],[187,353],[176,391],[128,391]]]],E8=[[685,[[126,330],[160,332],[180,351],[168,364],[126,364]]],[716,[[126,296],[155,298],[183,351],[170,370],[126,370]]],[775,[[126,294],[155,296],[183,351],[168,379],[126,379]]],[848,[[126,290],[153,292],[180,352],[160,391],[126,391]]]],ex=[[836,[[40,288],[153,292],[180,352],[160,391],[40,394]]],[930,[[40,304],[141,307],[168,353],[142,393],[40,398]]],[1010,[[40,319],[129,321],[151,354],[122,396],[40,401]]]];function tx(e,t,n,r,i){let a=0;for(;a<e.length-2&&e[a+1][0]<t;)a+=1;let[o,s]=e[a],[c,l]=e[a+1],u=(t-o)/(c-o),d=e=>[0,1].map(t=>s[e][t]*(1-u)+l[e][t]*u),[f,p]=[d(n),d(n+1)],[m,h]=[p[0]-f[0],p[1]-f[1]],g=Math.hypot(m,h)||1;return[f[0]+m*r+h/g*i,t,f[1]+h*r-m/g*i]}function nx(e,t,n,r=f8,i=1.1){e.bar(n.map(([e,n])=>tx(t,e,Math.min(Math.floor(n),t[0][1].length-2),n-Math.min(Math.floor(n),t[0][1].length-2),.3)),i,r,{mirror:!0})}function rx(e,t,n,r,i,a){let o=e=>r.map(([r,i])=>tx(t,r,n,i,e));e.loft([o(-1),o(i)],a,{mirror:!0,shade:.05})}function ix(e,t,n){for(let[r,i]of n){let n=Math.floor(i),a=i-n;rx(e,t,n,[[r-2.2,a],[r,a-.05],[r+2.2,a],[r,a+.05]],1.2,d8)}}function ax(e,t,n){let r=new q(n=>new F(n[0]*t*o8,Math.cos(n[1])*n[2]*e*o8,Math.sin(n[1])*n[2]*e*o8)),i=(e,t,n=32)=>Array.from({length:n},(r,i)=>[e,i/n*Math.PI*2,t]);r.loft([i(-46,96),i(-56,106),i(-59,121),i(-48,132),i(48,132),i(59,121),i(56,106),i(46,96)],g8,{caps:-1,shade:.04});for(let e=0;e<20;e+=1){let t=e/20*Math.PI*2,n=(e,n,r,i,a=.062)=>[[e,t+n-a,r],[e,t+n+a,r],[e,t+n+a*.72,i],[e,t+n-a*.72,i]];r.loft([n(-60.5,-.03,108,113),n(-59.5,0,119,126),n(-49,.03,128,137),n(-18,.17,128,137),n(18,.17,128,137),n(49,.03,128,137),n(59.5,0,119,126),n(60.5,-.03,108,113)],_8,{shade:.05}),r.loft([n(-15,.327,128,135.5,.05),n(15,.327,128,135.5,.05)],_8,{shade:.05})}r.loft([i(46,100),i(54,98),i(52,93),i(30,74)],m8,{caps:-1,inside:!0,shade:.04}),r.loft([i(-52,98),i(-44,98)],p8,{shade:.04});for(let e=0;e<6;e+=1){let t=(e+.5)/6*Math.PI*2;r.loft([[[48,t-.05,91],[48,t+.05,91],[36,t+.05,80],[36,t-.05,80]],[[52,t-.05,90],[52,t+.05,90],[40,t+.05,78],[40,t-.05,78]]],h8)}if(n){r.loft([i(31,75),i(9,77)],h8,{caps:-1,inside:!0,shade:.04}),r.loft([i(8,76),i(12,76)],p8,{shade:.04});for(let e=0;e<6;e+=1){let t=e/6*Math.PI*2,n=(e,n,r,i)=>[[e,t-n,r],[e,t+n,r],[e,t+n*.8,i],[e,t-n*.8,i]];r.loft([n(10,.24,48,75),n(28,.22,50,74),n(31,.18,53,71)],5922402,{shade:.04})}r.loft([i(10,50,16),i(24,48,16),i(27,42,16)],h8,{shade:.04}),r.loft([i(24,32,16),i(36,30,16),i(39,24,16)],m8,{shade:.04});for(let e=0;e<4;e+=1){let t=(e/4+.125)*Math.PI*2;r.loft([[[38,t-.14,14],[38,t+.14,14],[38,t+.1,20],[38,t-.1,20]],[[41,t-.14,14],[41,t+.14,14],[41,t+.1,20],[41,t-.1,20]]],p8)}}else{r.loft([i(26,76),i(30,76)],h8,{shade:.04}),r.loft([i(28,64),i(35,64),i(38,60)],p8,{shade:.04});let e=(e,t,n)=>[n,Math.atan2(t,e),Math.hypot(e,t)],t=(t,n,i,a,o)=>{let s=Math.cos(.5),c=Math.sin(.5),l=r=>[[t,-i],[n,-i],[n,i],[t,i]].map(([t,n])=>e(t*s-n*c,t*c+n*s,r));r.loft([l(36),l(a)],o,{shade:.04})};t(-40,40,2,41,m8),t(38,54,10,43,h8),t(-54,-38,10,43,h8)}return r.build()}function ox(e,t,n=!1){let r=new q(e=>new F(e[0],e[1],e[2])),i=(e,t,n=6)=>Array.from({length:n},(r,i)=>[Math.cos(i/n*6.2832)*t,e,Math.sin(i/n*6.2832)*t]);if(!n)return r.loft([i(0,e),i(1,e)],t).build();r.loft([i(0,e*.5),i(1,e*.5)],m8);for(let n=0;n<7;n+=1)r.loft([i(.12+n*.115,e,8),i(.17+n*.115,e,8)],t);return r.loft([i(0,e*1.1,8),i(.08,e*1.1,8)],p8),r.loft([i(.92,e*1.1,8),i(1,e*1.1,8)],p8),r.build()}var sx=14,cx=new F(0,1,0),lx=56.5,ux=class{group=new fi;seats=[-62,62].map(e=>c8([e,672,232]));walks=[];stand=0;pace=0;glass=w4();lamps=new h6;painted;corners=[];cover=[];axle;dir=new F;shine(e,t,n){this.lamps.update(e,t,n)}constructor(){let e=new ad({vertexColors:!0,flatShading:!0,roughness:.75,metalness:.1,emissive:1184015}),t=new xs({vertexColors:!0,toneMapped:!1}),n=new fi;n.position.y=sx*o8,this.group.add(n),n.add(new I(function(){let e=new q(c8),t=S4([[40,1066,329],[119,1062,330],[136,1058,355],[100,1040,397],[40,1040,401]]);e.loft([...ex.map(([e,t])=>S4(t.map(([t,n])=>[t,e,n]))),t],(e,t)=>{let n=C4(t,5);return n<=0?u8:n===1?l8:n===2?d8:p8},{caps:l8,shade:.05}),e.loft(S8(E8),(e,t)=>[u8,l8,d8,p8,p8][t],{mirror:!0,shade:.05,caps:d8}),e.loft(S8(T8),(e,t)=>[u8,u8,l8,l8,p8,p8][t],{mirror:!0,shade:.05,caps:d8}),rx(e,ex,2,[[1004,.06],[846,.06],[858,.62],[990,.55]],3,l8),rx(e,E8,2,[[842,.08],[692,.12],[700,.8],[826,.6]],2.5,l8);let n=(e,t,n)=>[e,1064-(t-330)*.35+n,t],r=(t,r,i,a)=>{e.loft([t.map(([e,t])=>n(e,t,r)),t.map(([e,t])=>n(e,t,i))],a,{shade:.05})};r([[-121,326],[121,326],[126,337],[-126,337]],-4,5,u8),r([[-122,338],[122,338],[126,352],[92,386],[-92,386],[-126,352]],-2,1.2,p8),r([[-92,386],[92,386],[94,398],[-94,398]],-6,3.5,l8);for(let e of[-1,1])r([[127*e,337],[137*e,353],[98*e,394],[90*e,386],[125*e,352]],-5,3.5,l8);r([[-50,340],[50,340],[50,346],[-50,346]],0,3,m8),r([[-54,351],[54,351],[48,384],[-48,384]],0,2.2,h8);for(let e=0;e<5;e+=1)r([[-48,354+e*6],[48,354+e*6],[48,357+e*6],[-48,357+e*6]],1,4,m8);for(let e of[-1,1])r([[56*e,340],[120*e,340],[118*e,356],[72*e,361]],0,2.6,m8);let i=(e,t,n,r,i)=>S4([[n*.5,e,t],[n,e,t+1],[r,e,i]]);e.loft([i(838,278,50,62,292),i(850,265,47,63,294),i(950,295,34,43,312),i(962,304,34,42,313)],(e,t)=>C4(t,3)<=0?u8:l8,{shade:.05});for(let t of[-1,1])e.loft([[[18*t,948,296],[34*t,948,296],[42*t,948,313],[18*t,948,313]],[[21*t,982,308],[32*t,982,308],[36*t,982,317],[21*t,982,317]]],u8,{shade:.05});e.box([-19,960,301],[19,964,313],p8);for(let t=0;t<3;t+=1)e.box([80+t*15,872,294.2-t*.1],[92+t*15,900,300],p8,!0);e.loft([[[74,866,291.5],[128,866,292],[124,908,299.5],[74,908,298]],[[74,866,296],[128,866,296],[124,908,304],[74,908,304]]],m8,{mirror:!0});for(let t=0;t<5;t+=1)rx(e,ex,1,[[884+t*14,.24],[892+t*14,.24],[886+t*14,.74],[878+t*14,.74]],1.6,d8);for(let t=0;t<5;t+=1)rx(e,ex,1,[[886+t*14,.3],[889+t*14,.3],[883+t*14,.7],[880+t*14,.7]],2.2,p8);nx(e,ex,[[1004,2.02],[846,2.02]]),nx(e,E8,[[846,2.02],[690,2.02]]),nx(e,ex,[[868,1.05],[850,1.95]]),rx(e,ex,2,[[975,.34],[915,.34],[918,.66],[972,.66]],5,m8),ix(e,ex,[[1e3,.8],[1e3,1.7],[862,1.8],[940,.86]]),ix(e,E8,[[700,2.3],[700,1.75],[830,2.4]]),b8(e,[[760,298],[792,281],[836,281],[842,300],[824,320],[762,320]],146,192,5,m8),b8(e,[[768,292],[830,288],[834,304],[820,314],[768,314]],186,214,6,p8),e.loft([w8(184,818,322,14),w8(184,848,322,17),w8(184,864,322,17),w8(184,868,322,12)],h8,{mirror:!0}),e.loft([w8(184,867,322,10),w8(184,870,322,9)],p8,{mirror:!0});let a=(e,t)=>y8([[506,294],[534,296],[602,344],[564,404],[540,406],[442,360]],t).map(([t,n])=>[e-Math.max(0,n-330)*.1,t,n]);e.loft([a(196,0),a(211,0),a(213,3)],p8,{mirror:!0,shade:.05});for(let t=0;t<3;t+=1)e.bar([[210,517+t*31,311+t*13],[213,511+t*31,318+t*13],[209,470+t*31,366+t*13]],14,m8,{mirror:!0,sides:8});nx(e,T8,[[262,2.02],[435,2.02],[545,2.02],[668,2.02]]),nx(e,T8,[[425,.6],[425,1.95]]),nx(e,T8,[[372,2.98],[342,3.9]]),nx(e,T8,[[560,1.1],[664,1.1]]),rx(e,T8,1,[[420,.45],[486,.45],[482,.8],[424,.8]],4,p8),rx(e,T8,2,[[466,.95],[474,.95],[452,1.3],[444,1.3]],1.6,d8),rx(e,T8,2,[[598,.95],[606,.95],[594,1.4],[586,1.4]],3,d8),ix(e,T8,[[300,2.12],[410,2.12],[650,2.4],[668,3.2],[625,3.7],[360,1.5],[470,1.25]]),b8(e,[[278,262],[304,262],[392,279],[392,303],[322,312],[280,300]],188,210,4,m8),b8(e,[[330,274],[380,283],[380,298],[334,303]],206,212,2,h8),e.loft([C8(200,309,297,16),C8(216,309,297,16),C8(219,309,297,12)],h8,{mirror:!0}),e.box([218,298,295],[221,320,299],p8,!0),e.bar([[178,292,316],[178,244,316]],16,h8,{mirror:!0,sides:10}),e.bar([[178,250,316],[178,236,316]],18,m8,{mirror:!0,sides:10}),e.loft([w8(178,235.5,316,12),w8(178,234,316,12)],789517,{mirror:!0}),x8(e,[[276,238],[246,246],[238,262],[242,322],[256,338],[280,338]],104,6,l8),x8(e,[[250,316],[240,322],[248,342],[270,346]],70,6,d8);for(let t of[-60,60])e.box([t-14,239,256],[t+14,241,260],f8);b8(e,[[262,250],[234,256],[229,266],[230,312],[238,324],[262,326]],106,154,5,p8);for(let t=0;t<7;t+=1)e.box([116,226,266+t*7.5],[144,231,269.5+t*7.5],m8,!0);b8(e,[[262,322],[246,326],[250,346],[262,348]],108,166,4,d8),e.box([-108,262,252],[108,508,262],p8),e.loft([[[-34,392,226],[34,392,226],[44,384,252],[-44,384,252]],[[-52,502,214],[52,502,214],[64,508,252],[-64,508,252]]],m8,{shade:.05});for(let t=0;t<8;t+=1){let n=402+t*12,r=26+t*2.4;e.box([-r,n,222.5-t*1.2],[r,n+6,228],p8)}return x8(e,[[290,236],[376,230],[380,252],[290,252]],46,6,h8),e.box([-32,306,230],[32,360,236],p8),e.bar([[84,318,240],[84,470,232]],9,h8,{mirror:!0,sides:8}),e.bar([[84,372,237],[84,420,235]],12,m8,{mirror:!0,sides:8}),e.bar([[86,440,236],[112,520,196]],7,h8,{mirror:!0,sides:6}),e.bar([[66,280,238],[66,500,226]],3.5,m8,{mirror:!0}),x8(e,[[240,183],[330,187],[338,192],[330,195],[242,190]],174,2,u8),b8(e,[[226,164],[382,178],[402,197],[300,210],[250,203]],172,180,2,l8),b8(e,[[318,190],[360,192],[372,226],[312,226]],80,90,0,p8),b8(e,[[497,214],[527,188],[604,188],[592,206],[562,256],[540,246]],104,122,4,l8,.62),b8(e,[[512,212],[534,194],[566,194],[548,222]],110,125,2,u8,.62),e.bar([[108,716,194],[128,848,288]],9.5,h8,{mirror:!0,sides:8}),e.bar([[108,712,192],[115,764,229]],15,m8,{mirror:!0,sides:8}),e.bar([[96,590,200],[112,560,380]],8,h8,{mirror:!0,sides:6}),e.bar([[-100,566,246],[100,566,246]],7,h8,{sides:6}),e.bar([[138,566,238],[146,690,318]],10,h8,{mirror:!0,sides:8}),e.bar([[139,580,247],[143,634,282]],17,m8,{mirror:!0,sides:10}),e.bar([[143,642,287],[145,668,304]],19,m8,{mirror:!0,sides:10}),e.bar([[139,586,251],[140,596,257]],19,p8,{mirror:!0,sides:10}),e.build()}(),e),new I(function(){let e=new q(c8);x8(e,[[850,384],[850,418],[800,452],[580,452],[540,410],[556,384]],122,8,p8),x8(e,[[1036,396],[1040,440],[1016,470],[900,470],[846,420],[846,392]],74,10,p8);for(let t=0;t<6;t+=1)e.box([-60+t*21,1036,408],[-48+t*21,1043,444],m8);e.box([-62,914,466],[62,1050,502],m8);for(let t of[-34,34])e.box([t-5,926,500],[t+5,1040,505],h8);e.plate([[-128,580,492],[-128,764,492],[-44,706,492],[-44,640,492]],[0,0,9],m8),e.plate([[128,580,492],[128,764,492],[44,706,492],[44,640,492]],[0,0,9],m8),e.box([-46,640,492],[46,706,503],m8);for(let t of[-98,98])e.plate([[t-12,616,500],[t-12,728,500],[t*.62,696,500],[t*.62,650,500]],[0,0,3],h8);e.box([-110,590,448],[110,756,494],p8),e.bar([[0,890,480],[0,784,480]],32,h8,{sides:10});for(let t=0;t<5;t+=1)e.box([-34,806+t*14,470],[34,812+t*14,514],m8);e.bar([[0,790,482],[0,706,486]],14,m8,{sides:8}),e.bar([[112,760,490],[58,916,488]],9,m8,{mirror:!0}),e.bar([[62,740,478],[54,900,474]],9,h8,{mirror:!0,sides:8}),x8(e,[[600,384],[420,372],[320,356],[276,350],[276,372],[400,410],[560,450]],92,6,p8),b8(e,[[432,440],[594,440],[598,488],[440,488]],22,86,8,h8);for(let t of[452,566])b8(e,[[t,437],[t+7,437],[t+7,491],[t,491]],20,88,2,m8);e.loft([C8(118,742,447,58,20),C8(190,742,447,58,20),C8(196,742,447,52,20)],l8,{mirror:!0,shade:.05}),b8(e,[[746,392],[800,406],[845,440],[822,512],[776,506],[746,503]],118,186,6,l8),b8(e,[[812,440],[834,450],[818,496],[796,490]],184,189,1,p8);for(let[t,n]of[[712,415],[788,425],[712,480],[770,492]])e.box([194,t-3,n-3],[198,t+3,n+3],d8,!0);b8(e,[[554,434],[682,434],[694,482],[686,504],[590,504],[560,474]],110,178,6,p8),b8(e,[[568,456],[676,456],[682,482],[676,496],[594,496],[572,474]],174,182,3,h8);for(let t=0;t<6;t+=1)b8(e,[[574+t*17,440],[584+t*17,440],[590+t*17,452],[580+t*17,452]],176,181,1,m8);e.bar([[150,700,418],[198,684,418],[204,562,418],[204,538,434],[204,536,456],[204,566,512],[204,592,524],[200,762,524],[160,790,516]],9.5,h8,{mirror:!0,sides:8});for(let t=0;t<4;t+=1)e.bar([[150,656+t*12,412-t*8],[150,664+t*12,406-t*8]],27-t,t%2?m8:p8,{mirror:!0,sides:10});e.bar([[52,282,382],[50,246,366],[36,240,352],[-36,240,352],[-50,246,366],[-52,282,382]],8,h8,{sides:8}),e.bar([[76,288,410],[74,250,420],[46,244,482],[-46,244,482],[-74,250,420],[-76,288,410]],9,h8,{sides:8}),e.bar([[-66,250,432],[66,250,432]],7,h8,{sides:8}),x8(e,[[262,372],[258,402],[300,402],[300,366]],42,4,m8),x8(e,[[262,442],[262,472],[320,480],[320,420]],44,4,p8);for(let t=0;t<3;t+=1)e.box([-26,259,448+t*8],[26,263,451+t*8],m8);x8(e,[[290,360],[290,480],[330,490],[420,440],[420,372]],60,8,p8);let t=(e,t,n=0)=>[e,(t<446?1168+(t-385)*.22:1181-(t-446)*.55)+n,t],n=(n,r,i,a=12)=>{e.plate(n.map(([e,n])=>t(e,n,r)),[0,-a,0],i)};n([[-68,385],[-46,385],[-38,402],[38,402],[46,385],[68,385],[80,426],[-80,426]],0,l8),n([[-80,426],[80,426],[86,446],[-86,446]],0,l8),n([[-86,446],[86,446],[84,504],[-84,504]],0,l8),n([[-80,506],[80,506],[76,546],[-76,546]],-2,d8,16);for(let e=0;e<4;e+=1){let t=-51+e*34;n([[t-5,534],[t+5,534],[t+5,556],[t-5,556]],5,d8,26)}for(let e=0;e<9;e+=1){let t=-70+e*16;n([[t+4,427],[t+13,427],[t+6,440],[t-3,440]],1,p8,3)}for(let e of[-1,1])n([[-46*e,458],[-38*e,458],[46*e,494],[38*e,494]],1.4,d8,4);for(let[e,t]of[[-76,452],[76,452],[-76,497],[76,497],[-60,395],[60,395]])n([[e-3,t-3],[e+3,t-3],[e+3,t+3],[e-3,t+3]],2,d8,4);let r=[[84,1172,428],[176,1138,425],[190,1130,442],[174,1130,474],[128,1142,494],[84,1160,498]],i=(e,t)=>{let n=r.reduce((e,t)=>[e[0]+t[0]/6,e[1]+t[1]/6,e[2]+t[2]/6],[0,0,0]);return r.map(r=>[r[0]+(n[0]-r[0])*t,r[1]+(n[1]-r[1])*t+e,r[2]+(n[2]-r[2])*t])};r.forEach((t,n)=>{let r=(n+1)%6,a=e=>[i(e,0)[n],i(e,0)[r],i(e,.42)[r],i(e,.42)[n]];e.loft([a(8),a(-8)],l8,{mirror:!0,shade:.05})}),e.bar([[52,1166,448],[48,1036,446]],9,h8,{mirror:!0,sides:6}),e.bar([[52,1156,494],[48,1036,484]],9,h8,{mirror:!0,sides:6}),e.bar([[-50,1090,448],[50,1090,448]],7,m8,{sides:6}),e.bar([[90,1066,497],[90,1112,497]],13,p8,{mirror:!0,sides:10}),e.bar([[56,1070,494],[92,1080,497]],9,p8,{mirror:!0,sides:6}),e.box([-127,556,376],[127,850,386],3157804),e.box([125,676,334],[168,692,384],p8,!0),e.box([-124,552,258],[124,560,384],p8),e.loft([[[-126,846,291],[126,846,291],[126,846,380],[-126,846,380]],[[-126,812,295],[126,812,295],[126,826,336],[-126,826,336]]],3421754,{shade:.05}),e.box([-15,640,344],[15,830,380],3421754),e.box([-10,740,328],[10,760,346],m8);for(let t of[-62,62]){e.loft([[[t-38,612,352],[t+38,612,352],[t+38,612,378],[t-38,612,378]],[[t-38,716,340],[t+38,716,340],[t+34,710,378],[t-34,710,378]]],3750459,{shade:.05}),e.loft([[[t-38,604,356],[t+38,604,356],[t+34,632,356],[t-34,632,356]],[[t-40,586,290],[t+40,586,290],[t+36,610,290],[t-36,610,290]],[[t-28,576,262],[t+28,576,262],[t+26,596,262],[t-26,596,262]]],4342597,{shade:.05}),e.loft([[[t-20,578,262],[t+20,578,262],[t+18,598,262],[t-18,598,262]],[[t-17,574,228],[t+17,574,228],[t+15,592,228],[t-15,592,228]]],3750459,{shade:.05});for(let n of[-17,17])e.bar([[t+n,609,288],[t+n,634,350]],2.6,d8)}return e.bar([[-62,822,318],[-62,776,306]],4,m8),e.bar(Array.from({length:15},(e,t)=>{let n=t/14*Math.PI*2;return[-62+Math.cos(n)*25,774-Math.sin(n)*9,305+Math.sin(n)*23]}),3,p8),e.bar([[-86,774,305],[-38,774,305]],2.6,m8),e.build()}(),e),new I(function(){let e=new q(c8),t=(e,t,n)=>[e,1064-(t-330)*.35+n,t];for(let n of[-1,1]){let r=e=>[[64,343],[114,343],[112,353],[76,357]].map(([r,i])=>t(r*n,i,e));e.loft([r(2),r(4)],v8,{shade:0})}for(let t=0;t<3;t+=1)e.bar([[222.5-t*.4,496+t*31,337+t*13],[219.5-t*.4,474+t*31,361+t*13]],5.5,v8,{mirror:!0,shade:0});return e.loft([w8(90,1112,497,9),w8(90,1114,497,8)],v8,{mirror:!0,shade:0}),e.plate([[-104,824.5,302],[-28,824.5,302],[-28,829,322],[-104,829,322]],[0,-9,1],3121080),e.plate([[104,824.5,302],[28,824.5,302],[28,829,322],[104,829,322]],[0,-9,1],3121080),e.build()}(),t)),this.cover.push(new I(function(){let e=new q(c8);x8(e,[[508,180],[520,172],[720,177],[724,198],[590,202],[520,196]],102,5,u8),b8(e,[[540,180],[724,185],[716,209],[588,205]],98,119,5,l8),x8(e,[[716,180],[738,169],[786,171],[817,207],[801,226],[757,205],[718,200]],101,5,l8),b8(e,[[740,178],[782,179],[803,206],[796,215],[760,197]],99,105,2,u8),e.box([-48,730,168],[48,737,174],p8);for(let t of[-60,60])e.box([t-14,690,170],[t+14,752,177],l8),e.loft([[[t-18,791,178.5],[t+18,791,178.5],[t+18,797,185.5],[t-18,797,185.5]],[[t-18,790,181],[t+18,790,181],[t+18,796,188],[t-18,796,188]]],f8);for(let t of[-100,100])e.box([t*.55-5,640,173],[t*.55+5,650,178],d8);x8(e,[[540,150],[622,152],[628,176],[534,176]],72,4,p8),x8(e,[[552,146],[600,146],[604,156],[548,156]],24,3,l8),e.loft([C8(66,583,164,19),C8(84,583,164,19),C8(88,583,164,14)],m8,{mirror:!0}),e.box([87,569,162],[90,597,166],p8,!0);for(let t of[-1,1]){let n=(e,n)=>y8([[556,120],[580,104],[634,104],[634,158],[604,166],[546,166],[540,148],[556,138]],n).map(([n,r])=>[e*t,n,r]);e.loft([n(32,4),n(36,0),n(64,0),n(68,4)],m8,{shade:.05}),e.box([36*t,632,107],[64*t,638,156],p8);for(let n=0;n<2;n+=1)e.box([66*t,598+n*13,110],[69*t,606+n*13,122],p8)}return e.build()}(),e),new I(new q(c8).box([43,637,113],[57,640,150],v8,!0).build(),t)),n.add(...this.cover),this.axle=new I(function(){let e=new q(e=>c8([e[0],e[1],e[2]]).sub(c8([0,362,514])));return e.loft([w8(0,312,520,26,12),w8(0,322,520,38,12),w8(0,384,520,38,12),w8(0,408,516,18,12)],m8,{shade:.05}),e.loft([w8(0,309,520,20,8),w8(0,313,520,24,8)],h8),e.bar([[0,404,516],[0,480,505]],9,h8,{sides:8}),e.build()}(),e),this.group.add(this.axle);for(let e of[-1,1])this.lamps.add(n,c8([90*e,1070,349]),0x9defff,.9,`head`),this.lamps.add(n,c8([50*e,645,131]),8252159,.6,`head`),this.lamps.add(n,c8([130*e,222,262]),0xff3a2a,.45,`nav`);let r=e=>({right:e,left:T4(e)}),i=[r(ax(1,1,!1)),r(ax(X.radius.rear/X.radius.front,.91,!0))],a={arm:ox(.045,m8),axle:ox(.065,h8),coil:ox(.075,m8,!0)};for(let[t,n]of[[1,X.front],[-1,X.front],[1,X.rear],[-1,X.rear]]){let r=new fi,o=new fi,s=i[n<0?0:1];for(let r of n<0?[0]:[-56.5,lx]){let n=new I(t>0?s.right:s.left,e);n.position.x=r*o8*t,o.add(n)}let c=new q(e=>new F(e[0]*t*o8,e[2]*o8,e[1]*o8)),l=(e,t)=>Array.from({length:10},(n,r)=>[e,Math.cos(r*.6283)*t,Math.sin(r*.6283)*t]);n<0?c.loft([l(-84,16),l(-70,30),l(-34,34),l(10,34)],m8,{shade:.05}):c.loft([l(-136,20),l(-122,28),l(-50,30),l(70,30)],m8,{shade:.05}),r.add(o,new I(c.build(),e)),r.position.set((n<0?X.x.front:X.x.rear)*t,n<0?X.hub.front:X.hub.rear,n),this.group.add(r);let u=(n<0?[[`arm`,[58,942,498],[204,976,548]],[`arm`,[58,1022,498],[204,984,548]],[`arm`,[70,950,452],[204,978,506]],[`arm`,[70,1010,452],[204,982,506]],[`axle`,[40,980,486],[214,980,535]],[`coil`,[98,962,398],[162,966,512]],[`coil`,[98,1e3,398],[162,996,512]]]:[[`axle`,[0,362,518],[150,362,514]],[`axle`,[0,362,522],[150,362,522]],[`arm`,[112,580,494],[122,372,528]],[`arm`,[60,540,452],[118,372,498]],[`coil`,[108,348,352],[136,346,500]],[`coil`,[108,432,380],[134,392,506]]]).map(([n,r,i])=>{let o=new I(a[n],e);return this.group.add(o),{mesh:o,from:c8([r[0]*t,r[1],r[2]-(r[0]?sx:0)]),to:c8([i[0]*t,i[1],i[2]]),mid:r[0]===0}});this.corners.push({hub:r,roll:o,links:u})}this.painted=_6(this.group,new URL(new URL(`jipe-CuooKVRg.webp`,import.meta.url).href,``+import.meta.url).href,new URL(new URL(`jipe-DkQ_TFBu.bin`,import.meta.url).href,``+import.meta.url).href)}seated(e){for(let t of this.cover)t.visible=!e}update(e){let t=((e.rig?.y[2]??0)+(e.rig?.y[3]??0))/2;this.axle.position.set(0,X.hub.rear+t,X.rear),this.corners.forEach((n,r)=>{let i=e.rig?.y[r]??0;n.hub.position.y=(r<2?X.hub.front:X.hub.rear)+i,n.hub.rotation.y=r<2?e.rig?.steer??0:0,n.roll.rotation.x=-((e.rig?.roll??0)/(r<2?X.radius.front:X.radius.rear))%(Math.PI*2);for(let{mesh:e,from:r,to:a,mid:o}of n.links){this.dir.copy(a).sub(r),this.dir.y+=i-(o?t:0);let n=this.dir.length();e.position.copy(r),o&&(e.position.y+=t),e.scale.y=n,e.quaternion.setFromUnitVectors(cx,this.dir.divideScalar(n))}})}},dx=(e,t)=>{let n=Math.abs(e-w0.x),r=Math.abs(t-w0.z);return Math.max(n,r,(n+r)*Math.SQRT1_2)},fx=e=>Math.min(1,Math.max(0,(e-T0.foot)/(T0.top-T0.foot)))*w0.deck;function px(e,t,n,r){if(Math.hypot(t-r.x,n-r.z)<12.7)return null;let i=Math.abs(t-T0.x);if(dx(t,n)<=w0.r-2)return w0.deck;if(i<=2.5&&n>T0.foot&&n<w0.z)return fx(n);if(i<T0.half+2.4&&n>T0.foot+1&&n<w0.z)return null;let a=rv(e,R(t,Y.ride,n));return pv(e,a,2.4)||vv(e,a,2.4)?null:0}var mx={x:T0.x,z:T0.foot-4.5};function hx(e,t,n,r,i=[]){let a=e=>dx(e.x,e.z)<=w0.r||Math.abs(e.x-T0.x)<=T0.half&&e.z>T0.foot&&e.z<w0.z,o=a(t)&&!a(n)&&Math.hypot(n.x-mx.x,n.z-mx.z)>9,s=gx(e,t,o?mx:n,r),c=o?gx(e,mx,n,r):[];return s&&c&&function(e,t){let n=e.filter((t,n)=>!n||Math.hypot(t.x-e[n-1].x,t.z-e[n-1].z)>.05),r=[n[0]];for(let e=1;e+1<n.length;e+=1){let[i,a,o]=[n[e-1],n[e],n[e+1]],[s,c]=[Math.hypot(i.x-a.x,i.z-a.z),Math.hypot(o.x-a.x,o.z-a.z)],l=[a];for(let e of[7,5,3.5,2.2,1.2]){let[n,r]=[Math.min(e,s/2)/s,Math.min(e,c/2)/c],[u,d]=[{x:a.x+(i.x-a.x)*n,z:a.z+(i.z-a.z)*n},{x:a.x+(o.x-a.x)*r,z:a.z+(o.z-a.z)*r}];if(l=Array.from({length:13},(e,t)=>{let n=t/12,[r,i,o]=[(1-n)**2,2*n*(1-n),n*n];return{x:u.x*r+a.x*i+d.x*o,z:u.z*r+a.z*i+d.z*o}}),l.every(t))break}r.push(...l)}r.push(n.at(-1));let i=[r[0]],a=.5;for(let e=1;e<r.length;e+=1){let[t,n]=[r[e-1],r[e]],o=Math.hypot(n.x-t.x,n.z-t.z),s=a;for(;s<=o;s+=.5)i.push({x:t.x+(n.x-t.x)*s/o,z:t.z+(n.z-t.z)*s/o});a=s-o}return i.push(r.at(-1)),i}([...s,...c.slice(1),...i],t=>px(e,t.x,t.z,r)!==null)}function gx(e,t,n,r){let i=new Map,a=e=>({x:-78+e%105*1.5,z:-78+Math.floor(e/105)*1.5}),o=t=>{let n=i.get(t);if(n===void 0){let o=a(t);i.set(t,n=px(e,o.x,o.z,r))}return n},s=(e,t)=>{let n=-1,r=7;for(let i=0;i<11025;i+=1){let s=a(i),c=Math.hypot(s.x-e.x,s.z-e.z);if(c>=r)continue;let l=o(i);l!==null&&l>w0.deck/2===t&&(r=c,n=i)}return n},c=e=>dx(e.x,e.z)<=w0.r||Math.abs(e.x-T0.x)<=T0.half&&l(e)>w0.deck/2,l=e=>e.z<T0.top+1?fx(e.z):0,[u,d]=[s(t,c(t)),s(n,c(n))];if(u<0||d<0)return null;let f=new Map([[u,0]]),p=new Map,m=a(d),h=e=>{let t=a(e);return Math.hypot(t.x-m.x,t.z-m.z)},g=new Map([[u,h(u)]]),_=new Set;for(;g.size;){let e=-1,t=1/0;for(let[n,r]of g)r<t&&(t=r,e=n);if(e===d)break;g.delete(e),_.add(e);let n=o(e),[r,i]=[e%105,Math.floor(e/105)];for(let t=-1;t<=1;t+=1)for(let a=-1;a<=1;a+=1){if(!a&&!t||r+a<0||r+a>=105||i+t<0||i+t>=105)continue;let s=e+a+t*105;if(_.has(s))continue;let c=o(s),l=Math.hypot(a,t)*1.5;if(c===null||Math.abs(c-n)>l*.6)continue;let u=f.get(e)+l;u>=(f.get(s)??1/0)||(f.set(s,u),p.set(s,e),g.set(s,u+h(s)))}}if(!f.has(d))return null;let v=[];for(let e=d;e!==void 0;e=p.get(e))v.unshift(a(e));let y=(t,n)=>{let i=Math.max(1,Math.ceil(Math.hypot(n.x-t.x,n.z-t.z)/.6)),a=px(e,t.x,t.z,r);for(let o=1;o<=i;o+=1){let s=px(e,t.x+(n.x-t.x)*o/i,t.z+(n.z-t.z)*o/i,r);if(s===null||a===null||Math.abs(s-a)>.6)return!1;a=s}return!0},b=[t];v[v.length-1]=y(v.at(-1),n)?n:v.at(-1);let x=y(t,v[0])?-1:0;for(x===0&&b.push(v[0]);x<v.length-1;){let e=v.length-1;for(;e>x+1&&!y(b.at(-1),v[e]);)--e;b.push(v[e]),x=e}let S=b.at(-1);return Math.hypot(S.x-n.x,S.z-n.z)>.01&&b.push(n),b}var _x={spot:-2,floor:-1.08,hinge:1.5,ramp:10.5,time:1.6,pace:4.2,clear:14},vx={carga:_x.floor,arraia:-.4},yx=[_x.spot,_x.spot-6.2,_x.spot-12.4],bx=e=>e.model===`arraia`?vx.arraia:_x.floor,xx=(e,t,n)=>Math.min(n,Math.max(t,e)),Sx=e=>Math.atan2(Math.sin(e),Math.cos(e)),Cx=(e,t)=>z(e.pos,G(e.rot,t)),wx=(e,t)=>G(m0(e.rot),B(t,e.pos));function Tx(e,t){let n=C0(e.near);return m2(n,t)?n.radius+h2(B(t,n.pos),e.clock).height:c2(n,W(B(t,n.pos)))}function Ex(e,t,n,r,i){let a=[-4,-3,-2,-1,0,1,2,3,4].map(a=>Tx(e,Cx(e,R(t+r*a*1.2,-y2,n+i*a*1.2)))),o=0;for(let e=2;e<=6;e+=1)o+=Math.max(...a.slice(e-2,e+3));return o/5}function e5(e,t){if(t<=0)return{x:e[0].x,z:e[0].z+t};let n=Math.min(e.length-2,Math.floor(t*2)),[r,i]=[e[n],e[n+1]],a=Math.hypot(i.x-r.x,i.z-r.z)||1,o=t-n*.5;return{x:r.x+(i.x-r.x)*o/a,z:r.z+(i.z-r.z)*o/a}}function t5(e,t){let[n,r]=[e5(e,t-.4),e5(e,t+.4)];return Math.atan2(r.x-n.x,r.z-n.z)}var n5=e=>(e.length-2)*.5+Math.hypot(e.at(-1).x-e.at(-2).x,e.at(-1).z-e.at(-2).z);function r5(e,t,n,r=[]){let i=e=>{let n=nv(t,e);return{x:n.x,z:n.z}},a=hx(t,i(Cx(e,R(0,0,_x.clear))),i(n),i(e.pos),r);return a&&a.length>2?a.map(n=>{let r=wx(e,rv(t,R(n.x,0,n.z)));return{x:r.x,z:r.z}}):null}function i5(e,t){if(e.landing!==`landed`)return null;let n=C0(e.near),r=av(e.near),i=_x.hinge+_x.ramp*.94,a=Cx(e,R(0,-y2,i)),o=wx(e,z(n.pos,V(W(B(a,n.pos)),Tx(e,a)))).y,s=Math.asin(xx((bx(e)-o)/_x.ramp,-1,1));if(s<.12||s>.5)return null;let c={y:o,z:_x.hinge+_x.ramp*Math.cos(s)};if(r&&U(B(e.pos,r.pos))<75){let i=lv(n,W(B(e.pos,n.pos)))>0,a=t?r5(e,r,t):i?r5(e,r,rv(r,R(mx.x,0,mx.z)),[{x:mx.x+7,z:mx.z}]):null;if(a)return{path:a,foot:c,end:a.at(-1),length:_x.clear-_x.spot+n5(a)};if(i)return null}for(let t of[21,25,29])for(let i of[0,.35,-.35,.7,-.7]){let a={x:Math.sin(i)*t,z:Math.cos(i)*t},o=Cx(e,R(a.x,-y2,a.z)),s=W(B(o,n.pos));if(lv(n,s)>0||!Tb(n,o))continue;let l=bb(n,o,e.rot,e.clock);if(!(H(l.normal,s)<Math.cos(Y.steep)||Math.abs(U(B(e.pos,n.pos))-4.56-l.radius)>9)&&!(r&&[0,.25,.5,.75,1].some(t=>{let i=Cx(e,R(a.x*t,0,_x.clear+(a.z-_x.clear)*t)),o=z(n.pos,V(W(B(i,n.pos)),Tx(e,i)+Y.ride)),s=pv(r,o,t<1?1.6:3),c=lv(n,W(B(i,n.pos)))>0;return s&&!c&&t===1||vv(r,o,2.2)&&!c})))return{path:null,foot:c,end:a,length:_x.clear-_x.spot+Math.hypot(a.x,a.z-_x.clear)}}return null}function a5(e,t,n,r){let i=_x.clear-_x.spot,a=Math.max(0,r-i),o=Math.hypot(n.end.x,n.end.z-_x.clear),[s,c]=[n.end.x/o,(n.end.z-_x.clear)/o];if(e.kind===`jipe`){let t=e.rig??=n8();t.y=[0,0,0,0],t.spin=R(),t.steer=0,t.roll=-r}let l=r-i,{x:u,z:d}=n.path&&a>0?e5(n.path,a):{x:s*a,z:_x.spot+Math.min(r,i)+c*a},f=e=>bx(t)+(n.foot.y-bx(t))*xx((e-_x.hinge)/(n.foot.z-_x.hinge),0,1),[p,m]=[f(d-1.9),f(d+1.6)],h=Y.belly+(Y.ride-Y.belly)*(1-e.fold),g=Cx(t,R(u,Math.max((p+m)/2,f(d))+h,d)),_=G(t.rot,W(R(0,p-m,-3.5))),v=G(t.rot,W(R(0,3.5,p-m))),y=n.path?xx((l+1.8)/1.2,0,1):xx(a/3,0,1);if(y===0){e.pos=g,e.rot=g0(_,v);return}let b=C0(t.near);if(n.path){let r=e=>{let r=e5(n.path,l+e);if(l+e<0)return Cx(t,R(r.x,f(r.z)+h,r.z));let i=Cx(t,R(r.x,0,r.z));return z(b.pos,V(W(B(i,b.pos)),Tx(t,i)+h))},[i,a,o]=[r(-1.7),r(1.8),r(0)],s=d0(i,a,.5),c=W(B(o,b.pos)),u=z(o,V(c,Math.max(0,H(B(s,o),c)))),d=W(B(i,a)),p=W(B(c,V(d,H(c,d))));e.rig&&(e.rig.steer=xx(Sx(t5(n.path,l-1.7)-t5(n.path,l+1.8))*1.2,-.58,.58)),e.pos=d0(g,u,y);let m=W(d0(_,d,y)),x=W(d0(v,p,y));e.rot=g0(m,W(B(x,V(m,H(x,m)))));return}let x=W(B(Cx(t,R(u,0,d)),b.pos));e.pos=d0(g,z(b.pos,V(x,Ex(t,u,d,s,c)+h)),y);let S=W(d0(v,r>n.length-3?d0(x,bb(b,e.pos,e.rot,t.clock).normal,xx((r-n.length+3)/3,0,1)):x,y));e.rot=g0(W(B(_,V(S,H(_,S)))),S)}function o5(e,t,n){let r=e.dock;if(!r)return!0;e.clock+=n,e.vel=R(),e.height=Y.ride;let i=r.from;if(i&&i.t<1){i.t=Math.min(1,i.t+n/i.time);let a=i.t*i.t*(3-2*i.t),o=r.way.end,s=i.angle+Sx(Math.atan2(o.x,o.z)-i.angle)*a,c=Math.max(Math.min(i.far,17)+(17-Math.min(i.far,17))*Math.min(1,a*4),i.far+(Math.hypot(o.x,o.z)-i.far)*a),l=i.yaw+Sx(-i.yaw)*a;if(e.kind===`jipe`){let t=Sx(Math.atan2(o.x,o.z)-i.angle),r=Math.abs(t)<.15?0:Sx(i.angle+t*a+(t>0?-Math.PI/2:Math.PI/2)),s=e=>{let t=xx(e,0,1);return t*t*(3-2*t)};l=i.yaw+Sx(r-i.yaw)*s(i.t/.25),l+=Sx(-l)*s((i.t-.6)/.4);let c=e.rig??=n8();c.y=[0,0,0,0],c.roll+=(i.far+8)*Math.abs(t)/i.time*6*i.t*(1-i.t)*n}let u=C0(t.near),d=W(B(Cx(t,R(Math.sin(s)*c,0,Math.cos(s)*c)),u.pos)),f=z(u.pos,V(d,Ex(t,Math.sin(s)*c,Math.cos(s)*c,Math.cos(s),-Math.sin(s))+Y.ride));e.pos=d0(e.pos,f,xx(i.t*4,.05,1));let p=G(t.rot,R(-Math.sin(l),0,-Math.cos(l)));return e.rot=g0(W(B(p,V(d,H(p,d)))),d),e.burn=.5,!1}let a=_x.clear-_x.spot,o=e.kind===`picape`,s=r.s>a;e.folded=o&&!(r.out&&s),e.fold=xx(e.fold+(e.folded?n:-n)/Y.foldTime,0,1);let c=_x.pace;if(r.way.path){let e=r.s-a,t=e>-3?Math.abs(Sx(t5(r.way.path,e+2.5)-t5(r.way.path,e-2.5))):0,i=r.out?r.way.length-r.s:e,o=e>0?Math.min(11/(1+t*2.2),_x.pace+Math.max(0,r.out?e:i)*.9,r.out?1+i*1.6:1/0):_x.pace/(1+t*1.5);r.v+=xx(o*(r.join&&r.join.t<.6?.25:1)-r.v,-9*n,6*n),c=r.v}let l=c*n,u=r.s;r.out?t.ramp>=1&&(r.s=Math.min(r.way.length,r.s+l*xx(.25+r.s/2,0,1))):(!s||r.s-l>a||(e.fold>=1||!o)&&t.ramp>=1)&&(r.s=Math.max(0,r.s-l*xx(.25+r.s/2,0,1))),e.burn=s?.4:0;let d=_x.hinge-_x.spot;(u-d)*(r.s-d)<0&&(t.legs.sink+=r.out?.7:-.8),a5(e,t,r.way,r.s);let f=r.join;if(f&&f.t<1){f.t=Math.min(1,f.t+n/f.time);let t=f.t*f.t*(3-2*f.t);e.pos=d0(f.pos,e.pos,t);let r=G(e.rot,R(0,0,-1)),i=W(d0(f.roof,G(e.rot,R(0,1,0)),t)),a=W(G(h0(V(i,Math.atan2(H(u0(r,f.nose),i),H(r,f.nose))*(1-t))),r));e.rot=g0(a,W(B(i,V(a,H(i,a)))))}return!(r.out?r.s<r.way.length||e.fold>0:r.s>0)&&(e.dock=null,e.parked=!0,r.out||(t.cargo=!0),!0)}function s5(e,t,n){let r=t!==null&&e.slope>0&&(t.dock!==null||U(B(t.pos,e.pos))<60);e.ramp=xx(e.ramp+(r?n:-n)/_x.time,0,1)}var c5=[[0,0xf2ffff],[.16,0xa6f2ff],[.36,6472955],[.58,7313394],[.76,0xa77cee],[1.15,0xc77df0]],l5=new yi,u5=new yi;function d5(e,t){let n=0;for(;n<c5.length-2&&c5[n+1][0]<e;)n+=1;let[r,i]=c5[n],[a,o]=c5[n+1];return l5.setHex(i).lerp(u5.setHex(o),Math.min(1,Math.max(0,(e-r)/(a-r)))),l5.lerp(u5.setHex(t>0?0xffffff:3888328),Math.abs(t)).getHex()}var f5=(e,t)=>[.45,-.18,.1,-.3,.25,0,-.1,.35][(e*3+t*5)%8],p5=e=>new F(...e),m5=[[0,.86],[.13,1.02],[.27,1.14],[.42,.98],[.58,.72],[.72,.44],[.86,.4],[1,.02]],h5=new xs({vertexColors:!0,transparent:!0,opacity:.72,depthWrite:!1,side:2,toneMapped:!1}),g5=new xs({vertexColors:!0,transparent:!0,opacity:.8,depthWrite:!1,blending:2,toneMapped:!1}),_5=null,v5=class{radius;phase;group=new fi;shell;heart;bits;constructor(e,t){this.radius=e,this.phase=t,_5??={body:function(){let e=new q(p5);e.loft(m5.map(([e,t],n)=>((e,t,n)=>Array.from({length:8},(r,i)=>{let a=(i+n%2/2)/8*Math.PI*2;return[Math.cos(a)*t,Math.sin(a)*t,e]}))(e,t,n)),(e,t)=>d5((m5[e][0]+m5[e+1][0])/2,f5(e,t)*Math.min(1,e*.6+.2)),{shade:.1});for(let t=0;t<8;t+=1){let n=t/8*Math.PI*2,r=t%2?.33:.42,i=(e,t,r=0)=>[Math.cos(n)*e-Math.sin(n)*r,Math.sin(n)*e+Math.cos(n)*r,t];e.loft([[i(.88,.02,-.2),i(1,.02),i(.88,.02,.2)],[i(1.02,.22,-.3),i(1.24,.22),i(1.02,.22,.3)],[i(1.42,r,-.01),i(1.44,r),i(1.42,r,.01)]],(e,n)=>d5(.1+e*.18,f5(t,n+e)),{shade:.1})}return e.build()}(),shards:function(){let e=new q(p5);return[[.52,1.3,.4,.045],[.55,1.28,3.3,.045],[.72,1.05,1.5,.075],[.74,1.05,4.5,.07],[.7,1.1,5.7,.05],[.93,.7,2.3,.04],[.95,.72,5.2,.04],[1.12,.02,0,.06]].forEach(([t,n,r,i],a)=>{let o=Math.cos(r)*n,s=Math.sin(r)*n,c=(e,n)=>[0,1,2,3].map(r=>[o+Math.cos(r*Math.PI/2)*n,s+Math.sin(r*Math.PI/2)*n,t+e]);e.loft([c(-i*.7,.01),c(0,i*2.4),c(i*1.3,.01)],(e,n)=>d5(t,f5(a+e,n)),{shade:0})}),e.build()}()},this.shell=new I(_5.body,h5),this.heart=new I(_5.body,g5),this.bits=new I(_5.shards,h5),this.heart.renderOrder=3,this.shell.renderOrder=this.bits.renderOrder=4,this.group.add(this.heart,this.shell,this.bits)}update(e,t){if(this.group.visible=e>.15,!this.group.visible)return;let n=t+this.phase,r=1+.05*Math.sin(n*31)+.03*Math.sin(n*53),i=this.radius*Math.min(1,.55+e/(this.radius*12));this.shell.scale.set(i,i,e*r),this.shell.rotation.z=n*.9,this.heart.scale.set(i*.6,i*.6,e*.62*r),this.heart.rotation.z=-n*1.7,this.bits.scale.set(i*(1+.08*Math.sin(n*9)),i*(1+.08*Math.sin(n*9)),e*(1.02+.09*Math.sin(n*13))),this.bits.rotation.z=-n*1.3}},y5=.0021,b5=1048,x5=446,S5=823*y5,C5=([e,t,n])=>new F(e*y5,(b5-n)*y5,(x5-t)*y5),w5=(e,t,n)=>[(e*480+Math.min(479,Math.max(1,(t-95)*480/685)))/1920,1-Math.min(708,Math.max(1,(n-60)*720/1028))/720],T5=e=>t=>{let n=Math.max(1,e.findIndex(([e])=>e>=t)<0?e.length-1:e.findIndex(([e])=>e>=t)),[[r,i],[a,o]]=[e[n-1],e[n]];return i+(t-r)/(a-r)*(o-i)},E5=T5([[138,100],[300,255],[385,340],[500,455],[745,685],[800,812],[838,846],[1048,1075]]),e7=T5([[138,107],[325,268],[820,835],[1048,1068]]),t7=(e=null)=>(t,n)=>t.map(t=>{let[r,i,a]=[t.x/y5,x5-t.z/y5,b5-t.y/y5];return Math.abs(n.x)>.62?w5(2,i,a):e!==null&&n.y>.5?w5(3,431-r,e+(i-315)*.83):n.z>.2?w5(1,432+r,e7(a)):w5(0,431-r,E5(a))}),n7=1710877,r7=3421754,i7=5593180,a7=8218700,o7=0x9c2423;function s7(e){let t=new q(C5),n=(e,n,r,i=0xffffff)=>{t.plate(r.map(([t,n])=>[e,t,n]),[n-e,0,0],i,!0)},r=(e,n=0xffffff)=>{t.loft(e.map(([e,t])=>[...t,...[...t].reverse().filter(([e])=>e>0).map(([e,t])=>[-e,t])].map(([t,n])=>[t,n,e])),n,{shade:.12})};t.tex=t7(),n(150,228,[[108,1048],[765,1048],[765,1022],[725,992],[150,992],[108,1022]]),n(96,150,[[310,1e3],[425,880],[475,880],[570,1e3]]),n(0,112,[[285,845],[662,845],[640,905],[400,905]]),t.tex=null;for(let e of[215,640])t.box([-152,e-18,1002],[152,e+18,1036],r7),t.box([58,e-24,996],[88,e+24,1042],n7,!0);t.box([-48,400,900],[48,540,1012],n7),t.bar([[186,566,880],[186,612,925]],20,r7,{mirror:!0,sides:8}),t.bar([[186,612,925],[186,662,978]],11,i7,{mirror:!0,sides:8}),t.bar([[222,345,855],[226,370,910],[226,430,942],[226,490,925],[222,525,875]],6,n7,{mirror:!0,sides:6}),t.tex=t7(),n(196,212,[[400,775],[480,765],[540,735],[620,735],[718,795],[690,838],[400,845]]),t.loft([[[-205,690,795],[205,690,795],[205,690,840],[-205,690,840]],[[-196,722,795],[196,722,795],[190,700,840],[-190,700,840]]],0xffffff),n(205,236,[[250,760],[295,706],[370,706],[415,772],[560,786],[585,830],[560,857],[290,857],[250,818]]),n(208,230,[[322,720],[385,638],[445,638],[380,750]]);let i=(e,t)=>Array.from({length:12},(n,r)=>[e,318+Math.cos(r/6*Math.PI)*t,787+Math.sin(r/6*Math.PI)*t]);t.loft([i(234,55),i(246,55),i(252,46)],0xffffff,{mirror:!0}),t.tex=t7(595),t.loft([[392,765,775,805],[470,712,735,818],[545,668,705,822],[640,666,715,822],[700,688,742,815],[722,732,768,800]].map(([e,t,n,r])=>{let i=[[0,e,n],[62,e,n],[122,e,t],[180,e,t+10],[207,e,(t+r)/2],[196,e,r]];return[...i,...i.slice(1).reverse().map(([e,t,n])=>[-e,t,n])]}),0xffffff,{shade:.12}),t.tex=t7();let a=(e,t,n)=>[[e-14,n],[e,n-14],[e,t+26],[e-34,t]];if(r([[262,a(128,122,222)],[302,a(190,118,228)],[600,a(198,166,300)],[700,a(198,188,322)],[792,a(190,214,306)],[832,a(150,246,296)]]),r([[352,[[92,170],[92,118],[70,108]]],[400,[[148,170],[148,104],[110,88]]],[560,[[150,200],[150,142],[112,126]]],[612,[[96,200],[96,168],[70,158]]]]),r([[640,[[120,220],[120,172],[90,162]]],[700,[[172,230],[172,196],[130,180]]],[800,[[165,250],[165,214],[120,200]]],[822,[[90,250],[90,222],[70,212]]]]),r([[312,118,300,292,226],[345,172,345,318,232],[385,197,371,335,240],[430,190,373,346,248],[476,166,360,352,258],[502,184,374,362,264],[620,187,414,392,294],[700,172,434,412,312],[752,140,430,418,320]].map(([e,t,n,r,i])=>[e,[[0,r],[64,r],[t*.68,n],[t-12,n-22],[t,(n+i)/2],[t-12,i]]])),r([[138,[[72,230],[72,170]]],[172,[[104,236],[104,162]]],[250,[[116,236],[116,156]]],[300,[[134,232],[134,136]]]]),r([[177,[[70,168],[70,138],[40,132]]],[202,[[98,168],[98,126],[60,118]]],[290,[[112,168],[112,114],[66,104]]],[325,[[78,168],[78,128],[50,122]]]]),r([[150,[[0,292],[56,286],[62,234]]],[174,[[0,314],[52,308],[84,272],[84,234]].slice(0,3)],[228,[[0,328],[50,318],[90,280]]],[276,[[0,318],[50,312],[82,274]]],[303,[[0,288],[40,284],[60,240]]]]),n(88,116,[[232,190],[286,187],[294,198],[294,256],[284,263],[232,258]]),n(194,214,[[128,352],[200,345],[212,360],[212,422],[200,432],[135,428]]),n(194,220,[[148,474],[205,458],[232,480],[238,590],[222,602],[160,600]]),t.tex=null,t.bar([[208,214,480],[208,244,482],[208,262,505],[208,260,545],[208,230,566]],7,o7,{mirror:!0,sides:6}),t.bar([[122,180,258],[166,172,256],[186,168,274],[186,168,318]],6,n7,{mirror:!0,sides:6}),t.bar([[206,212,630],[214,206,690],[212,236,745]],7,n7,{mirror:!0,sides:6}),t.tex=t7(535),t.loft([212,222,285,295].map((e,t)=>[[315,632],[315,600],[332,586],[530,586],[568,612],[680,616],[712,592],[743,606],[743,628],[697,664],[560,664],[525,640]].map(([n,r])=>[e,n,t%3?r:r+(r<625?7:-5)])),0xffffff,{mirror:!0,shade:.12}),t.tex=null,e)t.bar([[253,636,616],[253,636,602]],27,n7,{mirror:!0,sides:10}),t.bar([[253,636,604],[253,634,560],[253,646,512]],13,r7,{mirror:!0,sides:6}),n(235,271,[[628,505],[645,482],[672,486],[684,506],[668,522],[636,524]],r7),n(248,258,[[672,520],[680,522],[674,546],[664,542]],o7),t.box([246,640,476],[260,652,484],o7,!0);else{t.box([222,578,600],[285,690,618],n7,!0),t.box([228,584,598],[279,684,601],729648,!0);for(let e=0;e<4;e+=1)t.box([234,596+e*16,597],[246+e*13%28,602+e*16,598],e===2?a7:3112880,!0);t.box([234,662,597],[273,678,598],1855340,!0)}let o=(e,n,r=0)=>{t.loft(e.map(([e,t,i])=>r?[[e,t,i-n],[e,t+5,i-n],[e,t+5,i+n],[e,t,i+n]]:[[e-n,t,i],[e+n,t,i],[e+n,t+6,i],[e-n,t+6,i]]),4012597,{mirror:!0,shade:.1})};return o([[92,306,312],[86,340,345],[66,350,400],[50,362,476],[28,386,570],[12,402,622]],15),o([[20,408,634],[96,440,655],[160,440,690],[190,415,735]],12,1),t.loft([[[-13,410,645],[13,410,645],[13,418,645],[-13,418,645]],[[-13,436,714],[13,436,714],[13,446,714],[-13,446,714]]],4012597),t.box([48,350,382],[84,364,420],i7,!0),t.box([34,366,474],[66,380,496],7764606,!0),t.plate([[-24,404,606],[24,404,606],[32,404,632],[22,404,654],[-22,404,654],[-32,404,632]],[0,14,0],8751501),t.box([-13,416,618],[13,421,642],5884159),t.bar([[126,226,266],[186,232,304],[194,304,600],[194,324,700]],5,a7,{mirror:!0}),t.build()}var c7=null;function l7(){return c7??=function(){let e=new ar;e.colorSpace=gt,e.anisotropy=4;let t=new cf().loadAsync(new URL(new URL(`cadeira-CLPYa3Hy.webp`,import.meta.url).href,``+import.meta.url).href).then(t=>{e.image=t,e.needsUpdate=!0}),n=new ad({map:e,vertexColors:!0,flatShading:!0,roughness:.7,metalness:.1,side:2});return n.onBeforeCompile=e=>{e.fragmentShader=e.fragmentShader.replace(`#include <emissivemap_fragment>`,`#include <emissivemap_fragment>
      totalEmissiveRadiance += diffuseColor.rgb * (0.35 + 1.2 * smoothstep(0.12, 0.35, diffuseColor.b - diffuseColor.r));`)},{pilot:new I(s7(!0),n),crew:new I(s7(!1),n),painted:t}}()}function u7(e,t,n=1,r=!1){let i=l7(),a=(r?i.pilot:i.crew).clone();a.userData.own=!0,a.scale.setScalar(n),a.position.set(t.x,t.y-S5*n,t.z),e.add(a)}var d7=.028,f7={along:700,height:366},p7=e=>new F(e[0]*d7,(f7.height-e[2])*d7,(e[1]-f7.along)*d7),m7={wide:.86,tall:.93,chine:90,pod:140,height:413},h7=e=>{let t=Math.abs(e.x)/d7,n=Math.min(1,Math.max(0,(t-m7.chine)/(m7.pod-m7.chine))),r=Math.min(t,m7.chine)*m7.wide,i=t<m7.pod?r+n*(m7.pod-m7.chine*m7.wide):t,a=(f7.height-m7.height)*d7;return new F(Math.sign(e.x)*i*d7,a+(e.y-a)*(m7.tall+(1-m7.tall)*n),e.z)},g7=e=>h7(p7(e)),_7=528.8571428571429,v7=4934478,y7=5723994,b7=3881790,x7=4342341,S7=2303015,C7=7698299,w7=0xb98f4d,T7=0xa8352c,E7=5228799,e9=2829101,t9=[[122,[[1,404],[2,404.5],[3,405],[4,406],[3,407.5],[1,408]]],[165,[[4,393],[9,396],[14,402],[24,409],[14,414],[5,416]]],[200,[[5,385],[14,389],[22,399],[38,410],[24,420],[8,423]]],[262,[[7,371],[23,376],[33,394],[61,411],[40,428],[14,433]]],[298,[[7.5,366.5],[26,372],[37.5,393],[70,411.5],[47,431.5],[16,437]]],[330,[[8,362],[29,368],[42,392],[78,412],[54,435],[18,441]]],[430,[[8,352],[29,360],[46,392],[88,413],[65,438],[22,445]]],[520,[[9,346],[28,354],[46,390],[90,414],[70,438],[24,445]]],[657,[[9,346],[28,353],[46,390],[90,415],[70,438],[24,445]]],[770,[[9,347],[27,354],[44,392],[88,418],[66,438],[22,444]]],[960,[[8,352],[24,358],[38,390],[60,420],[42,436],[16,440]]],[1120,[[6,370],[17,375],[27,397],[40,416],[26,424],[9,427]]],[1190,[[4,379],[12,383],[18,397],[26,408],[16,413],[6,415]]],[1262,[[1,392],[2.5,393],[4,395],[5,397],[3,399],[1,400]]]];function n9(e,t,n=.4){let r=0;for(;r<t9.length-2&&t9[r+1][0]<e;)r+=1;let[i,a]=t9[r],[o,s]=t9[r+1],c=(e-i)/(o-i),l=Math.min(4,Math.floor(t)),u=e=>[0,1].map(t=>a[e][t]*(1-c)+s[e][t]*c),[d,f]=[u(l),u(l+1)],[p,m]=[f[0]-d[0],f[1]-d[1]],h=Math.hypot(p,m)||1;return[d[0]+p*(t-l)+m/h*n,e,d[1]+m*(t-l)-p/h*n]}var r9=([e,t])=>S4(t.map(([t,n])=>[t,e,n])),i9=(e,t,n,r,i=12)=>Array.from({length:i},(a,o)=>[e+Math.sin((o+.5)/i*Math.PI*2)*r,t,n-Math.cos((o+.5)/i*Math.PI*2)*r]),a9={clean:0,top:344,under:688,sideClean:1032,side:1236},o9=(e,t,n)=>[(t-70)/1280,1-(a9[e]+n)/1536],s9=(e,t)=>(n,r)=>{let i=n.map(e=>{let[n,r,i]=t?[e.x+t.x,e.y+t.y,e.z+t.z]:[e.x,e.y,e.z];return[Math.abs(n)/d7,i/d7+f7.along,f7.height-r/d7]}),a=e(...[0,1,2].map(e=>(i[0][e]+i[1][e]+i[2][e])/3),r);return i.map(e=>a(...e))},c9=e=>(t,n)=>o9(e,n,t),l9=e=>(t,n,r)=>o9(e,n,r-276),u9=s9((e,t,n,r)=>r.y<-.25?c9(`under`):r.y>.5||t>940?c9(`clean`):l9(`sideClean`)),d9=s9((e,t,n,r)=>r.y<-.4?c9(`under`):r.y>.5?c9(`top`):l9(`side`)),f9=e=>s9((e,t,n,r)=>c9(r.y<0?`under`:`clean`),e),p9=s9((e,t,n,r)=>e>eS.x&&r.y>-.3?r.y>.6?c9(`clean`):l9(`side`):e>eS.x?c9(`under`):(e,t,n)=>o9(`under`,t,eS.x+Math.atan2(Math.abs(e-eS.x),Math.abs(n-eS.y)+.01)/Math.PI*76)),m9={tip:[0,257,370.5],ridge:[0,294,347.5],foot:[31,300,379],topF:[13,321,351],peak:[0,343,336.5],topM:[14,345,348.5],topB:[14,366,347.5],end:[0,366,337.5],sideB:[33,345,372],sill:[31,372,364],backF:[0,389,338],backS:[14,389,346],backL:[23,386,353],backD:[28,393,361],rearF:[0,428,340],rearS:[13,428,347],rearD:[27.5,423,359],low:[30,428,361],tail:[0,522,345],tailS:[18,522,348],tailD:[29,522,357]},h9=e=>e.split(`,`).map(e=>e.trim().split(` `).map(e=>m9[e])),g9=h9(`tip ridge foot, ridge peak topF, topF peak topM, peak end topB, peak topB topM, ridge topF foot, topF topM sideB, topF sideB foot, backF rearF rearS, backF rearS backS, backS rearS backL, backL rearS backD, rearS rearD backD`),_9=h9(`topM topB sideB, topB sill sideB, end backF backS, end backS topB, topB backS backL, topB backL sill, backL backD sill, sill backD low, backD rearD low, rearS low rearD, rearF tail tailS, rearF tailS rearS, rearS tailS low, low tailS tailD`),v9=[`tip ridge`,`tip foot`,`ridge foot`,`ridge topF topM topB end`,`topM sideB`,`foot sideB`,`backF backS backL backD rearD rearS rearF`],y9=8,b9=e=>415+(e-88)*.1,x9=[[40,640],[89,657],[143,768],[172,792],[172,1112],[141,1130],[116,1165],[27,1190],[12,1150],[12,700]],S9=[[196,772],[222,772],[251,938],[333,1065],[333,1087],[226,1087],[196,1087]],C9=[[226,1088],[333,1088],[333,1108],[318,1132],[273,1143],[228,1132]];function w9(e,t,n,r,i=v7){let[a,o]=[0,1].map(e=>t.reduce((t,n)=>t+n[e],0)/t.length),s=(e,n)=>t.map(([t,r])=>{let i=a+(t-a)*e;return[i,o+(r-o)*e,b9(i)+n]});e.loft([s(n,r),s(1,.8),s(1,-.8),s(n,-r)],e=>e===0?b7:i,{mirror:!0,shade:.07})}function T9(e,t,n,r,i=1.4){e.loft(t.map(([e,t,a])=>[[e,t,a-i],[e+n[0],t+n[1],a-r],[e+n[0],t+n[1],a+r],[e,t,a+i]]),w7,{mirror:!0,shade:.06})}var E9=e=>e.map(([e,t])=>[e,t,b9(e)]),eS={x:183,y:430},tS=(e,t,n)=>[eS.x+Math.sin(e)*n,t,eS.y-Math.cos(e)*n];function nS(e,[t,n],[r,i],a,o,s=1){let c=e=>[...Array.from({length:4},(r,i)=>tS(t+(n-t)*i/3,e,a+s)),...Array.from({length:4},(r,i)=>tS(n-(n-t)*i/3,e,a-3))];e.loft([c(r),c(i)],o,{mirror:!0,shade:.06})}var rS={root:[175,1066,392],top:[152,1112,282]},iS=[226,1087,b9(226)],aS=[[345,352],[411,351]],oS={nose:{a:471,hinge:428},main:{x:103,a:871,hinge:424}};function sS(e,t,n){let r=new q(e=>new F(e[0]*d7,-e[2]*d7,e[1]*d7)),i=_7-e-n;r.bar([[0,0,-6],[0,0,i*.55]],5.5,9145744,{sides:8}),r.bar([[0,0,i*.5],[0,0,i]],3.4,C7,{sides:8}),r.bar([[0,18,4],[0,1,i*.6]],2.2,C7,{sides:6});let a=Math.max(...t.map(Math.abs))+3;r.bar([[-a,0,i],[a,0,i]],2,C7,{sides:6});for(let e of t){let t=(t,n)=>Array.from({length:14},(r,a)=>[e+t,Math.cos(a/14*Math.PI*2)*n,i+Math.sin(a/14*Math.PI*2)*n]);r.loft([t(-4,n-4),t(-3.4,n),t(3.4,n),t(4,n-4)],e9,{shade:.06}),r.loft([t(-4.5,n*.5),t(4.5,n*.5)],C7,{shade:.06})}return r.build()}var cS=(e,t,n)=>{let r=Math.min(1,Math.max(0,(e-t)/(n-t)));return r*r*(3-2*r)},lS=class{group=new fi;seats=aS.map(([e,t])=>g7([0,e,t]));walks=[];stand=0;pace=0;cabin=g7([0,378,356]);screen=new I(new xu(17*d7,10.6*d7),new xs({color:793120}));glass=w4();lamps=new h6;skins=[];hot=new xs({vertexColors:!0,toneMapped:!1});flames=[];lifts=[];brakes=[];fins=[];flaps=[];gear=[];burn=0;aim={pitch:0,yaw:0,roll:0};painted;constructor(){let e=new ar;e.colorSpace=gt,e.anisotropy=4,this.painted=new cf().loadAsync(new URL(new URL(`caca-CuD-roul.webp`,import.meta.url).href,``+import.meta.url).href).then(t=>{e.image=t,e.needsUpdate=!0});let t=new ad({map:e,vertexColors:!0,flatShading:!0,roughness:.6,metalness:.15,emissive:1907998}),n=t.clone();n.side=2,this.skins.push(t,n);let r=function(){let e=new q(p7),t=new q(p7);return e.bend=t.bend=h7,e.box([-27,268,414],[27,436,418],2894634),e.box([-28,268,378],[-25,436,416],3684410),e.box([25,268,378],[28,436,416],3684410),e.box([-27,434,360],[27,438,416],2894634),aS.forEach(([n,r],i)=>{let a=n-34,o=i?20:19;e.loft([[[-o*.4,a-14,r+17],[o*.4,a-14,r+17],[o*.4,a-14,414],[-o*.4,a-14,414]],[[-o,a,r+13],[o,a,r+13],[o,a+2,412],[-o,a+2,412]]],3289653,{shade:.05});for(let t of[-1,1])e.box([t*17,a+2,392],[t*25,n+6,412],3815997);for(let e of[-1,1])t.box([e*11-5,a+1.4,r+17],[e*11+5,a+2.6,r+24],e<0?3121080:0xb9812c);for(let e=0;e<4;e+=1)for(let n of[-1,1])t.box([n*21-1.4,a+10+e*6,391.4],[n*21+1.4,a+12+e*6,392],[E7,w7,5820552,T7][e]);e.bar([[0,n-13,412],[0,n-15,392]],1.2,S7),e.box([-2,n-17,386],[2,n-13,393],1842206),e.box([-12,n-6,402],[12,n+16,414],S7)}),{room:e.build(),lights:t.build()}}(),i=new q(p7);i.bend=h7;let a=new I(i.sheet(g9,0xd09a30,.3).build(),this.glass);a.renderOrder=3,this.group.add(new I(function(){let e=new q(p7);e.bend=h7;let t=t=>{e.tex=t};t(u9),e.loft(t9.map(r9),(e,t)=>{let n=C4(t,6);return e>=3&&e<=5&&n<=0?-1:n<=0?y7:n===1?e%2?v7:5263443:n===2?v7:b7},{shade:.08}),t(null),e.bar([[0,124,406],[0,78,406]],1.1,C7,{end:.5}),e.box([-2,180,386.5],[2,186,390],E7),t(d9),e.sheet(_9,v7),t(null);for(let t of v9)e.bar(t.split(` `).map(e=>m9[e]),1.35,4737099,{mirror:!0,sides:6,shade:.05});T9(e,[180,235,300,365,430,520,657].map(e=>n9(e,3,.5)),[-7,0],3.4),e.box([-13,516,343],[13,554,350],w7),e.box([-9,521,342],[9,549,349],S7),e.box([-4,526,340.5],[4,540,346],C7),t(f9()),w9(e,x9,.84,y9),w9(e,S9,.8,6),t(null),T9(e,E9([[89,657],[143,768]]),[-7,7],8.8,2),T9(e,E9([[148,1123],[141,1130],[116,1165],[60,1181]]),[-5,-9],8.8,2),T9(e,E9([[249,931],[333,1065],[334,1086]]),[-7,7],6.6,2),t(d9),e.loft([[[24,706,438],[58,706,436],[58,752,436],[24,752,438]],[[30,712,449],[50,712,448],[50,746,448],[30,746,449]]],x7,{mirror:!0}),e.box([16,892,436],[40,922,444],C7,!0);let n=g7([0,725,346]).y-p7([0,725,346]).y;e.bend=e=>new F(e.x,e.y+n,e.z);let r=(e,t)=>Array.from({length:8},(n,r)=>{let i=(r+.5)/8*Math.PI*2;return[Math.cos(i)*e,725+Math.sin(i)*e,t]});e.loft([r(35,376),r(41,371),r(41,362)],w7,{shade:.08}),e.loft([r(39,363),r(39,344)],x7,{shade:.08}),e.loft([r(41,345),r(41,339),r(37,336)],w7,{shade:.08,caps:S7}),e.loft([r(34,337),r(31,333.5)],C7,{shade:.06}),e.loft([r(25,334),r(22,332)],S7),e.loft([r(14,332.5),r(11,330.5)],C7),t(null);for(let t of[-26,26])e.bar([[t,700,358],[t,657,358]],1.8,C7,{sides:6}),e.bar([[t,700,358],[t,682,358]],3.2,S7,{sides:6});e.bend=h7;for(let t of[899,913])e.bar([[6,t,343],[36,t,366],[68,t,402]],3,C7,{mirror:!0,sides:6});for(let[t,n]of[[36,366],[68,402]])e.box([t-6,893,n-5],[t+6,919,n+5],S7,!0);e.box([-13,896,339],[13,916,352],S7),t(d9),e.box([-15,882,327],[15,932,341],x7),t(null);for(let t of[-8,8])e.bar([[t,932,334],[t,852,334]],2.2,C7,{sides:6}),e.bar([[t,896,334],[t,872,334]],4,S7,{sides:6});let i=(e,t)=>i9(eS.x,e,eS.y,t);t(p9),e.loft([i(752,38),i(768,41),i(905,42),i(1060,42),i(1106,39)],(e,t)=>t%2?v7:t<3||t>9?y7:4408134,{mirror:!0,shade:.06,caps:-1}),t(null),e.loft([i(749,36.5),i(751,39.6),i(763,41.6),i(764,40)],w7,{mirror:!0,shade:.06,caps:-1}),e.loft([i(749,36.5),i(800,30)],S7,{mirror:!0,inside:!0,caps:-1,shade:.05}),e.loft([i(798,31),i(800,31)],1118483,{mirror:!0}),t(p9),e.loft([i(660,.4),i(705,11),i(750,24),i(790,28)],(e,t)=>t%2?5000271:4013376,{mirror:!0,shade:.06});for(let t=0;t<12;t+=1){let n=(t+.5)/12*Math.PI*2,r=(e,t)=>[tS(n-.23,e,t),tS(n,e,t+1.4),tS(n+.23,e,t),tS(n+.23,e,t-3),tS(n-.23,e,t-3)];e.loft([r(1104,39.5),r(1130,38),r(1156,32)],t%2?x7:b7,{mirror:!0,shade:.06})}return t(null),e.loft([i(1155,30),i(1126,26)],1845811,{mirror:!0,inside:!0,caps:-1,shade:.05}),e.loft([i(1122,27),i(1124,27)],856341,{mirror:!0}),e.loft([i(1125,13),i(1136,11),i(1142,4)],S7,{mirror:!0}),e.loft([[[170,935,470],[196,935,470],[196,985,470],[170,985,470]],[[174,941,475],[192,941,475],[192,979,475],[174,979,475]]],S7,{mirror:!0}),e.build()}(),n),a,new I(r.room,new ad({vertexColors:!0,flatShading:!0,roughness:.8,emissive:2104344})),new I(r.lights,new xs({vertexColors:!0,toneMapped:!1})),new I(function(){let e=new q(p7);for(let t of[-1.2,-.85,.38,.72,1.06,1.4])nS(e,[t-.13,t+.13],[1057,1073],42.2,E7,.8);for(let t=0;t<18;t+=1){let n=t/18*Math.PI*2,r=e=>[tS(n-.14,e,17),tS(n+.14,e,17),tS(n+.14,e,22),tS(n-.14,e,22)];e.loft([r(1125),r(1130)],E7,{mirror:!0,shade:0})}return e.build()}(),this.hot));for(let e of this.seats)u7(this.group,e,.76);this.screen.position.copy(g7([0,314,384])),this.screen.scale.setScalar(m7.wide),this.screen.rotation.x=-.05,this.group.add(this.screen);let o={fin:function(){let e=p7(rS.root),t=new q(t=>p7(t).sub(e)),n=(e,t)=>e.map(([e,n])=>[(e=>rS.root[0]+(392-e)/110*(rS.top[0]-rS.root[0]))(n)+t,e,n]),r=[[966,392],[1080,282],[1146,282],[1163,368],[1152,392]],i=e=>{let[t,n]=[1095,345];return r.map(([r,i])=>[t+(r-t)*e,i===392?392:n+(i-n)*e])};return t.tex=(e=>s9(()=>l9(`side`),e))(e),t.loft([n(i(.86),-3),n(r,-.7),n(r,.7),n(i(.86),3)],e=>e===1?w7:v7,{shade:.06}),t.build()}(),flap:function(){let e=p7(iS),t=new q(t=>p7(t).sub(e));t.tex=f9(e);let n=(e,t)=>C9.map(([n,r])=>[280+(n-280)*e,r<1090?r:1108+(r-1108)*e,b9(n)+t]);t.loft([n(.86,4),n(1,.8),n(1,-.8),n(.86,-4)],e=>e===0?b7:v7,{shade:.06}),t.tex=null;let r=E9([[333,1104],[318,1132],[273,1143],[229,1132]]);return t.loft(r.map(([e,t,n])=>[[e,t,n-1.4],[e-(e>300?5:0),t-9,n-5],[e-(e>300?5:0),t-9,n+5],[e,t,n+1.4]]),w7,{shade:.06}),t.build()}()},s={fin:T4(o.fin),flap:T4(o.flap)};for(let e of[1,-1]){let n=e>0?o:s,r=new I(n.fin,t);r.position.copy(p7([rS.root[0]*e,rS.root[1],rS.root[2]])),this.fins.push({mesh:r,axis:new F((rS.top[0]-rS.root[0])*e,110,0).normalize()});let i=new I(n.flap,t);i.position.copy(p7([iS[0]*e,iS[1],iS[2]])),this.flaps.push({mesh:i,x:e});let a=new v5(23*d7,e+3);a.group.position.copy(p7([eS.x*e,1140,eS.y])),this.flames.push({plume:a,x:e});let c=new v5(9*d7,e+1);c.group.position.copy(p7([eS.x*e,806,eS.y+40])),c.group.rotation.x=Math.PI-.35,this.brakes.push(c),this.group.add(r,i,a.group,c.group);for(let t of[[40*e,729,450],[eS.x*e,960,475]]){let e=new v5(8.5*d7,t[1]);e.group.position.copy(g7(t)),e.group.rotation.x=Math.PI/2,this.lifts.push(e),this.group.add(e.group)}this.lamps.add(this.group,p7([334*e,1066,b9(334)]),m6.red,1.1,`nav`),this.lamps.add(this.group,g7([44*e,226,409]),m6.head,1.1,`head`),this.lamps.add(this.group,uS(345,e),m6.amber,.45,`nav`)}this.lamps.add(this.group,g7([0,1264,396]),m6.white,1.6,`blink`),this.lamps.add(this.group,g7([0,600,448]),m6.red,1.8,`blink`,.7);let c=sS(oS.main.hinge,[-9,0,9],16);for(let[e,n,r]of[[sS(oS.nose.hinge,[-6,6],13),[0,oS.nose.a,oS.nose.hinge],0],[c,[oS.main.x,oS.main.a,oS.main.hinge],1],[c,[-oS.main.x,oS.main.a,oS.main.hinge],-1]]){let i=new I(e,t);i.position.copy(p7(n)),this.gear.push({mesh:i,y:i.position.y,x:r}),this.group.add(i)}}shine(e,t,n,r=0){this.lamps.update(e,t,n);for(let e of this.skins)e.emissiveIntensity=1-r*.65}update(e,t,n){let r=Math.max(cS(e.gear,0,.75),cS(e.hover,0,1)),i=1-r,a=1-Math.exp(-n*7);for(let t of[`pitch`,`yaw`,`roll`])this.aim[t]+=(e[t]-this.aim[t])*a;let{pitch:o,yaw:s,roll:c}=this.aim;this.burn+=((e.burn>.01?2+e.burn*(e.cruise?16:9):0)-this.burn)*(1-Math.exp(-n*6));let l=cS(e.reverse,0,1);this.hot.color.setScalar(.45+.55*Math.min(1,this.burn/4+e.lift));for(let{plume:n,x:r}of this.flames)n.update(Math.max(0,this.burn*(1+.45*r*s))*i*(1-l)*(1-.55*e.eco),t);for(let e of this.brakes)e.update(this.burn*.45*i*l,t);for(let n of this.lifts)n.update(3*e.lift*r,t);let u=e=>Math.max(-.45,Math.min(.45,e));for(let e of this.fins)e.mesh.quaternion.setFromAxisAngle(e.axis,u(s*.3)*i);for(let e of this.flaps)e.mesh.rotation.x=u(-o*.35+e.x*c*.35)*i;let d=cS(e.gear,.3,1),f=(1-d)*1.55;this.gear.forEach((t,n)=>{let r=e.legs?.list,i=r?n?r[n+1].y:(r[0].y+r[1].y)/2:0;t.mesh.visible=d>.01,t.mesh.position.y=t.y+i*d,n?t.mesh.rotation.z=-t.x*f:t.mesh.rotation.x=f})}},uS=(e,t)=>{let[n,r,i]=n9(e,2.4,1.5);return g7([n*t,r,i])},dS=(e,t)=>e.toLocaleString(`pt-BR`,{minimumFractionDigits:t,maximumFractionDigits:t});function fS(e){return e<1e3?`${dS(e,0)} m`:e<1e5?`${dS(e/1e3,1)} km`:e<1e9?`${dS(e/1e3,0)} km`:`${dS(e/1e9,2)} milhões de km`}function pS(e){return e<1e4?`${dS(e,0)} m/s`:`${dS(e/1e3,+(e<1e5))} km/s`}var mS={w:1024,h:512},hS={front:[0,0,512,256],side:[512,0,256,256],roof:[768,0,256,256],nav:[0,256,384,256],fly:[384,256,384,256],ship:[768,256,256,256]},gS=`#6fd0ff`,_S=`#e0b060`,vS=`#3d86ad`,yS=`#ff6a4d`,bS=`#0b30461c`,xS=`#04101ab8`,SS=[[27,238],[58,268],[64,334]],CS=5,wS=51,TS=-4,ES=60,eC=[[21,262],[45,285],[51,334]],tC=[[0,290,27],[-38,348,27],[38,348,27]],nC=2435117,rC=3817286,iC=1711136,aC=0xa9824a,oC=4169688,sC=class{pos=[];uv=[];add(e,[t,n,r,i]){let a=e.map(pC),o=[[t,n],[t+r,n],[t+r,n+i],[t,n+i]].map(([e,t])=>[e/mS.w,1-t/mS.h]);for(let e of[0,1,2,0,2,3])this.pos.push(a[e].x,a[e].y,a[e].z),this.uv.push(o[e][0],o[e][1]);return this}build(){let e=new go;return e.setAttribute(`position`,new ro(this.pos,3)),e.setAttribute(`uv`,new ro(this.uv,2)),e}},cC=([e,t],[n,r],i=10,a=13)=>{let o=Math.hypot(n-e,r-t),[s,c]=[(r-t)/o*a,-(n-e)/o*a];return[[e+s,t+c,i],[n+s,r+c,i],[n,r,0],[e,t,0]]},lC={nav:cC([-42,284],[-21.5,264.5]),below:cC([-13.5,262],[13.5,262]),fly:cC([21.5,264.5],[42,284]),ship:cC([49.5,300],[51,326],9,11)},uC=class{group=new fi;below;canvas=document.createElement(`canvas`);pen;picture;globe;spot;painted;drawn=-1;constructor(){this.canvas.width=mS.w,this.canvas.height=mS.h,this.pen=this.canvas.getContext(`2d`),this.picture=new cl(this.canvas),this.picture.colorSpace=gt;let{solid:e,glow:t}=function(){let e=new q(pC),t=new q(pC),n=(t,n,r)=>{e.face(t,n,r),e.face(t.map(([e,t,n])=>[-e,t,n]),[-n[0],n[1],n[2]],r)};e.face([[-64,236,TS],[64,236,TS],[64,392,TS],[-64,392,TS]],[0,1,0],1908772);for(let t=270;t<380;t+=20)e.box([-13,t,TS],[13,t+16,-3.5],2895926);n([[24,236,ES],[66,236,53],[66,392,53],[24,392,ES]],[0,-1,0],nC),e.face([[-24,318,ES],[24,318,ES],[24,392,ES],[-24,392,ES]],[0,-1,0],nC),n([[15,392,TS],[66,392,TS],[66,392,ES],[15,392,ES]],[0,0,-1],2830133),e.face([[-15,392,48],[15,392,48],[15,392,ES],[-15,392,ES]],[0,0,-1],2830133),e.bar([[-15.5,391,TS],[-15.5,391,42],[-10,391,48.5],[10,391,48.5],[15.5,391,42],[15.5,391,TS]],2,rC),t.bar([[-18.5,390,TS],[-18.5,390,43],[-11,390,51.5],[11,390,51.5],[18.5,390,43],[18.5,390,TS]],.5,oC),n([[64,334,TS],[64,392,TS],[64,392,54],[64,334,54]],[-1,0,0],nC);for(let n=336;n<384;n+=18){e.box([56,n,TS],[64,n+15,46],rC,!0);for(let r=-2;r<42;r+=8)e.box([55.4,n+2,r],[56.2,n+13,r+5],1382170,!0),t.box([55,n+3+(r+n)%7,r+1.6],[55.5,n+5+(r+n)%7,r+3],(r+n)%3?oC:aC,!0)}let r=[[0,238],...SS].map(([e,t])=>[e,t,0]);for(let t of[CS,wS])e.bar(r.map(([e,n])=>[e,n,t]),2.4,rC,{mirror:!0,sides:6,shade:.06});for(let[t,n]of SS)e.bar([[t,n,CS],[t,n,wS]],2.2,rC,{mirror:!0,sides:6,shade:.06});for(let e of[7.8,48.2])t.bar(r.map(([t,n])=>[t*.985,n+.8,e]),.35,oC,{mirror:!0,sides:3});e.bar([[24.5,244,57],[24.5,318,ES]],2,rC,{mirror:!0});for(let t of[243,318])e.bar([[-24.5,t,t<300?57:ES],[24.5,t,t<300?57:ES]],2,rC);for(let t of[340,366])e.bar([[0,t,59],[24,t,59],[62,t,wS],[63,t,TS]],2,rC,{mirror:!0});t.box([20,322,59.2],[22,390,59.7],0xbfe4ff,!0),t.box([14,292,-3.7],[14.8,390,-3.2],aC,!0);let i=r.map(([e,t])=>[e,t,4]),a=[[0,262,-1],...eC.map(([e,t])=>[e,t,-1])];for(let e=0;e<3;e+=1)n([i[e],i[e+1],a[e+1],a[e]],[0,1,0],iC),n([a[e],a[e+1],[a[e+1][0]*1.04,a[e+1][1]-3,TS],[a[e][0],a[e][1]-3,TS]],[-.3,0,1],2830133);e.bar(a,1,aC,{mirror:!0,sides:6});for(let t of Object.values(lC))for(let n=0;n<4;n+=1)e.bar([t[n],t[(n+1)%4]],.9,rC);for(let e=0;e<9;e+=1)for(let n of[-1,1])t.box([n*(47+e%3*2)-.6,288+Math.floor(e/3)*3.4,.2],[n*(47+e%3*2)+.6,289.6+Math.floor(e/3)*3.4,.9],[oC,aC,5820552,0xd84a38][(e*5+ +(n>0))%4]);return{solid:e.build(),glow:t.build()}}();this.group.add(new I(e,new ad({vertexColors:!0,flatShading:!0,roughness:.75,metalness:.1,emissive:2765112,side:2})),new I(t,new xs({vertexColors:!0,toneMapped:!1}))),this.painted=l7().painted;for(let e of tC)u7(this.group,pC(e),1,e[0]===0);let[n,r,i]=SS,a=([e,t],[n,r])=>[[e,t,wS],[n,r,wS],[n,r,CS],[e,t,CS]],o=([e,t])=>[-e,t],s=new I(new sC().add(a(o(n),n),hS.front).add(a(n,r),hS.side).add(a(r,i),hS.side).add(a(o(r),o(n)),hS.side).add(a(o(i),o(r)),hS.side).add([[-24,318,ES],[24,318,ES],[24,244,57],[-24,244,57]],hS.roof).build(),new xs({map:this.picture,transparent:!0,depthWrite:!1,side:2,toneMapped:!1}));s.renderOrder=6;let c=new sC().add(lC.nav,hS.nav).add(lC.fly,hS.fly).add(lC.ship,hS.ship);this.group.add(s,new I(c.build(),new xs({map:this.picture,side:2,toneMapped:!1}))),this.below=new I(new xu(27*dC,Math.hypot(10,13)*dC),new xs({color:793120})),this.below.position.copy(pC([0,255.5,5])),this.below.rotation.x=-Math.atan2(13,10),this.group.add(this.below),this.globe=new I(new vu(6*dC,2),new xs({color:5225727,wireframe:!0,transparent:!0,opacity:.45,depthWrite:!1,toneMapped:!1})),this.globe.position.copy(pC([29,257,16])),this.spot=new I(new bu(.9*dC),new xs({color:0xffc060,toneMapped:!1})),this.group.add(this.globe,this.spot),this.group.visible=!1}update(e,t){let n=C0(e.near),r=W(B(e.pos,n.pos)),i=G(m0(e.rot),r);this.globe.rotation.y=t*.25;let a=7+Math.min(5,Math.max(0,Math.log10(1+e.altitude/1e3)));this.spot.position.set(i.x,i.y,i.z).multiplyScalar(a*dC).add(this.globe.position),t-this.drawn<.125&&t>=this.drawn||(this.drawn=t,this.paint(e,i,t),this.picture.needsUpdate=!0)}paint(e,t,n){let r=this.pen,i=([e,t,n,i],a,o)=>{r.save(),r.beginPath(),r.rect(e,t,n,i),r.clip(),r.translate(e,t),r.clearRect(0,0,n,i),r.fillStyle=a,r.fillRect(0,0,n,i),o(n,i),r.restore()},a=(e,t,n,i,a=gS,o=`left`)=>{r.font=`600 ${i}px system-ui, sans-serif`,r.textAlign=o,r.fillStyle=a,r.fillText(e,t,n)},o=(e,t,...n)=>{r.strokeStyle=e,r.lineWidth=t,r.beginPath();for(let e=0;e<n.length;e+=2)r[e?`lineTo`:`moveTo`](n[e],n[e+1]);r.stroke()},s=(e,t)=>{for(let[n,r]of[[10,10],[e-10,10],[e-10,t-10],[10,t-10]]){let[i,a]=[n<e/2?22:-22,r<t/2?22:-22];o(gS,2,n+i,r,n,r,n,r+a)}},c=(e,t)=>{r.fillStyle=`#0a1c2a30`;for(let n=0;n<t;n+=4)r.fillRect(0,n,e,1.5)},l=U(e.vel),u=e.target?yv(e.target):null;i(hS.front,bS,(i,d)=>{c(i,d),r.fillStyle=xS,r.fillRect(0,14,i,32),u&&r.fillRect(i/2-120,d-38,240,28),s(i,d),n%1.2<.8&&(r.fillStyle=yS,r.beginPath(),r.arc(28,30,4,0,7),r.fill()),a(`PROA · AO VIVO`,40,35,13),a(pS(l),i-24,35,15,_S,`right`);let f=Math.atan2(t.x,t.y),p=Math.asin(Math.max(-1,Math.min(1,-t.z)));r.save(),r.translate(i/2,d/2),o(_S,2,-14,0,-6,0,0,7,6,0,14,0),r.rotate(f);for(let e=-3;e<=3;e+=1){let t=p*90+e*26;if(Math.abs(t)>88)continue;let n=e?34:74;o(e?vS:gS,e?1.5:2,-n,t,-22,t),o(e?vS:gS,e?1.5:2,22,t,n,t)}r.restore(),u&&a(`${u.name} · ${fS(U(B(u.pos,e.pos)))}`,i/2,d-18,14,_S,`center`)}),i(hS.side,bS,(e,t)=>{c(e,t),r.fillStyle=xS,r.fillRect(0,16,e,28),s(e,t);for(let n=1;n<8;n+=1)o(vS,1.5,e/2+(n-4)*24,t-14,e/2+(n-4)*24,t-(n%2?20:26));a(`LATERAL · AO VIVO`,24,34,12)}),i(hS.roof,bS,(e,t)=>{c(e,t),r.fillStyle=xS,r.fillRect(0,16,e,28),s(e,t),a(`TETO · AO VIVO`,24,34,12),o(vS,1.5,e/2-14,t/2,e/2+14,t/2),o(vS,1.5,e/2,t/2-14,e/2,t/2+14)}),i(hS.nav,`#051019`,(t,i)=>{let[o,s]=[t/2,i/2+6];for(let e of[34,68,102])r.strokeStyle=vS,r.lineWidth=1.5,r.beginPath(),r.arc(o,s,e,0,7),r.stroke();let c=n*1.6,l=r.createLinearGradient(o,s,o+Math.cos(c)*102,s+Math.sin(c)*102);l.addColorStop(0,`#6fd0ff00`),l.addColorStop(1,`#6fd0ff`),r.strokeStyle=l,r.lineWidth=3,r.beginPath(),r.moveTo(o,s),r.lineTo(o+Math.cos(c)*102,s+Math.sin(c)*102),r.stroke();let u=m0(e.rot);for(let t of[...y0,...iv.map(e=>({...yv(e.id),id:e.id,kind:`base`}))]){let n=G(u,B(t.pos,e.pos)),i=U(n);if(t.kind===`base`&&i>3e6)continue;let c=Math.hypot(n.x,n.z)||1,l=Math.min(102,Math.max(8,Math.log10(1+i/100)/7.4*102)),[d,f]=[o+n.x/c*l,s+n.z/c*l],p=t.id===e.target;r.fillStyle=p?_S:t.kind===`sol`?`#ffe9a8`:gS,r.beginPath(),r.arc(d,f,p?5:3.5,0,7),r.fill(),a(t.name.replace(`Estação `,``),d+(d>o+50?-8:8),f+4,12,p?_S:`#a9d8ee`,d>o+50?`right`:`left`)}r.fillStyle=_S,r.beginPath(),r.moveTo(o,s-8),r.lineTo(o+6,s+6),r.lineTo(o-6,s+6),r.fill(),a(`RADAR`,12,24,15),a(`Perto: ${C0(e.near).name}`,12,i-12,12,`#a9d8ee`)}),i(hS.fly,`#051019`,(t,n)=>{a(`VOO`,12,24,15),a(pS(l),12,78,38,`#e8f7ff`),[[`Altitude`,fS(e.altitude),gS],[`Alvo`,u?u.name:`Nenhum`,_S],[`Distância`,u?fS(Math.max(0,U(B(u.pos,e.pos))-u.radius)):`–`,_S]].forEach(([e,n,r],i)=>{a(e,12,118+i*28,16,`#7fa9bd`),a(n,t-60,118+i*28,17,r,`right`)});let i=Math.max(0,Math.min(1,e.landing?e.lift:Math.abs(e.throttle)));for(let e=0;e<16;e+=1)r.fillStyle=e/16<i?e>12?yS:gS:`#123246`,r.fillRect(t-40,n-24-e*13,26,9);let o=H(e.vel,W(B(e.pos,C0(e.near).pos)));a(`${o<-.5?`Descendo`:o>.5?`Subindo`:`Nivelada`} ${Math.abs(o)>.5?pS(Math.abs(o)):``}`,12,n-20,15,`#a9d8ee`)}),i(hS.ship,`#051019`,t=>{a(l0.arraia.toUpperCase(),12,24,15),r.save(),r.translate(t/2,26),r.scale(.135,.135);let n=[[20,75],[70,185],[95,380],[140,510],[219,577],[217,660],[110,742],[62,880],[30,1e3],[29,1070]];r.beginPath(),n.forEach(([e,t],n)=>r[n?`lineTo`:`moveTo`](e,t)),[...n].reverse().forEach(([e,t])=>r.lineTo(-e,t)),r.closePath(),r.fillStyle=`#0d2a3b`,r.fill(),r.strokeStyle=gS,r.lineWidth=9,r.stroke();let i=Math.min(1,Math.max(e.burn,e.lift));for(let e of[-1,1])r.fillStyle=i>.05?`rgba(111,208,255,${.35+i*.65})`:`#123246`,r.fillRect(e*298-46,550,92,172),r.strokeRect(e*298-46,550,92,172);e.cargo&&(r.fillStyle=_S,r.fillRect(-34,470,68,130)),e.ramp>0&&(r.fillStyle=yS,r.fillRect(-34,650,68,260*e.ramp)),r.restore(),[[`Trem`,e.gear>.99?`aberto`:e.gear>.01?`mexendo`:`fechado`],[`Rampa`,e.ramp>0?`aberta`:`fechada`],[`Porão`,e.cargo?l0[e.car]:`vazio`]].forEach(([n,r],i)=>{a(n,14,198+i*21,14,`#7fa9bd`),a(r,t-14,198+i*21,14,n===`Rampa`&&e.ramp>0?yS:gS,`right`)})})}},dC=.056,fC={along:715,height:-25.6},pC=e=>new F(e[0]*dC,(e[2]-fC.height)*dC,(e[1]-fC.along)*dC),mC=fC.height-4.56/dC,hC=1842463,gC=2763565,_C=3816253,vC=4408390,yC=6908783,bC=0xa9824a,xC=6079743,SC=(e,t)=>[e/1344,1-t/1520],CC=SC(1200,1200),wC=e=>[e.x/dC,e.z/dC+fC.along,e.y/dC+fC.height],TC=([e,t])=>SC(224+e,370+t),EC=([,e,t])=>SC(1292-(e-75)*1.21,435-t*1.21-180),ew=(e,t)=>{let n=t.y>.3?TC:t.y<-.8||Math.abs(t.z)>.93?()=>CC:EC;return e.map(e=>n(wC(e)))},tw=[[76,20,27,24,14,16],[100,42,33,23,20,8],[135,57,41,22,28,-4],[185,70,47,22,40,-14],[215,78,50,21,46,-27],[275,90,58,21,50,-52],[345,95,68,21,50,-80],[385,97,72,21,50,-82],[440,113,78,22,50,-82],[508,138,85,22,50,-64],[548,182,89,21,50,-58],[577,219,86,21,50,-58],[642,218,82,24,48,-58],[660,216,81,25,48,-55],[742,112,78,36,48,-38],[800,90,77,46,47,-24],[880,62,76,55,42,6],[930,47,75,60,35,30],[942,44,75,62,33,34],[965,38,75,64,28,38],[1e3,30,76,64,24,42],[1068,29,78,60,20,53]],nw=742,rw=930,iw=.34,aw=fC.height+vx.arraia/dC,ow=e=>aw+(e-nw)*Math.tan(iw);function sw([e,t,n,r,i,a]){let o=Math.max(r-41,r-(r-a)*.5),s=Math.max(i+3,t*.9-6);return S4([[1.5,n],[t*.42,n-(n-r)*.34],[t,r],[t-1,r-4],[t*.92,r-7],[s,o],[i+(s-i)*.25,a+(o-a)*.35],[i,a]].map(([t,n])=>[t,e,n]))}var cw=aw+4,lw={x:300,a:637},uw=([e,t,n])=>new F(e*dC,n*dC,-t*dC),dw=-.47,fw=[[-52,106],[40,106],[68,92],[78,62],[78,-44],[60,-82],[26,-106],[-46,-106],[-76,-84],[-82,-40],[-82,58],[-72,88]],pw=(e,t)=>{let[n,r]=[Math.cos(dw),Math.sin(dw)];return e.map(e=>{let[i,a,o]=[e.x/dC,-e.z/dC,e.y/dC];return Math.abs(t.x)>.55?SC(925+(a*n-o*r)*1.21,570-(a*r+o*n)*1.21):Math.abs(t.y)>.92?SC(890,580):t.z<0?SC(532+i*1.25,562-o*1.14):SC(702+i*1.45,578-o*1.3)})},mw=[{x:66,a:430,h:-52},{x:110,a:725,h:-10}];function hw(e){let t=new q(e=>new F(e[0]*dC,e[2]*dC,e[1]*dC)),n=mC-e;t.loft([[[-8,-20,14],[8,-20,14],[8,20,14],[-8,20,14]],[[-6,-10,n*.55],[6,-10,n*.55],[6,10,n*.55],[-6,10,n*.55]],[[-4,-5,n+9],[4,-5,n+9],[4,5,n+9],[-4,5,n+9]]],_C,{shade:.1}),t.box([-6.5,-9,n*.55-2],[6.5,9,n*.55+1],bC);for(let e of[-1,1])t.bar([[0,e*16,0],[0,e*6,n+8]],2.2,yC,{sides:6});return t.loft([[[-9,-16,n+9],[9,-16,n+9],[9,16,n+9],[-9,16,n+9]],[[-15,-25,n],[15,-25,n],[15,25,n],[-15,25,n]]],hC,{shade:.1}),t.build()}var gw=(e,t,n)=>{let r=Math.min(1,Math.max(0,(e-t)/(n-t)));return r*r*(3-2*r)},_w=class{group=new fi;seats=tC.map(([e,t,n])=>pC([e,t,n+cw]));walks=[[-8,8,268,386],[-26,26,316,334],[-9,9,380,405],[-50,50,397,405],[44,50,397,735],[-50,-44,397,735]].map(([e,t,n,r])=>[e*dC,t*dC,(n-fC.along)*dC,(r-fC.along)*dC]);stand=(aw+32-fC.height)*dC;pace=4;cabin=pC([0,330,52+cw]);glass=w4();screen;painted;cab=new uC;outside=new fi;store;door;lamps=new h6;skins=[];hot=new xs({vertexColors:!0,toneMapped:!1});pods=[];feet=[];aim={pitch:0,yaw:0,roll:0};burn=0;open=0;constructor(){let e=new ar;e.colorSpace=gt,e.anisotropy=4;let t=this.cab.painted;this.painted=new cf().loadAsync(new URL(new URL(`arraia-hfk8Mzkd.webp`,import.meta.url).href,``+import.meta.url).href).then(n=>(e.image=n,e.needsUpdate=!0,t));let n=new ad({map:e,vertexColors:!0,flatShading:!0,roughness:.62,metalness:.15,emissive:1447447});n.onBeforeCompile=e=>{e.fragmentShader=e.fragmentShader.replace(`#include <emissivemap_fragment>`,`#include <emissivemap_fragment>
        totalEmissiveRadiance += diffuseColor.rgb * 0.8 * smoothstep(0.12, 0.35, diffuseColor.b - diffuseColor.r);`)};let r=new ad({vertexColors:!0,flatShading:!0,roughness:.6,metalness:.2,emissive:1447447});this.skins.push(n,r);let i=new ad({vertexColors:!0,flatShading:!0,roughness:.8,emissive:2764598,side:2});this.outside.add(new I(function(){let e=new q(pC);e.tex=ew,e.loft(tw.map(sw),(e,t)=>C4(t,8)===7&&tw[e][0]>=nw&&tw[e][0]<rw?-1:vC),e.tex=null,e.loft([[[-20,1067,73],[20,1067,73],[20,1067,58],[-20,1067,58]],[[-20,1069.5,73],[20,1069.5,73],[20,1069.5,58],[-20,1069.5,58]]],hC),e.loft([[[-14,940,74],[14,940,74],[14,940,90],[-14,940,80]],[[-17,1058,74],[17,1058,74],[17,1058,84],[-17,1058,84]]],_C,{shade:.1});for(let t of[11,27])e.box([t,857,74],[t+13,891,82],_C,!0);for(let[t,n,r]of[[36,768,71],[36,792,71],[44,416,65],[52,434,60]])e.plate([[t-13,n,r],[t-5,n-9,r+1],[t+9,n-7,r-2],[t+13,n+2,r-3],[t+4,n+9,r-2],[t-9,n+8,r]],[0,0,3.5],_C,!0);let t=(e,t)=>Array.from({length:10},(n,r)=>{let i=(r+.5)/10*Math.PI*2;return[e,637+Math.cos(i)*t,Math.sin(i)*t]});e.loft([t(196,20),t(221,20),t(222,30),t(239,30),t(240,21),t(256,21)],e=>e===2?_C:e%2?yC:gC,{mirror:!0,shade:.12}),e.box([176,590,-44],[196,622,-22],_C,!0);for(let t of[-31,-38])e.bar([[186,596,t],[186,545,t]],2.6,yC,{mirror:!0,sides:6});e.box([192,598,-40],[206,612,-28],gC,!0),e.loft([[[56,560,-64],[84,560,-46],[84,560,-24],[56,560,-30]],[[56,650,-58],[84,650,-42],[84,650,-20],[56,650,-28]]],_C,{mirror:!0,shade:.1}),e.loft([[[60,649,-54],[80,649,-41],[80,649,-24],[60,649,-31]],[[60,651.5,-54],[80,651.5,-41],[80,651.5,-24],[60,651.5,-31]]],hC,{mirror:!0});for(let[t,n,r,i,a]of[[92,330,420,-14,14],[100,425,505,-16,12]])e.loft([[[t-10,n,i],[t+5,n+8,i+5],[t+5,n+8,a-4],[t-10,n,a]],[[t+(r-n)*.3-10,r,i],[t+(r-n)*.3+8,r-6,i+5],[t+(r-n)*.3+8,r-6,a-4],[t+(r-n)*.3-10,r,a]]],_C,{mirror:!0,shade:.12});let n=(t,n)=>{let r=[0,1,2].map(e=>t.reduce((t,n)=>t+n[e],0)/t.length),i=(e,n)=>t.map(t=>[r[0]+(t[0]-r[0])*e+n,t[1]*e+r[1]*(1-e),r[2]+(t[2]-r[2])*e]);e.tex=(e,t)=>Math.abs(t.x)>.2||Math.abs(t.y)>.2?e.map(e=>{let[t,n]=wC(e);return TC([t,Math.min(1085,n),0])}):e.map(()=>CC),e.loft([i(.82,-n),i(1,-.6),i(1,.6),i(.82,n)],vC,{mirror:!0}),e.tex=null};return n([[27,962,72],[28,1034,68],[134,1096,203],[132,1082,205]],4),n([[26,950,50],[26,1002,50],[122,1046,-22],[120,1034,-20]],3),e.build()}(),n)),this.store=new I(function(){let e=new q(pC),t=(e,t,n)=>S4([[22,e,66],[t,e,54],[t,e,n]]);e.loft([t(397,58,aw),t(430,63,aw),t(660,63,aw),t(nw,52,aw)],(e,t)=>{let n=C4(t,3);return n===2?3356218:n===1?4869716:3948614},{inside:!0,caps:-1,shade:.06}),e.loft(tw.filter(([e])=>e>=nw&&e<=rw).map(([e,,,,n,r])=>t(e,Math.max(n-.6,38),r)),(e,t)=>C4(t,3)===2?-1:3948614,{inside:!0,caps:-1,shade:.06}),e.face([[-52,nw,aw],[52,nw,aw],[48,nw,-38],[-48,nw,-38]],[0,0,1],gC);for(let t=440;t<=640;t+=40)e.bar([[62,t,aw],[62,t,53],[22,t,65],[0,t,65]],1.8,yC,{mirror:!0});for(let t of[22,36])e.bar([[t,404,aw+.6],[t,nw,aw+.6]],.8,bC,{mirror:!0});let n=aw+52;for(let t of[-1,1])e.face([[15*t,397,aw],[58*t,397,aw],[58*t,397,54],[22*t,397,66],[15*t,397,66]],[0,1,0],3422785);e.face([[-15,397,n],[15,397,n],[15,397,66],[-15,397,66]],[0,1,0],3422785),e.bar([[-16,398,aw],[-16,398,n],[16,398,n],[16,398,aw]],1.6,bC);for(let t of yx){let n=t/dC+fC.along;for(let t of[-52,52])e.box([-40,n+t-1,aw],[40,n+t+1,aw+.3],bC)}for(let t of[58])for(let n=450;n<640;n+=40)e.box([t,n+6,aw+6],[62.5,n+30,aw+26],2895926,!0);return e.build()}(),i),this.door=new I(function(){let e=pC([0,nw,aw]),t=new q(t=>pC(t).sub(e)),n=tw.filter(([e])=>e>=nw&&e<=rw);t.loft(n.map(([e,,,,t,n])=>{let r=Math.max(ow(e),n+1),i=Math.max(t,39);return[[-i,e,r],[i,e,r],[t,e,n],[-t,e,n]]}),gC,{shade:.08});for(let e of[24,36])t.bar([[e,745,aw+1],[e,926,ow(rw)+.6]],1,yC,{mirror:!0});for(let e=754;e<924;e+=14)t.bar([[-38,e,ow(e)+.4],[38,e,ow(e)+.4]],.7,e%28<14?bC:_C);return t.build()}(),r),this.door.position.copy(pC([0,nw,aw])),this.screen=this.cab.below,this.cab.group.position.y=cw*dC,this.group.add(this.outside,this.store,this.door,this.cab.group);let a=function(){let e=new q(uw),t=(e,t)=>fw.map(([n,r])=>[e,n*t,r*t]);e.tex=pw,e.loft([t(-47,.8),t(-40,.96),t(-22,1),t(27,1),t(33,.97)],vC),e.loft([t(32,.9),t(35,.93),t(48,.89),t(52,.8)],vC),e.tex=null;let n=new q(uw);for(let t of[1,-1]){let r=(e,n)=>[[-17*n,e,t*(46+32*n)],[17*n,e,t*(46+32*n)],[12*n,e,t*(46-32*n)],[-12*n,e,t*(46-32*n)]];e.loft([r(-78,1.12),r(-92,1.12),r(-94,1),r(-84,.86)],e=>e===0?_C:e===1?yC:hC,{shade:.1,caps:hC}),n.loft([r(-84.4,.7),r(-85,.7)],xC,{shade:0})}for(let t=0;t<fw.length;t+=1){let[n,r]=[fw[t],fw[(t+1)%fw.length]];e.bar([[38,n[0]*.93,n[1]*.93],[38,r[0]*.93,r[1]*.93]],1.3,bC)}return{solid:e.build(),hot:n.build()}}(),o={solid:T4(a.solid),hot:T4(a.hot)};for(let e of[1,-1]){let t=new fi;t.position.copy(pC([lw.x*e,lw.a,0]));let r=e>0?a:o;t.add(new I(r.solid,n),new I(r.hot,this.hot));let i=[46,-46].map(n=>{let r=new v5(21*dC,e+n);return r.group.position.copy(uw([0,-88,n])),t.add(r.group),r});this.pods.push({group:t,plumes:i,x:e}),this.outside.add(t),this.lamps.add(this.outside,pC([217*e,600,22]),e>0?m6.green:m6.red,1.9,`nav`),this.lamps.add(this.outside,pC([40*e,108,12]),m6.head,1.9,`head`),this.lamps.add(this.outside,pC([133*e,1094,205]),m6.red,1.6,`blink`,e>0?0:.7)}this.lamps.add(this.outside,pC([0,552,92]),m6.white,2.6,`blink`,.35);for(let e of mw){let t=hw(e.h);for(let n of[1,-1]){let i=new I(t,r);i.position.copy(pC([e.x*n,e.a,e.h])),this.feet.push({mesh:i,y:i.position.y}),this.outside.add(i)}}}within(e,t,n){this.outside.visible=!e,this.cab.group.visible=e,this.store.visible=e||this.open>0,e&&this.cab.update(t,n)}shine(e,t,n,r=0){this.lamps.update(e,t,n);for(let e of this.skins)e.emissiveIntensity=1-r*.65}update(e,t,n){let r=1-Math.exp(-n*5);for(let t of[`pitch`,`yaw`,`roll`])this.aim[t]+=(e[t]-this.aim[t])*r;let i=Math.max(gw(e.gear,0,.75),gw(e.hover,0,1)),a=gw(e.reverse,0,1)*(1-i);this.burn+=((e.burn>.01?4+e.burn*(e.cruise?32:18):0)-this.burn)*(1-Math.exp(-n*5));let o=e.gear>.99&&e.lift<.05&&e.speed<.5,s=Math.min(.25,Math.max(-.25,e.slide*.25))*i,c=this.burn*(1-i)+9*e.lift*i;for(let r of this.pods){let l=(this.aim.pitch*.16+r.x*this.aim.roll*.2)*(1-i),u=o?dw:i*(Math.PI/2+e.down)-s+a*Math.PI*.86+l;r.group.rotation.x+=(u-r.group.rotation.x)*(1-Math.exp(-n*4));for(let n of r.plumes)n.update(Math.max(0,c*(1+.4*r.x*this.aim.yaw)*(1-.5*e.eco)),t)}this.hot.color.setScalar(.03+.97*Math.min(1,c/4)),this.open=e.ramp;let l=e.ramp*e.ramp*(3-2*e.ramp);this.door.rotation.x=l*(iw+e.slope);let u=gw(e.gear,.2,1);this.feet.forEach((t,n)=>{t.mesh.visible=u>.01,t.mesh.position.y=t.y+(e.legs?.list[n]?.y??0)*u+(1-u)*72*dC})}},vw=[...[-1,1].flatMap(e=>[[e*2,.3,-8,e,0,0],[e*2,.3,7,e,0,0],[e*1.4,1.6,-5,0,1,0],[e*1.4,1.6,6,0,1,0],[e*1.4,-1.6,-5,0,-1,0],[e*1.4,-1.6,6,0,-1,0],[e*1.8,.5,-8,0,0,-1],[e*1.8,.5,9,0,0,1]])],yw=class{group=new fi;jets;constructor(){let e=new pl(.75,.1,1,10,4,!0).translate(0,.5,0),t=e.getAttribute(`position`),n=new Float32Array(t.count*3);for(let e=0;e<t.count;e+=1)n.fill((1-t.getY(e))**1.6,e*3,e*3+3);e.setAttribute(`color`,new eo(n,3)),this.jets=vw.map(([t,n,r,i,a,o])=>{let s=new xs({color:0xdfeeff,vertexColors:!0,transparent:!0,blending:2,depthWrite:!1,side:2}),c=new I(e,s);return c.position.set(t,n,r),c.quaternion.setFromUnitVectors(new F(0,1,0),new F(i,a,o)),c.visible=!1,this.group.add(c),{mesh:c,mat:s,on:0}})}fit(e){this.group.scale.set(e?2.6:1,e?1.9:1,e?2.2:1)}update(e,t,n){this.jets.forEach((r,i)=>{let[,,a,o,s,c]=vw[i],l=Math.min(1,Math.max(0,-(e.x*o+e.y*s+e.z*c)+t*o*(a<0?1:-1)));if(r.on+=(l-r.on)*(1-Math.exp(-n*18)),r.mesh.visible=r.on>.04,!r.mesh.visible)return;let u=.85+Math.random()*.3;r.mesh.scale.set(.7+r.on*.5,(1.2+r.on*2.6)*u,.7+r.on*.5),r.mat.opacity=Math.min(1,r.on*1.2)*.6})}},bw=.06,xw={along:245,height:563},Sw=e=>new F(e[0]*bw,(xw.height-e[2])*bw,(e[1]-xw.along)*bw),Cw=e=>new F(e[0]*bw,e[2]*bw,e[1]*bw),ww=(e,t,n)=>[e*.95,n,639-(322-t)/1.138],Tw=6315870,Ew=7236971,eT=4539719,tT=2500395,nT=0xb98f4d,rT=7031362,iT=0xd19a2c,aT=5987424,oT=3092531,sT=[[100,[[13,526],[24,533],[33,556],[48,567],[44,600],[28,615]]],[130,[[14,514],[29,522],[40,552],[66,562],[50,599],[30,617]]],[178,[[14,505],[33,511],[46,544],[82,557],[54,597],[31,617]]],[215,[[14,502],[34,509],[46,540],[79,555],[54,594],[31,617]]],[270,[[14,502],[31,509],[42,533],[65,546],[48,588],[29,614]]],[310,[[13,503],[28,509],[38,528],[54,539],[42,576],[27,599]]],[350,[[13,504],[25,509],[34,523],[45,532],[36,551],[24,565]]],[385,[[13,505],[22,509],[31,519],[37,525],[30,537],[20,544]]],[428,[[12,508],[20,510],[27,516],[30,521],[25,528],[16,532]]]];function cT(e,t,n=.5){let r=0;for(;r<sT.length-2&&sT[r+1][0]<e;)r+=1;let[i,a]=sT[r],[o,s]=sT[r+1],c=(e-i)/(o-i),l=Math.min(4,Math.floor(t)),u=t-l,d=e=>(a[l][e]*(1-u)+a[l+1][e]*u)*(1-c)+(s[l][e]*(1-u)+s[l+1][e]*u)*c,f=d(0),p=d(1),m=[f,(p-560)*1.4],h=Math.hypot(...m)||1;return[f+m[0]/h*n,e,p+m[1]/h*n]}var lT=[[101,[[13,526],[24,533],[33,557],[30,580]]],[84,[[13,533],[23,541],[30,561],[27,582]]],[68,[[12,542],[20,550],[25,566],[22,583]]],[58,[[9,554],[14,560],[18,573],[15,585]]],[51,[[6,566],[8,571],[9,577],[7,584]]]],uT=(e,t)=>{let n=C4(t,4);return e<4&&n>=-1&&n<=2},dT=[[105,1.12],[118,1.12],[124,1.8],[111,1.86]],fT=e=>e.map(([e,t])=>new P(e/20,t)),pT=(e,t)=>S4(t.map(([t,n])=>[t,e,n])),mT=[[128,[[13,516],[28,524],[38,551],[56,563],[54,581]]],[180,[[13,507],[32,513],[42,545],[57,556],[55,581]]],[240,[[13,505],[31,512],[41,540],[50,553],[48,581]]],[258,[[13,505],[30,512],[38,530],[38,552],[38,581]]],[270,[[13,505],[29,512],[38,530],[38,552],[38,581]]],[300,[[12,506],[27,512],[37,531],[38,551],[38,571]]],[345,[[12,507],[24,513],[32,524],[37,534],[34,552]]],[385,[[11,508],[20,512],[28,520],[33,526],[28,537]]]],hT={hinge:[0,270,581],tip:[385,540]},gT=Math.atan2(hT.hinge[2]-hT.tip[1],hT.tip[0]-hT.hinge[1]),_T=Math.hypot(hT.hinge[2]-hT.tip[1],hT.tip[0]-hT.hinge[1]),vT=[[-15,84,7.5],[15,84,7.5],[-22,116,9],[22,116,9]],yT=[{root:[25,399,512],tip:[57,399,486],shape:[[24,378,512],[28,420,512],[57,432,486],[57,412,486]],thick:[2.2,0,1.6],color:Tw,move:[-.55,-.55,0,0]},{root:[29,402,520],tip:[69,402,522],shape:[[28,380,520],[28,424,520],[68,428,522],[70,412,522]],thick:[0,0,2.4],color:eT,move:[-.55,0,.55,0]},{root:[70,203,576],tip:[114,193,568],shape:[[70,202,575],[70,228,578],[114,215,570],[114,191,566]],thick:[0,0,2.6],color:8025969,move:[0,0,.6,.45]},{root:[74,339,559],tip:[97,334,562],shape:[[74,338,558],[74,366,561],[97,359,563],[97,333,560]],thick:[0,0,2.6],color:8025969,move:[-.3,0,.6,.45]},{root:[34,119,548],tip:[84,133,541],shape:[[30,104,549],[30,134,549],[84,143,541],[84,127,541]],thick:[0,0,2.2],color:Tw,move:[.55,0,0,0],hides:!0}],bT={x:50,y:604,end:285},xT=(e,t)=>Array.from({length:e},(n,r)=>[Math.cos((r+.5)/e*Math.PI*2)*t,Math.sin((r+.5)/e*Math.PI*2)*t]),ST=(e,t,n,r=.42,i=.4)=>[[n,t*(1-r)],[n*(1-i),t],[-n*(1-i),t],[-n,t*(1-r)],[-n,-t*(1-r)],[-n*(1-i),-t],[n*(1-i),-t],[n,-t*(1-r)]].map(([t,n])=>[t,n,e]),CT=e=>t=>Cw([t[0]*e,t[1],t[2]]),wT=[[1,169],[-1,169],[1,309],[-1,309]],TT=567,ET=144,eE={front:21,rear:-17},tE=e=>e*e*(3-2*e),nE=(e,t,n)=>tE(Math.min(1,Math.max(0,(e-t)/(n-t)))),rE=class{group=new fi;seats=vT.map(([e,t])=>Sw([e,t+10,540]));walks=[[-10,10,76,83],[-6,6,80,106],[-25,25,104,113],[-11,11,110,140],[-19,19,137,176],[-36,36,174,252],[-32,32,248,268]].map(([e,t,n,r])=>[e*bw,t*bw,(n-xw.along)*bw,(r-xw.along)*bw]);stand=Sw([0,0,543]).y;pace=3.5;cabin=new F(0,1.9,-7);screen=new I(new xu(16*bw,10*bw),new xs({color:793120}));glass=w4();lamps=new h6;skins=[];lens=new xs({vertexColors:!0});shine(e,t,n,r=0){this.lamps.update(e,t,n);for(let e of this.skins)e.emissiveIntensity=1-r*.65;this.lens.color.setScalar(.3+.9*Math.max(e,t*.5))}pods=[];legs;ramp=new fi;tongue;painted;belly=[];tail=[];fins=[];burn=0;aim={pitch:0,yaw:0,roll:0,slide:0,down:0,air:0};constructor(){let e=new ad({vertexColors:!0,flatShading:!0,roughness:.62,metalness:.15,emissive:1907998}),t=e.clone();t.side=2,this.skins.push(e,t);let n=function(){let e=new q(Sw),t=new q(Sw);e.plate([[-15,60,581],[15,60,581],[26,84,581],[29,100,581],[44,104,581],[54,130,581],[-54,130,581],[-44,104,581],[-29,100,581],[-26,84,581]],[0,0,1.5],3881270),e.loft(mT.map(([e,t])=>pT(e,t)),(e,t)=>{let n=C4(t,5);return n===4?e>=4?-1:3881270:n<=0?5196613:n===3?6117455:e%2?5722697:5393991},{caps:-1,inside:!0});let n=mT.at(-1);e.loft([pT(385,n[1]),pT(386,n[1])],5722956);for(let[t,n]of[mT[0],mT[1],mT[2],mT[3]])e.bar(n.map(([e,n])=>[e-.4,t,n]),1.1,7169887,{mirror:!0}),e.bar([[-n[0][0],t,n[0][1]+.4],[n[0][0],t,n[0][1]+.4]],1.1,7169887);for(let t of[12,28])e.box([t,134,580.4],[t+1.5,268,581],aT,!0);for(let e of[146,200,262])t.box([-5,e,509],[5,e+22,510],0xffdca0);let r=[mT[4],mT[5],mT[6],mT[7]].map(([e,t],n)=>[[t[4][0],e,t[4][1]],[sT[4+n][1][4][0],sT[4+n][0],sT[4+n][1][4][1]]]);for(let t=0;t+1<r.length;t+=1){let[[n,i],[a,o]]=[r[t],r[t+1]];e.plate([n,i,o,a],[0,0,.6],4538941,!0)}e.plate([[-38,268,581],[38,268,581],[47,268,588],[28,268,613],[-28,268,613],[-47,268,588]],[0,1.5,0],tT),e.box([34,100,565],[45,131,581],5722698,!0),e.box([24,134,564],[55,169,581],5722698,!0);for(let[t,n,r]of vT)e.box([t-r*.7,n+1,567.5],[t+r*.7,n+18,581],3354669);e.plate([[-9,71,554.5],[9,71,554.5],[9,74,567],[-9,74,567]],[0,-1.6,0],2500395),e.box([-2,69,562],[2,71,569],3354669),e.loft([[[-14,60,569],[14,60,569],[14,60,581],[-14,60,581]],[[-19,70,567],[19,70,567],[19,68,581],[-19,68,581]]],3815735);for(let n of[-12,12])t.box([n-5,70,568.5],[n+5,70.8,574],5818600),e.bar([[n,71,576],[n,77,569]],.8,aT),e.bar([[n-3,77,566],[n-3,77,569],[n+3,77,569],[n+3,77,566]],.9,tT);return{room:e.build(),lights:t.build()}}(),r=new I(function(){let e=new q(Sw);return e.loft(lT.map(([e,t])=>pT(e,t)),(e,t)=>uT(e,t)?iT:-1,{shade:.5,caps:-1}),e.sheet(hu.triangulateShape(fT(dT),[]).map(e=>e.map(e=>cT(...dT[e],0))),iT),e.build()}(),this.glass);r.renderOrder=3,this.group.add(new I(function(){let e=new q(Sw),t=pT;e.loft(sT.map(([e,n])=>t(e,n)),(e,t)=>{let n=C4(t,6);return e===0&&n===1||e>=4&&e<=6&&n>=4?-1:n<=0?Ew:n<=2?Tw:n===3?5526354:eT},{caps:-1});let n=sT.at(-1);e.loft([t(n[0]-1,n[1]),t(n[0],n[1])],tT),e.plate([[33,100,556],[48,100,567],[44,100,600],[30,100,580]],[0,.8,0],tT,!0),e.plate([[0,100,580],[30,100,580],[44,100,600],[28,100,615],[0,100,615]],[0,.8,0],tT,!0);let r=[[100,1],[130,1],[130,2],[100,2]];e.sheet(hu.triangulateShape(fT(r),[fT(dT)]).map(e=>e.map(e=>cT(...[...r,...dT][e],0))),Tw);let i=lT;e.loft(i.map(([e,n])=>t(e,n)),(e,t)=>uT(e,t)?-1:C4(t,4)===3?tT:eT,{shade:.5,caps:-1}),e.loft([t(51,i[4][1]),t(52,i[4][1])],tT);for(let[t,n,r]of[[0,1.2,Tw],[2,.4,3815995]]){let[a,o]=i[t],s=o.map(([e,t])=>[e,a,t-.3]);e.bar(s.slice(0,3),n,r,{mirror:!0}),e.bar([[-s[0][0],s[0][1],s[0][2]],s[0]],n,r)}e.bar(i.map(([e,t])=>[t[1][0]+.1,e,t[1][1]-.2]),.4,3815995,{mirror:!0}),e.bar(i.slice(0,3).map(([e,t])=>[t[2][0]+.1,e,t[2][1]]),.6,3815995,{mirror:!0}),e.box([-4,48,574],[4,60,590],aT);let a=(e,t,n=1,r=0,i=0)=>e.map(([e,a])=>{let o=ww(37+(e-37)*n,267+(a-267)*n,t);return[o[0]+r,t,o[2]+i]}),o=[[7,268],[16,258],[44,243],[56,245],[66,256],[64,270],[49,282],[21,291],[9,283]],s=[[14,268],[22,263],[44,252],[53,253],[55,262],[46,271],[33,280],[20,280],[15,275]],c=(e,t,n,r=0,i=0)=>a(e,0,n,r,i).map(e=>[e[0],t+(e[2]-590)*.12+(e[0]-34)*.27,e[2]]);e.loft([c(o,66,1),c(o,95,1.04,2,0),c(o,128,.98,6,-2),c(o,165,.7,6,2)],(e,t)=>t<3?Ew:t<6?Tw:eT,{mirror:!0,caps:-1}),e.loft([c(s,55,1),c(o,53.5,.93),c(o,56,1),c(o,66,1.02)],nT,{mirror:!0,shade:.35,caps:-1});let l=[55,66,80,96].map((e,t)=>c(s,e,1-t*.07,t*.4));e.loft(l,e=>[4867651,3026222,1710620][Math.min(e,2)],{mirror:!0,caps:-1,inside:!0}),e.loft([c(s,95.5,.85,1.2),c(s,97,.85,1.2)],657932,{mirror:!0,shade:0});let u=(e,t,n,r=1)=>c([[e,t]],n,r)[0];for(let[t,n]of[[[17,266],[52,256]],[[17,274],[50,266]]])e.plate([u(t[0],t[1],62),u(n[0],n[1],62),u(n[0],n[1],74),u(t[0],t[1],74)],[0,0,1.2],aT,!0);let d=u(36,266,90);for(let t=0;t<9;t+=1){let n=t/9*Math.PI*2,[r,i]=[Math.cos(n),Math.sin(n)];e.plate([[d[0]+r*2,d[1],d[2]+i*2],[d[0]+r*11-i*2,d[1],d[2]+i*8+r*2],[d[0]+r*11+i*2,d[1]+2,d[2]+i*8-r*2]],[0,.8,0],7829628,!0)}e.loft([xT(8,3.6),xT(8,.6)].map((e,t)=>e.map(([e,n])=>[d[0]+e,d[1]-t*7,d[2]+n])),nT,{mirror:!0});let f=(e,t,n,r,i)=>{let a=(r+i)/2;return[[e,t,a],[e,t+(n-t)*.2,r],[e,t+(n-t)*.75,r],[e,n,a],[e,t+(n-t)*.75,i],[e,t+(n-t)*.2,i]]},p=(e,t)=>t<3?Tw:eT;e.loft([f(60,92,206,563,594),f(84,120,200,557,586),f(117,146,192,556,579)],p,{mirror:!0}),e.loft([f(39,259,340,535,568),f(70,276,340,545,573),f(117,288,330,552,575)],p,{mirror:!0});for(let t of[169,309])e.loft([110,119].map(e=>xT(12,15).map(([n,r])=>[e,t+n,565+r])),tT,{mirror:!0});for(let t of yT)t.hides||e.loft([-4,4].map(e=>xT(8,4).map(([n,r])=>[t.root[0]+e,t.root[1]+n,t.root[2]+r])),aT,{mirror:!0});e.loft([418,434].map((e,t)=>xT(6,9.5-t).map(([t,n])=>[18+t,e,518+n])),aT,{mirror:!0,caps:tT}),e.loft([434,437].map(e=>xT(6,6.2).map(([t,n])=>[18+t,e,518+n])),723725,{mirror:!0,shade:0});let m=(e,t)=>xT(8,t).map(([t,n])=>[bT.x+t,e,bT.y+n]);e.loft([m(206,9),m(214,15),m(262,16),m(274,14)],(e,t)=>e===1&&t%2?Tw:eT,{mirror:!0}),e.loft([m(272,15.5),m(276,17),m(284,15),m(285,12)],nT,{mirror:!0,shade:.35}),e.loft([m(284,10.5),m(286,10)],657932,{mirror:!0,shade:0}),e.box([30,222,584],[54,262,600],eT,!0),e.box([-24,160,616.5],[24,262,618],3948099);let h=(t,n,r)=>{e.bar(t.map(([e,t])=>cT(e,t)),n,r,{mirror:!0})};for(let t of[165,172,227])h([[t,0],[t,1],[t+2,1.9]],.55,tT),e.bar([[-14,t,cT(t,0)[2]],[14,t,cT(t,0)[2]]],.55,tT);h([[232,1],[300,.9],[385,.6]],.5,tT),h([[224,2.45],[221,2.8],[185,2.82],[150,2.86],[133,2.15]],1.7,nT),h([[246,2.15],[258,2.1]],1.8,nT),e.bar([...dT,dT[0]].map(([e,t])=>cT(e,t,1)),1.4,rT,{mirror:!0}),e.bar([[78,1.05],[70,1.5]].map(([e])=>[27,e,570]),3,rT,{mirror:!0});for(let t of[292,302])e.box([15,t,501],[18,t+7,506],0xb9babd,!0);let g=(e,t)=>xT(10,t).map(([t,n])=>[50+t,e,531+n]);return e.loft([g(170,7),g(173,8.5),g(182,9),g(190,6)],aT,{caps:tT}),e.loft([g(168.6,4.5),g(170,5)],0xcfd6dc,{shade:0}),e.bar([[50,190,531],[50,206,531]],1.6,aT),e.bar([[53,182,524],[53,183,508]],.35,tT),e.box([48,178,535],[56,188,550],tT),e.build()}(),t),r,new I(n.room,new ad({vertexColors:!0,flatShading:!0,roughness:.8,emissive:2760727})),new I(n.lights,new xs({vertexColors:!0,toneMapped:!1})));for(let e of this.seats)u7(this.group,e,.95);this.screen.position.copy(Sw([0,72.9,560.7])),this.screen.rotation.x=-Math.atan2(3,12.5),this.group.add(this.screen);let i=function(){let e=Sw(hT.hinge),t=new q(t=>Sw(t).sub(e));t.loft(sT.slice(4,8).map(([e,t])=>pT(e,t)),(e,t)=>C4(t,6)>=4?eT:-1,{caps:-1});let n=(e,t,n=0)=>[e,270+t*Math.cos(gT)+n*Math.sin(gT),581-t*Math.sin(gT)+n*Math.cos(gT)];t.plate([n(-37,0),n(37,0),n(33,70),n(26,_T),n(-26,_T),n(-33,70)],[0,1,2.4],3881270);for(let e of[12,23])t.bar([n(e,1,-.4),n(e,_T-1,-.4)],.8,aT,{mirror:!0});t.bar([n(36.5,0,-.5),n(32.5,70,-.5),n(25.5,_T,-.5)],1,nT,{mirror:!0});let r=new q(t=>Sw(t).sub(e));r.plate([n(-24,_T-58,3),n(24,_T-58,3),n(24,_T-1,3),n(-24,_T-1,3)],[0,.6,1.6],4867908);for(let e=6;e<56;e+=8)r.bar([n(-22,_T-e,2.6),n(22,_T-e,2.6)],.5,aT);return{deck:t.build(),tongue:r.build()}}();this.tongue=new I(i.tongue,e),this.ramp.position.copy(Sw(hT.hinge)),this.ramp.add(new I(i.deck,t),this.tongue),this.group.add(this.ramp),this.legs=new I(function(){let e=new q(Sw);return e.bar([[40,262,600],[57,268,624],[64,272,634]],2.6,aT,{mirror:!0}),e.bar([[36,280,606],[60,273,630]],1.6,tT,{mirror:!0}),e.plate([[56,260,635],[76,260,635],[76,284,635],[56,284,635]],[0,0,3.6],eT,!0),e.build()}(),e),this.group.add(this.legs);let a=function(){let e=new q(Cw);for(let t of[-1,1]){for(let n of[-1,1]){let r=(e,n)=>xT(14,n).map(([n,r])=>[e,t*25+n,-61+r]);e.loft([r(n*3.4,9.6),r(n*4.6,11),r(n*9.6,11),r(n*11,9.4)],oT),e.loft([r(n*10.6,5.2),r(n*11.8,4.4)],9145488)}e.bar([[-9,t*25,-61],[9,t*25,-61]],2,aT),e.bar([[0,t*25,-61],[0,t*23,-45]],2.8,aT),e.bar([[0,t*23,-46],[0,t*21,-22]],1.9,0x9a9ba0),e.bar([[0,t*25,-58],[0,t*31,-28]],1.4,tT)}return e.build()}(),o=new Map([1,-1].map(e=>[e,[function(e){let t=new q(CT(e));t.loft([ST(-42,34,16),ST(-30,40,20),ST(0,42,24),ST(14,40,26),ST(32,34,27),ST(50,27,24),ST(60,21,20)],(e,t)=>t%4==3?Tw:t%2?Ew:5657940,{caps:tT}),t.loft([ST(-58,13,14),ST(-50,15,17),ST(-30,17,19)],eT,{caps:1052691});for(let e of[-1,1]){t.plate([[-12,e*27,44],[12,e*27,44],[11,e*21,62],[-11,e*21,62]],[0,e*5,0],Ew);for(let n=0;n<6;n+=1)t.box([-9,e*(31-n),46+n*2.6],[9,e*(32.6-n),47.4+n*2.6],tT);t.plate([[-15,e*39,18],[15,e*39,18],[15,e*31,40],[-15,e*31,40]],[0,e*1.2,0],1842464);for(let n of[-1,1])t.bar([[n*16,e*34,41],[n*4,e*42,19]],2.4,Ew);t.plate([[-7,e*34,40],[7,e*34,40],[2,e*39,26],[-2,e*39,26]],[0,e*3,0],Tw),t.loft([[[-9,e*38,18],[9,e*38,18],[9,e*45,17],[-9,e*45,17]],[[-14,e*40,2],[14,e*40,2],[12,e*47,2],[-12,e*47,2]],[[-13,e*38,-34],[13,e*38,-34],[11,e*43,-34],[-11,e*43,-34]]],(e,t)=>t===2?e?Tw:Ew:eT),t.box([-3.5,e*44,-14],[3.5,e*48.5,0],aT);for(let n=-2;n<=2;n+=1)t.plate([[n*4.4-1.6,e*43.2,-32],[n*4.4+.4,e*43.2,-32],[n*4.4+2.4,e*44,-26],[n*4.4+.4,e*44,-26]],[0,e*.8,0],0xa3a4a6);let n=t=>[[25.5,e*(24+t),15-t],[22,e*(33-t),12-t],[19.5,e*(35-t),-4+t],[22.5,e*(26+t),-15+t*2]];t.plate(n(0),[1.8,0,0],nT),t.plate(n(2),[2.4,0,0],tT);for(let n=0;n<4;n+=1)t.bar([[26,e*26.5,9-n*5],[23.6,e*32,7-n*5]],.7,aT)}t.plate([[26,-19,16],[26,19,16],[23,16,-24],[23,-16,-24]],[2.4,0,0],5657940);for(let e=0;e<4;e+=1)t.box([27,-13,9-e*6],[29.3,13,10.6-e*6],tT);return t.bar([[28,-20,17],[28.5,-8,21],[28.5,8,21],[28,20,17]],1.6,nT),t.box([26,-7,28],[30,7,47],eT),t.box([29,-4.5,24],[31.5,4.5,36],nT),t.loft([-23,-31].map((e,t)=>xT(12,17-t*3).map(([t,n])=>[e,t,n])),tT),t.loft([-30,-56].map(e=>xT(10,9).map(([t,n])=>[e,t,n])),aT),t.build()}(e),function(e){let t=new q(CT(e));for(let e of[-1,1]){let n=(t,n,r,i)=>[[e*r,-n,t],[e*i,-n*.7,t],[e*i,n*.7,t],[e*r,n,t]];t.loft([n(40,24,13,24),n(62,19,13,23),n(80,15,13.5,20),n(88,13,14,17.5)],(e,t)=>t===1?Ew:e?Tw:eT)}let n=(e,t)=>xT(12,t).map(([t,n])=>[t,n,e]);return t.loft([n(52,11),n(66,11),n(70,9.8),n(78,9)],(e,t)=>e===1?tT:t%2?aT:4671564,{caps:526346}),t.build()}(e)]]));wT.forEach(([t,n],r)=>{let i=new fi;i.position.copy(Sw([ET*t,n,TT]));let[s,c]=o.get(t),l={turn:i,crown:new I(c,e),wheels:new I(a,e),flame:new v5(9.5*bw,r*2.1),lift:new v5(7*bw,r*1.7)};l.flame.group.position.y=77*bw,l.flame.group.rotation.x=-Math.PI/2,l.lift.group.position.y=-57*bw,l.lift.group.rotation.x=Math.PI/2,l.crown.add(l.flame.group),i.add(new I(s,e),l.crown,l.wheels,l.lift.group),this.group.add(i),this.pods.push(l)}),this.group.add(new I(function(){let e=new q(Sw);return e.box([.8,46.6,576],[3.4,48,579.5],0xfff0d0,!0),e.box([76,115.5,565],[90,122,568.5],0xfff0d0,!0),e.box([5,428.2,511],[10,429.4,512.6],0xff3a2a,!0),e.build()}(),this.lens));for(let e of[-1,1])this.lamps.add(this.group,Sw([2.1*e,45.5,577.7]),m6.head,1.8,`head`),this.lamps.add(this.group,Sw([83*e,113,566.7]),m6.head,2.6,`head`),this.lamps.add(this.group,Sw([7.5*e,430.5,511.8]),m6.red,1,`nav`);this.pods.forEach((e,t)=>{let n=wT[t][0];this.lamps.add(e.turn,Cw([33*n,0,30]),n>0?m6.green:m6.red,1.5,`nav`)}),this.lamps.add(this.group,Sw([0,300,500]),m6.white,3,`blink`),this.lamps.add(this.group,Sw([0,215,620]),m6.red,3,`blink`,.7);for(let t of yT){let n=Sw(t.root),r=new q(e=>Sw(e).sub(n));r.plate(t.shape,t.thick,t.color);let i=r.build(),a=T4(i),o=Sw(t.tip).sub(n).normalize();for(let r of[1,-1]){let s=new I(r>0?i:a,e);s.position.set(n.x*r,n.y,n.z),this.fins.push({mesh:s,x:r,fin:t,at:n.x,axis:r>0?o:new F(o.x,-o.y,-o.z)}),this.group.add(s)}}for(let e of[-1,1]){let t=new v5(10*bw,e+5);t.group.position.copy(Sw([bT.x*e,bT.end,bT.y])),this.belly.push(t);let n=new v5(5.8*bw,e+2);n.group.position.copy(Sw([18*e,436,518])),this.tail.push(n),this.group.add(t.group,n.group)}this.painted=_6(this.group,new URL(new URL(`nave-C5rPgWzO.webp`,import.meta.url).href,``+import.meta.url).href,new URL(new URL(`nave-CWB4KdLg.bin`,import.meta.url).href,``+import.meta.url).href)}update(e,t,n){let r=Math.max(nE(e.gear,0,.75),tE(e.hover)),i=1-r,a=tE(e.ramp);this.ramp.rotation.x=a*(gT+e.slope);let o=Math.max(0,a*2-1)*52*bw;this.tongue.position.set(0,Math.sin(gT)*o,Math.cos(gT)*o);let s=nE(e.gear,.6,1),c=1-Math.exp(-n*7);this.aim.pitch+=(e.pitch-this.aim.pitch)*c,this.aim.yaw+=(e.yaw-this.aim.yaw)*c,this.aim.roll+=(e.roll-this.aim.roll)*c,this.aim.slide+=(e.slide-this.aim.slide)*c,this.aim.air+=(e.air-this.aim.air)*(1-Math.exp(-n*2));let l=e.down-this.aim.down;this.aim.down+=Math.atan2(Math.sin(l),Math.cos(l))*c,this.burn+=((e.burn>.01?1.5+e.burn*(e.cruise?13:7):0)-this.burn)*(1-Math.exp(-n*6));let u=tE(e.reverse),d=Math.cos(u*Math.PI),f=this.burn*(1-.75*Math.sin(u*Math.PI));this.pods.forEach((n,a)=>{let[o,c]=wT[a],l=c<200?1:-1,p=(l*this.aim.pitch*.42+o*this.aim.roll*.42)*d*(1-this.aim.air);n.turn.rotation.x=i*(Math.PI/2+u*Math.PI+p)+r*(this.aim.down-this.aim.slide*.3),n.turn.position.x=o*(ET+(l>0?eE.front:eE.rear)*i)*bw,n.crown.position.y=-14*bw*i;let m=e.legs?.list[a],h=(m?.tilt??0)*s,g=61*bw;n.wheels.position.set(0,32*bw*(1-s)+(m?.y??0)*s-g*(1-Math.cos(h)),g*Math.sin(h)),n.wheels.rotation.x=h,n.wheels.visible=s>.01;let _=o*this.aim.yaw*d;n.flame.update((f*(1+.55*_)+2.6*Math.max(0,_))*i*(1-e.eco),t),n.lift.update(3.4*e.lift*r,t)});let{air:p,pitch:m,yaw:h,roll:g}=this.aim,_=Math.max(0,1-e.speed/350);for(let e of this.fins){let[t,n,r,a]=e.fin.move,o=t*m+e.x*(n*h+r*g)+a*_;e.mesh.quaternion.setFromAxisAngle(e.axis,i*p*Math.max(-.65,Math.min(.65,o))),e.fin.hides&&(e.mesh.visible=p>.02,e.mesh.position.x=e.x*(e.at-50*bw*(1-p)))}this.legs.visible=s>.01,this.legs.position.y=34*bw*(1-s)-Math.min(0,e.legs?.dip??0);let v=i*(1-Math.min(1,e.reverse*3));for(let n of this.tail)n.update(this.burn*.6*v*(1-e.eco),t);for(let n of this.belly)n.update(this.burn*(.9+.5*e.eco)*v,t)}},iE=2208,aE=2060,oE={cima:[250,45,0,0],frente:[55,35,940,0],lado:[90,60,0,700],outro:[155,25,1175,700],tras:[400,240,0,1410],baixo:[425,60,540,1410]},sE=(e,t,n)=>{let[r,i,a,o]=oE[e];return[(t-r+a)/iE,1-(n-i+o)/aE]},cE=(e,t)=>n=>n.map(n=>sE(e,...t(n))),lE=cE(`cima`,e=>[671+e.x/.42,354+e.z/.42]),uE=cE(`baixo`,e=>[671+e.x/.42,381-e.z*2.17]),dE=cE(`frente`,e=>[668+e.x*3.07,265+(44-e.y)*3.26]),fE=cE(`tras`,e=>[668-e.x*2.58,250+(44-e.y)*2.84]),pE=e=>new F(...e),mE=7301987,hE=8157037,gE=5065543,_E=2829100,vE=6578523,yE=0xc79a35,bE=0xaaa89f,xE=0xffd487,SE=0xbfeaff,CE=0xff3a22,wE=(e,t,n)=>[[-e+n,t],[e-n,t],[e,t-n],[e,-t+n],[e-n,-t],[-e+n,-t],[-e,-t+n],[-e,t-n]],TE=(e,t,n,r,i=8,a=Math.PI/8)=>Array.from({length:i},(o,s)=>{let c=a+s/i*Math.PI*2;return[e+Math.cos(c)*r,t,n+Math.sin(c)*r]}),EE=e=>[0,1,2].map(t=>e.reduce((e,n)=>e+n[t],0)/e.length),eD=class{solid=new q(pE);inner=new q(pE);glow=new q(pE);wheel=new q(pE);quad(e,t,n,r,i,a,o){if(typeof o==`number`)e.tex=null,e.face([t,n,r,i],a,o);else{if(typeof o==`function`)e.tex=o;else{let[r,a,s,c,l]=o,[u,d,f]=[pE(t),pE(n).sub(pE(t)),pE(i).sub(pE(t))],p=(e,t)=>Math.min(1,Math.max(0,e.clone().sub(u).dot(t)/t.lengthSq()));e.tex=e=>e.map(e=>sE(r,a+(c-a)*p(e,d),s+(l-s)*p(e,f)))}e.face([t,n,r,i],a),e.tex=null}}tube(e,t,n=[null,null],r=this.solid){for(let n=0;n+1<e.length;n+=1){let[i,a]=[e[n],e[n+1]],o=EE([...i,...a]),[s,c]=[EE(i),EE(a)],l=Math.abs(s[1]-c[1])>Math.hypot(s[0]-c[0],s[2]-c[2]);i.forEach((e,s)=>{let c=(s+1)%i.length,u=[e,a[s],a[c],i[c]],d=EE([...u]),f=t(n,s),p=[d[0]-o[0],d[1]-o[1],d[2]-o[2]];Array.isArray(f)&&l?this.quad(r,e,i[c],a[c],a[s],p,f):this.quad(r,...u,p,f)})}let i=[[e[0],e[1],n[0]],[e.at(-1),e.at(-2),n[1]]];for(let[e,t,n]of i){if(n===null)continue;let[i,a]=[EE(e),EE(t)];r.tex=typeof n==`function`?n:null,r.face(e,[i[0]-a[0],i[1]-a[1],i[2]-a[2]],typeof n==`number`?n:0xffffff),r.tex=null}}block([e,t,n],[r,i,a],o,s=this.solid){this.quad(s,[e,i,n],[r,i,n],[r,i,a],[e,i,a],[0,1,0],o.t??o.all),this.quad(s,[e,t,a],[r,t,a],[r,t,n],[e,t,n],[0,-1,0],o.b??o.all),this.quad(s,[r,i,a],[r,i,n],[r,t,n],[r,t,a],[1,0,0],o.r??o.all),this.quad(s,[e,i,n],[e,i,a],[e,t,a],[e,t,n],[-1,0,0],o.l??o.all),this.quad(s,[e,i,a],[r,i,a],[r,t,a],[e,t,a],[0,0,1],o.f??o.all),this.quad(s,[r,i,n],[e,i,n],[e,t,n],[r,t,n],[0,0,-1],o.k??o.all)}rib(e,t,n,r,i){for(let[a,o,s]of[[e(t),e(t,r),-1],[e(n),e(n,r),1]])for(let e=0;e<a.length;e+=1){let t=(e+1)%a.length;this.quad(this.solid,a[e],a[t],o[t],o[e],[0,0,s],i)}this.tube([e(t,r),e(n,r)],()=>i)}floor(e,t,n,r,i,a){let o=this.inner,[s,c]=[Math.round((t-e)/9),Math.round((r-n)/9)],[l,u]=[(t-e)/s,(r-n)/c],d=(e,t,n,r,a,s)=>{o.face([[e,i+a,n],[t,i+a,n],[t,i+a,r],[e,i+a,r]],[0,1,0],s)};d(e,t,n,r,0,2503738);for(let t=0;t<s;t+=1)for(let r=0;r<c;r+=1)d(e+t*l+.09,e+(t+1)*l-.09,n+r*u+.09,n+(r+1)*u-.09,.05,(n+(r+.5)*u>(e<-50?86:74)?[6973538,7433831,6512987,7236451]:[4544608,4873572,4215386,5070693])[(t*7+r*5+t*r)%4]);let f=(e+t)/2;for(let e of[-.7,.7])d(f+e-.18,f+e+.18,n+2,r-2,.1,yE);for(let e of a)for(let t=n+3;t<r-5;t+=8)d(e-.16,e+.16,t,t+4,.1,bE);for(let i of[e+1.4,t-1.4])d(i-.2,i+.2,n,r,.1,yE)}rail(e,t=1.3){for(let n=0;n+1<e.length;n+=1){let[r,i]=[e[n],e[n+1]],a=Math.max(1,Math.round(Math.hypot(i[0]-r[0],i[2]-r[2])/6));for(let e of[t,t/2])this.solid.bar([[r[0],r[1]+e,r[2]],[i[0],i[1]+e,i[2]]],.11,vE,{sides:3});for(let e=0;e<=a;e+=1){let n=e/a,o=[r[0]+(i[0]-r[0])*n,r[1]+(i[1]-r[1])*n,r[2]+(i[2]-r[2])*n];this.solid.bar([o,[o[0],o[1]+t,o[2]]],.11,vE,{sides:3})}}}turret(e,t,n,r,i=1,a=2){let o=this.solid;o.loft([TE(e,t,n,9*i),TE(e,t+1.8*i,n,8*i),TE(e,t+1.9*i,n,6*i),TE(e,t+3.2*i,n,5.6*i)],e=>e?mE:gE,{shade:.1});let[s,c]=[Math.cos(r),Math.sin(r)],l=(r,a,o)=>[e+(r*s+o*c)*i,t+a*i,n+(o*s-r*c)*i],u=(e,t,n,r)=>[l(-t+1,r,e),l(t-1,r,e),l(t,r-1.4,e),l(t,n,e),l(-t,n,e),l(-t,r-1.4,e)];o.loft([u(-6,3,3.6,7),u(-4.4,4.4,3.2,8.4),u(1.6,4.6,3.2,8.6),u(5.4,3.4,3.6,7)],(e,t)=>t===0?hE:mE,{shade:.14});for(let e=0;e<a;e+=1){let t=a===1?0:e*3-1.5;o.bar([l(t,5.6,5),l(t,6.3,9.5)],.95*i,gE,{sides:6}),o.bar([l(t,6.3,9.5),l(t,8,20)],.5*i,vE,{sides:6}),o.bar([l(t,7.8,19),l(t,8.1,21)],.75*i,_E,{sides:6})}}dish(e,t,n,r,i){let[a,o]=[Math.cos(i),Math.sin(i)],s=(i,s,c)=>{let[l,u]=[s*Math.cos(.6)-c*Math.sin(.6),s*Math.sin(.6)+c*Math.cos(.6)];return[e+i*a+u*o,t+r*.9+l,n+u*a-i*o]},c=(e,t)=>Array.from({length:12},(n,i)=>{let a=i/12*Math.PI*2;return s(Math.cos(a)*r*e,Math.sin(a)*r*e,t*r)});this.solid.loft([c(.15,-.35),c(.65,-.18),c(1,.12),c(.95,.13),c(.6,-.08),c(.1,-.2)],e=>e<3?mE:bE,{shade:.08}),this.solid.bar([s(0,0,-.2*r),s(0,0,.75*r)],r*.05,gE),this.solid.bar([[e,t,n],[e,t+r*.9,n]],r*.14,vE)}mast(e,t,n,r){this.solid.bar([[e,t,n],[e,t+(r-t)*.5,n],[e,r,n]],.5,vE,{end:.15})}lattice(e,t,n,r){let i=this.solid,a=(i,a,o)=>{let s=2.8-2*o;return[e+i*s,t+(r-t)*o,n+a*s]},o=[[-1,-1],[1,-1],[1,1],[-1,1]];o.forEach(([s,c],l)=>{let[u,d]=o[(l+1)%4];i.bar([a(s,c,0),a(s,c,1)],.28,vE,{sides:3});for(let e=0;e<5;e+=1)i.bar([a(e%2?s:u,e%2?c:d,e/5),a(e%2?u:s,e%2?d:c,(e+1)/5)],.16,gE,{sides:3});i.box([e+s*2.4-.5,t+(r-t)*.72,n+c*2.4-.5],[e+s*2.4+.5,t+(r-t)*.98,n+c*2.4+.5],bE)}),this.mast(e,r,n,r+9)}rockets(e,t,n,r,i=1){let a=this.solid;a.loft([TE(e,t,n,5*i),TE(e,t+2*i,n,3.6*i),TE(e,t+6*i,n,2.4*i)],mE,{shade:.1});let[o,s]=[Math.cos(r),Math.sin(r)];for(let r of[-1,1]){let c=(a,c,l)=>{let[u,d]=[c*Math.cos(.35)+l*Math.sin(.35),l*Math.cos(.35)-c*Math.sin(.35)],f=a+r*4.3;return[e+(f*o+d*s)*i,t+(8.5+u)*i,n+(d*o-f*s)*i]},l=e=>[c(-3.4,2.7,e),c(3.4,2.7,e),c(3.4,-2.7,e),c(-3.4,-2.7,e)];a.loft([l(-5),l(5)],mE,{shade:.1});for(let e of[-2.2,0,2.2])for(let t of[-1.6,0,1.6])a.plate([c(e-.7,t-.6,5),c(e+.7,t-.6,5),c(e+.7,t+.6,5),c(e-.7,t+.6,5)],[s*.15,.05,o*.15],_E)}}},tD=[`1110111`,`0010010`,`1011101`,`1011011`,`0111010`,`1101011`,`1101111`,`1010010`,`1111111`,`1111011`],nD=[`lado`,436,398,608,500],rD=[`outro`,442,392,590,504];function iD(e){let t=e.solid,n=uy[0];for(let r of[-1,1]){let i=(e,t,n,i)=>[[46,n],[t-i,n],[t,n*.36],[t,-n*.36],[t-i-4,-n],[46,-n]].map(([t,n])=>[t*r,n,e]);e.tube([i(-128,84,32,14),i(-104,99.5,44,23),i(-52,99.5,44,23),i(0,99.5,44,23),i(52,99.5,44,23),i(104,99.5,44,23),i(128,84,34,14)],(e,t)=>t===5?e>3?nD:gE:e===5&&t>0&&t<4?dE:e===0&&t>0&&t<4?fE:t<2?lE:t>2?uE:(e+ +(r>0))%2?nD:rD,[fE,dE]);for(let e of[-86,-77,-68,24,33,42,51])t.loft([e-2.6,e+2.6].map(e=>[[70,45.8],[78,45.8],[101.5,17],[101.5,6],[97,6],[97,14],[76,40],[70,40]].map(([t,n])=>[t*r,n,e])),(e,t)=>t<3?hE:gE,{shade:.1});e.block([Math.min(r*46,r*41),n.y,70],[Math.max(r*46,r*41),32,76],{all:7170659});for(let e=0;e<14;e+=1){let i=n.y+1+e*4,[a,o]=[r*41.3,r*45.7];t.face([[a,i,76.15],[o,i+2.4,76.15],[o,i+4.4,76.15],[a,i+2,76.15]],[0,0,1],yE)}for(let e of[-96,96])for(let n of[-4,4])t.bar([[r*98,n,e-9],[r*103,n,e-5],[r*103,n,e+5],[r*98,n,e+9]],1.1,vE,{sides:6});for(let e of[-70,80])t.loft([TE(r*72,-43,e,12),TE(r*72,-48,e,11),TE(r*72,-53,e,7)],e=>e?gE:mE,{shade:.1})}e.block([-46.4,32,-112],[46.4,44,70],{t:lE,f:dE,k:fE,all:mE});for(let t of[-21,22])for(let[n,r]of[[-114,-60],[11,74]])e.block([t-4,44,n],[t+4,47,r],{t:lE,all:hE}),r>0&&e.block([t-4,28,70],[t+4,47,74.5],{all:hE,f:dE});e.block([-46.4,-44,-118],[46.4,32.2,-53],{k:fE,b:uE,all:gE});let r=wE(43,31,15),i=wE(35,23,11),a=(e,t)=>e.map(([e,n])=>[e,n-4,t]);for(let n=0;n<8;n+=1){let o=(n+1)%8,[s,c,l,u]=[a(r,-118)[n],a(r,-118)[o],a(r,-127)[o],a(r,-127)[n]],d=EE([s,c,l,u]);e.quad(t,s,c,l,u,[d[0],d[1]+4,0],mE),e.quad(t,u,l,a(i,-127)[o],a(i,-127)[n],[0,0,-1],fE),e.quad(t,a(i,-127)[n],a(i,-127)[o],a(i,-118)[o],a(i,-118)[n],[-d[0],-d[1]-4,0],gE)}for(let[n,r,i,a]of[[0,-4.6,14.5,12],[-28,7,8,9],[28,7,8,9],[-28,-16,8,9],[28,-16,8,9]]){let o=(e,t)=>TE(0,0,0,i*t,16).map(([t,,i])=>[n+t,r+i,e]);t.loft([o(-117,.8),o(-117-a*.4,1),o(-118-a,.94),o(-118-a,.8),o(-119,.55)],e=>e===0?vE:e===1?mE:e===2?hE:_E,{shade:.1,caps:_E}),e.glow.loft([o(-119.4,.5),o(-119.6,.5)],7324904)}e.block([-46,-44,-53],[46,n.y-.4,128],{b:uE,f:dE,all:mE});let o=(e,t)=>[[-46,128],[-46,140],[-37,149],[37,149],[46,140],[46,128]].map(([n,r])=>[n*(1-t),e,r-t*40]);e.tube([o(n.y-.3,0),o(n.y-5,.02),o(-36,.12)],e=>e?gE:mE,[null,uE]);for(let e=-4;e<=4;e+=1)t.bar([[e*9,n.y-5,146],[e*8,-42,126]],.7,vE);e.rail([[-45.5,n.y,129],[-45.5,n.y,140],[-36.8,n.y,148.6],[36.8,n.y,148.6],[45.5,n.y,140],[45.5,n.y,129]])}function aD(e){let t=e.inner,n=uy[0],[r,i,a]=[n.x0,n.x1,n.y];e.floor(r,i,n.z0,140,a,[-15,15]),t.face([[-46,a,140],[46,a,140],[37,a,149],[-37,a,149]],[0,1,0],6973538);for(let e=0;e<18;e+=1)t.face([[-36+e*4,a+.1,142],[-34+e*4,a+.1,142],[-32+e*4,a+.1,146],[-34+e*4,a+.1,146]],[0,1,0],yE);e.quad(t,[r,32,n.z0+.3],[i,32,n.z0+.3],[i,a,n.z0+.3],[r,a,n.z0+.3],[0,0,1],[`frente`,560,318,780,426]);for(let r of[-1,1])for(let i=0;i<4;i+=1){let[o,s]=[n.z0+122*i/4,n.z0+122*(i+1)/4];e.quad(t,[r*45.7,32,i%2?s:o],[r*45.7,32,i%2?o:s],[r*45.7,a,i%2?o:s],[r*45.7,a,i%2?s:o],[-r,0,0],[`frente`,540,318,612,426]),t.loft([o-1.2,o+1.2].map(e=>[[r*46,a,e],[r*42.5,a,e],[r*42.5,27,e],[r*38,32,e],[r*46,32,e]]),3360847,{shade:.1}),e.glow.box([Math.min(r*45.6,r*44.9),4,o+9],[Math.max(r*45.6,r*44.9),4.8,s-9],xE)}e.quad(t,[r,31.7,n.z0],[i,31.7,n.z0],[i,31.7,70],[r,31.7,70],[0,-1,0],2306874);for(let n=-40;n<66;n+=17){t.box([-46,29.6,n-.9],[46,31.6,n+.9],3821399);for(let t of[-30,0,30])e.glow.box([t-6,29.1,n+5],[t+6,29.7,n+7],SE)}for(let e of[-2,2])t.bar([[-45,23,26+e],[45,23,26+e]],.6,yE);for(let e=-11;e<11;e+=1)t.bar([[e*4,23,24],[e*4+4,23,28]],.25,9073716,{sides:3});t.box([-19,19.5,23],[-13,24,29],6120552),t.bar([[-16,20,26],[-16,13,26]],.2,_E);let o=a+.16,s=(e,n,r,i)=>{let[a,s]=[n[0]-e[0],n[2]-e[2]],c=Math.hypot(a,s),[l,u]=[-s/c*r,a/c*r];t.face([[e[0]-l,o,e[2]-u],[n[0]-l,o,n[2]-u],[n[0]+l,o,n[2]+u],[e[0]+l,o,e[2]+u]],[0,1,0],i)};fy.forEach(({x:e,z:n},r)=>{let i=TE(e,o,n,11,28,0);i.forEach((e,t)=>s(e,i[(t+1)%28],.3,yE));for(let t of[-1,1])for(let r of[-1,1])s([e+t*14,o,n+r*15],[e+t*10,o,n+r*15],.25,bE),s([e+t*14,o,n+r*15],[e+t*14,o,n+r*11],.25,bE);{let i=t,a=r+1,s=e,c=o,l=n;[[-2,-4,2,-3.2],[-2.4,-3.8,-1.6,0],[1.6,-3.8,2.4,0],[-2,-.4,2,.4],[-2.4,0,-1.6,3.8],[1.6,0,2.4,3.8],[-2,3.2,2,4]].forEach(([e,t,n,r],o)=>{tD[a][o]===`1`&&i.face([[s+e*1.3,c,l+t*1.3],[s+n*1.3,c,l+t*1.3],[s+n*1.3,c,l+r*1.3],[s+e*1.3,c,l+r*1.3]],[0,1,0],bE)})}});for(let[e,n,r]of[[-42,-47,3],[-42,-40,2.4],[-36,-48,2.2],[42,-47,3.2],[36,-48.5,2]])t.box([e-r,a,n-r],[e+r,a+r*1.7,n+r],7037512),t.box([e-r-.2,a+r*1.3,n-r-.2],[e+r+.2,a+r*1.5,n+r+.2],yE)}function oD(e){let t=e.solid,n=(e,t)=>[[-34,-55],[36,-55],[48,-43],[48,-4],[36,8],[-34,8],[-46,-4],[-46,-43]].map(([n,r])=>[1+(n-1)*t,e,-23+(r+23)*t]);e.tube([n(44,1),n(59,.84),n(61,.82)],(e,t)=>e?hE:t===4?[`frente`,600,246,744,204]:[`frente`,600,246,672,204],[null,lE]),e.rail([...n(61,.8),n(61,.8)[0]]);let[r,i]=[-15,-36],a=(e,t)=>TE(r,e,i,t);e.tube([a(61,11.5),a(71,11.5)],()=>[`frente`,584,203,662,174]),e.tube([a(71,13),a(72.5,17.5),a(75,17)],()=>mE),e.tube([a(75,15.5),a(83,18.5)],()=>[`frente`,580,152,664,132]),e.tube([a(83,19),a(85,19),a(89,15)],e=>e?hE:mE,[null,lE]);for(let e of a(75,15.8))t.bar([e,[r+(e[0]-r)*1.19,83,i+(e[2]-i)*1.19]],.4,gE);e.rail([...a(75,17),a(75,17)[0]]),e.rail([...a(89,14.4),a(89,14.4)[0]]),e.dish(r+7,89,i+2,6.5,.7),e.dish(r-9,89,i-2,2.8,-.9),e.mast(r-3,89,i-6,112),e.mast(r+1,89,i-7,103),e.rockets(28,61,-28,.35),t.box([8,61,-38],[14,65,-30],mE),t.box([10,61,-16],[18,64,-10],hE);for(let[t,n,r,i]of[[-64,-98,Math.PI+.3,1],[66,-98,Math.PI-.3,1],[-61,48,.1,1],[62,48,-.1,1]])e.turret(t,44,n,r,i);e.lattice(-61,44,-64,78);for(let e of[-39,38])t.loft([TE(e,44,-70,6.5,10),TE(e,47,-70,5.6,10),TE(e,49.4,-70,3,10)],mE,{shade:.1})}function sD(e){let t=e.solid;for(let n of[-1,1]){let r=(e,t)=>wE(23.5*t,14.5*t,7*t).map(([t,r])=>[n*e,24.5+r,-30.5+t]),i=cE(`outro`,e=>[790-(e.z+30.5)*4.6,285+(39-e.y)*2.5]),a=cE(`frente`,e=>[182+(165-Math.abs(e.x))*2.9,262+(39-e.y)*2.4]);e.tube([r(97,1),r(118,1),r(140,1),r(155,1),r(165,.6)],(e,t)=>t===7||t===0||t===1?lE:e===3?i:t===4?rD:a,[null,i]);for(let t of[112,127,142])e.tube([r(t-1.2,1.05),r(t+1.2,1.05)],()=>hE,[hE,hE]);e.turret(n*142,39,-39,n*1.45,.95),t.box([n*116-4,39,-36],[n*116+4,42,-29],mE),e.rail([[n*100,39,-9.5],[n*150,39,-9.5]]),t.loft([TE(n*145,10.5,-30,11),TE(n*145,4,-30,8),TE(n*145,2,-30,8)],e=>e?gE:mE,{shade:.1});for(let[r,i]of[[106,170]]){let[a,o]=n<0?[-i,-r]:[r,i];e.quad(t,[a,10.4,-90],[o,10.4,-90],[o,10.4,-71],[a,10.4,-71],[0,1,0],[`cima`,269,142,419,184]),e.quad(t,[a,9.8,-90],[o,9.8,-90],[o,9.8,-71],[a,9.8,-71],[0,-1,0],[`cima`,269,142,419,184]),t.bar([[n*96,10,-80.5],[n*171,10,-80.5]],.7,vE),t.loft([TE(n*101,4,-80.5,4),TE(n*101,16,-80.5,4)],mE)}}}function cD(e){let t=e.solid,n=uy[1],[r,i]=[-136.5,-3.5],a=(e,t=1)=>wE(36.5*t,24.5*t,13).map(([t,n])=>[r+t,i+n,e]),o=cE(`frente`,e=>[143+(e.x+173)*3.137,330+(21-e.y)*3.6]),s=cE(`outro`,e=>[641-(e.z-8)*3.53,352+(21-e.y)*3.12]);e.tube([a(8),a(34),a(60),a(86)],(e,t)=>t===0||t===1||t===7?lE:t===4?rD:s);for(let t of[16,37,58,79])e.rib(a,t-2,t+2,1.04,hE);let c=e=>[[-150,5],[-115,5],[n.x1,-1],[n.x1,n.y],[n.x1,n.y],[n.x0,n.y],[n.x0,n.y],[n.x0,-1]].map(([t,n])=>[t,n,e]);for(let[n,r]of[[86,1],[8,-1]])for(let i=0;i<8;i+=1){let s=(i+1)%8;e.quad(t,a(n)[i],a(n)[s],c(n)[s],c(n)[i],[0,0,r],o)}let[l,u]=[c(8),c(86)];for(let t=0;t<8;t+=1){let n=(t+1)%8,i=EE([l[t],l[n]]);Math.hypot(l[t][0]-l[n][0],l[t][1]-l[n][1])<.1||t===4||e.quad(e.inner,l[t],u[t],u[n],l[n],[r+4-i[0],-6-i[1],0],[`frente`,540,318,612,400])}e.floor(n.x0,n.x1,n.z0,n.z1,n.y,[r-8,r+16]),e.block([n.x0,n.y-5,86],[n.x1,n.y-.3,n.z1],{b:uE,all:mE});for(let e=0;e<5;e+=1)t.bar([[n.x0+5+e*10,n.y-5,117],[n.x0+5+e*10,-26,87]],.7,vE);e.rail([[n.x0+.5,n.y,87],[n.x0+.5,n.y,n.z1-.5],[n.x1-.5,n.y,n.z1-.5],[n.x1-.5,n.y,87]]),e.glow.box([-142,6.4,86.1],[-123,7.6,86.7],xE);for(let t of[20,40,60])e.glow.box([-140,4.3,t],[-125,4.8,t+3],SE);t.tex=null,t.loft([TE(r+2,20.5,42,16),TE(r+2,23,42,15)],hE,{shade:.08}),t.loft([[23,12],[27.5,11.2],[31.5,8.6],[34,5],[35,1]].map(([e,t])=>TE(r+2,e,42,t,14)),bE,{shade:.16});for(let t of[-150,-124])e.rockets(t,21,74,0,.6);e.block([-104,-14,20],[-94,10,74],{all:vE,t:lE});for(let e of[24,47,70])for(let n of[-8,4])t.bar([[-101,n,e],[-92,n,e]],1.6,hE,{sides:6})}function lD(e){let t=e.solid,n=uy[2],r=(e,t)=>TE(0,0,0,t).map(([t,,n])=>[e,12+t,51+n]);for(let[t,n]of[[97,116],[140,166]]){e.tube([r(t,9),r((t+n)/2,9),r(n,9)],()=>[`frente`,1078,264,1138,348],[mE,mE]),e.tube([r(t+4,10.5),r(t+7,10.5)],()=>hE,[hE,hE]);for(let r of[-9.2,9.2])e.glow.box([(t+n)/2-1,11,51+r-.2],[(t+n)/2+7,12.6,51+r+.2],xE)}let i=(e,t)=>wE(25.5*t,11.5*t,6*t).map(([t,n])=>[189.5+t,12.5+n,e]),a=cE(`frente`,e=>[1140+(e.x-164)*2.59,285+(24-e.y)*3.4]),o=[`lado`,566,398,662,500];e.tube([i(31,.92),i(36,1),i(68,1),i(73,.94)],(e,t)=>t===0||t===1||t===7?lE:t===4?rD:o,[a,a]);let s=(e,t,n,r)=>[[164+r,e],[215-r,e],[215-r,t-7],[208-r,t-r],[171+r,t-r],[164+r,t-7]].map(([e,t])=>[e,n,t]);e.tube([s(73,109,n.y,0),s(73,109,n.y-2.5,0),s(73,107,n.y-9,9)],e=>e?gE:mE,[lE,gE]);let c=(e,t)=>s(73,95,e,t).map(([e,t,n])=>[e,t,104-n]);e.tube([c(n.y,0),c(n.y-2.5,0),c(n.y-9,6)],e=>e?gE:mE,[lE,gE]);let l=s(73,109,n.y,.4);e.rail([l[1],l[2],l[3],l[4],l[5],l[0]]),e.lattice(205,24,48,44),e.dish(205,24,60,4,.8),t.loft([[24,6],[27,5.4],[29.5,3.4],[30.4,.8]].map(([e,t])=>TE(178,e,52,t,10)),bE,{shade:.14}),e.turret(175,24,41,Math.PI,.35,1)}function uD(e){let t=e.solid,n=[[-43.5,34],[-48,32],[-49,19.5],[-70,15.5],[-72,12],[-73.5,15],[-81,14.6],[-88,9.5],[-91,5]],r=e=>545+(-44-e)*2.95;e.tube(n.map(([e,t])=>TE(0,e,-15,t)),e=>e===0?mE:e===1?gE:e===3||e===4?_E:[`lado`,566,r(n[e][0]),611,r(n[e+1][0])],[null,_E]);for(let e=0;e<6;e+=1){let n=e/6*Math.PI*2;t.bar([[Math.cos(n)*5,-88,-15+Math.sin(n)*5],[Math.cos(n)*5,-98-e%3*5,-15+Math.sin(n)*5]],.45,vE,{end:.15})}for(let[e,n]of[[-34,70],[34,70],[-40,-60],[40,-60]])for(let r of[-1.5,1.5])t.bar([[e+r,-43,n],[e+r,-58-r*2,n]],.4,vE,{end:.12})}function dD(e){let t=e.wheel,n=cE(`lado`,e=>[872+e.z*3.35,397-e.y*3.35]),r=(e,t,n)=>[e,Math.cos(n)*t,Math.sin(n)*t];for(let i=0;i<18;i+=1){let[a,o]=[(i-.5)/18*Math.PI*2+.012,(i+.5)/18*Math.PI*2-.012],s=e=>[r(-7,48,e),r(7,48,e),r(10,45.5,e),r(10,39,e),r(7,37,e),r(-7,37,e),r(-10,39,e),r(-10,45.5,e)];e.tube([s(a),s(o)],(e,t)=>t===0||t===4?[`cima`,955,401,998,436]:n,[gE,gE],t)}for(let r=0;r<6;r+=1){let i=r/6*Math.PI*2,[a,o]=[Math.cos(i),Math.sin(i)],s=(e,t,n)=>[e,a*t-o*n,o*t+a*n];e.tube([8,38].map(e=>[s(-3,e,-2.7),s(3,e,-2.7),s(3,e,2.7),s(-3,e,2.7)]),()=>n,[null,null],t)}let i=(e,t)=>TE(0,0,0,t,14).map(([t,,n])=>[e,t,n]);e.tube([i(-13,6),i(-9,11),i(9,11),i(13,6)],e=>e===1?mE:n,[n,n],t)}var fD=12e4,pD={x:128,y:12,z:51},mD=class{group=new fi;painted=Promise.resolve();made=!1;wheel=null;lamps=new h6;constructor(){this.group.visible=!1}make(){this.made=!0;let e=function(){let e=new eD;for(let t of[iD,aD,oD,sD,cD,lD,uD,dD])t(e);return{solid:e.solid.build(),inner:e.inner.build(),glow:e.glow.build(),wheel:e.wheel.build()}}(),t=new ad({vertexColors:!0,flatShading:!0,roughness:.82,metalness:.12});t.onBeforeCompile=e=>{e.fragmentShader=e.fragmentShader.replace(`#include <emissivemap_fragment>`,`#include <emissivemap_fragment>
        totalEmissiveRadiance += diffuseColor.rgb * (0.15 + 1.6 * smoothstep(0.32, 0.55, diffuseColor.r - diffuseColor.b) * step(0.55, diffuseColor.r));`)};let n=new xs({vertexColors:!0});this.wheel=new I(e.wheel,t),this.wheel.position.set(pD.x,pD.y,pD.z),this.group.add(new I(e.solid,t),this.wheel,new I(e.inner,n),new I(e.glow,new xs({vertexColors:!0}))),this.painted=new cf().loadAsync(new URL(new URL(`estacao-6-JpHidj.webp`,import.meta.url).href,``+import.meta.url).href).then(e=>{let r=new ar(e);r.colorSpace=gt,r.anisotropy=4,r.needsUpdate=!0;for(let e of[t,n])e.map=r,e.needsUpdate=!0}).catch(()=>void 0);for(let[e,t,n,r]of[[-18,112.5,-42,0],[-14,103.5,-43,.5],[-61,88,-64,.2],[205,54,48,.7],[-46,-25,149,0],[46,-25,149,0],[-46,45,70,.4],[46,45,70,.4],[-158,-17,121,.7],[-107,-17,121,.7],[-165,25,-30,.9],[165,25,-30,.9],[0,-110,-15,.3],[170,2,109,.7],[209,2,109,.7]])this.lamps.add(this.group,new F(e,t,n),CE,7,`blink`,r);for(let e of[-40,40])for(let t of[90,110,130])this.lamps.add(this.group,new F(e,-25.3,t),m6.amber,4,`nav`)}update(e,t){let n=B(ay().pos,e);if(this.group.visible=Math.hypot(n.x,n.y,n.z)<fD,!this.group.visible)return;this.made||this.make(),this.group.position.set(n.x,n.y,n.z);let r=f0(iy(),{x:0,y:1,z:0,w:0});this.group.quaternion.set(r.x,r.y,r.z,r.w),this.wheel.rotation.x=t*.12,this.lamps.update(0,1,t)}},hD=class{body;group=new fi;light=new Tf(0xfff4e6,3.4,0,0);dim(e){this.light.intensity=3.4*e}constructor(e){this.body=e;let t=document.createElement(`canvas`);t.width=t.height=128;let n=t.getContext(`2d`),r=n.createRadialGradient(64,64,0,64,64,64);r.addColorStop(0,`rgba(255,240,215,1)`),r.addColorStop(.12,`rgba(255,225,175,.75)`),r.addColorStop(.3,`rgba(255,190,120,.2)`),r.addColorStop(1,`rgba(255,160,90,0)`),n.fillStyle=r,n.fillRect(0,0,128,128);let i=new ms(new es({map:new cl(t),blending:2,depthWrite:!1,toneMapped:!1}));i.scale.setScalar(e.radius*14);let a=new I(new Su(e.radius,64,40),new xs({color:0xfff3dc,toneMapped:!1}));this.group.add(a,i,this.light)}update(e){this.group.position.set(this.body.pos.x-e.x,this.body.pos.y-e.y,this.body.pos.z-e.z)}},gD=class{lines;seeds;shift=new F;v=new F;constructor(){let e=xy(5);this.seeds=Float32Array.from({length:780},()=>Sy(e)*_D);let t=new go;t.setAttribute(`position`,new eo(new Float32Array(1560),3).setUsage(xt)),this.lines=new Ec(t,new mc({color:0x9fb4cc,transparent:!0,opacity:.35,depthWrite:!1})),this.lines.frustumCulled=!1}update(e,t){let n=Math.hypot(e.x,e.y,e.z);if(this.lines.visible=n>1,n<=1)return;let r=60*Math.log2(1+n/60);this.v.set(e.x,e.y,e.z).multiplyScalar(r/n),this.shift.addScaledVector(this.v,t);let i=this.lines.geometry.getAttribute(`position`),a=e=>e-Math.floor(e/_D)*_D-_D/2;for(let e=0;e<260;e+=1){let t=a(this.seeds[e*3]-this.shift.x),n=a(this.seeds[e*3+1]-this.shift.y),r=a(this.seeds[e*3+2]-this.shift.z);i.setXYZ(e*2,t,n,r),i.setXYZ(e*2+1,t+this.v.x*.02+.15,n+this.v.y*.02,r+this.v.z*.02)}i.needsUpdate=!0}},_D=500,vD=280,yD=55,bD=class{points;stir=0;under=null;alive=0;at=new Float32Array(vD*3);vel=new Float32Array(vD*3);life=new Float32Array(vD*4).fill(1);look=new Float32Array(vD*2);tint=new Float32Array(vD*3);origin=R();next=0;debt=0;splashes=0;landing=``;ground=new Float32Array(3);size=1;constructor(){let e=new go,t=(t,n,r)=>{e.setAttribute(t,new eo(n,r).setUsage(xt))};t(`position`,this.at,3),t(`look`,this.look,2),t(`tint`,this.tint,3),this.points=new al(e,new rd({transparent:!0,depthWrite:!1,uniforms:{uScale:{value:500},uClose:{value:1}},vertexShader:`
#include <common>
#include <logdepthbuf_pars_vertex>
uniform float uScale;
uniform float uClose;
attribute vec2 look;
attribute vec3 tint;
varying float vA;
varying vec3 vC;
void main() {
  vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
  gl_Position = projectionMatrix * mvPosition;
  gl_PointSize = look.y > 0.0 ? clamp(look.x * uScale / max(0.5, -mvPosition.z), 1.0, 420.0) : 0.0;
  // Junto da câmera some, para não tapar a tela.
  vA = look.y * smoothstep(3.0 * uClose, 14.0 * uClose, -mvPosition.z);
  vC = tint;
  #include <logdepthbuf_vertex>
}`,fragmentShader:`
#include <common>
#include <logdepthbuf_pars_fragment>
varying float vA;
varying vec3 vC;
void main() {
  #include <logdepthbuf_fragment>
  float d = length(gl_PointCoord - 0.5) * 2.0;
  float a = vA * (1.0 - smoothstep(0.15, 1.0, d));
  if (a < 0.004) discard;
  gl_FragColor = vec4(vC, a);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`})),this.points.frustumCulled=!1,this.points.renderOrder=3,this.points.visible=!1}update(e,t,n,r,i,a=1){this.size=a;let o=C0(e.near),s=e.altitude<90&&o.kind!==`sol`&&o.kind!==`estacao`;this.under=null;let c=0;if(s&&(c=this.emit(e,o,t,i)),this.stir+=(c-this.stir)*(1-Math.exp(-i*(c>this.stir?6:.7))),this.splashes=e.splashes,this.landing=e.landing,this.step(o,i),this.points.visible=this.alive>0,this.points.visible){this.points.material.uniforms.uScale.value=r,this.points.material.uniforms.uClose.value=a,this.points.position.set(this.origin.x-n.x,this.origin.y-n.y,this.origin.z-n.z);for(let e of[`position`,`look`,`tint`])this.points.geometry.getAttribute(e).needsUpdate=!0}}emit(e,t,n,r){let i=W(B(n,t.pos)),a=m2(t,n),o=z(t.pos,V(i,a?t.radius:c2(t,i))),s=Math.max(0,H(B(n,o),i)-y2);this.alive&&U(B(o,this.origin))>2e4&&(this.life.fill(1),this.alive=0),this.alive||(this.origin=o);let c=B(e.vel,V(i,H(e.vel,i))),l=U(c);if(a)this.under=o,this.ground.set([1,1.15,1.2]);else{let e=s2(t);e.color(this.ground,0,e.raw(i.x,i.y,i.z),0,i.x,i.y,i.z);for(let e=0;e<3;e+=1)this.ground[e]=this.ground[e]*1.15+.16}let u=.02+.98*Math.min(1,Math.max(0,H(i,x0(t))*2.5+.2)),d=W(u0(i,R(.31,.9,.2))),f=u0(i,d),p=Math.max(0,1-s/yD),m=e.lift*Math.max(e.gear,e.hover)*p,h=Math.max(0,1-s/35)*Math.min(1,Math.max(0,l-25)/120),g=e.wet>.05?Math.min(1,l/25):0,_=(e,t,n,r,a,s,c,l)=>{for(let p=0;p<e;p+=1){let e=Math.random()*Math.PI*2,p=z(V(d,Math.cos(e)),V(f,Math.sin(e))),m=.6+Math.random()*.7,h=Math.random()<c;this.spawn(z(o,z(V(p,t*m*this.size),V(i,.4*this.size))),z(V(p,n*m),V(i,r*m*(h?1.7:1))),h?a*.16:a*m,s*(.7+Math.random()*.6),+!!h,u,h?.8:l)}};for(this.debt=Math.min(12,this.debt+(m*120+Math.max(h,g)*100)*r);this.debt>=1;)if(--this.debt,Math.random()*(m*120+Math.max(h,g)*100)<m*120)_(1,7+s*.1,7+m*13,2+m*5,a?7:10,1.8,a?.3:0,a?.75:.95);else{let e=V(W(c),-1),t=V(u0(i,e),Math.random()<.5?-1:1),n=a&&Math.random()<.4,s=z(o,z(V(e,4*this.size+Math.random()*Math.min(14,l*r)),V(t,(3+Math.random()*4)*this.size)));this.spawn(s,z(V(c,.25*Math.min(1,60/l)),z(V(t,4+Math.random()*7),V(i,3+Math.random()*(a?9:5)))),n?.9:7,1.6,+!!n,u,n?.9:.75)}let v=0;return e.splashes!==this.splashes&&a&&(v=Math.min(1,.35+e.splash/25),_(Math.round(30+v*80),8,4+v*14,5+v*17,5+v*4,1.6+v,.55,.42)),e.landing===`landed`&&this.landing===`down`&&!a&&_(36,7,8+e.touch*2,2.5,8,1.8,0,.8),a?Math.max(v*3,m,h*.8,e.wet>0?.22+g*.6:0):0}spawn(e,t,n,r,i,a,o){let s=this.next;n*=this.size,t=V(t,Math.sqrt(this.size)),this.next=(s+1)%vD,this.at.set([e.x-this.origin.x,e.y-this.origin.y,e.z-this.origin.z],s*3),this.vel.set([t.x,t.y,t.z],s*3),this.life.set([0,r,n,i],s*4);let c=a*(.85+Math.random()*.3)*(i?1.25:1);this.tint.set([this.ground[0]*c,this.ground[1]*c,this.ground[2]*c],s*3),this.alpha[s]=o}alpha=new Float32Array(vD);step(e,t){this.alive=0;let n=W(B(this.origin,e.pos)),r=e.air?Math.exp(-t*1.3):1;for(let i=0;i<vD;i+=1){let a=i*3,o=i*4,s=this.life[o]+t,c=s/this.life[o+1];if(this.life[o]=s,c>=1){this.look[i*2+1]=0;continue}this.alive+=1;let l=this.life[o+3],u=e.gravity*(l?1.3:e.air?.12:1)*t,d=l?1:r;this.vel[a]=this.vel[a]*d-n.x*u,this.vel[a+1]=this.vel[a+1]*d-n.y*u,this.vel[a+2]=this.vel[a+2]*d-n.z*u;for(let e=0;e<3;e+=1)this.at[a+e]=this.at[a+e]+this.vel[a+e]*t;this.look[i*2]=this.life[o+2]*(l?1:.35+.95*Math.sqrt(c)),this.look[i*2+1]=this.alpha[i]*Math.min(1,c*8)*(1-c)**1.3}}},xD=62,SD=new F(0,1,0),CD=new F(0,0,1),wD=new F(1,0,0),TD=class{renderer;camera=new xf(xD,1,.1,1e11);pool=new t6;auto=new e6;cockpit=!1;seat=0;stowed=!0;walk=null;belly=new xf(78,1.6,.1,1e11);bellyView=new cr(384,240,{type:g});frames=0;aside=0;free={on:!1,yaw:0,pitch:0};zoom=1;fixed=null;chunks=0;scene=new xi;planets;sun;ships={carga:new rE,caca:new lS,arraia:new _w};craft=`carga`;get ship(){return this.ships[this.craft]}cars={picape:new vb,jipe:new ux};spare=new ux;kind=`jipe`;get truck(){return this.cars[this.kind]}truckShadow=ED();dust=new gD;stars=function(){let e=xy(77),t=()=>Sy(e),n=new Float32Array(21e3),r=new Float32Array(21e3),i=new hn().setFromEuler(new xr(1,.3,.5)),a=new F,o=new yi;for(let e=0;e<7e3;e+=1){let s=t()*Math.PI*2,c=e%2==0?t()*2-1:(t()+t()+t()-1.5)*.22;a.set(Math.cos(s)*Math.sqrt(1-c*c),c,Math.sin(s)*Math.sqrt(1-c*c)).applyQuaternion(i),a.multiplyScalar(1e3).toArray(n,e*3);let l=.12+.88*t()**(e%2==0?5:9);o.setHSL(t()<.3?.08:.6,.5,.82).multiplyScalar(l).toArray(r,e*3)}let s=new go;s.setAttribute(`position`,new eo(n,3)),s.setAttribute(`color`,new eo(r,3));let c=new al(s,new el({size:2,sizeAttenuation:!1,vertexColors:!0,depthTest:!1,depthWrite:!1,toneMapped:!1}));return c.renderOrder=-10,c.frustumCulled=!1,c}();ambient=new np(9414344,.07);day=0;lights=`auto`;beam=new Cf(0xfff0d6,0,700,.62,.7,0);warm=new Tf(0xffc98a,0,20,1.6);moon=new tp(0x9db4e0,0);dark=0;near=1;bases=iv.map(e=>new x3(e));station=new mD;rcs=new yw;plasma=new f6;spray=new bD;tide=R();shadow=ED();look=new hn;base=Math.min(window.devicePixelRatio,1.5);started=!1;width=1;height=1;time=0;bank=0;surge=0;constructor(e){this.renderer=new c0({antialias:!0,stencil:!0,logarithmicDepthBuffer:!0,powerPreference:`high-performance`}),this.renderer.toneMapping=4,e.appendChild(this.renderer.domElement),this.planets=y0.filter(e=>e.kind!==`sol`&&e.kind!==`estacao`).map(e=>new l6(e,this.pool)),this.sun=new hD(y0.find(e=>e.kind===`sol`)),this.scene.add(this.moon,this.beam,this.beam.target,this.warm,this.stars,this.sun.group,...this.planets.map(e=>e.group),this.ships.carga.group,this.ships.caca.group,this.ships.arraia.group,this.cars.picape.group,this.cars.jipe.group,this.spare.group,this.truckShadow,this.dust.lines,this.shadow,this.plasma.group,this.spray.points,this.station.group,...this.bases.map(e=>e.group)),this.scene.add(this.ambient),window.addEventListener(`resize`,()=>this.resize()),this.resize()}resize(){let e=window.innerWidth,t=window.innerHeight;this.width=e,this.height=t,this.renderer.setPixelRatio(function(e,t,n,r){return Math.min(e,Math.max(e*t,360/Math.max(1,Math.min(n,r))))}(this.base,this.auto.scale,e,t)),this.renderer.setSize(e,t),this.camera.aspect=e/t,this.camera.updateProjectionMatrix()}turn(e,t){if(!this.free.on)return;let n=(e,t)=>Math.max(-t,Math.min(t,e));this.free.yaw-=e*.005,this.cockpit&&!this.walk&&(this.free.yaw=n(this.free.yaw,2.4)),this.free.pitch=n(this.free.pitch-t*.005,this.cockpit?1.1:1.35)}stand(e){let t=e?this.truck:this.ship;this.walk={x:0,z:t.seats[this.seat].z,step:0}}places(e){return(e?this.truck:this.ship).seats.length}sit(e){if(!this.walk)return;let{x:t,z:n}=this.walk,r=(e?this.truck:this.ship).seats.map(e=>Math.hypot(e.x-t,e.z-n));this.seat=r.indexOf(Math.min(...r)),this.walk=null}stroll(e,t,n,r){let i=this.walk;if(!i)return;let a=e?this.truck:this.ship,o=Math.max(1,Math.hypot(t,n)),[s,c]=[Math.sin(this.free.yaw),Math.cos(this.free.yaw)],l=a.pace*r/o,u=!e&&this.stowed&&this.craft===`carga`?_x.spot-3.3:1/0,d=(e,t)=>t<u&&a.walks.some(([n,r,i,a])=>e>=n&&e<=r&&t>=i&&t<=a),f=i.x+(n*c-t*s)*l,p=i.z+(-n*s-t*c)*l;d(f,i.z)&&(i.x=f),d(i.x,p)&&(i.z=p),i.step+=Math.min(1,Math.hypot(t,n))*r*9}cut(){this.started=!1,this.walk=null,this.seat=0,this.free.yaw=this.free.pitch=0}draw(e,t,n,r,i,a=null){this.time+=r,this.auto.frame(r*1e3,1e3/45)&&this.resize();let o=a?t:null;a&&(t=a.view);let s=d0(e.pos,t.pos,n);this.kind=a?a.rover.kind:t.car,this.craft=(o??t).model;let c=a?this.truck:this.ship;this.seat=Math.min(this.seat,c.seats.length-1);let l=c.group;l.quaternion.set(e.rot.x,e.rot.y,e.rot.z,e.rot.w).slerp(new hn(t.rot.x,t.rot.y,t.rot.z,t.rot.w),n),this.started&&!this.cockpit?this.look.slerp(l.quaternion,1-Math.exp(-r*5)):this.look.copy(l.quaternion),this.started=!0,this.bank+=((t.landing?0:t.spin.y/K.turn.yaw*.45)-this.bank)*(1-Math.exp(-r*4)),this.cockpit||l.quaternion.multiply(this.spin.setFromAxisAngle(CD,this.bank));let u=this.free;u.on||(u.yaw=Math.atan2(Math.sin(u.yaw),Math.cos(u.yaw))*Math.exp(-r*7),u.pitch*=Math.exp(-r*7)),this.aside+=(+!!a?.rover.dock-this.aside)*(1-Math.exp(-r*(this.aside>.01||a?.rover.dock?2.5:9)));let d=a&&!this.cockpit?this.aside:0;a?.rover.dock&&o&&!this.cockpit&&this.look.slerp(this.spin.set(o.rot.x,o.rot.y,o.rot.z,o.rot.w),1-Math.exp(-r*6)),this.view.copy(this.look).multiply(this.spin.setFromAxisAngle(SD,u.yaw+.55*d)).multiply(this.spin.setFromAxisAngle(wD,u.pitch)),this.surge+=((t.slow?-.34:t.cruise?.16:0)-this.surge)*(1-Math.exp(-r*(t.slow?3.5:1.8)));let f=(this.craft===`arraia`&&!a?1.9:1)*(1+this.surge)*this.zoom*Math.max(1,1.25/this.camera.aspect),p=z(s,this.cockpit?G(this.look,this.walk?R(this.walk.x,c.stand+.03*Math.sin(this.walk.step),this.walk.z):c.seats[this.seat]):G(this.view,a?R(0,(2.9-.9*d)*f,(10.5+8.5*d)*f):R(0,9*f,38*f)));if(a&&!this.cockpit){let e=av(a.rover.near),t=t=>!e||!pv(e,d0(s,p,t),.7),n=1;if(e&&U(B(s,e.pos))<90){for(let e=.3;e<=1;e+=.07)if(!t(e)){n=e-.07;break}}this.near+=(n-this.near)*(1-Math.exp(-r*(n<this.near?14:2.5))),p=d0(s,p,this.near)}this.cockpit||(p=function(e,t){let n=gy(e);if(!n)return t;let[r,i]=[ly(e),ly(t)];if(r.z>n.roof+4&&i.z>n.roof||r.z>n.roof+40)return t;let a=n.y+n.top-1;return oy(R(vy(i.x,n.x0+1.5,n.x1-1.5),vy(i.y,n.y+1,a),n.back?Math.max(i.z,n.z0+1.5):i.z))}(s,p));let m=r4(p),h=this.heightOver(m,p),g=a?.9:2.5,_=this.fixed?this.fixed.eye:h<g&&!this.cockpit?z(p,V(W(B(p,m.pos)),g-h)):p;this.camera.quaternion.copy(this.view),this.fixed&&this.camera.quaternion.set(this.fixed.rot.x,this.fixed.rot.y,this.fixed.rot.z,this.fixed.rot.w);let v=Math.max(t.heat,t.slow?1.3:0);if(v>.05){let e=v*.0035;this.camera.quaternion.multiply(this.spin.setFromAxisAngle(wD,e*Math.sin(this.time*47))).multiply(this.spin.setFromAxisAngle(SD,e*Math.sin(this.time*39+1)))}let y=Math.hypot(t.vel.x,t.vel.y,t.vel.z),b=this.fixed?this.fixed.fov:xD+(t.cruise?14*Math.min(1,Math.log10(1+y/K.cruiseMin)/4):t.slow?-9:0);Math.abs(this.camera.fov-b)>.05&&(this.camera.fov+=(b-this.camera.fov)*(1-Math.exp(-r*3)),this.camera.updateProjectionMatrix()),this.stowed=(o??t).cargo&&this.craft!==`caca`;let x=this.stowed&&!a&&(this.cockpit||t.ramp>0);for(let e of Object.values(this.cars))e.group.visible=e===this.truck&&(a!==null||x);for(let e of Object.values(this.ships))e.group.visible=e===this.ship;for(let e of[this.ship,...Object.values(this.cars)])e.glass.opacity=this.cockpit&&e===c?.1-.08*this.dark:e===this.ships.caca?.62:.3;l.position.set(s.x-_.x,s.y-_.y,s.z-_.z);let S=K.turn;if(this.truckShadow.visible=!1,this.cars.jipe.seated(this.cockpit&&a!==null),a&&o){this.truck.update({drive:a.drive.boost?1:a.drive.drive,turn:a.drive.turn,burn:a.rover.burn,speed:U(a.rover.vel),brake:(a.rover.parked||a.drive.drive<0)&&U(a.rover.vel)>2,flying:a.rover.flying,fold:a.rover.fold,rig:a.rover.rig},this.time,r);let e=this.ship.group;e.quaternion.set(o.rot.x,o.rot.y,o.rot.z,o.rot.w),e.position.set(o.pos.x-_.x,o.pos.y-_.y,o.pos.z-_.z),this.castShadow(this.truckShadow,t,s,_,this.kind===`jipe`?6:7.4,Y.ride),t=o}if(x){this.truck.update({drive:0,turn:0,burn:0,speed:0,brake:!1,flying:!1,fold:1},this.time,r);let e=this.truck.group;e.quaternion.copy(l.quaternion),e.position.set(0,bx(t)+(this.kind===`jipe`?Y.ride:Y.belly),_x.spot).applyQuaternion(e.quaternion).add(l.position)}this.spare.group.visible=!1,this.craft===`arraia`&&(this.cockpit?!a:t.ramp>0)&&(this.kind===`jipe`?[`picape`,`jipe`]:[`jipe`,`jipe`]).forEach((e,n)=>{let i=e===`jipe`&&(n>0||this.kind===`jipe`)?this.spare:this.cars[e],a=i.group;i.update({drive:0,turn:0,burn:0,speed:0,brake:!1,flying:!1,fold:1},this.time,r),a.visible=!0,a.quaternion.copy(this.ship.group.quaternion),a.position.set(0,bx(t)+(e===`jipe`?Y.ride:Y.belly),yx[n+1]).applyQuaternion(a.quaternion).add(this.ship.group.position)});let C=r4(t.pos),w=W(B(t.pos,C.pos)),T=t.landing?0:-Math.atan2(H(w,G(t.rot,R(0,0,-1))),H(w,G(t.rot,R(0,1,0))));this.ship.update({legs:t.legs,ramp:t.ramp,slope:t.slope,down:T,eco:t.eco,air:t.cruise?0:Math.min(1,S0(C,t.pos)*8),speed:U(t.vel),burn:t.burn,lift:t.lift,cruise:t.cruise,gear:t.gear,hover:t.hover,reverse:t.reverse,pitch:t.spin.x/S.pitch,yaw:t.spin.y/S.yaw,roll:t.spin.z/S.roll,slide:i},this.time,r);let E=this.ship.group;this.rcs.group.parent!==E&&E.add(this.rcs.group),this.rcs.fit(this.craft===`arraia`),this.craft===`arraia`&&this.ships.arraia.within(this.cockpit&&!a,t,this.time),this.rcs.update(t.jets,t.twist,r),this.castShadow(this.shadow,t,a?t.pos:s,_,this.craft===`arraia`?54:30,y2),a&&(t=a.view),this.sun.update(_),this.stars.quaternion.set(Sv.rot.x,Sv.rot.y,Sv.rot.z,Sv.rot.w),this.dust.update(t.vel,r),this.plasma.update(t.heat,t.vel,l.position,this.time),this.spray.update(t,s,_,this.renderer.domElement.height/(2*Math.tan(this.camera.fov*Math.PI/360)),r,a?.3:1),this.moveSea(_),this.pool.begin(),this.chunks=0;for(let e of this.planets)this.chunks+=e.update(_);this.pool.end();for(let e of this.bases)e.update(_,this.time);this.station.update(_,this.time),this.day=Math.max(...this.planets.map(e=>e.day));let D=Math.max(0,1-this.day*1.5)**2;this.stars.visible=D>.005,this.stars.material.color.setScalar(D),this.ambient.intensity=.07+.55*this.day,this.dust.lines.material.opacity=.35-.23*this.day,this.shine(s,o,c,a!==null,t,r),this.camera.updateMatrixWorld(),this.lookBelow(a===null),this.renderer.render(this.scene,this.camera),this.eye=_}shine(e,t,n,r,i,a){let o=r4(e),s=B(e,o.pos),c=o.kind!==`sol`&&o.kind!==`estacao`&&U(s)-o.radius<5e4,l=H(W(s),x0(o)),u=c?Math.min(1,Math.max(0,(.16-l)/.18)):0,d=Math.acos(Math.min(1,o.radius/U(s)));this.sun.dim(c?Math.min(1,Math.max(0,(Math.asin(Math.max(-1,Math.min(1,l)))+d+.06)/.07)):1),this.dark+=(u-this.dark)*(1-Math.exp(-a*2));let f=W(s),p=W(u0(f,R(.31,.9,.2)));this.moon.position.set(f.x+p.x*.8,f.y+p.y*.8,f.z+p.z*.8),this.moon.intensity=.42*this.dark;let m=t??i,h=this.lights===`off`?0:1,g=this.lights===`auto`?this.dark:h,_=h*(.45+.55*this.dark);this.ship.shine(r?0:g,_,this.time,this.dark),this.truck.shine(r?g:0,r?_:0,this.time);let v=(e,t,n,r,i)=>{e.position.set(n,r,i).applyQuaternion(t.quaternion).add(t.position)},y=r?.14:.16+.75*Math.max(m.gear,m.hover),b=r?-2.9:this.craft===`arraia`?-34:-12;v(this.beam,n.group,0,r?.6:-.9,b),v(this.beam.target,n.group,0,(r?.6:-.9)-y*10,b-10),this.beam.distance=r?160:700,this.beam.intensity=2.4*g;let x=this.ship.group;if(this.cockpit&&!r){let{y:e,z:t}=this.ship.cabin;v(this.warm,x,0,e,this.walk?this.walk.z:t),this.warm.distance=12,this.warm.intensity=h*(.6+1.4*this.dark)}else v(this.warm,x,0,m.ramp>0?-.2:-4,m.ramp>0?3:0),this.warm.distance=24,this.warm.intensity=h*this.dark*Math.max(m.ramp*16,m.gear*15);let S=gy(e);if(S&&ly(e).z<S.roof+12){let t=B(oy(R(ly(e).x,S.y+S.top-4,ly(e).z+8)),e);this.warm.color.setHex(0xd8ecff),this.warm.position.set(t.x,t.y,t.z).add(n.group.position),this.warm.distance=0,this.warm.decay=0,this.warm.intensity=2.2,this.sun.dim(.12)}else this.warm.color.setHex(0xffc98a),this.warm.decay=1.6}lookBelow(e){if(!this.cockpit||!e||this.frames++%3)return;let{group:t,screen:n}=this.ship,r=n.material;r.map||(r.map=this.bellyView.texture,r.color.setScalar(1),r.needsUpdate=!0),this.belly.position.set(0,-3.5,0).applyQuaternion(t.quaternion).add(t.position),this.belly.quaternion.copy(t.quaternion).multiply(this.spin.setFromAxisAngle(wD,-Math.PI/2)),this.belly.updateMatrixWorld(),n.visible=!1,this.renderer.setRenderTarget(this.bellyView),this.renderer.render(this.scene,this.belly),this.renderer.setRenderTarget(null),n.visible=!0}moveSea(e){U(B(e,this.tide))>2e4&&(this.tide=e);let t=B(e,this.tide);c6.uSea.value.set(t.x,t.y,t.z),c6.uTime.value=this.time;let n=x0(r4(e));c6.uSunDir.value.set(n.x,n.y,n.z);let{under:r,stir:i}=this.spray;r?c6.uStir.value.set(r.x-e.x,r.y-e.y,r.z-e.z,Math.min(1,i)):c6.uStir.value.w=0}heightOver(e,t){if(e.kind===`estacao`)return 1/0;let n=t4(e,t);if(n>200||e.kind===`sol`)return n;let r=B(t,e.pos);return U(r)-c2(e,W(r))}castShadow(e,t,n,r,i,a){let o=r4(n);if(e.visible=!1,t.altitude>250||o.kind===`sol`||o.kind===`estacao`)return;let s=W(B(n,o.pos)),c=x0(o),l=H(s,c);if(l<.12)return;let u=this.heightOver(o,n),d=W(B(z(n,V(c,-Math.min(u/l,400))),o.pos)),f=z(o.pos,V(d,c2(o,d)+.25)),p=(e,n)=>{let i=W(B(z(f,G(t.rot,R(e,0,n))),o.pos)),a=z(o.pos,V(i,c2(o,i)+.25));return new F(a.x-r.x,a.y-r.y,a.z-r.z)},m=e.geometry.getAttribute(`position`);for(let e=0;e<7;e+=1)for(let t=0;t<7;t+=1)m.setXYZ(e*7+t,...p((t/6-.5)*i,(e/6-.5)*i).toArray());m.needsUpdate=!0,e.visible=!0,e.material.opacity=.62*Math.max(0,1-(u-a)/240)}view=new hn;spin=new hn;eye=R();spot=new F;project(e){this.spot.set(e.x-this.eye.x,e.y-this.eye.y,e.z-this.eye.z).normalize().multiplyScalar(100).applyMatrix4(this.camera.matrixWorldInverse);let t=this.spot.z<0;return this.spot.applyMatrix4(this.camera.projectionMatrix),{x:(this.spot.x*.5+.5)*this.width,y:(.5-this.spot.y*.5)*this.height,front:t}}};function ED(){let e=document.createElement(`canvas`);e.width=e.height=128;let t=e.getContext(`2d`);t.filter=`blur(5px)`,t.fillStyle=`#000`,t.beginPath();for(let[e,n]of[[54,16],[74,16],[88,48],[78,108],[50,108],[40,48]])t.lineTo(e,n);t.fill();for(let e of[44,79]){t.fillRect(22,e-5,84,11);for(let n of[20,95])t.fillRect(n,e-10,13,22)}let n=new I(new xu(1,1,6,6),new xs({map:new cl(e),transparent:!0,depthWrite:!1,side:2}));return n.frustumCulled=!1,n.renderOrder=1,n}var eO=class{el;enabled=!1;since=0;last=0;frames=0;work=0;worst=0;constructor(){let e=document.createElement(`style`);e.textContent=`.fps-meter { position: fixed; right: 10px; bottom: 6px; z-index: 30; padding: 2px 7px; border-radius: 6px; font: 600 12px/1.4 ui-monospace, Consolas, monospace; color: #e8f0d8; background: rgba(10, 14, 20, .62); pointer-events: none; }`,document.head.appendChild(e),this.el=document.createElement(`div`),this.el.className=`fps-meter`,this.el.hidden=!0,document.body.appendChild(this.el)}setEnabled(e){this.enabled=e,this.el.hidden=!e,this.since=0}frame(e,t=performance.now()){if(!this.enabled)return;if(this.since===0||e-this.last>1e3){this.since=e,this.last=e,this.frames=0,this.work=0,this.worst=0;return}this.frames+=1,this.work+=t-e,this.worst=Math.max(this.worst,e-this.last),this.last=e;let n=e-this.since;if(n<500)return;let r=e=>e.toFixed(1).replace(`.`,`,`);this.el.textContent=`${Math.round(this.frames*1e3/n)} FPS · ${r(this.work/this.frames)} ms · pior ${r(this.worst)} ms`,this.since=e,this.frames=0,this.work=0,this.worst=0}},tO=`space_opcoes`,nO={volume:.7,sens:1,invert:!1,easy:!1,manual:!1,fps:!0,full:!0},rO=e=>e<5400?`${dS(e/60,0)} min`:e<172800?`${dS(e/3600,1)} h`:`${dS(e/86400,0)} dias`,iO=[[`Shift / Ctrl`,`ou Tab no lugar do Ctrl: mais / menos potência; segurar Shift no máximo é turbo, Ctrl abaixo de zero é ré`],[`W / S`,`manche: nariz desce / sobe`],[`A / D`,`virar; no pouso, deslizar`],[`Q / E`,`girar`],[`Mouse`,`ajuste fino (clique prende, Esc solta)`],[`Espaço`,`estagnar: para onde está e segura`],[`X`,`cruzeiro: com alvo, vai até ele; sem alvo, segue o nariz`],[`G`,`pousar e decolar`],[`B`,`hover (motores para baixo) ou voo; no espaço, docking, com jatinhos. Nos dois, W A S D deslizam, Q E viram, Shift e Ctrl sobem e descem`],[`Z`,`escolher o alvo, ou nenhum`],[`F`,`mirar no alvo`],[`C`,`câmera: de fora, solta, cabine`],[`T`,`soltar a câmera; na cabine, levantar e andar por dentro, e sentar`],[`1 2 3 4`,`escolher o banco`],[`L`,`luzes: automáticas, acesas ou apagadas`],[`Botão direito`,`segurar para olhar em volta`],[`M`,`pouso automático ou manual`],[`V`,`pousada: o carro sai pela rampa de trás; perto da nave, ele volta para o porão (de novo: pula a manobra)`],[`F`,`pousada: troca o carro do porão, jipe ${l0.jipe} ou picape ${l0.picape}; na picape, dobra as asas`],[`N`,`pousada: troca de nave, a ${l0.carga} (carga), o ${l0.caca} (caça, não leva carro) ou a ${l0.arraia} (cargueiro pesado, voa por telas)`],[`No carro`,`W acelera, S freia, A e D viram, Shift turbo, Espaço para`],[`H`,`este menu`]],aO=[[`Alavanca`,`meio é zero; frente, com turbo na ponta; trás, ré`],[`Estagnar`,`para e segura no lugar`],[`Cruzeiro`,`com alvo, vai até ele; sem alvo, segue o nariz`],[`Pouso`,`de qualquer altura; a alavanca sobe e desce`],[`Hover`,`motores para baixo, ou voo; no espaço, docking`],[`Mira (no alto)`,`escolhe o alvo, ou nenhum`],[`Esquerda`,`arraste para virar a nave ou dirigir o carro`],[`Carro`,`aparece com a nave pousada; perto dela, embarca`],[`Nave`,`pousada: troca entre a ${l0.carga} (carga), o ${l0.caca} (caça) e a ${l0.arraia} (cargueiro pesado)`],[`Banco e boneco`,`na cabine: trocar de banco e andar por dentro`],[`Olho`,`arraste na direita para olhar em volta`]],oO=[...y0,...iv].map(({id:e})=>e),sO=class{options;changed;seen=new Map;els=new Map;marks=new Map;noticeLeft=0;landed=!1;clock=1;constructor(e,t,n){this.options=e,this.changed=t;for(let e of[...y0.map(e=>e.id),...iv.map(e=>e.id),`rumo`,`nave`]){let t=document.createElement(`div`);t.className=e===`rumo`?`mark course`:`mark`,t.innerHTML=`<i></i><span></span>`,this.get(`marks`).appendChild(t),this.marks.set(e,{el:t,label:t.lastElementChild,at:``,shown:!0})}this.fillHelp(),window.addEventListener(`resize`,()=>this.fillHelp()),document.body.classList.contains(`touch`)&&(this.get(`help`).hidden=!0);for(let t of[`volume`,`sens`]){let n=this.get(`o-${t}`);n.value=String(e[t]),n.addEventListener(`input`,()=>{e[t]=Number(n.value),this.save()})}for(let t of[`easy`,`invert`,`manual`,`full`,`fps`]){let n=this.get(`o-${t}`);n.checked=e[t],n.addEventListener(`change`,()=>{e[t]=n.checked,n.blur(),this.save()})}this.get(`o-restart`).addEventListener(`click`,()=>{n(),this.toggleHelp()}),this.get(`o-base`).addEventListener(`click`,()=>{n(`base`),this.toggleHelp()}),this.get(`o-station`).textContent=`Ir para a ${l0.estacao}`,this.get(`o-station`).addEventListener(`click`,()=>{n(`estacao`),this.toggleHelp()}),this.get(`o-close`).addEventListener(`click`,()=>this.toggleHelp())}get(e){let t=this.els.get(e);return t||(t=document.getElementById(e),this.els.set(e,t)),t}fillHelp(){let e=document.body.classList.contains(`touch`);this.html(`help-list`,(e?aO:iO).map(([e,t])=>`<dt>${e}</dt><dd>${t}</dd>`).join(``))}save(){(function(e){try{localStorage.setItem(tO,JSON.stringify(e))}catch{}})(this.options),this.changed()}set(e,t){this.options[e]=t,this.get(`o-${e}`).checked=t,this.save()}toggleHelp(){this.get(`help`).hidden=!this.get(`help`).hidden}text(e,t){this.seen.get(e)!==t&&(this.seen.set(e,t),this.get(e).textContent=t)}html(e,t){this.seen.get(e)!==t&&(this.seen.set(e,t),this.get(e).innerHTML=t)}name(e,t,n){let r=`${e}.${t}`,i=n?`1`:``;(this.seen.get(r)??``)!==i&&(this.seen.set(r,i),this.get(e).classList.toggle(t,n))}show(e,t){let n=`${e}?`,r=t?`1`:`0`;this.seen.get(n)!==r&&(this.seen.set(n,r),this.get(e).hidden=!t)}move(e,t){let n=`${e}>`;this.seen.get(n)!==t&&(this.seen.set(n,t),this.get(e).style.transform=t)}update(e,t,n,r,i,a){i.notice&&(this.text(`notice`,i.notice),i.notice=``,this.noticeLeft=3),this.noticeLeft-=r,this.show(`notice`,this.noticeLeft>0);let o=document.pointerLockElement!==null;this.show(`ring`,o&&!n.looking&&!e.landing),o&&this.move(`stick`,`translate(${Math.round(n.stick.x*60)}px,${Math.round(n.stick.y*60)}px)`),this.clock+=r;let s=this.clock>=.1;s&&(this.clock=0,this.panels(e,t,n,a,i)),this.placeMarks(e,t,s),this.placeHome(i,t,a)}panels(e,t,n,r,i){let a=C0(e.near),o=e.target?yv(e.target):null,s=!e.assist&&!e.landing&&a.gravity>0&&e.altitude<a.radius*3?l4(e):null,c=S0(a,e.pos);this.text(`speed`,r?`${dS(U(e.vel)*3.6,0)} km/h`:pS(U(e.vel))),this.text(`mode`,r?r.dock?r.dock.out?`Saindo do porão`:`Indo para o porão`:r.fold>.5?`Asas dobradas`:`${r.kind===`jipe`?`Jipe`:`Picape`} ${l0[r.kind]}${r.flying?` no ar`:r.sea?` na água`:r.parked&&U(r.vel)<.5?` parad`+(r.kind===`jipe`?`o`:`a`):``}`:e.landing&&!e.slow?{down:e.manual?`Pouso manual`:`Pousando`,hover:`Modo hover`,dock:`Modo docking`,landed:e.wet>0?`Flutuando`:`Pousada`,up:`Decolando`}[e.landing]:e.slow?`Saindo do cruzeiro`:e.heat>.05&&!e.cruise?`Plasma`:e.cruise?`Cruzeiro`:e.auto?`Piloto automático`:e.still?`Estagnada`:e.wet>0?`Na água`:e.assist?e.throttle<0?`Ré`:`Modo fácil`:e.eco>.5?`Voo econômico`:c>.02?`Voo atmosférico`:s?.state===`orbita`?`Em órbita`:`Espaço`),this.move(`power`,`scaleX(${e.throttle.toFixed(2)})`),this.text(`near`,a.name),this.text(`altitude`,fS(e.altitude));let l=a.kind!==`sol`&&a.kind!==`estacao`&&Tv(a,e.pos)<1;if(this.show(`r-sun`,l),l){let{day:t,left:n}=function(e,t){let n=B(t,e.pos),r=B(y0[0].pos,e.pos),i=t=>{let i=G(h0(V(e.spin,-t)),r);return i.x*n.x+i.y*n.y+i.z*n.z>0},a=i(0),o=2*Math.PI/(U(e.spin)||1);for(let e=1;e<=120;e+=1)if(i(o*e/120)!==a)return{day:a,left:o*e/120};return{day:a,left:null}}(a,e.pos);this.text(`sun`,n===null?t?`Sempre dia`:`Sempre noite`:`${t?`Se põe`:`Nasce`} em ${rO(n)}`)}let u=e.landing===`hover`,d=!r&&(u||c>.02&&!e.landing)&&!e.cruise&&!e.slow;if(this.show(`r-use`,d),d&&this.text(`use`,i.model===`carga`?u?`4 de 8 · gasto ${Math.round(e.lift*100)}%`:e.eco>.5?`2 de 8 · gasto ${Math.round(e.burn*100/4)}%`:`Gasto ${Math.round(100*(e.hover>.5?e.lift:e.burn))}%`:`Gasto ${Math.round(u||e.hover>.5?e.lift*100:e.burn*100/(e.eco>.5?2:1))}%`),this.show(`r-heat`,e.heat>.02),e.heat>.02&&this.text(`heat`,`${Math.round(e.heat*100)}%`),this.show(`r-orbit`,s!==null),s){this.text(`o-round`,pS(s.round)),this.text(`o-escape`,pS(s.escape));let t=c>.02&&!e.still&&!e.cruise,n=t&&H(e.vel,W(B(e.pos,a.pos)))<-15&&U(e.vel)<250;this.text(`o-path`,e.wet>0?`Flutuando`:e.still?e.hold?e.hover>0?`Pairando`:`Ponto fixo`:`Parando`:e.cruise?`Cruzeiro`:n?`Sem sustentação`:{cai:t?(e=>Math.abs(e)<3?`Reta`:`${e>0?`Sobe`:`Desce`} ${dS(Math.abs(e),0)} m/s`)(H(e.vel,W(B(e.pos,a.pos)))):`Vai cair`,orbita:`Em órbita, volta de ${rO(s.period)}`,escapa:`Escapando`}[s.state]),this.name(`o-path`,`bad`,n||s.state===`cai`&&!t&&!e.still&&e.wet===0&&!e.cruise),this.name(`o-path`,`good`,s.state===`orbita`)}this.show(`r-gap`,o!==null),this.text(`target`,o?.name??`Nenhum`),o&&this.text(`gap`,fS(Math.max(0,U(B(o.pos,e.pos))-o.radius))),this.show(`free`,n.looking);let f=e.landing!==``,p=e.landing===`down`||e.landing===`hover`||e.landing===`dock`;this.show(`land`,p),this.show(`right`,!p||!n.touch.active);let m=e.landing===`dock`,h=m?[`Parede`,`Velocidade`,`Fora do eixo`,`Entrada`]:[`Altura`,`Descida`,`Desvio`,`Chão`];if(p&&[`l-a`,`l-b`,`l-c`,`l-d`].forEach((e,t)=>this.text(e,h[t])),m){let t=function(e){let t=ly(e);if(U(t)>6e3)return null;let n=uy.map(e=>{let n=R((e.x0+e.x1)/2,e.y+12,e.z1);return{name:e.name,gap:U(B(n,t)),off:R(n.x-t.x,n.y-t.y,0)}}).reduce((e,t)=>t.gap<e.gap?t:e);return{...n,off:sy(n.off)}}(e.pos),n=t?.off??R();this.text(`l-height`,t?fS(by(e.pos)):`–`),this.text(`l-fall`,`${dS(U(e.vel),1)} m/s`),this.name(`l-fall`,`bad`,!1),this.text(`l-slide`,t?fS(U(n)):`–`),this.text(`l-ground`,t?`${t.name[0].toUpperCase()}${t.name.slice(1)} a ${fS(t.gap)}`:`Longe da estação`),this.name(`l-ground`,`bad`,!1);let r=e=>Math.round(Math.max(-1,Math.min(1,e/60))*24);this.move(`l-dot`,`translate(${r(H(n,G(e.rot,R(1,0,0))))}px,${-r(H(n,G(e.rot,R(0,1,0))))}px)`)}else if(p){let t=W(B(e.pos,C0(e.near).pos)),n=-H(e.vel,t),r=B(e.vel,R(-t.x*n,-t.y*n,-t.z*n)),i=Math.max(0,e.altitude-y2);this.text(`l-height`,i<100?`${dS(i,1)} m`:fS(i)),this.text(`l-fall`,`${dS(Math.max(0,n),1)} m/s`),this.name(`l-fall`,`bad`,i<40&&n>E2.soft),this.text(`l-slide`,`${dS(U(r),1)} m/s`),this.text(`l-ground`,e.altitude>60?`–`:e.blocked?e.blocked.split(`:`)[0]:m2(a,e.pos)?`Água`:`Bom`),this.name(`l-ground`,`bad`,e.blocked!==``);let o=G(e.rot,R(1,0,0)),s=G(e.rot,R(0,0,-1)),c=e=>Math.round(Math.max(-1,Math.min(1,e/20))*24);this.move(`l-dot`,`translate(${c(H(r,o))}px,${-c(H(r,s))}px)`)}if(n.touch.active){this.name(`t-look`,`lit`,n.looking),this.name(`t-camera`,`lit`,t.cockpit),this.name(`t-cruise`,`lit`,e.cruise||e.auto),this.name(`t-landing`,`lit`,f&&e.landing!==`hover`&&e.landing!==`dock`),this.name(`t-hover`,`lit`,e.landing===`hover`||e.landing===`dock`),this.name(`t-manual`,`lit`,e.manual),this.name(`t-still`,`lit`,e.still),this.name(`touch`,`landing`,f&&e.landing!==`hover`&&e.landing!==`dock`),this.name(`touch`,`landed`,e.landing===`landed`),this.name(`touch`,`car`,r!==null),this.name(`touch`,`inside`,t.cockpit),this.name(`t-loose`,`lit`,t.walk!==null),this.show(`t-landing`,!e.cruise&&!r);let i=e.landing===`landed`;i!==this.landed&&n.touch.setLanded(this.landed=i)}}placeHome(e,t,n){let r=this.marks.get(`nave`),i=n?t.project(z(e.pos,V(W(B(e.pos,C0(e.near).pos)),9))):null,a=i!==null&&i.front&&i.x>0&&i.x<t.width&&i.y>0&&i.y<t.height;if(a!==r.shown&&(r.shown=a,r.el.hidden=!a),!a)return;let o=`translate(${Math.round(i.x)}px,${Math.round(i.y)}px)`;o!==r.at&&(r.el.style.transform=r.at=o);let s=Cb(n,e)?`${l0[e.model]} · pode embarcar`:`${l0[e.model]} · ${fS(U(B(e.pos,n.pos)))}`;r.label.textContent!==s&&(r.label.textContent=s)}placeMarks(e,t,n){let{width:r,height:i}=t,a=this.marks.get(`rumo`),o=U(e.vel),s=!e.assist&&!e.landing&&!e.cruise&&o>5?t.project(z(e.pos,V(e.vel,1e6/o))):null,c=s!==null&&s.front&&s.x>0&&s.y>0&&s.x<r&&s.y<i;if(c!==a.shown&&(a.shown=c,a.el.hidden=!c),c){let e=`translate(${Math.round(s.x)}px,${Math.round(s.y)}px)`;e!==a.at&&(a.el.style.transform=a.at=e)}let l=[];for(let a of oO){let o=yv(a),s=this.marks.get(a),c=a===e.target,u=t.project(o.pos),d=u.front&&u.x>0&&u.y>0&&u.x<r&&u.y<i,f=ov(a),p=f?U(B(f.pad,e.pos)):0,m=f?p>400&&(c||d&&e.near===f.body.id&&p<2e6&&!bv(f,e.pos)):(d||c)&&!(a===e.near&&e.altitude<2e4&&a!==`estacao`)&&!(a===`estacao`&&U(B(o.pos,e.pos))<450);if(m!==s.shown&&(s.shown=m,s.el.hidden=!m),!m)continue;let{x:h,y:g}=u;if(!d){let e=r/2,t=i/2,n=(h-e)*(u.front?1:-1)||1,a=(g-t)*(u.front?1:-1),o=Math.min((e-90)/Math.abs(n),(t-60)/Math.max(1e-6,Math.abs(a)));h=e+n*o,g=t+a*o}let _=`translate(${Math.round(h)}px,${Math.round(g)}px)`;if(_!==s.at&&(s.at=_,s.el.style.transform=_),!n)continue;s.el.classList.toggle(`target`,c);let v=`${o.name} · ${fS(Math.max(0,U(B(o.pos,e.pos))-o.radius))}`;s.label.textContent!==v&&(s.label.textContent=v);let y=0;for(;l.some(e=>Math.abs(e.x-h)<190&&Math.abs(e.y-g-y*16)<15);)y+=1;l.push({x:h,y:g+y*16});let b=y?`translateY(${y*16}px)`:``;s.label.style.transform!==b&&(s.label.style.transform=b)}}},cO={eye:`<path d="M2 12s3.6-6.5 10-6.5S22 12 22 12s-3.6 6.5-10 6.5S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>`,cabin:`<path d="M4 19 7 7l5-3 5 3 3 12z"/><path d="M7 7h10M5.5 13h13M12 4v3m-2 0-1 12m5-12 1 12"/>`,target:`<circle cx="12" cy="12" r="6"/><path d="M12 2v5m0 10v5M2 12h5m10 0h5"/>`,menu:`<path d="M4 7h16M4 12h16M4 17h16"/>`,full:`<path d="M4 9V4h5m6 0h5v5m0 6v5h-5m-6 0H4v-5"/>`,cruise:`<path d="M12 2c4 4 4 10 2 14h-4C8 12 8 6 12 2zM10 14l-4 4m8-4 4 4m-6-2v6"/>`,land:`<path d="M12 3v11m-5-5 5 5 5-5M4 20h16"/>`,rise:`<path d="M12 15V4M7 9l5-5 5 5M4 20h16"/>`,left:`<path d="M5 12a7.5 7.5 0 1 1 3 6M5 12 2.5 8.5M5 12l3.8-2"/>`,right:`<path d="M19 12a7.5 7.5 0 1 0-3 6M19 12l2.5-3.5M19 12l-3.8-2"/>`,car:`<path d="M3 15v-3l4-1 3-4h5l2 4h4v4z"/><circle cx="7" cy="17" r="2"/><circle cx="17" cy="17" r="2"/>`,hover:`<path d="M4 8h16M7 8v3m10-3v3M7 14v6m-2.5-2.5L7 20l2.5-2.5M17 14v6m-2.5-2.5L17 20l2.5-2.5"/>`,fold:`<path d="M12 19V9M12 9 4 13M12 9l8 4M5 8l3-4M19 8l-3-4"/>`,seat:`<path d="M7 3v11h9M7 14l-1 6m10-6 1 6M7 3h3v8"/>`,walk:`<circle cx="13" cy="4" r="2"/><path d="M13 7l-2 6 4 3v5M11 13l-3 7M12 8l-4 3m5-2 4 3"/>`,jet:`<path d="M12 2l2 8 7 6v2l-7-2v4l2 2H8l2-2v-4l-7 2v-2l7-6z"/>`,still:`<path d="M8 5v14M16 5v14"/>`,hand:`<path d="M12 3v18M3 12h18M12 3 9.5 5.5M12 3l2.5 2.5M12 21l-2.5-2.5M12 21l2.5-2.5M3 12l2.5-2.5M3 12l2.5 2.5M21 12l-2.5-2.5M21 12l-2.5 2.5"/>`},lO=(e,t=24)=>`<svg viewBox="0 0 24 24" width="${t}" height="${t}" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">${cO[e]}</svg>`,uO=58,dO={full:48,turbo:70,snap:60,zero:6},fO=[[`left`,`left`,`Girar`],[`right`,`right`,`Girar`]],pO=[[`cruise`,`cruise`,`Cruzeiro`],[`still`,`still`,`Estagnar`],[`landing`,`land`,`Pouso`],[`hover`,`hover`,`Hover`],[`manual`,`hand`,`Manual`],[`car`,`car`,`Carro`],[`fold`,`fold`,`Trocar`],[`craft`,`jet`,`Nave`]],mO=[[`look`,`eye`,`Olhar em volta`],[`camera`,`cabin`,`Cabine`],[`seat`,`seat`,`Trocar de banco`],[`loose`,`walk`,`Andar por dentro`],[`target`,`target`,`Trocar alvo`],[`help`,`menu`,`Menu`],[`full`,`full`,`Tela cheia`]],hO=class{options;press;look;root=document.createElement(`div`);active=!1;power=null;turbo=!1;landing=!1;looking=!1;base=document.createElement(`div`);knob=document.createElement(`div`);lever=document.createElement(`div`);grip=document.createElement(`i`);held=new Set;stick=null;drag=null;pull=null;x=0;y=0;lift=0;side=0;gripAt=NaN;half=window.innerWidth/2;constructor(e,t,n){this.options=e,this.press=t,this.look=n,this.root.id=`touch`,this.root.hidden=!0,this.base.className=`stick-base`,this.base.append(this.knob),this.knob.className=`stick-knob`,this.lever.id=`lever`,this.lever.innerHTML=`<b>TURBO</b><b>RÉ</b>`,this.lever.append(this.grip);let r=document.createElement(`div`);r.className=`touch-pad`,r.append(this.lever);let i=document.createElement(`div`);i.className=`touch-top`,this.root.append(this.base,r,i);for(let[e,t,n]of fO){let i=this.button(r,e,`${lO(t)}<span>${n}</span>`,n);i.addEventListener(`pointerdown`,()=>{this.held.add(e),i.classList.add(`down`)});let a=()=>{this.held.delete(e),i.classList.remove(`down`)};for(let e of[`pointerup`,`pointercancel`,`lostpointercapture`])i.addEventListener(e,a)}for(let[e,t,n]of pO)this.button(r,e,`${lO(t)}<span>${n}</span>`,n).addEventListener(`pointerdown`,()=>this.press(e));for(let[e,t,n]of mO){let r=this.button(i,e,lO(t,22),n);e===`full`?r.addEventListener(`click`,_O):r.addEventListener(`pointerdown`,()=>this.press(e))}document.getElementById(`hud`).append(this.root),window.addEventListener(`resize`,()=>{this.half=window.innerWidth/2}),this.lever.addEventListener(`pointerdown`,e=>{this.pull||(this.pull={id:e.pointerId,y:e.clientY,from:this.landing?0:this.spot()},this.lever.setPointerCapture(e.pointerId))}),this.lever.addEventListener(`pointermove`,e=>{if(this.pull?.id!==e.pointerId)return;let t=this.pull.from+this.pull.y-e.clientY;this.landing?this.lift=gO(t/dO.snap,-1,1):(this.turbo=t>dO.snap,this.power=Math.abs(t)<dO.zero?0:gO(t/dO.full,-1,1)),this.placeGrip()});let a=e=>{this.pull?.id===e.pointerId&&(this.pull=null,this.lift=0,this.placeGrip())};for(let e of[`pointerup`,`pointercancel`])this.lever.addEventListener(e,a);this.root.addEventListener(`pointerdown`,e=>{if(e.target===this.root){if(e.clientX<this.half){if(this.stick)return;this.stick={id:e.pointerId,x:e.clientX,y:e.clientY},this.base.classList.add(`on`),this.base.style.transform=`translate(${e.clientX}px, ${e.clientY}px)`,this.move(0,0)}else this.drag||={id:e.pointerId,x:e.clientX,y:e.clientY,from:e.clientX};this.root.setPointerCapture(e.pointerId)}}),this.root.addEventListener(`pointermove`,e=>{this.stick?.id===e.pointerId?this.move(e.clientX-this.stick.x,e.clientY-this.stick.y):this.drag?.id===e.pointerId&&(this.looking?this.look(e.clientX-this.drag.x,e.clientY-this.drag.y):this.side=gO((e.clientX-this.drag.from)/90,-1,1),this.drag.x=e.clientX,this.drag.y=e.clientY)});let o=e=>{this.stick?.id===e.pointerId&&this.release(),this.drag?.id===e.pointerId&&this.endDrag()};this.root.addEventListener(`pointerup`,o),this.root.addEventListener(`pointercancel`,o),this.root.addEventListener(`contextmenu`,e=>e.preventDefault()),window.addEventListener(`blur`,()=>{this.release(),this.endDrag(),this.pull=null,this.lift=0,this.held.clear(),this.placeGrip()});let s=()=>{this.active||(this.active=!0,this.root.hidden=!1,document.body.classList.add(`touch`),window.dispatchEvent(new Event(`resize`)))};matchMedia(`(pointer: coarse)`).matches?s():window.addEventListener(`touchstart`,s,{once:!0,passive:!0})}button(e,t,n,r){let i=document.createElement(`button`);return i.id=`t-${t}`,i.type=`button`,i.setAttribute(`aria-label`,r),i.innerHTML=n,e.append(i),i}endDrag(){this.drag=null,this.side=0}release(){this.stick=null,this.x=this.y=0,this.base.classList.remove(`on`),this.base.style.transform=``,this.knob.style.transform=``}move(e,t){let n=Math.hypot(e,t),r=n>uO?uO/n:1;this.x=e*r/uO,this.y=t*r/uO,this.knob.style.transform=`translate(${e*r}px, ${t*r}px)`}shown=0;spot(){return this.turbo?dO.turbo:(this.power??this.shown)*dO.full}placeGrip(){let e=-Math.round(this.landing?this.lift*dO.snap:this.spot());e!==this.gripAt&&(this.gripAt=e,this.grip.style.transform=`translateY(${e}px)`)}sync(e,t,n){n!==this.looking&&this.endDrag(),this.looking=n,t!==this.landing&&(this.landing=t,this.pull=null,this.lift=0,this.lever.classList.toggle(`landing`,t)),this.shown=e,this.pull||(this.power=null,(e<.99||t)&&(this.turbo=!1)),this.lever.classList.toggle(`turbo`,this.turbo),this.placeGrip()}setLanded(e){let t=document.getElementById(`t-landing`);t.innerHTML=e?`${lO(`rise`)}<span>Decolar</span>`:`${lO(`land`)}<span>Pouso</span>`}read(e){if(!this.active)return;let t=e=>Math.abs(e)<.1?0:gO(e*Math.abs(e)*this.options.sens,-1,1),n=t(this.x),r=Number(this.held.has(`left`))-Number(this.held.has(`right`));this.landing?(e.strafeX+=n,e.pitch-=t(this.y),e.yaw+=r-t(this.side),e.throttle+=Math.abs(this.lift)<.12?0:this.lift):(e.yaw-=n,e.pitch-=t(this.y)*(this.options.invert?-1:1),e.roll+=r-t(this.side),this.pull&&(e.power=this.power),e.boost||=this.turbo)}},gO=(e,t,n)=>Math.min(n,Math.max(t,e));function _O(){document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen?.().then(()=>screen.orientation?.lock?.(`landscape`).catch(()=>{})).catch(()=>{})}var vO={KeyX:`cruise`,KeyZ:`target`,KeyC:`camera`,KeyH:`help`,KeyR:`restart`,KeyG:`landing`,KeyM:`manual`,KeyV:`car`,KeyB:`hover`,KeyT:`loose`,KeyF:`fold`,KeyN:`craft`,Digit1:`seat1`,Digit2:`seat2`,Digit3:`seat3`,Digit4:`seat4`,KeyL:`lights`,Space:`still`},yO=`ControlLeft.Tab.KeyL.Digit1.Digit2.Digit3.Digit4.KeyW.KeyA.KeyS.KeyD.KeyQ.KeyE.KeyF.KeyX.KeyZ.KeyC.KeyG.KeyH.KeyM.KeyV.KeyB.KeyN.KeyT.Space.ArrowUp.ArrowDown.ArrowLeft.ArrowRight`.split(`.`),bO=.5,xO={0:`cruise`,3:`target`,10:`assist`,11:`camera`,9:`help`,2:`landing`,1:`still`,12:`hover`},SO=260,CO=.15,wO=class{canvas;options;stick={x:0,y:0};keys=new Set;presses=[];padDown=new Set;peeking=!1;touch;looking=!1;constructor(e,t,n,r){this.canvas=e,this.options=t,this.touch=new hO(t,e=>this.presses.push(e),n),window.addEventListener(`wheel`,e=>{e.ctrlKey&&e.preventDefault(),e.target.closest?.(`#help`)||r(Math.exp(Math.sign(e.deltaY)*.12))},{passive:!1}),window.addEventListener(`keydown`,e=>{e.metaKey||e.altKey||e.ctrlKey&&!e.code.startsWith(`Control`)&&!e.code.startsWith(`Shift`)&&!yO.includes(e.code)||(!e.repeat&&[`ControlLeft`,`ShiftLeft`,`KeyG`].includes(e.code)&&this.fill(),(e.ctrlKey||e.code===`Tab`||e.code===`Space`||e.code.startsWith(`Arrow`))&&e.preventDefault(),!e.repeat&&vO[e.code]&&this.presses.push(vO[e.code]),this.keys.add(e.code))}),window.addEventListener(`keyup`,e=>this.keys.delete(e.code)),window.addEventListener(`blur`,()=>{this.keys.clear(),this.unpeek()}),window.addEventListener(`beforeunload`,e=>{this.keys.has(`ControlLeft`)&&e.preventDefault()}),e.addEventListener(`contextmenu`,e=>e.preventDefault()),window.addEventListener(`mousedown`,e=>{e.button!==2||this.looking||this.touch.active||(this.peeking=!0,this.presses.push(`look`))}),window.addEventListener(`mouseup`,e=>{e.button===2&&this.unpeek()}),e.addEventListener(`click`,()=>{this.touch.active||this.lock()}),document.addEventListener(`pointerlockchange`,()=>{this.stick.x=this.stick.y=0}),window.addEventListener(`mousemove`,r=>{if(document.pointerLockElement!==e)return;if(this.looking){n(r.movementX,r.movementY);return}this.stick.x+=r.movementX/SO*t.sens,this.stick.y+=r.movementY/SO*t.sens;let i=Math.hypot(this.stick.x,this.stick.y);i>1&&(this.stick.x/=i,this.stick.y/=i)})}unpeek(){this.peeking&&(this.peeking=!1,this.presses.push(`look`))}lock(){Promise.resolve(this.canvas.requestPointerLock?.()).catch(()=>{}),this.fill()}fill(){if(!this.options.full||document.fullscreenElement||this.touch.active)return;let e=navigator.keyboard;document.documentElement.requestFullscreen?.().then(()=>e?.lock?.(yO)).catch(()=>{})}setLooking(e){this.looking=e,this.stick.x=this.stick.y=0,e&&!this.touch.active&&document.pointerLockElement!==this.canvas&&this.lock()}takePresses(){return this.presses.splice(0)}settle(e){let t=Math.exp(-e*2.6);this.stick.x*=t,this.stick.y*=t}read(e,t,n=!1){let r=(e,t)=>Number(this.keys.has(e))-Number(this.keys.has(t)),i=e=>Math.abs(e)<.06?0:e*Math.abs(e),a=e4(),o=this.options.invert&&!e?-1:1,s=r(`KeyW`,`KeyS`)+r(`ArrowUp`,`ArrowDown`);a.pitch=((e?s:-s)-(n?0:i(this.stick.y)*bO))*o,a.yaw=r(`ArrowLeft`,`ArrowRight`)-i(this.stick.x)*bO,e?(a.strafeX=r(`KeyD`,`KeyA`),a.yaw+=r(`KeyQ`,`KeyE`)):(a.yaw+=r(`KeyA`,`KeyD`),a.roll=r(`KeyQ`,`KeyE`)),a.throttle=Number(this.keys.has(`ShiftLeft`))-Number(this.keys.has(`ControlLeft`)||this.keys.has(`Tab`)),a.boost=!e&&a.throttle>0&&t>=1,a.align=this.keys.has(`KeyF`),this.readPad(a),this.touch.read(a);for(let e of[`pitch`,`yaw`,`roll`,`strafeX`,`throttle`])a[e]=Math.max(-1,Math.min(1,a[e]));return a}readPad(e){let t=navigator.getGamepads?.().find(e=>e?.connected&&e.mapping===`standard`);if(!t)return;let n=(e=0)=>Math.abs(e)<CO?0:(e-Math.sign(e)*CO)/.85,r=e=>t.buttons[e]?.pressed??!1;e.pitch+=n(t.axes[1]),e.yaw-=n(t.axes[0]),e.roll-=n(t.axes[2]),e.throttle+=(t.buttons[7]?.value??0)-(t.buttons[6]?.value??0),e.boost||=r(5),e.align||=r(4);let i=new Set(t.buttons.flatMap((e,t)=>e.pressed?[t]:[]));for(let e of i)!this.padDown.has(e)&&xO[e]&&this.presses.push(xO[e]);this.padDown=i}},TO=`space_voo`,EO=new URL(`aviao-Ce0oN_ug.mp3`,import.meta.url).href,ek=new URL(`f22-BTzMUjbx.mp3`,import.meta.url).href,tk=new URL(`f350-parado-XHdGpKrz.mp3`,import.meta.url).href,nk=new URL(`f350-partida-BArZ98Nq.mp3`,import.meta.url).href,rk=new URL(`foguete-D4x6cunl.mp3`,import.meta.url).href,ik=new URL(`hilux-CmN9FP5h.mp3`,import.meta.url).href,ak=new URL(`jato-desliga-c5kbi_J7.mp3`,import.meta.url).href,ok=new URL(`marte-z83AXDKt.mp3`,import.meta.url).href,sk=new URL(`propulsao-BPO4AiCE.mp3`,import.meta.url).href,ck=new URL(`trem-continuo-BNAB0Xxs.mp3`,import.meta.url).href,lk=new URL(`trem-parado-Dk1xJgK0.mp3`,import.meta.url).href,uk=new URL(`turbina-CzzDqZFI.mp3`,import.meta.url).href,dk=new URL(`turbo-continuo-Dwegq7JX.mp3`,import.meta.url).href,fk=new URL(`turbo-estouro-C7iD4lD5.mp3`,import.meta.url).href,pk=new URL(`v8g-acelerada-D8wgCiiF.mp3`,import.meta.url).href,mk=new URL(`v8g-continuo-CNwDPQ3W.mp3`,import.meta.url).href,hk=new URL(`vento-floresta-DwcrMoEx.mp3`,import.meta.url).href,gk=new URL(`vento-frio-CNtVpNCf.mp3`,import.meta.url).href,_k={"f350-parado":3.698435,"f350-partida":0,"v8g-continuo":3.508231,"v8g-acelerada":0,hilux:6.131156,"trem-parado":3.994603,"trem-continuo":2.328912,propulsao:6.908027,foguete:6.945238,turbina:6.93966,"jato-desliga":0,f22:6.948435,"turbo-continuo":3.396735,"turbo-estouro":0,"vento-frio":7.100476,"vento-floresta":7.420952,marte:8.591429,aviao:8.482721},vk=Object.keys(_k),yk=.1,bk=[0,7,15,25,36,52],xk=class{ctx=null;out;wall;noise;voices={};clips={};spark=0;rev=0;pressed=0;rest=0;driving=``;ending=null;volume=.7;last={boost:0,gear:0,reverse:0,landing:``,cruise:!1,blocked:``,target:``,splashes:0};clock=0;played=[];levels={};constructor(){let e=()=>{this.ctx?this.ctx.state!==`running`&&this.ctx.resume().catch(()=>{}):this.start()};for(let t of[`pointerdown`,`pointerup`,`touchend`,`click`,`keydown`])window.addEventListener(t,e,{capture:!0,passive:!0});document.addEventListener(`visibilitychange`,()=>{this.ctx&&(document.hidden?this.ctx.suspend():this.ctx.resume()).catch(()=>{})})}get running(){return this.ctx?.state===`running`}setVolume(e){this.volume=e,this.ctx&&this.out.gain.setTargetAtTime(e*e,this.ctx.currentTime,.05)}start(){if(this.ctx||typeof AudioContext>`u`)return;let e=new AudioContext({latencyHint:`interactive`});this.ctx=e,e.resume().catch(()=>{}),this.out=e.createGain(),this.out.gain.value=this.volume*this.volume;let t=e.createDynamicsCompressor();this.out.connect(t).connect(e.destination),this.wall=e.createBiquadFilter(),this.wall.type=`lowpass`,this.wall.frequency.value=16e3,this.wall.connect(this.out),this.noise=e.createBuffer(1,e.sampleRate*2,e.sampleRate);let n=this.noise.getChannelData(0);for(let e=0;e<n.length;e+=1)n[e]=Math.random()*2-1;let r=(t,n,r)=>{let i=e.createBufferSource();i.buffer=this.noise,i.loop=!0,i.loopStart=0,i.start(0,Math.random()*2);let a=e.createBiquadFilter();a.type=t,a.frequency.value=n,a.Q.value=r;let o=this.quiet();return i.connect(a).connect(o),{gain:o,tone:a.frequency}},i=(t,n,r,i)=>{let a=this.quiet(),o=e.createBiquadFilter();o.type=`lowpass`,o.frequency.value=i,o.connect(a);let s=e.createOscillator(),c=e.createOscillator();s.type=c.type=t,s.frequency.value=n,c.detune.value=r;let l=e.createConstantSource();return l.offset.value=n,s.frequency.value=c.frequency.value=0,l.connect(s.frequency),l.connect(c.frequency),s.connect(o),c.connect(o),s.start(),c.start(),l.start(),{gain:a,tone:l.offset}};this.voices={hum:i(`sine`,96,8,900),plasma:r(`lowpass`,500,.9),water:r(`bandpass`,520,.8),servo:i(`triangle`,150,1200,1100)};for(let t of vk)this.load(e,t)}async load(e,t){try{let n=await fetch(new URL(Object.assign({"./sons/aviao.mp3":EO,"./sons/f22.mp3":ek,"./sons/f350-parado.mp3":tk,"./sons/f350-partida.mp3":nk,"./sons/foguete.mp3":rk,"./sons/hilux.mp3":ik,"./sons/jato-desliga.mp3":ak,"./sons/marte.mp3":ok,"./sons/propulsao.mp3":sk,"./sons/trem-continuo.mp3":ck,"./sons/trem-parado.mp3":lk,"./sons/turbina.mp3":uk,"./sons/turbo-continuo.mp3":dk,"./sons/turbo-estouro.mp3":fk,"./sons/v8g-acelerada.mp3":pk,"./sons/v8g-continuo.mp3":mk,"./sons/vento-floresta.mp3":hk,"./sons/vento-frio.mp3":gk})[`./sons/${t}.mp3`],import.meta.url).href);if(!n.ok)return;let r=await e.decodeAudioData(await n.arrayBuffer());if(this.clips[t]=r,!_k[t])return;let i=e.createBufferSource();i.buffer=r,i.loop=!0,i.loopStart=yk,i.loopEnd=yk+_k[t];let a=e.createBiquadFilter();a.type=`lowpass`,a.frequency.value=18e3;let o=this.quiet();i.connect(a).connect(o),i.start(0,yk+Math.random()*_k[t]),this.voices[t]={gain:o,tone:i.playbackRate,cut:a.frequency}}catch{}}shot(e,t,n=1){let r=this.clips[e];if(!this.ctx||!this.running||!r)return null;let i=this.ctx.createBufferSource();i.buffer=r,i.playbackRate.value=n;let a=this.quiet();return a.gain.value=t,i.connect(a),i.onended=()=>a.disconnect(),i.start(),a}quiet(){let e=this.ctx.createGain();return e.gain.value=0,e.connect(this.wall),e}set(e,t,n,r=.12,i=0){if(this.levels[e]=t,!this.ctx)return;let a=this.voices[e];if(!a)return;let o=this.ctx.currentTime;a.gain.gain.setTargetAtTime(t,o,r),a.tone.setTargetAtTime(n,o,r),i&&a.cut?.setTargetAtTime(i,o,r)}update(e,t,n,r=null){if(this.clock+=n,this.clock<.1)return!1;let i=this.clock;this.clock=0;let a=this.last,o=U(e.vel),s=C0(e.near),c=Math.sqrt(S0(s,e.pos)),l=e.lift,u=Math.min(1,(Math.abs(e.gear-a.gear)+Math.abs(e.reverse-a.reverse))/i/.4),d=e.cruise?Math.min(1,Math.log10(1+o/K.cruiseMin)/4):0,f=e.burn,p=Math.min(1,o/(r?60:1500)),m=c*(1-p)*(r?.1:.16);if(this.set(`marte`,e.near===`rubra`?m*.9:0,1,.5),this.set(`vento-frio`,e.near===`rubra`?m*.4:m,.85,.5),this.set(`vento-floresta`,c*p*(r?.2:.5),.75+p*.5,.25),this.set(`water`,e.wet>0?r?.05+Math.min(.3,o/40):.045+.03*Math.sin(e.clock*1.1)+Math.min(.3,o/150):0,420+Math.min(900,o*(r?14:9)),.3),this.driving!==(r?.kind??``)&&(this.driving=r?.kind??``,this.spark=this.rev=this.pressed=0,r?.kind===`jipe`&&this.shot(`f350-partida`,.4)),r){for(let e of[`hum`,`servo`,`plasma`,`propulsao`,`foguete`,`turbina`,`f22`,`turbo-continuo`,`aviao`])this.set(e,0,1);if(r.kind===`jipe`)this.jeep(r,o,i);else{let e=Math.min(1,o/45);this.set(`trem-parado`,.22*(1-e*.6),.9+r.burn*.15+e*.4),this.set(`trem-continuo`,.05+r.burn*.3+e*.25,.55+e*.75+r.burn*.12);for(let e of[`f350-parado`,`v8g-continuo`,`hilux`])this.set(e,0,1)}return this.ctx&&this.wall.frequency.setTargetAtTime(t?5200:16e3,this.ctx.currentTime,.1),e.splashes===a.splashes?r.thump>2&&this.play(r.thump>7?`hard`:`soft`):this.play(`splash`),this.last={...a,splashes:e.splashes,target:e.target,landing:e.landing},!0}for(let e of[`f350-parado`,`v8g-continuo`,`hilux`,`trem-parado`,`trem-continuo`])this.set(e,0,1);let h=e.model===`caca`,g=e.model===`arraia`?.78:1,_=Math.max(0,f-.75)*4,v=e.landing===`landed`?.07:.15;return this.set(`propulsao`,h?0:v+f*.7,(.7+f*.35+e.reverse*.12)*g),this.set(`foguete`,h?0:f*.2+_*.55,(.8+f*.25)*g),this.set(`f22`,h?v+f*.5:0,.75+f*.4+e.reverse*.12),this.set(`turbo-continuo`,h?f*.25+_*.55:0,.85+f*.25),this.set(`turbina`,l*Math.max(e.gear,e.hover)*.5,((h?1.05:.8)+l*.25)*g),this.set(`aviao`,t?.2:0,1,.3),this.rest=Math.max(0,this.rest-i),h&&_>.5&&a.boost<=.5&&this.rest===0&&(this.shot(`turbo-estouro`,.45),this.rest=6),e.landing===`landed`&&a.landing===`down`?this.ending=this.shot(`jato-desliga`,.22,h?1.1:.85):e.landing!==`landed`&&this.ending&&(this.ending.gain.setTargetAtTime(0,this.ctx.currentTime,.3),this.ending=null),this.set(`hum`,e.cruise?.05+d*.09:0,110+d*230,.4),this.set(`servo`,u*.06,130+e.gear*70+e.reverse*55,.05),this.set(`plasma`,e.heat*.6,420+e.heat*900+120*Math.sin(e.clock*9),.15),this.ctx&&this.wall.frequency.setTargetAtTime(t?1300:16e3,this.ctx.currentTime,.1),e.cruise&&!a.cruise&&this.play(`cruise`),!e.cruise&&a.cruise&&this.play(`arrive`),e.splashes===a.splashes?e.landing===`landed`&&e.wet===0&&a.landing===`down`&&this.play(e.touch>3?`hard`:`soft`):this.play(`splash`),e.blocked&&!a.blocked&&this.play(`warn`),e.target!==a.target&&e.target&&this.play(`lock`),this.last={boost:_,gear:e.gear,reverse:e.reverse,landing:e.landing,cruise:e.cruise,blocked:e.blocked,target:e.target,splashes:e.splashes},!0}jeep(e,t,n){for(let e of[`trem-parado`,`trem-continuo`])this.set(e,0,1);let r=0;for(;r<bk.length-2&&t>bk[r+1];)r+=1;let i=Math.min(1,(t-bk[r])/(bk[r+1]-bk[r])),a=Math.min(1.15,(r?.42:.1)+(r?.5:.8)*i+e.burn*.12+(1-e.grip)*e.burn*.3);this.spark=Math.min(1,this.spark+n/1.6);let o=this.spark<.6?0:(this.spark-.6)/.4;this.rev=Math.max(0,this.rev-n/1.5),e.burn>.4&&this.pressed<=.4&&t<9&&o===1&&this.rev===0&&(this.shot(`v8g-acelerada`,.55),this.rev=1),this.pressed=e.burn;let s=Math.max(0,1-Math.max(0,a-.1)*1.8);this.set(`f350-parado`,o*(.04+s*.14),.95+a*.5,.1),this.set(`v8g-continuo`,o*(1-s)*(.16+e.burn*.34)*(1-Math.min(1,this.rev*1.6)*.75),.5+a*.62,.07,700+e.burn*9e3+a*900),this.set(`hilux`,Math.min(1,t/30)*e.grip*.34,.75+Math.min(1,t/45)*.5)}play(e){if(this.played.push(e),this.played.length>40&&this.played.shift(),this.ctx&&this.running){if(e===`tap`)this.beep(620,620,.05,.05);else if(e===`lock`)this.beep(700,700,.06,.06),this.beep(1050,1050,.09,.06,.08);else if(e===`warn`)this.beep(440,440,.12,.09),this.beep(440,440,.12,.09,.2);else if(e===`cruise`)this.beep(70,420,1.3,.16),this.burst(300,2600,1.4,.14);else if(e===`arrive`)this.beep(420,60,.9,.15),this.burst(2200,180,1,.16);else if(e===`splash`)this.burst(2600,240,1.5,.4),this.beep(120,45,.4,.3);else{let t=e===`hard`?1:.45;this.beep(95,38,.35,.5*t),this.burst(e===`hard`?900:420,90,.3,.45*t)}}}beep(e,t,n,r,i=0){let a=this.ctx,o=a.currentTime+i,s=a.createOscillator();s.type=`sine`,s.frequency.setValueAtTime(e,o),s.frequency.exponentialRampToValueAtTime(t,o+n),s.connect(this.fade(o,n,r)),s.start(o),s.stop(o+n)}burst(e,t,n,r){let i=this.ctx,a=i.currentTime,o=i.createBufferSource();o.buffer=this.noise;let s=i.createBiquadFilter();s.type=`lowpass`,s.frequency.setValueAtTime(e,a),s.frequency.exponentialRampToValueAtTime(t,a+n),o.connect(s).connect(this.fade(a,n,r)),o.start(a,Math.random()),o.stop(a+n)}fade(e,t,n){let r=this.ctx.createGain();return r.gain.setValueAtTime(1e-4,e),r.gain.exponentialRampToValueAtTime(n,e+Math.min(.03,t/4)),r.gain.exponentialRampToValueAtTime(1e-4,e+t),r.connect(this.out),r}},Sk=e=>Math.min(1,Math.max(-1,e)),Ck=function(){try{return{...nO,...JSON.parse(localStorage.getItem(tO)??`{}`)}}catch{return{...nO}}}(),Z=new TD(document.getElementById(`game`)),wk=new xk,Tk=new wO(Z.renderer.domElement,Ck,(e,t)=>Z.turn(e*Ck.sens,t*Ck.sens),e=>{Z.zoom=Math.min(2.5,Math.max(.6,Z.zoom*e))}),Ek=new eO,Q=i4(),eA={pos:Q.pos,rot:Q.rot},$=null,tA=null,nA=!1,rA=0,iA=performance.now(),aA=0,oA={};function sA(e){let{near:t,model:n}=Q;$=null,wv(),Q=i4(),Q.model=n,Q.manual=Ck.manual,Q.assist=Ck.easy,e===`estacao`?function(e){e.rot=g0(sy(R(0,0,1)),sy(R(0,1,0))),e.pos=oy(z(fy[0],R(0,y2,0))),e.vel=R(),e.gear=1,e.landing=`landed`,a4(e)}(Q):e?function(e,t){e.rot=g0(t.front,t.dir),e.pos=z(t.pad,V(t.dir,y2)),e.vel=R(),e.gear=1,e.landing=`landed`,a4(e)}(Q,av(t)??av(`rubra`)):Ck.easy?Q.target=`rubra`:function(e){let t=B(e.pos,C0(e.near).pos);e.vel=V(W(u0(R(0,1,0),t)),l4(e).round)}(Q),eA={pos:Q.pos,rot:Q.rot}}function cA(){wk.setVolume(Ck.volume),Ek.setEnabled(Ck.fps),Q.manual=Ck.manual,Q.assist!==Ck.easy&&(Q.assist=Ck.easy,Q.notice=Ck.easy?`Modo fácil`:`Modo piloto: empuxo, gravidade e ar`)}var lA=new sO(Ck,cA,sA);sA(),cA();var uA=function(){try{let e=JSON.parse(localStorage.getItem(TO)??`null`);if(!e||Date.now()-e.at>6e5)return null;let{pos:t,vel:n,rot:r}=e.ship;if(![t.x,t.y,t.z,n.x,n.y,n.z,r.x,r.y,r.z,r.w].every(Number.isFinite)||e.bodies.length!==y0.length)return null;wv(),Sv.rot=e.sky;for(let t of y0)t.pos=e.bodies.find(e=>e.id===t.id).pos;return{...e,rover:e.rover&&{...e.rover,kind:e.rover.kind??`picape`,rig:e.rover.rig??null,dock:e.rover.dock&&`v`in e.rover.dock?e.rover.dock:null},ship:{...i4(),...e.ship,legs:e.ship.legs??i4().legs,notice:`Voo continuado: R recomeça`}}}catch{return null}}();uA&&(Q=uA.ship,Q.assist=Ck.easy,$=uA.rover,Z.cockpit=uA.cockpit,Z.seat=uA.seat,eA={pos:($??Q).pos,rot:($??Q).rot});var dA=()=>function(e,t,n,r){try{localStorage.setItem(TO,JSON.stringify({at:Date.now(),ship:e,rover:t,sky:Sv.rot,bodies:y0.map(({id:e,pos:t})=>({id:e,pos:t})),cockpit:n,seat:r}))}catch{}}(Q,$,Z.cockpit,Z.seat);setInterval(dA,2e3),window.addEventListener(`pagehide`,dA);function fA(){$=null,Q.cargo=!0,Q.notice=`${mA(Q.car)} no porão`,Z.walk&&gA(),eA={pos:Q.pos,rot:Q.rot},Z.cut()}function pA(){if(!$&&Q.model===`caca`)Q.notice=`O ${l0.caca} não leva carro: pousado, N troca de nave`;else if($?.dock){let{out:e}=$.dock;(function(e,t){if(!e.dock)return;let{out:n,way:r}=e.dock;e.folded=!n&&e.kind===`picape`,e.fold=+!!e.folded,a5(e,t,r,n?r.length:0),e.dock=null,e.parked=!0,n||(t.cargo=!0)})($,Q),Q.ramp=1,e?eA={pos:$.pos,rot:$.rot}:fA()}else if(Z.walk&&gA(),Z.walk=null,$){if(!Cb($,Q)){Q.notice=`Chegue perto da nave, devagar, para embarcar`;return}(function(e,t){let n=i5(t,e.pos)??null;if(!n)return!1;let r=wx(t,e.pos),i=G(m0(t.rot),G(e.rot,R(0,0,-1)));if(e.vel=R(),e.flying=!1,t.slope=Math.asin((bx(t)-n.foot.y)/_x.ramp),n.path){let t=t5(n.path,n5(n.path)),r=Math.abs(Sx(Math.atan2(-i.x,-i.z)-t));return e.dock={out:!1,s:n.length,v:0,way:n,join:{pos:e.pos,nose:G(e.rot,R(0,0,-1)),roof:G(e.rot,R(0,1,0)),t:0,time:.7+r*.5},from:null},!0}let a=Math.atan2(r.x,r.z),o=Math.hypot(r.x,r.z),s=Sx(Math.atan2(n.end.x,n.end.z)-a),c=Math.abs(s)*Math.max(17,o)+Math.abs(o-Math.hypot(n.end.x,n.end.z));return e.dock={out:!1,s:n.length,v:0,way:n,join:null,from:{angle:a,far:o,yaw:Math.atan2(-i.x,-i.z),t:0,time:.8+c/14}},!0})($,Q)?Q.notice=`Guardando ${$.kind===`jipe`?`o`:`a`} ${l0[$.kind]} no porão`:fA()}else{if(!($=function(e){if(e.model===`caca`)return null;let t=xb(e)??null,n=i5(e);if(!n)return t&&(e.cargo=!1),t;let r=C0(e.near),i=t??{kind:e.car,rig:null,pos:e.pos,vel:R(),rot:e.rot,near:e.near,height:Y.ride,sea:m2(r,e.pos),flying:!1,parked:!0,folded:!0,fold:1,burn:0,splashes:0,splash:0,clock:e.clock,dock:null};return i.folded=i.kind===`picape`,i.fold=+!!i.folded,i.dock={out:!0,s:0,v:0,way:n,join:null,from:null},e.cargo=!1,e.slope=Math.asin((bx(e)-n.foot.y)/_x.ramp),a5(i,e,n,0),i}(Q))){Q.notice=Q.landing===`landed`?`Sem espaço para o carro sair aqui`:`Pouse para sair com o carro`;return}Q.notice=$.dock?`Abrindo a rampa`:hA(),eA={pos:$.pos,rot:$.rot},Z.cut()}}var mA=e=>`${e===`jipe`?`Jipe`:`Picape`} ${l0[e]}`,hA=()=>`${mA($?.kind??Q.car)}: ${Tk.touch.active?`a esquerda dirige, a alavanca dá turbo`:`W acelera, S freia, A e D viram`}`;function gA(){Z.free.on=!1,Tk.peeking=!1,Tk.setLooking(!1)}function _A(){Z.walk?(Z.sit($!==null),gA(),Q.notice=`Banco ${Z.seat+1}`):$?.kind===`jipe`?Q.notice=`O ${l0.jipe} é apertado: não dá para andar por dentro`:!$&&Q.model===`caca`?Q.notice=`O ${l0.caca} é apertado: não dá para andar por dentro`:(Z.stand($!==null),Z.free.on=!0,Tk.peeking=!1,Tk.setLooking(!0),$?$.parked=!0:Q.landing||Q.cruise||Q.auto||Q.still||s4(Q),Q.notice=Tk.touch.active?`Andando: a esquerda anda, a direita olha`:`Andando: W A S D e mouse; T senta no banco mais perto`)}function vA(e){e=Math.min(e,Z.places($!==null)-1),Z.cockpit=!0,Z.walk=null,Z.seat=e,Z.free.yaw=Z.free.pitch=0,gA(),Q.notice=`Banco ${e+1}`}function yA(){if(Tk.peeking=!1,Z.walk&&(Z.walk=null,gA(),Tk.touch.active)){Z.cockpit=!1;return}if(Tk.touch.active){Z.cockpit=!Z.cockpit;return}let e=Z.free.on&&!Z.cockpit,t=!Z.free.on&&!Z.cockpit;Z.cockpit=e,Z.free.on=t,Tk.setLooking(t),Q.notice=t?`Câmera solta`:e?`Câmera da cabine`:`Câmera de fora`}function bA(e){requestAnimationFrame(bA);let t=performance.now(),n=Math.min(.25,Math.max(0,(e-iA)/1e3));iA=e;for(let e of Tk.takePresses())$?.dock&&(e===`fold`||e===`still`)||$&&[`cruise`,`landing`,`hover`,`manual`,`target`,`craft`].includes(e)||Z.walk&&[`cruise`,`landing`,`hover`,`manual`,`still`,`look`,`fold`,`craft`].includes(e)||(e===`lights`?(Z.lights=Z.lights===`auto`?`on`:Z.lights===`on`?`off`:`auto`,Q.notice={auto:`Luzes automáticas`,on:`Luzes acesas`,off:`Luzes apagadas`}[Z.lights]):e===`craft`?T2(Q)?(Q.notice={carga:`${l0.carga}, a nave de carga`,caca:`${l0.caca}, o caça`,arraia:`${l0.arraia}, o cargueiro pesado`}[Q.model],Z.cut()):Q.notice=`Pouse para trocar de nave`:e===`car`?pA():e===`fold`?$?.kind===`jipe`?Q.notice=`O ${l0.jipe} não dobra: guarde ele para trocar pela ${l0.picape}`:$?Q.notice=Sb($)?$.folded?`Asas dobradas: acelere para abrir`:`Abrindo as asas`:`Pare para dobrar as asas`:Q.model===`caca`?Q.notice=`O ${l0.caca} não leva carro: pousado, N troca de nave`:Q.landing!==`landed`||Q.ramp>0?Q.notice=`Pouse para trocar o carro do porão`:(Q.car=Q.car===`jipe`?`picape`:`jipe`,Q.notice=`${mA(Q.car)} no porão: V para sair`):e===`seat`?vA((Z.seat+1)%Z.places($!==null)):e.startsWith(`seat`)?vA(Number(e.slice(4))-1):e===`loose`&&Z.cockpit?_A():$&&e===`still`?$.parked=!0:e===`cruise`?o4(Q):e===`target`?g4(Q):e===`camera`?yA():e===`landing`?p4(Q):e===`hover`?c4(Q):e===`manual`?(lA.set(`manual`,!Ck.manual),Q.notice=Ck.manual?`Pouso manual`:`Pouso automático`):e===`look`||e===`loose`?(Z.free.on=!Z.free.on,Tk.setLooking(Z.free.on)):e===`help`?lA.toggleHelp():e===`assist`?lA.set(`easy`,!Ck.easy):e===`still`?s4(Q):sA(),e!==`target`&&wk.play(`tap`));Tk.settle(n);let r=Z.walk!==null,i=Q.landing!==``||$!==null||r;Tk.touch.sync(Q.throttle,i,Tk.looking);let a={...Tk.read(i,Q.throttle,$!==null||r),...oA};r&&Z.stroll($!==null,a.pitch,a.strafeX,n);let o=r?{drive:0,turn:0,boost:!1}:{drive:Sk(a.pitch+Math.min(0,a.throttle)),turn:Sk(a.yaw-a.strafeX),boost:a.throttle>.3},s=$||r?e4():a;aA+=n;for(let e=0;aA>=.016666666666666666&&e<6;e+=1){if(eA={pos:($??Q).pos,rot:($??Q).rot},y4(Q,s),s5(Q,$,v2),$?.dock){let{out:e}=$.dock;o5($,Q,.016666666666666666)&&(e?Q.notice=hA():fA())}else $&&($.kind===`jipe`?a8:wb)($,o,Q,v2);aA-=v2}aA>=.016666666666666666&&(aA%=v2);let c=$?tA=function(e,t,n){let r=e.sea&&!e.flying,i=e.flying?0:e.kind===`jipe`?Math.min(.3,Math.max(0,U(e.vel)-2)/60):(.08+e.burn*.3)*(1-e.fold);return Object.assign(t??i4(),{pos:e.pos,vel:e.vel,rot:e.rot,near:e.near,altitude:e.height,clock:e.clock,assist:!0,landing:``,gear:0,target:n.target,burn:e.burn*.5,throttle:e.burn,hover:e.flying?.1:.5,lift:e.flying&&e.kind===`picape`?.1:i,wet:r?.3:0,splashes:n.splashes+e.splashes,splash:e.splash})}($,tA,Q):Q;if(Z.draw(eA,Q,aA/v2,n,s.pitch,$&&{rover:$,view:c,drive:o}),lA.update(c,Z,Tk,n,Q,$),$?.rig){nA&&!$.flying&&(rA=Math.max(rA,$.splash)),nA=$.flying;let e=$.dock?1:$.rig.touch.filter(Boolean).length/4;wk.update(c,Z.cockpit,n,{kind:`jipe`,burn:$.burn,grip:e,thump:rA})&&(rA=0)}else $?wk.update(c,Z.cockpit,n,{kind:`picape`,burn:$.burn,grip:0,thump:0}):wk.update(c,Z.cockpit,n);Ek.frame(t)}requestAnimationFrame(bA),Object.assign(window,{space:{world:Z,sound:wk,ship:()=>Q,rover:()=>$,command:e=>{oA=e},place:e=>{Object.assign(Q,e),eA={pos:Q.pos,rot:Q.rot}}}});