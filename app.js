(()=>{var kn=(i,t,e)=>()=>{if(e)throw e[0];try{return i&&(t=i(i=0)),t}catch(n){throw e=[n],n}};var Il=(i,t)=>()=>{try{return t||i((t={exports:{}}).exports,t),t.exports}catch(e){throw t=0,e}};function mn(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Le[i&255]+Le[i>>8&255]+Le[i>>16&255]+Le[i>>24&255]+"-"+Le[t&255]+Le[t>>8&255]+"-"+Le[t>>16&15|64]+Le[t>>24&255]+"-"+Le[e&63|128]+Le[e>>8&255]+"-"+Le[e>>16&255]+Le[e>>24&255]+Le[n&255]+Le[n>>8&255]+Le[n>>16&255]+Le[n>>24&255]).toLowerCase()}function Ce(i,t,e){return Math.max(t,Math.min(e,i))}function e2(i,t){return(i%t+t)%t}function g0(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function _0(i,t,e){return i!==t?(e-i)/(t-i):0}function Ps(i,t,e){return(1-e)*i+e*t}function x0(i,t,e,n){return Ps(i,t,1-Math.exp(-e*n))}function v0(i,t=1){return t-Math.abs(e2(i,t*2)-t)}function y0(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function M0(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function S0(i,t){return i+Math.floor(Math.random()*(t-i+1))}function b0(i,t){return i+Math.random()*(t-i)}function w0(i){return i*(.5-Math.random())}function T0(i){i!==void 0&&(A2=i);let t=A2+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function E0(i){return i*Ki}function A0(i){return i*Fs}function C0(i){return(i&i-1)===0&&i!==0}function R0(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function I0(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function P0(i,t,e,n,s){let r=Math.cos,o=Math.sin,a=r(e/2),c=o(e/2),l=r((t+n)/2),h=o((t+n)/2),u=r((t-n)/2),f=o((t-n)/2),p=r((n-t)/2),g=o((n-t)/2);switch(s){case"XYX":i.set(a*h,c*u,c*f,a*l);break;case"YZY":i.set(c*f,a*h,c*u,a*l);break;case"ZXZ":i.set(c*u,c*f,a*h,a*l);break;case"XZX":i.set(a*h,c*g,c*p,a*l);break;case"YXY":i.set(c*p,a*h,c*g,a*l);break;case"ZYZ":i.set(c*g,c*p,a*h,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function an(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function oe(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}function Kc(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Gr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function L0(){let i=Gr("canvas");return i.style.display="block",i}function Rs(i){i in C2||(C2[i]=!0,console.warn(i))}function D0(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function U0(i){let t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function N0(i){let t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}function In(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Qi(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}function Oo(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?i1.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}function zo(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){ci.fromArray(i,r);let a=s.x*Math.abs(ci.x)+s.y*Math.abs(ci.y)+s.z*Math.abs(ci.z),c=t.dot(ci),l=e.dot(ci),h=n.dot(ci);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}function Qo(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}function Y0(i,t,e,n,s,r,o,a){let c;if(t.side===Ne?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,t.side===$n,a),c===null)return null;mr.copy(a),mr.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(mr);return l<e.near||l>e.far?null:{distance:l,point:mr.clone(),object:i}}function gr(i,t,e,n,s,r,o,a,c,l){i.getVertexPosition(a,ur),i.getVertexPosition(c,dr),i.getVertexPosition(l,fr);let h=Y0(i,t,e,n,ur,dr,fr,X2);if(h){let u=new I;Cn.getBarycoord(X2,ur,dr,fr,u),s&&(h.uv=Cn.getInterpolatedAttribute(s,a,c,l,u,new at)),r&&(h.uv1=Cn.getInterpolatedAttribute(r,a,c,l,u,new at)),o&&(h.normal=Cn.getInterpolatedAttribute(o,a,c,l,u,new I),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:c,c:l,normal:new I,materialIndex:0};Cn.getNormal(ur,dr,fr,f.normal),h.face=f,h.barycoord=u}return h}function os(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function Oe(i){let t={};for(let e=0;e<i.length;e++){let n=os(i[e]);for(let s in n)t[s]=n[s]}return t}function Z0(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function jc(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Qt.workingColorSpace}function tl(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function th(i){let t=new WeakMap;function e(a,c){let l=a.array,h=a.usage,u=l.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,l,h),a.onUploadCallback();let p;if(l instanceof Float32Array)p=i.FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)p=i.SHORT;else if(l instanceof Uint32Array)p=i.UNSIGNED_INT;else if(l instanceof Int32Array)p=i.INT;else if(l instanceof Int8Array)p=i.BYTE;else if(l instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:p,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,c,l){let h=c.array,u=c.updateRanges;if(i.bindBuffer(l,a),u.length===0)i.bufferSubData(l,0,h);else{u.sort((p,g)=>p.start-g.start);let f=0;for(let p=1;p<u.length;p++){let g=u[f],_=u[p];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++f,u[f]=_)}u.length=f+1;for(let p=0,g=u.length;p<g;p++){let _=u[p];i.bufferSubData(l,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=t.get(a);c&&(i.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}function N3(i,t,e,n,s,r,o){let a=new Bt(0),c=r===!0?0:1,l,h,u=null,f=0,p=null;function g(M){let v=M.isScene===!0?M.background:null;return v&&v.isTexture&&(v=(M.backgroundBlurriness>0?e:t).get(v)),v}function _(M){let v=!1,x=g(M);x===null?d(a,c):x&&x.isColor&&(d(x,1),v=!0);let A=i.xr.getEnvironmentBlendMode();A==="additive"?n.buffers.color.setClear(0,0,0,1,o):A==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||v)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(M,v){let x=g(v);x&&(x.isCubeTexture||x.mapping===wo)?(h===void 0&&(h=new It(new Re(1,1,1),new Ze({name:"BackgroundCubeMaterial",uniforms:os(dn.backgroundCube.uniforms),vertexShader:dn.backgroundCube.vertexShader,fragmentShader:dn.backgroundCube.fragmentShader,side:Ne,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(A,T,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),ui.copy(v.backgroundRotation),ui.x*=-1,ui.y*=-1,ui.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(ui.y*=-1,ui.z*=-1),h.material.uniforms.envMap.value=x,h.material.uniforms.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(U3.makeRotationFromEuler(ui)),h.material.toneMapped=Qt.getTransfer(x.colorSpace)!==ae,(u!==x||f!==x.version||p!==i.toneMapping)&&(h.material.needsUpdate=!0,u=x,f=x.version,p=i.toneMapping),h.layers.enableAll(),M.unshift(h,h.geometry,h.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new It(new ln(2,2),new Ze({name:"BackgroundMaterial",uniforms:os(dn.background.uniforms),vertexShader:dn.background.vertexShader,fragmentShader:dn.background.fragmentShader,side:$n,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,l.material.toneMapped=Qt.getTransfer(x.colorSpace)!==ae,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(u!==x||f!==x.version||p!==i.toneMapping)&&(l.material.needsUpdate=!0,u=x,f=x.version,p=i.toneMapping),l.layers.enableAll(),M.unshift(l,l.geometry,l.material,0,0,null))}function d(M,v){M.getRGB(xr,jc(i)),n.buffers.color.setClear(xr.r,xr.g,xr.b,v,o)}return{getClearColor:function(){return a},setClearColor:function(M,v=1){a.set(M),c=v,d(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(M){c=M,d(a,c)},render:_,addToRenderList:m}}function F3(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,o=!1;function a(y,L,k,z,N){let G=!1,H=u(z,k,L);r!==H&&(r=H,l(r.object)),G=p(y,z,k,N),G&&g(y,z,k,N),N!==null&&t.update(N,i.ELEMENT_ARRAY_BUFFER),(G||o)&&(o=!1,x(y,L,k,z),N!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(N).buffer))}function c(){return i.createVertexArray()}function l(y){return i.bindVertexArray(y)}function h(y){return i.deleteVertexArray(y)}function u(y,L,k){let z=k.wireframe===!0,N=n[y.id];N===void 0&&(N={},n[y.id]=N);let G=N[L.id];G===void 0&&(G={},N[L.id]=G);let H=G[z];return H===void 0&&(H=f(c()),G[z]=H),H}function f(y){let L=[],k=[],z=[];for(let N=0;N<e;N++)L[N]=0,k[N]=0,z[N]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:k,attributeDivisors:z,object:y,attributes:{},index:null}}function p(y,L,k,z){let N=r.attributes,G=L.attributes,H=0,it=k.getAttributes();for(let q in it)if(it[q].location>=0){let ft=N[q],Y=G[q];if(Y===void 0&&(q==="instanceMatrix"&&y.instanceMatrix&&(Y=y.instanceMatrix),q==="instanceColor"&&y.instanceColor&&(Y=y.instanceColor)),ft===void 0||ft.attribute!==Y||Y&&ft.data!==Y.data)return!0;H++}return r.attributesNum!==H||r.index!==z}function g(y,L,k,z){let N={},G=L.attributes,H=0,it=k.getAttributes();for(let q in it)if(it[q].location>=0){let ft=G[q];ft===void 0&&(q==="instanceMatrix"&&y.instanceMatrix&&(ft=y.instanceMatrix),q==="instanceColor"&&y.instanceColor&&(ft=y.instanceColor));let Y={};Y.attribute=ft,ft&&ft.data&&(Y.data=ft.data),N[q]=Y,H++}r.attributes=N,r.attributesNum=H,r.index=z}function _(){let y=r.newAttributes;for(let L=0,k=y.length;L<k;L++)y[L]=0}function m(y){d(y,0)}function d(y,L){let k=r.newAttributes,z=r.enabledAttributes,N=r.attributeDivisors;k[y]=1,z[y]===0&&(i.enableVertexAttribArray(y),z[y]=1),N[y]!==L&&(i.vertexAttribDivisor(y,L),N[y]=L)}function M(){let y=r.newAttributes,L=r.enabledAttributes;for(let k=0,z=L.length;k<z;k++)L[k]!==y[k]&&(i.disableVertexAttribArray(k),L[k]=0)}function v(y,L,k,z,N,G,H){H===!0?i.vertexAttribIPointer(y,L,k,N,G):i.vertexAttribPointer(y,L,k,z,N,G)}function x(y,L,k,z){_();let N=z.attributes,G=k.getAttributes(),H=L.defaultAttributeValues;for(let it in G){let q=G[it];if(q.location>=0){let ct=N[it];if(ct===void 0&&(it==="instanceMatrix"&&y.instanceMatrix&&(ct=y.instanceMatrix),it==="instanceColor"&&y.instanceColor&&(ct=y.instanceColor)),ct!==void 0){let ft=ct.normalized,Y=ct.itemSize,rt=t.get(ct);if(rt===void 0)continue;let pt=rt.buffer,B=rt.type,Q=rt.bytesPerElement,lt=B===i.INT||B===i.UNSIGNED_INT||ct.gpuType===Z1;if(ct.isInterleavedBufferAttribute){let j=ct.data,gt=j.stride,Pt=ct.offset;if(j.isInstancedInterleavedBuffer){for(let Lt=0;Lt<q.locationSize;Lt++)d(q.location+Lt,j.meshPerAttribute);y.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let Lt=0;Lt<q.locationSize;Lt++)m(q.location+Lt);i.bindBuffer(i.ARRAY_BUFFER,pt);for(let Lt=0;Lt<q.locationSize;Lt++)v(q.location+Lt,Y/q.locationSize,B,ft,gt*Q,(Pt+Y/q.locationSize*Lt)*Q,lt)}else{if(ct.isInstancedBufferAttribute){for(let j=0;j<q.locationSize;j++)d(q.location+j,ct.meshPerAttribute);y.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=ct.meshPerAttribute*ct.count)}else for(let j=0;j<q.locationSize;j++)m(q.location+j);i.bindBuffer(i.ARRAY_BUFFER,pt);for(let j=0;j<q.locationSize;j++)v(q.location+j,Y/q.locationSize,B,ft,Y*Q,Y/q.locationSize*j*Q,lt)}}else if(H!==void 0){let ft=H[it];if(ft!==void 0)switch(ft.length){case 2:i.vertexAttrib2fv(q.location,ft);break;case 3:i.vertexAttrib3fv(q.location,ft);break;case 4:i.vertexAttrib4fv(q.location,ft);break;default:i.vertexAttrib1fv(q.location,ft)}}}}M()}function A(){P();for(let y in n){let L=n[y];for(let k in L){let z=L[k];for(let N in z)h(z[N].object),delete z[N];delete L[k]}delete n[y]}}function T(y){if(n[y.id]===void 0)return;let L=n[y.id];for(let k in L){let z=L[k];for(let N in z)h(z[N].object),delete z[N];delete L[k]}delete n[y.id]}function R(y){for(let L in n){let k=n[L];if(k[y.id]===void 0)continue;let z=k[y.id];for(let N in z)h(z[N].object),delete z[N];delete k[y.id]}}function P(){b(),o=!0,r!==s&&(r=s,l(r.object))}function b(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:P,resetDefaultState:b,dispose:A,releaseStatesOfGeometry:T,releaseStatesOfProgram:R,initAttributes:_,enableAttribute:m,disableUnusedAttributes:M}}function O3(i,t,e){let n;function s(l){n=l}function r(l,h){i.drawArrays(n,l,h),e.update(h,n,1)}function o(l,h,u){u!==0&&(i.drawArraysInstanced(n,l,h,u),e.update(h,n,u))}function a(l,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,u);let p=0;for(let g=0;g<u;g++)p+=h[g];e.update(p,n,1)}function c(l,h,u,f){if(u===0)return;let p=t.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<l.length;g++)o(l[g],h[g],f[g]);else{p.multiDrawArraysInstancedWEBGL(n,l,0,h,0,f,0,u);let g=0;for(let _=0;_<u;_++)g+=h[_]*f[_];e.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function B3(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let R=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(R){return!(R!==cn&&n.convert(R)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(R){let P=R===$s&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(R!==Pn&&n.convert(R)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&R!==pn&&!P)}function c(R){if(R==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=e.logarithmicDepthBuffer===!0,f=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),d=i.getParameter(i.MAX_VERTEX_ATTRIBS),M=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),v=i.getParameter(i.MAX_VARYING_VECTORS),x=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),A=g>0,T=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reverseDepthBuffer:f,maxTextures:p,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:m,maxAttributes:d,maxVertexUniforms:M,maxVaryings:v,maxFragmentUniforms:x,vertexTextures:A,maxSamples:T}}function z3(i){let t=this,e=null,n=0,s=!1,r=!1,o=new An,a=new qt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let p=u.length!==0||f||n!==0||s;return s=f,n=u.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,p){let g=u.clippingPlanes,_=u.clipIntersection,m=u.clipShadows,d=i.get(u);if(!s||g===null||g.length===0||r&&!m)r?h(null):l();else{let M=r?0:n,v=M*4,x=d.clippingState||null;c.value=x,x=h(g,f,v,p);for(let A=0;A!==v;++A)x[A]=e[A];d.clippingState=x,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=M}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,f,p,g){let _=u!==null?u.length:0,m=null;if(_!==0){if(m=c.value,g!==!0||m===null){let d=p+_*4,M=f.matrixWorldInverse;a.getNormalMatrix(M),(m===null||m.length<d)&&(m=new Float32Array(d));for(let v=0,x=p;v!==_;++v,x+=4)o.copy(u[v]).applyMatrix4(M,a),o.normal.toArray(m,x),m[x+3]=o.constant}c.value=m,c.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,m}}function k3(i){let t=new WeakMap;function e(o,a){return a===Ta?o.mapping=es:a===Ea&&(o.mapping=ns),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===Ta||a===Ea)if(t.has(o)){let c=t.get(o).texture;return e(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new a1(c.height);return l.fromEquirectangularTexture(i,o),t.set(o,l),o.addEventListener("dispose",s),e(l.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}function V3(i){let t=[],e=[],n=[],s=i,r=i-Yi+1+Z2.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let c=1/a;o>i-Yi?c=Z2[o-i+Yi-1]:o===0&&(c=0),n.push(c);let l=1/(a-2),h=-l,u=1+l,f=[h,h,u,h,u,u,h,h,u,u,h,u],p=6,g=6,_=3,m=2,d=1,M=new Float32Array(_*g*p),v=new Float32Array(m*g*p),x=new Float32Array(d*g*p);for(let T=0;T<p;T++){let R=T%3*2/3-1,P=T>2?0:-1,b=[R,P,0,R+2/3,P,0,R+2/3,P+1,0,R,P,0,R+2/3,P+1,0,R,P+1,0];M.set(b,_*g*T),v.set(f,m*g*T);let y=[T,T,T,T,T,T];x.set(y,d*g*T)}let A=new le;A.setAttribute("position",new be(M,_)),A.setAttribute("uv",new be(v,m)),A.setAttribute("faceIndex",new be(x,d)),t.push(A),s>Yi&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function K2(i,t,e){let n=new Ln(i,t,e);return n.texture.mapping=wo,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function vr(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function H3(i,t,e){let n=new Float32Array(mi),s=new I(0,1,0);return new Ze({name:"SphericalGaussianBlur",defines:{n:mi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:n2(),fragmentShader:`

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
		`,blending:Zn,depthTest:!1,depthWrite:!1})}function Q2(){return new Ze({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:n2(),fragmentShader:`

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
		`,blending:Zn,depthTest:!1,depthWrite:!1})}function j2(){return new Ze({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:n2(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Zn,depthTest:!1,depthWrite:!1})}function n2(){return`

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
	`}function G3(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let c=a.mapping,l=c===Ta||c===Ea,h=c===es||c===ns;if(l||h){let u=t.get(a),f=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return e===null&&(e=new Qr(i)),u=l?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{let p=a.image;return l&&p&&p.height>0||h&&p&&s(p)?(e===null&&(e=new Qr(i)),u=l?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let c=0,l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function W3(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Rs("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function X3(i,t,e,n){let s={},r=new WeakMap;function o(u){let f=u.target;f.index!==null&&t.remove(f.index);for(let g in f.attributes)t.remove(f.attributes[g]);for(let g in f.morphAttributes){let _=f.morphAttributes[g];for(let m=0,d=_.length;m<d;m++)t.remove(_[m])}f.removeEventListener("dispose",o),delete s[f.id];let p=r.get(f);p&&(t.remove(p),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function a(u,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,e.memory.geometries++),f}function c(u){let f=u.attributes;for(let g in f)t.update(f[g],i.ARRAY_BUFFER);let p=u.morphAttributes;for(let g in p){let _=p[g];for(let m=0,d=_.length;m<d;m++)t.update(_[m],i.ARRAY_BUFFER)}}function l(u){let f=[],p=u.index,g=u.attributes.position,_=0;if(p!==null){let M=p.array;_=p.version;for(let v=0,x=M.length;v<x;v+=3){let A=M[v+0],T=M[v+1],R=M[v+2];f.push(A,T,T,R,R,A)}}else if(g!==void 0){let M=g.array;_=g.version;for(let v=0,x=M.length/3-1;v<x;v+=3){let A=v+0,T=v+1,R=v+2;f.push(A,T,T,R,R,A)}}else return;let m=new(Kc(f)?Zr:Yr)(f,1);m.version=_;let d=r.get(u);d&&t.remove(d),r.set(u,m)}function h(u){let f=r.get(u);if(f){let p=u.index;p!==null&&f.version<p.version&&l(u)}else l(u);return r.get(u)}return{get:a,update:c,getWireframeAttribute:h}}function q3(i,t,e){let n;function s(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function c(f,p){i.drawElements(n,p,r,f*o),e.update(p,n,1)}function l(f,p,g){g!==0&&(i.drawElementsInstanced(n,p,r,f*o,g),e.update(p,n,g))}function h(f,p,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,r,f,0,g);let m=0;for(let d=0;d<g;d++)m+=p[d];e.update(m,n,1)}function u(f,p,g,_){if(g===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let d=0;d<f.length;d++)l(f[d]/o,p[d],_[d]);else{m.multiDrawElementsInstancedWEBGL(n,p,0,r,f,0,_,0,g);let d=0;for(let M=0;M<g;M++)d+=p[M]*_[M];e.update(d,n,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function Y3(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Z3(i,t,e){let n=new WeakMap,s=new ce;function r(o,a,c){let l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,f=n.get(a);if(f===void 0||f.count!==u){let b=function(){R.dispose(),n.delete(a),a.removeEventListener("dispose",b)};f!==void 0&&f.texture.dispose();let p=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],d=a.morphAttributes.normal||[],M=a.morphAttributes.color||[],v=0;p===!0&&(v=1),g===!0&&(v=2),_===!0&&(v=3);let x=a.attributes.position.count*v,A=1;x>t.maxTextureSize&&(A=Math.ceil(x/t.maxTextureSize),x=t.maxTextureSize);let T=new Float32Array(x*A*4*u),R=new Xr(T,x,A,u);R.type=pn,R.needsUpdate=!0;let P=v*4;for(let y=0;y<u;y++){let L=m[y],k=d[y],z=M[y],N=x*A*4*y;for(let G=0;G<L.count;G++){let H=G*P;p===!0&&(s.fromBufferAttribute(L,G),T[N+H+0]=s.x,T[N+H+1]=s.y,T[N+H+2]=s.z,T[N+H+3]=0),g===!0&&(s.fromBufferAttribute(k,G),T[N+H+4]=s.x,T[N+H+5]=s.y,T[N+H+6]=s.z,T[N+H+7]=0),_===!0&&(s.fromBufferAttribute(z,G),T[N+H+8]=s.x,T[N+H+9]=s.y,T[N+H+10]=s.z,T[N+H+11]=z.itemSize===4?s.w:1)}}f={count:u,texture:R,size:new at(x,A)},n.set(a,f),a.addEventListener("dispose",b)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let p=0;for(let _=0;_<l.length;_++)p+=l[_];let g=a.morphTargetsRelative?1:1-p;c.getUniforms().setValue(i,"morphTargetBaseInfluence",g),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function J3(i,t,e,n){let s=new WeakMap;function r(c){let l=n.render.frame,h=c.geometry,u=t.get(c,h);if(s.get(u)!==l&&(t.update(u),s.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let f=c.skeleton;s.get(f)!==l&&(f.update(),s.set(f,l))}return u}function o(){s=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:o}}function us(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=ec[s];if(r===void 0&&(r=new Float32Array(s),ec[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function we(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Te(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Eo(i,t){let e=nc[t];e===void 0&&(e=new Int32Array(t),nc[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function $3(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function K3(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(we(e,t))return;i.uniform2fv(this.addr,t),Te(e,t)}}function Q3(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(we(e,t))return;i.uniform3fv(this.addr,t),Te(e,t)}}function j3(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(we(e,t))return;i.uniform4fv(this.addr,t),Te(e,t)}}function td(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(we(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Te(e,t)}else{if(we(e,n))return;rc.set(n),i.uniformMatrix2fv(this.addr,!1,rc),Te(e,n)}}function ed(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(we(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Te(e,t)}else{if(we(e,n))return;sc.set(n),i.uniformMatrix3fv(this.addr,!1,sc),Te(e,n)}}function nd(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(we(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Te(e,t)}else{if(we(e,n))return;ic.set(n),i.uniformMatrix4fv(this.addr,!1,ic),Te(e,n)}}function id(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function sd(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(we(e,t))return;i.uniform2iv(this.addr,t),Te(e,t)}}function rd(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(we(e,t))return;i.uniform3iv(this.addr,t),Te(e,t)}}function od(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(we(e,t))return;i.uniform4iv(this.addr,t),Te(e,t)}}function ad(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function cd(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(we(e,t))return;i.uniform2uiv(this.addr,t),Te(e,t)}}function ld(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(we(e,t))return;i.uniform3uiv(this.addr,t),Te(e,t)}}function hd(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(we(e,t))return;i.uniform4uiv(this.addr,t),Te(e,t)}}function ud(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(tc.compareFunction=$c,r=tc):r=el,e.setTexture2D(t||r,s)}function dd(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||il,s)}function fd(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||sl,s)}function pd(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||nl,s)}function md(i){switch(i){case 5126:return $3;case 35664:return K3;case 35665:return Q3;case 35666:return j3;case 35674:return td;case 35675:return ed;case 35676:return nd;case 5124:case 35670:return id;case 35667:case 35671:return sd;case 35668:case 35672:return rd;case 35669:case 35673:return od;case 5125:return ad;case 36294:return cd;case 36295:return ld;case 36296:return hd;case 35678:case 36198:case 36298:case 36306:case 35682:return ud;case 35679:case 36299:case 36307:return dd;case 35680:case 36300:case 36308:case 36293:return fd;case 36289:case 36303:case 36311:case 36292:return pd}}function gd(i,t){i.uniform1fv(this.addr,t)}function _d(i,t){let e=us(t,this.size,2);i.uniform2fv(this.addr,e)}function xd(i,t){let e=us(t,this.size,3);i.uniform3fv(this.addr,e)}function vd(i,t){let e=us(t,this.size,4);i.uniform4fv(this.addr,e)}function yd(i,t){let e=us(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Md(i,t){let e=us(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Sd(i,t){let e=us(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function bd(i,t){i.uniform1iv(this.addr,t)}function wd(i,t){i.uniform2iv(this.addr,t)}function Td(i,t){i.uniform3iv(this.addr,t)}function Ed(i,t){i.uniform4iv(this.addr,t)}function Ad(i,t){i.uniform1uiv(this.addr,t)}function Cd(i,t){i.uniform2uiv(this.addr,t)}function Rd(i,t){i.uniform3uiv(this.addr,t)}function Id(i,t){i.uniform4uiv(this.addr,t)}function Pd(i,t,e){let n=this.cache,s=t.length,r=Eo(e,s);we(n,r)||(i.uniform1iv(this.addr,r),Te(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||el,r[o])}function Ld(i,t,e){let n=this.cache,s=t.length,r=Eo(e,s);we(n,r)||(i.uniform1iv(this.addr,r),Te(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||il,r[o])}function Dd(i,t,e){let n=this.cache,s=t.length,r=Eo(e,s);we(n,r)||(i.uniform1iv(this.addr,r),Te(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||sl,r[o])}function Ud(i,t,e){let n=this.cache,s=t.length,r=Eo(e,s);we(n,r)||(i.uniform1iv(this.addr,r),Te(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||nl,r[o])}function Nd(i){switch(i){case 5126:return gd;case 35664:return _d;case 35665:return xd;case 35666:return vd;case 35674:return yd;case 35675:return Md;case 35676:return Sd;case 5124:case 35670:return bd;case 35667:case 35671:return wd;case 35668:case 35672:return Td;case 35669:case 35673:return Ed;case 5125:return Ad;case 36294:return Cd;case 36295:return Rd;case 36296:return Id;case 35678:case 36198:case 36298:case 36306:case 35682:return Pd;case 35679:case 36299:case 36307:return Ld;case 35680:case 36300:case 36308:case 36293:return Dd;case 36289:case 36303:case 36311:case 36292:return Ud}}function oc(i,t){i.seq.push(t),i.map[t.id]=t}function Fd(i,t,e){let n=i.name,s=n.length;for(aa.lastIndex=0;;){let r=aa.exec(n),o=aa.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){oc(e,l===void 0?new c1(a,i,t):new l1(a,i,t));break}else{let u=e.map[a];u===void 0&&(u=new h1(a),oc(e,u)),e=u}}}function ac(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}function zd(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}function kd(i){Qt._getMatrix(cc,Qt.workingColorSpace,i);let t=`mat3( ${cc.elements.map(e=>e.toFixed(4))} )`;switch(Qt.getTransfer(i)){case To:return[t,"LinearTransferOETF"];case ae:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function lc(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+zd(i.getShaderSource(t),o)}else return s}function Vd(i,t){let e=kd(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Hd(i,t){let e;switch(t){case jl:e="Linear";break;case t0:e="Reinhard";break;case e0:e="Cineon";break;case Y1:e="ACESFilmic";break;case i0:e="AgX";break;case s0:e="Neutral";break;case n0:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}function Gd(){Qt.getLuminanceCoefficients(yr);let i=yr.x.toFixed(4),t=yr.y.toFixed(4),e=yr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Wd(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Is).join(`
`)}function Xd(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function qd(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function Is(i){return i!==""}function hc(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function uc(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}function u1(i){return i.replace(Yd,Jd)}function Jd(i,t){let e=Zt[t];if(e===void 0){let n=Zd.get(t);if(n!==void 0)e=Zt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return u1(e)}function dc(i){return i.replace($d,Kd)}function Kd(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function fc(i){let t=`precision ${i.precision} float;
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
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function Qd(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Oc?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===q1?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===En&&(t="SHADOWMAP_TYPE_VSM"),t}function jd(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case es:case ns:t="ENVMAP_TYPE_CUBE";break;case wo:t="ENVMAP_TYPE_CUBE_UV";break}return t}function tf(i){let t="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===ns&&(t="ENVMAP_MODE_REFRACTION"),t}function ef(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Bc:t="ENVMAP_BLENDING_MULTIPLY";break;case Kl:t="ENVMAP_BLENDING_MIX";break;case Ql:t="ENVMAP_BLENDING_ADD";break}return t}function nf(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function sf(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,c=Qd(e),l=jd(e),h=tf(e),u=ef(e),f=nf(e),p=Wd(e),g=Xd(r),_=s.createProgram(),m,d,M=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Is).join(`
`),m.length>0&&(m+=`
`),d=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Is).join(`
`),d.length>0&&(d+=`
`)):(m=[fc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Is).join(`
`),d=[fc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Jn?"#define TONE_MAPPING":"",e.toneMapping!==Jn?Zt.tonemapping_pars_fragment:"",e.toneMapping!==Jn?Hd("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Zt.colorspace_pars_fragment,Vd("linearToOutputTexel",e.outputColorSpace),Gd(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Is).join(`
`)),o=u1(o),o=hc(o,e),o=uc(o,e),a=u1(a),a=hc(a,e),a=uc(a,e),o=dc(o),a=dc(a),e.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,d=["#define varying in",e.glslVersion===E2?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===E2?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);let v=M+m+o,x=M+d+a,A=ac(s,s.VERTEX_SHADER,v),T=ac(s,s.FRAGMENT_SHADER,x);s.attachShader(_,A),s.attachShader(_,T),e.index0AttributeName!==void 0?s.bindAttribLocation(_,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function R(L){if(i.debug.checkShaderErrors){let k=s.getProgramInfoLog(_).trim(),z=s.getShaderInfoLog(A).trim(),N=s.getShaderInfoLog(T).trim(),G=!0,H=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(G=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,_,A,T);else{let it=lc(s,A,"vertex"),q=lc(s,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+k+`
`+it+`
`+q)}else k!==""?console.warn("THREE.WebGLProgram: Program Info Log:",k):(z===""||N==="")&&(H=!1);H&&(L.diagnostics={runnable:G,programLog:k,vertexShader:{log:z,prefix:m},fragmentShader:{log:N,prefix:d}})}s.deleteShader(A),s.deleteShader(T),P=new ji(s,_),b=qd(s,_)}let P;this.getUniforms=function(){return P===void 0&&R(this),P};let b;this.getAttributes=function(){return b===void 0&&R(this),b};let y=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=s.getProgramParameter(_,Od)),y},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Bd++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=A,this.fragmentShader=T,this}function of(i,t,e,n,s,r,o){let a=new Os,c=new d1,l=new Set,h=[],u=s.logarithmicDepthBuffer,f=s.vertexTextures,p=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(b){return l.add(b),b===0?"uv":`uv${b}`}function m(b,y,L,k,z){let N=k.fog,G=z.geometry,H=b.isMeshStandardMaterial?k.environment:null,it=(b.isMeshStandardMaterial?e:t).get(b.envMap||H),q=it&&it.mapping===wo?it.image.height:null,ct=g[b.type];b.precision!==null&&(p=s.getMaxPrecision(b.precision),p!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",p,"instead."));let ft=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,Y=ft!==void 0?ft.length:0,rt=0;G.morphAttributes.position!==void 0&&(rt=1),G.morphAttributes.normal!==void 0&&(rt=2),G.morphAttributes.color!==void 0&&(rt=3);let pt,B,Q,lt;if(ct){let Ct=dn[ct];pt=Ct.vertexShader,B=Ct.fragmentShader}else pt=b.vertexShader,B=b.fragmentShader,c.update(b),Q=c.getVertexShaderID(b),lt=c.getFragmentShaderID(b);let j=i.getRenderTarget(),gt=i.state.buffers.depth.getReversed(),Pt=z.isInstancedMesh===!0,Lt=z.isBatchedMesh===!0,Yt=!!b.map,tt=!!b.matcap,st=!!it,C=!!b.aoMap,_t=!!b.lightMap,ot=!!b.bumpMap,At=!!b.normalMap,dt=!!b.displacementMap,Ot=!!b.emissiveMap,Tt=!!b.metalnessMap,E=!!b.roughnessMap,S=b.anisotropy>0,V=b.clearcoat>0,$=b.dispersion>0,et=b.iridescence>0,K=b.sheen>0,Rt=b.transmission>0,xt=S&&!!b.anisotropyMap,Et=V&&!!b.clearcoatMap,Wt=V&&!!b.clearcoatNormalMap,D=V&&!!b.clearcoatRoughnessMap,J=et&&!!b.iridescenceMap,St=et&&!!b.iridescenceThicknessMap,bt=K&&!!b.sheenColorMap,ht=K&&!!b.sheenRoughnessMap,Gt=!!b.specularMap,zt=!!b.specularColorMap,ee=!!b.specularIntensityMap,U=Rt&&!!b.transmissionMap,mt=Rt&&!!b.thicknessMap,Z=!!b.gradientMap,nt=!!b.alphaMap,yt=b.alphaTest>0,Mt=!!b.alphaHash,kt=!!b.extensions,de=Jn;b.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(de=i.toneMapping);let Ee={shaderID:ct,shaderType:b.type,shaderName:b.name,vertexShader:pt,fragmentShader:B,defines:b.defines,customVertexShaderID:Q,customFragmentShaderID:lt,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:p,batching:Lt,batchingColor:Lt&&z._colorsTexture!==null,instancing:Pt,instancingColor:Pt&&z.instanceColor!==null,instancingMorph:Pt&&z.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:j===null?i.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:hs,alphaToCoverage:!!b.alphaToCoverage,map:Yt,matcap:tt,envMap:st,envMapMode:st&&it.mapping,envMapCubeUVHeight:q,aoMap:C,lightMap:_t,bumpMap:ot,normalMap:At,displacementMap:f&&dt,emissiveMap:Ot,normalMapObjectSpace:At&&b.normalMapType===c0,normalMapTangentSpace:At&&b.normalMapType===Jc,metalnessMap:Tt,roughnessMap:E,anisotropy:S,anisotropyMap:xt,clearcoat:V,clearcoatMap:Et,clearcoatNormalMap:Wt,clearcoatRoughnessMap:D,dispersion:$,iridescence:et,iridescenceMap:J,iridescenceThicknessMap:St,sheen:K,sheenColorMap:bt,sheenRoughnessMap:ht,specularMap:Gt,specularColorMap:zt,specularIntensityMap:ee,transmission:Rt,transmissionMap:U,thicknessMap:mt,gradientMap:Z,opaque:b.transparent===!1&&b.blending===Ji&&b.alphaToCoverage===!1,alphaMap:nt,alphaTest:yt,alphaHash:Mt,combine:b.combine,mapUv:Yt&&_(b.map.channel),aoMapUv:C&&_(b.aoMap.channel),lightMapUv:_t&&_(b.lightMap.channel),bumpMapUv:ot&&_(b.bumpMap.channel),normalMapUv:At&&_(b.normalMap.channel),displacementMapUv:dt&&_(b.displacementMap.channel),emissiveMapUv:Ot&&_(b.emissiveMap.channel),metalnessMapUv:Tt&&_(b.metalnessMap.channel),roughnessMapUv:E&&_(b.roughnessMap.channel),anisotropyMapUv:xt&&_(b.anisotropyMap.channel),clearcoatMapUv:Et&&_(b.clearcoatMap.channel),clearcoatNormalMapUv:Wt&&_(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:D&&_(b.clearcoatRoughnessMap.channel),iridescenceMapUv:J&&_(b.iridescenceMap.channel),iridescenceThicknessMapUv:St&&_(b.iridescenceThicknessMap.channel),sheenColorMapUv:bt&&_(b.sheenColorMap.channel),sheenRoughnessMapUv:ht&&_(b.sheenRoughnessMap.channel),specularMapUv:Gt&&_(b.specularMap.channel),specularColorMapUv:zt&&_(b.specularColorMap.channel),specularIntensityMapUv:ee&&_(b.specularIntensityMap.channel),transmissionMapUv:U&&_(b.transmissionMap.channel),thicknessMapUv:mt&&_(b.thicknessMap.channel),alphaMapUv:nt&&_(b.alphaMap.channel),vertexTangents:!!G.attributes.tangent&&(At||S),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,pointsUvs:z.isPoints===!0&&!!G.attributes.uv&&(Yt||nt),fog:!!N,useFog:b.fog===!0,fogExp2:!!N&&N.isFogExp2,flatShading:b.flatShading===!0,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:gt,skinning:z.isSkinnedMesh===!0,morphTargets:G.morphAttributes.position!==void 0,morphNormals:G.morphAttributes.normal!==void 0,morphColors:G.morphAttributes.color!==void 0,morphTargetsCount:Y,morphTextureStride:rt,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:b.dithering,shadowMapEnabled:i.shadowMap.enabled&&L.length>0,shadowMapType:i.shadowMap.type,toneMapping:de,decodeVideoTexture:Yt&&b.map.isVideoTexture===!0&&Qt.getTransfer(b.map.colorSpace)===ae,decodeVideoTextureEmissive:Ot&&b.emissiveMap.isVideoTexture===!0&&Qt.getTransfer(b.emissiveMap.colorSpace)===ae,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===Ve,flipSided:b.side===Ne,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:kt&&b.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(kt&&b.extensions.multiDraw===!0||Lt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return Ee.vertexUv1s=l.has(1),Ee.vertexUv2s=l.has(2),Ee.vertexUv3s=l.has(3),l.clear(),Ee}function d(b){let y=[];if(b.shaderID?y.push(b.shaderID):(y.push(b.customVertexShaderID),y.push(b.customFragmentShaderID)),b.defines!==void 0)for(let L in b.defines)y.push(L),y.push(b.defines[L]);return b.isRawShaderMaterial===!1&&(M(y,b),v(y,b),y.push(i.outputColorSpace)),y.push(b.customProgramCacheKey),y.join()}function M(b,y){b.push(y.precision),b.push(y.outputColorSpace),b.push(y.envMapMode),b.push(y.envMapCubeUVHeight),b.push(y.mapUv),b.push(y.alphaMapUv),b.push(y.lightMapUv),b.push(y.aoMapUv),b.push(y.bumpMapUv),b.push(y.normalMapUv),b.push(y.displacementMapUv),b.push(y.emissiveMapUv),b.push(y.metalnessMapUv),b.push(y.roughnessMapUv),b.push(y.anisotropyMapUv),b.push(y.clearcoatMapUv),b.push(y.clearcoatNormalMapUv),b.push(y.clearcoatRoughnessMapUv),b.push(y.iridescenceMapUv),b.push(y.iridescenceThicknessMapUv),b.push(y.sheenColorMapUv),b.push(y.sheenRoughnessMapUv),b.push(y.specularMapUv),b.push(y.specularColorMapUv),b.push(y.specularIntensityMapUv),b.push(y.transmissionMapUv),b.push(y.thicknessMapUv),b.push(y.combine),b.push(y.fogExp2),b.push(y.sizeAttenuation),b.push(y.morphTargetsCount),b.push(y.morphAttributeCount),b.push(y.numDirLights),b.push(y.numPointLights),b.push(y.numSpotLights),b.push(y.numSpotLightMaps),b.push(y.numHemiLights),b.push(y.numRectAreaLights),b.push(y.numDirLightShadows),b.push(y.numPointLightShadows),b.push(y.numSpotLightShadows),b.push(y.numSpotLightShadowsWithMaps),b.push(y.numLightProbes),b.push(y.shadowMapType),b.push(y.toneMapping),b.push(y.numClippingPlanes),b.push(y.numClipIntersection),b.push(y.depthPacking)}function v(b,y){a.disableAll(),y.supportsVertexTextures&&a.enable(0),y.instancing&&a.enable(1),y.instancingColor&&a.enable(2),y.instancingMorph&&a.enable(3),y.matcap&&a.enable(4),y.envMap&&a.enable(5),y.normalMapObjectSpace&&a.enable(6),y.normalMapTangentSpace&&a.enable(7),y.clearcoat&&a.enable(8),y.iridescence&&a.enable(9),y.alphaTest&&a.enable(10),y.vertexColors&&a.enable(11),y.vertexAlphas&&a.enable(12),y.vertexUv1s&&a.enable(13),y.vertexUv2s&&a.enable(14),y.vertexUv3s&&a.enable(15),y.vertexTangents&&a.enable(16),y.anisotropy&&a.enable(17),y.alphaHash&&a.enable(18),y.batching&&a.enable(19),y.dispersion&&a.enable(20),y.batchingColor&&a.enable(21),b.push(a.mask),a.disableAll(),y.fog&&a.enable(0),y.useFog&&a.enable(1),y.flatShading&&a.enable(2),y.logarithmicDepthBuffer&&a.enable(3),y.reverseDepthBuffer&&a.enable(4),y.skinning&&a.enable(5),y.morphTargets&&a.enable(6),y.morphNormals&&a.enable(7),y.morphColors&&a.enable(8),y.premultipliedAlpha&&a.enable(9),y.shadowMapEnabled&&a.enable(10),y.doubleSided&&a.enable(11),y.flipSided&&a.enable(12),y.useDepthPacking&&a.enable(13),y.dithering&&a.enable(14),y.transmission&&a.enable(15),y.sheen&&a.enable(16),y.opaque&&a.enable(17),y.pointsUvs&&a.enable(18),y.decodeVideoTexture&&a.enable(19),y.decodeVideoTextureEmissive&&a.enable(20),y.alphaToCoverage&&a.enable(21),b.push(a.mask)}function x(b){let y=g[b.type],L;if(y){let k=dn[y];L=J0.clone(k.uniforms)}else L=b.uniforms;return L}function A(b,y){let L;for(let k=0,z=h.length;k<z;k++){let N=h[k];if(N.cacheKey===y){L=N,++L.usedTimes;break}}return L===void 0&&(L=new sf(i,y,b,r),h.push(L)),L}function T(b){if(--b.usedTimes===0){let y=h.indexOf(b);h[y]=h[h.length-1],h.pop(),b.destroy()}}function R(b){c.remove(b)}function P(){c.dispose()}return{getParameters:m,getProgramCacheKey:d,getUniforms:x,acquireProgram:A,releaseProgram:T,releaseShaderCache:R,programs:h,dispose:P}}function af(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function cf(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function pc(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function mc(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(u,f,p,g,_,m){let d=i[t];return d===void 0?(d={id:u.id,object:u,geometry:f,material:p,groupOrder:g,renderOrder:u.renderOrder,z:_,group:m},i[t]=d):(d.id=u.id,d.object=u,d.geometry=f,d.material=p,d.groupOrder=g,d.renderOrder=u.renderOrder,d.z=_,d.group=m),t++,d}function a(u,f,p,g,_,m){let d=o(u,f,p,g,_,m);p.transmission>0?n.push(d):p.transparent===!0?s.push(d):e.push(d)}function c(u,f,p,g,_,m){let d=o(u,f,p,g,_,m);p.transmission>0?n.unshift(d):p.transparent===!0?s.unshift(d):e.unshift(d)}function l(u,f){e.length>1&&e.sort(u||cf),n.length>1&&n.sort(f||pc),s.length>1&&s.sort(f||pc)}function h(){for(let u=t,f=i.length;u<f;u++){let p=i[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:c,finish:h,sort:l}}function lf(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new mc,i.set(n,[o])):s>=r.length?(o=new mc,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function hf(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new I,color:new Bt};break;case"SpotLight":e={position:new I,direction:new I,color:new Bt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new I,color:new Bt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new I,skyColor:new Bt,groundColor:new Bt};break;case"RectAreaLight":e={color:new Bt,position:new I,halfWidth:new I,halfHeight:new I};break}return i[t.id]=e,e}}}function uf(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new at};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new at};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new at,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}function ff(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function pf(i){let t=new hf,e=uf(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new I);let s=new I,r=new Kt,o=new Kt;function a(l){let h=0,u=0,f=0;for(let b=0;b<9;b++)n.probe[b].set(0,0,0);let p=0,g=0,_=0,m=0,d=0,M=0,v=0,x=0,A=0,T=0,R=0;l.sort(ff);for(let b=0,y=l.length;b<y;b++){let L=l[b],k=L.color,z=L.intensity,N=L.distance,G=L.shadow&&L.shadow.map?L.shadow.map.texture:null;if(L.isAmbientLight)h+=k.r*z,u+=k.g*z,f+=k.b*z;else if(L.isLightProbe){for(let H=0;H<9;H++)n.probe[H].addScaledVector(L.sh.coefficients[H],z);R++}else if(L.isDirectionalLight){let H=t.get(L);if(H.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let it=L.shadow,q=e.get(L);q.shadowIntensity=it.intensity,q.shadowBias=it.bias,q.shadowNormalBias=it.normalBias,q.shadowRadius=it.radius,q.shadowMapSize=it.mapSize,n.directionalShadow[p]=q,n.directionalShadowMap[p]=G,n.directionalShadowMatrix[p]=L.shadow.matrix,M++}n.directional[p]=H,p++}else if(L.isSpotLight){let H=t.get(L);H.position.setFromMatrixPosition(L.matrixWorld),H.color.copy(k).multiplyScalar(z),H.distance=N,H.coneCos=Math.cos(L.angle),H.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),H.decay=L.decay,n.spot[_]=H;let it=L.shadow;if(L.map&&(n.spotLightMap[A]=L.map,A++,it.updateMatrices(L),L.castShadow&&T++),n.spotLightMatrix[_]=it.matrix,L.castShadow){let q=e.get(L);q.shadowIntensity=it.intensity,q.shadowBias=it.bias,q.shadowNormalBias=it.normalBias,q.shadowRadius=it.radius,q.shadowMapSize=it.mapSize,n.spotShadow[_]=q,n.spotShadowMap[_]=G,x++}_++}else if(L.isRectAreaLight){let H=t.get(L);H.color.copy(k).multiplyScalar(z),H.halfWidth.set(L.width*.5,0,0),H.halfHeight.set(0,L.height*.5,0),n.rectArea[m]=H,m++}else if(L.isPointLight){let H=t.get(L);if(H.color.copy(L.color).multiplyScalar(L.intensity),H.distance=L.distance,H.decay=L.decay,L.castShadow){let it=L.shadow,q=e.get(L);q.shadowIntensity=it.intensity,q.shadowBias=it.bias,q.shadowNormalBias=it.normalBias,q.shadowRadius=it.radius,q.shadowMapSize=it.mapSize,q.shadowCameraNear=it.camera.near,q.shadowCameraFar=it.camera.far,n.pointShadow[g]=q,n.pointShadowMap[g]=G,n.pointShadowMatrix[g]=L.shadow.matrix,v++}n.point[g]=H,g++}else if(L.isHemisphereLight){let H=t.get(L);H.skyColor.copy(L.color).multiplyScalar(z),H.groundColor.copy(L.groundColor).multiplyScalar(z),n.hemi[d]=H,d++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=vt.LTC_FLOAT_1,n.rectAreaLTC2=vt.LTC_FLOAT_2):(n.rectAreaLTC1=vt.LTC_HALF_1,n.rectAreaLTC2=vt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;let P=n.hash;(P.directionalLength!==p||P.pointLength!==g||P.spotLength!==_||P.rectAreaLength!==m||P.hemiLength!==d||P.numDirectionalShadows!==M||P.numPointShadows!==v||P.numSpotShadows!==x||P.numSpotMaps!==A||P.numLightProbes!==R)&&(n.directional.length=p,n.spot.length=_,n.rectArea.length=m,n.point.length=g,n.hemi.length=d,n.directionalShadow.length=M,n.directionalShadowMap.length=M,n.pointShadow.length=v,n.pointShadowMap.length=v,n.spotShadow.length=x,n.spotShadowMap.length=x,n.directionalShadowMatrix.length=M,n.pointShadowMatrix.length=v,n.spotLightMatrix.length=x+A-T,n.spotLightMap.length=A,n.numSpotLightShadowsWithMaps=T,n.numLightProbes=R,P.directionalLength=p,P.pointLength=g,P.spotLength=_,P.rectAreaLength=m,P.hemiLength=d,P.numDirectionalShadows=M,P.numPointShadows=v,P.numSpotShadows=x,P.numSpotMaps=A,P.numLightProbes=R,n.version=df++)}function c(l,h){let u=0,f=0,p=0,g=0,_=0,m=h.matrixWorldInverse;for(let d=0,M=l.length;d<M;d++){let v=l[d];if(v.isDirectionalLight){let x=n.directional[u];x.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(m),u++}else if(v.isSpotLight){let x=n.spot[p];x.position.setFromMatrixPosition(v.matrixWorld),x.position.applyMatrix4(m),x.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(m),p++}else if(v.isRectAreaLight){let x=n.rectArea[g];x.position.setFromMatrixPosition(v.matrixWorld),x.position.applyMatrix4(m),o.identity(),r.copy(v.matrixWorld),r.premultiply(m),o.extractRotation(r),x.halfWidth.set(v.width*.5,0,0),x.halfHeight.set(0,v.height*.5,0),x.halfWidth.applyMatrix4(o),x.halfHeight.applyMatrix4(o),g++}else if(v.isPointLight){let x=n.point[f];x.position.setFromMatrixPosition(v.matrixWorld),x.position.applyMatrix4(m),f++}else if(v.isHemisphereLight){let x=n.hemi[_];x.direction.setFromMatrixPosition(v.matrixWorld),x.direction.transformDirection(m),_++}}}return{setup:a,setupView:c,state:n}}function gc(i){let t=new pf(i),e=[],n=[];function s(h){l.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function o(h){n.push(h)}function a(){t.setup(e)}function c(h){t.setupView(e,h)}let l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function mf(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new gc(i),t.set(s,[a])):r>=o.length?(a=new gc(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}function xf(i,t,e){let n=new Bs,s=new at,r=new at,o=new ce,a=new p1({depthPacking:a0}),c=new m1,l={},h=e.maxTextureSize,u={[$n]:Ne,[Ne]:$n,[Ve]:Ve},f=new Ze({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new at},radius:{value:4}},vertexShader:gf,fragmentShader:_f}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let g=new le;g.setAttribute("position",new be(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new It(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Oc;let d=this.type;this.render=function(T,R,P){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||T.length===0)return;let b=i.getRenderTarget(),y=i.getActiveCubeFace(),L=i.getActiveMipmapLevel(),k=i.state;k.setBlending(Zn),k.buffers.color.setClear(1,1,1,1),k.buffers.depth.setTest(!0),k.setScissorTest(!1);let z=d!==En&&this.type===En,N=d===En&&this.type!==En;for(let G=0,H=T.length;G<H;G++){let it=T[G],q=it.shadow;if(q===void 0){console.warn("THREE.WebGLShadowMap:",it,"has no shadow.");continue}if(q.autoUpdate===!1&&q.needsUpdate===!1)continue;s.copy(q.mapSize);let ct=q.getFrameExtents();if(s.multiply(ct),r.copy(q.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/ct.x),s.x=r.x*ct.x,q.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/ct.y),s.y=r.y*ct.y,q.mapSize.y=r.y)),q.map===null||z===!0||N===!0){let Y=this.type!==En?{minFilter:Ye,magFilter:Ye}:{};q.map!==null&&q.map.dispose(),q.map=new Ln(s.x,s.y,Y),q.map.texture.name=it.name+".shadowMap",q.camera.updateProjectionMatrix()}i.setRenderTarget(q.map),i.clear();let ft=q.getViewportCount();for(let Y=0;Y<ft;Y++){let rt=q.getViewport(Y);o.set(r.x*rt.x,r.y*rt.y,r.x*rt.z,r.y*rt.w),k.viewport(o),q.updateMatrices(it,Y),n=q.getFrustum(),x(R,P,q.camera,it,this.type)}q.isPointLightShadow!==!0&&this.type===En&&M(q,P),q.needsUpdate=!1}d=this.type,m.needsUpdate=!1,i.setRenderTarget(b,y,L)};function M(T,R){let P=t.update(_);f.defines.VSM_SAMPLES!==T.blurSamples&&(f.defines.VSM_SAMPLES=T.blurSamples,p.defines.VSM_SAMPLES=T.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new Ln(s.x,s.y)),f.uniforms.shadow_pass.value=T.map.texture,f.uniforms.resolution.value=T.mapSize,f.uniforms.radius.value=T.radius,i.setRenderTarget(T.mapPass),i.clear(),i.renderBufferDirect(R,null,P,f,_,null),p.uniforms.shadow_pass.value=T.mapPass.texture,p.uniforms.resolution.value=T.mapSize,p.uniforms.radius.value=T.radius,i.setRenderTarget(T.map),i.clear(),i.renderBufferDirect(R,null,P,p,_,null)}function v(T,R,P,b){let y=null,L=P.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(L!==void 0)y=L;else if(y=P.isPointLight===!0?c:a,i.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0){let k=y.uuid,z=R.uuid,N=l[k];N===void 0&&(N={},l[k]=N);let G=N[z];G===void 0&&(G=y.clone(),N[z]=G,R.addEventListener("dispose",A)),y=G}if(y.visible=R.visible,y.wireframe=R.wireframe,b===En?y.side=R.shadowSide!==null?R.shadowSide:R.side:y.side=R.shadowSide!==null?R.shadowSide:u[R.side],y.alphaMap=R.alphaMap,y.alphaTest=R.alphaTest,y.map=R.map,y.clipShadows=R.clipShadows,y.clippingPlanes=R.clippingPlanes,y.clipIntersection=R.clipIntersection,y.displacementMap=R.displacementMap,y.displacementScale=R.displacementScale,y.displacementBias=R.displacementBias,y.wireframeLinewidth=R.wireframeLinewidth,y.linewidth=R.linewidth,P.isPointLight===!0&&y.isMeshDistanceMaterial===!0){let k=i.properties.get(y);k.light=P}return y}function x(T,R,P,b,y){if(T.visible===!1)return;if(T.layers.test(R.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&y===En)&&(!T.frustumCulled||n.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(P.matrixWorldInverse,T.matrixWorld);let z=t.update(T),N=T.material;if(Array.isArray(N)){let G=z.groups;for(let H=0,it=G.length;H<it;H++){let q=G[H],ct=N[q.materialIndex];if(ct&&ct.visible){let ft=v(T,ct,b,y);T.onBeforeShadow(i,T,R,P,z,ft,q),i.renderBufferDirect(P,null,z,ft,T,q),T.onAfterShadow(i,T,R,P,z,ft,q)}}}else if(N.visible){let G=v(T,N,b,y);T.onBeforeShadow(i,T,R,P,z,G,null),i.renderBufferDirect(P,null,z,G,T,null),T.onAfterShadow(i,T,R,P,z,G,null)}}let k=T.children;for(let z=0,N=k.length;z<N;z++)x(k[z],R,P,b,y)}function A(T){T.target.removeEventListener("dispose",A);for(let P in l){let b=l[P],y=T.target.uuid;y in b&&(b[y].dispose(),delete b[y])}}}function yf(i,t){function e(){let U=!1,mt=new ce,Z=null,nt=new ce(0,0,0,0);return{setMask:function(yt){Z!==yt&&!U&&(i.colorMask(yt,yt,yt,yt),Z=yt)},setLocked:function(yt){U=yt},setClear:function(yt,Mt,kt,de,Ee){Ee===!0&&(yt*=de,Mt*=de,kt*=de),mt.set(yt,Mt,kt,de),nt.equals(mt)===!1&&(i.clearColor(yt,Mt,kt,de),nt.copy(mt))},reset:function(){U=!1,Z=null,nt.set(-1,0,0,0)}}}function n(){let U=!1,mt=!1,Z=null,nt=null,yt=null;return{setReversed:function(Mt){if(mt!==Mt){let kt=t.get("EXT_clip_control");mt?kt.clipControlEXT(kt.LOWER_LEFT_EXT,kt.ZERO_TO_ONE_EXT):kt.clipControlEXT(kt.LOWER_LEFT_EXT,kt.NEGATIVE_ONE_TO_ONE_EXT);let de=yt;yt=null,this.setClear(de)}mt=Mt},getReversed:function(){return mt},setTest:function(Mt){Mt?j(i.DEPTH_TEST):gt(i.DEPTH_TEST)},setMask:function(Mt){Z!==Mt&&!U&&(i.depthMask(Mt),Z=Mt)},setFunc:function(Mt){if(mt&&(Mt=vf[Mt]),nt!==Mt){switch(Mt){case xa:i.depthFunc(i.NEVER);break;case va:i.depthFunc(i.ALWAYS);break;case ya:i.depthFunc(i.LESS);break;case ts:i.depthFunc(i.LEQUAL);break;case Ma:i.depthFunc(i.EQUAL);break;case Sa:i.depthFunc(i.GEQUAL);break;case ba:i.depthFunc(i.GREATER);break;case wa:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}nt=Mt}},setLocked:function(Mt){U=Mt},setClear:function(Mt){yt!==Mt&&(mt&&(Mt=1-Mt),i.clearDepth(Mt),yt=Mt)},reset:function(){U=!1,Z=null,nt=null,yt=null,mt=!1}}}function s(){let U=!1,mt=null,Z=null,nt=null,yt=null,Mt=null,kt=null,de=null,Ee=null;return{setTest:function(Ct){U||(Ct?j(i.STENCIL_TEST):gt(i.STENCIL_TEST))},setMask:function(Ct){mt!==Ct&&!U&&(i.stencilMask(Ct),mt=Ct)},setFunc:function(Ct,re,Pe){(Z!==Ct||nt!==re||yt!==Pe)&&(i.stencilFunc(Ct,re,Pe),Z=Ct,nt=re,yt=Pe)},setOp:function(Ct,re,Pe){(Mt!==Ct||kt!==re||de!==Pe)&&(i.stencilOp(Ct,re,Pe),Mt=Ct,kt=re,de=Pe)},setLocked:function(Ct){U=Ct},setClear:function(Ct){Ee!==Ct&&(i.clearStencil(Ct),Ee=Ct)},reset:function(){U=!1,mt=null,Z=null,nt=null,yt=null,Mt=null,kt=null,de=null,Ee=null}}}let r=new e,o=new n,a=new s,c=new WeakMap,l=new WeakMap,h={},u={},f=new WeakMap,p=[],g=null,_=!1,m=null,d=null,M=null,v=null,x=null,A=null,T=null,R=new Bt(0,0,0),P=0,b=!1,y=null,L=null,k=null,z=null,N=null,G=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),H=!1,it=0,q=i.getParameter(i.VERSION);q.indexOf("WebGL")!==-1?(it=parseFloat(/^WebGL (\d)/.exec(q)[1]),H=it>=1):q.indexOf("OpenGL ES")!==-1&&(it=parseFloat(/^OpenGL ES (\d)/.exec(q)[1]),H=it>=2);let ct=null,ft={},Y=i.getParameter(i.SCISSOR_BOX),rt=i.getParameter(i.VIEWPORT),pt=new ce().fromArray(Y),B=new ce().fromArray(rt);function Q(U,mt,Z,nt){let yt=new Uint8Array(4),Mt=i.createTexture();i.bindTexture(U,Mt),i.texParameteri(U,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(U,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let kt=0;kt<Z;kt++)U===i.TEXTURE_3D||U===i.TEXTURE_2D_ARRAY?i.texImage3D(mt,0,i.RGBA,1,1,nt,0,i.RGBA,i.UNSIGNED_BYTE,yt):i.texImage2D(mt+kt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,yt);return Mt}let lt={};lt[i.TEXTURE_2D]=Q(i.TEXTURE_2D,i.TEXTURE_2D,1),lt[i.TEXTURE_CUBE_MAP]=Q(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),lt[i.TEXTURE_2D_ARRAY]=Q(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),lt[i.TEXTURE_3D]=Q(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),j(i.DEPTH_TEST),o.setFunc(ts),ot(!1),At(v2),j(i.CULL_FACE),C(Zn);function j(U){h[U]!==!0&&(i.enable(U),h[U]=!0)}function gt(U){h[U]!==!1&&(i.disable(U),h[U]=!1)}function Pt(U,mt){return u[U]!==mt?(i.bindFramebuffer(U,mt),u[U]=mt,U===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=mt),U===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=mt),!0):!1}function Lt(U,mt){let Z=p,nt=!1;if(U){Z=f.get(mt),Z===void 0&&(Z=[],f.set(mt,Z));let yt=U.textures;if(Z.length!==yt.length||Z[0]!==i.COLOR_ATTACHMENT0){for(let Mt=0,kt=yt.length;Mt<kt;Mt++)Z[Mt]=i.COLOR_ATTACHMENT0+Mt;Z.length=yt.length,nt=!0}}else Z[0]!==i.BACK&&(Z[0]=i.BACK,nt=!0);nt&&i.drawBuffers(Z)}function Yt(U){return g!==U?(i.useProgram(U),g=U,!0):!1}let tt={[pi]:i.FUNC_ADD,[Ul]:i.FUNC_SUBTRACT,[Nl]:i.FUNC_REVERSE_SUBTRACT};tt[Fl]=i.MIN,tt[Ol]=i.MAX;let st={[Bl]:i.ZERO,[zl]:i.ONE,[kl]:i.SRC_COLOR,[ga]:i.SRC_ALPHA,[ql]:i.SRC_ALPHA_SATURATE,[Wl]:i.DST_COLOR,[Hl]:i.DST_ALPHA,[Vl]:i.ONE_MINUS_SRC_COLOR,[_a]:i.ONE_MINUS_SRC_ALPHA,[Xl]:i.ONE_MINUS_DST_COLOR,[Gl]:i.ONE_MINUS_DST_ALPHA,[Yl]:i.CONSTANT_COLOR,[Zl]:i.ONE_MINUS_CONSTANT_COLOR,[Jl]:i.CONSTANT_ALPHA,[$l]:i.ONE_MINUS_CONSTANT_ALPHA};function C(U,mt,Z,nt,yt,Mt,kt,de,Ee,Ct){if(U===Zn){_===!0&&(gt(i.BLEND),_=!1);return}if(_===!1&&(j(i.BLEND),_=!0),U!==Dl){if(U!==m||Ct!==b){if((d!==pi||x!==pi)&&(i.blendEquation(i.FUNC_ADD),d=pi,x=pi),Ct)switch(U){case Ji:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case xi:i.blendFunc(i.ONE,i.ONE);break;case y2:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case M2:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}else switch(U){case Ji:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case xi:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case y2:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case M2:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}M=null,v=null,A=null,T=null,R.set(0,0,0),P=0,m=U,b=Ct}return}yt=yt||mt,Mt=Mt||Z,kt=kt||nt,(mt!==d||yt!==x)&&(i.blendEquationSeparate(tt[mt],tt[yt]),d=mt,x=yt),(Z!==M||nt!==v||Mt!==A||kt!==T)&&(i.blendFuncSeparate(st[Z],st[nt],st[Mt],st[kt]),M=Z,v=nt,A=Mt,T=kt),(de.equals(R)===!1||Ee!==P)&&(i.blendColor(de.r,de.g,de.b,Ee),R.copy(de),P=Ee),m=U,b=!1}function _t(U,mt){U.side===Ve?gt(i.CULL_FACE):j(i.CULL_FACE);let Z=U.side===Ne;mt&&(Z=!Z),ot(Z),U.blending===Ji&&U.transparent===!1?C(Zn):C(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),o.setFunc(U.depthFunc),o.setTest(U.depthTest),o.setMask(U.depthWrite),r.setMask(U.colorWrite);let nt=U.stencilWrite;a.setTest(nt),nt&&(a.setMask(U.stencilWriteMask),a.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),a.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),Ot(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?j(i.SAMPLE_ALPHA_TO_COVERAGE):gt(i.SAMPLE_ALPHA_TO_COVERAGE)}function ot(U){y!==U&&(U?i.frontFace(i.CW):i.frontFace(i.CCW),y=U)}function At(U){U!==Pl?(j(i.CULL_FACE),U!==L&&(U===v2?i.cullFace(i.BACK):U===Ll?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):gt(i.CULL_FACE),L=U}function dt(U){U!==k&&(H&&i.lineWidth(U),k=U)}function Ot(U,mt,Z){U?(j(i.POLYGON_OFFSET_FILL),(z!==mt||N!==Z)&&(i.polygonOffset(mt,Z),z=mt,N=Z)):gt(i.POLYGON_OFFSET_FILL)}function Tt(U){U?j(i.SCISSOR_TEST):gt(i.SCISSOR_TEST)}function E(U){U===void 0&&(U=i.TEXTURE0+G-1),ct!==U&&(i.activeTexture(U),ct=U)}function S(U,mt,Z){Z===void 0&&(ct===null?Z=i.TEXTURE0+G-1:Z=ct);let nt=ft[Z];nt===void 0&&(nt={type:void 0,texture:void 0},ft[Z]=nt),(nt.type!==U||nt.texture!==mt)&&(ct!==Z&&(i.activeTexture(Z),ct=Z),i.bindTexture(U,mt||lt[U]),nt.type=U,nt.texture=mt)}function V(){let U=ft[ct];U!==void 0&&U.type!==void 0&&(i.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function $(){try{i.compressedTexImage2D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function et(){try{i.compressedTexImage3D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function K(){try{i.texSubImage2D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Rt(){try{i.texSubImage3D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function xt(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Et(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Wt(){try{i.texStorage2D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function D(){try{i.texStorage3D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function J(){try{i.texImage2D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function St(){try{i.texImage3D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function bt(U){pt.equals(U)===!1&&(i.scissor(U.x,U.y,U.z,U.w),pt.copy(U))}function ht(U){B.equals(U)===!1&&(i.viewport(U.x,U.y,U.z,U.w),B.copy(U))}function Gt(U,mt){let Z=l.get(mt);Z===void 0&&(Z=new WeakMap,l.set(mt,Z));let nt=Z.get(U);nt===void 0&&(nt=i.getUniformBlockIndex(mt,U.name),Z.set(U,nt))}function zt(U,mt){let nt=l.get(mt).get(U);c.get(mt)!==nt&&(i.uniformBlockBinding(mt,nt,U.__bindingPointIndex),c.set(mt,nt))}function ee(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},ct=null,ft={},u={},f=new WeakMap,p=[],g=null,_=!1,m=null,d=null,M=null,v=null,x=null,A=null,T=null,R=new Bt(0,0,0),P=0,b=!1,y=null,L=null,k=null,z=null,N=null,pt.set(0,0,i.canvas.width,i.canvas.height),B.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:j,disable:gt,bindFramebuffer:Pt,drawBuffers:Lt,useProgram:Yt,setBlending:C,setMaterial:_t,setFlipSided:ot,setCullFace:At,setLineWidth:dt,setPolygonOffset:Ot,setScissorTest:Tt,activeTexture:E,bindTexture:S,unbindTexture:V,compressedTexImage2D:$,compressedTexImage3D:et,texImage2D:J,texImage3D:St,updateUBOMapping:Gt,uniformBlockBinding:zt,texStorage2D:Wt,texStorage3D:D,texSubImage2D:K,texSubImage3D:Rt,compressedTexSubImage2D:xt,compressedTexSubImage3D:Et,scissor:bt,viewport:ht,reset:ee}}function _c(i,t,e,n){let s=Mf(n);switch(e){case Gc:return i*t;case Xc:return i*t;case qc:return i*t*2;case K1:return i*t/s.components*s.byteLength;case Q1:return i*t/s.components*s.byteLength;case Yc:return i*t*2/s.components*s.byteLength;case j1:return i*t*2/s.components*s.byteLength;case Wc:return i*t*3/s.components*s.byteLength;case cn:return i*t*4/s.components*s.byteLength;case t2:return i*t*4/s.components*s.byteLength;case Fr:case Or:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Br:case zr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ia:case La:return Math.max(i,16)*Math.max(t,8)/4;case Ra:case Pa:return Math.max(i,8)*Math.max(t,8)/2;case Da:case Ua:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Na:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Fa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Oa:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Ba:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case za:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case ka:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Va:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Ha:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Ga:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Wa:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Xa:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case qa:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Ya:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Za:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Ja:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case kr:case $a:case Ka:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Zc:case Qa:return Math.ceil(i/4)*Math.ceil(t/4)*8;case ja:case t1:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Mf(i){switch(i){case Pn:case kc:return{byteLength:1,components:1};case Ns:case Vc:case $s:return{byteLength:2,components:1};case J1:case $1:return{byteLength:2,components:4};case vi:case Z1:case pn:return{byteLength:4,components:1};case Hc:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function Sf(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new at,h=new WeakMap,u,f=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(E,S){return p?new OffscreenCanvas(E,S):Gr("canvas")}function _(E,S,V){let $=1,et=Tt(E);if((et.width>V||et.height>V)&&($=V/Math.max(et.width,et.height)),$<1)if(typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&E instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&E instanceof ImageBitmap||typeof VideoFrame<"u"&&E instanceof VideoFrame){let K=Math.floor($*et.width),Rt=Math.floor($*et.height);u===void 0&&(u=g(K,Rt));let xt=S?g(K,Rt):u;return xt.width=K,xt.height=Rt,xt.getContext("2d").drawImage(E,0,0,K,Rt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+et.width+"x"+et.height+") to ("+K+"x"+Rt+")."),xt}else return"data"in E&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+et.width+"x"+et.height+")."),E;return E}function m(E){return E.generateMipmaps}function d(E){i.generateMipmap(E)}function M(E){return E.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:E.isWebGL3DRenderTarget?i.TEXTURE_3D:E.isWebGLArrayRenderTarget||E.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function v(E,S,V,$,et=!1){if(E!==null){if(i[E]!==void 0)return i[E];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+E+"'")}let K=S;if(S===i.RED&&(V===i.FLOAT&&(K=i.R32F),V===i.HALF_FLOAT&&(K=i.R16F),V===i.UNSIGNED_BYTE&&(K=i.R8)),S===i.RED_INTEGER&&(V===i.UNSIGNED_BYTE&&(K=i.R8UI),V===i.UNSIGNED_SHORT&&(K=i.R16UI),V===i.UNSIGNED_INT&&(K=i.R32UI),V===i.BYTE&&(K=i.R8I),V===i.SHORT&&(K=i.R16I),V===i.INT&&(K=i.R32I)),S===i.RG&&(V===i.FLOAT&&(K=i.RG32F),V===i.HALF_FLOAT&&(K=i.RG16F),V===i.UNSIGNED_BYTE&&(K=i.RG8)),S===i.RG_INTEGER&&(V===i.UNSIGNED_BYTE&&(K=i.RG8UI),V===i.UNSIGNED_SHORT&&(K=i.RG16UI),V===i.UNSIGNED_INT&&(K=i.RG32UI),V===i.BYTE&&(K=i.RG8I),V===i.SHORT&&(K=i.RG16I),V===i.INT&&(K=i.RG32I)),S===i.RGB_INTEGER&&(V===i.UNSIGNED_BYTE&&(K=i.RGB8UI),V===i.UNSIGNED_SHORT&&(K=i.RGB16UI),V===i.UNSIGNED_INT&&(K=i.RGB32UI),V===i.BYTE&&(K=i.RGB8I),V===i.SHORT&&(K=i.RGB16I),V===i.INT&&(K=i.RGB32I)),S===i.RGBA_INTEGER&&(V===i.UNSIGNED_BYTE&&(K=i.RGBA8UI),V===i.UNSIGNED_SHORT&&(K=i.RGBA16UI),V===i.UNSIGNED_INT&&(K=i.RGBA32UI),V===i.BYTE&&(K=i.RGBA8I),V===i.SHORT&&(K=i.RGBA16I),V===i.INT&&(K=i.RGBA32I)),S===i.RGB&&V===i.UNSIGNED_INT_5_9_9_9_REV&&(K=i.RGB9_E5),S===i.RGBA){let Rt=et?To:Qt.getTransfer($);V===i.FLOAT&&(K=i.RGBA32F),V===i.HALF_FLOAT&&(K=i.RGBA16F),V===i.UNSIGNED_BYTE&&(K=Rt===ae?i.SRGB8_ALPHA8:i.RGBA8),V===i.UNSIGNED_SHORT_4_4_4_4&&(K=i.RGBA4),V===i.UNSIGNED_SHORT_5_5_5_1&&(K=i.RGB5_A1)}return(K===i.R16F||K===i.R32F||K===i.RG16F||K===i.RG32F||K===i.RGBA16F||K===i.RGBA32F)&&t.get("EXT_color_buffer_float"),K}function x(E,S){let V;return E?S===null||S===vi||S===is?V=i.DEPTH24_STENCIL8:S===pn?V=i.DEPTH32F_STENCIL8:S===Ns&&(V=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===vi||S===is?V=i.DEPTH_COMPONENT24:S===pn?V=i.DEPTH_COMPONENT32F:S===Ns&&(V=i.DEPTH_COMPONENT16),V}function A(E,S){return m(E)===!0||E.isFramebufferTexture&&E.minFilter!==Ye&&E.minFilter!==fn?Math.log2(Math.max(S.width,S.height))+1:E.mipmaps!==void 0&&E.mipmaps.length>0?E.mipmaps.length:E.isCompressedTexture&&Array.isArray(E.image)?S.mipmaps.length:1}function T(E){let S=E.target;S.removeEventListener("dispose",T),P(S),S.isVideoTexture&&h.delete(S)}function R(E){let S=E.target;S.removeEventListener("dispose",R),y(S)}function P(E){let S=n.get(E);if(S.__webglInit===void 0)return;let V=E.source,$=f.get(V);if($){let et=$[S.__cacheKey];et.usedTimes--,et.usedTimes===0&&b(E),Object.keys($).length===0&&f.delete(V)}n.remove(E)}function b(E){let S=n.get(E);i.deleteTexture(S.__webglTexture);let V=E.source,$=f.get(V);delete $[S.__cacheKey],o.memory.textures--}function y(E){let S=n.get(E);if(E.depthTexture&&(E.depthTexture.dispose(),n.remove(E.depthTexture)),E.isWebGLCubeRenderTarget)for(let $=0;$<6;$++){if(Array.isArray(S.__webglFramebuffer[$]))for(let et=0;et<S.__webglFramebuffer[$].length;et++)i.deleteFramebuffer(S.__webglFramebuffer[$][et]);else i.deleteFramebuffer(S.__webglFramebuffer[$]);S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer[$])}else{if(Array.isArray(S.__webglFramebuffer))for(let $=0;$<S.__webglFramebuffer.length;$++)i.deleteFramebuffer(S.__webglFramebuffer[$]);else i.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&i.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let $=0;$<S.__webglColorRenderbuffer.length;$++)S.__webglColorRenderbuffer[$]&&i.deleteRenderbuffer(S.__webglColorRenderbuffer[$]);S.__webglDepthRenderbuffer&&i.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let V=E.textures;for(let $=0,et=V.length;$<et;$++){let K=n.get(V[$]);K.__webglTexture&&(i.deleteTexture(K.__webglTexture),o.memory.textures--),n.remove(V[$])}n.remove(E)}let L=0;function k(){L=0}function z(){let E=L;return E>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+E+" texture units while this GPU supports only "+s.maxTextures),L+=1,E}function N(E){let S=[];return S.push(E.wrapS),S.push(E.wrapT),S.push(E.wrapR||0),S.push(E.magFilter),S.push(E.minFilter),S.push(E.anisotropy),S.push(E.internalFormat),S.push(E.format),S.push(E.type),S.push(E.generateMipmaps),S.push(E.premultiplyAlpha),S.push(E.flipY),S.push(E.unpackAlignment),S.push(E.colorSpace),S.join()}function G(E,S){let V=n.get(E);if(E.isVideoTexture&&dt(E),E.isRenderTargetTexture===!1&&E.version>0&&V.__version!==E.version){let $=E.image;if($===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if($.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{B(V,E,S);return}}e.bindTexture(i.TEXTURE_2D,V.__webglTexture,i.TEXTURE0+S)}function H(E,S){let V=n.get(E);if(E.version>0&&V.__version!==E.version){B(V,E,S);return}e.bindTexture(i.TEXTURE_2D_ARRAY,V.__webglTexture,i.TEXTURE0+S)}function it(E,S){let V=n.get(E);if(E.version>0&&V.__version!==E.version){B(V,E,S);return}e.bindTexture(i.TEXTURE_3D,V.__webglTexture,i.TEXTURE0+S)}function q(E,S){let V=n.get(E);if(E.version>0&&V.__version!==E.version){Q(V,E,S);return}e.bindTexture(i.TEXTURE_CUBE_MAP,V.__webglTexture,i.TEXTURE0+S)}let ct={[Aa]:i.REPEAT,[gi]:i.CLAMP_TO_EDGE,[Ca]:i.MIRRORED_REPEAT},ft={[Ye]:i.NEAREST,[r0]:i.NEAREST_MIPMAP_NEAREST,[tr]:i.NEAREST_MIPMAP_LINEAR,[fn]:i.LINEAR,[Uo]:i.LINEAR_MIPMAP_NEAREST,[_i]:i.LINEAR_MIPMAP_LINEAR},Y={[l0]:i.NEVER,[m0]:i.ALWAYS,[h0]:i.LESS,[$c]:i.LEQUAL,[u0]:i.EQUAL,[p0]:i.GEQUAL,[d0]:i.GREATER,[f0]:i.NOTEQUAL};function rt(E,S){if(S.type===pn&&t.has("OES_texture_float_linear")===!1&&(S.magFilter===fn||S.magFilter===Uo||S.magFilter===tr||S.magFilter===_i||S.minFilter===fn||S.minFilter===Uo||S.minFilter===tr||S.minFilter===_i)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(E,i.TEXTURE_WRAP_S,ct[S.wrapS]),i.texParameteri(E,i.TEXTURE_WRAP_T,ct[S.wrapT]),(E===i.TEXTURE_3D||E===i.TEXTURE_2D_ARRAY)&&i.texParameteri(E,i.TEXTURE_WRAP_R,ct[S.wrapR]),i.texParameteri(E,i.TEXTURE_MAG_FILTER,ft[S.magFilter]),i.texParameteri(E,i.TEXTURE_MIN_FILTER,ft[S.minFilter]),S.compareFunction&&(i.texParameteri(E,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(E,i.TEXTURE_COMPARE_FUNC,Y[S.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===Ye||S.minFilter!==tr&&S.minFilter!==_i||S.type===pn&&t.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){let V=t.get("EXT_texture_filter_anisotropic");i.texParameterf(E,V.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function pt(E,S){let V=!1;E.__webglInit===void 0&&(E.__webglInit=!0,S.addEventListener("dispose",T));let $=S.source,et=f.get($);et===void 0&&(et={},f.set($,et));let K=N(S);if(K!==E.__cacheKey){et[K]===void 0&&(et[K]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,V=!0),et[K].usedTimes++;let Rt=et[E.__cacheKey];Rt!==void 0&&(et[E.__cacheKey].usedTimes--,Rt.usedTimes===0&&b(S)),E.__cacheKey=K,E.__webglTexture=et[K].texture}return V}function B(E,S,V){let $=i.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&($=i.TEXTURE_2D_ARRAY),S.isData3DTexture&&($=i.TEXTURE_3D);let et=pt(E,S),K=S.source;e.bindTexture($,E.__webglTexture,i.TEXTURE0+V);let Rt=n.get(K);if(K.version!==Rt.__version||et===!0){e.activeTexture(i.TEXTURE0+V);let xt=Qt.getPrimaries(Qt.workingColorSpace),Et=S.colorSpace===Yn?null:Qt.getPrimaries(S.colorSpace),Wt=S.colorSpace===Yn||xt===Et?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Wt);let D=_(S.image,!1,s.maxTextureSize);D=Ot(S,D);let J=r.convert(S.format,S.colorSpace),St=r.convert(S.type),bt=v(S.internalFormat,J,St,S.colorSpace,S.isVideoTexture);rt($,S);let ht,Gt=S.mipmaps,zt=S.isVideoTexture!==!0,ee=Rt.__version===void 0||et===!0,U=K.dataReady,mt=A(S,D);if(S.isDepthTexture)bt=x(S.format===ss,S.type),ee&&(zt?e.texStorage2D(i.TEXTURE_2D,1,bt,D.width,D.height):e.texImage2D(i.TEXTURE_2D,0,bt,D.width,D.height,0,J,St,null));else if(S.isDataTexture)if(Gt.length>0){zt&&ee&&e.texStorage2D(i.TEXTURE_2D,mt,bt,Gt[0].width,Gt[0].height);for(let Z=0,nt=Gt.length;Z<nt;Z++)ht=Gt[Z],zt?U&&e.texSubImage2D(i.TEXTURE_2D,Z,0,0,ht.width,ht.height,J,St,ht.data):e.texImage2D(i.TEXTURE_2D,Z,bt,ht.width,ht.height,0,J,St,ht.data);S.generateMipmaps=!1}else zt?(ee&&e.texStorage2D(i.TEXTURE_2D,mt,bt,D.width,D.height),U&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,D.width,D.height,J,St,D.data)):e.texImage2D(i.TEXTURE_2D,0,bt,D.width,D.height,0,J,St,D.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){zt&&ee&&e.texStorage3D(i.TEXTURE_2D_ARRAY,mt,bt,Gt[0].width,Gt[0].height,D.depth);for(let Z=0,nt=Gt.length;Z<nt;Z++)if(ht=Gt[Z],S.format!==cn)if(J!==null)if(zt){if(U)if(S.layerUpdates.size>0){let yt=_c(ht.width,ht.height,S.format,S.type);for(let Mt of S.layerUpdates){let kt=ht.data.subarray(Mt*yt/ht.data.BYTES_PER_ELEMENT,(Mt+1)*yt/ht.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Z,0,0,Mt,ht.width,ht.height,1,J,kt)}S.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Z,0,0,0,ht.width,ht.height,D.depth,J,ht.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Z,bt,ht.width,ht.height,D.depth,0,ht.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else zt?U&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,Z,0,0,0,ht.width,ht.height,D.depth,J,St,ht.data):e.texImage3D(i.TEXTURE_2D_ARRAY,Z,bt,ht.width,ht.height,D.depth,0,J,St,ht.data)}else{zt&&ee&&e.texStorage2D(i.TEXTURE_2D,mt,bt,Gt[0].width,Gt[0].height);for(let Z=0,nt=Gt.length;Z<nt;Z++)ht=Gt[Z],S.format!==cn?J!==null?zt?U&&e.compressedTexSubImage2D(i.TEXTURE_2D,Z,0,0,ht.width,ht.height,J,ht.data):e.compressedTexImage2D(i.TEXTURE_2D,Z,bt,ht.width,ht.height,0,ht.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):zt?U&&e.texSubImage2D(i.TEXTURE_2D,Z,0,0,ht.width,ht.height,J,St,ht.data):e.texImage2D(i.TEXTURE_2D,Z,bt,ht.width,ht.height,0,J,St,ht.data)}else if(S.isDataArrayTexture)if(zt){if(ee&&e.texStorage3D(i.TEXTURE_2D_ARRAY,mt,bt,D.width,D.height,D.depth),U)if(S.layerUpdates.size>0){let Z=_c(D.width,D.height,S.format,S.type);for(let nt of S.layerUpdates){let yt=D.data.subarray(nt*Z/D.data.BYTES_PER_ELEMENT,(nt+1)*Z/D.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,nt,D.width,D.height,1,J,St,yt)}S.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,D.width,D.height,D.depth,J,St,D.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,bt,D.width,D.height,D.depth,0,J,St,D.data);else if(S.isData3DTexture)zt?(ee&&e.texStorage3D(i.TEXTURE_3D,mt,bt,D.width,D.height,D.depth),U&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,D.width,D.height,D.depth,J,St,D.data)):e.texImage3D(i.TEXTURE_3D,0,bt,D.width,D.height,D.depth,0,J,St,D.data);else if(S.isFramebufferTexture){if(ee)if(zt)e.texStorage2D(i.TEXTURE_2D,mt,bt,D.width,D.height);else{let Z=D.width,nt=D.height;for(let yt=0;yt<mt;yt++)e.texImage2D(i.TEXTURE_2D,yt,bt,Z,nt,0,J,St,null),Z>>=1,nt>>=1}}else if(Gt.length>0){if(zt&&ee){let Z=Tt(Gt[0]);e.texStorage2D(i.TEXTURE_2D,mt,bt,Z.width,Z.height)}for(let Z=0,nt=Gt.length;Z<nt;Z++)ht=Gt[Z],zt?U&&e.texSubImage2D(i.TEXTURE_2D,Z,0,0,J,St,ht):e.texImage2D(i.TEXTURE_2D,Z,bt,J,St,ht);S.generateMipmaps=!1}else if(zt){if(ee){let Z=Tt(D);e.texStorage2D(i.TEXTURE_2D,mt,bt,Z.width,Z.height)}U&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,J,St,D)}else e.texImage2D(i.TEXTURE_2D,0,bt,J,St,D);m(S)&&d($),Rt.__version=K.version,S.onUpdate&&S.onUpdate(S)}E.__version=S.version}function Q(E,S,V){if(S.image.length!==6)return;let $=pt(E,S),et=S.source;e.bindTexture(i.TEXTURE_CUBE_MAP,E.__webglTexture,i.TEXTURE0+V);let K=n.get(et);if(et.version!==K.__version||$===!0){e.activeTexture(i.TEXTURE0+V);let Rt=Qt.getPrimaries(Qt.workingColorSpace),xt=S.colorSpace===Yn?null:Qt.getPrimaries(S.colorSpace),Et=S.colorSpace===Yn||Rt===xt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Et);let Wt=S.isCompressedTexture||S.image[0].isCompressedTexture,D=S.image[0]&&S.image[0].isDataTexture,J=[];for(let nt=0;nt<6;nt++)!Wt&&!D?J[nt]=_(S.image[nt],!0,s.maxCubemapSize):J[nt]=D?S.image[nt].image:S.image[nt],J[nt]=Ot(S,J[nt]);let St=J[0],bt=r.convert(S.format,S.colorSpace),ht=r.convert(S.type),Gt=v(S.internalFormat,bt,ht,S.colorSpace),zt=S.isVideoTexture!==!0,ee=K.__version===void 0||$===!0,U=et.dataReady,mt=A(S,St);rt(i.TEXTURE_CUBE_MAP,S);let Z;if(Wt){zt&&ee&&e.texStorage2D(i.TEXTURE_CUBE_MAP,mt,Gt,St.width,St.height);for(let nt=0;nt<6;nt++){Z=J[nt].mipmaps;for(let yt=0;yt<Z.length;yt++){let Mt=Z[yt];S.format!==cn?bt!==null?zt?U&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,yt,0,0,Mt.width,Mt.height,bt,Mt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,yt,Gt,Mt.width,Mt.height,0,Mt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):zt?U&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,yt,0,0,Mt.width,Mt.height,bt,ht,Mt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,yt,Gt,Mt.width,Mt.height,0,bt,ht,Mt.data)}}}else{if(Z=S.mipmaps,zt&&ee){Z.length>0&&mt++;let nt=Tt(J[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,mt,Gt,nt.width,nt.height)}for(let nt=0;nt<6;nt++)if(D){zt?U&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,0,0,J[nt].width,J[nt].height,bt,ht,J[nt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,Gt,J[nt].width,J[nt].height,0,bt,ht,J[nt].data);for(let yt=0;yt<Z.length;yt++){let kt=Z[yt].image[nt].image;zt?U&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,yt+1,0,0,kt.width,kt.height,bt,ht,kt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,yt+1,Gt,kt.width,kt.height,0,bt,ht,kt.data)}}else{zt?U&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,0,0,bt,ht,J[nt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,Gt,bt,ht,J[nt]);for(let yt=0;yt<Z.length;yt++){let Mt=Z[yt];zt?U&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,yt+1,0,0,bt,ht,Mt.image[nt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,yt+1,Gt,bt,ht,Mt.image[nt])}}}m(S)&&d(i.TEXTURE_CUBE_MAP),K.__version=et.version,S.onUpdate&&S.onUpdate(S)}E.__version=S.version}function lt(E,S,V,$,et,K){let Rt=r.convert(V.format,V.colorSpace),xt=r.convert(V.type),Et=v(V.internalFormat,Rt,xt,V.colorSpace),Wt=n.get(S),D=n.get(V);if(D.__renderTarget=S,!Wt.__hasExternalTextures){let J=Math.max(1,S.width>>K),St=Math.max(1,S.height>>K);et===i.TEXTURE_3D||et===i.TEXTURE_2D_ARRAY?e.texImage3D(et,K,Et,J,St,S.depth,0,Rt,xt,null):e.texImage2D(et,K,Et,J,St,0,Rt,xt,null)}e.bindFramebuffer(i.FRAMEBUFFER,E),At(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,$,et,D.__webglTexture,0,ot(S)):(et===i.TEXTURE_2D||et>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&et<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,$,et,D.__webglTexture,K),e.bindFramebuffer(i.FRAMEBUFFER,null)}function j(E,S,V){if(i.bindRenderbuffer(i.RENDERBUFFER,E),S.depthBuffer){let $=S.depthTexture,et=$&&$.isDepthTexture?$.type:null,K=x(S.stencilBuffer,et),Rt=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,xt=ot(S);At(S)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,xt,K,S.width,S.height):V?i.renderbufferStorageMultisample(i.RENDERBUFFER,xt,K,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,K,S.width,S.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Rt,i.RENDERBUFFER,E)}else{let $=S.textures;for(let et=0;et<$.length;et++){let K=$[et],Rt=r.convert(K.format,K.colorSpace),xt=r.convert(K.type),Et=v(K.internalFormat,Rt,xt,K.colorSpace),Wt=ot(S);V&&At(S)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Wt,Et,S.width,S.height):At(S)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Wt,Et,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,Et,S.width,S.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function gt(E,S){if(S&&S.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,E),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let $=n.get(S.depthTexture);$.__renderTarget=S,(!$.__webglTexture||S.depthTexture.image.width!==S.width||S.depthTexture.image.height!==S.height)&&(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),G(S.depthTexture,0);let et=$.__webglTexture,K=ot(S);if(S.depthTexture.format===$i)At(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,et,0,K):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,et,0);else if(S.depthTexture.format===ss)At(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,et,0,K):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,et,0);else throw new Error("Unknown depthTexture format")}function Pt(E){let S=n.get(E),V=E.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==E.depthTexture){let $=E.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),$){let et=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,$.removeEventListener("dispose",et)};$.addEventListener("dispose",et),S.__depthDisposeCallback=et}S.__boundDepthTexture=$}if(E.depthTexture&&!S.__autoAllocateDepthBuffer){if(V)throw new Error("target.depthTexture not supported in Cube render targets");gt(S.__webglFramebuffer,E)}else if(V){S.__webglDepthbuffer=[];for(let $=0;$<6;$++)if(e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[$]),S.__webglDepthbuffer[$]===void 0)S.__webglDepthbuffer[$]=i.createRenderbuffer(),j(S.__webglDepthbuffer[$],E,!1);else{let et=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,K=S.__webglDepthbuffer[$];i.bindRenderbuffer(i.RENDERBUFFER,K),i.framebufferRenderbuffer(i.FRAMEBUFFER,et,i.RENDERBUFFER,K)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=i.createRenderbuffer(),j(S.__webglDepthbuffer,E,!1);else{let $=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,et=S.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,et),i.framebufferRenderbuffer(i.FRAMEBUFFER,$,i.RENDERBUFFER,et)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Lt(E,S,V){let $=n.get(E);S!==void 0&&lt($.__webglFramebuffer,E,E.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),V!==void 0&&Pt(E)}function Yt(E){let S=E.texture,V=n.get(E),$=n.get(S);E.addEventListener("dispose",R);let et=E.textures,K=E.isWebGLCubeRenderTarget===!0,Rt=et.length>1;if(Rt||($.__webglTexture===void 0&&($.__webglTexture=i.createTexture()),$.__version=S.version,o.memory.textures++),K){V.__webglFramebuffer=[];for(let xt=0;xt<6;xt++)if(S.mipmaps&&S.mipmaps.length>0){V.__webglFramebuffer[xt]=[];for(let Et=0;Et<S.mipmaps.length;Et++)V.__webglFramebuffer[xt][Et]=i.createFramebuffer()}else V.__webglFramebuffer[xt]=i.createFramebuffer()}else{if(S.mipmaps&&S.mipmaps.length>0){V.__webglFramebuffer=[];for(let xt=0;xt<S.mipmaps.length;xt++)V.__webglFramebuffer[xt]=i.createFramebuffer()}else V.__webglFramebuffer=i.createFramebuffer();if(Rt)for(let xt=0,Et=et.length;xt<Et;xt++){let Wt=n.get(et[xt]);Wt.__webglTexture===void 0&&(Wt.__webglTexture=i.createTexture(),o.memory.textures++)}if(E.samples>0&&At(E)===!1){V.__webglMultisampledFramebuffer=i.createFramebuffer(),V.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let xt=0;xt<et.length;xt++){let Et=et[xt];V.__webglColorRenderbuffer[xt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,V.__webglColorRenderbuffer[xt]);let Wt=r.convert(Et.format,Et.colorSpace),D=r.convert(Et.type),J=v(Et.internalFormat,Wt,D,Et.colorSpace,E.isXRRenderTarget===!0),St=ot(E);i.renderbufferStorageMultisample(i.RENDERBUFFER,St,J,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+xt,i.RENDERBUFFER,V.__webglColorRenderbuffer[xt])}i.bindRenderbuffer(i.RENDERBUFFER,null),E.depthBuffer&&(V.__webglDepthRenderbuffer=i.createRenderbuffer(),j(V.__webglDepthRenderbuffer,E,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(K){e.bindTexture(i.TEXTURE_CUBE_MAP,$.__webglTexture),rt(i.TEXTURE_CUBE_MAP,S);for(let xt=0;xt<6;xt++)if(S.mipmaps&&S.mipmaps.length>0)for(let Et=0;Et<S.mipmaps.length;Et++)lt(V.__webglFramebuffer[xt][Et],E,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,Et);else lt(V.__webglFramebuffer[xt],E,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0);m(S)&&d(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Rt){for(let xt=0,Et=et.length;xt<Et;xt++){let Wt=et[xt],D=n.get(Wt);e.bindTexture(i.TEXTURE_2D,D.__webglTexture),rt(i.TEXTURE_2D,Wt),lt(V.__webglFramebuffer,E,Wt,i.COLOR_ATTACHMENT0+xt,i.TEXTURE_2D,0),m(Wt)&&d(i.TEXTURE_2D)}e.unbindTexture()}else{let xt=i.TEXTURE_2D;if((E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(xt=E.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(xt,$.__webglTexture),rt(xt,S),S.mipmaps&&S.mipmaps.length>0)for(let Et=0;Et<S.mipmaps.length;Et++)lt(V.__webglFramebuffer[Et],E,S,i.COLOR_ATTACHMENT0,xt,Et);else lt(V.__webglFramebuffer,E,S,i.COLOR_ATTACHMENT0,xt,0);m(S)&&d(xt),e.unbindTexture()}E.depthBuffer&&Pt(E)}function tt(E){let S=E.textures;for(let V=0,$=S.length;V<$;V++){let et=S[V];if(m(et)){let K=M(E),Rt=n.get(et).__webglTexture;e.bindTexture(K,Rt),d(K),e.unbindTexture()}}}let st=[],C=[];function _t(E){if(E.samples>0){if(At(E)===!1){let S=E.textures,V=E.width,$=E.height,et=i.COLOR_BUFFER_BIT,K=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Rt=n.get(E),xt=S.length>1;if(xt)for(let Et=0;Et<S.length;Et++)e.bindFramebuffer(i.FRAMEBUFFER,Rt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Et,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Rt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Et,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Rt.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Rt.__webglFramebuffer);for(let Et=0;Et<S.length;Et++){if(E.resolveDepthBuffer&&(E.depthBuffer&&(et|=i.DEPTH_BUFFER_BIT),E.stencilBuffer&&E.resolveStencilBuffer&&(et|=i.STENCIL_BUFFER_BIT)),xt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Rt.__webglColorRenderbuffer[Et]);let Wt=n.get(S[Et]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Wt,0)}i.blitFramebuffer(0,0,V,$,0,0,V,$,et,i.NEAREST),c===!0&&(st.length=0,C.length=0,st.push(i.COLOR_ATTACHMENT0+Et),E.depthBuffer&&E.resolveDepthBuffer===!1&&(st.push(K),C.push(K),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,C)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,st))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),xt)for(let Et=0;Et<S.length;Et++){e.bindFramebuffer(i.FRAMEBUFFER,Rt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Et,i.RENDERBUFFER,Rt.__webglColorRenderbuffer[Et]);let Wt=n.get(S[Et]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Rt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Et,i.TEXTURE_2D,Wt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Rt.__webglMultisampledFramebuffer)}else if(E.depthBuffer&&E.resolveDepthBuffer===!1&&c){let S=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[S])}}}function ot(E){return Math.min(s.maxSamples,E.samples)}function At(E){let S=n.get(E);return E.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function dt(E){let S=o.render.frame;h.get(E)!==S&&(h.set(E,S),E.update())}function Ot(E,S){let V=E.colorSpace,$=E.format,et=E.type;return E.isCompressedTexture===!0||E.isVideoTexture===!0||V!==hs&&V!==Yn&&(Qt.getTransfer(V)===ae?($!==cn||et!==Pn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",V)),S}function Tt(E){return typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement?(l.width=E.naturalWidth||E.width,l.height=E.naturalHeight||E.height):typeof VideoFrame<"u"&&E instanceof VideoFrame?(l.width=E.displayWidth,l.height=E.displayHeight):(l.width=E.width,l.height=E.height),l}this.allocateTextureUnit=z,this.resetTextureUnits=k,this.setTexture2D=G,this.setTexture2DArray=H,this.setTexture3D=it,this.setTextureCube=q,this.rebindTextures=Lt,this.setupRenderTarget=Yt,this.updateRenderTargetMipmap=tt,this.updateMultisampleRenderTarget=_t,this.setupDepthRenderbuffer=Pt,this.setupFrameBufferTexture=lt,this.useMultisampledRTT=At}function bf(i,t){function e(n,s=Yn){let r,o=Qt.getTransfer(s);if(n===Pn)return i.UNSIGNED_BYTE;if(n===J1)return i.UNSIGNED_SHORT_4_4_4_4;if(n===$1)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Hc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===kc)return i.BYTE;if(n===Vc)return i.SHORT;if(n===Ns)return i.UNSIGNED_SHORT;if(n===Z1)return i.INT;if(n===vi)return i.UNSIGNED_INT;if(n===pn)return i.FLOAT;if(n===$s)return i.HALF_FLOAT;if(n===Gc)return i.ALPHA;if(n===Wc)return i.RGB;if(n===cn)return i.RGBA;if(n===Xc)return i.LUMINANCE;if(n===qc)return i.LUMINANCE_ALPHA;if(n===$i)return i.DEPTH_COMPONENT;if(n===ss)return i.DEPTH_STENCIL;if(n===K1)return i.RED;if(n===Q1)return i.RED_INTEGER;if(n===Yc)return i.RG;if(n===j1)return i.RG_INTEGER;if(n===t2)return i.RGBA_INTEGER;if(n===Fr||n===Or||n===Br||n===zr)if(o===ae)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Fr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Or)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Br)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===zr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Fr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Or)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Br)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===zr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ra||n===Ia||n===Pa||n===La)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Ra)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ia)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Pa)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===La)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Da||n===Ua||n===Na)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Da||n===Ua)return o===ae?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Na)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Fa||n===Oa||n===Ba||n===za||n===ka||n===Va||n===Ha||n===Ga||n===Wa||n===Xa||n===qa||n===Ya||n===Za||n===Ja)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Fa)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Oa)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ba)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===za)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===ka)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Va)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ha)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Ga)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Wa)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Xa)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===qa)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Ya)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Za)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Ja)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===kr||n===$a||n===Ka)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===kr)return o===ae?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===$a)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Ka)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Zc||n===Qa||n===ja||n===t1)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===kr)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Qa)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ja)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===t1)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===is?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}function Cf(i,t){function e(m,d){m.matrixAutoUpdate===!0&&m.updateMatrix(),d.value.copy(m.matrix)}function n(m,d){d.color.getRGB(m.fogColor.value,jc(i)),d.isFog?(m.fogNear.value=d.near,m.fogFar.value=d.far):d.isFogExp2&&(m.fogDensity.value=d.density)}function s(m,d,M,v,x){d.isMeshBasicMaterial||d.isMeshLambertMaterial?r(m,d):d.isMeshToonMaterial?(r(m,d),u(m,d)):d.isMeshPhongMaterial?(r(m,d),h(m,d)):d.isMeshStandardMaterial?(r(m,d),f(m,d),d.isMeshPhysicalMaterial&&p(m,d,x)):d.isMeshMatcapMaterial?(r(m,d),g(m,d)):d.isMeshDepthMaterial?r(m,d):d.isMeshDistanceMaterial?(r(m,d),_(m,d)):d.isMeshNormalMaterial?r(m,d):d.isLineBasicMaterial?(o(m,d),d.isLineDashedMaterial&&a(m,d)):d.isPointsMaterial?c(m,d,M,v):d.isSpriteMaterial?l(m,d):d.isShadowMaterial?(m.color.value.copy(d.color),m.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function r(m,d){m.opacity.value=d.opacity,d.color&&m.diffuse.value.copy(d.color),d.emissive&&m.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(m.map.value=d.map,e(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,e(d.alphaMap,m.alphaMapTransform)),d.bumpMap&&(m.bumpMap.value=d.bumpMap,e(d.bumpMap,m.bumpMapTransform),m.bumpScale.value=d.bumpScale,d.side===Ne&&(m.bumpScale.value*=-1)),d.normalMap&&(m.normalMap.value=d.normalMap,e(d.normalMap,m.normalMapTransform),m.normalScale.value.copy(d.normalScale),d.side===Ne&&m.normalScale.value.negate()),d.displacementMap&&(m.displacementMap.value=d.displacementMap,e(d.displacementMap,m.displacementMapTransform),m.displacementScale.value=d.displacementScale,m.displacementBias.value=d.displacementBias),d.emissiveMap&&(m.emissiveMap.value=d.emissiveMap,e(d.emissiveMap,m.emissiveMapTransform)),d.specularMap&&(m.specularMap.value=d.specularMap,e(d.specularMap,m.specularMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest);let M=t.get(d),v=M.envMap,x=M.envMapRotation;v&&(m.envMap.value=v,di.copy(x),di.x*=-1,di.y*=-1,di.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(di.y*=-1,di.z*=-1),m.envMapRotation.value.setFromMatrix4(Af.makeRotationFromEuler(di)),m.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=d.reflectivity,m.ior.value=d.ior,m.refractionRatio.value=d.refractionRatio),d.lightMap&&(m.lightMap.value=d.lightMap,m.lightMapIntensity.value=d.lightMapIntensity,e(d.lightMap,m.lightMapTransform)),d.aoMap&&(m.aoMap.value=d.aoMap,m.aoMapIntensity.value=d.aoMapIntensity,e(d.aoMap,m.aoMapTransform))}function o(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,d.map&&(m.map.value=d.map,e(d.map,m.mapTransform))}function a(m,d){m.dashSize.value=d.dashSize,m.totalSize.value=d.dashSize+d.gapSize,m.scale.value=d.scale}function c(m,d,M,v){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.size.value=d.size*M,m.scale.value=v*.5,d.map&&(m.map.value=d.map,e(d.map,m.uvTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,e(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function l(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.rotation.value=d.rotation,d.map&&(m.map.value=d.map,e(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,e(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function h(m,d){m.specular.value.copy(d.specular),m.shininess.value=Math.max(d.shininess,1e-4)}function u(m,d){d.gradientMap&&(m.gradientMap.value=d.gradientMap)}function f(m,d){m.metalness.value=d.metalness,d.metalnessMap&&(m.metalnessMap.value=d.metalnessMap,e(d.metalnessMap,m.metalnessMapTransform)),m.roughness.value=d.roughness,d.roughnessMap&&(m.roughnessMap.value=d.roughnessMap,e(d.roughnessMap,m.roughnessMapTransform)),d.envMap&&(m.envMapIntensity.value=d.envMapIntensity)}function p(m,d,M){m.ior.value=d.ior,d.sheen>0&&(m.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),m.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(m.sheenColorMap.value=d.sheenColorMap,e(d.sheenColorMap,m.sheenColorMapTransform)),d.sheenRoughnessMap&&(m.sheenRoughnessMap.value=d.sheenRoughnessMap,e(d.sheenRoughnessMap,m.sheenRoughnessMapTransform))),d.clearcoat>0&&(m.clearcoat.value=d.clearcoat,m.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(m.clearcoatMap.value=d.clearcoatMap,e(d.clearcoatMap,m.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,e(d.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(m.clearcoatNormalMap.value=d.clearcoatNormalMap,e(d.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===Ne&&m.clearcoatNormalScale.value.negate())),d.dispersion>0&&(m.dispersion.value=d.dispersion),d.iridescence>0&&(m.iridescence.value=d.iridescence,m.iridescenceIOR.value=d.iridescenceIOR,m.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(m.iridescenceMap.value=d.iridescenceMap,e(d.iridescenceMap,m.iridescenceMapTransform)),d.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=d.iridescenceThicknessMap,e(d.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),d.transmission>0&&(m.transmission.value=d.transmission,m.transmissionSamplerMap.value=M.texture,m.transmissionSamplerSize.value.set(M.width,M.height),d.transmissionMap&&(m.transmissionMap.value=d.transmissionMap,e(d.transmissionMap,m.transmissionMapTransform)),m.thickness.value=d.thickness,d.thicknessMap&&(m.thicknessMap.value=d.thicknessMap,e(d.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=d.attenuationDistance,m.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(m.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(m.anisotropyMap.value=d.anisotropyMap,e(d.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=d.specularIntensity,m.specularColor.value.copy(d.specularColor),d.specularColorMap&&(m.specularColorMap.value=d.specularColorMap,e(d.specularColorMap,m.specularColorMapTransform)),d.specularIntensityMap&&(m.specularIntensityMap.value=d.specularIntensityMap,e(d.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,d){d.matcap&&(m.matcap.value=d.matcap)}function _(m,d){let M=t.get(d).light;m.referencePosition.value.setFromMatrixPosition(M.matrixWorld),m.nearDistance.value=M.shadow.camera.near,m.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Rf(i,t,e,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(M,v){let x=v.program;n.uniformBlockBinding(M,x)}function l(M,v){let x=s[M.id];x===void 0&&(g(M),x=h(M),s[M.id]=x,M.addEventListener("dispose",m));let A=v.program;n.updateUBOMapping(M,A);let T=t.render.frame;r[M.id]!==T&&(f(M),r[M.id]=T)}function h(M){let v=u();M.__bindingPointIndex=v;let x=i.createBuffer(),A=M.__size,T=M.usage;return i.bindBuffer(i.UNIFORM_BUFFER,x),i.bufferData(i.UNIFORM_BUFFER,A,T),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,v,x),x}function u(){for(let M=0;M<a;M++)if(o.indexOf(M)===-1)return o.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(M){let v=s[M.id],x=M.uniforms,A=M.__cache;i.bindBuffer(i.UNIFORM_BUFFER,v);for(let T=0,R=x.length;T<R;T++){let P=Array.isArray(x[T])?x[T]:[x[T]];for(let b=0,y=P.length;b<y;b++){let L=P[b];if(p(L,T,b,A)===!0){let k=L.__offset,z=Array.isArray(L.value)?L.value:[L.value],N=0;for(let G=0;G<z.length;G++){let H=z[G],it=_(H);typeof H=="number"||typeof H=="boolean"?(L.__data[0]=H,i.bufferSubData(i.UNIFORM_BUFFER,k+N,L.__data)):H.isMatrix3?(L.__data[0]=H.elements[0],L.__data[1]=H.elements[1],L.__data[2]=H.elements[2],L.__data[3]=0,L.__data[4]=H.elements[3],L.__data[5]=H.elements[4],L.__data[6]=H.elements[5],L.__data[7]=0,L.__data[8]=H.elements[6],L.__data[9]=H.elements[7],L.__data[10]=H.elements[8],L.__data[11]=0):(H.toArray(L.__data,N),N+=it.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,k,L.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function p(M,v,x,A){let T=M.value,R=v+"_"+x;if(A[R]===void 0)return typeof T=="number"||typeof T=="boolean"?A[R]=T:A[R]=T.clone(),!0;{let P=A[R];if(typeof T=="number"||typeof T=="boolean"){if(P!==T)return A[R]=T,!0}else if(P.equals(T)===!1)return P.copy(T),!0}return!1}function g(M){let v=M.uniforms,x=0,A=16;for(let R=0,P=v.length;R<P;R++){let b=Array.isArray(v[R])?v[R]:[v[R]];for(let y=0,L=b.length;y<L;y++){let k=b[y],z=Array.isArray(k.value)?k.value:[k.value];for(let N=0,G=z.length;N<G;N++){let H=z[N],it=_(H),q=x%A,ct=q%it.boundary,ft=q+ct;x+=ct,ft!==0&&A-ft<it.storage&&(x+=A-ft),k.__data=new Float32Array(it.storage/Float32Array.BYTES_PER_ELEMENT),k.__offset=x,x+=it.storage}}}let T=x%A;return T>0&&(x+=A-T),M.__size=x,M.__cache={},this}function _(M){let v={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(v.boundary=4,v.storage=4):M.isVector2?(v.boundary=8,v.storage=8):M.isVector3||M.isColor?(v.boundary=16,v.storage=12):M.isVector4?(v.boundary=16,v.storage=16):M.isMatrix3?(v.boundary=48,v.storage=48):M.isMatrix4?(v.boundary=64,v.storage=64):M.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",M),v}function m(M){let v=M.target;v.removeEventListener("dispose",m);let x=o.indexOf(v.__bindingPointIndex);o.splice(x,1),i.deleteBuffer(s[v.id]),delete s[v.id],delete r[v.id]}function d(){for(let M in s)i.deleteBuffer(s[M]);o=[],s={},r={}}return{bind:c,update:l,dispose:d}}function br(i,t,e,n,s,r){Xi.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(bs.x=r*Xi.x-s*Xi.y,bs.y=s*Xi.x+r*Xi.y):bs.copy(Xi),i.copy(t),i.x+=bs.x,i.y+=bs.y,i.applyMatrix4(rl)}function Er(i,t,e,n,s,r){let o=i.geometry.attributes.position;if(ro.fromBufferAttribute(o,s),oo.fromBufferAttribute(o,r),e.distanceSqToSegment(ro,oo,la,bc)>n)return;la.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(la);if(!(c<t.near||c>t.far))return{distance:c,point:bc.clone().applyMatrix4(i.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:i}}function Ac(i,t,e,n,s,r,o){let a=M1.distanceSqToPoint(i);if(a<e){let c=new I;M1.closestPointToPoint(i,c),c.applyMatrix4(n);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}function i2(){let i=0,t=0,e=0,n=0;function s(r,o,a,c){i=r,t=a,e=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,h,u){let f=(o-r)/l-(a-r)/(l+h)+(a-o)/h,p=(a-o)/h-(c-o)/(h+u)+(c-a)/u;f*=h,p*=h,s(o,a,f,p)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}function Cc(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,c=i*a;return(2*e-2*n+r+o)*c+(-3*e+3*n-2*r-o)*a+r*i+e}function Pf(i,t){let e=1-i;return e*e*t}function Lf(i,t){return 2*(1-i)*i*t}function Df(i,t){return i*i*t}function Ds(i,t,e,n){return Pf(i,t)+Lf(i,e)+Df(i,n)}function Uf(i,t){let e=1-i;return e*e*e*t}function Nf(i,t){let e=1-i;return 3*e*e*i*t}function Ff(i,t){return 3*(1-i)*i*i*t}function Of(i,t){return i*i*i*t}function Us(i,t,e,n,s){return Uf(i,t)+Nf(i,e)+Ff(i,n)+Of(i,s)}function ol(i,t,e,n,s){let r,o;if(s===t4(i,t,e,n)>0)for(r=t;r<e;r+=n)o=Rc(r,i[r],i[r+1],o);else for(r=e-n;r>=t;r-=n)o=Rc(r,i[r],i[r+1],o);return o&&Ao(o,o.next)&&(Ys(o),o=o.next),o}function Mi(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Ao(e,e.next)||_e(e.prev,e,e.next)===0)){if(Ys(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Xs(i,t,e,n,s,r,o){if(!i)return;!o&&r&&Zf(i,n,s,r);let a=i,c,l;for(;i.prev!==i.next;){if(c=i.prev,l=i.next,r?kf(i,n,s,r):zf(i)){t.push(c.i/e|0),t.push(i.i/e|0),t.push(l.i/e|0),Ys(i),i=l.next,a=l.next;continue}if(i=l,i===a){o?o===1?(i=Vf(Mi(i),t,e),Xs(i,t,e,n,s,r,2)):o===2&&Hf(i,t,e,n,s,r):Xs(Mi(i),t,e,n,s,r,1);break}}}function zf(i){let t=i.prev,e=i,n=i.next;if(_e(t,e,n)>=0)return!1;let s=t.x,r=e.x,o=n.x,a=t.y,c=e.y,l=n.y,h=s<r?s<o?s:o:r<o?r:o,u=a<c?a<l?a:l:c<l?c:l,f=s>r?s>o?s:o:r>o?r:o,p=a>c?a>l?a:l:c>l?c:l,g=n.next;for(;g!==t;){if(g.x>=h&&g.x<=f&&g.y>=u&&g.y<=p&&Zi(s,a,r,c,o,l,g.x,g.y)&&_e(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function kf(i,t,e,n){let s=i.prev,r=i,o=i.next;if(_e(s,r,o)>=0)return!1;let a=s.x,c=r.x,l=o.x,h=s.y,u=r.y,f=o.y,p=a<c?a<l?a:l:c<l?c:l,g=h<u?h<f?h:f:u<f?u:f,_=a>c?a>l?a:l:c>l?c:l,m=h>u?h>f?h:f:u>f?u:f,d=P1(p,g,t,e,n),M=P1(_,m,t,e,n),v=i.prevZ,x=i.nextZ;for(;v&&v.z>=d&&x&&x.z<=M;){if(v.x>=p&&v.x<=_&&v.y>=g&&v.y<=m&&v!==s&&v!==o&&Zi(a,h,c,u,l,f,v.x,v.y)&&_e(v.prev,v,v.next)>=0||(v=v.prevZ,x.x>=p&&x.x<=_&&x.y>=g&&x.y<=m&&x!==s&&x!==o&&Zi(a,h,c,u,l,f,x.x,x.y)&&_e(x.prev,x,x.next)>=0))return!1;x=x.nextZ}for(;v&&v.z>=d;){if(v.x>=p&&v.x<=_&&v.y>=g&&v.y<=m&&v!==s&&v!==o&&Zi(a,h,c,u,l,f,v.x,v.y)&&_e(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;x&&x.z<=M;){if(x.x>=p&&x.x<=_&&x.y>=g&&x.y<=m&&x!==s&&x!==o&&Zi(a,h,c,u,l,f,x.x,x.y)&&_e(x.prev,x,x.next)>=0)return!1;x=x.nextZ}return!0}function Vf(i,t,e){let n=i;do{let s=n.prev,r=n.next.next;!Ao(s,r)&&al(s,n,n.next,r)&&qs(s,r)&&qs(r,s)&&(t.push(s.i/e|0),t.push(n.i/e|0),t.push(r.i/e|0),Ys(n),Ys(n.next),n=i=r),n=n.next}while(n!==i);return Mi(n)}function Hf(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Kf(o,a)){let c=cl(o,a);o=Mi(o,o.next),c=Mi(c,c.next),Xs(o,t,e,n,s,r,0),Xs(c,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function Gf(i,t,e,n){let s=[],r,o,a,c,l;for(r=0,o=t.length;r<o;r++)a=t[r]*n,c=r<o-1?t[r+1]*n:i.length,l=ol(i,a,c,n,!1),l===l.next&&(l.steiner=!0),s.push($f(l));for(s.sort(Wf),r=0;r<s.length;r++)e=Xf(s[r],e);return e}function Wf(i,t){return i.x-t.x}function Xf(i,t){let e=qf(i,t);if(!e)return t;let n=cl(e,i);return Mi(n,n.next),Mi(e,e.next)}function qf(i,t){let e=t,n=-1/0,s,r=i.x,o=i.y;do{if(o<=e.y&&o>=e.next.y&&e.next.y!==e.y){let f=e.x+(o-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(f<=r&&f>n&&(n=f,s=e.x<e.next.x?e:e.next,f===r))return s}e=e.next}while(e!==t);if(!s)return null;let a=s,c=s.x,l=s.y,h=1/0,u;e=s;do r>=e.x&&e.x>=c&&r!==e.x&&Zi(o<l?r:n,o,c,l,o<l?n:r,o,e.x,e.y)&&(u=Math.abs(o-e.y)/(r-e.x),qs(e,i)&&(u<h||u===h&&(e.x>s.x||e.x===s.x&&Yf(s,e)))&&(s=e,h=u)),e=e.next;while(e!==a);return s}function Yf(i,t){return _e(i.prev,i,t.prev)<0&&_e(t.next,i,i.next)<0}function Zf(i,t,e,n){let s=i;do s.z===0&&(s.z=P1(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Jf(s)}function Jf(i){let t,e,n,s,r,o,a,c,l=1;do{for(e=i,i=null,r=null,o=0;e;){for(o++,n=e,a=0,t=0;t<l&&(a++,n=n.nextZ,!!n);t++);for(c=l;a>0||c>0&&n;)a!==0&&(c===0||!n||e.z<=n.z)?(s=e,e=e.nextZ,a--):(s=n,n=n.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;e=n}r.nextZ=null,l*=2}while(o>1);return i}function P1(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function $f(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Zi(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function Kf(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!Qf(i,t)&&(qs(i,t)&&qs(t,i)&&jf(i,t)&&(_e(i.prev,i,t.prev)||_e(i,t.prev,t))||Ao(i,t)&&_e(i.prev,i,i.next)>0&&_e(t.prev,t,t.next)>0)}function _e(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Ao(i,t){return i.x===t.x&&i.y===t.y}function al(i,t,e,n){let s=Ur(_e(i,t,e)),r=Ur(_e(i,t,n)),o=Ur(_e(e,n,i)),a=Ur(_e(e,n,t));return!!(s!==r&&o!==a||s===0&&Dr(i,e,t)||r===0&&Dr(i,n,t)||o===0&&Dr(e,i,n)||a===0&&Dr(e,t,n))}function Dr(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Ur(i){return i>0?1:i<0?-1:0}function Qf(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&al(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function qs(i,t){return _e(i.prev,i,i.next)<0?_e(i,t,i.next)>=0&&_e(i,i.prev,t)>=0:_e(i,t,i.prev)<0||_e(i,i.next,t)<0}function jf(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function cl(i,t){let e=new L1(i.i,i.x,i.y),n=new L1(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Rc(i,t,e,n){let s=new L1(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Ys(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function L1(i,t,e){this.i=i,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function t4(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}function Ic(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Pc(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}function n4(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}function i4(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){let s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}function Nr(i,t,e){return!i||!e&&i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function s4(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Fc(i,t){return i.distance-t.distance}function X1(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)X1(r[o],t,e,!0)}}var Pl,v2,Ll,Oc,q1,En,$n,Ne,Ve,Zn,Ji,xi,y2,M2,Dl,pi,Ul,Nl,Fl,Ol,Bl,zl,kl,Vl,ga,_a,Hl,Gl,Wl,Xl,ql,Yl,Zl,Jl,$l,xa,va,ya,ts,Ma,Sa,ba,wa,Bc,Kl,Ql,Jn,jl,t0,e0,Y1,n0,i0,s0,zc,es,ns,Ta,Ea,wo,Aa,gi,Ca,Ye,r0,tr,fn,Uo,_i,Pn,kc,Vc,Ns,Z1,vi,pn,$s,J1,$1,is,Hc,Gc,Wc,cn,Xc,qc,$i,ss,K1,Q1,Yc,j1,t2,Fr,Or,Br,zr,Ra,Ia,Pa,La,Da,Ua,Na,Fa,Oa,Ba,za,ka,Va,Ha,Ga,Wa,Xa,qa,Ya,Za,Ja,kr,$a,Ka,Zc,Qa,ja,t1,Vr,e1,No,S2,b2,w2,o0,a0,Jc,c0,Yn,ke,hs,To,ae,Ci,T2,l0,h0,u0,$c,d0,f0,p0,m0,n1,E2,Rn,Hr,Kn,Le,A2,Ki,Fs,Ti,at,qt,Fo,C2,Qt,R2,I2,P2,L2,D2,Ri,i1,F0,Wr,O0,He,ce,s1,Ln,Xr,r1,Qn,I,Bo,U2,Dn,Mn,sn,er,Ii,Pi,Li,Vn,Hn,ai,xs,nr,ir,ci,B0,vs,ko,Un,Sn,Vo,sr,Gn,Ho,rr,Go,rs,Kt,Di,rn,z0,k0,Wn,or,Xe,N2,F2,Ge,Os,V0,O2,Ui,bn,ar,ys,H0,G0,B2,z2,k2,V2,W0,Ni,Wo,ge,on,wn,Xo,Tn,Fi,Oi,H2,qo,Yo,Zo,Jo,$o,Ko,Cn,Qc,Xn,cr,Bt,De,X0,_n,qr,Se,lr,be,Yr,Zr,Jt,q0,Qe,jo,Bi,qe,Ms,Ae,le,G2,li,hr,W2,ur,dr,fr,ta,pr,X2,mr,It,Re,J0,$0,K0,Ze,Jr,qn,q2,Y2,Ue,zi,ki,o1,$r,a1,ea,Q0,j0,An,hi,_r,Bs,ln,eh,nh,ih,sh,rh,oh,ah,ch,lh,hh,uh,dh,fh,ph,mh,gh,_h,xh,vh,yh,Mh,Sh,bh,wh,Th,Eh,Ah,Ch,Rh,Ih,Ph,Lh,Dh,Uh,Nh,Fh,Oh,Bh,zh,kh,Vh,Hh,Gh,Wh,Xh,qh,Yh,Zh,Jh,$h,Kh,Qh,jh,tu,eu,nu,iu,su,ru,ou,au,cu,lu,hu,uu,du,fu,pu,mu,gu,_u,xu,vu,yu,Mu,Su,bu,wu,Tu,Eu,Au,Cu,Ru,Iu,Pu,Lu,Du,Uu,Nu,Fu,Ou,Bu,zu,ku,Vu,Hu,Gu,Wu,Xu,qu,Yu,Zu,Ju,$u,Ku,Qu,ju,t3,e3,n3,i3,s3,r3,o3,a3,c3,l3,h3,u3,d3,f3,p3,m3,g3,_3,x3,v3,y3,M3,S3,b3,w3,T3,E3,A3,C3,R3,I3,P3,L3,D3,Zt,vt,dn,xr,ui,U3,Kr,Yi,Z2,mi,na,J2,ia,sa,ra,oa,fi,Vi,$2,Qr,jr,el,tc,nl,il,sl,ec,nc,ic,sc,rc,c1,l1,h1,aa,ji,Od,Bd,cc,yr,Yd,Zd,$d,rf,d1,f1,df,p1,m1,gf,_f,vf,g1,ve,wf,Ls,Tf,Ef,_1,x1,di,Af,to,eo,no,io,Fe,zs,ks,Hi,Ss,Gi,Wi,Xi,bs,rl,Mr,ws,Sr,xc,ca,vc,so,v1,Vs,qi,yc,wr,Mc,If,Ts,Es,Nn,Hs,ro,oo,Sc,As,Tr,la,bc,y1,wc,Tc,ao,yi,Ec,M1,Ar,Cr,as,cs,je,Gs,S1,Rr,ha,ua,da,b1,co,w1,lo,T1,ho,E1,uo,A1,C1,Ws,R1,fo,tn,po,I1,Ir,Pr,fa,Lr,mo,jn,Bf,gn,go,e4,ti,_o,ei,Zs,Si,ls,D1,U1,N1,hn,bi,F1,O1,B1,xo,wi,z1,k1,r4,V1,Js,vo,pa,Lc,Dc,yo,Uc,Cs,ma,H1,Mo,G1,So,s2,o4,r2,a4,c4,l4,h4,u4,d4,f4,W1,me,A4,Nc,bo,ds=kn(()=>{Pl=0,v2=1,Ll=2,Oc=1,q1=2,En=3,$n=0,Ne=1,Ve=2,Zn=0,Ji=1,xi=2,y2=3,M2=4,Dl=5,pi=100,Ul=101,Nl=102,Fl=103,Ol=104,Bl=200,zl=201,kl=202,Vl=203,ga=204,_a=205,Hl=206,Gl=207,Wl=208,Xl=209,ql=210,Yl=211,Zl=212,Jl=213,$l=214,xa=0,va=1,ya=2,ts=3,Ma=4,Sa=5,ba=6,wa=7,Bc=0,Kl=1,Ql=2,Jn=0,jl=1,t0=2,e0=3,Y1=4,n0=5,i0=6,s0=7,zc=300,es=301,ns=302,Ta=303,Ea=304,wo=306,Aa=1e3,gi=1001,Ca=1002,Ye=1003,r0=1004,tr=1005,fn=1006,Uo=1007,_i=1008,Pn=1009,kc=1010,Vc=1011,Ns=1012,Z1=1013,vi=1014,pn=1015,$s=1016,J1=1017,$1=1018,is=1020,Hc=35902,Gc=1021,Wc=1022,cn=1023,Xc=1024,qc=1025,$i=1026,ss=1027,K1=1028,Q1=1029,Yc=1030,j1=1031,t2=1033,Fr=33776,Or=33777,Br=33778,zr=33779,Ra=35840,Ia=35841,Pa=35842,La=35843,Da=36196,Ua=37492,Na=37496,Fa=37808,Oa=37809,Ba=37810,za=37811,ka=37812,Va=37813,Ha=37814,Ga=37815,Wa=37816,Xa=37817,qa=37818,Ya=37819,Za=37820,Ja=37821,kr=36492,$a=36494,Ka=36495,Zc=36283,Qa=36284,ja=36285,t1=36286,Vr=2300,e1=2301,No=2302,S2=2400,b2=2401,w2=2402,o0=3200,a0=3201,Jc=0,c0=1,Yn="",ke="srgb",hs="srgb-linear",To="linear",ae="srgb",Ci=7680,T2=519,l0=512,h0=513,u0=514,$c=515,d0=516,f0=517,p0=518,m0=519,n1=35044,E2="300 es",Rn=2e3,Hr=2001,Kn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},Le=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],A2=1234567,Ki=Math.PI/180,Fs=180/Math.PI;Ti={DEG2RAD:Ki,RAD2DEG:Fs,generateUUID:mn,clamp:Ce,euclideanModulo:e2,mapLinear:g0,inverseLerp:_0,lerp:Ps,damp:x0,pingpong:v0,smoothstep:y0,smootherstep:M0,randInt:S0,randFloat:b0,randFloatSpread:w0,seededRandom:T0,degToRad:E0,radToDeg:A0,isPowerOfTwo:C0,ceilPowerOfTwo:R0,floorPowerOfTwo:I0,setQuaternionFromProperEuler:P0,normalize:oe,denormalize:an},at=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Ce(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},qt=class i{constructor(t,e,n,s,r,o,a,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l)}set(t,e,n,s,r,o,a,c,l){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],u=n[7],f=n[2],p=n[5],g=n[8],_=s[0],m=s[3],d=s[6],M=s[1],v=s[4],x=s[7],A=s[2],T=s[5],R=s[8];return r[0]=o*_+a*M+c*A,r[3]=o*m+a*v+c*T,r[6]=o*d+a*x+c*R,r[1]=l*_+h*M+u*A,r[4]=l*m+h*v+u*T,r[7]=l*d+h*x+u*R,r[2]=f*_+p*M+g*A,r[5]=f*m+p*v+g*T,r[8]=f*d+p*x+g*R,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8];return e*o*h-e*a*l-n*r*h+n*a*c+s*r*l-s*o*c}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=h*o-a*l,f=a*c-h*r,p=l*r-o*c,g=e*u+n*f+s*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/g;return t[0]=u*_,t[1]=(s*l-h*n)*_,t[2]=(a*n-s*o)*_,t[3]=f*_,t[4]=(h*e-s*c)*_,t[5]=(s*r-a*e)*_,t[6]=p*_,t[7]=(n*c-l*e)*_,t[8]=(o*e-n*r)*_,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+t,-s*l,s*c,-s*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Fo.makeScale(t,e)),this}rotate(t){return this.premultiply(Fo.makeRotation(-t)),this}translate(t,e){return this.premultiply(Fo.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Fo=new qt;C2={};Qt={enabled:!0,workingColorSpace:hs,spaces:{},convert:function(i,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===ae&&(i.r=In(i.r),i.g=In(i.g),i.b=In(i.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(i.applyMatrix3(this.spaces[t].toXYZ),i.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===ae&&(i.r=Qi(i.r),i.g=Qi(i.g),i.b=Qi(i.b))),i},fromWorkingColorSpace:function(i,t){return this.convert(i,this.workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Yn?To:this.spaces[i].transfer},getLuminanceCoefficients:function(i,t=this.workingColorSpace){return i.fromArray(this.spaces[t].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,t,e){return i.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};R2=[.64,.33,.3,.6,.15,.06],I2=[.2126,.7152,.0722],P2=[.3127,.329],L2=new qt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),D2=new qt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Qt.define({[hs]:{primaries:R2,whitePoint:P2,transfer:To,toXYZ:L2,fromXYZ:D2,luminanceCoefficients:I2,workingColorSpaceConfig:{unpackColorSpace:ke},outputColorSpaceConfig:{drawingBufferColorSpace:ke}},[ke]:{primaries:R2,whitePoint:P2,transfer:ae,toXYZ:L2,fromXYZ:D2,luminanceCoefficients:I2,outputColorSpaceConfig:{drawingBufferColorSpace:ke}}});i1=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Ri===void 0&&(Ri=Gr("canvas")),Ri.width=t.width,Ri.height=t.height;let n=Ri.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=Ri}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Gr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=In(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(In(e[n]/255)*255):e[n]=In(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},F0=0,Wr=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:F0++}),this.uuid=mn(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Oo(s[o].image)):r.push(Oo(s[o]))}else r=Oo(s);n.url=r}return e||(t.images[this.uuid]=n),n}};O0=0,He=class i extends Kn{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=gi,s=gi,r=fn,o=_i,a=cn,c=Pn,l=i.DEFAULT_ANISOTROPY,h=Yn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:O0++}),this.uuid=mn(),this.name="",this.source=new Wr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new at(0,0),this.repeat=new at(1,1),this.center=new at(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new qt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==zc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Aa:t.x=t.x-Math.floor(t.x);break;case gi:t.x=t.x<0?0:1;break;case Ca:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Aa:t.y=t.y-Math.floor(t.y);break;case gi:t.y=t.y<0?0:1;break;case Ca:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};He.DEFAULT_IMAGE=null;He.DEFAULT_MAPPING=zc;He.DEFAULT_ANISOTROPY=1;ce=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,c=t.elements,l=c[0],h=c[4],u=c[8],f=c[1],p=c[5],g=c[9],_=c[2],m=c[6],d=c[10];if(Math.abs(h-f)<.01&&Math.abs(u-_)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+_)<.1&&Math.abs(g+m)<.1&&Math.abs(l+p+d-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let v=(l+1)/2,x=(p+1)/2,A=(d+1)/2,T=(h+f)/4,R=(u+_)/4,P=(g+m)/4;return v>x&&v>A?v<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(v),s=T/n,r=R/n):x>A?x<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(x),n=T/s,r=P/s):A<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),n=R/r,s=P/r),this.set(n,s,r,e),this}let M=Math.sqrt((m-g)*(m-g)+(u-_)*(u-_)+(f-h)*(f-h));return Math.abs(M)<.001&&(M=1),this.x=(m-g)/M,this.y=(u-_)/M,this.z=(f-h)/M,this.w=Math.acos((l+p+d-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},s1=class extends Kn{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new ce(0,0,t,e),this.scissorTest=!1,this.viewport=new ce(0,0,t,e);let s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:fn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new He(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new Wr(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ln=class extends s1{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Xr=class extends He{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ye,this.minFilter=Ye,this.wrapR=gi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}},r1=class extends He{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ye,this.minFilter=Ye,this.wrapR=gi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Qn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let c=n[s+0],l=n[s+1],h=n[s+2],u=n[s+3],f=r[o+0],p=r[o+1],g=r[o+2],_=r[o+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=f,t[e+1]=p,t[e+2]=g,t[e+3]=_;return}if(u!==_||c!==f||l!==p||h!==g){let m=1-a,d=c*f+l*p+h*g+u*_,M=d>=0?1:-1,v=1-d*d;if(v>Number.EPSILON){let A=Math.sqrt(v),T=Math.atan2(A,d*M);m=Math.sin(m*T)/A,a=Math.sin(a*T)/A}let x=a*M;if(c=c*m+f*x,l=l*m+p*x,h=h*m+g*x,u=u*m+_*x,m===1-a){let A=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=A,l*=A,h*=A,u*=A}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],c=n[s+1],l=n[s+2],h=n[s+3],u=r[o],f=r[o+1],p=r[o+2],g=r[o+3];return t[e]=a*g+h*u+c*p-l*f,t[e+1]=c*g+h*f+l*u-a*p,t[e+2]=l*g+h*p+a*f-c*u,t[e+3]=h*g-a*u-c*f-l*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(s/2),u=a(r/2),f=c(n/2),p=c(s/2),g=c(r/2);switch(o){case"XYZ":this._x=f*h*u+l*p*g,this._y=l*p*u-f*h*g,this._z=l*h*g+f*p*u,this._w=l*h*u-f*p*g;break;case"YXZ":this._x=f*h*u+l*p*g,this._y=l*p*u-f*h*g,this._z=l*h*g-f*p*u,this._w=l*h*u+f*p*g;break;case"ZXY":this._x=f*h*u-l*p*g,this._y=l*p*u+f*h*g,this._z=l*h*g+f*p*u,this._w=l*h*u-f*p*g;break;case"ZYX":this._x=f*h*u-l*p*g,this._y=l*p*u+f*h*g,this._z=l*h*g-f*p*u,this._w=l*h*u+f*p*g;break;case"YZX":this._x=f*h*u+l*p*g,this._y=l*p*u+f*h*g,this._z=l*h*g-f*p*u,this._w=l*h*u-f*p*g;break;case"XZY":this._x=f*h*u-l*p*g,this._y=l*p*u-f*h*g,this._z=l*h*g+f*p*u,this._w=l*h*u+f*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],h=e[6],u=e[10],f=n+a+u;if(f>0){let p=.5/Math.sqrt(f+1);this._w=.25/p,this._x=(h-c)*p,this._y=(r-l)*p,this._z=(o-s)*p}else if(n>a&&n>u){let p=2*Math.sqrt(1+n-a-u);this._w=(h-c)/p,this._x=.25*p,this._y=(s+o)/p,this._z=(r+l)/p}else if(a>u){let p=2*Math.sqrt(1+a-n-u);this._w=(r-l)/p,this._x=(s+o)/p,this._y=.25*p,this._z=(c+h)/p}else{let p=2*Math.sqrt(1+u-n-a);this._w=(o-s)/p,this._x=(r+l)/p,this._y=(c+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ce(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+o*a+s*l-r*c,this._y=s*h+o*c+r*a-n*l,this._z=r*h+o*l+n*c-s*a,this._w=o*h-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let p=1-e;return this._w=p*o+e*this._w,this._x=p*n+e*this._x,this._y=p*s+e*this._y,this._z=p*r+e*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,a),u=Math.sin((1-e)*h)/l,f=Math.sin(e*h)/l;return this._w=o*u+this._w*f,this._x=n*u+this._x*f,this._y=s*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},I=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(U2.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(U2.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*s-a*n),h=2*(a*e-r*s),u=2*(r*n-o*e);return this.x=e+c*l+o*u-a*h,this.y=n+c*h+a*l-r*u,this.z=s+c*u+r*h-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Bo.copy(this).projectOnVector(t),this.sub(Bo)}reflect(t){return this.sub(Bo.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Ce(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Bo=new I,U2=new Qn,Dn=class{constructor(t=new I(1/0,1/0,1/0),e=new I(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(sn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(sn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=sn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,sn):sn.fromBufferAttribute(r,o),sn.applyMatrix4(t.matrixWorld),this.expandByPoint(sn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),er.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),er.copy(n.boundingBox)),er.applyMatrix4(t.matrixWorld),this.union(er)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,sn),sn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(xs),nr.subVectors(this.max,xs),Ii.subVectors(t.a,xs),Pi.subVectors(t.b,xs),Li.subVectors(t.c,xs),Vn.subVectors(Pi,Ii),Hn.subVectors(Li,Pi),ai.subVectors(Ii,Li);let e=[0,-Vn.z,Vn.y,0,-Hn.z,Hn.y,0,-ai.z,ai.y,Vn.z,0,-Vn.x,Hn.z,0,-Hn.x,ai.z,0,-ai.x,-Vn.y,Vn.x,0,-Hn.y,Hn.x,0,-ai.y,ai.x,0];return!zo(e,Ii,Pi,Li,nr)||(e=[1,0,0,0,1,0,0,0,1],!zo(e,Ii,Pi,Li,nr))?!1:(ir.crossVectors(Vn,Hn),e=[ir.x,ir.y,ir.z],zo(e,Ii,Pi,Li,nr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,sn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(sn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Mn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Mn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Mn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Mn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Mn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Mn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Mn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Mn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Mn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},Mn=[new I,new I,new I,new I,new I,new I,new I,new I],sn=new I,er=new Dn,Ii=new I,Pi=new I,Li=new I,Vn=new I,Hn=new I,ai=new I,xs=new I,nr=new I,ir=new I,ci=new I;B0=new Dn,vs=new I,ko=new I,Un=class{constructor(t=new I,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):B0.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;vs.subVectors(t,this.center);let e=vs.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(vs,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(ko.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(vs.copy(t.center).add(ko)),this.expandByPoint(vs.copy(t.center).sub(ko))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},Sn=new I,Vo=new I,sr=new I,Gn=new I,Ho=new I,rr=new I,Go=new I,rs=class{constructor(t=new I,e=new I(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Sn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Sn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Sn.copy(this.origin).addScaledVector(this.direction,e),Sn.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Vo.copy(t).add(e).multiplyScalar(.5),sr.copy(e).sub(t).normalize(),Gn.copy(this.origin).sub(Vo);let r=t.distanceTo(e)*.5,o=-this.direction.dot(sr),a=Gn.dot(this.direction),c=-Gn.dot(sr),l=Gn.lengthSq(),h=Math.abs(1-o*o),u,f,p,g;if(h>0)if(u=o*c-a,f=o*a-c,g=r*h,u>=0)if(f>=-g)if(f<=g){let _=1/h;u*=_,f*=_,p=u*(u+o*f+2*a)+f*(o*u+f+2*c)+l}else f=r,u=Math.max(0,-(o*f+a)),p=-u*u+f*(f+2*c)+l;else f=-r,u=Math.max(0,-(o*f+a)),p=-u*u+f*(f+2*c)+l;else f<=-g?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-c),r),p=-u*u+f*(f+2*c)+l):f<=g?(u=0,f=Math.min(Math.max(-r,-c),r),p=f*(f+2*c)+l):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-c),r),p=-u*u+f*(f+2*c)+l);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),p=-u*u+f*(f+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Vo).addScaledVector(sr,f),p}intersectSphere(t,e){Sn.subVectors(t.center,this.origin);let n=Sn.dot(this.direction),s=Sn.dot(Sn)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return l>=0?(n=(t.min.x-f.x)*l,s=(t.max.x-f.x)*l):(n=(t.max.x-f.x)*l,s=(t.min.x-f.x)*l),h>=0?(r=(t.min.y-f.y)*h,o=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,o=(t.min.y-f.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-f.z)*u,c=(t.max.z-f.z)*u):(a=(t.max.z-f.z)*u,c=(t.min.z-f.z)*u),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Sn)!==null}intersectTriangle(t,e,n,s,r){Ho.subVectors(e,t),rr.subVectors(n,t),Go.crossVectors(Ho,rr);let o=this.direction.dot(Go),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Gn.subVectors(this.origin,t);let c=a*this.direction.dot(rr.crossVectors(Gn,rr));if(c<0)return null;let l=a*this.direction.dot(Ho.cross(Gn));if(l<0||c+l>o)return null;let h=-a*Gn.dot(Go);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Kt=class i{constructor(t,e,n,s,r,o,a,c,l,h,u,f,p,g,_,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l,h,u,f,p,g,_,m)}set(t,e,n,s,r,o,a,c,l,h,u,f,p,g,_,m){let d=this.elements;return d[0]=t,d[4]=e,d[8]=n,d[12]=s,d[1]=r,d[5]=o,d[9]=a,d[13]=c,d[2]=l,d[6]=h,d[10]=u,d[14]=f,d[3]=p,d[7]=g,d[11]=_,d[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/Di.setFromMatrixColumn(t,0).length(),r=1/Di.setFromMatrixColumn(t,1).length(),o=1/Di.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let f=o*h,p=o*u,g=a*h,_=a*u;e[0]=c*h,e[4]=-c*u,e[8]=l,e[1]=p+g*l,e[5]=f-_*l,e[9]=-a*c,e[2]=_-f*l,e[6]=g+p*l,e[10]=o*c}else if(t.order==="YXZ"){let f=c*h,p=c*u,g=l*h,_=l*u;e[0]=f+_*a,e[4]=g*a-p,e[8]=o*l,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=p*a-g,e[6]=_+f*a,e[10]=o*c}else if(t.order==="ZXY"){let f=c*h,p=c*u,g=l*h,_=l*u;e[0]=f-_*a,e[4]=-o*u,e[8]=g+p*a,e[1]=p+g*a,e[5]=o*h,e[9]=_-f*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){let f=o*h,p=o*u,g=a*h,_=a*u;e[0]=c*h,e[4]=g*l-p,e[8]=f*l+_,e[1]=c*u,e[5]=_*l+f,e[9]=p*l-g,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){let f=o*c,p=o*l,g=a*c,_=a*l;e[0]=c*h,e[4]=_-f*u,e[8]=g*u+p,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-l*h,e[6]=p*u+g,e[10]=f-_*u}else if(t.order==="XZY"){let f=o*c,p=o*l,g=a*c,_=a*l;e[0]=c*h,e[4]=-u,e[8]=l*h,e[1]=f*u+_,e[5]=o*h,e[9]=p*u-g,e[2]=g*u-p,e[6]=a*h,e[10]=_*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(z0,t,k0)}lookAt(t,e,n){let s=this.elements;return Xe.subVectors(t,e),Xe.lengthSq()===0&&(Xe.z=1),Xe.normalize(),Wn.crossVectors(n,Xe),Wn.lengthSq()===0&&(Math.abs(n.z)===1?Xe.x+=1e-4:Xe.z+=1e-4,Xe.normalize(),Wn.crossVectors(n,Xe)),Wn.normalize(),or.crossVectors(Xe,Wn),s[0]=Wn.x,s[4]=or.x,s[8]=Xe.x,s[1]=Wn.y,s[5]=or.y,s[9]=Xe.y,s[2]=Wn.z,s[6]=or.z,s[10]=Xe.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],u=n[5],f=n[9],p=n[13],g=n[2],_=n[6],m=n[10],d=n[14],M=n[3],v=n[7],x=n[11],A=n[15],T=s[0],R=s[4],P=s[8],b=s[12],y=s[1],L=s[5],k=s[9],z=s[13],N=s[2],G=s[6],H=s[10],it=s[14],q=s[3],ct=s[7],ft=s[11],Y=s[15];return r[0]=o*T+a*y+c*N+l*q,r[4]=o*R+a*L+c*G+l*ct,r[8]=o*P+a*k+c*H+l*ft,r[12]=o*b+a*z+c*it+l*Y,r[1]=h*T+u*y+f*N+p*q,r[5]=h*R+u*L+f*G+p*ct,r[9]=h*P+u*k+f*H+p*ft,r[13]=h*b+u*z+f*it+p*Y,r[2]=g*T+_*y+m*N+d*q,r[6]=g*R+_*L+m*G+d*ct,r[10]=g*P+_*k+m*H+d*ft,r[14]=g*b+_*z+m*it+d*Y,r[3]=M*T+v*y+x*N+A*q,r[7]=M*R+v*L+x*G+A*ct,r[11]=M*P+v*k+x*H+A*ft,r[15]=M*b+v*z+x*it+A*Y,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],h=t[2],u=t[6],f=t[10],p=t[14],g=t[3],_=t[7],m=t[11],d=t[15];return g*(+r*c*u-s*l*u-r*a*f+n*l*f+s*a*p-n*c*p)+_*(+e*c*p-e*l*f+r*o*f-s*o*p+s*l*h-r*c*h)+m*(+e*l*u-e*a*p-r*o*u+n*o*p+r*a*h-n*l*h)+d*(-s*a*h-e*c*u+e*a*f+s*o*u-n*o*f+n*c*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=t[9],f=t[10],p=t[11],g=t[12],_=t[13],m=t[14],d=t[15],M=u*m*l-_*f*l+_*c*p-a*m*p-u*c*d+a*f*d,v=g*f*l-h*m*l-g*c*p+o*m*p+h*c*d-o*f*d,x=h*_*l-g*u*l+g*a*p-o*_*p-h*a*d+o*u*d,A=g*u*c-h*_*c-g*a*f+o*_*f+h*a*m-o*u*m,T=e*M+n*v+s*x+r*A;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let R=1/T;return t[0]=M*R,t[1]=(_*f*r-u*m*r-_*s*p+n*m*p+u*s*d-n*f*d)*R,t[2]=(a*m*r-_*c*r+_*s*l-n*m*l-a*s*d+n*c*d)*R,t[3]=(u*c*r-a*f*r-u*s*l+n*f*l+a*s*p-n*c*p)*R,t[4]=v*R,t[5]=(h*m*r-g*f*r+g*s*p-e*m*p-h*s*d+e*f*d)*R,t[6]=(g*c*r-o*m*r-g*s*l+e*m*l+o*s*d-e*c*d)*R,t[7]=(o*f*r-h*c*r+h*s*l-e*f*l-o*s*p+e*c*p)*R,t[8]=x*R,t[9]=(g*u*r-h*_*r-g*n*p+e*_*p+h*n*d-e*u*d)*R,t[10]=(o*_*r-g*a*r+g*n*l-e*_*l-o*n*d+e*a*d)*R,t[11]=(h*a*r-o*u*r-h*n*l+e*u*l+o*n*p-e*a*p)*R,t[12]=A*R,t[13]=(h*_*s-g*u*s+g*n*f-e*_*f-h*n*m+e*u*m)*R,t[14]=(g*a*s-o*_*s-g*n*c+e*_*c+o*n*m-e*a*m)*R,t[15]=(o*u*s-h*a*s+h*n*c-e*u*c-o*n*f+e*a*f)*R,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,c=t.z,l=r*o,h=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+n,h*c-s*o,0,l*c-s*a,h*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,h=o+o,u=a+a,f=r*l,p=r*h,g=r*u,_=o*h,m=o*u,d=a*u,M=c*l,v=c*h,x=c*u,A=n.x,T=n.y,R=n.z;return s[0]=(1-(_+d))*A,s[1]=(p+x)*A,s[2]=(g-v)*A,s[3]=0,s[4]=(p-x)*T,s[5]=(1-(f+d))*T,s[6]=(m+M)*T,s[7]=0,s[8]=(g+v)*R,s[9]=(m-M)*R,s[10]=(1-(f+_))*R,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=Di.set(s[0],s[1],s[2]).length(),o=Di.set(s[4],s[5],s[6]).length(),a=Di.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],rn.copy(this);let l=1/r,h=1/o,u=1/a;return rn.elements[0]*=l,rn.elements[1]*=l,rn.elements[2]*=l,rn.elements[4]*=h,rn.elements[5]*=h,rn.elements[6]*=h,rn.elements[8]*=u,rn.elements[9]*=u,rn.elements[10]*=u,e.setFromRotationMatrix(rn),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=Rn){let c=this.elements,l=2*r/(e-t),h=2*r/(n-s),u=(e+t)/(e-t),f=(n+s)/(n-s),p,g;if(a===Rn)p=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===Hr)p=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=h,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=Rn){let c=this.elements,l=1/(e-t),h=1/(n-s),u=1/(o-r),f=(e+t)*l,p=(n+s)*h,g,_;if(a===Rn)g=(o+r)*u,_=-2*u;else if(a===Hr)g=r*u,_=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-f,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-p,c[2]=0,c[6]=0,c[10]=_,c[14]=-g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Di=new I,rn=new Kt,z0=new I(0,0,0),k0=new I(1,1,1),Wn=new I,or=new I,Xe=new I,N2=new Kt,F2=new Qn,Ge=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],h=s[9],u=s[2],f=s[6],p=s[10];switch(e){case"XYZ":this._y=Math.asin(Ce(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Ce(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ce(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Ce(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,p),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(Ce(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-Ce(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return N2.makeRotationFromQuaternion(t),this.setFromRotationMatrix(N2,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return F2.setFromEuler(this),this.setFromQuaternion(F2,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ge.DEFAULT_ORDER="XYZ";Os=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},V0=0,O2=new I,Ui=new Qn,bn=new Kt,ar=new I,ys=new I,H0=new I,G0=new Qn,B2=new I(1,0,0),z2=new I(0,1,0),k2=new I(0,0,1),V2={type:"added"},W0={type:"removed"},Ni={type:"childadded",child:null},Wo={type:"childremoved",child:null},ge=class i extends Kn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:V0++}),this.uuid=mn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new I,e=new Ge,n=new Qn,s=new I(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Kt},normalMatrix:{value:new qt}}),this.matrix=new Kt,this.matrixWorld=new Kt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Os,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ui.setFromAxisAngle(t,e),this.quaternion.multiply(Ui),this}rotateOnWorldAxis(t,e){return Ui.setFromAxisAngle(t,e),this.quaternion.premultiply(Ui),this}rotateX(t){return this.rotateOnAxis(B2,t)}rotateY(t){return this.rotateOnAxis(z2,t)}rotateZ(t){return this.rotateOnAxis(k2,t)}translateOnAxis(t,e){return O2.copy(t).applyQuaternion(this.quaternion),this.position.add(O2.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(B2,t)}translateY(t){return this.translateOnAxis(z2,t)}translateZ(t){return this.translateOnAxis(k2,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(bn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?ar.copy(t):ar.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),ys.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?bn.lookAt(ys,ar,this.up):bn.lookAt(ar,ys,this.up),this.quaternion.setFromRotationMatrix(bn),s&&(bn.extractRotation(s.matrixWorld),Ui.setFromRotationMatrix(bn),this.quaternion.premultiply(Ui.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(V2),Ni.child=t,this.dispatchEvent(Ni),Ni.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(W0),Wo.child=t,this.dispatchEvent(Wo),Wo.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),bn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),bn.multiply(t.parent.matrixWorld)),t.applyMatrix4(bn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(V2),Ni.child=t,this.dispatchEvent(Ni),Ni.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ys,t,H0),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ys,G0,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(t.shapes,u)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(t.animations,c))}}if(e){let a=o(t.geometries),c=o(t.materials),l=o(t.textures),h=o(t.images),u=o(t.shapes),f=o(t.skeletons),p=o(t.animations),g=o(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),p.length>0&&(n.animations=p),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};ge.DEFAULT_UP=new I(0,1,0);ge.DEFAULT_MATRIX_AUTO_UPDATE=!0;ge.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;on=new I,wn=new I,Xo=new I,Tn=new I,Fi=new I,Oi=new I,H2=new I,qo=new I,Yo=new I,Zo=new I,Jo=new ce,$o=new ce,Ko=new ce,Cn=class i{constructor(t=new I,e=new I,n=new I){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),on.subVectors(t,e),s.cross(on);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){on.subVectors(s,e),wn.subVectors(n,e),Xo.subVectors(t,e);let o=on.dot(on),a=on.dot(wn),c=on.dot(Xo),l=wn.dot(wn),h=wn.dot(Xo),u=o*l-a*a;if(u===0)return r.set(0,0,0),null;let f=1/u,p=(l*c-a*h)*f,g=(o*h-a*c)*f;return r.set(1-p-g,g,p)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Tn)===null?!1:Tn.x>=0&&Tn.y>=0&&Tn.x+Tn.y<=1}static getInterpolation(t,e,n,s,r,o,a,c){return this.getBarycoord(t,e,n,s,Tn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Tn.x),c.addScaledVector(o,Tn.y),c.addScaledVector(a,Tn.z),c)}static getInterpolatedAttribute(t,e,n,s,r,o){return Jo.setScalar(0),$o.setScalar(0),Ko.setScalar(0),Jo.fromBufferAttribute(t,e),$o.fromBufferAttribute(t,n),Ko.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Jo,r.x),o.addScaledVector($o,r.y),o.addScaledVector(Ko,r.z),o}static isFrontFacing(t,e,n,s){return on.subVectors(n,e),wn.subVectors(t,e),on.cross(wn).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return on.subVectors(this.c,this.b),wn.subVectors(this.a,this.b),on.cross(wn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;Fi.subVectors(s,n),Oi.subVectors(r,n),qo.subVectors(t,n);let c=Fi.dot(qo),l=Oi.dot(qo);if(c<=0&&l<=0)return e.copy(n);Yo.subVectors(t,s);let h=Fi.dot(Yo),u=Oi.dot(Yo);if(h>=0&&u<=h)return e.copy(s);let f=c*u-h*l;if(f<=0&&c>=0&&h<=0)return o=c/(c-h),e.copy(n).addScaledVector(Fi,o);Zo.subVectors(t,r);let p=Fi.dot(Zo),g=Oi.dot(Zo);if(g>=0&&p<=g)return e.copy(r);let _=p*l-c*g;if(_<=0&&l>=0&&g<=0)return a=l/(l-g),e.copy(n).addScaledVector(Oi,a);let m=h*g-p*u;if(m<=0&&u-h>=0&&p-g>=0)return H2.subVectors(r,s),a=(u-h)/(u-h+(p-g)),e.copy(s).addScaledVector(H2,a);let d=1/(m+_+f);return o=_*d,a=f*d,e.copy(n).addScaledVector(Fi,o).addScaledVector(Oi,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Qc={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Xn={h:0,s:0,l:0},cr={h:0,s:0,l:0};Bt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=ke){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Qt.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=Qt.workingColorSpace){return this.r=t,this.g=e,this.b=n,Qt.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=Qt.workingColorSpace){if(t=e2(t,1),e=Ce(e,0,1),n=Ce(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Qo(o,r,t+1/3),this.g=Qo(o,r,t),this.b=Qo(o,r,t-1/3)}return Qt.toWorkingColorSpace(this,s),this}setStyle(t,e=ke){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=ke){let n=Qc[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=In(t.r),this.g=In(t.g),this.b=In(t.b),this}copyLinearToSRGB(t){return this.r=Qi(t.r),this.g=Qi(t.g),this.b=Qi(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=ke){return Qt.fromWorkingColorSpace(De.copy(this),t),Math.round(Ce(De.r*255,0,255))*65536+Math.round(Ce(De.g*255,0,255))*256+Math.round(Ce(De.b*255,0,255))}getHexString(t=ke){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Qt.workingColorSpace){Qt.fromWorkingColorSpace(De.copy(this),e);let n=De.r,s=De.g,r=De.b,o=Math.max(n,s,r),a=Math.min(n,s,r),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let u=o-a;switch(l=h<=.5?u/(o+a):u/(2-o-a),o){case n:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-n)/u+2;break;case r:c=(n-s)/u+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=Qt.workingColorSpace){return Qt.fromWorkingColorSpace(De.copy(this),e),t.r=De.r,t.g=De.g,t.b=De.b,t}getStyle(t=ke){Qt.fromWorkingColorSpace(De.copy(this),t);let e=De.r,n=De.g,s=De.b;return t!==ke?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Xn),this.setHSL(Xn.h+t,Xn.s+e,Xn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Xn),t.getHSL(cr);let n=Ps(Xn.h,cr.h,e),s=Ps(Xn.s,cr.s,e),r=Ps(Xn.l,cr.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},De=new Bt;Bt.NAMES=Qc;X0=0,_n=class extends Kn{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:X0++}),this.uuid=mn(),this.name="",this.blending=Ji,this.side=$n,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ga,this.blendDst=_a,this.blendEquation=pi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Bt(0,0,0),this.blendAlpha=0,this.depthFunc=ts,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=T2,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ci,this.stencilZFail=Ci,this.stencilZPass=Ci,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Ji&&(n.blending=this.blending),this.side!==$n&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==ga&&(n.blendSrc=this.blendSrc),this.blendDst!==_a&&(n.blendDst=this.blendDst),this.blendEquation!==pi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==ts&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==T2&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ci&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Ci&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Ci&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},qr=class extends _n{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new Bt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ge,this.combine=Bc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Se=new I,lr=new at,be=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=n1,this.updateRanges=[],this.gpuType=pn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)lr.fromBufferAttribute(this,e),lr.applyMatrix3(t),this.setXY(e,lr.x,lr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Se.fromBufferAttribute(this,e),Se.applyMatrix3(t),this.setXYZ(e,Se.x,Se.y,Se.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Se.fromBufferAttribute(this,e),Se.applyMatrix4(t),this.setXYZ(e,Se.x,Se.y,Se.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Se.fromBufferAttribute(this,e),Se.applyNormalMatrix(t),this.setXYZ(e,Se.x,Se.y,Se.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Se.fromBufferAttribute(this,e),Se.transformDirection(t),this.setXYZ(e,Se.x,Se.y,Se.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=an(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=oe(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=an(e,this.array)),e}setX(t,e){return this.normalized&&(e=oe(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=an(e,this.array)),e}setY(t,e){return this.normalized&&(e=oe(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=an(e,this.array)),e}setZ(t,e){return this.normalized&&(e=oe(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=an(e,this.array)),e}setW(t,e){return this.normalized&&(e=oe(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=oe(e,this.array),n=oe(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=oe(e,this.array),n=oe(n,this.array),s=oe(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=oe(e,this.array),n=oe(n,this.array),s=oe(s,this.array),r=oe(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==n1&&(t.usage=this.usage),t}},Yr=class extends be{constructor(t,e,n){super(new Uint16Array(t),e,n)}},Zr=class extends be{constructor(t,e,n){super(new Uint32Array(t),e,n)}},Jt=class extends be{constructor(t,e,n){super(new Float32Array(t),e,n)}},q0=0,Qe=new Kt,jo=new ge,Bi=new I,qe=new Dn,Ms=new Dn,Ae=new I,le=class i extends Kn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:q0++}),this.uuid=mn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Kc(t)?Zr:Yr)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new qt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Qe.makeRotationFromQuaternion(t),this.applyMatrix4(Qe),this}rotateX(t){return Qe.makeRotationX(t),this.applyMatrix4(Qe),this}rotateY(t){return Qe.makeRotationY(t),this.applyMatrix4(Qe),this}rotateZ(t){return Qe.makeRotationZ(t),this.applyMatrix4(Qe),this}translate(t,e,n){return Qe.makeTranslation(t,e,n),this.applyMatrix4(Qe),this}scale(t,e,n){return Qe.makeScale(t,e,n),this.applyMatrix4(Qe),this}lookAt(t){return jo.lookAt(t),jo.updateMatrix(),this.applyMatrix4(jo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Bi).negate(),this.translate(Bi.x,Bi.y,Bi.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Jt(n,3))}else{for(let n=0,s=e.count;n<s;n++){let r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Dn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new I(-1/0,-1/0,-1/0),new I(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];qe.setFromBufferAttribute(r),this.morphTargetsRelative?(Ae.addVectors(this.boundingBox.min,qe.min),this.boundingBox.expandByPoint(Ae),Ae.addVectors(this.boundingBox.max,qe.max),this.boundingBox.expandByPoint(Ae)):(this.boundingBox.expandByPoint(qe.min),this.boundingBox.expandByPoint(qe.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Un);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new I,1/0);return}if(t){let n=this.boundingSphere.center;if(qe.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Ms.setFromBufferAttribute(a),this.morphTargetsRelative?(Ae.addVectors(qe.min,Ms.min),qe.expandByPoint(Ae),Ae.addVectors(qe.max,Ms.max),qe.expandByPoint(Ae)):(qe.expandByPoint(Ms.min),qe.expandByPoint(Ms.max))}qe.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)Ae.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Ae));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)Ae.fromBufferAttribute(a,l),c&&(Bi.fromBufferAttribute(t,l),Ae.add(Bi)),s=Math.max(s,n.distanceToSquared(Ae))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new be(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let P=0;P<n.count;P++)a[P]=new I,c[P]=new I;let l=new I,h=new I,u=new I,f=new at,p=new at,g=new at,_=new I,m=new I;function d(P,b,y){l.fromBufferAttribute(n,P),h.fromBufferAttribute(n,b),u.fromBufferAttribute(n,y),f.fromBufferAttribute(r,P),p.fromBufferAttribute(r,b),g.fromBufferAttribute(r,y),h.sub(l),u.sub(l),p.sub(f),g.sub(f);let L=1/(p.x*g.y-g.x*p.y);isFinite(L)&&(_.copy(h).multiplyScalar(g.y).addScaledVector(u,-p.y).multiplyScalar(L),m.copy(u).multiplyScalar(p.x).addScaledVector(h,-g.x).multiplyScalar(L),a[P].add(_),a[b].add(_),a[y].add(_),c[P].add(m),c[b].add(m),c[y].add(m))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let P=0,b=M.length;P<b;++P){let y=M[P],L=y.start,k=y.count;for(let z=L,N=L+k;z<N;z+=3)d(t.getX(z+0),t.getX(z+1),t.getX(z+2))}let v=new I,x=new I,A=new I,T=new I;function R(P){A.fromBufferAttribute(s,P),T.copy(A);let b=a[P];v.copy(b),v.sub(A.multiplyScalar(A.dot(b))).normalize(),x.crossVectors(T,b);let L=x.dot(c[P])<0?-1:1;o.setXYZW(P,v.x,v.y,v.z,L)}for(let P=0,b=M.length;P<b;++P){let y=M[P],L=y.start,k=y.count;for(let z=L,N=L+k;z<N;z+=3)R(t.getX(z+0)),R(t.getX(z+1)),R(t.getX(z+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new be(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,p=n.count;f<p;f++)n.setXYZ(f,0,0,0);let s=new I,r=new I,o=new I,a=new I,c=new I,l=new I,h=new I,u=new I;if(t)for(let f=0,p=t.count;f<p;f+=3){let g=t.getX(f+0),_=t.getX(f+1),m=t.getX(f+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,_),o.fromBufferAttribute(e,m),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,g),c.fromBufferAttribute(n,_),l.fromBufferAttribute(n,m),a.add(h),c.add(h),l.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(_,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let f=0,p=e.count;f<p;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ae.fromBufferAttribute(t,e),Ae.normalize(),t.setXYZ(e,Ae.x,Ae.y,Ae.z)}toNonIndexed(){function t(a,c){let l=a.array,h=a.itemSize,u=a.normalized,f=new l.constructor(c.length*h),p=0,g=0;for(let _=0,m=c.length;_<m;_++){a.isInterleavedBufferAttribute?p=c[_]*a.data.stride+a.offset:p=c[_]*h;for(let d=0;d<h;d++)f[g++]=l[p++]}return new be(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=t(c,n);e.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let h=0,u=l.length;h<u;h++){let f=l[h],p=t(f,n);c.push(p)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let l=n[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,f=l.length;u<f;u++){let p=l[u];h.push(p.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let s=t.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(e))}let r=t.morphAttributes;for(let l in r){let h=[],u=r[l];for(let f=0,p=u.length;f<p;f++)h.push(u[f].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let l=0,h=o.length;l<h;l++){let u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},G2=new Kt,li=new rs,hr=new Un,W2=new I,ur=new I,dr=new I,fr=new I,ta=new I,pr=new I,X2=new I,mr=new I,It=class extends ge{constructor(t=new le,e=new qr){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){pr.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=a[c],u=r[c];h!==0&&(ta.fromBufferAttribute(u,t),o?pr.addScaledVector(ta,h):pr.addScaledVector(ta.sub(e),h))}e.add(pr)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),hr.copy(n.boundingSphere),hr.applyMatrix4(r),li.copy(t.ray).recast(t.near),!(hr.containsPoint(li.origin)===!1&&(li.intersectSphere(hr,W2)===null||li.origin.distanceToSquared(W2)>(t.far-t.near)**2))&&(G2.copy(r).invert(),li.copy(t.ray).applyMatrix4(G2),!(n.boundingBox!==null&&li.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,li)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,p=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,_=f.length;g<_;g++){let m=f[g],d=o[m.materialIndex],M=Math.max(m.start,p.start),v=Math.min(a.count,Math.min(m.start+m.count,p.start+p.count));for(let x=M,A=v;x<A;x+=3){let T=a.getX(x),R=a.getX(x+1),P=a.getX(x+2);s=gr(this,d,t,n,l,h,u,T,R,P),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,p.start),_=Math.min(a.count,p.start+p.count);for(let m=g,d=_;m<d;m+=3){let M=a.getX(m),v=a.getX(m+1),x=a.getX(m+2);s=gr(this,o,t,n,l,h,u,M,v,x),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,_=f.length;g<_;g++){let m=f[g],d=o[m.materialIndex],M=Math.max(m.start,p.start),v=Math.min(c.count,Math.min(m.start+m.count,p.start+p.count));for(let x=M,A=v;x<A;x+=3){let T=x,R=x+1,P=x+2;s=gr(this,d,t,n,l,h,u,T,R,P),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,p.start),_=Math.min(c.count,p.start+p.count);for(let m=g,d=_;m<d;m+=3){let M=m,v=m+1,x=m+2;s=gr(this,o,t,n,l,h,u,M,v,x),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};Re=class i extends le{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],h=[],u=[],f=0,p=0;g("z","y","x",-1,-1,n,e,t,o,r,0),g("z","y","x",1,-1,n,e,-t,o,r,1),g("x","z","y",1,1,t,n,e,s,o,2),g("x","z","y",1,-1,t,n,-e,s,o,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new Jt(l,3)),this.setAttribute("normal",new Jt(h,3)),this.setAttribute("uv",new Jt(u,2));function g(_,m,d,M,v,x,A,T,R,P,b){let y=x/R,L=A/P,k=x/2,z=A/2,N=T/2,G=R+1,H=P+1,it=0,q=0,ct=new I;for(let ft=0;ft<H;ft++){let Y=ft*L-z;for(let rt=0;rt<G;rt++){let pt=rt*y-k;ct[_]=pt*M,ct[m]=Y*v,ct[d]=N,l.push(ct.x,ct.y,ct.z),ct[_]=0,ct[m]=0,ct[d]=T>0?1:-1,h.push(ct.x,ct.y,ct.z),u.push(rt/R),u.push(1-ft/P),it+=1}}for(let ft=0;ft<P;ft++)for(let Y=0;Y<R;Y++){let rt=f+Y+G*ft,pt=f+Y+G*(ft+1),B=f+(Y+1)+G*(ft+1),Q=f+(Y+1)+G*ft;c.push(rt,pt,Q),c.push(pt,B,Q),q+=6}a.addGroup(p,q,b),p+=q,f+=it}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};J0={clone:os,merge:Oe},$0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,K0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ze=class extends _n{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=$0,this.fragmentShader=K0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=os(t.uniforms),this.uniformsGroups=Z0(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},Jr=class extends ge{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Kt,this.projectionMatrix=new Kt,this.projectionMatrixInverse=new Kt,this.coordinateSystem=Rn}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},qn=new I,q2=new at,Y2=new at,Ue=class extends Jr{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Fs*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Ki*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Fs*2*Math.atan(Math.tan(Ki*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){qn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(qn.x,qn.y).multiplyScalar(-t/qn.z),qn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(qn.x,qn.y).multiplyScalar(-t/qn.z)}getViewSize(t,e){return this.getViewBounds(t,q2,Y2),e.subVectors(Y2,q2)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Ki*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},zi=-90,ki=1,o1=class extends ge{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Ue(zi,ki,t,e);s.layers=this.layers,this.add(s);let r=new Ue(zi,ki,t,e);r.layers=this.layers,this.add(r);let o=new Ue(zi,ki,t,e);o.layers=this.layers,this.add(o);let a=new Ue(zi,ki,t,e);a.layers=this.layers,this.add(a);let c=new Ue(zi,ki,t,e);c.layers=this.layers,this.add(c);let l=new Ue(zi,ki,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,c]=e;for(let l of e)this.remove(l);if(t===Rn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Hr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,c),t.setRenderTarget(n,4,s),t.render(e,l),n.texture.generateMipmaps=_,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(u,f,p),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},$r=class extends He{constructor(t,e,n,s,r,o,a,c,l,h){t=t!==void 0?t:[],e=e!==void 0?e:es,super(t,e,n,s,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},a1=class extends Ln{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new $r(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:fn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Re(5,5,5),r=new Ze({name:"CubemapFromEquirect",uniforms:os(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ne,blending:Zn});r.uniforms.tEquirect.value=e;let o=new It(s,r),a=e.minFilter;return e.minFilter===_i&&(e.minFilter=fn),new o1(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,n,s){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},ea=new I,Q0=new I,j0=new qt,An=class{constructor(t=new I(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=ea.subVectors(n,e).cross(Q0.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(ea),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||j0.getNormalMatrix(t),s=this.coplanarPoint(ea).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},hi=new Un,_r=new I,Bs=class{constructor(t=new An,e=new An,n=new An,s=new An,r=new An,o=new An){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Rn){let n=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],c=s[3],l=s[4],h=s[5],u=s[6],f=s[7],p=s[8],g=s[9],_=s[10],m=s[11],d=s[12],M=s[13],v=s[14],x=s[15];if(n[0].setComponents(c-r,f-l,m-p,x-d).normalize(),n[1].setComponents(c+r,f+l,m+p,x+d).normalize(),n[2].setComponents(c+o,f+h,m+g,x+M).normalize(),n[3].setComponents(c-o,f-h,m-g,x-M).normalize(),n[4].setComponents(c-a,f-u,m-_,x-v).normalize(),e===Rn)n[5].setComponents(c+a,f+u,m+_,x+v).normalize();else if(e===Hr)n[5].setComponents(a,u,_,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),hi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),hi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(hi)}intersectsSprite(t){return hi.center.set(0,0,0),hi.radius=.7071067811865476,hi.applyMatrix4(t.matrixWorld),this.intersectsSphere(hi)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(_r.x=s.normal.x>0?t.max.x:t.min.x,_r.y=s.normal.y>0?t.max.y:t.min.y,_r.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(_r)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};ln=class i extends le{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),c=Math.floor(s),l=a+1,h=c+1,u=t/a,f=e/c,p=[],g=[],_=[],m=[];for(let d=0;d<h;d++){let M=d*f-o;for(let v=0;v<l;v++){let x=v*u-r;g.push(x,-M,0),_.push(0,0,1),m.push(v/a),m.push(1-d/c)}}for(let d=0;d<c;d++)for(let M=0;M<a;M++){let v=M+l*d,x=M+l*(d+1),A=M+1+l*(d+1),T=M+1+l*d;p.push(v,x,T),p.push(x,A,T)}this.setIndex(p),this.setAttribute("position",new Jt(g,3)),this.setAttribute("normal",new Jt(_,3)),this.setAttribute("uv",new Jt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},eh=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,nh=`#ifdef USE_ALPHAHASH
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
#endif`,ih=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,sh=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,rh=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,oh=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,ah=`#ifdef USE_AOMAP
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
#endif`,ch=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,lh=`#ifdef USE_BATCHING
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
#endif`,hh=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,uh=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,dh=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,fh=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,ph=`#ifdef USE_IRIDESCENCE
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
#endif`,mh=`#ifdef USE_BUMPMAP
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
#endif`,gh=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,_h=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,xh=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,vh=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,yh=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Mh=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Sh=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,bh=`#if defined( USE_COLOR_ALPHA )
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
#endif`,wh=`#define PI 3.141592653589793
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
} // validated`,Th=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Eh=`vec3 transformedNormal = objectNormal;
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
#endif`,Ah=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Ch=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Rh=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Ih=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Ph="gl_FragColor = linearToOutputTexel( gl_FragColor );",Lh=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Dh=`#ifdef USE_ENVMAP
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
#endif`,Uh=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Nh=`#ifdef USE_ENVMAP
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
#endif`,Fh=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Oh=`#ifdef USE_ENVMAP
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
#endif`,Bh=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,zh=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,kh=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Vh=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Hh=`#ifdef USE_GRADIENTMAP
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
}`,Gh=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Wh=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Xh=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,qh=`uniform bool receiveShadow;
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
#endif`,Yh=`#ifdef USE_ENVMAP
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
#endif`,Zh=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Jh=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,$h=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Kh=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Qh=`PhysicalMaterial material;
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
#endif`,jh=`struct PhysicalMaterial {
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
}`,tu=`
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
#endif`,eu=`#if defined( RE_IndirectDiffuse )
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
#endif`,nu=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,iu=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,su=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ru=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ou=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,au=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,cu=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,lu=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,hu=`#if defined( USE_POINTS_UV )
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
#endif`,uu=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,du=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,fu=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,pu=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,mu=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,gu=`#ifdef USE_MORPHTARGETS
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
#endif`,_u=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,xu=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,vu=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,yu=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Mu=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Su=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,bu=`#ifdef USE_NORMALMAP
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
#endif`,wu=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Tu=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Eu=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Au=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Cu=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Ru=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Iu=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Pu=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Lu=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Du=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Uu=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Nu=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Fu=`#if NUM_SPOT_LIGHT_COORDS > 0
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
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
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
#endif`,Ou=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Bu=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,zu=`float getShadowMask() {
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
}`,ku=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Vu=`#ifdef USE_SKINNING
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
#endif`,Hu=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Gu=`#ifdef USE_SKINNING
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
#endif`,Wu=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Xu=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,qu=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Yu=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Zu=`#ifdef USE_TRANSMISSION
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
#endif`,Ju=`#ifdef USE_TRANSMISSION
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
#endif`,$u=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ku=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Qu=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ju=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,t3=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,e3=`uniform sampler2D t2D;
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
}`,n3=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,i3=`#ifdef ENVMAP_TYPE_CUBE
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
}`,s3=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,r3=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,o3=`#include <common>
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
}`,a3=`#if DEPTH_PACKING == 3200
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
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,c3=`#define DISTANCE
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
}`,l3=`#define DISTANCE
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
}`,h3=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,u3=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,d3=`uniform float scale;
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
}`,f3=`uniform vec3 diffuse;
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
}`,p3=`#include <common>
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
}`,m3=`uniform vec3 diffuse;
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
}`,g3=`#define LAMBERT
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
}`,_3=`#define LAMBERT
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
}`,x3=`#define MATCAP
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
}`,v3=`#define MATCAP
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
}`,y3=`#define NORMAL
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
}`,M3=`#define NORMAL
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
}`,S3=`#define PHONG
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
}`,b3=`#define PHONG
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
}`,w3=`#define STANDARD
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
}`,T3=`#define STANDARD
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
}`,E3=`#define TOON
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
}`,A3=`#define TOON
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
}`,C3=`uniform float size;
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
}`,R3=`uniform vec3 diffuse;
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
}`,I3=`#include <common>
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
}`,P3=`uniform vec3 color;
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
}`,L3=`uniform float rotation;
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
}`,D3=`uniform vec3 diffuse;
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
}`,Zt={alphahash_fragment:eh,alphahash_pars_fragment:nh,alphamap_fragment:ih,alphamap_pars_fragment:sh,alphatest_fragment:rh,alphatest_pars_fragment:oh,aomap_fragment:ah,aomap_pars_fragment:ch,batching_pars_vertex:lh,batching_vertex:hh,begin_vertex:uh,beginnormal_vertex:dh,bsdfs:fh,iridescence_fragment:ph,bumpmap_pars_fragment:mh,clipping_planes_fragment:gh,clipping_planes_pars_fragment:_h,clipping_planes_pars_vertex:xh,clipping_planes_vertex:vh,color_fragment:yh,color_pars_fragment:Mh,color_pars_vertex:Sh,color_vertex:bh,common:wh,cube_uv_reflection_fragment:Th,defaultnormal_vertex:Eh,displacementmap_pars_vertex:Ah,displacementmap_vertex:Ch,emissivemap_fragment:Rh,emissivemap_pars_fragment:Ih,colorspace_fragment:Ph,colorspace_pars_fragment:Lh,envmap_fragment:Dh,envmap_common_pars_fragment:Uh,envmap_pars_fragment:Nh,envmap_pars_vertex:Fh,envmap_physical_pars_fragment:Yh,envmap_vertex:Oh,fog_vertex:Bh,fog_pars_vertex:zh,fog_fragment:kh,fog_pars_fragment:Vh,gradientmap_pars_fragment:Hh,lightmap_pars_fragment:Gh,lights_lambert_fragment:Wh,lights_lambert_pars_fragment:Xh,lights_pars_begin:qh,lights_toon_fragment:Zh,lights_toon_pars_fragment:Jh,lights_phong_fragment:$h,lights_phong_pars_fragment:Kh,lights_physical_fragment:Qh,lights_physical_pars_fragment:jh,lights_fragment_begin:tu,lights_fragment_maps:eu,lights_fragment_end:nu,logdepthbuf_fragment:iu,logdepthbuf_pars_fragment:su,logdepthbuf_pars_vertex:ru,logdepthbuf_vertex:ou,map_fragment:au,map_pars_fragment:cu,map_particle_fragment:lu,map_particle_pars_fragment:hu,metalnessmap_fragment:uu,metalnessmap_pars_fragment:du,morphinstance_vertex:fu,morphcolor_vertex:pu,morphnormal_vertex:mu,morphtarget_pars_vertex:gu,morphtarget_vertex:_u,normal_fragment_begin:xu,normal_fragment_maps:vu,normal_pars_fragment:yu,normal_pars_vertex:Mu,normal_vertex:Su,normalmap_pars_fragment:bu,clearcoat_normal_fragment_begin:wu,clearcoat_normal_fragment_maps:Tu,clearcoat_pars_fragment:Eu,iridescence_pars_fragment:Au,opaque_fragment:Cu,packing:Ru,premultiplied_alpha_fragment:Iu,project_vertex:Pu,dithering_fragment:Lu,dithering_pars_fragment:Du,roughnessmap_fragment:Uu,roughnessmap_pars_fragment:Nu,shadowmap_pars_fragment:Fu,shadowmap_pars_vertex:Ou,shadowmap_vertex:Bu,shadowmask_pars_fragment:zu,skinbase_vertex:ku,skinning_pars_vertex:Vu,skinning_vertex:Hu,skinnormal_vertex:Gu,specularmap_fragment:Wu,specularmap_pars_fragment:Xu,tonemapping_fragment:qu,tonemapping_pars_fragment:Yu,transmission_fragment:Zu,transmission_pars_fragment:Ju,uv_pars_fragment:$u,uv_pars_vertex:Ku,uv_vertex:Qu,worldpos_vertex:ju,background_vert:t3,background_frag:e3,backgroundCube_vert:n3,backgroundCube_frag:i3,cube_vert:s3,cube_frag:r3,depth_vert:o3,depth_frag:a3,distanceRGBA_vert:c3,distanceRGBA_frag:l3,equirect_vert:h3,equirect_frag:u3,linedashed_vert:d3,linedashed_frag:f3,meshbasic_vert:p3,meshbasic_frag:m3,meshlambert_vert:g3,meshlambert_frag:_3,meshmatcap_vert:x3,meshmatcap_frag:v3,meshnormal_vert:y3,meshnormal_frag:M3,meshphong_vert:S3,meshphong_frag:b3,meshphysical_vert:w3,meshphysical_frag:T3,meshtoon_vert:E3,meshtoon_frag:A3,points_vert:C3,points_frag:R3,shadow_vert:I3,shadow_frag:P3,sprite_vert:L3,sprite_frag:D3},vt={common:{diffuse:{value:new Bt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new qt},alphaMap:{value:null},alphaMapTransform:{value:new qt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new qt}},envmap:{envMap:{value:null},envMapRotation:{value:new qt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new qt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new qt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new qt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new qt},normalScale:{value:new at(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new qt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new qt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new qt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new qt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Bt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Bt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new qt},alphaTest:{value:0},uvTransform:{value:new qt}},sprite:{diffuse:{value:new Bt(16777215)},opacity:{value:1},center:{value:new at(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new qt},alphaMap:{value:null},alphaMapTransform:{value:new qt},alphaTest:{value:0}}},dn={basic:{uniforms:Oe([vt.common,vt.specularmap,vt.envmap,vt.aomap,vt.lightmap,vt.fog]),vertexShader:Zt.meshbasic_vert,fragmentShader:Zt.meshbasic_frag},lambert:{uniforms:Oe([vt.common,vt.specularmap,vt.envmap,vt.aomap,vt.lightmap,vt.emissivemap,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.fog,vt.lights,{emissive:{value:new Bt(0)}}]),vertexShader:Zt.meshlambert_vert,fragmentShader:Zt.meshlambert_frag},phong:{uniforms:Oe([vt.common,vt.specularmap,vt.envmap,vt.aomap,vt.lightmap,vt.emissivemap,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.fog,vt.lights,{emissive:{value:new Bt(0)},specular:{value:new Bt(1118481)},shininess:{value:30}}]),vertexShader:Zt.meshphong_vert,fragmentShader:Zt.meshphong_frag},standard:{uniforms:Oe([vt.common,vt.envmap,vt.aomap,vt.lightmap,vt.emissivemap,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.roughnessmap,vt.metalnessmap,vt.fog,vt.lights,{emissive:{value:new Bt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Zt.meshphysical_vert,fragmentShader:Zt.meshphysical_frag},toon:{uniforms:Oe([vt.common,vt.aomap,vt.lightmap,vt.emissivemap,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.gradientmap,vt.fog,vt.lights,{emissive:{value:new Bt(0)}}]),vertexShader:Zt.meshtoon_vert,fragmentShader:Zt.meshtoon_frag},matcap:{uniforms:Oe([vt.common,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.fog,{matcap:{value:null}}]),vertexShader:Zt.meshmatcap_vert,fragmentShader:Zt.meshmatcap_frag},points:{uniforms:Oe([vt.points,vt.fog]),vertexShader:Zt.points_vert,fragmentShader:Zt.points_frag},dashed:{uniforms:Oe([vt.common,vt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Zt.linedashed_vert,fragmentShader:Zt.linedashed_frag},depth:{uniforms:Oe([vt.common,vt.displacementmap]),vertexShader:Zt.depth_vert,fragmentShader:Zt.depth_frag},normal:{uniforms:Oe([vt.common,vt.bumpmap,vt.normalmap,vt.displacementmap,{opacity:{value:1}}]),vertexShader:Zt.meshnormal_vert,fragmentShader:Zt.meshnormal_frag},sprite:{uniforms:Oe([vt.sprite,vt.fog]),vertexShader:Zt.sprite_vert,fragmentShader:Zt.sprite_frag},background:{uniforms:{uvTransform:{value:new qt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Zt.background_vert,fragmentShader:Zt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new qt}},vertexShader:Zt.backgroundCube_vert,fragmentShader:Zt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Zt.cube_vert,fragmentShader:Zt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Zt.equirect_vert,fragmentShader:Zt.equirect_frag},distanceRGBA:{uniforms:Oe([vt.common,vt.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Zt.distanceRGBA_vert,fragmentShader:Zt.distanceRGBA_frag},shadow:{uniforms:Oe([vt.lights,vt.fog,{color:{value:new Bt(0)},opacity:{value:1}}]),vertexShader:Zt.shadow_vert,fragmentShader:Zt.shadow_frag}};dn.physical={uniforms:Oe([dn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new qt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new qt},clearcoatNormalScale:{value:new at(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new qt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new qt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new qt},sheen:{value:0},sheenColor:{value:new Bt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new qt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new qt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new qt},transmissionSamplerSize:{value:new at},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new qt},attenuationDistance:{value:0},attenuationColor:{value:new Bt(0)},specularColor:{value:new Bt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new qt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new qt},anisotropyVector:{value:new at},anisotropyMap:{value:null},anisotropyMapTransform:{value:new qt}}]),vertexShader:Zt.meshphysical_vert,fragmentShader:Zt.meshphysical_frag};xr={r:0,b:0,g:0},ui=new Ge,U3=new Kt;Kr=class extends Jr{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Yi=4,Z2=[.125,.215,.35,.446,.526,.582],mi=20,na=new Kr,J2=new Bt,ia=null,sa=0,ra=0,oa=!1,fi=(1+Math.sqrt(5))/2,Vi=1/fi,$2=[new I(-fi,Vi,0),new I(fi,Vi,0),new I(-Vi,0,fi),new I(Vi,0,fi),new I(0,fi,-Vi),new I(0,fi,Vi),new I(-1,1,-1),new I(1,1,-1),new I(-1,1,1),new I(1,1,1)],Qr=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){ia=this._renderer.getRenderTarget(),sa=this._renderer.getActiveCubeFace(),ra=this._renderer.getActiveMipmapLevel(),oa=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=j2(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Q2(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(ia,sa,ra),this._renderer.xr.enabled=oa,t.scissorTest=!1,vr(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===es||t.mapping===ns?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),ia=this._renderer.getRenderTarget(),sa=this._renderer.getActiveCubeFace(),ra=this._renderer.getActiveMipmapLevel(),oa=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:fn,minFilter:fn,generateMipmaps:!1,type:$s,format:cn,colorSpace:hs,depthBuffer:!1},s=K2(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=K2(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=V3(r)),this._blurMaterial=H3(r,t,e)}return s}_compileMaterial(t){let e=new It(this._lodPlanes[0],t);this._renderer.compile(e,na)}_sceneToCubeUV(t,e,n,s){let a=new Ue(90,1,e,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,f=h.toneMapping;h.getClearColor(J2),h.toneMapping=Jn,h.autoClear=!1;let p=new qr({name:"PMREM.Background",side:Ne,depthWrite:!1,depthTest:!1}),g=new It(new Re,p),_=!1,m=t.background;m?m.isColor&&(p.color.copy(m),t.background=null,_=!0):(p.color.copy(J2),_=!0);for(let d=0;d<6;d++){let M=d%3;M===0?(a.up.set(0,c[d],0),a.lookAt(l[d],0,0)):M===1?(a.up.set(0,0,c[d]),a.lookAt(0,l[d],0)):(a.up.set(0,c[d],0),a.lookAt(0,0,l[d]));let v=this._cubeSize;vr(s,M*v,d>2?v:0,v,v),h.setRenderTarget(s),_&&h.render(g,a),h.render(t,a)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=f,h.autoClear=u,t.background=m}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===es||t.mapping===ns;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=j2()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Q2());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new It(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let c=this._cubeSize;vr(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(o,na)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=$2[(s-r-1)%$2.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new It(this._lodPlanes[s],l),f=l.uniforms,p=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*mi-1),_=r/g,m=isFinite(r)?1+Math.floor(h*_):mi;m>mi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${mi}`);let d=[],M=0;for(let R=0;R<mi;++R){let P=R/_,b=Math.exp(-P*P/2);d.push(b),R===0?M+=b:R<m&&(M+=2*b)}for(let R=0;R<d.length;R++)d[R]=d[R]/M;f.envMap.value=t.texture,f.samples.value=m,f.weights.value=d,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:v}=this;f.dTheta.value=g,f.mipInt.value=v-n;let x=this._sizeLods[s],A=3*x*(s>v-Yi?s-v+Yi:0),T=4*(this._cubeSize-x);vr(e,A,T,3*x,2*x),c.setRenderTarget(e),c.render(u,na)}};jr=class extends He{constructor(t,e,n,s,r,o,a,c,l,h=$i){if(h!==$i&&h!==ss)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===$i&&(n=vi),n===void 0&&h===ss&&(n=is),super(null,s,r,o,a,c,h,n,l),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:Ye,this.minFilter=c!==void 0?c:Ye,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},el=new He,tc=new jr(1,1),nl=new Xr,il=new r1,sl=new $r,ec=[],nc=[],ic=new Float32Array(16),sc=new Float32Array(9),rc=new Float32Array(4);c1=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=md(e.type)}},l1=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Nd(e.type)}},h1=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},aa=/(\w+)(\])?(\[|\.)?/g;ji=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);Fd(r,o,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};Od=37297,Bd=0;cc=new qt;yr=new I;Yd=/^[ \t]*#include +<([\w\d./]+)>/gm;Zd=new Map;$d=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;rf=0,d1=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new f1(t),e.set(t,n)),n}},f1=class{constructor(t){this.id=rf++,this.code=t,this.usedTimes=0}};df=0;p1=class extends _n{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=o0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},m1=class extends _n{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},gf=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,_f=`uniform sampler2D shadow_pass;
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
}`;vf={[xa]:va,[ya]:ba,[Ma]:wa,[ts]:Sa,[va]:xa,[ba]:ya,[wa]:Ma,[Sa]:ts};g1=class extends Ue{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},ve=class extends ge{constructor(){super(),this.isGroup=!0,this.type="Group"}},wf={type:"move"},Ls=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ve,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ve,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new I,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new I),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ve,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new I,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new I),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(let _ of t.hand.values()){let m=e.getJointPose(_,n),d=this._getHandJoint(l,_);m!==null&&(d.matrix.fromArray(m.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=m.radius),d.visible=m!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],f=h.position.distanceTo(u.position),p=.02,g=.005;l.inputState.pinching&&f>p+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&f<=p-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(wf)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new ve;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Tf=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Ef=`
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

}`,_1=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){let s=new He,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Ze({vertexShader:Tf,fragmentShader:Ef,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new It(new ln(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},x1=class extends Kn{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,u=null,f=null,p=null,g=null,_=new _1,m=e.getContextAttributes(),d=null,M=null,v=[],x=[],A=new at,T=null,R=new Ue;R.viewport=new ce;let P=new Ue;P.viewport=new ce;let b=[R,P],y=new g1,L=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(B){let Q=v[B];return Q===void 0&&(Q=new Ls,v[B]=Q),Q.getTargetRaySpace()},this.getControllerGrip=function(B){let Q=v[B];return Q===void 0&&(Q=new Ls,v[B]=Q),Q.getGripSpace()},this.getHand=function(B){let Q=v[B];return Q===void 0&&(Q=new Ls,v[B]=Q),Q.getHandSpace()};function z(B){let Q=x.indexOf(B.inputSource);if(Q===-1)return;let lt=v[Q];lt!==void 0&&(lt.update(B.inputSource,B.frame,l||o),lt.dispatchEvent({type:B.type,data:B.inputSource}))}function N(){s.removeEventListener("select",z),s.removeEventListener("selectstart",z),s.removeEventListener("selectend",z),s.removeEventListener("squeeze",z),s.removeEventListener("squeezestart",z),s.removeEventListener("squeezeend",z),s.removeEventListener("end",N),s.removeEventListener("inputsourceschange",G);for(let B=0;B<v.length;B++){let Q=x[B];Q!==null&&(x[B]=null,v[B].disconnect(Q))}L=null,k=null,_.reset(),t.setRenderTarget(d),p=null,f=null,u=null,s=null,M=null,pt.stop(),n.isPresenting=!1,t.setPixelRatio(T),t.setSize(A.width,A.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(B){r=B,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(B){a=B,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(B){l=B},this.getBaseLayer=function(){return f!==null?f:p},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(B){if(s=B,s!==null){if(d=t.getRenderTarget(),s.addEventListener("select",z),s.addEventListener("selectstart",z),s.addEventListener("selectend",z),s.addEventListener("squeeze",z),s.addEventListener("squeezestart",z),s.addEventListener("squeezeend",z),s.addEventListener("end",N),s.addEventListener("inputsourceschange",G),m.xrCompatible!==!0&&await e.makeXRCompatible(),T=t.getPixelRatio(),t.getSize(A),s.renderState.layers===void 0){let Q={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,e,Q),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),M=new Ln(p.framebufferWidth,p.framebufferHeight,{format:cn,type:Pn,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}else{let Q=null,lt=null,j=null;m.depth&&(j=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Q=m.stencil?ss:$i,lt=m.stencil?is:vi);let gt={colorFormat:e.RGBA8,depthFormat:j,scaleFactor:r};u=new XRWebGLBinding(s,e),f=u.createProjectionLayer(gt),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),M=new Ln(f.textureWidth,f.textureHeight,{format:cn,type:Pn,depthTexture:new jr(f.textureWidth,f.textureHeight,lt,void 0,void 0,void 0,void 0,void 0,void 0,Q),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),pt.setContext(s),pt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function G(B){for(let Q=0;Q<B.removed.length;Q++){let lt=B.removed[Q],j=x.indexOf(lt);j>=0&&(x[j]=null,v[j].disconnect(lt))}for(let Q=0;Q<B.added.length;Q++){let lt=B.added[Q],j=x.indexOf(lt);if(j===-1){for(let Pt=0;Pt<v.length;Pt++)if(Pt>=x.length){x.push(lt),j=Pt;break}else if(x[Pt]===null){x[Pt]=lt,j=Pt;break}if(j===-1)break}let gt=v[j];gt&&gt.connect(lt)}}let H=new I,it=new I;function q(B,Q,lt){H.setFromMatrixPosition(Q.matrixWorld),it.setFromMatrixPosition(lt.matrixWorld);let j=H.distanceTo(it),gt=Q.projectionMatrix.elements,Pt=lt.projectionMatrix.elements,Lt=gt[14]/(gt[10]-1),Yt=gt[14]/(gt[10]+1),tt=(gt[9]+1)/gt[5],st=(gt[9]-1)/gt[5],C=(gt[8]-1)/gt[0],_t=(Pt[8]+1)/Pt[0],ot=Lt*C,At=Lt*_t,dt=j/(-C+_t),Ot=dt*-C;if(Q.matrixWorld.decompose(B.position,B.quaternion,B.scale),B.translateX(Ot),B.translateZ(dt),B.matrixWorld.compose(B.position,B.quaternion,B.scale),B.matrixWorldInverse.copy(B.matrixWorld).invert(),gt[10]===-1)B.projectionMatrix.copy(Q.projectionMatrix),B.projectionMatrixInverse.copy(Q.projectionMatrixInverse);else{let Tt=Lt+dt,E=Yt+dt,S=ot-Ot,V=At+(j-Ot),$=tt*Yt/E*Tt,et=st*Yt/E*Tt;B.projectionMatrix.makePerspective(S,V,$,et,Tt,E),B.projectionMatrixInverse.copy(B.projectionMatrix).invert()}}function ct(B,Q){Q===null?B.matrixWorld.copy(B.matrix):B.matrixWorld.multiplyMatrices(Q.matrixWorld,B.matrix),B.matrixWorldInverse.copy(B.matrixWorld).invert()}this.updateCamera=function(B){if(s===null)return;let Q=B.near,lt=B.far;_.texture!==null&&(_.depthNear>0&&(Q=_.depthNear),_.depthFar>0&&(lt=_.depthFar)),y.near=P.near=R.near=Q,y.far=P.far=R.far=lt,(L!==y.near||k!==y.far)&&(s.updateRenderState({depthNear:y.near,depthFar:y.far}),L=y.near,k=y.far),R.layers.mask=B.layers.mask|2,P.layers.mask=B.layers.mask|4,y.layers.mask=R.layers.mask|P.layers.mask;let j=B.parent,gt=y.cameras;ct(y,j);for(let Pt=0;Pt<gt.length;Pt++)ct(gt[Pt],j);gt.length===2?q(y,R,P):y.projectionMatrix.copy(R.projectionMatrix),ft(B,y,j)};function ft(B,Q,lt){lt===null?B.matrix.copy(Q.matrixWorld):(B.matrix.copy(lt.matrixWorld),B.matrix.invert(),B.matrix.multiply(Q.matrixWorld)),B.matrix.decompose(B.position,B.quaternion,B.scale),B.updateMatrixWorld(!0),B.projectionMatrix.copy(Q.projectionMatrix),B.projectionMatrixInverse.copy(Q.projectionMatrixInverse),B.isPerspectiveCamera&&(B.fov=Fs*2*Math.atan(1/B.projectionMatrix.elements[5]),B.zoom=1)}this.getCamera=function(){return y},this.getFoveation=function(){if(!(f===null&&p===null))return c},this.setFoveation=function(B){c=B,f!==null&&(f.fixedFoveation=B),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=B)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(y)};let Y=null;function rt(B,Q){if(h=Q.getViewerPose(l||o),g=Q,h!==null){let lt=h.views;p!==null&&(t.setRenderTargetFramebuffer(M,p.framebuffer),t.setRenderTarget(M));let j=!1;lt.length!==y.cameras.length&&(y.cameras.length=0,j=!0);for(let Pt=0;Pt<lt.length;Pt++){let Lt=lt[Pt],Yt=null;if(p!==null)Yt=p.getViewport(Lt);else{let st=u.getViewSubImage(f,Lt);Yt=st.viewport,Pt===0&&(t.setRenderTargetTextures(M,st.colorTexture,f.ignoreDepthValues?void 0:st.depthStencilTexture),t.setRenderTarget(M))}let tt=b[Pt];tt===void 0&&(tt=new Ue,tt.layers.enable(Pt),tt.viewport=new ce,b[Pt]=tt),tt.matrix.fromArray(Lt.transform.matrix),tt.matrix.decompose(tt.position,tt.quaternion,tt.scale),tt.projectionMatrix.fromArray(Lt.projectionMatrix),tt.projectionMatrixInverse.copy(tt.projectionMatrix).invert(),tt.viewport.set(Yt.x,Yt.y,Yt.width,Yt.height),Pt===0&&(y.matrix.copy(tt.matrix),y.matrix.decompose(y.position,y.quaternion,y.scale)),j===!0&&y.cameras.push(tt)}let gt=s.enabledFeatures;if(gt&&gt.includes("depth-sensing")){let Pt=u.getDepthInformation(lt[0]);Pt&&Pt.isValid&&Pt.texture&&_.init(t,Pt,s.renderState)}}for(let lt=0;lt<v.length;lt++){let j=x[lt],gt=v[lt];j!==null&&gt!==void 0&&gt.update(j,Q,l||o)}Y&&Y(B,Q),Q.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Q}),g=null}let pt=new tl;pt.setAnimationLoop(rt),this.setAnimationLoop=function(B){Y=B},this.dispose=function(){}}},di=new Ge,Af=new Kt;to=class{constructor(t={}){let{canvas:e=L0(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;let g=new Uint32Array(4),_=new Int32Array(4),m=null,d=null,M=[],v=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=ke,this.toneMapping=Jn,this.toneMappingExposure=1;let x=this,A=!1,T=0,R=0,P=null,b=-1,y=null,L=new ce,k=new ce,z=null,N=new Bt(0),G=0,H=e.width,it=e.height,q=1,ct=null,ft=null,Y=new ce(0,0,H,it),rt=new ce(0,0,H,it),pt=!1,B=new Bs,Q=!1,lt=!1,j=new Kt,gt=new Kt,Pt=new I,Lt=new ce,Yt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},tt=!1;function st(){return P===null?q:1}let C=n;function _t(w,F){return e.getContext(w,F)}try{let w={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r170"),e.addEventListener("webglcontextlost",nt,!1),e.addEventListener("webglcontextrestored",yt,!1),e.addEventListener("webglcontextcreationerror",Mt,!1),C===null){let F="webgl2";if(C=_t(F,w),C===null)throw _t(F)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(w){throw console.error("THREE.WebGLRenderer: "+w.message),w}let ot,At,dt,Ot,Tt,E,S,V,$,et,K,Rt,xt,Et,Wt,D,J,St,bt,ht,Gt,zt,ee,U;function mt(){ot=new W3(C),ot.init(),zt=new bf(C,ot),At=new B3(C,ot,t,zt),dt=new yf(C,ot),At.reverseDepthBuffer&&f&&dt.buffers.depth.setReversed(!0),Ot=new Y3(C),Tt=new af,E=new Sf(C,ot,dt,Tt,At,zt,Ot),S=new k3(x),V=new G3(x),$=new th(C),ee=new F3(C,$),et=new X3(C,$,Ot,ee),K=new J3(C,et,$,Ot),bt=new Z3(C,At,E),D=new z3(Tt),Rt=new of(x,S,V,ot,At,ee,D),xt=new Cf(x,Tt),Et=new lf,Wt=new mf(ot),St=new N3(x,S,V,dt,K,p,c),J=new xf(x,K,At),U=new Rf(C,Ot,At,dt),ht=new O3(C,ot,Ot),Gt=new q3(C,ot,Ot),Ot.programs=Rt.programs,x.capabilities=At,x.extensions=ot,x.properties=Tt,x.renderLists=Et,x.shadowMap=J,x.state=dt,x.info=Ot}mt();let Z=new x1(x,C);this.xr=Z,this.getContext=function(){return C},this.getContextAttributes=function(){return C.getContextAttributes()},this.forceContextLoss=function(){let w=ot.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=ot.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return q},this.setPixelRatio=function(w){w!==void 0&&(q=w,this.setSize(H,it,!1))},this.getSize=function(w){return w.set(H,it)},this.setSize=function(w,F,W=!0){if(Z.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}H=w,it=F,e.width=Math.floor(w*q),e.height=Math.floor(F*q),W===!0&&(e.style.width=w+"px",e.style.height=F+"px"),this.setViewport(0,0,w,F)},this.getDrawingBufferSize=function(w){return w.set(H*q,it*q).floor()},this.setDrawingBufferSize=function(w,F,W){H=w,it=F,q=W,e.width=Math.floor(w*W),e.height=Math.floor(F*W),this.setViewport(0,0,w,F)},this.getCurrentViewport=function(w){return w.copy(L)},this.getViewport=function(w){return w.copy(Y)},this.setViewport=function(w,F,W,X){w.isVector4?Y.set(w.x,w.y,w.z,w.w):Y.set(w,F,W,X),dt.viewport(L.copy(Y).multiplyScalar(q).round())},this.getScissor=function(w){return w.copy(rt)},this.setScissor=function(w,F,W,X){w.isVector4?rt.set(w.x,w.y,w.z,w.w):rt.set(w,F,W,X),dt.scissor(k.copy(rt).multiplyScalar(q).round())},this.getScissorTest=function(){return pt},this.setScissorTest=function(w){dt.setScissorTest(pt=w)},this.setOpaqueSort=function(w){ct=w},this.setTransparentSort=function(w){ft=w},this.getClearColor=function(w){return w.copy(St.getClearColor())},this.setClearColor=function(){St.setClearColor.apply(St,arguments)},this.getClearAlpha=function(){return St.getClearAlpha()},this.setClearAlpha=function(){St.setClearAlpha.apply(St,arguments)},this.clear=function(w=!0,F=!0,W=!0){let X=0;if(w){let O=!1;if(P!==null){let ut=P.texture.format;O=ut===t2||ut===j1||ut===Q1}if(O){let ut=P.texture.type,wt=ut===Pn||ut===vi||ut===Ns||ut===is||ut===J1||ut===$1,Dt=St.getClearColor(),Ut=St.getClearAlpha(),Vt=Dt.r,Xt=Dt.g,Nt=Dt.b;wt?(g[0]=Vt,g[1]=Xt,g[2]=Nt,g[3]=Ut,C.clearBufferuiv(C.COLOR,0,g)):(_[0]=Vt,_[1]=Xt,_[2]=Nt,_[3]=Ut,C.clearBufferiv(C.COLOR,0,_))}else X|=C.COLOR_BUFFER_BIT}F&&(X|=C.DEPTH_BUFFER_BIT),W&&(X|=C.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),C.clear(X)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",nt,!1),e.removeEventListener("webglcontextrestored",yt,!1),e.removeEventListener("webglcontextcreationerror",Mt,!1),Et.dispose(),Wt.dispose(),Tt.dispose(),S.dispose(),V.dispose(),K.dispose(),ee.dispose(),U.dispose(),Rt.dispose(),Z.dispose(),Z.removeEventListener("sessionstart",ps),Z.removeEventListener("sessionend",ms),oi.stop()};function nt(w){w.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),A=!0}function yt(){console.log("THREE.WebGLRenderer: Context Restored."),A=!1;let w=Ot.autoReset,F=J.enabled,W=J.autoUpdate,X=J.needsUpdate,O=J.type;mt(),Ot.autoReset=w,J.enabled=F,J.autoUpdate=W,J.needsUpdate=X,J.type=O}function Mt(w){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function kt(w){let F=w.target;F.removeEventListener("dispose",kt),de(F)}function de(w){Ee(w),Tt.remove(w)}function Ee(w){let F=Tt.get(w).programs;F!==void 0&&(F.forEach(function(W){Rt.releaseProgram(W)}),w.isShaderMaterial&&Rt.releaseShaderCache(w))}this.renderBufferDirect=function(w,F,W,X,O,ut){F===null&&(F=Yt);let wt=O.isMesh&&O.matrixWorld.determinant()<0,Dt=Al(w,F,W,X,O);dt.setMaterial(X,wt);let Ut=W.index,Vt=1;if(X.wireframe===!0){if(Ut=et.getWireframeAttribute(W),Ut===void 0)return;Vt=2}let Xt=W.drawRange,Nt=W.attributes.position,te=Xt.start*Vt,he=(Xt.start+Xt.count)*Vt;ut!==null&&(te=Math.max(te,ut.start*Vt),he=Math.min(he,(ut.start+ut.count)*Vt)),Ut!==null?(te=Math.max(te,0),he=Math.min(he,Ut.count)):Nt!=null&&(te=Math.max(te,0),he=Math.min(he,Nt.count));let fe=he-te;if(fe<0||fe===1/0)return;ee.setup(O,X,Dt,W,Ut);let ze,ne=ht;if(Ut!==null&&(ze=$.get(Ut),ne=Gt,ne.setIndex(ze)),O.isMesh)X.wireframe===!0?(dt.setLineWidth(X.wireframeLinewidth*st()),ne.setMode(C.LINES)):ne.setMode(C.TRIANGLES);else if(O.isLine){let Ft=X.linewidth;Ft===void 0&&(Ft=1),dt.setLineWidth(Ft*st()),O.isLineSegments?ne.setMode(C.LINES):O.isLineLoop?ne.setMode(C.LINE_LOOP):ne.setMode(C.LINE_STRIP)}else O.isPoints?ne.setMode(C.POINTS):O.isSprite&&ne.setMode(C.TRIANGLES);if(O.isBatchedMesh)if(O._multiDrawInstances!==null)ne.renderMultiDrawInstances(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount,O._multiDrawInstances);else if(ot.get("WEBGL_multi_draw"))ne.renderMultiDraw(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount);else{let Ft=O._multiDrawStarts,yn=O._multiDrawCounts,ie=O._multiDrawCount,nn=Ut?$.get(Ut).bytesPerElement:1,Ai=Tt.get(X).currentProgram.getUniforms();for(let We=0;We<ie;We++)Ai.setValue(C,"_gl_DrawID",We),ne.render(Ft[We]/nn,yn[We])}else if(O.isInstancedMesh)ne.renderInstances(te,fe,O.count);else if(W.isInstancedBufferGeometry){let Ft=W._maxInstanceCount!==void 0?W._maxInstanceCount:1/0,yn=Math.min(W.instanceCount,Ft);ne.renderInstances(te,fe,yn)}else ne.render(te,fe)};function Ct(w,F,W){w.transparent===!0&&w.side===Ve&&w.forceSinglePass===!1?(w.side=Ne,w.needsUpdate=!0,js(w,F,W),w.side=$n,w.needsUpdate=!0,js(w,F,W),w.side=Ve):js(w,F,W)}this.compile=function(w,F,W=null){W===null&&(W=w),d=Wt.get(W),d.init(F),v.push(d),W.traverseVisible(function(O){O.isLight&&O.layers.test(F.layers)&&(d.pushLight(O),O.castShadow&&d.pushShadow(O))}),w!==W&&w.traverseVisible(function(O){O.isLight&&O.layers.test(F.layers)&&(d.pushLight(O),O.castShadow&&d.pushShadow(O))}),d.setupLights();let X=new Set;return w.traverse(function(O){if(!(O.isMesh||O.isPoints||O.isLine||O.isSprite))return;let ut=O.material;if(ut)if(Array.isArray(ut))for(let wt=0;wt<ut.length;wt++){let Dt=ut[wt];Ct(Dt,W,O),X.add(Dt)}else Ct(ut,W,O),X.add(ut)}),v.pop(),d=null,X},this.compileAsync=function(w,F,W=null){let X=this.compile(w,F,W);return new Promise(O=>{function ut(){if(X.forEach(function(wt){Tt.get(wt).currentProgram.isReady()&&X.delete(wt)}),X.size===0){O(w);return}setTimeout(ut,10)}ot.get("KHR_parallel_shader_compile")!==null?ut():setTimeout(ut,10)})};let re=null;function Pe(w){re&&re(w)}function ps(){oi.stop()}function ms(){oi.start()}let oi=new tl;oi.setAnimationLoop(Pe),typeof self<"u"&&oi.setContext(self),this.setAnimationLoop=function(w){re=w,Z.setAnimationLoop(w),w===null?oi.stop():oi.start()},Z.addEventListener("sessionstart",ps),Z.addEventListener("sessionend",ms),this.render=function(w,F){if(F!==void 0&&F.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(A===!0)return;if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),Z.enabled===!0&&Z.isPresenting===!0&&(Z.cameraAutoUpdate===!0&&Z.updateCamera(F),F=Z.getCamera()),w.isScene===!0&&w.onBeforeRender(x,w,F,P),d=Wt.get(w,v.length),d.init(F),v.push(d),gt.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),B.setFromProjectionMatrix(gt),lt=this.localClippingEnabled,Q=D.init(this.clippingPlanes,lt),m=Et.get(w,M.length),m.init(),M.push(m),Z.enabled===!0&&Z.isPresenting===!0){let ut=x.xr.getDepthSensingMesh();ut!==null&&Do(ut,F,-1/0,x.sortObjects)}Do(w,F,0,x.sortObjects),m.finish(),x.sortObjects===!0&&m.sort(ct,ft),tt=Z.enabled===!1||Z.isPresenting===!1||Z.hasDepthSensing()===!1,tt&&St.addToRenderList(m,w),this.info.render.frame++,Q===!0&&D.beginShadows();let W=d.state.shadowsArray;J.render(W,w,F),Q===!0&&D.endShadows(),this.info.autoReset===!0&&this.info.reset();let X=m.opaque,O=m.transmissive;if(d.setupLights(),F.isArrayCamera){let ut=F.cameras;if(O.length>0)for(let wt=0,Dt=ut.length;wt<Dt;wt++){let Ut=ut[wt];p2(X,O,w,Ut)}tt&&St.render(w);for(let wt=0,Dt=ut.length;wt<Dt;wt++){let Ut=ut[wt];f2(m,w,Ut,Ut.viewport)}}else O.length>0&&p2(X,O,w,F),tt&&St.render(w),f2(m,w,F);P!==null&&(E.updateMultisampleRenderTarget(P),E.updateRenderTargetMipmap(P)),w.isScene===!0&&w.onAfterRender(x,w,F),ee.resetDefaultState(),b=-1,y=null,v.pop(),v.length>0?(d=v[v.length-1],Q===!0&&D.setGlobalState(x.clippingPlanes,d.state.camera)):d=null,M.pop(),M.length>0?m=M[M.length-1]:m=null};function Do(w,F,W,X){if(w.visible===!1)return;if(w.layers.test(F.layers)){if(w.isGroup)W=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(F);else if(w.isLight)d.pushLight(w),w.castShadow&&d.pushShadow(w);else if(w.isSprite){if(!w.frustumCulled||B.intersectsSprite(w)){X&&Lt.setFromMatrixPosition(w.matrixWorld).applyMatrix4(gt);let wt=K.update(w),Dt=w.material;Dt.visible&&m.push(w,wt,Dt,W,Lt.z,null)}}else if((w.isMesh||w.isLine||w.isPoints)&&(!w.frustumCulled||B.intersectsObject(w))){let wt=K.update(w),Dt=w.material;if(X&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),Lt.copy(w.boundingSphere.center)):(wt.boundingSphere===null&&wt.computeBoundingSphere(),Lt.copy(wt.boundingSphere.center)),Lt.applyMatrix4(w.matrixWorld).applyMatrix4(gt)),Array.isArray(Dt)){let Ut=wt.groups;for(let Vt=0,Xt=Ut.length;Vt<Xt;Vt++){let Nt=Ut[Vt],te=Dt[Nt.materialIndex];te&&te.visible&&m.push(w,wt,te,W,Lt.z,Nt)}}else Dt.visible&&m.push(w,wt,Dt,W,Lt.z,null)}}let ut=w.children;for(let wt=0,Dt=ut.length;wt<Dt;wt++)Do(ut[wt],F,W,X)}function f2(w,F,W,X){let O=w.opaque,ut=w.transmissive,wt=w.transparent;d.setupLightsView(W),Q===!0&&D.setGlobalState(x.clippingPlanes,W),X&&dt.viewport(L.copy(X)),O.length>0&&Qs(O,F,W),ut.length>0&&Qs(ut,F,W),wt.length>0&&Qs(wt,F,W),dt.buffers.depth.setTest(!0),dt.buffers.depth.setMask(!0),dt.buffers.color.setMask(!0),dt.setPolygonOffset(!1)}function p2(w,F,W,X){if((W.isScene===!0?W.overrideMaterial:null)!==null)return;d.state.transmissionRenderTarget[X.id]===void 0&&(d.state.transmissionRenderTarget[X.id]=new Ln(1,1,{generateMipmaps:!0,type:ot.has("EXT_color_buffer_half_float")||ot.has("EXT_color_buffer_float")?$s:Pn,minFilter:_i,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Qt.workingColorSpace}));let ut=d.state.transmissionRenderTarget[X.id],wt=X.viewport||L;ut.setSize(wt.z,wt.w);let Dt=x.getRenderTarget();x.setRenderTarget(ut),x.getClearColor(N),G=x.getClearAlpha(),G<1&&x.setClearColor(16777215,.5),x.clear(),tt&&St.render(W);let Ut=x.toneMapping;x.toneMapping=Jn;let Vt=X.viewport;if(X.viewport!==void 0&&(X.viewport=void 0),d.setupLightsView(X),Q===!0&&D.setGlobalState(x.clippingPlanes,X),Qs(w,W,X),E.updateMultisampleRenderTarget(ut),E.updateRenderTargetMipmap(ut),ot.has("WEBGL_multisampled_render_to_texture")===!1){let Xt=!1;for(let Nt=0,te=F.length;Nt<te;Nt++){let he=F[Nt],fe=he.object,ze=he.geometry,ne=he.material,Ft=he.group;if(ne.side===Ve&&fe.layers.test(X.layers)){let yn=ne.side;ne.side=Ne,ne.needsUpdate=!0,m2(fe,W,X,ze,ne,Ft),ne.side=yn,ne.needsUpdate=!0,Xt=!0}}Xt===!0&&(E.updateMultisampleRenderTarget(ut),E.updateRenderTargetMipmap(ut))}x.setRenderTarget(Dt),x.setClearColor(N,G),Vt!==void 0&&(X.viewport=Vt),x.toneMapping=Ut}function Qs(w,F,W){let X=F.isScene===!0?F.overrideMaterial:null;for(let O=0,ut=w.length;O<ut;O++){let wt=w[O],Dt=wt.object,Ut=wt.geometry,Vt=X===null?wt.material:X,Xt=wt.group;Dt.layers.test(W.layers)&&m2(Dt,F,W,Ut,Vt,Xt)}}function m2(w,F,W,X,O,ut){w.onBeforeRender(x,F,W,X,O,ut),w.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),O.onBeforeRender(x,F,W,X,w,ut),O.transparent===!0&&O.side===Ve&&O.forceSinglePass===!1?(O.side=Ne,O.needsUpdate=!0,x.renderBufferDirect(W,F,X,O,w,ut),O.side=$n,O.needsUpdate=!0,x.renderBufferDirect(W,F,X,O,w,ut),O.side=Ve):x.renderBufferDirect(W,F,X,O,w,ut),w.onAfterRender(x,F,W,X,O,ut)}function js(w,F,W){F.isScene!==!0&&(F=Yt);let X=Tt.get(w),O=d.state.lights,ut=d.state.shadowsArray,wt=O.state.version,Dt=Rt.getParameters(w,O.state,ut,F,W),Ut=Rt.getProgramCacheKey(Dt),Vt=X.programs;X.environment=w.isMeshStandardMaterial?F.environment:null,X.fog=F.fog,X.envMap=(w.isMeshStandardMaterial?V:S).get(w.envMap||X.environment),X.envMapRotation=X.environment!==null&&w.envMap===null?F.environmentRotation:w.envMapRotation,Vt===void 0&&(w.addEventListener("dispose",kt),Vt=new Map,X.programs=Vt);let Xt=Vt.get(Ut);if(Xt!==void 0){if(X.currentProgram===Xt&&X.lightsStateVersion===wt)return _2(w,Dt),Xt}else Dt.uniforms=Rt.getUniforms(w),w.onBeforeCompile(Dt,x),Xt=Rt.acquireProgram(Dt,Ut),Vt.set(Ut,Xt),X.uniforms=Dt.uniforms;let Nt=X.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(Nt.clippingPlanes=D.uniform),_2(w,Dt),X.needsLights=Rl(w),X.lightsStateVersion=wt,X.needsLights&&(Nt.ambientLightColor.value=O.state.ambient,Nt.lightProbe.value=O.state.probe,Nt.directionalLights.value=O.state.directional,Nt.directionalLightShadows.value=O.state.directionalShadow,Nt.spotLights.value=O.state.spot,Nt.spotLightShadows.value=O.state.spotShadow,Nt.rectAreaLights.value=O.state.rectArea,Nt.ltc_1.value=O.state.rectAreaLTC1,Nt.ltc_2.value=O.state.rectAreaLTC2,Nt.pointLights.value=O.state.point,Nt.pointLightShadows.value=O.state.pointShadow,Nt.hemisphereLights.value=O.state.hemi,Nt.directionalShadowMap.value=O.state.directionalShadowMap,Nt.directionalShadowMatrix.value=O.state.directionalShadowMatrix,Nt.spotShadowMap.value=O.state.spotShadowMap,Nt.spotLightMatrix.value=O.state.spotLightMatrix,Nt.spotLightMap.value=O.state.spotLightMap,Nt.pointShadowMap.value=O.state.pointShadowMap,Nt.pointShadowMatrix.value=O.state.pointShadowMatrix),X.currentProgram=Xt,X.uniformsList=null,Xt}function g2(w){if(w.uniformsList===null){let F=w.currentProgram.getUniforms();w.uniformsList=ji.seqWithValue(F.seq,w.uniforms)}return w.uniformsList}function _2(w,F){let W=Tt.get(w);W.outputColorSpace=F.outputColorSpace,W.batching=F.batching,W.batchingColor=F.batchingColor,W.instancing=F.instancing,W.instancingColor=F.instancingColor,W.instancingMorph=F.instancingMorph,W.skinning=F.skinning,W.morphTargets=F.morphTargets,W.morphNormals=F.morphNormals,W.morphColors=F.morphColors,W.morphTargetsCount=F.morphTargetsCount,W.numClippingPlanes=F.numClippingPlanes,W.numIntersection=F.numClipIntersection,W.vertexAlphas=F.vertexAlphas,W.vertexTangents=F.vertexTangents,W.toneMapping=F.toneMapping}function Al(w,F,W,X,O){F.isScene!==!0&&(F=Yt),E.resetTextureUnits();let ut=F.fog,wt=X.isMeshStandardMaterial?F.environment:null,Dt=P===null?x.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:hs,Ut=(X.isMeshStandardMaterial?V:S).get(X.envMap||wt),Vt=X.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,Xt=!!W.attributes.tangent&&(!!X.normalMap||X.anisotropy>0),Nt=!!W.morphAttributes.position,te=!!W.morphAttributes.normal,he=!!W.morphAttributes.color,fe=Jn;X.toneMapped&&(P===null||P.isXRRenderTarget===!0)&&(fe=x.toneMapping);let ze=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,ne=ze!==void 0?ze.length:0,Ft=Tt.get(X),yn=d.state.lights;if(Q===!0&&(lt===!0||w!==y)){let Ke=w===y&&X.id===b;D.setState(X,w,Ke)}let ie=!1;X.version===Ft.__version?(Ft.needsLights&&Ft.lightsStateVersion!==yn.state.version||Ft.outputColorSpace!==Dt||O.isBatchedMesh&&Ft.batching===!1||!O.isBatchedMesh&&Ft.batching===!0||O.isBatchedMesh&&Ft.batchingColor===!0&&O.colorTexture===null||O.isBatchedMesh&&Ft.batchingColor===!1&&O.colorTexture!==null||O.isInstancedMesh&&Ft.instancing===!1||!O.isInstancedMesh&&Ft.instancing===!0||O.isSkinnedMesh&&Ft.skinning===!1||!O.isSkinnedMesh&&Ft.skinning===!0||O.isInstancedMesh&&Ft.instancingColor===!0&&O.instanceColor===null||O.isInstancedMesh&&Ft.instancingColor===!1&&O.instanceColor!==null||O.isInstancedMesh&&Ft.instancingMorph===!0&&O.morphTexture===null||O.isInstancedMesh&&Ft.instancingMorph===!1&&O.morphTexture!==null||Ft.envMap!==Ut||X.fog===!0&&Ft.fog!==ut||Ft.numClippingPlanes!==void 0&&(Ft.numClippingPlanes!==D.numPlanes||Ft.numIntersection!==D.numIntersection)||Ft.vertexAlphas!==Vt||Ft.vertexTangents!==Xt||Ft.morphTargets!==Nt||Ft.morphNormals!==te||Ft.morphColors!==he||Ft.toneMapping!==fe||Ft.morphTargetsCount!==ne)&&(ie=!0):(ie=!0,Ft.__version=X.version);let nn=Ft.currentProgram;ie===!0&&(nn=js(X,F,O));let Ai=!1,We=!1,gs=!1,pe=nn.getUniforms(),un=Ft.uniforms;if(dt.useProgram(nn.program)&&(Ai=!0,We=!0,gs=!0),X.id!==b&&(b=X.id,We=!0),Ai||y!==w){dt.buffers.depth.getReversed()?(j.copy(w.projectionMatrix),U0(j),N0(j),pe.setValue(C,"projectionMatrix",j)):pe.setValue(C,"projectionMatrix",w.projectionMatrix),pe.setValue(C,"viewMatrix",w.matrixWorldInverse);let Bn=pe.map.cameraPosition;Bn!==void 0&&Bn.setValue(C,Pt.setFromMatrixPosition(w.matrixWorld)),At.logarithmicDepthBuffer&&pe.setValue(C,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(X.isMeshPhongMaterial||X.isMeshToonMaterial||X.isMeshLambertMaterial||X.isMeshBasicMaterial||X.isMeshStandardMaterial||X.isShaderMaterial)&&pe.setValue(C,"isOrthographic",w.isOrthographicCamera===!0),y!==w&&(y=w,We=!0,gs=!0)}if(O.isSkinnedMesh){pe.setOptional(C,O,"bindMatrix"),pe.setOptional(C,O,"bindMatrixInverse");let Ke=O.skeleton;Ke&&(Ke.boneTexture===null&&Ke.computeBoneTexture(),pe.setValue(C,"boneTexture",Ke.boneTexture,E))}O.isBatchedMesh&&(pe.setOptional(C,O,"batchingTexture"),pe.setValue(C,"batchingTexture",O._matricesTexture,E),pe.setOptional(C,O,"batchingIdTexture"),pe.setValue(C,"batchingIdTexture",O._indirectTexture,E),pe.setOptional(C,O,"batchingColorTexture"),O._colorsTexture!==null&&pe.setValue(C,"batchingColorTexture",O._colorsTexture,E));let _s=W.morphAttributes;if((_s.position!==void 0||_s.normal!==void 0||_s.color!==void 0)&&bt.update(O,W,nn),(We||Ft.receiveShadow!==O.receiveShadow)&&(Ft.receiveShadow=O.receiveShadow,pe.setValue(C,"receiveShadow",O.receiveShadow)),X.isMeshGouraudMaterial&&X.envMap!==null&&(un.envMap.value=Ut,un.flipEnvMap.value=Ut.isCubeTexture&&Ut.isRenderTargetTexture===!1?-1:1),X.isMeshStandardMaterial&&X.envMap===null&&F.environment!==null&&(un.envMapIntensity.value=F.environmentIntensity),We&&(pe.setValue(C,"toneMappingExposure",x.toneMappingExposure),Ft.needsLights&&Cl(un,gs),ut&&X.fog===!0&&xt.refreshFogUniforms(un,ut),xt.refreshMaterialUniforms(un,X,q,it,d.state.transmissionRenderTarget[w.id]),ji.upload(C,g2(Ft),un,E)),X.isShaderMaterial&&X.uniformsNeedUpdate===!0&&(ji.upload(C,g2(Ft),un,E),X.uniformsNeedUpdate=!1),X.isSpriteMaterial&&pe.setValue(C,"center",O.center),pe.setValue(C,"modelViewMatrix",O.modelViewMatrix),pe.setValue(C,"normalMatrix",O.normalMatrix),pe.setValue(C,"modelMatrix",O.matrixWorld),X.isShaderMaterial||X.isRawShaderMaterial){let Ke=X.uniformsGroups;for(let Bn=0,zn=Ke.length;Bn<zn;Bn++){let x2=Ke[Bn];U.update(x2,nn),U.bind(x2,nn)}}return nn}function Cl(w,F){w.ambientLightColor.needsUpdate=F,w.lightProbe.needsUpdate=F,w.directionalLights.needsUpdate=F,w.directionalLightShadows.needsUpdate=F,w.pointLights.needsUpdate=F,w.pointLightShadows.needsUpdate=F,w.spotLights.needsUpdate=F,w.spotLightShadows.needsUpdate=F,w.rectAreaLights.needsUpdate=F,w.hemisphereLights.needsUpdate=F}function Rl(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(w,F,W){Tt.get(w.texture).__webglTexture=F,Tt.get(w.depthTexture).__webglTexture=W;let X=Tt.get(w);X.__hasExternalTextures=!0,X.__autoAllocateDepthBuffer=W===void 0,X.__autoAllocateDepthBuffer||ot.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),X.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(w,F){let W=Tt.get(w);W.__webglFramebuffer=F,W.__useDefaultFramebuffer=F===void 0},this.setRenderTarget=function(w,F=0,W=0){P=w,T=F,R=W;let X=!0,O=null,ut=!1,wt=!1;if(w){let Ut=Tt.get(w);if(Ut.__useDefaultFramebuffer!==void 0)dt.bindFramebuffer(C.FRAMEBUFFER,null),X=!1;else if(Ut.__webglFramebuffer===void 0)E.setupRenderTarget(w);else if(Ut.__hasExternalTextures)E.rebindTextures(w,Tt.get(w.texture).__webglTexture,Tt.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let Nt=w.depthTexture;if(Ut.__boundDepthTexture!==Nt){if(Nt!==null&&Tt.has(Nt)&&(w.width!==Nt.image.width||w.height!==Nt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");E.setupDepthRenderbuffer(w)}}let Vt=w.texture;(Vt.isData3DTexture||Vt.isDataArrayTexture||Vt.isCompressedArrayTexture)&&(wt=!0);let Xt=Tt.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(Xt[F])?O=Xt[F][W]:O=Xt[F],ut=!0):w.samples>0&&E.useMultisampledRTT(w)===!1?O=Tt.get(w).__webglMultisampledFramebuffer:Array.isArray(Xt)?O=Xt[W]:O=Xt,L.copy(w.viewport),k.copy(w.scissor),z=w.scissorTest}else L.copy(Y).multiplyScalar(q).floor(),k.copy(rt).multiplyScalar(q).floor(),z=pt;if(dt.bindFramebuffer(C.FRAMEBUFFER,O)&&X&&dt.drawBuffers(w,O),dt.viewport(L),dt.scissor(k),dt.setScissorTest(z),ut){let Ut=Tt.get(w.texture);C.framebufferTexture2D(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_CUBE_MAP_POSITIVE_X+F,Ut.__webglTexture,W)}else if(wt){let Ut=Tt.get(w.texture),Vt=F||0;C.framebufferTextureLayer(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,Ut.__webglTexture,W||0,Vt)}b=-1},this.readRenderTargetPixels=function(w,F,W,X,O,ut,wt){if(!(w&&w.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Dt=Tt.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&wt!==void 0&&(Dt=Dt[wt]),Dt){dt.bindFramebuffer(C.FRAMEBUFFER,Dt);try{let Ut=w.texture,Vt=Ut.format,Xt=Ut.type;if(!At.textureFormatReadable(Vt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!At.textureTypeReadable(Xt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=w.width-X&&W>=0&&W<=w.height-O&&C.readPixels(F,W,X,O,zt.convert(Vt),zt.convert(Xt),ut)}finally{let Ut=P!==null?Tt.get(P).__webglFramebuffer:null;dt.bindFramebuffer(C.FRAMEBUFFER,Ut)}}},this.readRenderTargetPixelsAsync=async function(w,F,W,X,O,ut,wt){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Dt=Tt.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&wt!==void 0&&(Dt=Dt[wt]),Dt){let Ut=w.texture,Vt=Ut.format,Xt=Ut.type;if(!At.textureFormatReadable(Vt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!At.textureTypeReadable(Xt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(F>=0&&F<=w.width-X&&W>=0&&W<=w.height-O){dt.bindFramebuffer(C.FRAMEBUFFER,Dt);let Nt=C.createBuffer();C.bindBuffer(C.PIXEL_PACK_BUFFER,Nt),C.bufferData(C.PIXEL_PACK_BUFFER,ut.byteLength,C.STREAM_READ),C.readPixels(F,W,X,O,zt.convert(Vt),zt.convert(Xt),0);let te=P!==null?Tt.get(P).__webglFramebuffer:null;dt.bindFramebuffer(C.FRAMEBUFFER,te);let he=C.fenceSync(C.SYNC_GPU_COMMANDS_COMPLETE,0);return C.flush(),await D0(C,he,4),C.bindBuffer(C.PIXEL_PACK_BUFFER,Nt),C.getBufferSubData(C.PIXEL_PACK_BUFFER,0,ut),C.deleteBuffer(Nt),C.deleteSync(he),ut}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(w,F=null,W=0){w.isTexture!==!0&&(Rs("WebGLRenderer: copyFramebufferToTexture function signature has changed."),F=arguments[0]||null,w=arguments[1]);let X=Math.pow(2,-W),O=Math.floor(w.image.width*X),ut=Math.floor(w.image.height*X),wt=F!==null?F.x:0,Dt=F!==null?F.y:0;E.setTexture2D(w,0),C.copyTexSubImage2D(C.TEXTURE_2D,W,0,0,wt,Dt,O,ut),dt.unbindTexture()},this.copyTextureToTexture=function(w,F,W=null,X=null,O=0){w.isTexture!==!0&&(Rs("WebGLRenderer: copyTextureToTexture function signature has changed."),X=arguments[0]||null,w=arguments[1],F=arguments[2],O=arguments[3]||0,W=null);let ut,wt,Dt,Ut,Vt,Xt,Nt,te,he,fe=w.isCompressedTexture?w.mipmaps[O]:w.image;W!==null?(ut=W.max.x-W.min.x,wt=W.max.y-W.min.y,Dt=W.isBox3?W.max.z-W.min.z:1,Ut=W.min.x,Vt=W.min.y,Xt=W.isBox3?W.min.z:0):(ut=fe.width,wt=fe.height,Dt=fe.depth||1,Ut=0,Vt=0,Xt=0),X!==null?(Nt=X.x,te=X.y,he=X.z):(Nt=0,te=0,he=0);let ze=zt.convert(F.format),ne=zt.convert(F.type),Ft;F.isData3DTexture?(E.setTexture3D(F,0),Ft=C.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(E.setTexture2DArray(F,0),Ft=C.TEXTURE_2D_ARRAY):(E.setTexture2D(F,0),Ft=C.TEXTURE_2D),C.pixelStorei(C.UNPACK_FLIP_Y_WEBGL,F.flipY),C.pixelStorei(C.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),C.pixelStorei(C.UNPACK_ALIGNMENT,F.unpackAlignment);let yn=C.getParameter(C.UNPACK_ROW_LENGTH),ie=C.getParameter(C.UNPACK_IMAGE_HEIGHT),nn=C.getParameter(C.UNPACK_SKIP_PIXELS),Ai=C.getParameter(C.UNPACK_SKIP_ROWS),We=C.getParameter(C.UNPACK_SKIP_IMAGES);C.pixelStorei(C.UNPACK_ROW_LENGTH,fe.width),C.pixelStorei(C.UNPACK_IMAGE_HEIGHT,fe.height),C.pixelStorei(C.UNPACK_SKIP_PIXELS,Ut),C.pixelStorei(C.UNPACK_SKIP_ROWS,Vt),C.pixelStorei(C.UNPACK_SKIP_IMAGES,Xt);let gs=w.isDataArrayTexture||w.isData3DTexture,pe=F.isDataArrayTexture||F.isData3DTexture;if(w.isRenderTargetTexture||w.isDepthTexture){let un=Tt.get(w),_s=Tt.get(F),Ke=Tt.get(un.__renderTarget),Bn=Tt.get(_s.__renderTarget);dt.bindFramebuffer(C.READ_FRAMEBUFFER,Ke.__webglFramebuffer),dt.bindFramebuffer(C.DRAW_FRAMEBUFFER,Bn.__webglFramebuffer);for(let zn=0;zn<Dt;zn++)gs&&C.framebufferTextureLayer(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,Tt.get(w).__webglTexture,O,Xt+zn),w.isDepthTexture?(pe&&C.framebufferTextureLayer(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,Tt.get(F).__webglTexture,O,he+zn),C.blitFramebuffer(Ut,Vt,ut,wt,Nt,te,ut,wt,C.DEPTH_BUFFER_BIT,C.NEAREST)):pe?C.copyTexSubImage3D(Ft,O,Nt,te,he+zn,Ut,Vt,ut,wt):C.copyTexSubImage2D(Ft,O,Nt,te,he+zn,Ut,Vt,ut,wt);dt.bindFramebuffer(C.READ_FRAMEBUFFER,null),dt.bindFramebuffer(C.DRAW_FRAMEBUFFER,null)}else pe?w.isDataTexture||w.isData3DTexture?C.texSubImage3D(Ft,O,Nt,te,he,ut,wt,Dt,ze,ne,fe.data):F.isCompressedArrayTexture?C.compressedTexSubImage3D(Ft,O,Nt,te,he,ut,wt,Dt,ze,fe.data):C.texSubImage3D(Ft,O,Nt,te,he,ut,wt,Dt,ze,ne,fe):w.isDataTexture?C.texSubImage2D(C.TEXTURE_2D,O,Nt,te,ut,wt,ze,ne,fe.data):w.isCompressedTexture?C.compressedTexSubImage2D(C.TEXTURE_2D,O,Nt,te,fe.width,fe.height,ze,fe.data):C.texSubImage2D(C.TEXTURE_2D,O,Nt,te,ut,wt,ze,ne,fe);C.pixelStorei(C.UNPACK_ROW_LENGTH,yn),C.pixelStorei(C.UNPACK_IMAGE_HEIGHT,ie),C.pixelStorei(C.UNPACK_SKIP_PIXELS,nn),C.pixelStorei(C.UNPACK_SKIP_ROWS,Ai),C.pixelStorei(C.UNPACK_SKIP_IMAGES,We),O===0&&F.generateMipmaps&&C.generateMipmap(Ft),dt.unbindTexture()},this.copyTextureToTexture3D=function(w,F,W=null,X=null,O=0){return w.isTexture!==!0&&(Rs("WebGLRenderer: copyTextureToTexture3D function signature has changed."),W=arguments[0]||null,X=arguments[1]||null,w=arguments[2],F=arguments[3],O=arguments[4]||0),Rs('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(w,F,W,X,O)},this.initRenderTarget=function(w){Tt.get(w).__webglFramebuffer===void 0&&E.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?E.setTextureCube(w,0):w.isData3DTexture?E.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?E.setTexture2DArray(w,0):E.setTexture2D(w,0),dt.unbindTexture()},this.resetState=function(){T=0,R=0,P=null,dt.reset(),ee.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Rn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=Qt._getDrawingBufferColorSpace(t),e.unpackColorSpace=Qt._getUnpackColorSpace()}},eo=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new Bt(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},no=class extends ge{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ge,this.environmentIntensity=1,this.environmentRotation=new Ge,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}},io=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=n1,this.updateRanges=[],this.version=0,this.uuid=mn()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=mn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=mn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Fe=new I,zs=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Fe.fromBufferAttribute(this,e),Fe.applyMatrix4(t),this.setXYZ(e,Fe.x,Fe.y,Fe.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Fe.fromBufferAttribute(this,e),Fe.applyNormalMatrix(t),this.setXYZ(e,Fe.x,Fe.y,Fe.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Fe.fromBufferAttribute(this,e),Fe.transformDirection(t),this.setXYZ(e,Fe.x,Fe.y,Fe.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=an(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=oe(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=oe(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=oe(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=oe(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=oe(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=an(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=an(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=an(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=an(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=oe(e,this.array),n=oe(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=oe(e,this.array),n=oe(n,this.array),s=oe(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=oe(e,this.array),n=oe(n,this.array),s=oe(s,this.array),r=oe(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new be(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},ks=class extends _n{static get type(){return"SpriteMaterial"}constructor(t){super(),this.isSpriteMaterial=!0,this.color=new Bt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Ss=new I,Gi=new I,Wi=new I,Xi=new at,bs=new at,rl=new Kt,Mr=new I,ws=new I,Sr=new I,xc=new at,ca=new at,vc=new at,so=class extends ge{constructor(t=new ks){if(super(),this.isSprite=!0,this.type="Sprite",Hi===void 0){Hi=new le;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new io(e,5);Hi.setIndex([0,1,2,0,2,3]),Hi.setAttribute("position",new zs(n,3,0,!1)),Hi.setAttribute("uv",new zs(n,2,3,!1))}this.geometry=Hi,this.material=t,this.center=new at(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Gi.setFromMatrixScale(this.matrixWorld),rl.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Wi.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Gi.multiplyScalar(-Wi.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let o=this.center;br(Mr.set(-.5,-.5,0),Wi,o,Gi,s,r),br(ws.set(.5,-.5,0),Wi,o,Gi,s,r),br(Sr.set(.5,.5,0),Wi,o,Gi,s,r),xc.set(0,0),ca.set(1,0),vc.set(1,1);let a=t.ray.intersectTriangle(Mr,ws,Sr,!1,Ss);if(a===null&&(br(ws.set(-.5,.5,0),Wi,o,Gi,s,r),ca.set(0,1),a=t.ray.intersectTriangle(Mr,Sr,ws,!1,Ss),a===null))return;let c=t.ray.origin.distanceTo(Ss);c<t.near||c>t.far||e.push({distance:c,point:Ss.clone(),uv:Cn.getInterpolation(Ss,Mr,ws,Sr,xc,ca,vc,new at),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}};v1=class extends He{constructor(t=null,e=1,n=1,s,r,o,a,c,l=Ye,h=Ye,u,f){super(null,o,a,c,l,h,s,r,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Vs=class extends be{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},qi=new Kt,yc=new Kt,wr=[],Mc=new Dn,If=new Kt,Ts=new It,Es=new Un,Nn=class extends It{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Vs(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,If)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Dn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,qi),Mc.copy(t.boundingBox).applyMatrix4(qi),this.boundingBox.union(Mc)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Un),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,qi),Es.copy(t.boundingSphere).applyMatrix4(qi),this.boundingSphere.union(Es)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Ts.geometry=this.geometry,Ts.material=this.material,Ts.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Es.copy(this.boundingSphere),Es.applyMatrix4(n),t.ray.intersectsSphere(Es)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,qi),yc.multiplyMatrices(n,qi),Ts.matrixWorld=yc,Ts.raycast(t,wr);for(let o=0,a=wr.length;o<a;o++){let c=wr[o];c.instanceId=r,c.object=this,e.push(c)}wr.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Vs(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new v1(new Float32Array(s*this.count),s,this.count,K1,pn));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*t;r[c]=a,r.set(n,c+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}},Hs=class extends _n{static get type(){return"LineBasicMaterial"}constructor(t){super(),this.isLineBasicMaterial=!0,this.color=new Bt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},ro=new I,oo=new I,Sc=new Kt,As=new rs,Tr=new Un,la=new I,bc=new I,y1=class extends ge{constructor(t=new le,e=new Hs){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)ro.fromBufferAttribute(e,s-1),oo.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=ro.distanceTo(oo);t.setAttribute("lineDistance",new Jt(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Tr.copy(n.boundingSphere),Tr.applyMatrix4(s),Tr.radius+=r,t.ray.intersectsSphere(Tr)===!1)return;Sc.copy(s).invert(),As.copy(t.ray).applyMatrix4(Sc);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){let p=Math.max(0,o.start),g=Math.min(h.count,o.start+o.count);for(let _=p,m=g-1;_<m;_+=l){let d=h.getX(_),M=h.getX(_+1),v=Er(this,t,As,c,d,M);v&&e.push(v)}if(this.isLineLoop){let _=h.getX(g-1),m=h.getX(p),d=Er(this,t,As,c,_,m);d&&e.push(d)}}else{let p=Math.max(0,o.start),g=Math.min(f.count,o.start+o.count);for(let _=p,m=g-1;_<m;_+=l){let d=Er(this,t,As,c,_,_+1);d&&e.push(d)}if(this.isLineLoop){let _=Er(this,t,As,c,g-1,p);_&&e.push(_)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};wc=new I,Tc=new I,ao=class extends y1{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)wc.fromBufferAttribute(e,s),Tc.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+wc.distanceTo(Tc);t.setAttribute("lineDistance",new Jt(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},yi=class extends _n{static get type(){return"PointsMaterial"}constructor(t){super(),this.isPointsMaterial=!0,this.color=new Bt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Ec=new Kt,M1=new rs,Ar=new Un,Cr=new I,as=class extends ge{constructor(t=new le,e=new yi){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ar.copy(n.boundingSphere),Ar.applyMatrix4(s),Ar.radius+=r,t.ray.intersectsSphere(Ar)===!1)return;Ec.copy(s).invert(),M1.copy(t.ray).applyMatrix4(Ec);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,u=n.attributes.position;if(l!==null){let f=Math.max(0,o.start),p=Math.min(l.count,o.start+o.count);for(let g=f,_=p;g<_;g++){let m=l.getX(g);Cr.fromBufferAttribute(u,m),Ac(Cr,m,c,s,t,e,this)}}else{let f=Math.max(0,o.start),p=Math.min(u.count,o.start+o.count);for(let g=f,_=p;g<_;g++)Cr.fromBufferAttribute(u,g),Ac(Cr,g,c,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};cs=class extends He{constructor(t,e,n,s,r,o,a,c,l){super(t,e,n,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},je=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=n[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===o)return s/(r-1);let h=n[s],f=n[s+1]-h,p=(o-h)/f;return(s+p)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=e||(o.isVector2?new at:new I);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){let n=new I,s=[],r=[],o=[],a=new I,c=new Kt;for(let p=0;p<=t;p++){let g=p/t;s[p]=this.getTangentAt(g,new I)}r[0]=new I,o[0]=new I;let l=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=l&&(l=h,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),f<=l&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let p=1;p<=t;p++){if(r[p]=r[p-1].clone(),o[p]=o[p-1].clone(),a.crossVectors(s[p-1],s[p]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(Ce(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(c.makeRotationAxis(a,g))}o[p].crossVectors(s[p],r[p])}if(e===!0){let p=Math.acos(Ce(r[0].dot(r[t]),-1,1));p/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(p=-p);for(let g=1;g<=t;g++)r[g].applyMatrix4(c.makeRotationAxis(s[g],p*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},Gs=class extends je{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new at){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=c-this.aX,p=l-this.aY;c=f*h-p*u+this.aX,l=f*u+p*h+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},S1=class extends Gs{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};Rr=new I,ha=new i2,ua=new i2,da=new i2,b1=class extends je{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new I){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,h;this.closed||a>0?l=s[(a-1)%r]:(Rr.subVectors(s[0],s[1]).add(s[0]),l=Rr);let u=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(Rr.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Rr),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,g=Math.pow(l.distanceToSquared(u),p),_=Math.pow(u.distanceToSquared(f),p),m=Math.pow(f.distanceToSquared(h),p);_<1e-4&&(_=1),g<1e-4&&(g=_),m<1e-4&&(m=_),ha.initNonuniformCatmullRom(l.x,u.x,f.x,h.x,g,_,m),ua.initNonuniformCatmullRom(l.y,u.y,f.y,h.y,g,_,m),da.initNonuniformCatmullRom(l.z,u.z,f.z,h.z,g,_,m)}else this.curveType==="catmullrom"&&(ha.initCatmullRom(l.x,u.x,f.x,h.x,this.tension),ua.initCatmullRom(l.y,u.y,f.y,h.y,this.tension),da.initCatmullRom(l.z,u.z,f.z,h.z,this.tension));return n.set(ha.calc(c),ua.calc(c),da.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new I().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};co=class extends je{constructor(t=new at,e=new at,n=new at,s=new at){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new at){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Us(t,s.x,r.x,o.x,a.x),Us(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},w1=class extends je{constructor(t=new I,e=new I,n=new I,s=new I){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new I){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Us(t,s.x,r.x,o.x,a.x),Us(t,s.y,r.y,o.y,a.y),Us(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},lo=class extends je{constructor(t=new at,e=new at){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new at){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new at){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},T1=class extends je{constructor(t=new I,e=new I){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new I){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new I){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ho=class extends je{constructor(t=new at,e=new at,n=new at){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new at){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Ds(t,s.x,r.x,o.x),Ds(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},E1=class extends je{constructor(t=new I,e=new I,n=new I){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new I){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Ds(t,s.x,r.x,o.x),Ds(t,s.y,r.y,o.y),Ds(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},uo=class extends je{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new at){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return n.set(Cc(a,c.x,l.x,h.x,u.x),Cc(a,c.y,l.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new at().fromArray(s))}return this}},A1=Object.freeze({__proto__:null,ArcCurve:S1,CatmullRomCurve3:b1,CubicBezierCurve:co,CubicBezierCurve3:w1,EllipseCurve:Gs,LineCurve:lo,LineCurve3:T1,QuadraticBezierCurve:ho,QuadraticBezierCurve3:E1,SplineCurve:uo}),C1=class extends je{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new A1[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,c=o.getPoints(a);for(let l=0;l<c.length;l++){let h=c[l];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new A1[s.type]().fromJSON(s))}return this}},Ws=class extends C1{constructor(t){super(),this.type="Path",this.currentPoint=new at,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new lo(this.currentPoint.clone(),new at(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new ho(this.currentPoint.clone(),new at(t,e),new at(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){let a=new co(this.currentPoint.clone(),new at(t,e),new at(n,s),new at(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new uo(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+a,e+c,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+l,e+h,n,s,r,o,a,c),this}absellipse(t,e,n,s,r,o,a,c){let l=new Gs(t,e,n,s,r,o,a,c);if(this.curves.length>0){let u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},R1=class i extends le{constructor(t=[new at(0,-.5),new at(.5,0),new at(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=Ce(s,0,Math.PI*2);let r=[],o=[],a=[],c=[],l=[],h=1/e,u=new I,f=new at,p=new I,g=new I,_=new I,m=0,d=0;for(let M=0;M<=t.length-1;M++)switch(M){case 0:m=t[M+1].x-t[M].x,d=t[M+1].y-t[M].y,p.x=d*1,p.y=-m,p.z=d*0,_.copy(p),p.normalize(),c.push(p.x,p.y,p.z);break;case t.length-1:c.push(_.x,_.y,_.z);break;default:m=t[M+1].x-t[M].x,d=t[M+1].y-t[M].y,p.x=d*1,p.y=-m,p.z=d*0,g.copy(p),p.x+=_.x,p.y+=_.y,p.z+=_.z,p.normalize(),c.push(p.x,p.y,p.z),_.copy(g)}for(let M=0;M<=e;M++){let v=n+M*h*s,x=Math.sin(v),A=Math.cos(v);for(let T=0;T<=t.length-1;T++){u.x=t[T].x*x,u.y=t[T].y,u.z=t[T].x*A,o.push(u.x,u.y,u.z),f.x=M/e,f.y=T/(t.length-1),a.push(f.x,f.y);let R=c[3*T+0]*x,P=c[3*T+1],b=c[3*T+0]*A;l.push(R,P,b)}}for(let M=0;M<e;M++)for(let v=0;v<t.length-1;v++){let x=v+M*t.length,A=x,T=x+t.length,R=x+t.length+1,P=x+1;r.push(A,T,P),r.push(R,P,T)}this.setIndex(r),this.setAttribute("position",new Jt(o,3)),this.setAttribute("uv",new Jt(a,2)),this.setAttribute("normal",new Jt(l,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}},fo=class i extends R1{constructor(t=1,e=1,n=4,s=8){let r=new Ws;r.absarc(0,-e/2,t,Math.PI*1.5,0),r.absarc(0,e/2,t,0,Math.PI*.5),super(r.getPoints(n),s),this.type="CapsuleGeometry",this.parameters={radius:t,length:e,capSegments:n,radialSegments:s}}static fromJSON(t){return new i(t.radius,t.length,t.capSegments,t.radialSegments)}},tn=class i extends le{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],f=[],p=[],g=0,_=[],m=n/2,d=0;M(),o===!1&&(t>0&&v(!0),e>0&&v(!1)),this.setIndex(h),this.setAttribute("position",new Jt(u,3)),this.setAttribute("normal",new Jt(f,3)),this.setAttribute("uv",new Jt(p,2));function M(){let x=new I,A=new I,T=0,R=(e-t)/n;for(let P=0;P<=r;P++){let b=[],y=P/r,L=y*(e-t)+t;for(let k=0;k<=s;k++){let z=k/s,N=z*c+a,G=Math.sin(N),H=Math.cos(N);A.x=L*G,A.y=-y*n+m,A.z=L*H,u.push(A.x,A.y,A.z),x.set(G,R,H).normalize(),f.push(x.x,x.y,x.z),p.push(z,1-y),b.push(g++)}_.push(b)}for(let P=0;P<s;P++)for(let b=0;b<r;b++){let y=_[b][P],L=_[b+1][P],k=_[b+1][P+1],z=_[b][P+1];(t>0||b!==0)&&(h.push(y,L,z),T+=3),(e>0||b!==r-1)&&(h.push(L,k,z),T+=3)}l.addGroup(d,T,0),d+=T}function v(x){let A=g,T=new at,R=new I,P=0,b=x===!0?t:e,y=x===!0?1:-1;for(let k=1;k<=s;k++)u.push(0,m*y,0),f.push(0,y,0),p.push(.5,.5),g++;let L=g;for(let k=0;k<=s;k++){let N=k/s*c+a,G=Math.cos(N),H=Math.sin(N);R.x=b*H,R.y=m*y,R.z=b*G,u.push(R.x,R.y,R.z),f.push(0,y,0),T.x=G*.5+.5,T.y=H*.5*y+.5,p.push(T.x,T.y),g++}for(let k=0;k<s;k++){let z=A+k,N=L+k;x===!0?h.push(N,N+1,z):h.push(N+1,N,z),P+=3}l.addGroup(d,P,x===!0?1:2),d+=P}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},po=class i extends tn{constructor(t=1,e=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},I1=class i extends le{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],o=[];a(s),l(n),h(),this.setAttribute("position",new Jt(r,3)),this.setAttribute("normal",new Jt(r.slice(),3)),this.setAttribute("uv",new Jt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(M){let v=new I,x=new I,A=new I;for(let T=0;T<e.length;T+=3)p(e[T+0],v),p(e[T+1],x),p(e[T+2],A),c(v,x,A,M)}function c(M,v,x,A){let T=A+1,R=[];for(let P=0;P<=T;P++){R[P]=[];let b=M.clone().lerp(x,P/T),y=v.clone().lerp(x,P/T),L=T-P;for(let k=0;k<=L;k++)k===0&&P===T?R[P][k]=b:R[P][k]=b.clone().lerp(y,k/L)}for(let P=0;P<T;P++)for(let b=0;b<2*(T-P)-1;b++){let y=Math.floor(b/2);b%2===0?(f(R[P][y+1]),f(R[P+1][y]),f(R[P][y])):(f(R[P][y+1]),f(R[P+1][y+1]),f(R[P+1][y]))}}function l(M){let v=new I;for(let x=0;x<r.length;x+=3)v.x=r[x+0],v.y=r[x+1],v.z=r[x+2],v.normalize().multiplyScalar(M),r[x+0]=v.x,r[x+1]=v.y,r[x+2]=v.z}function h(){let M=new I;for(let v=0;v<r.length;v+=3){M.x=r[v+0],M.y=r[v+1],M.z=r[v+2];let x=m(M)/2/Math.PI+.5,A=d(M)/Math.PI+.5;o.push(x,1-A)}g(),u()}function u(){for(let M=0;M<o.length;M+=6){let v=o[M+0],x=o[M+2],A=o[M+4],T=Math.max(v,x,A),R=Math.min(v,x,A);T>.9&&R<.1&&(v<.2&&(o[M+0]+=1),x<.2&&(o[M+2]+=1),A<.2&&(o[M+4]+=1))}}function f(M){r.push(M.x,M.y,M.z)}function p(M,v){let x=M*3;v.x=t[x+0],v.y=t[x+1],v.z=t[x+2]}function g(){let M=new I,v=new I,x=new I,A=new I,T=new at,R=new at,P=new at;for(let b=0,y=0;b<r.length;b+=9,y+=6){M.set(r[b+0],r[b+1],r[b+2]),v.set(r[b+3],r[b+4],r[b+5]),x.set(r[b+6],r[b+7],r[b+8]),T.set(o[y+0],o[y+1]),R.set(o[y+2],o[y+3]),P.set(o[y+4],o[y+5]),A.copy(M).add(v).add(x).divideScalar(3);let L=m(A);_(T,y+0,M,L),_(R,y+2,v,L),_(P,y+4,x,L)}}function _(M,v,x,A){A<0&&M.x===1&&(o[v]=M.x-1),x.x===0&&x.z===0&&(o[v]=A/2/Math.PI+.5)}function m(M){return Math.atan2(M.z,-M.x)}function d(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.details)}},Ir=new I,Pr=new I,fa=new I,Lr=new Cn,mo=class extends le{constructor(t=null,e=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:t,thresholdAngle:e},t!==null){let s=Math.pow(10,4),r=Math.cos(Ki*e),o=t.getIndex(),a=t.getAttribute("position"),c=o?o.count:a.count,l=[0,0,0],h=["a","b","c"],u=new Array(3),f={},p=[];for(let g=0;g<c;g+=3){o?(l[0]=o.getX(g),l[1]=o.getX(g+1),l[2]=o.getX(g+2)):(l[0]=g,l[1]=g+1,l[2]=g+2);let{a:_,b:m,c:d}=Lr;if(_.fromBufferAttribute(a,l[0]),m.fromBufferAttribute(a,l[1]),d.fromBufferAttribute(a,l[2]),Lr.getNormal(fa),u[0]=`${Math.round(_.x*s)},${Math.round(_.y*s)},${Math.round(_.z*s)}`,u[1]=`${Math.round(m.x*s)},${Math.round(m.y*s)},${Math.round(m.z*s)}`,u[2]=`${Math.round(d.x*s)},${Math.round(d.y*s)},${Math.round(d.z*s)}`,!(u[0]===u[1]||u[1]===u[2]||u[2]===u[0]))for(let M=0;M<3;M++){let v=(M+1)%3,x=u[M],A=u[v],T=Lr[h[M]],R=Lr[h[v]],P=`${x}_${A}`,b=`${A}_${x}`;b in f&&f[b]?(fa.dot(f[b].normal)<=r&&(p.push(T.x,T.y,T.z),p.push(R.x,R.y,R.z)),f[b]=null):P in f||(f[P]={index0:l[M],index1:l[v],normal:fa.clone()})}}for(let g in f)if(f[g]){let{index0:_,index1:m}=f[g];Ir.fromBufferAttribute(a,_),Pr.fromBufferAttribute(a,m),p.push(Ir.x,Ir.y,Ir.z),p.push(Pr.x,Pr.y,Pr.z)}this.setAttribute("position",new Jt(p,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}},jn=class extends Ws{constructor(t){super(t),this.uuid=mn(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new Ws().fromJSON(s))}return this}},Bf={triangulate:function(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=ol(i,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,c,l,h,u,f,p;if(n&&(r=Gf(i,t,r,e)),i.length>80*e){a=l=i[0],c=h=i[1];for(let g=e;g<s;g+=e)u=i[g],f=i[g+1],u<a&&(a=u),f<c&&(c=f),u>l&&(l=u),f>h&&(h=f);p=Math.max(l-a,h-c),p=p!==0?32767/p:0}return Xs(r,o,e,a,c,p,0),o}};gn=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];Ic(t),Pc(n,t);let o=t.length;e.forEach(Ic);for(let c=0;c<e.length;c++)s.push(o),o+=e[c].length,Pc(n,e[c]);let a=Bf.triangulate(n,s);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}};go=class i extends le{constructor(t=new jn([new at(.5,.5),new at(-.5,.5),new at(-.5,-.5),new at(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let a=0,c=t.length;a<c;a++){let l=t[a];o(l)}this.setAttribute("position",new Jt(s,3)),this.setAttribute("uv",new Jt(r,2)),this.computeVertexNormals();function o(a){let c=[],l=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,p=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:p-.1,_=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,d=e.extrudePath,M=e.UVGenerator!==void 0?e.UVGenerator:e4,v,x=!1,A,T,R,P;d&&(v=d.getSpacedPoints(h),x=!0,f=!1,A=d.computeFrenetFrames(h,!1),T=new I,R=new I,P=new I),f||(m=0,p=0,g=0,_=0);let b=a.extractPoints(l),y=b.shape,L=b.holes;if(!gn.isClockWise(y)){y=y.reverse();for(let tt=0,st=L.length;tt<st;tt++){let C=L[tt];gn.isClockWise(C)&&(L[tt]=C.reverse())}}let z=gn.triangulateShape(y,L),N=y;for(let tt=0,st=L.length;tt<st;tt++){let C=L[tt];y=y.concat(C)}function G(tt,st,C){return st||console.error("THREE.ExtrudeGeometry: vec does not exist"),tt.clone().addScaledVector(st,C)}let H=y.length,it=z.length;function q(tt,st,C){let _t,ot,At,dt=tt.x-st.x,Ot=tt.y-st.y,Tt=C.x-tt.x,E=C.y-tt.y,S=dt*dt+Ot*Ot,V=dt*E-Ot*Tt;if(Math.abs(V)>Number.EPSILON){let $=Math.sqrt(S),et=Math.sqrt(Tt*Tt+E*E),K=st.x-Ot/$,Rt=st.y+dt/$,xt=C.x-E/et,Et=C.y+Tt/et,Wt=((xt-K)*E-(Et-Rt)*Tt)/(dt*E-Ot*Tt);_t=K+dt*Wt-tt.x,ot=Rt+Ot*Wt-tt.y;let D=_t*_t+ot*ot;if(D<=2)return new at(_t,ot);At=Math.sqrt(D/2)}else{let $=!1;dt>Number.EPSILON?Tt>Number.EPSILON&&($=!0):dt<-Number.EPSILON?Tt<-Number.EPSILON&&($=!0):Math.sign(Ot)===Math.sign(E)&&($=!0),$?(_t=-Ot,ot=dt,At=Math.sqrt(S)):(_t=dt,ot=Ot,At=Math.sqrt(S/2))}return new at(_t/At,ot/At)}let ct=[];for(let tt=0,st=N.length,C=st-1,_t=tt+1;tt<st;tt++,C++,_t++)C===st&&(C=0),_t===st&&(_t=0),ct[tt]=q(N[tt],N[C],N[_t]);let ft=[],Y,rt=ct.concat();for(let tt=0,st=L.length;tt<st;tt++){let C=L[tt];Y=[];for(let _t=0,ot=C.length,At=ot-1,dt=_t+1;_t<ot;_t++,At++,dt++)At===ot&&(At=0),dt===ot&&(dt=0),Y[_t]=q(C[_t],C[At],C[dt]);ft.push(Y),rt=rt.concat(Y)}for(let tt=0;tt<m;tt++){let st=tt/m,C=p*Math.cos(st*Math.PI/2),_t=g*Math.sin(st*Math.PI/2)+_;for(let ot=0,At=N.length;ot<At;ot++){let dt=G(N[ot],ct[ot],_t);j(dt.x,dt.y,-C)}for(let ot=0,At=L.length;ot<At;ot++){let dt=L[ot];Y=ft[ot];for(let Ot=0,Tt=dt.length;Ot<Tt;Ot++){let E=G(dt[Ot],Y[Ot],_t);j(E.x,E.y,-C)}}}let pt=g+_;for(let tt=0;tt<H;tt++){let st=f?G(y[tt],rt[tt],pt):y[tt];x?(R.copy(A.normals[0]).multiplyScalar(st.x),T.copy(A.binormals[0]).multiplyScalar(st.y),P.copy(v[0]).add(R).add(T),j(P.x,P.y,P.z)):j(st.x,st.y,0)}for(let tt=1;tt<=h;tt++)for(let st=0;st<H;st++){let C=f?G(y[st],rt[st],pt):y[st];x?(R.copy(A.normals[tt]).multiplyScalar(C.x),T.copy(A.binormals[tt]).multiplyScalar(C.y),P.copy(v[tt]).add(R).add(T),j(P.x,P.y,P.z)):j(C.x,C.y,u/h*tt)}for(let tt=m-1;tt>=0;tt--){let st=tt/m,C=p*Math.cos(st*Math.PI/2),_t=g*Math.sin(st*Math.PI/2)+_;for(let ot=0,At=N.length;ot<At;ot++){let dt=G(N[ot],ct[ot],_t);j(dt.x,dt.y,u+C)}for(let ot=0,At=L.length;ot<At;ot++){let dt=L[ot];Y=ft[ot];for(let Ot=0,Tt=dt.length;Ot<Tt;Ot++){let E=G(dt[Ot],Y[Ot],_t);x?j(E.x,E.y+v[h-1].y,v[h-1].x+C):j(E.x,E.y,u+C)}}}B(),Q();function B(){let tt=s.length/3;if(f){let st=0,C=H*st;for(let _t=0;_t<it;_t++){let ot=z[_t];gt(ot[2]+C,ot[1]+C,ot[0]+C)}st=h+m*2,C=H*st;for(let _t=0;_t<it;_t++){let ot=z[_t];gt(ot[0]+C,ot[1]+C,ot[2]+C)}}else{for(let st=0;st<it;st++){let C=z[st];gt(C[2],C[1],C[0])}for(let st=0;st<it;st++){let C=z[st];gt(C[0]+H*h,C[1]+H*h,C[2]+H*h)}}n.addGroup(tt,s.length/3-tt,0)}function Q(){let tt=s.length/3,st=0;lt(N,st),st+=N.length;for(let C=0,_t=L.length;C<_t;C++){let ot=L[C];lt(ot,st),st+=ot.length}n.addGroup(tt,s.length/3-tt,1)}function lt(tt,st){let C=tt.length;for(;--C>=0;){let _t=C,ot=C-1;ot<0&&(ot=tt.length-1);for(let At=0,dt=h+m*2;At<dt;At++){let Ot=H*At,Tt=H*(At+1),E=st+_t+Ot,S=st+ot+Ot,V=st+ot+Tt,$=st+_t+Tt;Pt(E,S,V,$)}}}function j(tt,st,C){c.push(tt),c.push(st),c.push(C)}function gt(tt,st,C){Lt(tt),Lt(st),Lt(C);let _t=s.length/3,ot=M.generateTopUV(n,s,_t-3,_t-2,_t-1);Yt(ot[0]),Yt(ot[1]),Yt(ot[2])}function Pt(tt,st,C,_t){Lt(tt),Lt(st),Lt(_t),Lt(st),Lt(C),Lt(_t);let ot=s.length/3,At=M.generateSideWallUV(n,s,ot-6,ot-3,ot-2,ot-1);Yt(At[0]),Yt(At[1]),Yt(At[3]),Yt(At[1]),Yt(At[2]),Yt(At[3])}function Lt(tt){s.push(c[tt*3+0]),s.push(c[tt*3+1]),s.push(c[tt*3+2])}function Yt(tt){r.push(tt.x),r.push(tt.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return n4(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];n.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new A1[s.type]().fromJSON(s)),new i(n,t.options)}},e4={generateTopUV:function(i,t,e,n,s){let r=t[e*3],o=t[e*3+1],a=t[n*3],c=t[n*3+1],l=t[s*3],h=t[s*3+1];return[new at(r,o),new at(a,c),new at(l,h)]},generateSideWallUV:function(i,t,e,n,s,r){let o=t[e*3],a=t[e*3+1],c=t[e*3+2],l=t[n*3],h=t[n*3+1],u=t[n*3+2],f=t[s*3],p=t[s*3+1],g=t[s*3+2],_=t[r*3],m=t[r*3+1],d=t[r*3+2];return Math.abs(a-h)<Math.abs(o-l)?[new at(o,1-c),new at(l,1-u),new at(f,1-g),new at(_,1-d)]:[new at(a,1-c),new at(h,1-u),new at(p,1-g),new at(m,1-d)]}};ti=class i extends I1{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},_o=class i extends le{constructor(t=new jn([new at(0,.5),new at(-.5,-.5),new at(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],s=[],r=[],o=[],a=0,c=0;if(Array.isArray(t)===!1)l(t);else for(let h=0;h<t.length;h++)l(t[h]),this.addGroup(a,c,h),a+=c,c=0;this.setIndex(n),this.setAttribute("position",new Jt(s,3)),this.setAttribute("normal",new Jt(r,3)),this.setAttribute("uv",new Jt(o,2));function l(h){let u=s.length/3,f=h.extractPoints(e),p=f.shape,g=f.holes;gn.isClockWise(p)===!1&&(p=p.reverse());for(let m=0,d=g.length;m<d;m++){let M=g[m];gn.isClockWise(M)===!0&&(g[m]=M.reverse())}let _=gn.triangulateShape(p,g);for(let m=0,d=g.length;m<d;m++){let M=g[m];p=p.concat(M)}for(let m=0,d=p.length;m<d;m++){let M=p[m];s.push(M.x,M.y,0),r.push(0,0,1),o.push(M.x,M.y)}for(let m=0,d=_.length;m<d;m++){let M=_[m],v=M[0]+u,x=M[1]+u,A=M[2]+u;n.push(v,x,A),c+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return i4(e,t)}static fromJSON(t,e){let n=[];for(let s=0,r=t.shapes.length;s<r;s++){let o=e[t.shapes[s]];n.push(o)}return new i(n,t.curveSegments)}};ei=class i extends le{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,h=[],u=new I,f=new I,p=[],g=[],_=[],m=[];for(let d=0;d<=n;d++){let M=[],v=d/n,x=0;d===0&&o===0?x=.5/e:d===n&&c===Math.PI&&(x=-.5/e);for(let A=0;A<=e;A++){let T=A/e;u.x=-t*Math.cos(s+T*r)*Math.sin(o+v*a),u.y=t*Math.cos(o+v*a),u.z=t*Math.sin(s+T*r)*Math.sin(o+v*a),g.push(u.x,u.y,u.z),f.copy(u).normalize(),_.push(f.x,f.y,f.z),m.push(T+x,1-v),M.push(l++)}h.push(M)}for(let d=0;d<n;d++)for(let M=0;M<e;M++){let v=h[d][M+1],x=h[d][M],A=h[d+1][M],T=h[d+1][M+1];(d!==0||o>0)&&p.push(v,x,T),(d!==n-1||c<Math.PI)&&p.push(x,A,T)}this.setIndex(p),this.setAttribute("position",new Jt(g,3)),this.setAttribute("normal",new Jt(_,3)),this.setAttribute("uv",new Jt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},Zs=class i extends le{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let o=[],a=[],c=[],l=[],h=new I,u=new I,f=new I;for(let p=0;p<=n;p++)for(let g=0;g<=s;g++){let _=g/s*r,m=p/n*Math.PI*2;u.x=(t+e*Math.cos(m))*Math.cos(_),u.y=(t+e*Math.cos(m))*Math.sin(_),u.z=e*Math.sin(m),a.push(u.x,u.y,u.z),h.x=t*Math.cos(_),h.y=t*Math.sin(_),f.subVectors(u,h).normalize(),c.push(f.x,f.y,f.z),l.push(g/s),l.push(p/n)}for(let p=1;p<=n;p++)for(let g=1;g<=s;g++){let _=(s+1)*p+g-1,m=(s+1)*(p-1)+g-1,d=(s+1)*(p-1)+g,M=(s+1)*p+g;o.push(_,m,M),o.push(m,d,M)}this.setIndex(o),this.setAttribute("position",new Jt(a,3)),this.setAttribute("normal",new Jt(c,3)),this.setAttribute("uv",new Jt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}},Si=class extends _n{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Bt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Bt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Jc,this.normalScale=new at(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ge,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};ls=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},D1=class extends ls{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:S2,endingEnd:S2}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case b2:r=t,a=2*e-n;break;case w2:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case b2:o=t,c=2*n-e;break;case w2:o=1,c=n+s[1]-s[0];break;default:o=t-1,c=e}let l=(n-e)*.5,h=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,p=this._weightNext,g=(n-e)/(s-e),_=g*g,m=_*g,d=-f*m+2*f*_-f*g,M=(1+f)*m+(-1.5-2*f)*_+(-.5+f)*g+1,v=(-1-p)*m+(1.5+p)*_+.5*g,x=p*m-p*_;for(let A=0;A!==a;++A)r[A]=d*o[h+A]+M*o[l+A]+v*o[c+A]+x*o[u+A];return r}},U1=class extends ls{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=(n-e)/(s-e),u=1-h;for(let f=0;f!==a;++f)r[f]=o[l+f]*u+o[c+f]*h;return r}},N1=class extends ls{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},hn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Nr(e,this.TimeBufferType),this.values=Nr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Nr(t.times,Array),values:Nr(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new N1(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new U1(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new D1(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Vr:e=this.InterpolantFactoryMethodDiscrete;break;case e1:e=this.InterpolantFactoryMethodLinear;break;case No:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Vr;case this.InterpolantFactoryMethodLinear:return e1;case this.InterpolantFactoryMethodSmooth:return No}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(s!==void 0&&s4(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===No,r=t.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=t[a],h=t[a+1];if(l!==h&&(a!==1||l!==t[0]))if(s)c=!0;else{let u=a*n,f=u-n,p=u+n;for(let g=0;g!==n;++g){let _=e[u+g];if(_!==e[f+g]||_!==e[p+g]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];let u=a*n,f=o*n;for(let p=0;p!==n;++p)e[f+p]=e[u+p]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)e[c+l]=e[a+l];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};hn.prototype.TimeBufferType=Float32Array;hn.prototype.ValueBufferType=Float32Array;hn.prototype.DefaultInterpolation=e1;bi=class extends hn{constructor(t,e,n){super(t,e,n)}};bi.prototype.ValueTypeName="bool";bi.prototype.ValueBufferType=Array;bi.prototype.DefaultInterpolation=Vr;bi.prototype.InterpolantFactoryMethodLinear=void 0;bi.prototype.InterpolantFactoryMethodSmooth=void 0;F1=class extends hn{};F1.prototype.ValueTypeName="color";O1=class extends hn{};O1.prototype.ValueTypeName="number";B1=class extends ls{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-e)/(s-e),l=t*a;for(let h=l+a;l!==h;l+=4)Qn.slerpFlat(r,0,o,l-a,o,l,c);return r}},xo=class extends hn{InterpolantFactoryMethodLinear(t){return new B1(this.times,this.values,this.getValueSize(),t)}};xo.prototype.ValueTypeName="quaternion";xo.prototype.InterpolantFactoryMethodSmooth=void 0;wi=class extends hn{constructor(t,e,n){super(t,e,n)}};wi.prototype.ValueTypeName="string";wi.prototype.ValueBufferType=Array;wi.prototype.DefaultInterpolation=Vr;wi.prototype.InterpolantFactoryMethodLinear=void 0;wi.prototype.InterpolantFactoryMethodSmooth=void 0;z1=class extends hn{};z1.prototype.ValueTypeName="vector";k1=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=l.length;u<f;u+=2){let p=l[u],g=l[u+1];if(p.global&&(p.lastIndex=0),p.test(h))return g}return null}}},r4=new k1,V1=class{constructor(t){this.manager=t!==void 0?t:r4,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};V1.DEFAULT_MATERIAL_NAME="__DEFAULT";Js=class extends ge{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Bt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},vo=class extends Js{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ge.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Bt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},pa=new Kt,Lc=new I,Dc=new I,yo=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new at(512,512),this.map=null,this.mapPass=null,this.matrix=new Kt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Bs,this._frameExtents=new at(1,1),this._viewportCount=1,this._viewports=[new ce(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;Lc.setFromMatrixPosition(t.matrixWorld),e.position.copy(Lc),Dc.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Dc),e.updateMatrixWorld(),pa.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(pa),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(pa)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Uc=new Kt,Cs=new I,ma=new I,H1=class extends yo{constructor(){super(new Ue(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new at(4,2),this._viewportCount=6,this._viewports=[new ce(2,1,1,1),new ce(0,1,1,1),new ce(3,1,1,1),new ce(1,1,1,1),new ce(3,0,1,1),new ce(1,0,1,1)],this._cubeDirections=[new I(1,0,0),new I(-1,0,0),new I(0,0,1),new I(0,0,-1),new I(0,1,0),new I(0,-1,0)],this._cubeUps=[new I(0,1,0),new I(0,1,0),new I(0,1,0),new I(0,1,0),new I(0,0,1),new I(0,0,-1)]}updateMatrices(t,e=0){let n=this.camera,s=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Cs.setFromMatrixPosition(t.matrixWorld),n.position.copy(Cs),ma.copy(n.position),ma.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(ma),n.updateMatrixWorld(),s.makeTranslation(-Cs.x,-Cs.y,-Cs.z),Uc.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Uc)}},Mo=class extends Js{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new H1}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},G1=class extends yo{constructor(){super(new Kr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},So=class extends Js{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ge.DEFAULT_UP),this.updateMatrix(),this.target=new ge,this.shadow=new G1}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}},s2="\\[\\]\\.:\\/",o4=new RegExp("["+s2+"]","g"),r2="[^"+s2+"]",a4="[^"+s2.replace("\\.","")+"]",c4=/((?:WC+[\/:])*)/.source.replace("WC",r2),l4=/(WCOD+)?/.source.replace("WCOD",a4),h4=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",r2),u4=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",r2),d4=new RegExp("^"+c4+l4+h4+u4+"$"),f4=["material","materials","bones","map"],W1=class{constructor(t,e,n){let s=n||me.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},me=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(o4,"")}static parseTrackName(t){let e=d4.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);f4.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let c=n(a.children);if(c)return c}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let o=t[s];if(o===void 0){let l=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};me.Composite=W1;me.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};me.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};me.prototype.GetterByBindingType=[me.prototype._getValue_direct,me.prototype._getValue_array,me.prototype._getValue_arrayElement,me.prototype._getValue_toArray];me.prototype.SetterByBindingTypeAndVersioning=[[me.prototype._setValue_direct,me.prototype._setValue_direct_setNeedsUpdate,me.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[me.prototype._setValue_array,me.prototype._setValue_array_setNeedsUpdate,me.prototype._setValue_array_setMatrixWorldNeedsUpdate],[me.prototype._setValue_arrayElement,me.prototype._setValue_arrayElement_setNeedsUpdate,me.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[me.prototype._setValue_fromArray,me.prototype._setValue_fromArray_setNeedsUpdate,me.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];A4=new Float32Array(1),Nc=new Kt,bo=class{constructor(t,e,n=0,s=1/0){this.ray=new rs(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new Os,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Nc.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Nc),this}intersectObject(t,e=!0,n=[]){return X1(t,this,n,e),n.sort(Fc),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)X1(t[s],this,n,e);return n.sort(Fc),n}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170")});function o2(i){let t=0;for(;t<Ro.length-2&&Ro[t+1][0]<i;)t++;let e=Ro[t],n=Ro[t+1],s=Ti.clamp((i-e[0])/(n[0]-e[0]),0,1),r=l=>e[l]+(n[l]-e[l])*s;se.uTop.value.lerpColors(e[1],n[1],s),se.uHor.value.lerpColors(e[2],n[2],s),se.uSunC.value.lerpColors(e[3],n[3],s),ni.forca=r(4),ni.geral=r(5),se.uNoite.value=r(6),se.uGlow.value=r(7);let o=(i-6.1)/(17.75-6.1),a=Math.sin(Math.PI*o)*.75,c=(65-130*o)*Math.PI/180;se.uSun.value.set(Math.sin(c)*Math.cos(a),Math.sin(a),-Math.cos(c)*Math.cos(a)).normalize(),i>18.2||i<5.7?ni.dir.set(-.35,.75,-.55).normalize():ni.dir.copy(se.uSun.value).setY(Math.max(se.uSun.value.y,.07)).normalize()}var Ei,Ro,se,ni,ll,hl,ul,Io,Po=kn(()=>{ds();Ei=i=>new Bt(i),Ro=[[5.4,"#1b2a4a","#c9806a","#ffb080",.25,.5,.75,.9],[6.6,"#5f8fc0","#ffc995","#ffc48a",2.5,.95,.12,1],[8,"#4d93d2","#e9e2cf","#ffe6bf",3.1,1.15,0,.5],[12,"#3f8ad0","#d5e5ec","#fff3dc",3.4,1.25,0,.3],[15.5,"#4a8cc8","#efe0c0","#ffe2b0",3.2,1.15,0,.45],[16.9,"#5a7fb2","#ffc27a","#ffb465",2.7,.95,.12,1],[17.5,"#4a5a92","#ff9a5c","#ff8d4a",1.9,.8,.4,1.25],[18.3,"#1f2c58","#c0647a","#ff7a50",.3,.6,.85,.7],[19.5,"#0c1530","#2c3a63","#8fa8e0",.35,.5,1,0],[24,"#0a1128","#223055","#8fa8e0",.35,.5,1,0]].map(i=>[i[0],Ei(i[1]),Ei(i[2]),Ei(i[3]),...i.slice(4)]),se={uTop:{value:Ei("#fff")},uHor:{value:Ei("#fff")},uSunC:{value:Ei("#fff")},uSun:{value:new I},uNoite:{value:0},uGlow:{value:1},uT:{value:0}},ni={forca:1,geral:1,dir:new I};ll=`uniform vec3 uTop,uHor,uSunC,uSun;uniform float uNoite,uGlow,uT;
float h2(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+1.),f.x),f.y);}
vec3 ceu(vec3 d){float h=max(d.y,0.),s=max(dot(d,uSun),0.);vec3 c=mix(uHor,uTop,1.-exp(-h*4.2));
 c+=uSunC*uGlow*(pow(s,5.)*.22*exp(-h*2.)+pow(s,60.)*.35);return c;}
vec3 ceuCheio(vec3 d){vec3 c=ceu(d);float h=max(d.y,0.),s=max(dot(d,uSun),0.);
 vec2 q=d.xz/(h+.16)*1.3+uT*.004;float n=ns(q)*.5+ns(q*2.1)*.27+ns(q*4.3)*.15+ns(q*9.)*.08;
 float cl=smoothstep(.5,.82,n)*smoothstep(.01,.2,h);c=mix(c,mix(uHor*1.08,vec3(1.),.35*(1.-uNoite))+uSunC*pow(s,8.)*.35*uGlow,cl*.6*(1.-uNoite*.75));
 c+=uSunC*smoothstep(.99955,.99985,s)*3.*step(-.02,uSun.y);
 vec2 e=floor(d.xz/(h+.3)*160.);c+=step(.9965,h2(e))*h2(e+3.)*smoothstep(.75,1.,uNoite)*smoothstep(.05,.3,h)*.7;return c;}`,hl=`
#include <tonemapping_fragment>
#include <colorspace_fragment>`,ul=()=>{let i=new It(new ei(13e3,32,20),new Ze({side:Ne,depthWrite:!1,uniforms:se,vertexShader:"varying vec3 v;void main(){v=position;gl_Position=projectionMatrix*viewMatrix*vec4(position+cameraPosition,1.);}",fragmentShader:ll+`varying vec3 v;void main(){gl_FragColor=vec4(ceuCheio(normalize(v)),1.);${hl}
}`}));return i.frustumCulled=!1,i.renderOrder=-10,i},Io=(i,t,e)=>new Ze({uniforms:{...se,uF:{value:Ei(i)},uE:{value:t},uO:{value:e}},vertexShader:"varying vec3 w;void main(){vec4 p=modelMatrix*vec4(position,1.);w=p.xyz;gl_Position=projectionMatrix*viewMatrix*p;}",fragmentShader:ll+`varying vec3 w;uniform vec3 uF;uniform float uE,uO;
 void main(){vec3 V=w-cameraPosition;float d=length(V);V/=d;vec2 p=w.xz*uE,p2=mat2(.8,.6,-.6,.8)*p,p3=mat2(.28,.96,-.96,.28)*p;float t=uT*.55,at=1./(1.+d*uE*.02);
 vec2 g=vec2(ns(p2+t)-ns(p3*1.37-t),ns(p3*1.1+t*1.2+7.)-ns(p2*1.61-t+3.))+.7*vec2(ns(p2*3.1-t*2.)-ns(p3*4.3+t),ns(p3*3.3+t*2.)-ns(p2*4.7-t));
 vec3 N=normalize(vec3(g.x*uO*at,1.,g.y*uO*at));vec3 R=reflect(V,N);R.y=abs(R.y)+.02;R=normalize(R);
 float f=.05+.95*pow(1.-max(dot(-V,N),0.),4.);
 vec3 c=mix(uF*(.28+.9*(1.-uNoite)),ceu(R),clamp(f,0.,.92));
 c+=uSunC*pow(max(dot(R,uSun),0.),220.)*1.6*step(0.,uSun.y+.03)*(1.-uNoite*.6);
 c=mix(c,ceu(normalize(vec3(V.x,.01,V.z))),smoothstep(2500.,10500.,d)*.9);gl_FragColor=vec4(c,1.);${hl}
}`})});function en(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,c=new le,l=0;for(let h=0;h<i.length;++h){let u=i[h],f=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in u.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(u.attributes[p]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in u.morphAttributes){if(!s.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[p]===void 0&&(o[p]=[]),o[p].push(u.morphAttributes[p])}if(t){let p;if(e)p=u.index.count;else if(u.attributes.position!==void 0)p=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,p,h),l+=p}}if(e){let h=0,u=[];for(let f=0;f<i.length;++f){let p=i[f].index;for(let g=0;g<p.count;++g)u.push(p.getX(g)+h);h+=i[f].attributes.position.count}c.setIndex(u)}for(let h in r){let u=dl(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let f=0;f<u;++f){let p=[];for(let _=0;_<o[h].length;++_)p.push(o[h][_][f]);let g=dl(p);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(g)}}return c}function dl(i){let t,e,n,s=-1,r=0;for(let l=0;l<i.length;++l){let h=i[l];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let o=new t(r),a=new be(o,e,n),c=0;for(let l=0;l<i.length;++l){let h=i[l];if(h.isInterleavedBufferAttribute){let u=c/e;for(let f=0,p=h.count;f<p;f++)for(let g=0;g<e;g++){let _=h.getComponent(f,g);a.setComponent(f+u,g,_)}}else o.set(h.array,c);c+=h.count*e}return s!==void 0&&(a.gpuType=s),a}var a2=kn(()=>{ds()});var Be,c2=kn(()=>{Be={pred:[[27,2628,188,2632,216,2637,215,2640,242,2635,243,2640,270,2599,276,2587,193],[8,2398,200,2400,220,2358,219,2358,208,2371,208,2371,200],[8,2475,201,2475,218,2425,218,2425,202],[8,2396,94,2301,137,2293,124,2306,117,2305,115,2340,99,2340,94,2385,73],[8,2386,30,2420,16,2442,68,2409,82],[8,2355,80,2296,120,2276,92,2337,52],[8,2379,30,2394,58,2357,78,2341,50],[8,2556,62,2568,124,2508,137,2508,135,2494,138,2492,127,2494,127,2491,109,2486,110,2480,78],[8,2698,528,2723,591,2685,609,2657,544],[50,1105,908,1107,920,1110,930,1013,955,1007,932],[8,2517,532,2517,530,2532,524,2532,526,2563,515,2576,550,2546,561,2547,564,2531,570,2529,566,2508,574,2496,540],[98,2320,206,2331,211,2333,213,2333,218,2308,218,2307,214,2298,217,2295,210,2288,212,2259,127,2265,125,2265,122,2284,116,2303,143,2293,153,2308,198],[8,2472,54,2458,61,2432,6,2448,-2],[8,1837,48,1841,37,1905,61,1923,12,1933,16,1912,75],[8,2024,-100,2011,-64,1918,-98,1931,-134],[8,2118,-62,2113,-47,2104,-50,2100,-40,2042,-61,2039,-54,2011,-64,2023,-97],[8,1880,-153,1867,-118,1773,-152,1786,-187],[8,1510,-285,1604,-251,1595,-228,1589,-210,1495,-244],[8,2578,153,2572,154,2571,143,2574,143,2574,132,2604,127,2610,154,2580,159],[8,360,-267,452,-309,468,-275,376,-233],[8,307,-203,216,-163,202,-193,293,-234],[8,2571,80,2568,81,2566,73,2569,72,2566,58,2583,54,2584,58,2590,57,2595,80,2572,85],[8,2604,118,2575,123,2571,99,2600,94],[8,1169,-399,1168,-363,1067,-365,1068,-401],[8,1016,-402,1015,-367,915,-369,915,-376,916,-404],[8,758,-292,697,-265,679,-308,695,-315,692,-320,720,-333,723,-327,732,-332,738,-334,741,-330,748,-333,800,-332,777,-305],[8,71.4,-95.1,56.1,-129.5,146,-169,161,-134],[8,150,-171,174,-182,188,-151,164,-140],[8,-376,104,-471,147,-485,117,-389,74],[8,-502,121,-488,153,-580,194,-594,162],[8,-621,173,-607,206,-698,246,-712,213],[8,-958,3,-987,16,-1058,-142,-1028,-155],[8,-109.9,-50,-96.2,-19.1,-188,21.3,-202,-9.7],[8,-248,12.2,-204,-7.4,-189,25,-234,44.6],[8,-344,52.2,-252,11.5,-237,45,-329,85.8],[8,-135,256,-158,204,-28.9,148,-6,200,-30.8,210,-33.7,204,-113.4,239,-111.4,246],[8,2104,74,2123,25,2141,32,2123,81],[8,2101,82,2115,88,2098,133,2084,128],[122.2,1129,756,1138,759,1142,762,1150,778,1155,776,1189,853,1184,855,1187,862,1187,866,1185,871,1179,874,1180,877,1178,878,1180,885,1178,889,1175,891,1157,896,1145,899,1146,902,1131,905,1130,903,1121,905,1122,912,1119,917,1113,921,1113,919,1107,920,1105,911,1109,910,1076,771,1078,771,1076,762,1086,762,1093,766,1104,762,1103,757,1116,754,1118,758],[8,414,193,380,339,352,333,386,187],[8,423,350,457,203,484,210,450,356],[16,1076,762,1078,771,1023,784,901,814,898,805],[102,2167,128,2231,150,2225,170,2160,148],[8,-624,332,-648,372,-616,391,-592,351,-566,366,-622,460,-648,445,-635,424,-648,417,-668,405,-692,445,-744,415,-726,384,-747,372,-697,288],[8,1740,-200,1730,-171,1725,-159,1631,-194,1646,-234],[8.2,610,106,606,108,623,145,524,189,441,169,441,167,451,126,471,130,472,127,520,139,608,99],[18.8,557,-164,562,-153,554,-115,430,-60,456,-2,419,-10,401,-13,371,-82],[18.6,407,9,450,18,440,68,390,111,434,122,424,165,366,151,375,114,350,86,399,44],[18.4,580,-159,622,-149,585,25,541,16,545,-5,542,-5,543,-10,546,-23,549,-22,558,-62,555,-63,558,-81,562,-80,570,-120,567,-121,571,-139,574,-138,578,-159],[17.1,2083,1022,2098,1049,2079,1060,2062,1032,2078,1022,2080,1024],[8,2004,376,2008,378,2008,380,2043,397,2028,428,2e3,414,1995,425,1983,418,1991,404,1997,406,2007,386,1999,382],[3.1,1972,350,1969,346,1981,338,1994,353,1999,353,2007,365,2004,371,1997,367,1989,357,1983,357,1978,352,1953,370,1950,370,1947,365],[8,1909,358,1913,365,1924,362,1932,356,1932,353,1939,349,1941,351,1946,347,1952,355,1908,384,1896,367],[8,1864,238,1899,242,1896,260,1887,260,1885,276,1862,273],[13.1,552,902,559,933,513,944,503,903,550,892],[8,1894,628,1827,657,1789,631,1788,628,1789,626,1876,588],[6.2,1854,186,1860,187,1862,190,1862,209,1854,211],[8,1593,87,1608,51,1766,62,1762,97],[8,2316,145,2330,139,2353,188,2336,195,2318,157,2325,154,2322,148,2318,150],[21.7,-575,433,-566,418,-546,431,-538,458,-544,457,-547,447,-550,449,-550,453,-562,454,-565,446,-581,457,-586,448,-570,438],[8,1303,-277,1305,-273,1289,-230,1222,-254,1240,-301],[8,1156,-15,1170,3,1128,35,1114,18],[8,1813,375,1839,381,1827,428,1801,422],[55,1709,762,1727,756,1729,759,1798,738,1806,762,1720,792],[8,2608,623,2626,668,2610,675,2591,630],[14.4,2065,1028,2066,1030,2062,1032,2063,1033,2042,1042,2042,1044,2029,1049,2024,1036,2038,1031,2038,1033,2063,1024],[8,1340,-351,1463,-306,1445,-264,1322,-307],[8,1205,-351,1219,-396,1340,-351,1322,-307],[8,2165,-36,2159,-20,2156,-21,2157,-26,2132,-35,2128,-26,2111,-33,2113,-36,2109,-38,2114,-51,2119,-50,2121,-54,2140,-47,2138,-42,2160,-34,2161,-37],[31,1538,539,1486,591,1437,535,1494,493],[15.5,1556,450,1607,494,1559,543,1504,487,1505,484,1553,449],[55,1816,834,1822,851,1821,854,1757,876,1750,857],[8,322,273,325,278,326,289,322,298,328,304,330,317,339,333,349,339,455,363,425,465,413,475,271,311,269,303,271,287,301,254],[8,1330,-18,1332,-42,1383,-23,1377,-8,1359,-15,1358,-12,1351,-15,1349,-10],[8,1249,120,1218,108,1215,101,1218,92,1239,60,1248,65,1247,66,1267,79],[8,1260,41,1269,47,1274,39,1265,32,1272,22,1287,32,1290,27,1298,33,1293,41,1291,40,1287,46,1288,47,1273,68,1266,63,1270,58,1267,56,1263,61,1252,53],[8,1375,-100,1404,-90,1407,-86,1407,-82,1388,-31,1354,-45],[8,765,-211,764,-216,782,-223,790,-217,798,-220,797,-222,815,-227,817,-222,823,-224,844,-145,823,-138,767,-150,764,-160,743,-165,741,-157,729,-143,717,-146,710,-119,666,-130,668,-136,655,-139,662,-179,667,-192,678,-206,692,-217,737,-228,743,-212,750,-205],[8,1342,28,1366,36,1354,70,1330,62],[8,1434,-230,1459,-220,1441,-173,1416,-182],[3.5,517,-12,524,-9,523,-1,521,3,515,1,515,-1,507,34,511,35,509,44,505,43,499,71,469,65,474,40,470,39,473,29,476,30,483,-1,479,-2,481,-10,482,-12,485,-11,487,-18],[8,1365,-254,1347,-208,1334,-212,1352,-259],[8,1566,48,1458,8,1463,-4,1570,36],[8,1463,-4,1458,8,1409,-10,1413,-22],[8,1416,-182,1388,-193,1405,-240,1434,-230],[8,654,8,731,-8,738,6,739,18,740,36,736,39,656,35],[8,671,124,663,130,659,129,609,62,619,55,649,94,647,96],[8,-376,143,-317,118.8,-298,164,-357,188],[8,-299,120.2,-303,110.5,-231,80.4,-227,90.1],[8,-227,90.1,-231,80.4,-172,55.8,-168,65.6],[8,-294,162,-310,124.8,-299,120.2,-210,83,-194,120.5],[8,-96.7,44.4,-86.1,69.4,-120.7,83.9,-127.6,67.5,-120.1,64.3,-123.8,55.7],[8,-147,45.4,-101.6,26.1,-95,39.3,-95.6,42.8,-140,62.4],[8,39.7,-81.3,-55,-39.9,-70.3,-74.3,24.5,-115.7],[8,-652,269,-593,243,-576,281,-634,307],[8,-1169,-79,-1138,-93,-1113,-36,-1144,-22],[8,56.1,-129.5,71.4,-95.1,39.7,-81.3,24.5,-115.7],[8,176,-183,200,-193,214,-162,189,-151],[54.3,2580,967,2561,980,2556,978,2552,968,2546,950,2564,944],[37.6,2593,821,2598,830,2580,841,2566,819,2586,807],[19.9,2449,858,2443,862,2439,857,2451,848,2460,841,2465,847],[26,2602,660,2609,675,2597,680,2590,662,2599,659,2600,661],[16,2605,970,2627,1001,2623,1004,2619,998,2617,1e3,2597,972,2604,968],[49.7,2597,956,2585,938,2599,928,2610,945,2609,948],[53.2,2365,941,2375,957,2360,966,2349,947,2364,938],[28.8,2630,961,2652,990,2647,993,2631,972,2623,961,2628,958],[23.2,2614,1013,2600,1022,2595,1016,2593,1012,2607,1002],[19.7,2617,1e3,2622,1007,2621,1008,2619,1006,2616,1007,2618,1010,2617,1011,2592,975,2597,972],[16.2,2465,847,2449,858,2447,855,2444,857,2442,854,2460,841],[44.7,2719,921,2709,928,2707,924,2692,934,2687,922,2689,919,2710,906],[75.2,2517,813,2515,814,2521,824,2522,824,2525,828,2511,837,2502,815,2514,808],[20.1,2597,924,2578,937,2575,932,2572,934,2572,932,2593,918],[26.3,2586,906,2566,920,2564,916,2560,918,2558,914,2581,898],[32.8,2512,707,2513,709,2515,708,2517,712,2495,722,2494,718,2489,709,2510,700,2514,706],[44.4,2586,625,2573,593,2592,587,2597,596,2606,618],[19.6,2542,785,2546,792,2543,793,2540,789,2538,791,2527,773,2533,769],[29.8,2570,879,2555,888,2548,876,2542,866,2556,856],[32.3,2401,1012,2396,1015,2391,1005,2394,1004,2410,994,2415,1003],[43.1,2516,1011,2500,1024,2498,1021,2486,1005,2502,994],[18.2,2363,839,2360,840,2362,843,2364,842,2368,850,2361,854,2348,832,2356,827],[57.5,2586,958,2588,962,2580,967,2577,961,2564,944,2572,941,2584,959],[28,2428,817,2415,795,2421,792,2423,791,2436,809,2435,812],[16.2,2694,670,2665,686,2663,686,2652,665,2685,650],[13.1,2297,837,2306,852,2300,855,2285,829,2291,826],[15.7,2405,802,2417,824,2411,827,2398,802,2404,800],[31.4,2491,712,2497,726,2480,734,2473,716,2489,709],[43.8,2694,1003,2681,981,2690,977,2700,998],[19.4,2530,793,2527,795,2518,778,2527,773,2534,784,2529,787],[13,2378,856,2393,884,2389,886,2388,883,2386,884,2371,858,2377,855],[17.9,2655,647,2658,653,2651,656,2639,661,2637,661,2634,656],[133,2504,929,2468,942,2468,940,2470,939,2467,933,2477,929,2474,923,2475,919,2498,911],[34.3,2529,806,2542,826,2529,834,2525,828,2513,807,2526,800],[13.6,2399,971,2376,984,2373,978,2396,965],[37.4,2577,836,2572,839,2575,844,2560,853,2548,831,2566,819],[15.9,2309,857,2321,878,2315,881,2314,880,2302,858,2308,855],[33.6,2512,707,2513,709,2515,708,2518,716,2497,726,2495,722,2489,709,2510,700,2514,706],[15.2,2630,848,2600,862,2598,858,2601,856,2600,855,2627,841,2631,848],[43.8,2549,638,2534,643,2531,639,2520,612,2537,606],[16.8,2536,734,2535,735,2545,754,2540,757,2539,755,2529,738,2533,735,2532,734,2535,732],[38.6,2537,675,2532,677,2530,676,2530,678,2517,682,2514,674,2512,674,2509,664,2527,657,2529,658],[19,2436,852,2429,856,2424,847,2426,846,2423,841,2421,842,2415,833,2421,830],[76,2456,633,2450,635,2452,641,2439,646,2437,641,2436,642,2431,620,2450,614],[83.3,2631,1018,2642,1035,2619,1049,2604,1028,2621,1017,2624,1022],[19.8,2620,712,2613,698,2626,693,2631,704,2630,706],[28.3,2360,896,2347,904,2343,896,2338,899,2329,883,2347,873],[22.9,2515,621,2490,631,2489,627,2492,626,2490,621,2486,622,2484,617,2510,607],[25,2632,648,2620,621,2640,613,2646,630,2650,637,2636,644,2637,646],[17.6,2516,697,2524,713,2518,716,2514,706,2508,694,2513,691],[41.3,2546,685,2553,700,2524,713,2516,697,2520,695,2521,697,2530,694,2529,692],[20.8,2403,784,2401,786,2403,790,2406,789,2409,796,2396,800,2388,782,2399,777],[40,2600,702,2601,703,2570,719,2564,708,2564,704,2594,691],[15.2,2389,1002,2384,1004,2379,995,2391,988,2404,981,2409,991],[20.3,2468,942,2460,946,2452,932,2463,928,2474,923,2477,929,2467,933,2470,939,2468,940],[26,2675,630,2656,638,2659,645,2655,647,2650,637,2648,634,2655,631,2647,611,2662,606,2664,607],[56.7,2517,967,2480,980,2476,973,2470,962,2510,949],[28.2,2554,763,2556,768,2553,770,2555,774,2559,772,2562,777,2558,779,2560,782,2557,784,2545,762,2551,759],[21,2465,1027,2456,1034,2453,1030,2449,1033,2452,1037,2442,1044,2439,1038,2466,1019,2466,1021,2464,1024],[25.7,2469,852,2442,872,2440,869,2442,868,2441,867,2438,869,2436,867,2465,847],[15.5,2645,880,2621,891,2606,898,2603,892,2642,873],[72.4,2502,815,2499,816,2491,794,2508,784,2517,799,2511,802,2514,808],[24.2,2467,701,2467,702,2465,701,2460,705,2453,685,2454,683,2472,677,2476,691,2469,693,2471,699],[18.8,2348,908,2349,909,2345,912,2348,917,2352,914,2362,932,2356,935,2341,909,2347,906],[18.3,2456,836,2449,842,2433,824,2437,821,2443,820],[34.9,2579,781,2589,798,2582,802,2581,800,2568,776,2574,772],[65.7,2467,701,2467,702,2465,701,2460,705,2453,685,2454,683,2466,679,2468,680,2472,690,2469,693,2471,699],[23.2,2373,925,2362,932,2349,910,2360,905,2363,903,2374,922],[12.6,2416,782,2406,790,2403,784,2399,777,2408,774],[38.1,2429,856,2446,883,2436,889,2435,889,2421,867,2419,868,2415,860,2428,853],[29,2385,898,2372,906,2359,883,2366,879,2372,887,2378,884,2380,887,2379,891],[23.5,2577,674,2579,678,2576,679,2578,684,2556,694,2552,684,2548,675,2571,665,2572,668,2570,669,2573,675],[17.5,2543,679,2511,692,2509,686,2512,684,2514,689,2516,688,2514,683,2541,674],[64.5,2537,1024,2546,1049,2530,1054,2526,1045,2517,1049,2509,1037,2532,1022],[40.8,2573,785,2570,787,2574,793,2577,792,2581,800,2570,806,2565,799,2568,797,2564,790,2561,792,2558,787,2560,786,2560,784,2570,780],[30.7,2533,656,2541,674,2532,677,2530,676,2530,678,2517,682,2514,674,2512,674,2508,659,2528,653],[73.2,2495,745,2495,750,2497,749,2500,753,2499,757,2495,759,2497,761,2491,764,2488,760,2483,763,2477,747,2478,745,2491,739],[31.2,2493,657,2484,633,2493,630,2494,634,2511,628,2510,624,2518,620,2526,640,2524,646],[73.3,2503,759,2511,771,2490,783,2485,782,2480,764,2483,763,2488,760,2491,764,2497,761,2495,759,2499,757,2501,760],[70.6,2331,919,2344,942,2335,948,2332,948,2321,930,2328,926,2324,919,2327,917,2326,915,2328,914],[70.2,2347,832,2361,854,2351,860,2349,858,2346,859,2323,819,2322,813,2338,805,2350,829],[72.3,2515,814,2529,834,2514,843,2510,843,2507,844,2498,817,2514,808,2517,813],[29.8,2300,855,2302,859,2300,864,2303,865,2306,867,2314,880,2309,883,2291,853,2297,850],[70.4,2346,821,2347,822,2343,824,2361,854,2351,860,2349,858,2346,859,2323,819,2322,813,2338,805],[43.4,2279,832,2285,843,2280,846,2284,854,2290,850,2294,857,2282,864,2274,852,2269,844,2268,838],[51.3,2547,862,2538,868,2537,867,2531,859,2534,858,2526,845,2526,843,2541,834,2543,834,2552,849,2550,853,2543,857],[72.6,2531,859,2538,868,2542,878,2548,876,2551,882,2541,888,2525,894,2512,860,2512,854,2515,848,2520,845],[18.4,2645,880,2650,892,2634,900,2632,896,2630,897,2631,901,2626,904,2624,900,2608,906,2606,903,2609,901,2608,898,2617,893,2619,896,2622,894,2621,891,2626,889,2628,894,2631,892,2629,888,2634,885,2636,889,2638,888,2637,884],[28.4,2463,981,2452,988,2458,998,2457,999,2458,1002,2430,1018,2415,990,2423,985,2424,988,2426,987,2426,988,2430,986,2428,982,2436,978,2439,983,2446,979,2442,974,2456,966],[23.8,2316,891,2324,905,2320,908,2322,912,2326,910,2328,914,2323,917,2328,926,2320,930,2318,926,2304,901,2305,895,2315,889],[32.2,2398,866,2390,870,2381,854,2389,850],[14,2459,929,2455,931,2434,897,2438,895],[41.3,2358,962,2348,968,2341,955,2350,950],[14.1,2463,928,2459,929,2438,895,2442,892],[44.2,2575,629,2566,632,2554,600,2563,597],[44.3,2586,625,2575,629,2563,597,2573,593],[31.1,2332,903,2325,907,2324,905,2316,891,2323,887],[79.9,2617,966,2629,982,2618,989,2606,972,2616,965],[29.9,2588,865,2572,874,2567,865,2583,856],[75.8,2478,619,2480,624,2456,633,2450,614,2473,606],[75.1,2551,912,2534,918,2525,894,2541,888],[76.8,2526,860,2530,870,2521,873,2515,854,2523,851],[70.7,2683,1050,2665,1062,2656,1046,2674,1035],[19.8,2648,634,2640,613,2647,611,2655,631],[67.4,2666,1021,2649,1032,2646,1028,2637,1015,2655,1004],[28.5,2422,951,2431,970,2411,980,2397,952,2417,942],[72.4,2694,1045,2683,1050,2674,1035,2674,1034,2685,1027],[37.2,2584,648,2585,652,2568,659,2561,643,2579,636],[15.7,2373,978,2355,987,2348,974,2365,964],[19.1,2700,1044,2694,1047,2694,1045,2685,1027,2691,1023],[20.2,2467,1011,2436,1031,2432,1022,2463,1004],[14.8,2516,767,2511,771,2503,759,2500,753,2506,750],[42.7,2598,720,2583,729,2576,726,2577,722,2574,717,2591,708],[24.3,2392,915,2382,921,2380,920,2372,906,2383,899],[12.6,2424,922,2435,941,2431,943,2426,934,2412,910,2416,908],[43.2,2477,1037,2448,1057,2443,1046,2471,1027],[12.4,2686,967,2657,980,2655,975,2656,974,2684,962],[22.8,2503,685,2498,686,2499,689,2498,689,2491,665,2497,663],[18.6,2707,1044,2702,1047,2700,1044,2691,1023,2696,1020],[20.1,2593,918,2578,928,2574,921,2589,911],[44,2566,632,2549,637,2537,606,2554,600],[37.9,2372,808,2346,821,2338,805,2364,793],[23.9,2601,862,2630,848,2632,854,2604,868],[24.3,2655,646,2634,656,2632,648,2637,646,2636,644,2650,637],[39.4,2554,778,2542,785,2533,769,2545,762],[29.4,2539,755,2528,762,2520,748,2531,742],[26.3,2581,898,2566,908,2560,898,2576,889],[23.3,2493,657,2486,660,2479,639,2482,638,2481,635,2484,633],[27.2,2593,848,2594,850,2570,864,2566,858,2591,844],[17,2521,784,2526,793,2517,799,2510,788,2508,784,2518,778],[26.4,2466,1019,2439,1038,2436,1031,2467,1011,2470,1016],[71.8,2499,1023,2483,1034,2471,1016,2486,1006],[64.2,2508,939,2467,953,2465,943,2504,929],[14.3,2433,1040,2412,1050,2409,1044,2430,1033],[27.6,2460,1005,2432,1022,2430,1018,2443,1010,2458,1002],[13.3,2550,750,2545,754,2535,735,2541,732],[12.2,2591,844,2564,859,2560,853,2587,837],[18.5,2610,1001,2607,1002,2606,1e3,2604,1001,2587,978,2592,975],[13.5,2688,972,2660,985,2659,983,2655,986,2653,983,2657,980,2686,967],[75.1,2566,943,2544,951,2540,938,2561,930],[87.5,2676,944,2653,958,2645,946,2668,930],[12.9,2378,809,2381,814,2376,816,2364,793,2369,791],[72.2,2560,931,2540,938,2534,918,2551,912,2554,912],[20.5,2599,650,2594,652,2591,645,2584,648,2579,636,2590,632],[45.3,2597,956,2588,962,2586,958,2577,945,2586,939],[46.1,2667,997,2677,1014,2666,1021,2654,1002,2666,995],[15.3,2690,977,2663,990,2660,985,2688,972],[55.5,2657,650,2655,647,2659,645,2656,638,2674,630,2680,640],[73.6,2601,1040,2578,1048,2562,1001,2570,996],[16.7,2509,686,2511,692,2508,694,2503,687,2497,663,2502,661],[26.3,2610,824,2600,806,2608,802,2616,820],[26.4,2600,806,2608,821,2602,824,2600,820,2592,803,2598,800],[74.6,2517,799,2511,802,2514,808,2503,814,2498,795,2510,788],[28.3,2421,842,2428,853,2415,860,2404,841,2416,834],[13,2421,1015,2403,1026,2399,1021,2418,1009],[42.8,2694,1003,2677,1014,2667,997,2680,988,2679,986,2675,987,2674,984,2681,981],[79.6,2510,949,2470,962,2466,954,2467,953,2508,939,2511,948],[15.6,2583,667,2590,683,2583,686,2579,678,2574,666,2581,663],[13.1,2386,884,2387,887,2382,890,2366,862,2371,858],[12.9,2516,741,2520,747,2514,751,2512,749,2502,732,2509,729],[14.5,2429,903,2447,935,2444,936,2443,935,2441,936,2422,904,2428,901],[13.7,2509,664,2515,683,2512,684,2509,686,2502,661,2508,659],[34.8,2568,659,2564,660,2566,667,2548,675,2540,658,2542,653,2541,650,2561,643],[23.3,2474,857,2452,871,2446,875,2443,870,2469,852],[40,2561,792,2571,808,2541,825,2529,806,2559,788],[19.8,2350,939,2344,942,2343,940,2331,919,2337,916],[102.6,2467,702,2479,732,2473,736,2470,735,2460,705,2465,701],[15.7,2626,842,2597,856,2596,853,2624,837],[57.8,2480,980,2467,989,2466,987,2462,990,2459,983,2476,973],[12.1,2433,946,2429,948,2414,920,2409,912,2412,910],[46.1,2604,1001,2604,1005,2602,1006,2597,999,2593,1002,2583,989,2591,983],[14.1,2449,970,2423,985,2415,990,2411,980,2445,962],[18.4,2356,935,2350,939,2337,916,2336,914,2341,910],[68.4,2615,920,2626,938,2616,944,2613,943,2602,925,2614,918],[17.6,2545,685,2520,695,2516,697,2513,691,2543,679],[13.2,2150,935,2142,939,2139,933,2154,926,2173,918,2176,923],[12.5,1763,1012,1766,1022,1758,1025,1754,1015,1752,1007,1761,1003],[13.1,2111,894,2105,897,2096,876,2098,875,2102,874],[14.4,2186,946,2169,958,2161,946,2181,934],[13.6,2178,928,2146,947,2145,944,2142,939,2176,923],[13.9,1870,1042,1895,1038,1899,1037,1899,1043,1870,1048],[14.2,2122,1027,2113,1032,2102,1013,2100,1014,2095,1006,2110,999],[12.4,2367,1042,2354,1051,2352,1047,2336,1056,2333,1051,2328,1043,2358,1026],[12,1706,940,1703,941,1691,914,1686,901,1689,900],[14.9,2116,888,2118,891,2111,894,2103,876,2103,873,2109,871],[13.4,2097,880,2105,897,2098,899,2094,891,2089,879,2096,876],[17.8,2180,884,2178,885,2186,898,2181,901,2177,902,2168,882,2177,877],[19.6,1913,944,1910,944,1907,930,1906,925,1915,922,1919,943],[17.4,2130,862,2139,882,2132,885,2124,867,2128,865,2126,859,2128,858],[25.4,2082,950,2080,951,2068,924,2070,923,2075,923,2086,948],[12.8,2125,888,2118,891,2108,869,2107,867,2114,864],[12.6,2002,954,2041,936,2052,965,2034,972,2033,969,2011,978,2012,980,2006,983,1995,955,2002,952],[12.4,2150,901,2155,911,2142,917,2141,915,2145,911,2137,894,2145,891],[19.5,1845,976,1849,989,1844,991,1849,1002,1833,1009,1831,1003,1825,1005,1822,991,1825,990,1822,982,1837,975,1839,978],[76.1,2352,1016,2335,1026,2334,1024,2327,1028,2324,1024,2331,1020,2325,1010,2324,1011,2321,1008,2341,996],[12.5,2293,972,2265,988,2262,988,2244,957,2244,951,2274,933,2285,952,2283,952],[14.1,2139,882,2135,873,2138,872,2135,867,2133,868,2131,864,2134,863,2133,860,2130,862,2128,858,2143,852,2153,874,2152,877],[16.3,1860,997,1854,1e3,1843,968,1859,964,1865,995],[19.7,1919,941,1919,943,1916,943,1915,940,1912,941,1913,944,1910,944,1908,935,1907,934,1912,932,1912,928,1907,930,1906,925,1915,922],[41.3,2293,972,2286,959,2295,954,2289,944,2282,948,2274,933,2295,923,2298,925,2315,955,2314,959],[24.2,2302,986,2304,988,2307,986,2311,992,2307,994,2309,997,2313,995,2316,1e3,2312,1003,2314,1006,2318,1003,2321,1008,2309,1015,2306,1011,2304,1013,2286,984,2301,975,2306,983],[19.6,1793,996,1795,1006,1788,1008,1787,1004,1786,1006,1780,1008,1779,1003,1775,1004,1774,1e3],[59.1,2183,1001,2173,984,2178,981,2180,984,2200,974,2204,982,2205,987,2203,990,2184,1002],[19.2,1795,1006,1788,1008,1787,1004,1780,1008,1779,1003,1775,1004,1774,1e3,1783,998,1783,1001,1788,1e3,1787,997,1793,996],[20.6,1796,1026,1791,1029,1787,1010,1790,1007,1795,1006,1796,1008,1798,1014],[20.3,1791,1029,1789,1022,1793,1020,1793,1016,1788,1017,1787,1010,1789,1010,1789,1008,1795,1006,1796,1008,1798,1014,1798,1024,1795,1028],[13.5,1853,1059,1848,1060,1841,1020,1846,1018],[39.9,1977,831,1950,840,1945,827,1972,818],[14.6,1866,1043,1861,1044,1856,1014,1861,1011],[16.9,2185,862,2179,865,2165,835,2171,832],[55,1830,829,1880,812,1887,830,1837,848],[16.7,2191,859,2185,862,2171,832,2178,830],[40.4,2183,1001,2163,1013,2153,996,2173,984],[35.9,2313,1036,2296,1046,2291,1038,2308,1028],[14.4,2038,1031,2024,1036,2022,1030,2055,1017,2058,1023],[13.1,1772,1010,1767,1011,1761,984,1766,982],[16.6,2200,855,2191,859,2178,830,2187,827],[13.8,2107,928,2108,931,2102,934,2092,914,2099,911],[16.4,2123,885,2116,888,2109,871,2115,867],[13.6,1875,1026,1877,1041,1872,1042,1867,1009,1873,1006],[17,2325,972,2306,983,2301,975,2321,964],[16.1,2115,928,2111,930,2109,927,2107,928,2099,911,2106,908],[14.4,1872,1042,1866,1043,1861,1011,1867,1009],[38.5,1953,961,1944,965,1940,949,1949,945],[12.1,2034,887,2038,896,2033,898,2023,876,2029,874],[12.3,1675,955,1666,959,1654,930,1662,926],[24,1741,959,1742,960,1733,965,1722,939,1731,935],[14.6,2047,995,2040,998,2040,1001,2014,1011,2012,1005,2046,991],[14.2,2139,912,2142,917,2133,920,2123,900,2132,896],[15.3,1967,955,1957,959,1951,938,1960,936],[14.2,2082,907,2076,909,2074,908,2066,890,2073,886],[13.5,1848,1060,1845,1060,1845,1056,1842,1056,1837,1022,1841,1020],[12.1,2288,1013,2279,1018,2266,996,2274,991],[18.9,1717,912,1724,931,1718,934,1710,914],[43.3,1861,975,1864,990,1852,995,1845,977,1860,971],[15.4,1534,1019,1526,998,1537,994,1545,1015],[15.7,2335,1039,2302,1058,2296,1046,2328,1028],[14.6,2330,980,2311,992,2306,983,2325,972],[12.5,1736,1014,1739,1025,1734,1027,1728,999,1733,997],[12.2,2130,929,2125,931,2122,925,2113,905,2118,902],[19.2,2252,884,2242,890,2234,877,2233,876,2244,871],[14.3,1564,1044,1544,1053,1540,1044,1559,1035],[13.4,1940,949,1944,965,1938,967,1932,944,1938,942],[13.8,2036,838,2025,842,2020,829,2030,826,2032,827],[20.1,2051,970,2053,974,2009,993,2006,987],[12.5,2101,806,2107,823,2102,825,2101,825,2093,804,2099,802],[14.1,2358,1026,2335,1039,2328,1028,2334,1024,2335,1026,2352,1016],[13.7,1745,890,1754,916,1750,918,1739,889,1744,888],[14.2,2169,958,2156,967,2154,963,2149,953,2161,946],[14.8,2028,850,2022,853,2013,832,2020,829],[23.8,2232,878,2225,882,2215,860,2222,857],[48.5,2240,969,2217,982,2198,941,2218,930],[14.4,1559,1032,1559,1035,1551,1038,1544,1026,1553,1021],[12.2,1654,930,1666,959,1661,961,1660,959,1648,932],[18.7,2302,1009,2304,1013,2293,1020,2291,1018,2274,991,2286,984],[13.1,2167,905,2160,908,2151,888,2158,886],[13.4,1744,1031,1750,1047,1744,1049,1744,1048,1737,1017,1742,1016],[16,2067,1009,2068,1012,2022,1030,2019,1024,2058,1008,2060,1012],[15.6,2018,854,2013,856,2005,834,2013,832,2022,853],[14,1559,1035,1551,1038,1544,1026,1553,1021,1560,1034],[13.7,1706,974,1707,978,1704,979,1701,981,1690,955,1696,952],[13.2,1701,981,1697,982,1696,981,1694,982,1692,978,1683,958,1690,955],[14.1,2012,917,2018,933,2012,936,2011,934,2003,915,2007,914,2009,918],[40.8,2242,890,2242,891,2231,897,2230,896,2225,882,2234,877],[12.3,1703,941,1693,946,1681,919,1686,916,1691,914],[16.5,2341,996,2321,1008,2316,1e3,2311,992,2330,980],[14.3,2192,894,2201,912,2194,916,2185,895,2191,892],[38.5,2173,918,2154,926,2148,914,2155,911,2167,905],[12.3,1680,1033,1687,1047,1683,1049,1679,1051,1671,1033,1676,1030,1678,1034],[15.6,2308,1028,2291,1038,2285,1028,2309,1015,2312,1013,2316,1020,2319,1018,2320,1021],[12.6,1701,936,1703,941,1693,946,1692,944,1681,919,1686,916,1687,919,1692,916],[13.5,2225,882,2231,896,2222,901,2221,900,2211,878,2221,874],[15.3,2063,999,2065,1005,2019,1024,2014,1011,2060,993],[9.9,1595,431,1596,433,1586,439,1586,443,1620,473,1615,479,1572,441,1572,438,1592,426],[9.6,2189,558,2197,576,2189,579,2180,558,2187,555],[7.8,2035,257,2032,249,2048,247,2049,253,2049,260,2039,262,2038,256],[7.7,1706,208,1686,226,1680,221,1686,216,1699,204],[8.1,1878,559,1886,576,1880,578,1878,573,1870,557,1874,555,1876,560],[36,2598,403,2564,411,2562,402,2561,400,2594,392],[54.7,2048,593,2057,613,2046,619,2045,618,2033,593,2033,591,2044,586],[9.6,1970,486,1946,497,1944,491,1966,481,1968,482],[12.1,2316,505,2327,540,2320,542,2313,519,2309,506,2315,504],[11.6,2240,480,2244,485,2240,488,2248,501,2239,507,2226,489],[6.7,1966,582,1954,587,1953,586,1951,582,1957,579,1952,570,1958,567],[13.7,1949,505,1948,502,1951,500,1950,496,1968,487,1970,486,1974,494],[31,2317,531,2304,535,2296,512,2309,508],[3.6,1650,405,1628,433,1623,429,1631,419,1644,404],[6.8,2165,162,2160,179,2156,178,2155,181,2158,182,2158,184,2152,182,2158,161],[12,1701,32,1705,21,1722,27,1715,46,1708,46,1710,40,1705,38,1703,45,1696,45],[14,2109,361,2106,370,2109,373,2106,382,2087,375,2094,356],[27.7,2261,399,2254,413,2252,412,2248,418,2244,416,2244,412,2254,395],[8.9,1901,539,1878,550,1876,544,1898,533],[44.5,2569,392,2564,393,2564,391,2556,393,2557,396,2552,397,2549,386,2566,381],[15.9,2576,321,2553,328,2552,320,2571,315,2574,314],[9.1,1792,605,1801,613,1780,621,1777,619,1790,603],[6.5,1934,464,1931,464,1926,453,1950,443,1955,454,1956,456],[13.2,1904,568,1896,549,1903,545,1912,563,1912,565],[12.6,2100,189,2103,196,2094,196,2083,170,2090,166],[46.2,2556,342,2558,347,2575,341,2578,353,2540,366,2535,350,2548,345,2549,347,2553,346,2552,343],[49.3,2423,497,2404,502,2398,483,2417,478],[4.5,1986,450,1965,460,1959,447,1966,444,1968,447,1984,444],[48.6,2490,338,2494,352,2493,354,2481,358,2476,339,2489,335],[44.1,2481,358,2483,362,2476,364,2473,354,2469,341,2476,339],[9.1,2186,440,2206,452,2204,456,2173,437,2175,434],[4.1,1635,443,1617,463,1609,457,1627,437],[8.2,1601,104,1593,155,1582,154,1586,142,1596,103],[91.6,2172,543,2165,546,2168,554,2166,556,2151,563,2141,556,2170,539],[12.8,2438,517,2431,520,2432,523,2415,529,2411,519,2414,518,2411,511,2423,507,2423,510,2434,507],[48.8,2439,459,2434,444,2447,439,2451,449,2451,456],[10.6,2284,116,2266,121,2265,113,2267,107,2271,96],[8,1994,452,1967,464,1965,460,1992,447],[14.1,1660,106,1659,155,1651,154,1651,142,1654,142,1654,138,1651,137,1652,106],[16.6,2423,402,2417,384,2426,381,2432,397,2431,400],[74.1,2221,617,2207,622,2201,603,2204,602,2218,597,2224,616],[9.3,2092,576,2080,582,2075,572,2085,567,2087,568],[8.1,1889,-18,1912,-9,1910,-4,1900,-7,1899,-4,1880,-10,1882,-14,1872,-18,1874,-24],[48.3,2503,356,2509,376,2490,382,2483,364,2495,360,2493,352,2494,352,2496,358],[13.7,1942,525,1952,546,1944,550,1934,529,1938,527,1936,524,1941,522],[10.1,1710,542,1701,553,1663,520,1673,510,1688,524],[53.7,2332,475,2326,477,2324,473,2313,476,2310,464,2313,463,2327,458],[16.7,2298,517,2304,535,2294,538,2292,536,2290,534,2284,515,2296,512],[73.6,2268,281,2259,279,2253,275,2259,264,2271,258,2274,268,2271,269,2275,279],[13.7,2033,618,2004,633,2002,627,2006,625,2031,613],[13.3,2166,569,2176,593,2170,596,2169,593,2164,597,2154,572,2165,566],[16.5,2184,184,2177,183,2180,173,2178,173,2180,166,2191,169],[11.2,2085,502,2086,510,2067,513,2063,489,2077,487,2078,491,2083,494],[12.4,2210,177,2207,185,2203,183,2201,187,2193,184,2197,171,2211,176],[48.2,2446,334,2422,342,2421,337,2418,338,2415,330,2442,321],[29.3,2484,422,2480,423,2478,418,2473,420,2475,425,2469,427,2465,413,2479,408],[7.2,1790,384,1787,402,1774,400,1778,382],[7.2,1686,460,1697,465,1691,496,1666,475,1683,458],[6.4,1820,554,1841,595,1833,599,1812,564],[16.6,1675,369,1679,370,1678,376,1676,376,1675,381,1673,394,1662,392,1665,368],[29.2,2467,356,2461,358,2454,338,2467,335,2472,350,2466,352],[6.3,1898,533,1859,551,1858,550,1853,539,1893,521],[6.1,1982,301,1981,297,1996,294,2007,292,2006,300,1982,302],[12.9,2036,452,2052,462,2044,476,2041,474,2025,464,2027,461,2025,459,2031,454,2034,456],[39,2222,325,2206,353,2197,348,2203,337,2213,320],[9.2,1988,523,1960,536,1958,532,1986,519],[8.5,2221,576,2222,578,2219,579,2211,568,2200,548,2203,546],[61.4,1886,658,1894,676,1883,681,1877,664,1880,659,1885,657],[6.7,1860,448,1845,455,1842,447,1846,446,1848,445,1849,439,1855,440],[78.1,2393,471,2379,474,2372,456,2378,446,2379,440,2383,439],[6.2,2022,210,2022,213,2019,213,2019,209,2017,209,2017,213,2015,213,2015,190,2022,189],[79.9,2439,314,2442,321,2422,328,2415,330,2414,325,2420,323,2417,312,2437,307],[9.6,1948,210,1961,212,1956,236,1949,236],[8.8,1886,351,1886,353,1878,352,1878,348,1879,332,1887,332],[44.3,2555,479,2534,486,2523,453,2549,446,2558,477],[9.2,1586,402,1588,406,1557,421,1554,413,1581,401,1582,403],[3.6,1907,461,1888,470,1879,474,1876,468,1915,450,1919,456],[10.3,2190,591,2184,594,2172,567,2170,563,2180,558,2189,579,2185,580],[8.5,2108,162,2118,184,2114,187,2115,186,2118,192,2113,194,2099,162,2107,158],[19.6,1596,103,1588,125,1590,126,1587,136,1580,132,1590,105],[73.4,2335,486,2326,457,2333,460,2344,466,2349,481],[8.8,1691,496,1698,502,1711,505,1692,527,1688,524,1666,504,1681,487],[15.8,2190,171,2184,184,2174,182,2180,166,2191,169],[9.2,1954,517,1947,520,1937,494,1944,491],[9.5,2060,527,2063,537,2065,536,2066,542,2059,545,2058,541,2055,542,2052,525,2060,523],[21,2088,442,2076,459,2071,456,2077,444,2078,445,2082,439],[52.9,2363,315,2352,309,2360,292,2373,297],[9.9,2179,413,2216,434,2213,440,2172,416,2174,411],[13.3,2192,229,2203,233,2200,242,2198,241,2178,234,2181,225],[72.8,2361,358,2360,360,2357,361,2360,370,2366,368,2367,372,2348,378,2342,360,2359,354],[16.9,2310,245,2308,248,2299,243,2296,232,2318,232],[13.5,1980,506,1960,516,1957,511,1955,512,1954,509,1976,498],[23.8,1914,-45,1909,-30,1890,-37,1896,-52,1914,-46],[35.1,1742,211,1748,199,1756,200,1756,194,1750,193,1755,184,1764,184,1767,188,1764,223,1750,225,1751,211],[5,1904,545,1888,553,1887,550,1883,552,1881,548,1901,539],[36.1,2168,407,2174,411,2173,414,2167,411,2164,417,2169,420,2165,427,2150,420,2157,401],[13,1570,214,1570,220,1573,220,1577,226,1560,227,1560,220,1562,220,1562,215,1559,215,1558,202,1564,201],[11.1,1941,200,1941,215,1945,215,1946,229,1940,229,1932,229,1931,200],[44.6,2421,369,2403,376,2394,352,2410,346,2413,344],[76.2,2330,308,2335,311,2333,315,2343,322,2346,332,2335,336,2331,337,2320,306,2325,305],[42.1,2133,468,2141,472,2134,486,2138,488,2134,496,2140,498,2125,510,2117,507],[4.8,1962,142,1961,144,1984,145,1982,167,1968,167,1968,147,1962,147,1961,145,1958,145,1958,142],[50.6,2422,494,2423,497,2404,502,2402,496,2410,494,2409,492,2418,489,2417,486,2414,487,2413,482,2418,481],[16.9,2571,315,2552,320,2551,317,2548,317,2547,314,2559,311,2570,308,2572,309,2574,314],[68.6,2311,514,2317,531,2304,535,2300,523,2298,517,2307,514],[11.2,1883,552,1893,573,1886,576,1878,559,1875,551,1877,550,1878,552,1882,550],[34.3,2327,458,2335,486,2318,491,2313,476,2310,464],[29.9,2250,376,2239,395,2209,378,2212,371,2223,377,2230,364],[10.5,1792,490,1788,520,1782,519,1794,430,1801,431],[9.5,1914,530,1915,532,1912,534,1923,559,1917,560,1905,533,1914,529],[11.2,2524,444,2518,446,2505,400,2511,399],[9.9,2235,294,2226,313,2220,310,2230,290,2238,274,2244,277],[6.3,2004,578,1998,566,1984,573,1982,568,2001,559,2004,558,2012,574],[35.5,2230,268,2227,277,2220,274,2218,280,2224,282,2220,292,2201,284,2210,261],[14.4,1901,390,1905,398,1879,400,1879,396,1876,395,1875,393,1878,392],[37.7,2191,340,2189,347,2196,350,2191,360,2186,358,2184,365,2182,365,2181,366,2183,367,2179,377,2172,373,2171,371,2184,337],[22.3,2227,549,2225,550,2218,539,2241,527,2249,535],[10,1868,524,1860,528,1859,526,1850,530,1848,526,1865,518,1887,508,1890,515],[9.2,1845,574,1852,591,1847,593,1841,580,1838,568,1842,567],[7,1833,534,1834,536,1824,540,1821,533,1811,527,1800,524,1795,523,1797,505,1815,519,1824,515],[10.1,2156,160,2138,158,2138,150,2147,150,2160,153,2160,159,2157,158],[13.3,2263,556,2241,569,2239,568,2234,571,2232,568,2260,550],[9.7,2062,532,2066,542,2056,546,2052,525,2060,523],[27.4,2250,376,2230,364,2245,339,2261,348,2263,351,2262,355],[54.7,2473,358,2476,364,2469,366,2473,378,2468,379,2461,358,2473,354,2474,358],[50.1,2259,264,2253,275,2246,273,2256,252,2262,237,2264,239,2271,258],[10.4,1915,152,1914,158,1929,157,1928,168,1904,168,1900,167,1900,164,1905,149],[27.3,2129,368,2128,370,2113,365,2114,363,2094,356,2107,331,2112,336,2111,338,2117,340,2128,349,2125,355,2133,358],[6.7,1797,-30,1794,-24,1763,-36,1765,-40,1784,-34],[6.9,1785,217,1780,244,1771,241,1773,220,1775,217],[76.5,2167,615,2171,625,2164,627,2166,632,2155,635,2145,615,2156,609,2159,614,2159,619],[9.2,2201,603,2162,616,2162,618,2159,619,2158,615,2159,614,2155,608,2159,606,2161,610,2198,596],[19.4,2198,466,2197,468,2194,469,2164,453,2167,447],[60.9,2143,395,2138,407,2117,401,2092,393,2097,378],[29,2276,577,2262,582,2260,578,2257,580,2247,566,2263,556,2272,568],[75.3,2293,592,2289,594,2283,575,2296,570,2311,565,2317,584],[30.2,2206,558,2203,560,2204,562,2207,560,2211,568,2197,576,2193,568,2195,567,2194,565,2192,565,2189,558,2201,551],[41.3,1998,499,2029,494,2031,511,2002,515,1999,514,1992,500],[12.3,1819,327,1814,342,1809,340,1808,344,1804,344,1806,338,1808,338,1808,336,1806,335,1808,325],[3.8,1850,532,1855,544,1853,545,1846,532,1838,538,1842,547,1839,548,1833,534,1847,527],[78.1,2398,483,2401,492,2396,494,2397,496,2402,496,2408,510,2394,515,2384,486],[2.8,1716,510,1728,521,1738,511,1748,513,1726,538,1717,548,1693,528,1711,506],[21.5,2457,366,2459,372,2456,374,2457,378,2461,377,2465,389,2458,391,2454,379,2448,362,2452,361,2454,366],[29.6,2117,401,2136,406,2134,413,2136,414,2134,420,2111,414],[10.1,1675,512,1673,514,1686,526,1688,524,1694,529,1692,531,1703,541,1705,538,1710,542,1701,553,1663,520,1673,510],[36.9,2200,242,2196,250,2182,245,2183,240,2179,238,2180,234],[22.2,2245,530,2230,539,2233,543,2226,547,2227,549,2225,550,2218,539,2239,527,2242,528],[5.5,1977,534,1967,539,1966,537,1964,538,1962,535,1974,529,1988,523,1990,527,1989,529],[43.8,2503,356,2496,358,2494,351,2521,343,2528,367,2528,370,2516,373,2510,354],[4,2143,198,2164,208,2159,214,2157,213,2144,206,2147,202,2139,198,2140,196],[37.5,1817,-42,1824,-57,1833,-62,1835,-68,1828,-71,1832,-82,1851,-75,1846,-62,1836,-49,1820,-41],[8.7,2032,249,2035,257,2032,258,2033,260,2035,259,2036,262,2026,266,2022,253,2021,249,2030,246],[14.7,1698,28,1692,44,1679,39,1681,33,1683,30,1677,28,1680,18,1700,24],[13.4,1568,372,1569,375,1542,387,1539,380,1545,378,1547,381,1550,380,1548,376,1554,374,1555,378,1558,376,1557,373,1563,370,1564,374],[16.1,2517,240,2524,262,2481,274,2480,272,2478,272,2472,251,2480,248,2478,240],[20.8,1580,147,1579,151,1582,152,1579,164,1576,171,1572,170,1571,172,1578,172,1577,178,1565,181,1562,179,1575,145],[41.6,2493,311,2484,313,2479,297,2486,296,2485,293,2488,292,2504,287,2510,306],[15.9,1706,240,1714,235,1717,240,1721,237,1719,232,1728,227,1734,236,1724,242,1725,243,1723,244,1722,243,1709,250,1704,241],[27,2426,381,2417,384,2415,377,2409,379,2412,386,2400,391,2398,388,2403,386,2401,380,2396,382,2394,379,2421,369],[75.2,2100,659,2094,641,2104,637,2101,624,2117,618,2130,641,2131,645,2128,649],[46.8,2442,427,2447,439,2434,444,2439,459,2433,461,2427,445,2429,445,2427,439,2418,441,2414,428,2421,426,2423,433],[70,2230,364,2223,377,2211,370,2216,362,2205,355,2222,326,2222,325,2245,339],[5.4,1853,410,1840,405,1847,375,1853,376,1859,384,1862,391,1862,400,1861,403,1855,402],[25.3,2018,469,1978,480,1971,464,2002,449,2011,456],[75.5,2283,576,2289,594,2258,604,2258,603,2252,586,2282,575],[31.4,1743,34,1774,44,1780,48,1779,51,1718,48,1726,26],[17.8,2456,344,2471,387,2465,389,2457,366,2447,340,2454,338],[9.3,2334,256,2331,262,2319,255,2312,248,2315,242,2318,236,2345,236],[11.5,1768,312,1763,328,1759,329,1758,333,1761,333,1760,335,1754,333,1762,310],[47,2509,474,2514,486,2512,487,2513,490,2501,494,2500,492,2498,492,2498,490,2500,489,2497,482,2508,478,2507,474],[45.4,2430,491,2422,494,2417,478,2456,468,2458,469,2462,480,2429,490],[8,2085,502,2083,494,2078,491,2077,487,2084,486,2105,441,2121,446,2122,449,2104,497,2093,505],[7.9,2474,15,2475,19,2480,19,2485,47,2475,49,2473,35,2470,35,2470,34,2469,34,2466,16,2462,17,2460,8,2473,5],[44.2,2516,492,2497,498,2484,461,2503,456,2505,462],[94.5,2371,387,2374,396,2377,395,2385,414,2372,418,2364,412,2357,409,2349,389,2372,381,2374,387],[46.8,2506,464,2509,473,2504,474,2503,472,2495,474,2499,487,2494,489,2486,466,2495,463,2495,465,2505,462],[2.5,1853,410,1866,415,1881,417,1881,414,1888,414,1895,422,1862,438,1859,431,1834,427,1840,405],[20.7,2361,291,2356,300,2353,298,2352,300,2355,302,2351,310,2348,308,2346,310,2350,312,2345,322,2339,319,2355,288],[69,2256,444,2257,448,2236,454,2233,449,2238,440,2240,443,2241,445,2250,442,2249,439,2250,437,2257,440],[89.5,2411,273,2420,271,2425,290,2409,294,2402,292,2380,281,2390,263],[77.5,2411,511,2414,518,2411,519,2415,529,2432,523,2431,520,2438,517,2445,536,2446,540,2408,554,2394,515,2409,510],[30.8,2365,527,2347,534,2343,525,2346,524,2344,511,2339,512,2335,498,2349,495,2353,497],[9.2,2128,153,2129,176,2126,176,2128,191,2124,183,2122,153],[70.8,2300,358,2290,351,2288,352,2282,348,2281,343,2284,339,2287,330,2293,328,2296,330,2304,353,2302,357],[80.1,2543,434,2523,440,2511,398,2533,390,2536,392,2545,424,2546,434],[57.1,2280,325,2268,318,2266,316,2269,311,2271,312,2273,306,2272,302,2284,298,2287,312],[18.7,2229,292,2220,310,2214,306,2220,293,2231,268,2239,271],[75.4,2344,238,2334,256,2316,246,2317,244,2315,242,2318,236,2325,238,2326,236,2329,238,2330,236,2333,238,2334,237,2340,238,2341,236],[46.9,2474,436,2478,450,2460,454,2454,441,2452,441,2451,437,2459,433,2458,429,2466,427,2470,437],[3.5,2100,625,2103,631,2094,634,2095,637,2061,653,2058,648,2090,632,2089,629,2091,628,2085,615,2056,630,2061,640,2056,642,2050,628,2088,608,2097,626],[19.5,1822,-11,1817,1,1813,0,1812,2,1816,3,1804,35,1775,24,1780,10,1794,15,1796,11,1797,12,1804,-4,1791,-9,1796,-21],[10.3,2402,109,2409,125,2406,126,2403,119,2367,135,2366,133,2362,135,2334,147,2328,137,2370,118,2371,122],[37.9,1760,155,1765,111,1770,112,1773,115,1771,150,1768,155],[35,2184,337,2191,340,2189,347,2196,350,2191,360,2186,358,2184,365,2182,365,2181,366,2183,367,2178,379,2170,375,2168,371,2180,339,2182,337],[68.7,2277,278,2284,298,2266,304,2266,298,2271,296,2269,289,2268,289,2267,287,2263,288,2266,282],[9.1,1847,593,1841,595,1820,554,1828,550,1833,560],[6.9,2122,160,2120,161,2121,164,2122,164,2123,167,2121,167,2121,172,2123,172,2122,183,2129,194,2125,196,2123,190,2115,160,2122,158],[28.5,1841,478,1828,484,1831,491,1849,482,1857,500,1837,509,1840,515,1860,506,1865,518,1848,526,1833,534,1824,515,1815,519,1797,505,1799,490,1839,473],[16.1,1700,-130,1693,-112,1685,-115,1684,-110,1691,-107,1683,-83,1664,-90,1666,-95,1665,-95,1668,-105,1669,-104,1673,-119,1675,-118,1676,-123,1675,-123,1682,-137],[79.8,2542,413,2531,416,2530,419,2527,418,2527,416,2517,418,2511,398,2533,390,2536,392],[16.7,1880,-56,1890,-52,1891,-54,1896,-52,1914,-46,1914,-45,1928,-38,1917,-7,1869,-25],[8.5,2159,193,2164,195,2167,193,2174,196,2171,200,2164,208,2159,206,2161,204,2154,200,2157,192],[46.4,2527,465,2514,469,2516,476,2529,472,2532,479,2517,484,2515,479,2511,478,2510,475,2513,474,2512,472,2509,474,2506,465,2510,464,2509,463,2506,464,2504,459,2523,453],[73.7,2158,615,2159,619,2167,615,2173,634,2155,640,2149,638,2136,615,2154,607,2159,614],[17.8,2314,382,2327,420,2322,428,2320,436,2295,444,2274,433,2312,382],[16.9,1880,-56,1890,-52,1891,-54,1896,-52,1919,-43,1928,-38,1917,-7,1897,-15,1903,-32,1895,-35,1889,-18,1869,-25],[10.8,1951,134,1919,154,1915,147,1920,144,1920,138,1931,131,1928,127,1934,124,1931,120,1939,115,1944,123,1949,120,1952,124,1958,120,1962,127],[3.4,2085,115,2081,113,2074,136,2065,133,2109,20,2116,22,2116,24,2097,78],[18.3,2238,274,2237,275,2233,273,2231,277,2235,279,2232,286,2226,284,2225,288,2230,290,2226,298,2222,296,2221,300,2224,302,2220,310,2214,306,2231,268,2239,271],[25.8,2030,489,2035,516,2e3,521,1994,516,1987,497,1998,495,1998,499,2029,494,2029,489],[10.5,1828,484,1831,491,1858,478,1866,496,1837,509,1840,515,1869,502,1874,514,1833,534,1824,515,1815,519,1797,505,1799,490,1839,473,1841,478],[16.5,1984,197,1984,191,2e3,190,2005,191,2005,200,2001,213,1994,212,1994,207,1985,209,1985,202,1989,202,1989,197],[4.3,2126,200,2107,158,2122,153,2123,167,2124,184,2130,197],[8.6,1830,554,1826,555,1831,564,1834,562,1837,570,1834,571,1836,575,1838,573,1841,580,1839,582,1840,585,1843,583,1847,592,1841,595,1835,583,1837,582,1835,578,1833,579,1830,572,1832,571,1831,569,1828,570,1820,554,1828,550],[73.5,2337,280,2332,289,2329,287,2328,289,2329,295,2324,304,2325,305,2323,306,2320,297,2318,297,2311,275,2312,275,2312,270,2318,270],[47.5,2445,536,2439,520,2452,516,2445,494,2457,490,2459,497,2465,495,2469,506,2463,514,2462,523,2459,524,2459,530,2456,531,2456,532],[38.8,1714,199,1686,200,1685,193,1687,193,1687,187,1684,187,1684,181,1689,180,1692,181,1692,180,1713,180],[34,2138,158,2138,165,2132,165,2132,172,2138,172,2138,176,2133,176,2133,180,2139,180,2142,187,2141,191,2139,191,2139,188,2134,188,2134,195,2130,196,2127,182,2129,182,2129,179,2127,179,2126,176,2129,176,2128,153,2138,152],[44,2462,535,2446,540,2439,520,2452,516,2445,494,2466,487,2474,508,2468,512,2466,518,2467,526,2465,526],[65.9,2243,427,2263,438,2269,442,2269,445,2262,450,2237,458,2233,457,2227,452,2227,447,2239,428],[11.4,2064,289,2064,277,2061,273,2060,268,2069,266,2069,271,2069,278,2071,280,2073,287,2066,290,2066,288],[62.4,2316,267,2337,279,2332,289,2329,287,2328,289,2329,295,2324,304,2325,305,2321,306,2318,300,2309,274,2310,274,2309,267,2311,266],[41.7,2038,527,2040,538,2030,542,2032,545,2028,547,2029,548,2032,547,2036,551,2043,548,2042,547,2048,546,2053,558,2032,568,2024,548,2022,549,2014,531,2015,529,2038,526],[8.6,1634,147,1631,169,1621,171,1624,147],[7.3,1611,104,1606,146,1594,144,1601,104],[13.7,2004,578,1995,583,1989,570,1998,566],[17.9,1728,-120,1711,-73,1692,-80,1710,-126],[5.7,1628,104,1624,147,1615,147,1620,104],[8.7,1642,148,1641,168,1631,169,1634,147],[14.8,2560,435,2554,436,2548,413,2554,412],[7.7,1825,187,1824,209,1814,208,1816,186],[9.3,1783,583,1765,608,1757,601,1774,577],[12.2,2198,369,2191,386,2182,381,2189,364],[17.2,1766,-106,1749,-59,1730,-66,1747,-113],[10.2,1933,526,1926,529,1915,505,1921,502],[29.3,1863,80,1855,102,1824,100,1826,66],[78.3,1952,710,1936,716,1928,698,1946,692],[16.5,1571,380,1544,393,1542,387,1569,375],[9.8,1577,403,1554,413,1551,406,1574,396],[18.1,1747,-113,1730,-66,1711,-73,1728,-120],[12.6,2294,397,2290,404,2259,387,2264,379],[12.2,2108,185,2100,189,2090,166,2099,162],[9.5,1764,568,1746,592,1740,587,1760,564],[19,1803,-92,1786,-45,1768,-52,1785,-99],[22.9,2334,538,2327,540,2316,505,2322,503],[10.5,1785,-99,1768,-52,1749,-59,1766,-106],[4.6,1636,105,1634,147,1624,147,1628,104],[5.7,1728,110,1727,137,1717,136,1718,110],[6.1,1652,106,1651,125,1644,125,1644,106],[11.5,2432,28,2441,24,2450,44,2441,48],[43.1,2035,515,2031,491,2041,490,2046,513],[34.7,1786,-4,1697,-37,1704,-55,1792,-22],[7.8,1816,186,1814,208,1806,208,1808,186],[78.5,1936,716,1916,723,1909,705,1928,698],[41.9,2063,511,2055,512,2052,493,2059,492],[5.5,1621,171,1612,173,1615,147,1624,147],[8.3,1704,426,1700,449,1694,448,1698,425],[7,1808,186,1806,208,1790,207,1792,185],[12.2,1931,389,1909,405,1906,398,1925,382],[8.9,1574,396,1551,406,1547,399,1571,388],[35.6,1733,-13,1725,7,1689,-7,1696,-27],[43.9,2176,392,2168,407,2157,401,2163,386],[10.1,2164,468,2147,501,2141,499,2159,465],[8.3,1735,182,1726,209,1721,207,1729,182],[9.1,1792,185,1790,207,1782,206,1784,184],[5.8,1692,412,1666,444,1662,440,1682,411],[47.3,2243,421,2278,441,2279,446,2277,450,2264,455,2236,463,2226,458,2222,455,2221,450,2234,425,2239,421],[26.6,2505,449,2498,450,2491,424,2498,423],[9.1,2270,492,2260,495,2257,481,2266,477],[10.2,1670,107,1668,164,1658,165,1660,106],[7.8,2035,209,2022,210,2022,189,2029,189],[5.7,1736,111,1733,144,1726,143,1728,110],[16.1,2458,391,2439,397,2437,396,2433,385,2454,379],[16.9,2469,426,2458,429,2453,417,2465,413],[8.6,1606,146,1604,174,1591,176,1594,144],[48.8,2504,308,2493,311,2488,292,2499,289],[73.5,2370,382,2348,389,2345,380,2366,373],[9.8,2251,280,2232,317,2226,313,2244,277],[16.2,1693,384,1691,403,1672,400,1675,381],[5.6,2066,233,2070,259,2063,260,2061,233],[8.3,1729,303,1723,321,1713,318,1720,300],[62.7,1904,692,1889,697,1883,681,1897,675],[9,2204,520,2197,529,2185,512,2192,509],[6.2,1750,438,1740,511,1738,511,1735,510,1746,438],[9.5,2024,311,2014,337,2004,333,2013,308],[9.5,1914,529,1905,533,1897,515,1897,513,1904,509],[8.1,1926,529,1921,531,1920,528,1910,507,1915,505],[11.2,1665,6,1660,19,1628,7,1632,-5,1634,-6],[9.3,1741,183,1729,215,1724,213,1735,182],[9.6,1593,155,1591,176,1577,178,1582,154],[7.9,1574,386,1547,399,1544,393,1571,380],[7,1727,137,1725,162,1716,161,1717,136],[5.7,1691,454,1670,448,1675,441,1693,447],[35.1,2335,486,2318,491,2315,480,2332,475],[20.7,2229,569,2224,572,2223,570,2208,544,2212,541],[7.9,1952,570,1957,579,1951,582,1939,559,1945,556],[9.1,1764,560,1740,587,1735,582,1759,555],[9.3,2258,282,2239,321,2232,317,2251,280],[5.1,1744,112,1741,144,1734,144,1736,111],[10.6,1653,490,1642,502,1627,489,1637,477],[7.5,1835,187,1832,210,1824,209,1825,187],[5.5,1925,466,1933,485,1929,487,1916,460,1922,458],[6.1,1820,553,1812,564,1799,569,1796,566,1814,542],[16.3,2569,182,2581,181,2582,219,2572,219],[8.6,1644,106,1642,148,1634,147,1636,105],[10.6,1640,222,1632,222,1631,219,1628,190,1636,189],[10.6,1794,430,1790,461,1783,461,1788,429],[7.4,1754,112,1749,163,1739,162,1744,112],[9.8,1764,113,1759,164,1749,163,1754,112],[12,2468,311,2468,313,2462,315,2456,294,2462,292],[42.2,2162,434,2154,448,2142,442,2148,427],[11,2450,44,2441,48,2424,12,2433,8],[9.3,2197,529,2193,533,2192,531,2188,534,2178,517,2185,512],[75.4,2100,659,2069,670,2061,653,2078,644,2093,637],[41.6,2046,513,2035,515,2031,490,2041,488],[9.3,1679,490,1657,515,1651,510,1674,485],[8,2189,434,2186,440,2165,428,2168,422],[10.5,2209,446,2206,452,2188,441,2191,435],[7.7,1754,523,1760,529,1733,560,1725,553,1752,522],[8.9,1979,550,1976,543,1993,535,1997,542],[54.5,2437,337,2426,341,2422,328,2434,324,2435,326,2434,327],[24.5,2295,389,2299,391,2294,397,2264,379,2267,373],[6.2,1656,20,1647,42,1615,41,1627,9],[42.5,2266,299,2252,328,2245,324,2259,295],[9.3,1590,224,1577,226,1570,214,1564,201,1579,198],[55.6,2173,482,2178,490,2167,497,2160,486],[9.7,1780,401,1779,407,1786,408,1784,420,1772,417,1774,400],[6.4,2048,206,2035,211,2035,209,2029,189,2038,189],[10.1,1591,210,1594,224,1590,224,1579,198,1588,197],[5.2,2130,426,2128,432,2107,426,2108,420],[8.2,2271,494,2274,508,2264,511,2262,501,2260,495,2270,492],[15,2349,285,2335,311,2330,308,2344,282],[8.9,1791,591,1773,615,1765,608,1783,583],[11.9,1710,-126,1692,-80,1683,-83,1691,-107,1700,-130],[11.5,1709,374,1704,405,1691,403,1693,384,1695,372],[36.1,1620,104,1615,147,1606,146,1611,104,1611,102],[11.7,2223,570,2222,571,2224,574,2221,576,2203,546,2208,544],[74,2241,610,2224,616,2224,615,2218,597,2235,591],[73.6,1907,700,1916,723,1901,729,1889,697,1904,692],[8,1748,183,1734,219,1729,216,1741,183],[43.6,2220,428,2216,434,2194,422,2198,416],[8,1597,431,1607,419,1614,425,1604,437],[5.1,1734,420,1727,458,1720,456,1727,419],[15.9,2486,454,2477,424,2480,423,2484,422,2492,452],[8.9,2026,615,2010,623,2006,613,2002,605,2018,598],[73,2442,427,2423,433,2421,426,2440,419],[8.8,2218,597,2201,603,2198,596,2215,590],[58.9,1919,665,1894,676,1886,658,1912,647],[6,1985,124,1977,144,1961,144,1962,142,1970,118],[4.9,1615,208,1616,221,1608,222,1607,208,1606,194,1614,193],[13.7,1880,6,1878,10,1855,1,1859,-9,1882,-1],[29.5,2182,590,2176,592,2166,569,2172,567],[8.2,1833,599,1823,603,1799,569,1812,564],[13.1,2260,550,2235,566,2232,561,2256,546],[9.6,1664,495,1651,510,1647,506,1665,485,1668,488,1663,494],[74.6,2100,659,2069,670,2061,653,2078,644,2079,646,2094,641],[4.9,1860,253,1859,260,1838,256,1839,250],[10.5,1935,514,1940,523,1933,526,1921,502,1928,498],[7.4,1675,441,1670,448,1664,446,1666,444,1692,412,1698,413],[6.3,1830,40,1819,37,1835,-7,1852,-1,1843,25,1836,22],[75.2,2258,604,2241,610,2235,591,2252,586],[48.3,2609,447,2565,458,2561,442,2605,431],[15.9,2486,454,2479,455,2474,436,2472,429,2478,428],[7.4,2525,198,2514,202,2511,195,2540,182,2542,187,2524,195],[43.2,2258,299,2245,324,2239,321,2250,299,2252,300,2253,297],[19.6,2519,337,2497,343,2495,337,2517,331],[106.3,2300,381,2295,389,2267,373,2277,357,2304,373],[9.4,1784,184,1782,207,1774,206,1775,183],[5.8,1682,411,1662,440,1657,436,1663,426,1673,409],[9.2,2188,534,2186,535,2187,537,2181,540,2170,521,2178,517],[9.4,1758,515,1733,544,1726,538,1748,513],[3.3,1894,628,1891,621,1901,617,1910,612,1914,620],[16.9,2290,404,2285,412,2261,399,2254,395,2259,387],[22.6,2339,512,2347,534,2338,537,2334,538,2322,503,2335,499],[9.4,1733,544,1715,565,1708,559,1726,538],[16.3,2578,327,2551,336,2549,330,2576,321],[10.1,2222,423,2220,428,2198,416,2193,413,2196,408],[8.7,1760,554,1735,582,1730,578,1762,541,1765,544,1757,552],[7.3,1782,519,1789,521,1770,543,1764,538],[10,2159,465,2141,499,2136,496,2154,462],[25.1,2222,423,2196,408,2201,400,2226,413,2226,416],[15.2,2355,288,2339,319,2333,315,2349,285],[23.9,2652,396,2614,406,2613,397,2649,388],[8.8,1824,540,1828,550,1820,554,1820,553,1814,542,1821,533],[73.7,2235,355,2223,377,2212,371,2211,370,2223,348],[4.1,1625,435,1612,450,1607,455,1600,448,1617,428],[9.3,2484,130,2489,154,2481,156,2477,134,2475,123,2483,121],[13.7,2526,297,2520,298,2514,278,2520,276],[22,2648,388,2613,397,2612,391,2646,382],[8.3,1911,22,1915,23,1906,47,1890,41,1899,17],[7.2,1909,311,1918,324,1910,328,1901,312,1907,309],[71.4,2593,386,2569,392,2566,381,2566,379,2590,372],[10.7,2444,370,2430,375,2427,369,2442,364,2448,362,2450,368],[10.5,1931,389,1925,381,1944,367,1949,375],[9.3,2164,597,2166,603,2160,605,2158,601,2147,576,2154,572],[14.1,2035,622,2006,637,2004,633,2033,618],[3.4,1764,354,1758,366,1749,362,1755,351,1758,346,1766,350],[8.6,2092,192,2086,194,2081,184,2074,188,2069,176,2083,170],[9.2,1820,533,1783,583,1774,577,1811,527],[9.1,2115,231,2120,248,2113,250,2109,236,2107,231,2113,229],[12,2227,576,2222,578,2203,546,2208,544],[8.9,1631,219,1624,220,1622,202,1621,191,1628,190],[9.2,2004,645,1996,649,1988,629,1997,625],[6.2,1856,221,1854,240,1846,239,1848,220],[34.7,2594,392,2567,399,2566,393,2593,386],[15.6,1950,-28,1943,-8,1926,-14,1934,-36,1949,-31],[8.2,2204,456,2201,460,2174,443,2176,439],[4.1,1623,461,1637,445,1644,452,1627,472,1619,465],[4.8,2528,212,2534,212,2535,221,2532,221,2515,222,2514,214],[5.8,1559,215,1560,227,1552,227,1552,205,1558,202],[5.8,1797,491,1799,491,1795,522,1788,520,1792,490],[8.6,1824,218,1820,243,1816,243,1817,238,1814,238,1817,218],[9.3,2097,584,2085,592,2082,586,2080,582,2092,576],[8.8,1712,372,1716,372,1710,406,1704,405,1710,371],[13.1,2256,546,2232,561,2229,556,2253,541],[8.4,2191,393,2179,413,2174,411,2185,390],[30.8,2062,179,2071,199,2064,202,2055,180],[7.2,1795,522,1796,523,1781,540,1775,547,1770,543,1789,521],[44.1,2497,498,2479,505,2464,466,2484,461],[76.1,2186,616,2181,618,2182,623,2171,626,2167,615,2184,609],[20,2181,540,2173,545,2172,543,2163,526,2170,521],[17.1,2418,387,2423,402,2406,407,2400,391,2412,386,2413,389],[15.7,2570,304,2544,311,2542,304,2570,298],[80.4,2642,383,2609,392,2603,366,2636,358],[6,1912,472,1922,494,1918,496,1903,464,1907,461],[19.6,2520,343,2494,351,2492,345,2519,337],[9.8,2148,459,2141,472,2133,468,2137,455,2140,454],[35.5,1855,102,1863,79,1902,94,1904,95,1901,104],[47.5,2496,494,2480,499,2470,472,2480,469,2486,466],[26.6,2469,341,2472,350,2466,352,2467,356,2461,358,2456,344],[9.8,2268,409,2260,425,2250,419,2254,413,2261,399,2271,404],[15.2,2285,412,2271,431,2260,425,2271,404],[10.8,1870,557,1878,573,1871,576,1863,560,1866,559,1865,556,1869,554],[10.2,1720,417,1704,497,1691,494,1697,465,1706,415],[6.9,1900,475,1911,499,1907,501,1906,499,1892,468,1896,466],[18.9,1832,-82,1816,-39,1805,-38,1786,-45,1803,-92],[10.7,1788,429,1776,514,1769,513,1772,491,1781,428],[9.1,1923,254,1905,254,1906,243,1922,245],[10.3,1651,125,1650,167,1641,168,1644,125],[12.9,2206,374,2200,390,2191,386,2200,365,2208,369],[5.1,1955,454,1938,460,1931,464,1926,453,1950,443],[10,2201,460,2198,466,2167,447,2169,443,2173,446,2174,443],[5.5,1695,367,1694,376,1678,374,1679,370,1675,369,1675,365],[14.3,1871,576,1874,581,1857,588,1853,580,1869,572],[11.9,2562,237,2533,241,2530,232,2560,232],[10.2,1807,532,1757,601,1746,592,1764,568,1798,525],[11.4,2503,416,2512,447,2505,449,2498,423,2493,404,2500,402],[12.2,2543,256,2540,247,2562,244,2563,249,2562,251],[8.7,2289,532,2268,545,2263,540,2277,533,2288,528],[6.3,2115,160,2127,198,2125,199,2108,162],[43.1,2125,510,2130,518,2119,525,2112,519,2117,507],[4.2,1878,10,1892,15,1889,22,1892,23,1884,45,1861,37,1872,8],[9.6,1859,551,1869,572,1853,580,1850,572,1844,559,1858,550],[2.8,1900,595,1888,601,1884,592,1879,595,1876,588,1894,580],[78,2338,574,2338,577,2317,584,2317,582,2311,565,2332,558],[15,2460,333,2446,336,2442,321,2441,318,2454,315],[6.1,1790,461,1782,515,1776,514,1783,461,1788,429,1794,430],[9.6,2189,579,2185,580,2188,587,2182,590,2180,585,2170,563,2180,558],[74.7,2203,609,2207,622,2189,628,2189,627,2184,609,2201,603],[45.3,2268,318,2280,325,2276,332,2261,324,2265,317],[4.2,2560,42,2552,43,2549,25,2558,23],[9.5,2531,288,2534,295,2526,297,2520,276,2527,274],[60,2150,376,2143,395,2122,387,2129,368],[8.2,1722,434,1710,502,1713,502,1712,505,1711,505,1703,503,1717,433],[6.1,1880,527,1853,539,1850,532,1860,528,1878,522],[73.5,2271,269,2262,272,2259,278,2253,275,2259,264,2271,258,2274,268],[15.6,2568,280,2534,289,2533,284,2567,275],[14.1,2542,246,2540,247,2538,240,2558,238,2562,237,2562,244],[7.7,1845,455,1823,464,1824,458,1830,456,1829,452,1842,447],[9,1648,420,1637,432,1660,451,1656,456,1628,433,1642,416],[5.8,1560,227,1546,225,1554,203,1558,202],[76.3,2316,580,2309,583,2310,586,2303,589,2296,570,2311,565],[46.9,2412,345,2394,352,2388,332,2406,326],[8.3,1733,560,1722,572,1715,565,1733,544,1752,522,1760,529],[9.8,2154,462,2139,489,2134,486,2148,459],[11.6,2064,202,2066,206,2060,209,2050,185,2056,182],[41.3,2220,428,2216,434,2189,419,2193,413],[8.4,2262,501,2264,511,2254,514,2246,502,2248,501,2254,497,2256,502],[8.8,1973,553,1982,574,1980,574,1976,577,1963,548,1969,546],[16.1,2575,341,2558,347,2556,341,2576,333,2579,332,2581,339],[18.4,1734,385,1733,391,1729,390,1728,396,1732,397,1731,406,1717,403,1720,383],[15.6,2535,300,2532,290,2565,281,2568,280,2570,292],[7,2580,181,2569,182,2569,167,2571,167,2571,154,2579,153],[10.1,2169,470,2155,494,2150,503,2147,501,2164,468],[33.6,1852,188,1850,209,1833,207,1836,187,1836,185],[8.5,2145,315,2169,325,2167,329,2165,328,2138,316,2139,312],[11.8,2027,568,2020,572,2017,571,2008,552,2017,548],[6.6,1755,184,1741,213,1740,214,1736,213,1748,183],[9.9,1667,483,1647,506,1642,502,1653,490,1655,488,1656,489,1664,481],[10.6,2093,286,2088,288,2087,282,2083,264,2089,263],[60.3,2143,395,2138,407,2129,404,2117,401,2122,387],[49.6,2271,258,2259,264,2252,260,2256,252,2262,237,2264,239],[10.1,2175,434,2167,447,2164,453,2155,448,2165,428],[78.3,2342,360,2339,361,2331,337,2346,332,2352,330,2360,353],[14.9,2567,275,2536,283,2535,280,2540,279,2539,277,2566,270],[6.4,1818,-22,1816,-16,1794,-24,1797,-30],[5,1914,464,1926,492,1922,494,1921,492,1909,464,1913,462],[24.4,2614,406,2652,396,2655,411,2620,420,2619,419],[63.7,2154,363,2150,376,2129,368,2133,358,2134,354],[75.7,2189,628,2173,634,2171,625,2167,615,2184,609],[6.5,1673,26,1667,41,1659,39,1658,43,1647,42,1649,36,1654,38,1661,21],[10.1,1811,218,1808,241,1801,240,1802,238,1804,217],[15,2344,282,2330,308,2324,305,2337,279],[14.6,1718,110,1716,162,1696,161,1694,159,1696,109,1698,108],[91.6,2170,539,2141,556,2128,545,2128,544,2149,532,2163,526],[5.3,1995,284,1993,267,1992,260,1998,259,2002,283],[44.3,2455,360,2441,363,2440,358,2426,362,2422,353,2449,345],[15.1,1753,438,1776,442,1765,516,1740,511,1750,438],[18.5,2220,292,2214,306,2198,296,2202,284],[9.3,2213,440,2209,446,2189,434,2168,422,2172,416],[12.4,2517,331,2490,338,2489,335,2487,330,2513,323],[8.6,2128,370,2122,387,2087,375,2094,356,2114,363,2113,365],[16.1,2579,332,2553,342,2552,337,2551,336,2578,327],[19.5,2548,327,2524,334,2522,327,2543,322,2544,325,2548,324],[13.1,2238,550,2229,556,2225,550,2234,544,2249,535,2253,541],[9.3,2220,530,2216,525,2231,513,2232,512,2237,518,2236,521],[15.8,1875,-58,1863,-27,1857,-30,1861,-41,1857,-43,1853,-31,1846,-34,1857,-63,1860,-64],[73.9,1952,710,1941,678,1956,673,1968,706],[8.3,1947,658,1938,634,1943,632,1953,655],[4.1,1721,326,1714,341,1706,338,1710,323],[9.6,2141,322,2166,333,2163,339,2137,327,2139,322],[54.8,2078,602,2057,613,2045,587,2068,576],[9,2139,573,2130,578,2125,570,2119,560,2123,557],[10.4,1668,164,1670,107,1680,109,1678,160,1677,162],[6.5,2111,414,2133,420,2130,426,2128,425,2105,419,2107,413],[12.1,2462,315,2467,331,2460,332,2448,296,2456,294],[43.3,2261,324,2276,332,2272,340,2270,339,2252,328,2255,321],[13.9,2090,533,2087,541,2078,545,2075,538,2074,534,2086,531],[8.9,2218,539,2232,561,2229,564,2232,568,2229,569,2212,541],[6.4,2060,209,2061,212,2052,214,2050,209,2038,189,2050,185],[7.1,1858,478,1844,485,1841,478,1855,472,1868,466,1871,472],[8.7,1799,569,1823,603,1810,609,1783,583,1796,566],[8.3,1774,522,1777,524,1730,578,1722,572,1770,518],[9.4,2008,643,2006,637,2035,622,2036,628],[41.9,2216,387,2236,398,2231,408,2200,390,2204,380],[9.4,1722,373,1717,407,1710,406,1714,384,1716,384,1718,372],[20.1,2539,323,2522,327,2521,322,2522,320,2537,316,2547,314,2549,320],[30,2475,425,2469,427,2465,413,2479,408,2484,422],[5.2,1804,283,1804,298,1793,297,1793,283],[19.2,1406,12,1394,44,1385,41,1403,-7,1412,-4,1408,7,1404,6,1402,10],[6.9,774,12,763,15,752,16,752,12,774,10],[6.3,787,16,780,16,782,-1,787,-12,792,-10],[9.8,1040,-118,1020,-113,1019,-118,1017,-126,1035,-131,1037,-130],[4.7,890,-62,881,-60,880,-66,879,-71,888,-73],[11.6,888,19,886,20,887,24,889,24,890,29,884,30,879,7,886,6],[10.7,862,141,865,163,859,164,857,146,859,146,858,138,862,138],[4.1,1199,7,1206,16,1202,19,1194,9,1169,27,1166,23,1194,1],[4.6,781,35,781,43,776,43,775,20,778,20],[6.5,846,104,829,106,828,101,842,101,851,98,852,102,846,102],[4.2,1052,-151,1054,-143,1047,-140,1040,-156,1049,-161],[12.1,1252,-131,1220,-143,1225,-158,1257,-145],[4.3,848,67,849,75,847,75,845,72,841,52,845,51],[8.4,818,86,797,85,796,80,816,79],[7.8,804,105,803,101,819,98,820,104,804,107],[10.7,1052,-65,1029,-59,1028,-63,1030,-64,1029,-67,1048,-70],[3.8,793,-101,794,-82,790,-82,789,-96,788,-101,793,-102],[4.4,776,43,768,43,768,39,770,39,770,29,770,25,775,25],[6.3,992,-34,996,-16,990,-15,982,-53,981,-57,987,-58],[5.7,850,93,828,97,827,93,831,92,850,90],[6.9,833,-71,836,-55,832,-53,832,-56,828,-77,832,-77],[4.9,806,68,798,68,798,65,801,65,802,54,806,54],[7.8,1169,-399,1177,-398,1177,-371,1186,-371,1186,-363,1186,-362,1168,-363],[6.5,851,98,828,101,828,97,845,95,845,96,851,95],[7.9,894,-48,888,-47,887,-55,888,-56,886,-56,886,-61,891,-62],[16.5,1453,9,1450,18,1442,15,1435,33,1429,32,1439,4],[13.8,722,63,721,65,726,68,724,72,719,69,718,70,714,68,715,64,717,61],[45.8,1482,36,1475,57,1478,58,1475,65,1466,62,1469,55,1471,55,1477,34],[7.8,896,6,900,26,890,27,889,24,886,5,895,3],[7.9,831,-83,830,-97,833,-97,833,-96,834,-96,843,-84],[8,908,70,912,98,906,99,902,69,908,68],[6.3,1116,57,1104,67,1097,57,1109,49,1114,45,1122,53],[7.8,888,52,889,60,886,60,887,63,889,63,890,69,884,70,881,45,887,44],[14.7,947,-2,949,18,945,19,942,15,941,8,939,-1],[10.7,791,-65,793,-49,789,-49,784,-75,789,-75],[6.2,771,-59,772,-55,765,-54,764,-60,761,-73,769,-74],[7.3,773,10,752,12,752,7,758,6,758,9,760,9,760,6,772,7],[13.1,806,-48,808,-33,802,-32,801,-37,803,-37,799,-48,800,-46],[6.5,775,16,775,24,773,21,764,21,763,15,775,14],[20.4,1396,122,1354,129,1352,126,1385,41,1394,44,1421,54],[6.6,1220,-233,1231,-215,1205,-198,1192,-221,1218,-237],[6.6,673,57,712,91,705,98,659,56],[5.5,850,90,827,93,826,88,844,86,844,88,849,87],[6.4,1003,-10,1003,13,996,13,996,-1,996,-12,1003,-12],[3.3,840,87,826,88,826,82,851,78,854,78,855,85],[4.3,746,-109,756,-92,748,-87,734,-104,742,-115],[16.7,1438,6,1430,28,1425,26,1421,36,1427,38,1421,54,1410,50,1428,2],[12.1,844,-48,846,-38,839,-37,838,-45,841,-46,838,-54,843,-54],[6.2,790,-28,782,-26,781,-35,786,-36,785,-41,790,-42,792,-32,789,-32],[8.1,1020,11,1020,20,1013,19,1014,-8,1018,-8,1018,-1,1020,0],[6.7,904,-71,907,-51,899,-49,894,-71,897,-72,897,-70],[11.9,673,57,716,59,716,57,718,58,715,64,713,69,686,68],[11.5,859,133,859,138,842,140,839,141,838,132,855,129,855,134],[6.6,788,85,818,86,818,92,786,96,785,85],[10.5,1117,109,1122,130,1115,131,1109,105,1111,104,1111,100,1115,100],[6.9,823,-53,818,-51,816,-64,819,-65,819,-67,816,-67,814,-76,819,-77],[12.6,724,-88,724,-84,727,-84,727,-87,734,-85,735,-80,718,-80,715,-82,720,-88],[20.4,1039,85,1042,101,1032,102,1030,86,1022,88,1020,76,1037,74],[5,787,16,796,16,794,30,792,30,792,33,794,33,794,42,781,43,780,16],[11.6,958,-4,961,-5,965,18,954,18,952,-5,951,-9,955,-9,956,-4],[7.6,772,3,772,5,752,7,752,2,771,1],[6.7,819,98,810,100,810,95,805,96,806,100,803,101,797,102,796,95,818,92],[9,1535,41,1544,46,1545,44,1558,49,1556,53,1566,58,1542,102,1526,93,1526,90,1544,58,1530,50],[10.2,825,138,812,140,811,138,808,139,807,134,824,131],[8.2,742,156,747,178,740,178,731,166,738,155,742,154],[17.9,1047,130,1037,132,1033,109,1036,108,1035,102,1042,101],[7.3,1032,-41,1038,-18,1030,-16,1022,-40,1031,-42],[8.7,1094,31,1082,38,1072,39,1070,29,1096,26,1100,28],[6.3,930,114,934,140,936,154,928,155,922,113,930,112],[5.6,1028,32,1031,45,1028,45,1028,49,1031,48,1033,57,1029,58,1028,53,1025,54,1021,32],[7.8,1253,-196,1274,-188,1265,-165,1263,-164,1230,-176,1232,-186,1239,-183,1246,-199],[12.3,851,78,840,80,840,78,836,79,836,80,826,82,825,77,831,77,851,74],[7.6,879,-72,880,-70,875,-70,876,-66,874,-66,871,-66,868,-83,877,-86],[7.2,868,-58,870,-43,863,-42,861,-54,855,-53,854,-59,863,-61,865,-58],[7.2,982,88,971,90,972,94,970,94,958,96,955,96,954,87,976,84,976,86,981,84],[3.4,719,-55,737,-49,757,-34,759,-22,739,-17,714,-37,714,-52,719,-57],[35.5,888,154,877,155,873,122,884,121],[15.1,1108,101,1109,105,1106,105,1107,109,1110,108,1115,131,1109,132,1102,101],[16,1221,-135,1247,-125,1245,-122,1240,-118,1215,-126,1218,-136],[9.1,1078,5,1055,11,1054,8,1044,10,1043,6,1074,-4],[3.9,860,69,859,70,858,69,858,75,861,75,862,79,854,80,851,62,855,62,856,66,860,65],[7,1062,54,1066,79,1039,85,1035,63,1033,53,1040,52,1036,32,1057,31],[10.9,732,69,718,97,714,93,715,91,712,90,712,91,705,86,708,79,717,61],[3.4,748,159,747,155,742,156,741,150,749,137,751,151,749,153,750,158],[7.7,763,-23,762,-29,764,-29,762,-38,760,-38,765,-41,764,-44,772,-44,772,-42,777,-42,775,-38,772,-38,767,-23],[26.1,1330,76,1346,84,1332,117,1324,113,1328,102,1324,99,1329,89,1325,88],[24.9,658,-76,688,-69,689,-75,696,-73,700,-69,699,-67,702,-67,704,-34,651,-46],[9.3,1041,-224,1043,-221,1021,-209,1022,-207,1019,-206,1014,-210,1016,-211,1014,-214,1028,-224,1028,-222,1031,-224,1032,-222,1041,-227,1042,-224],[4.3,1450,18,1520,44,1518,49,1445,22,1440,35,1437,34,1433,37,1428,35,1429,32,1435,33,1442,15],[11.5,1102,-225,1106,-220,1109,-222,1112,-215,1109,-213,1108,-214,1100,-209,1101,-208,1089,-199,1084,-204,1091,-209,1089,-212,1102,-221,1100,-224],[8.9,966,-41,971,-15,952,-11,946,-38,952,-39,951,-44,965,-47],[3.1,979,-191,981,-188,958,-177,959,-176,943,-167,938,-172,947,-177,945,-180,960,-188,961,-186,979,-195,980,-192],[6.4,1117,86,1123,93,1120,94,1121,96,1119,97,1120,99,1115,100,1114,100,1113,97,1110,98,1111,100,1108,101,1103,88,1116,83],[37.9,885,130,881,131,881,136,886,135,886,139,882,139,882,144,887,144,888,150,883,151,877,152,876,146,879,145,878,135,880,135,879,131,874,132,873,126,884,124],[5.9,1011,-210,988,-196,990,-195,987,-193,985,-196,983,-195,981,-201,982,-202,980,-205,982,-207,984,-204,989,-207,990,-205,1007,-216],[17,866,21,867,28,859,29,859,33,839,37,838,32,830,34,827,19,836,18,837,22,851,21,856,19,856,14,864,13],[10.1,1240,-118,1221,-112,1216,-115,1215,-126],[4.8,988,69,979,70,976,41,975,32,984,31],[8.3,731,-58,731,-56,728,-55,727,-57,719,-55,719,-70,723,-72,724,-61,726,-62,725,-72,730,-72],[7.2,1238,-201,1246,-199,1239,-183,1232,-186,1230,-176,1224,-180,1224,-182,1227,-194,1226,-202,1234,-203],[21.8,761,74,767,76,769,68,776,69,774,75,784,77,784,78,786,80,785,85,773,82,769,98,737,90,747,66,763,68],[11.1,1101,-247,1103,-241,1100,-240,1098,-237,1092,-236,1090,-241,1089,-240,1082,-237,1082,-239,1072,-238,1073,-245,1098,-245,1098,-247],[36.7,985,42,986,51,983,51,982,56,987,57,988,69,979,70,978,64,978,58,981,56,980,51,977,51,976,41,983,40,983,42],[6.2,697,110,691,114,665,85,670,80],[9.3,749,108,748,113,729,106,731,102],[11.9,839,60,829,62,828,54,838,52],[7.1,665,85,658,90,652,82,657,77],[7.8,1342,28,1331,24,1339,2,1350,6],[7.8,1323,83,1322,111,1313,111,1314,82],[52.7,1466,62,1475,65,1470,73,1488,80,1496,57,1506,61,1497,85,1499,87,1492,100,1481,96,1483,91,1471,87,1469,87,1461,107,1449,102,1457,81,1443,76,1441,81,1431,77,1431,73,1445,39,1456,43,1448,65,1465,70],[5.1,761,43,754,42,753,26,761,26],[6,875,96,877,106,871,106,869,90,874,89],[8.9,933,-80,924,-78,920,-98,928,-100],[7.6,1007,-40,1009,-33,1004,-32,997,-60,1001,-61],[11,848,-58,843,-57,841,-67,840,-74,845,-75],[8.9,841,-18,838,-17,836,-27,864,-32,866,-22],[5.7,855,62,851,62,850,50,858,49,859,61],[4.7,1002,73,995,74,992,56,991,48,998,47],[6.2,826,-35,825,-45,832,-46,834,-36,826,-34],[3.1,760,124,742,117,743,113,761,120],[5.6,697,-265,668,-252,676,-291,684,-295],[4.9,784,-82,779,-82,778,-96,783,-97],[3.6,770,115,753,109,755,105,772,111],[7,757,96,777,102,772,110,753,104],[7.7,942,-24,935,-22,931,-45,932,-48,937,-49],[4.9,808,-83,803,-82,802,-98,807,-99],[7.1,884,68,878,68,877,60,876,55,882,54],[5.7,768,-89,769,-81,762,-81,760,-93,768,-93],[8.2,1261,-218,1253,-196,1246,-199,1238,-201,1247,-223],[8.3,889,-78,889,-76,884,-75,882,-87,888,-89],[4,800,17,788,16,789,8,801,10],[10.1,1196,87,1188,99,1176,89,1184,79],[7.8,1308,102,1307,126,1294,126,1296,102],[9,794,72,788,71,792,55,798,55],[6.2,678,73,665,85,657,77,652,70,663,60],[11.1,763,-122,751,-114,747,-120,759,-128],[8.3,734,-92,730,-87,724,-88,720,-88,728,-98],[34.5,912,137,913,148,894,150,892,136,911,134],[13.1,713,69,708,79,700,78,700,81,688,70,688,68],[8.5,788,71,783,70,785,61,786,55,792,55],[4.4,772,69,747,66,751,56,773,56],[9.1,856,125,832,128,831,124,855,121],[7.7,946,-38,949,-26,942,-24,937,-49,944,-50],[5.7,776,-66,777,-60,771,-59,769,-74,775,-74],[10.4,823,169,820,152,827,150,829,168],[7.4,876,55,877,60,871,60,869,47,875,46],[5.2,841,74,841,76,831,77,830,71,830,66,840,65],[5.1,994,-104,995,-96,989,-95,988,-100,984,-116,990,-118],[13.8,988,-100,979,-98,976,-108,975,-114,984,-116],[9.2,1522,38,1520,44,1450,18,1453,9,1524,35],[3.7,878,68,881,91,877,92,873,60,877,60],[4,810,17,803,17,803,9,816,10,815,17],[9.2,888,104,907,101,910,127,892,129],[14.2,1462,107,1466,96,1499,109,1493,124,1486,121,1488,117],[9.6,1132,116,1134,121,1120,124,1118,112,1130,110],[5.1,1281,67,1287,68,1283,88,1276,84],[7,823,-53,819,-77,827,-77,830,-60,826,-60,827,-54],[4.6,1196,-148,1174,-143,1173,-150,1194,-154],[6.9,899,-49,894,-48,891,-64,896,-65],[5.4,854,107,829,110,829,106,846,104,854,102],[5.2,851,62,852,67,848,67,845,51,850,50],[7.9,470,-287,464,-286,456,-304,461,-306],[6,705,98,710,102,697,110,670,80,678,73],[8.3,1036,32,1040,52,1033,53,1031,48,1028,32],[6,1226,-202,1227,-194,1216,-186,1211,-191,1205,-198,1225,-211],[7.7,820,21,824,21,822,39,814,39,816,21],[3.3,1006,112,1008,133,1002,134,999,110,1006,109],[6.3,803,-64,805,-52,799,-51,798,-53,796,-64,803,-65],[27,684,-39,671,-42,673,-52,679,-50,678,-46,686,-44],[9,1e3,-158,1005,-152,992,-143,987,-151,999,-160],[5.5,862,104,857,105,855,89,855,86,859,86],[5.3,747,93,756,96,753,104,733,98,737,90],[4.7,768,30,768,43,761,43,761,26,768,25],[9.7,744,-92,739,-87,734,-92,728,-98,734,-104],[12.1,852,146,854,158,848,158,846,140,851,139],[4.4,1163,25,1167,30,1149,43,1138,51,1134,46,1162,23],[13,906,1,912,26,905,27,899,-1,906,-2],[9.4,884,30,884,31,880,32,876,16,878,16,877,11,880,11],[10.7,842,149,844,166,837,167,835,149],[10.1,976,83,976,84,954,87,953,80,976,78],[4.9,764,21,764,26,753,26,752,16,763,15],[6.6,973,-4,977,19,971,19,966,-10,972,-10],[4.5,800,17,799,42,794,42,794,38,796,16],[7.1,870,-69,868,-69,869,-66,866,-66,864,-82,868,-83],[11.2,827,150,820,152,819,142,819,139,825,138],[9.2,898,-82,896,-79,889,-78,888,-89,896,-91],[7.9,807,21,816,22,814,39,802,40,803,21],[10.2,1219,60,1211,73,1204,68,1195,62,1204,50],[8.1,921,7,925,24,918,25,913,-3,919,-4],[10.3,1276,125,1275,133,1261,131,1253,129,1257,121],[11,814,148,817,169,812,170,809,154,811,153,810,148],[3.8,816,79,801,79,801,74,816,74],[2.9,802,-98,803,-82,799,-82,798,-98,797,-101,802,-101],[3,778,-96,779,-82,769,-81,768,-89,774,-89,773,-98,777,-98],[14.4,1282,-210,1274,-188,1271,-189,1253,-196,1261,-218],[6.3,1072,39,1074,49,1069,51,1062,54,1057,31,1070,29],[8.6,762,-6,762,2,752,2,748,-3,762,-11],[5.4,812,-98,813,-83,808,-83,807,-100,812,-100],[8,884,-75,881,-73,879,-72,877,-86,882,-87],[10,977,-51,983,-22,977,-21,976,-26,971,-55,976,-56],[13.7,858,113,859,120,831,124,829,110,854,107,854,114],[10.8,890,-33,892,-20,886,-19,882,-38,888,-39],[9,814,-57,815,-51,806,-50,803,-64,812,-65],[2.8,760,124,758,128,754,126,740,121,742,117],[22.4,1394,44,1421,54,1418,62,1417,65,1385,53,1389,42],[5.5,871,60,872,67,870,67,870,70,866,71,863,48,869,47],[4.4,1308,-40,1314,-38,1315,-31,1314,-20,1300,-29],[11.1,1523,74,1517,92,1506,88,1505,90,1501,88,1511,63,1519,66,1517,71],[6.8,734,134,745,143,738,155,736,157,713,126,720,121],[8.4,830,-97,831,-83,826,-83,826,-99,830,-100],[8.5,900,-29,902,-21,898,-20,897,-23,894,-40,898,-41],[9.5,762,-11,748,-3,745,-9,745,-12,754,-14,760,-15],[8.8,812,72,806,72,806,54,814,54,816,72],[5.5,1016,45,1020,76,1002,78,1002,73,997,41,1016,39],[6.4,990,-15,990,-11,985,-11,984,-12,980,-37,985,-38],[5.6,739,123,741,124,734,134,720,121,724,115],[9.1,857,129,836,132,836,128,856,125],[4.5,759,-62,760,-61,756,-57,752,-64,749,-73,753,-73],[6.1,984,148,975,149,974,134,973,129,982,128],[2.6,785,61,783,70,772,69,773,56,782,55,782,61],[8.7,714,93,718,97,714,106,712,104,705,98,712,91],[4.7,865,137,862,138,857,105,862,104,867,137],[6.7,821,-102,822,-87,817,-87,817,-98,817,-104,821,-105],[10.1,714,106,712,112,697,121,691,114,710,102],[12.1,926,140,928,155,920,156,918,136,917,130,923,130,924,140],[4.5,894,99,895,103,883,105,882,102,881,95,887,94,888,100],[4.8,1165,104,1151,118,1144,112,1160,96,1162,94,1168,100],[5.6,866,-66,860,-65,859,-69,862,-69,861,-72,858,-71,857,-80,864,-82],[7.4,906,99,907,101,895,103,894,98,892,84,904,82],[4,786,-100,786,-96,789,-96,790,-82,784,-82,783,-101,786,-102],[6.3,1090,65,1078,73,1069,51,1074,49,1074,47,1076,46],[6.4,886,85,888,94,881,95,878,72,884,71],[5.8,1078,73,1069,80,1067,81,1062,54,1069,51],[9.3,912,26,905,27,899,-1,906,-2],[5.3,858,-71,860,-65,853,-63,853,-66,851,-79,857,-80],[9.6,765,-111,757,-106,755,-108,751,-114,763,-122,769,-114],[13.5,900,52,904,82,892,84,890,69,888,52],[13.3,1104,-163,1092,-158,1086,-174,1098,-179],[5.8,1043,6,1045,21,1036,20,1034,2,1042,1],[6.3,1067,81,1051,93,1050,86,1040,89,1039,85,1066,79],[11.2,1433,68,1429,83,1420,79,1419,82,1416,81,1423,62],[7.6,915,90,911,90,910,82,917,81,929,79,930,88],[14.8,1246,-68,1248,-67,1248,-60,1222,-40,1193,-19,1181,-35,1232,-72],[8.2,1247,-223,1238,-201,1234,-203,1233,-209,1229,-219,1232,-229],[7,1004,-32,1008,-12,1003,-12,991,-59,997,-60],[9.1,1080,135,1072,136,1067,113,1071,112,1072,119,1074,118,1072,110,1075,110],[8,1300,47,1297,91,1283,89,1291,46],[11.8,819,142,823,169,817,169,814,148,816,148,816,141],[21.3,1022,107,1001,110,997,84,996,84,995,79,1018,76],[4.6,1196,-148,1194,-158,1203,-160,1207,-161,1211,-151],[15,1429,83,1453,92,1449,102,1423,92,1421,97,1414,95,1420,79],[5,1048,-82,1031,-79,1029,-87,1046,-90],[7.2,873,9,880,32,875,33,872,18,872,9],[4.2,843,65,845,75,841,74,838,52,841,52],[8.4,1015,-141,1011,-140,1013,-136,1016,-137,1018,-132,1005,-129,1002,-142,1013,-150],[5.7,1184,154,1185,160,1176,161,1174,147,1173,135,1182,134],[12.1,877,763,871,747,888,744,892,758],[11.4,1140,570,1162,594,1155,599,1145,589,1126,568,1133,562],[6.3,927,328,926,329,929,340,922,342,918,317,925,316],[6,1467,341,1484,366,1476,371,1469,360,1457,343,1464,338],[4.7,1422,598,1428,607,1425,609,1426,611,1422,614,1408,593,1412,590,1418,599,1421,597],[9.5,1387,553,1379,558,1364,530,1376,523],[6.6,1240,568,1254,594,1249,597,1244,589,1228,562,1234,558],[55,1683,646,1660,657,1655,646,1659,645,1658,642,1662,640,1663,638,1665,642,1678,635],[10.3,1466,232,1469,233,1455,263,1438,255,1452,225],[2.7,1414,466,1381,491,1377,485,1380,484,1381,485,1412,463],[15.7,1238,342,1239,347,1229,351,1227,346,1221,332,1232,328],[5.7,1238,577,1244,589,1233,596,1224,583,1232,578,1231,575,1234,580],[7.8,1469,288,1479,290,1478,301,1463,299,1465,287],[7.2,1094,235,1091,236,1088,216,1096,215,1099,233,1100,233,1101,241,1096,242],[4,1185,444,1196,463,1188,467,1159,427,1170,424],[8.2,1278,557,1283,566,1280,567,1277,561,1275,562,1263,537,1267,534],[12.3,1496,709,1492,710,1486,694,1498,689,1504,705],[12,1456,472,1460,476,1462,475,1475,490,1470,493,1448,471,1452,468],[58.1,1851,746,1831,753,1825,734,1837,730,1845,727],[8.9,1415,177,1418,186,1409,188,1406,177,1404,173,1414,171],[3.5,974,579,983,587,976,595,966,586,968,585,965,582,964,584,962,582,966,577,970,576],[25.3,1249,631,1241,636,1226,618,1228,616,1225,614,1232,609],[9.4,1323,169,1318,170,1319,175,1313,176,1313,156,1320,155],[2.8,1474,320,1451,335,1450,334,1444,325,1447,319,1453,327,1468,318],[8,1326,574,1334,590,1328,594,1318,573,1324,569],[4.9,1126,568,1138,581,1129,588,1127,586,1129,585,1108,561,1114,555],[3.3,1507,442,1481,461,1475,455,1486,446,1489,448,1490,449,1504,439],[7.1,1535,422,1512,439,1508,434,1531,418],[10.8,1409,154,1410,156,1399,157,1397,144,1407,142],[3,621,190,626,206,614,208,612,184,618,182],[2.7,1408,458,1409,460,1380,480,1381,482,1377,485,1373,480,1406,456],[15.7,1498,689,1486,694,1478,674,1481,673,1491,669],[9.9,1347,580,1342,584,1331,560,1336,558,1339,563],[7.9,1328,250,1323,238,1328,233,1333,230,1337,246],[8.4,1379,440,1376,443,1355,421,1359,418],[4.8,1054,407,1047,410,1038,387,1045,385],[15.7,1492,710,1504,705,1509,716,1496,721],[4.4,1441,491,1454,505,1449,509,1432,489,1436,486],[8.9,1611,524,1606,528,1610,532,1596,546,1590,540,1584,533,1597,520,1600,524,1606,519],[4.1,1068,467,1069,466,1091,493,1083,501,1064,470],[6.2,857,218,858,227,851,226,851,228,845,228,843,212,856,210],[7.8,1399,156,1394,161,1395,163,1390,163,1390,161,1388,145,1397,144],[8,1328,427,1309,440,1305,434,1324,421],[23.7,1600,573,1598,576,1593,571,1609,551,1611,553,1608,556,1611,560],[12.3,701,226,713,243,705,249,697,254,684,236],[13.3,1654,535,1640,552,1637,550,1634,554,1631,551,1648,530],[13.6,1256,596,1270,624,1266,626,1268,630,1261,634,1241,603,1254,594],[16.8,1596,546,1591,552,1592,553,1589,557,1587,556,1583,560,1585,561,1581,565,1573,557,1590,540],[43,830,178,837,228,814,231,811,207,790,210,787,184],[12.5,1277,618,1270,621,1259,601,1261,599,1265,597],[18.9,1249,382,1250,384,1232,391,1230,390,1224,378,1231,375,1233,376,1245,371],[4.7,510,276,509,280,492,272,494,266,503,270,511,274],[5.9,1022,376,1026,386,1018,388,1015,378,1011,370,1019,367],[7.6,1346,480,1359,509,1355,511,1351,501,1352,499,1349,501,1340,484],[13.6,1744,738,1742,738,1742,742,1739,744,1738,740,1736,741,1728,723,1736,720],[6.8,1449,143,1439,171,1431,170,1432,164,1436,165,1446,142],[10.3,1470,493,1465,497,1448,480,1446,478,1448,476,1446,474,1448,471],[10.3,940,404,937,414,934,413,923,409,924,401],[5.3,1134,518,1163,554,1168,560,1161,566,1118,514,1126,508],[9.6,1493,342,1490,351,1474,328,1479,324,1488,330],[8.9,1395,335,1398,342,1386,346,1379,349,1376,340,1394,333],[34.1,1563,616,1574,644,1607,630,1610,638,1607,638,1610,646,1580,658,1582,663,1568,669,1548,622],[12.3,1219,352,1214,354,1210,344,1223,337,1227,346,1220,349],[5.3,969,228,969,231,966,231,966,228,956,229,949,230,948,221,967,218],[5.3,1293,272,1289,271,1288,264,1296,263,1296,260,1306,262,1305,270,1293,269],[23.7,1238,426,1223,433,1222,429,1218,431,1220,435,1215,437,1212,432,1232,422,1236,420],[6,1668,547,1638,584,1630,578,1660,541],[9.4,1296,579,1311,606,1306,610,1286,571,1290,568],[8.1,1106,193,1102,193,1095,144,1102,143,1108,193],[10.8,1196,595,1223,628,1220,631,1186,592,1190,589],[15.4,1372,545,1364,550,1347,517,1355,513],[7.7,1329,633,1326,634,1327,636,1330,634,1333,642,1327,645,1315,619,1321,615],[3,741,206,742,209,737,210,737,214,731,213,728,195,733,194,735,207],[5.7,743,286,736,267,738,266,741,268,746,282,746,285],[5.9,1501,282,1513,285,1511,293,1490,289,1490,281,1498,283,1498,289,1500,290],[3.5,1352,628,1351,626,1345,629,1343,624,1367,612,1373,610,1376,616],[9.5,1220,631,1216,634,1204,620,1183,595,1187,592],[9,1605,578,1599,584,1595,580,1605,567,1611,560,1618,567],[8.9,1497,410,1477,425,1472,418,1470,415,1475,412,1479,417,1494,406],[9.3,1236,659,1233,661,1216,643,1217,642,1212,636,1215,633,1238,658],[5.1,1432,372,1436,376,1427,384,1420,376,1414,371,1425,363],[17.4,1584,533,1590,540,1572,558,1565,550,1567,548,1568,549,1580,538,1578,536,1583,532],[7.7,1047,390,1054,407,1047,410,1043,395,1041,396,1040,392,1043,391,1041,386,1045,385],[14.5,754,198,759,241,746,243,739,190,752,189],[2.6,962,229,964,244,951,245,950,234,949,230],[9.2,1247,444,1225,454,1223,451,1220,453,1221,456,1215,458,1210,451,1243,435],[3.1,1302,576,1315,603,1311,606,1297,578],[7.1,1493,315,1492,328,1488,330,1474,322,1477,308],[10,1498,265,1516,269,1514,275,1500,272,1494,270,1495,266,1492,266,1492,268,1485,266,1485,262],[10.1,927,200,928,206,915,206,915,203,912,187,919,186,920,193,926,192],[13,1251,183,1247,192,1244,205,1238,204,1244,180],[8.7,1188,194,1189,195,1180,195,1179,185,1178,181,1188,178,1190,194],[5.6,1463,352,1456,357,1434,327,1442,322],[9.3,724,537,714,549,709,543,707,542,718,531],[13.6,1635,559,1631,563,1626,558,1637,543,1648,530,1654,535],[7.2,1353,344,1349,335,1366,332,1368,337,1367,339],[14.4,1222,255,1215,256,1216,261,1222,260,1224,268,1199,272,1198,264,1203,263,1200,258,1197,259,1196,252,1220,248],[5.6,886,340,888,339,890,344,887,345,889,350,884,352,882,353,876,338,883,335,885,340],[8.2,983,442,991,443,986,475,986,478,977,476,980,442],[10.4,1390,399,1387,402,1389,403,1392,400,1399,408,1397,410,1400,413,1397,416,1378,396,1383,391],[6.2,1179,472,1202,506,1188,515,1178,500,1156,469,1169,459],[12,1164,139,1165,144,1159,145,1160,148,1165,147,1166,158,1160,158,1160,161,1167,160,1168,170,1159,171,1155,137,1164,136],[8.3,1190,523,1216,556,1208,562,1204,558,1178,526,1181,524,1179,521,1185,517],[11,1297,547,1290,551,1278,526,1281,525,1286,524,1292,536,1290,538,1291,541,1294,540],[6.9,1171,546,1173,548,1177,546,1197,570,1190,575,1167,547],[13.7,1214,354,1220,367,1172,385,1166,371,1175,366,1187,363,1193,358,1195,360],[8.9,1459,452,1428,482,1426,480,1420,473,1452,444],[6.5,1002,159,1006,192,1001,193,996,158,1002,157],[8.7,1414,322,1412,323,1408,313,1422,304,1429,315,1425,317,1424,316,1422,312,1420,313,1424,318,1416,324],[8.8,1427,483,1440,499,1430,505,1427,500,1416,486,1425,481],[4.7,1322,418,1307,428,1305,425,1314,420,1312,417,1307,421,1304,414,1315,407],[7.2,1037,364,1043,380,1035,383,1028,365,1031,364,1033,371,1036,370,1034,363,1036,362],[54.9,1875,738,1851,746,1845,727,1851,725,1849,720,1854,719,1853,715,1870,708,1880,736],[5.4,1129,360,1136,376,1129,379,1126,371,1120,357,1127,354],[9.8,1318,639,1319,642,1316,644,1317,647,1320,646,1324,654,1322,655,1322,656,1325,656,1330,668,1324,671,1305,627,1310,623],[3.8,1315,407,1307,412,1305,409,1299,412,1297,409,1299,408,1302,405,1298,396,1305,391],[4.5,1013,530,1021,536,1024,532,1031,538,1023,546,1010,532,1012,528],[6.9,1340,374,1344,385,1339,388,1336,381,1328,385,1329,390,1334,388,1334,390,1319,398,1312,387,1340,372],[11.8,728,195,729,201,724,204,716,200,718,198,724,193,728,192],[8.6,1205,333,1210,344,1206,348,1208,351,1204,352,1206,356,1195,360,1193,358,1187,363,1184,358,1203,332],[6.9,1439,480,1437,481,1435,479,1438,476,1436,474,1458,454,1459,452,1464,457],[11.7,1317,602,1315,603,1301,572,1308,569,1320,598],[6.2,970,564,974,566,972,571,940,559,919,551,921,544],[14.8,1229,351,1230,354,1237,351,1243,366,1239,367,1242,373,1231,376,1224,378,1214,354,1220,352,1220,349,1227,346],[3.3,643,201,638,202,639,206,633,208,632,205,626,206,625,202,630,200,630,198,624,200,621,191,637,185,640,194,634,196,634,199,641,196],[39,1672,551,1662,563,1659,560,1656,564,1657,566,1649,575,1648,574,1644,579,1648,582,1643,588,1639,591,1635,587,1668,547],[3.4,1198,429,1229,482,1213,492,1193,465,1196,463,1185,444,1189,441,1177,421,1190,416],[14.1,1266,299,1264,306,1251,304,1244,304,1246,299,1248,299,1251,290,1268,295],[9.4,1373,364,1376,369,1392,382,1384,390,1375,381,1369,374,1372,372,1370,370,1367,374,1359,364,1366,357],[13,1480,642,1467,648,1465,642,1457,646,1459,651,1457,651,1458,653,1439,660,1437,659,1435,654,1422,660,1415,637,1448,624,1449,625,1461,621,1455,607,1464,604],[17.7,1241,245,1243,250,1240,251,1240,259,1237,259,1237,267,1237,270,1224,272,1220,246,1237,243],[54.4,1865,697,1846,705,1844,699,1847,698,1845,695,1837,698,1834,691,1832,691,1827,684,1832,682,1846,681,1852,684,1855,689,1860,686],[12.1,1174,145,1170,145,1170,148,1174,147,1175,154,1172,154,1173,157,1175,156,1176,162,1172,164,1172,166,1176,166,1177,173,1168,173,1164,139,1173,138],[7.3,1455,297,1478,301,1476,308,1456,305,1457,300,1454,299,1454,308,1447,319,1444,325,1440,319,1446,306,1445,295],[17.8,1158,663,1180,689,1181,688,1187,694,1179,700,1174,694,1175,693,1171,688,1169,689,1166,685,1167,684,1149,663,1155,658],[12,724,204,725,208,718,213,716,208,716,200],[3.6,1235,477,1241,486,1238,488,1240,492,1243,490,1248,499,1246,500,1248,504,1251,503,1256,510,1254,507,1251,509,1252,512,1250,509,1247,510,1240,499,1242,498,1241,496,1239,498,1231,486,1234,485,1234,483,1230,485,1227,479],[5.8,1145,480,1119,500,1114,494,1140,474],[6.2,683,261,674,268,666,256,676,250],[5,1528,652,1502,663,1496,648,1522,637],[10.9,1106,175,1102,143,1109,142,1113,174],[4.9,1093,619,1081,631,1066,615,1078,603],[10.4,1169,634,1164,638,1147,619,1152,616],[7.2,621,190,618,182,634,175,636,183],[4.3,1132,461,1105,483,1101,478,1128,456],[54.6,1633,822,1615,828,1608,810,1626,803],[4.5,1381,390,1377,394,1354,370,1359,366],[14.9,1051,432,1032,434,1030,423,1043,421],[4.7,1175,449,1170,452,1154,429,1159,427],[3.5,1352,628,1366,656,1359,659,1346,630],[6.3,757,227,755,212,761,211,763,226],[13.7,1123,185,1115,186,1109,142,1118,141],[5.5,674,283,665,290,660,283,669,277],[6.9,1408,367,1401,374,1390,363,1397,355],[3.7,1096,460,1090,465,1074,445,1080,440],[5.1,1630,578,1632,580,1611,597,1607,593,1628,576],[4.1,1391,602,1385,605,1372,580,1376,576],[5.2,1115,596,1103,607,1089,592,1101,581],[6.7,1154,355,1158,353,1164,360,1146,368,1142,361],[8.6,1400,486,1385,497,1381,491,1396,480],[9.6,1204,198,1208,179,1215,181,1211,199],[2.9,1687,622,1679,614,1689,605,1709,623,1698,634],[5.2,846,197,841,198,839,179,844,177],[54.1,1620,785,1598,794,1592,778,1613,769],[2.9,1494,345,1516,336,1517,343,1499,355],[8,1100,187,1094,188,1088,145,1095,144],[5.7,791,257,779,259,778,251,790,250],[9.7,1307,533,1301,536,1292,518,1298,513],[8.5,1460,584,1453,575,1461,569,1476,588,1467,594],[54,1748,690,1730,697,1729,695,1721,674,1739,667],[54.7,1770,723,1771,725,1762,728,1755,712,1764,709],[7.9,1518,626,1490,637,1490,635,1486,626,1514,615],[4.7,1407,606,1401,608,1385,570,1392,568],[7.1,1514,615,1486,626,1483,617,1481,612,1508,601],[4.5,1425,210,1412,219,1407,212,1406,210,1420,202],[6.1,1306,610,1302,613,1288,586,1292,583],[7.2,1520,457,1497,475,1494,474,1490,471,1516,452],[12,651,262,664,254,666,257,661,260,662,263,654,268],[11.6,664,254,651,262,645,252,641,246,654,238],[7.1,1426,563,1410,575,1399,560,1416,548],[13.1,1799,720,1800,722,1794,724,1793,721,1784,701,1790,698],[8,1478,177,1485,162,1499,171,1497,176],[8.1,1452,225,1448,233,1430,225,1434,217],[13,1693,766,1689,768,1687,763,1686,763,1677,743,1682,741],[8,1439,567,1432,572,1426,563,1416,548,1422,544],[15.8,1674,681,1690,713,1685,715,1682,714,1666,679,1672,676],[7.8,1439,568,1447,579,1435,587,1427,576],[8.8,1226,631,1236,642,1228,648,1216,634,1223,628],[7,1133,615,1120,625,1103,607,1115,596],[6.2,598,261,602,266,595,271,589,261,596,257],[6,1587,596,1580,602,1555,577,1557,574,1559,576,1564,572],[14.3,788,193,772,195,771,186,787,184],[21.7,1645,783,1641,785,1640,782,1637,783,1628,763,1635,760],[9.9,1293,495,1283,500,1278,486,1286,482],[6.2,1179,602,1194,619,1189,623,1171,603,1177,598],[6.6,1114,494,1126,508,1118,514,1105,499,1113,492],[9.1,856,210,851,211,850,204,849,194,854,193],[4.1,1123,548,1118,552,1078,507,1075,504,1080,499],[4.6,544,290,542,295,529,289,531,284],[9.2,1034,183,1035,189,1027,190,1027,184,1023,154,1030,153],[55.1,1683,646,1660,657,1653,642,1675,631],[9.3,1399,292,1388,298,1384,287,1392,274],[8.5,1202,308,1192,301,1198,292,1210,299],[5,1117,442,1118,443,1108,451,1096,436,1106,428],[5.1,1196,641,1189,647,1182,640,1157,612,1165,607],[14.3,1250,528,1252,531,1245,535,1235,521,1234,519,1241,515],[11.3,1531,418,1514,430,1509,424,1525,412],[6.6,1143,529,1134,518,1154,502,1160,497,1170,509],[4.7,1193,154,1184,154,1182,134,1191,132],[13.7,1410,575,1413,579,1407,584,1393,564,1399,560],[47.2,832,221,817,223,812,183,827,181],[5.1,1162,594,1140,570,1146,565,1148,563,1170,589],[5,1617,578,1603,588,1599,584,1605,578,1617,568,1622,573],[8.7,854,193,849,194,848,176,852,176],[8.7,1270,219,1268,233,1266,232,1257,230,1260,217],[43.3,1229,525,1240,539,1231,546,1221,532,1218,529,1228,522],[8.4,1280,544,1285,554,1278,557,1267,534,1273,530],[14.6,1637,783,1642,795,1634,798,1632,795,1620,766,1628,763],[5.8,849,194,850,204,847,205,846,197,844,177,847,177],[15.5,1490,669,1481,673,1474,656,1483,653],[6.4,542,295,545,288,555,293,552,300],[18.7,1389,697,1396,711,1386,715,1378,699,1388,694],[6.6,1021,184,1019,185,1020,189,1017,190,1012,155,1017,155],[4.8,1084,432,1102,456,1096,460,1080,440,1074,433,1078,431],[8.6,1133,615,1115,596,1123,589,1142,609],[12.9,787,201,787,204,775,206,775,203,773,203,773,200,786,198],[9,1430,404,1428,406,1410,388,1420,377,1440,397],[9.8,1446,553,1443,555,1445,558,1442,560,1428,540,1434,536],[10.6,1445,564,1439,568,1422,544,1428,540],[10,1075,390,1080,407,1074,408,1068,387,1074,385],[5,1097,435,1108,451,1102,456,1084,432,1093,430],[12.2,1316,652,1312,653,1309,647,1307,647,1300,630,1305,627],[3.6,1344,491,1353,508,1348,511,1336,487,1340,484],[8.5,1679,557,1656,586,1649,580,1672,551],[14.7,1230,409,1213,417,1210,408,1227,402],[9.5,730,210,732,225,729,226,718,213,725,208,728,211],[9.3,1503,391,1481,407,1477,402,1499,387],[7.2,586,308,583,314,577,310,570,308,573,302],[9.5,1610,551,1590,575,1587,571,1606,547],[7.6,1648,530,1641,539,1638,536,1628,528,1635,519],[12.1,1196,388,1202,401,1194,404,1186,388,1194,385],[7.5,1302,613,1296,617,1286,598,1282,589,1288,586],[25.2,1515,613,1545,601,1551,615,1543,618,1557,653,1535,662],[16,1410,688,1416,701,1406,706,1404,701,1398,689,1408,684],[15.8,1735,629,1733,632,1670,578,1683,562,1747,616],[15.9,1693,712,1690,713,1674,681,1678,679],[9,1220,330,1222,333,1207,338,1205,333,1209,327,1218,323],[4.2,1118,552,1102,566,1062,520,1078,506],[8.6,1477,425,1480,428,1462,441,1454,434,1470,422,1472,424,1475,422],[4.5,1514,275,1513,285,1501,282,1498,282,1500,272],[10.8,790,250,776,252,772,229,787,227],[5.7,1140,474,1114,494,1110,488,1135,468],[25.1,1215,437,1219,446,1210,451,1203,439,1202,437,1212,432],[12.2,1036,568,1029,574,1021,562,1029,555,1037,562,1033,565],[3.9,1353,508,1355,513,1347,517,1340,503,1333,489,1336,487,1348,511],[15,710,245,718,240,727,253,728,252,733,259,724,266],[8.6,1320,513,1330,531,1323,536,1309,505,1314,502],[9.6,1216,643,1230,659,1225,663,1215,652,1207,643,1211,638],[3.8,1148,563,1140,570,1133,562,1123,548,1130,542],[9.4,1775,640,1760,658,1756,651,1770,636],[5.6,1123,450,1096,471,1090,465,1096,460,1118,443],[7.3,1189,623,1201,636,1196,641,1165,607,1171,603],[7.4,1085,173,1079,174,1076,157,1075,148,1082,147],[5.6,1074,445,1097,474,1090,480,1066,451],[3.7,1123,589,1115,596,1093,573,1099,568,1118,588,1121,587],[6.2,1233,503,1241,515,1234,519,1228,510,1217,494,1223,489],[8.5,1587,596,1564,572,1570,566,1597,594,1592,600],[12.9,1481,673,1478,674,1471,658,1480,654,1483,653,1490,669],[15.2,1448,416,1451,420,1455,418,1459,423,1450,429,1438,416,1438,414,1443,410],[5.8,879,185,881,203,876,204,872,173,878,173],[9.6,537,244,530,246,528,230,526,231,525,223,531,221],[4.3,1186,535,1175,543,1167,534,1178,526],[5.3,1341,178,1333,180,1328,162,1336,161],[15.2,1483,653,1471,658,1467,648,1480,642],[10.1,1520,632,1522,637,1493,649,1491,644,1489,638,1518,626],[10.9,1440,434,1428,444,1422,438,1433,427],[5.9,1397,545,1387,553,1382,539,1385,537,1386,538,1391,535],[6.1,1231,602,1218,610,1212,602,1214,600,1224,593],[3.6,1261,634,1262,637,1256,641,1232,609,1241,603],[12.8,1525,412,1506,426,1506,425,1501,419,1518,406],[5.4,1142,511,1134,518,1119,500,1145,480,1146,479,1160,497],[15.5,1504,705,1496,709,1489,692,1494,690,1498,689],[8.7,1446,437,1429,453,1424,448,1428,444,1441,433],[6.5,672,246,665,250,654,234,657,233,663,229,673,245],[5.1,1080,583,1080,588,1059,607,1052,600,1077,580],[7.6,1360,497,1365,509,1360,511,1346,480,1352,476],[4.7,1360,479,1366,495,1360,497,1352,476,1357,472],[12.4,779,218,777,218,776,211,788,209,790,216],[8.5,702,302,698,304,690,292,700,286,704,293,700,296],[15.8,1164,638,1174,649,1167,656,1162,650,1140,625,1147,619],[11.8,1201,399,1196,388,1212,382,1215,384,1218,390,1217,393],[12.7,1159,688,1161,691,1158,694,1156,691,1154,693,1142,677,1147,673],[3.4,1286,222,1282,239,1270,238,1274,220],[9.6,1436,376,1447,392,1440,397,1427,384,1430,382,1432,384,1434,382,1432,379],[9.4,1278,486,1270,472,1279,468,1286,482],[23.8,1243,435,1219,446,1215,437,1220,435,1238,426],[9.1,1599,548,1602,552,1587,571,1581,565,1585,561,1598,547],[12.6,767,196,756,198,754,198,752,189,766,187],[9.7,815,258,816,267,793,271,790,250,786,221,809,217],[7,647,227,651,234,647,236,648,239,646,240,639,230],[12.3,1283,299,1282,306,1264,305,1265,302,1268,295],[11.5,1508,396,1481,416,1476,411,1503,391],[6,1233,627,1245,642,1240,646,1236,642,1226,631,1232,626],[9.8,583,313,586,308,596,314,593,319],[6.4,1391,523,1379,530,1375,519,1374,516,1383,510],[5.1,1135,468,1110,488,1105,483,1132,461,1137,467],[2.5,1319,452,1327,466,1322,469,1310,446,1314,444],[12.4,1154,693,1166,709,1160,713,1142,688,1147,684],[6.8,1521,247,1518,255,1508,253,1502,251,1504,243],[9.4,1660,541,1640,563,1635,559,1654,535],[8,1171,564,1184,579,1175,584,1162,569,1170,562],[11.4,1458,195,1441,191,1441,185,1459,184,1462,194],[7.6,1635,539,1624,551,1620,547,1616,544,1625,531],[3.9,1515,331,1493,340,1491,335,1492,335,1514,325],[11.4,768,204,768,207,767,209,755,210,754,200,765,198,765,196,767,196],[9.3,1027,184,1025,184,1026,190,1022,191,1017,155,1023,154],[5.6,1478,334,1495,358,1489,362,1472,338],[8.2,1384,409,1400,426,1391,432,1375,414,1380,409,1382,411],[10.5,1420,377,1410,388,1400,378,1412,368,1413,369],[8.1,542,261,537,244,531,221,539,218,550,260],[54.4,1831,753,1806,762,1800,743,1818,736,1825,734],[4.7,1081,195,1083,209,1074,210,1073,206,1072,194,1081,192],[12.3,1648,712,1654,727,1649,729,1640,705,1638,699,1642,698],[9,1638,584,1628,590,1629,592,1616,602,1611,597,1632,580],[4,1236,471,1237,474,1227,479,1219,466,1231,461],[3.7,1400,455,1371,476,1368,472,1375,467,1398,451],[15.3,1422,156,1414,157,1411,141,1420,139],[5,1169,459,1156,468,1144,450,1137,443,1150,433],[7.4,1501,419,1492,425,1486,418,1497,410,1512,400,1518,406],[9.6,1240,499,1256,524,1250,528,1233,503],[8.8,1684,561,1654,598,1650,594,1679,557],[4.4,1074,576,1049,549,1042,541,1052,531,1085,567],[3.4,1533,435,1514,449,1516,452,1490,471,1481,461,1528,428],[4.9,1220,137,1214,151,1210,150,1208,152,1205,150,1212,134],[4.1,1298,480,1305,493,1300,496,1289,475,1294,472],[9.4,981,432,978,464,975,464,975,432],[34.8,1784,662,1789,673,1779,677,1773,664,1777,663,1776,660,1782,657],[10.5,1322,469,1327,478,1321,482,1306,455,1312,451],[5.7,1264,278,1281,282,1279,290,1262,286,1263,283,1262,283,1263,278],[4.9,1189,468,1209,497,1200,503,1179,472],[9.7,1250,569,1260,589,1258,591,1254,593,1240,568,1247,565],[7.2,1266,351,1270,361,1257,366,1252,353,1265,348],[13.8,82.4,345,70.8,352,75.2,359,72.5,361,64.7,348,78.5,339],[6.6,234,64.1,222,69.8,220,66.1,224,64.2,235,59.3,236,63.1],[9.4,128.2,288,126.1,289,128,293,87.4,311,85.7,307,83.3,308,76.8,294,122.2,274],[5.9,-271,515,-247,516,-248,529,-283,522,-282,514],[9.1,219,101.6,210,105.6,208,101.1,223,94,225,98.5,221,100.4,220,98.2,218,99.3],[5.8,11,596,9,599,2,593,4,592,2,590,0,592,-6,586,-4,583],[9.5,236,96.3,238,100.1,225,105.9,223,101.1,226,99.6,229,99.3,228,97.1,234,94.1],[3,39,531,30,519,38,514,45,524,43,526,44,527],[4.2,281,83.1,277,84.6,276,82.3,273,84.2,274,86.3,259,92.8,257,88.2,274,79.3,279,77.3],[9.5,229,602,216,610,214,607,210,610,208,608,226,597],[5.2,99,547,96,564,91,563,91,561,92,549,97,549,97,547],[7.6,283,209,297,221,292,226,277,212,280,209,281,211],[3,202,69.2,204,72.2,192,80.1,189,77.2,180,84.1,177,79.6,191,69.1,192,70.2,199,65.4],[10.9,-280,446,-270,441,-258,466,-273,473,-283,452,-278,449],[7.9,-148,523,-148,532,-162,531,-162,526,-158,526,-158,520,-148,519],[4.3,4,514,10,522,7,524,5,526,-5,516,1,511],[4.9,177,270,203,306,183,321,143,264,163,250],[5.8,-182,528,-172,530,-173,536,-175,536,-194,532,-193,528],[15.6,331,645,332,647,359,627,357,625,363,620,368,627,331,656,325,649],[9.8,226,597,212,605,208,600,214,596,217,600,218,599,216,595,222,592],[5.2,81,550,86,552,85,567,80,565,79,550],[5.9,41,556,33,570,30,569,28,572,26,570,35,554],[3.1,-116,625,-118,626,-118,629,-121,629,-129,630,-129,623,-116,622],[4.2,-90,639,-93,652,-100,646,-99,626,-99,623,-90,623],[7.9,-171,517,-176,516,-176,515,-174,501,-169,502],[2.8,345,441,340,434,351,428,359,436,353,441,351,438,348,440,350,442,348,444],[2.9,76,496,70,498,66,485,66,481,69,480,76,493,75,494],[6.3,17,598,21,602,20,604,23,606,19,611,8,603,14,596],[5.2,64,567,56,583,53,581,52,579,60,565],[6.2,204,460,206,463,204,464,206,465,204,466,202,466,193,454,197,451],[5.7,-42,594,-41,592,-44,590,-40,583,-25,593,-32,599],[2.9,230,226,221,230,221,227,219,223,227,220],[11,82,435,90,453,85,455,83,449,86,447,85,446,82,447,76,434],[8.1,-129,538,-132,538,-131,540,-138,540,-138,532,-129,531],[10.3,231,51.1,217,57.3,217,56.2,214,50.9,228,44.6],[3.9,198,250,202,260,177,270,144,223,159,217,186,255],[3.6,282,119.6,274,123.9,272,119.1,283,112.8,285,111.7,286,115,281,117.7],[5.4,315,157,311,160,313,163,301,170,299,166,297,163,311,154,312,153],[19.9,82,264,92.3,287,76.8,294,63,262,65.3,257,77,252],[5.2,204,474,212,485,207,489,201,479,204,477,201,474,203,473],[17.5,300,642,301,643,319,630,318,629,324,624,329,631,298,652,294,645],[5.1,48,560,38,577,36,576,34,575,44,558],[6.1,49,538,51,540,45,549,38,546,45,536,48,540],[7.7,-378,357,-385,343,-382,342,-397,310,-340,284,-319,333,-377,359],[3,340,149,321,162,320,159,337,146],[4.6,22,509,18,511,7,494,9,493,11,492,16,503,18,502],[2.9,289,-27.1,299,-25.2,297,-15,285,-16.2,278,-18.8,279,-26.5],[9.1,-174,501,-176,516,-181,517,-179,501],[4.9,-117,595,-117,591,-121,590,-121,588,-109,587,-109,594],[10.9,252,382,254,384,252,385,255,386,245,393,240,387,248,380,250,383],[8.6,-115,520,-114,533,-122,533,-122,531,-122,505,-116,504],[6.3,-501,431,-513,456,-524,450,-518,438,-521,436,-518,430,-507,423],[18,-90,623,-99,623,-99,608,-57,608,-56,609,-55,622],[3.4,30,519,19,533,13,528,21,522,23,523,27,516],[6.3,238,617,224,623,219,616,234,610],[4.2,370,-17.5,347,-12.7,346,-16.6,342,-15.7,341,-17.2,346,-18.7,344,-26.1,366,-34.3],[3.1,291,186,311,206,308,209,283,187,288,183],[7.4,269,251,266,255,260,244,260,240,263,239],[4.1,35,554,26,570,22,567,23,565,31,551],[13.9,-43,469,-41,475,-61,481,-65,470,-45,464],[9.3,-87,517,-91,517,-91,524,-91,526,-93,526,-94,525,-96,504,-91,503],[8.9,237,631,241,637,236,640,237,641,233,644,225,634,235,629],[17.3,-109,918,-107,919,-111,925,-113,929,-125,922,-119,911],[4.4,233,442,233,445,228,448,219,435,226,431],[5.2,230,460,237,470,231,472,225,463],[11.5,-85,509,-88,510,-86,514,-84,513,-81,523,-84,524,-91,503,-86,503],[5.4,225,463,231,472,226,475,219,465,224,461],[6.1,-44,590,-41,592,-44,597,-46,596,-49,600,-60,594,-60,591,-55,584],[5.9,116,475,119,479,116,481,117,483,114,485,112,483,113,485,102,491,98,483],[10.8,343,14.2,340,14.8,338,9.7,339,9.3,338,4.4,342,3.1,345,11.6,345,13.7],[8.7,108,594,102,592,105,584,114,589,110,595],[7.1,238,67,224,74,222,70.7,225,70,224,68.6,234,64.1,235,65.9,237,64.7],[4.4,282,90.2,283,92.6,275,96.8,276,98.4,264,104,261,96.6,278,89,279,91.6],[8.9,222,383,204,396,200,391,218,378],[8.3,-217,561,-210,564,-210,566,-236,561,-236,557],[3,268,218,265,219,266,221,269,220,271,225,263,228,257,230,254,223],[4.8,-526,423,-534,440,-531,442,-527,457,-538,458,-546,431,-529,419],[7,-56.8,-37.3,-79.2,-27.5,-86.1,-46.6,-72.8,-52.7,-72,-50.8,-69.6,-51.9,-70.6,-54.3,-65.4,-56.6],[11.4,-158,633,-172,633,-172,618,-159,616],[10.5,38,599,25,589,26,586,30,589,34,591,35,589,43,594],[6.1,219,496,221,499,218,501,216,498,214,500,213,499,209,502,205,496,214,489],[3,321,162,335,179,332,183,316,163,320,160],[7.5,-213,495,-215,517,-219,517,-219,513,-218,495],[5.3,-66,467,-72,468,-76,452,-73,450,-72,449,-77,450,-86,419,-80,417],[5.5,-208,609,-199,611,-202,626,-215,625,-214,622,-206,623,-205,616,-213,614,-212,608],[11.7,237,123.6,235,117.9,241,115,242,117.4,244,116.3,243,113.3,258,106.1,261,112.3],[4.9,270,130,259,136,257,132,259,131,260,133,262,132,261,130,268,126.5],[5.8,146,313,142,316,144,320,139,321,126.1,289,132,286,139,295,135,298],[7.8,285,228,288,231,278,241,272,228,268,218,272,216,271,214],[8.2,202,561,191,570,188,571,186,568,188,566,186,564,198,554],[7.7,352,516,357,523,351,526,349,523,346,525,344,520,349,516,350,518],[16.1,341,541,341,543,374,538,374,536,382,535,383,545,335,550,334,542],[3.8,235,117.9,233,119.9,235,122.9,208,137,207,133,219,124.3,234,116.7],[16.1,-93,652,-92,654,-101,664,-103,663,-100,646],[9.8,-199,531,-173,536,-173,542,-175,541,-201,537],[6,-52,553,-53,547,-48,546,-48,543,-45,543,-42,542,-40,552],[11.3,-25,538,-22,540,-22,543,-25,544,-26,547,-36,549,-38,541,-29,539,-30,537],[10.2,252,45.6,252,49.2,247,51.5,246,49,243,50.2,244,52.7,240,54.9,238,51.2],[3.3,265,232,272,248,269,251,263,239,259,229,263,228],[7.1,255,188,234,199,231,192,253,182,254,185,257,184,258,187],[13.3,-92.3,376,-86.9,394,-94.3,396,-97,397,-105.7,369,-99.8,368,-98.7,372,-94.1,370],[5.7,-4,602,-1,605,-4,609,-6,607,-18,597,-15,594],[33.8,-200,533,-202,547,-217,544,-215,534,-217,533,-218,536,-220,536,-221,543,-235,540,-234,526],[15.1,238,100.1,236,96.3,238,94.8,237,92.6,235,93.9,234,91.4,244,86,247,84.6,250,90.4,249,93.5],[5.4,10,541,3,555,-4,552,-2,548,2,550,3,547,-1,546,3,537],[4.6,402,489,406,492,398,499,393,492,398,487],[6.5,179,437,187,448,172,458,162,444,178,436],[13.1,67,488,71,503,54,509,52,501,49,490,66,485],[3.2,167,540,182,529,184,533,173,541,172,540,168,542],[13.4,41,472,36,474,34,472,36,470,32,465,30,466,26,460,33,457,42,471],[6.6,-198,498,-201,518,-204,517,-206,522,-211,521,-208,497],[4.5,359,509,358,510,354,504,359,501,356,497,361,492,365,490,372,499],[10.2,109,443,113,451,110,452,109,450,108,450,108,454,102,441,107,439],[15.9,296,615,312,578,320,582,305,618,301,625,292,622,295,614],[7.5,-94,525,-94,530,-99,530,-99,527,-99,506,-97,504,-96,504],[9.4,317,111.2,290,117.1,288,111.1,290,110.7,289,106.4,294,105.6,295,109,297,108.5,297,105.1,315,101.7],[6.6,222,592,206,600,209,599,207,594,219,586],[11.2,-122,521,-124,521,-124,525,-126,525,-126,526,-121,526,-121,531,-127,531,-128,505,-122,505],[4.3,356,481,341,492,338,487,352,477],[12.5,-56,511,-54,520,-51,519,-49,524,-58,526,-63,512,-58,510],[29.1,-176,541,-179,570,-196,567,-201,566,-195,538],[4.9,380,485,376,486,369,495,362,485,365,486,372,484,374,481],[6.5,-21,632,-42,626,-40,616,-25,621,-21,622,-22,625,-27,625,-20,627],[6.9,-507,423,-540,380,-535,377,-532,382,-530,380,-522,390,-516,395,-511,402,-505,418,-505,421],[10.1,305,187,302,190,301,188,296,192,293,190,288,183,297,176],[5.3,278,187,264,195,255,179,270,170,272,173,271,174,272,178,270,179,274,185,276,184],[9.1,320,466,317,468,318,470,306,479,303,475,312,469,310,467,318,462],[9.5,230,116.2,227,117.9,228,119.2,231,118.4,222,122.6,221,120.2,218,121.7,219,124.3,207,133,205,128.2,229,114.2],[7.2,229,607,224,611,225,613,216,617,215,616,213,615,217,613,216,610,226,603],[4.5,-84.4,338,-88.3,326,-82.1,325,-78.7,328,-76.8,335],[11.3,-214,608,-215,614,-228,611,-239,608,-238,602],[10.7,82,447,79,448,80,450,83,449,88,462,84,463,72,435,76,434],[13.1,560,760,560,761,548,759,552,737,566,739,563,747,564,748,561,755,562,759],[4.2,316,424,310,415,318,412,317,410,328,403,335,414,324,420,323,418,320,420,322,423,318,426],[6.9,365,490,337,510,334,505,342,499,362,485],[7.7,-108,608,-130,609,-130,602,-122,602,-120,602,-120,606,-113,605,-114,602,-108,601],[3.8,270,38.2,271,40.4,260,45.2,260,43.8,258,44.6,259,46,254,48.3,252,45.6,270,36.1],[7.1,229,114.2,204,128.8,203,124.5,205,120.8,227,110.5],[8.5,227,390,209,403,204,396,208,393,210,396,213,394,210,391,215,388,217,391,220,388,218,385,222,383],[5.5,370,43.6,353,30.3,355,24.9,354,22.2,355,21,355,9,376,4.7,381,32.8],[5.3,5,483,3,485,1,484,-5,477,6,471,8,471,12,476],[4.6,174,517,150,534,147,530,172,513],[22.2,344,601,344,602,381,598,381,595,390,594,391,604,337,611,336,601],[7,260,240,258,242,259,246,262,247,263,249,254,252,250,245,250,242,259,239],[4.1,-60,584,-61,601,-66,601,-66,599,-68,575,-71,575,-72,564,-61,564],[6.9,-228,518,-201,522,-198,522,-200,533,-234,526,-234,518],[8.4,-46,464,-65,470,-80,417,-88,419,-91,408,-89,407,-91,398,-87,397,-88,394,-68,388],[21.5,338,560,339,562,376,557,376,555,384,554,385,563,332,570,330,560],[9.1,76,452,79,452,93,482,76,490,70,479,66,481,65,480,56,449,71,442],[9.6,143,264,173,307,152,322,135,298,139,295,121.5,272,109.4,244,122.2,236],[10,-76,511,-79,512,-78,515,-75,514,-73,522,-74,522,-81,523,-86,503,-79,503],[2.9,70,597,74,599,55,637,48,632,67,596],[8.1,243,76.1,239,77.7,238,74.6,236,75.7,237,78.8,232,81.5,231,79.7,228,81,229,82.6,227,83.4,225,79.1,241,71.5],[3.5,399,500,390,507,386,502,388,500,389,501,387,498,389,496,391,498,395,495],[32.6,-84.4,338,-68.4,388,-73.1,390,-74.1,387,-87.9,391,-92.3,376,-86.8,374,-89.5,366,-95.8,368,-97,364,-100.8,365,-99.8,368,-105.7,369,-115.1,338,-88.3,326],[7.5,129.6,297,105.2,308,104.9,318,91.8,317,86.3,313,87.4,311,128,293],[6.9,242,201,235,204,234,199,244,196,244,194,248,192,249,195,252,194,250,191,255,188,257,191,260,190,261,192],[3.8,30,532,26,540,20,536,23,531,27,524,32,526],[8.9,223,101.7,225,105.9,206,115.7,199,116.9,196,112.4,219,101.6,220,104.3],[24.2,261,590,298,568,302,576,272,594,279,606,284,616,277,620,260,594],[7.6,197,575,188,581,185,577,190,573,189,571,198,564,201,569,196,574],[15.5,-143,574,-146,575,-161,594,-169,594,-167,570,-163,566,-143,565],[6.9,266,255,258,260,256,258,254,252,263,249],[13.6,341,581,379,577,379,575,387,574,388,584,387,584,334,591,333,581],[8.5,264,123.5,250,130,248,124.8,254,122.9,259,118.6,260,120.8,264,117.7,265,122.8],[16.4,-75,583,-75,590,-70,590,-70,594,-75,594,-74,599,-70,599,-69,608,-99,608,-102,564,-72,564,-70,580,-73,581,-73,583],[10.9,124,553,122,557,121,557,122,558,118,569,116,569,114,569,119,549,124,550],[14.2,379,640,341,670,335,663,341,658,342,659,368,640,366,638,373,632],[4.3,126,534,127,537,115,545,112,543,110,544,107,541,113,539,115,540,120,536,117,530,118,529,124,536],[15.7,-225,568,-218,569,-219,572,-214,573,-213,570,-197,573,-198,576,-192,577,-192,574,-179,577,-180,585,-237,573,-236,565],[5.4,314,136,317,139,307,146,294,130,292,126.8,319,119,322,122.6,308,126],[5.1,331,458,334,460,336,459,339,463,327,472,322,476,317,468,323,464,322,462,329,458],[11.9,258,106.1,243,113.3,241,109.7,239,110.9,236,105.5,245,102,253,99.5],[8.6,-281,443,-280,446,-314,461,-317,453,-328,458,-326,464,-351,475,-354,469,-350,467,-354,459,-287,430],[5.5,302,80.2,314,93.4,315,101.7,287,106.9,286,101.9,279,76.6,288,70.4,290,77.3,298,75.2],[6.2,86,594,88,595,87,600,90,601,92,602,93,597,104,601,107,603,105,605,97,604,83,606,83,593],[8,272,361,274,360,240,318,249,311,304,377,293,386],[12.6,-334,867,-319,876,-322,881,-330,876,-328,874,-330,872,-332,875,-338,871,-335,868,-337,867,-339,870,-342,869,-339,866,-341,865,-343,868,-351,863,-349,860,-352,858,-354,861,-360,857,-357,853],[6.8,-166,430,-188,428,-170,420],[4.8,206,-14.8,201,-9.5,197,-12.9,203,-18.2],[4.4,260,66.2,248,71.7,246,67.3,258,61.8],[5.9,216,18.7,218,18.4,219,20.4,216,20.7],[20.6,419,511,394,529,390,523,415,505],[8.1,-217,578,-218,582,-236,578,-236,574],[4.4,73.6,342,70.1,344,67.4,340,71.3,338],[5.5,444,562,435,563,434,555,443,554],[12.2,-405,1010,-409,1016,-444,989,-440,982],[9.1,339,20,337,23.1,334,20.7,336,17.6],[12.4,-57,1045,-69,1046,-72,1013,-60,1012],[4.7,319,161,316,163,315,162,318,160],[5.1,2.4,335,-16.8,344,-34,306,-15,297],[9.2,-569,246,-578,250,-583,239,-574,235],[5.8,-29.2,332,-54.8,344,-59.4,336,-33,323],[5.6,24.5,325,7.9,289,22.3,282,39,319],[2.8,352,9.6,354,20.8,350,21.6,348,10.4],[15.1,-449,234,-458,238,-478,192,-469,188],[5.4,164,360,157,363,139,326,145,322],[11.9,-502,381,-500,381,-500,391,-508,395,-524,375,-508,368],[4.5,-663,457,-672,465,-704,467,-705,464,-735,447,-734,444,-696,461,-673,460,-666,454],[2.8,282,86.4,279,87.7,277,84.6,281,83.1],[5.5,62,550,55,542,65,534,72,542],[13.9,28,885,21,890,16,882,23,876],[4.5,-12.8,366,-15.8,360,-14.5,359,-12,364],[10.4,104,432,99,434,95,423,98,421],[5.8,-25,340,-49.8,352,-54.8,344,-29.2,332],[3.5,295,198,292,202,279,190,283,187],[6.2,215,4.3,213,4.5,213,2.6,215,2.5],[7.1,-216,556,-217,561,-236,557,-236,552],[6.6,-156,431,-118,414,-116,419,-154,435],[8.2,-379,472,-398,480,-404,468,-385,459],[6.3,-7,456,-21,463,-28,451,-14,444],[6.5,-188,499,-191,517,-196,517,-193,499],[3.9,279,164,271,170,265,161,274,156],[5.7,-572,290,-570,296,-599,311,-602,304,-604,305,-608,296,-576,281],[5.8,-20.8,350,-44.4,361,-49.8,352,-25,340],[22.1,-101,573,-143,574,-143,565,-102,564],[4.6,259,136,256,138,255,136,258,134],[4.7,283,125.5,277,128.7,274,123.9,280,120.5],[7.6,126.4,318,122.4,325,114.7,321,118.3,314],[4.1,242,367,238,370,235,367,239,364],[6.7,-91,467,-106,469,-107,430,-102,428],[8,-717,232,-724,235,-729,224,-722,221],[15.9,557,923,552,902,562,900,567,920],[5.9,-8.5,376,-29.4,386,-34.2,377,-12.8,366],[6,-468,353,-419,331,-412,344,-462,366],[5.8,-16.6,358,-39.3,369,-44.4,361,-20.8,350],[3.7,292,125.5,289,127.4,287,123.4,291,121.2],[3.2,281,199,277,204,270,197,274,194],[8.2,-378,420,-425,440,-438,409,-440,405,-394,384],[3.2,303,142,301,143,300,141,302,140],[4,341,-9.1,337,-7.5,336,-11.1,340,-12.7],[4.4,186,30.7,183,32,181,26.4,183,25],[2.8,187,83.4,182,87.4,180,84.6,186,80.9],[3.7,267,63.1,260,66,259,62.8,265,59.5],[13.9,-502,214,-520,222,-524,213,-506,205],[13.8,655,687,645,729,566,710,576,668],[4.8,-291,430,-300,434,-304,426,-294,422],[4.2,-548,457,-565,458,-565,454,-548,453],[3.8,258,206,254,207,253,205,256,203],[3.5,254,38.3,253,34.7,257,32.8,258,36.3],[3.5,-324,456,-320,454,-313,471,-317,473],[9.9,97.7,284,92.3,287,87.3,276,92.6,273],[5.9,-4.5,384,-24.3,394,-29.4,386,-8.5,376],[9,-486,250,-504,259,-520,222,-502,214],[6.2,-33,323,-59.4,336,-64.6,328,-37.4,314],[13.2,-420,450,-425,440,-378,420,-374,430],[3.1,176,55.7,166,64.1,162,58.4,172,50.2],[3.1,320,158,318,160,315,157,318,154],[19.7,84.5,375,82,376,72.5,361,75.2,359],[7,216,53.7,210,56.3,209,53.6,214,50.9],[6,337,169,334,172,331,169,334,166],[16.7,369,648,350,662,346,657,365,642],[4.6,204,72.2,202,69.2,212,62.9,216,68.7,206,75.1],[7.9,30,477,25,481,22,477,15,468,21,465],[5.4,-515,366,-513,369,-526,374,-532,369,-516,363],[10.2,99,434,100,436,94,438,89,426,95,423],[16.4,-105.7,369,-100.5,386,-126.8,394,-145,351,-115.1,338],[7.9,181,594,170,605,165,602,178,591],[5.7,-12,503,-18,508,-29,492,-26,488],[11.7,-440,230,-449,234,-469,188,-460,184],[9.5,230,116.2,227,110.5,231,108.6,234,114.5],[7.6,-104,518,-109,518,-109,504,-104,504],[4.9,263,198,252,202,251,199,262,194],[4.1,291,136,292,137,284,142,282,138,290,132],[6.1,24.5,325,10.7,332,-6.2,295,7.9,289],[19.7,163,250,143,264,122.2,236,120.3,233,144,223],[4.9,-216,592,-216,595,-241,590,-240,586],[9.2,112,436,110,436,108,434,110,433],[11.3,92,442,86,445,82,435,80,431,86,428],[4,142,583,138,590,131,587,134,579],[5.6,310,169,304,174,301,170,312,164,313,166],[8.8,288,206,285,211,283,209,277,204,281,199],[5.1,251,199,252,202,244,206,243,202],[3.5,289,131,290,132,282,138,279,133,287,128.2],[3.5,239,110.9,241,114.5,236,117,233,111.2,238,108.7],[5.6,265,53,263,49,265,48.2,266,52.1],[5.9,-15.8,360,-12.8,366,-34.2,377,-39.3,369,-16.6,358],[19.7,88.2,378,84.3,380,82,376,85.8,374],[5.2,243,202,244,206,237,209,235,204,242,201],[5.9,-378,357,-466,398,-473,385,-385,343],[3.1,292,202,288,206,281,199,274,194,279,190],[7.9,272,228,268,229,266,227,271,225],[12.9,-237,704,-228,706,-229,710,-246,707,-245,702],[12.3,-404,953,-382,966,-396,990,-418,976],[19.9,95.3,368,92.8,370,83.5,354,86.6,352],[7.5,343,45.9,340,42.6,345,37.1,358,48.7,352,54.4],[12.2,-57,502,-55,507,-63,510,-66,500,-58,498],[9.2,238,548,239,548,247,559,240,564,232,552],[5.5,265,53,258,56.3,257,53.4,263,50],[2.5,307,146,304,149,301,146,305,144],[3.3,288,111.1,289,115.5,287,116.8,285,111.7],[3.4,323,84.4,314,74.1,320,69.6,329,79.7],[4.9,14,593,11,596,-4,583,-5,582,-3,579],[5.4,227,83.4,230,81.9,232,84.5,229,85.8],[7.6,246,226,253,223,256,230,247,234,244,227],[5,-521,436,-518,438,-522,446,-531,442,-534,440,-530,432],[10.9,-82,544,-82,553,-90,554,-91,542,-82,542],[3.3,283,112.8,279,115.1,278,113.3,278,112,282,109.9],[3.3,220,245,210,250,207,242,217,238],[4.5,262,204,258,206,255,201,263,198,265,202],[6.2,449,553,426,556,425,550,448,547],[10.6,-108,539,-108,555,-112,555,-112,538,-108,537],[5.9,-8.4,398,-18,404,-24.3,394,-4.5,384,-.3,393],[6.5,270,504,232,531,219,512,258,484,261,488,259,489],[12.6,-374,430,-420,450,-438,409,-440,405,-394,384],[12.4,-412,909,-418,918,-429,910,-423,901],[5.5,241,71.5,229,77,227,72.6,238,67],[7.1,56,533,51,529,57,521,63,525],[6.5,15,506,11,509,2,499,7,494],[3.4,303,26.1,302,29.5,298,28,300,24.7],[8.6,222,70.7,220,72.6,219,70.9],[12.5,-469,992,-504,1045,-514,1037,-479,985],[5.3,-250,558,-250,562,-285,555,-285,551],[10.2,-562,286,-578,250,-569,246,-553,282],[7.6,209,102.9,206,104.1,208,106.9,202,109.9,199,105.3,208,101.1],[11.9,354,504,356,508,337,522,331,514,351,500],[10.2,-170,420,-188,428,-192,420,-210,380,-191,372],[3.6,289,150,297,146,299,149,301,148,303,150,293,156],[3.3,323,165,321,162,340,149,342,152],[3,244,172,226,179,224,174,242,167],[12.5,-405,900,-412,909,-423,901,-417,892],[3.1,337,169,348,160,351,164,341,174],[5.4,-250,554,-250,558,-251,558,-285,551,-284,548],[5.6,240,132,238,124.9,244,122,246,127.9],[7.8,435,570,434,563,444,562,450,561,451,568],[2.8,75,589,80,578,87,582,84,588,81,592],[8.1,-257,606,-260,621,-294,614,-291,598],[13.4,382,748,380,754,371,751,374,742,383,746],[7.5,-199,611,-208,609,-205,594,-182,599,-184,615],[4,335,53.5,341,47.8,352,59.8,344,65.9],[8.6,-254,591,-257,606,-291,598,-289,585],[7.5,-562,286,-572,290,-581,271,-571,267],[7.9,128,559,134,561,127,579,122,577],[6.7,-8,495,-6,497,-12,503,-26,488,-17,484],[9.7,-2,556,2,559,-6,572,-10,569],[8,-112,555,-116,555,-117,538,-112,538],[3.9,230,395,221,402,217,398,227,390],[13,-357,418,-362,408,-329,393,-323,405,-356,420],[15.9,-257,1020,-256,1022,-255,1022,-252,1031,-269,1036,-272,1025],[7,-17,433,-22,436,-38,409,-34,406,-32,406,-16,432],[5.4,253,205,254,207,239,214,237,209,252,202],[4.6,-354,459,-357,460,-359,454,-356,453,-347,449,-344,455],[3.2,340,42.6,343,45.9,335,53.5,327,45.2,335,37.6],[5.5,282,418,269,427,265,421,278,412],[4.8,185,90.9,215,73.2,223,89,193,103.7],[10.9,-108,555,-108,539,-105,539,-105,544,-102,544,-102,555],[6.9,62,550,59,554,54,551,48,548,55,542],[7.9,-260,621,-262,633,-296,627,-294,614],[6.4,15,468,22,477,18,480,9,469,14,467],[5.8,-193,499,-196,518,-201,517,-198,498],[9.6,109.4,244,112.2,250,82,264,77,252,107.2,239],[7.4,-218,548,-213,549,-216,556,-236,552,-236,545],[10.9,-225,458,-240,465,-242,460,-228,453],[5.7,281,464,267,474,264,470,278,460],[3.3,255,161,252,165,251,163,250,162,254,160],[9,-250,570,-251,574,-282,568,-281,564],[6.1,-37.4,314,-65,328,-67,324,-64.2,316,-42,305],[11,-223,464,-238,470,-240,465,-225,458],[5.3,234,86.1,230,87.9,229,86.7,233,85.2,232,83.2],[19.7,94.1,374,91.8,370,95.3,368,97.7,372],[8.4,152,581,146,591,140,588,142,583,145,577],[12.3,34,713,23,721,16,710,29,702,33,708,32,710],[4.5,255,138,254,139,253,137],[13.9,-158,633,-160,610,-158,607,-145,606,-144,632],[7.5,290,-37.6,292,-67.3,304,-65.8,301,-36.9],[3.5,268,229,265,232,263,228,266,227],[12,-274,702,-285,700,-283,691,-273,693],[3.2,269,64.2,269,66.1,262,69.4,260,66,268,62.5],[14.4,19.8,102.3,-.9,112.5,-3.5,111.5,-23.4,66.9,-1.1,55.2],[7.3,257,53.4,258,56.3,246,62.1,244,58.3,256,52.3],[7.6,-239,608,-228,611,-229,619,-245,616,-244,608],[7.2,257,60.6,258,61.8,246,67.3,244,63.1,256,57.4],[3.5,262,69.4,263,70.9,251,76.6,248,71.7,260,66],[4.4,286,104.8,283,106.5,283,104.3,286,101.9],[4.5,-122,602,-130,602,-131,596,-117,595,-117,598,-123,598],[7,-152,539,-151,550,-147,550,-146,556,-165,557,-163,538],[9,343,14.2,344,17.3,340,18.4,338,13.7],[4.5,331,169,337,176,334,179,326,169,329,167],[4.9,139,525,131,531,127,524,135,518],[3.7,206,252,200,254,196,244,195,242,200,239],[4.4,-91,467,-104,424,-99,422,-85,468,-90,470],[5,294,21.2,299,24.3,297,27.7,290,24.8,292,20.5],[27.8,275,-106.8,265,-102.3,253,-129.2,263,-134,265,-135,277,-107.9],[11.2,228,57.5,224,59,222,54.9,228,52.5,231,51.1,233,55],[8.4,-2,488,-2,489,-6,493,-8,495,-17,484,-10,480],[12.3,-127,394,-118,414,-156,431,-166,430,-191,372,-145,351],[9.6,152,322,174,352,164,360,145,322,142,316,146,313],[3.9,276,110.5,271,112.3,269,109.9,275,107.1],[20.3,-291,732,-297,740,-326,721,-320,712],[13.2,-244,632,-218,638,-219,643,-246,637],[6.9,248,41.3,236,47,233,41.8,248,35.2,250,38.8],[6.2,-215,614,-212,615,-214,622,-229,619,-228,611],[3.8,326,189,323,192,316,184,319,180],[14.1,86.6,352,75.2,359,70.8,352,82.4,345],[2.9,272,90.8,261,96.6,259,92.8,275,85.7,277,88.8],[4,80,578,70,597,64,594,73,575],[3.1,278,113.3,279,115.1,272,119.1,269,114,276,110.5],[3.6,133,470,120,480,116,475,130,465],[4.3,90,552,91,563,90,569,85,567,86,552],[4,297,146,289,150,287,147,298,140,299,145],[10.2,-127,529,-132,529,-132,524,-136,524,-136,506,-128,505],[7.9,-131,75.1,-125.5,87.4,-133,90.7,-140,75.3,-132,72.2],[2.9,311,206,297,193,302,190,305,187,315,202],[6.1,13,586,0,576,3,571,15,583],[8,239,548,233,551,221,533,227,529],[8.9,-117,538,-117,552,-121,552,-122,544,-122,536,-117,536],[6.2,-308,439,-320,444,-324,434,-309,427,-307,433,-310,434],[8.1,259,436,246,445,244,441,257,432],[2.7,287,106.9,288,110.3,284,112.3,282,107,286,104.8],[9.4,298,214,301,217,297,221,285,211,288,206],[5,301,139,287,147,285,143,284,142,297,134],[8,-14,611,-15,616,-31,610,-31,609,-25,603],[6.7,353,30.3,370,43.6,364,49.4,347,35.4,352,29.2],[7.1,277,212,289,223,285,228,271,214,268,208,270,206],[3.6,309,77.8,318,88.9,314,93.4,302,80.2,307,75.7],[11.1,-225,472,-235,476,-238,470,-223,464,-222,467,-221,466,-221,470],[4.2,144,510,142,506,160,495,162,498],[5.9,259,460,272,451,275,455,274,456,262,464],[2.9,332,183,329,186,316,170,315,168,318,165],[5.3,313,172,319,180,316,184,312,187,304,174,310,169],[13.9,-578,250,-574,259,-580,261,-576,269,-581,271,-593,243,-583,239],[5.3,68,569,59,585,56,584,64,567],[10.3,106,436,107,439,102,441,99,434,104,432],[2.9,329,186,326,189,319,180,313,172,316,170],[6.9,272,407,267,410,262,414,258,409,268,402],[7.4,238,351,237,353,236,351,232,354,220,337,224,334],[5.9,255,179,256,181,231,192,226,179,250,169],[7.2,191,600,193,603,180,613,176,610,190,599],[9.6,115.5,258,117.3,262,87.3,276,82,264,109.5,252,113,259],[7.5,292,-67.3,289,-33.7,280,-34.9,282,-68.5],[7,211,575,201,581,197,575,207,569],[6.1,257,60.6,256,57.4,263,54,264,58.6],[3.5,314,74.1,323,84.4,318,88.9,309,77.8,313,72.4],[12.3,-248,529,-249,538,-284,530,-283,525,-283,522],[10.8,136,167,152,197,141,202,121.8,161,131,157],[7.2,194,612,195,613,187,618,180,613,192,604,194,607,191,608],[9.7,119.3,267,122.2,274,97.7,284,92.6,273,117.3,262],[6.6,284,491,280,495,276,498,271,491,280,485],[7.5,348,160,337,169,334,166,333,164,345,156],[3.3,172,513,160,521,157,517,169,509],[4.3,271,236,275,244,272,248,265,233,269,232],[3.8,63,591,58,588,59,585,68,569,73,572],[7.5,66,481,63,482,50,451,56,449],[6.7,295,484,284,491,280,485,291,478],[6,-118,591,-117,595,-131,596,-131,589,-123,588,-122,592],[7.2,154,489,140,499,136,494,145,488,152,483,155,488],[6.2,106,545,102,567,97,566,100,544],[4.7,-247,510,-247,516,-259,516,-258,512,-262,512,-262,509],[5.6,-117,585,-123,585,-123,588,-131,589,-132,584,-130,582,-118,581],[2.7,227,220,213,226,211,222,210,220,225,214],[4.7,226,475,222,479,213,467,216,466,217,467,219,465],[8,172,590,162,600,158,598,165,588,169,584,172,586,170,588],[6.1,247,84.6,233,91.9,230,87.9,245,80.7],[10.1,369,519,366,514,374,508,376,507,380,512,370,520],[3.6,207,242,210,250,206,252,200,239,202,238],[5.5,222,479,217,482,209,470,213,467],[5.9,18,613,8,623,-2,620,6,610,10,613,14,609],[6.3,250,45.3,238,51.2,236,47,248,41.3,254,38.3,256,41.7],[15.3,-122,544,-121,552,-137,552,-138,542,-138,540,-133,540,-133,545],[2.7,238,363,239,364,229,372,225,366,234,358],[7,152,197,148,189,205,164,208,170,207,174],[6.3,268,208,241,220,239,214,258,206,262,204,263,207,266,205],[8.8,-12,551,-18,564,-29,556,-22,545],[16.6,-225,956,-215,958,-217,968,-232,965,-231,957],[5.2,199,149,148,170,146,163,136,167,131,157,192,132],[4.7,239,129.2,240,132,211,144,209,140,236,128.4,236,130],[2.6,435,570,424,571,424,565,434,563],[3.7,323,192,318,195,313,188,312,187,316,184],[6.5,-264,633,-269,659,-282,657,-301,654,-296,627],[5.7,254,455,251,451,264,442,266,446,256,455],[4.7,-236,578,-214,583,-215,588,-216,592,-240,586,-238,578],[7.4,13,586,17,590,14,593,-3,579,0,576],[2.8,-202,626,-201,620,-178,622,-178,628],[7.9,278,241,275,244,271,236,272,235,270,231,273,229],[6.3,-10,538,-11,542,-9,544,-11,550,-25,538,-20,529],[3.4,243,141,216,154,212,144,240,133],[4.5,205,164,148,189,140,174,144,172,199,149],[4.7,297,134,292,137,292,135,295,132],[9.4,-208,497,-210,512,-215,512,-213,495],[5.1,207,489,202,492,195,482,198,480,201,479],[19.3,-369,976,-358,984,-378,1012,-385,1007,-390,1004,-371,976],[6.1,160,495,136,510,133,504,155,488],[5.6,17,545,12,556,7,554,4,553,10,541],[10,262,-98.9,136,-42.2,135,-44.2,120.7,-37.8,107.9,-66.3,249,-129.9],[4,288,127.8,279,133,277,128.7,283,125.5,284,127.1,287,125.7],[8.5,-250,562,-250,570,-281,564,-286,563,-285,555],[4.6,311,154,301,160,300,158,296,161,294,158,308,148],[3.5,266,172,255,179,249,164,251,163,252,165,259,160],[3.5,280,209,277,212,266,202,269,198,280,208],[3.1,272,44.7,268,46.7,265,43.9,271,40.4],[3.1,332,51.2,333,53.2,324,61.6,321,57.8,322,56.7,323,58],[7.2,287,123.4,283,125.5,280,120.5,282,119.6,287,116.8,288,119.3,286,120.8],[9.1,50.5,70.4,57.3,85.7,19.8,102.3,-1.1,55.2,-1.8,53.7,34,35.1,49.4,70.9],[8.9,319,119,292,126.8,291,121.2,290,117.1,317,111.2],[5.5,280,100,282,103.6,268,110.8,264,104,279,97],[7.2,282,-68.5,280,-34.9,269,-35.5,271,-55.1,272,-69.8],[8.3,-147,540,-147,550,-151,550,-152,534,-148,534],[4.2,220,18.2,240,15.5,241,19.9,234,21.9,224,23.3,221,22.4],[11.8,160,552,168,560,160,566,150,555,158,549],[19.7,92.8,370,94.1,374,88.2,378,85.8,374,84.5,375,75.2,359,83.5,354],[11.2,217,56.2,221,55.5,222,56.9,218,58.6,219,60,214,62.4,212,58.7],[4.5,-89,644,-82,633,-76,636,-77,638,-63,647,-71,660,-91,648],[3.2,34,483,37,487,33,491,27,484,25,481,30,477],[6.3,24,487,34,496,29,500,30,501,28,504,15,488,21,484],[12.3,-213,600,-211,600,-214,608,-243,602,-241,594],[10.6,162,576,150,594,146,591,157,572],[4.3,-329,447,-328,448,-340,453,-342,452,-345,444,-336,440,-332,448],[4.4,-215,632,-204,635,-205,640,-218,638,-220,637,-219,632],[6.3,-46,511,-44,516,-48,518,-50,511,-54,498,-50,497],[3.1,-6,647,-7,648,-10,645,-3,638,0,633,5,638],[6.2,111,562,115,563,112,574,111,577,107,576,110,562],[4.9,264,442,251,451,248,446,260,437,261,436,265,441],[4.8,-49.8,380,-55.4,383,-56.8,381,-54.3,380,-49.2,377,-48.2,379],[3.5,183,321,196,340,176,354,152,322,173,307],[3.9,139,536,136,539,137,541,132,543,128,537,136,531],[3,257,146,254,138,259,136,270,130,273,137],[3.4,224,236,226,242,220,245,216,235,215,232,222,230],[6.7,-229,619,-214,622,-215,627,-213,628,-213,630,-246,624,-245,616],[19.2,253,568,248,560,298,530,304,540,256,569,255,567],[10,-507,423,-517,431,-529,419,-523,414,-521,417,-518,415,-520,412,-517,410],[7.7,360,-39.6,337,-24.6,331,-28.8,350,-53.9,359,-45.7,362,-41],[6.1,245,80.7,234,86.1,232,81.5,243,76.1],[9.3,-221,543,-208,546,-209,548,-217,546,-218,548,-236,545,-235,540],[4,60,566,46,590,42,588,43,586,56,564],[4.1,-712,213,-701,239,-707,242,-713,229,-716,230,-720,221,-717,220,-718,216],[2.8,286,101.9,282,103.6,281,99.6,280,96.4,284,94.6],[5.4,259,118.6,248,124.8,246,121.1,259,114.8,260,118],[13.3,-296,670,-269,675,-272,688,-306,682,-304,669],[6.6,109,553,111,554,110,559,107,576,102,573,105,553],[5.8,266,127.7,257,132,252,135,250,130,263,123.8],[5.7,-149,504,-148,519,-158,520,-161,520,-160,504],[10,109,433,106,436,98,421,102,419,110,430,108,431],[3.4,308,209,304,213,301,210,298,214,288,206,295,198],[5.5,210,471,217,482,212,485,211,484,204,474],[9.6,130,481,126,476,139,466,140,465,144,471],[3.2,175,534,163,544,160,540,167,535,173,530],[6.2,230,61.7,224,64.2,223,62.7,219,65,220,66.1,217,67.3,215,63.5,228,57.5],[17.1,-459,939,-440,951,-450,964,-478,945,-469,932],[7.7,-179,501,-182,528,-192,526,-188,499],[9.1,-282,568,-251,574,-254,591,-289,585,-286,568],[9.1,-176,516,-171,517,-172,530,-181,528,-179,516],[6.8,-216,595,-213,596,-212,592,-209,593,-210,598,-212,598,-213,600,-241,594,-241,590],[8,204,204,208,215,172,229,166,213,193,201,194,207,204,203],[4.7,165,503,150,514,148,515,145,511,163,500],[9.9,219,586,206,594,204,591,208,588,206,585,215,579],[3.5,-270,496,-271,515,-282,514,-281,494,-270,493],[3.7,-246,498,-270,496,-270,493,-247,491,-246,493],[6.8,-63,510,-61,515,-68,517,-68,515,-71,516,-76,502,-66,500],[15,-300,697,-274,702,-291,732,-320,712,-311,695],[4.3,-6,586,2,595,5,597,4,600,-11,589,-8,585],[7,130,465,123,470,121,466,134,456,138,460],[6.1,302,29.5,308,32.4,304,39.4,295,35.5,298,28.7],[5.8,268,477,266,474,281,464,284,468,269,478],[2.7,243,261,230,266,229,263,233,262,232,259,241,256],[12.9,-231,826,-238,818,-228,810,-220,817,-228,825],[5,317,139,314,136,320,131,319,129.3,322,127,324,125.9,328,131],[5.6,-43,536,-55,538,-57,528,-45,527],[6.1,-419,331,-468,353,-473,343,-422,321],[3.3,264,31.9,263,28.9,267,27,270,26.2,271,28.9,273,29.9],[10.8,159,568,152,581,145,577,147,574,148,575,150,572,149,572,153,565],[3.8,250,130,254,139,249,141,243,143,240,133],[4.4,254,13.8,270,11.6,271,19.4,265,20.2,264,18,254,18.5],[7.1,-213,630,-216,633,-219,632,-220,637,-244,632,-243,624],[10.8,-222,473,-222,482,-231,481,-235,476,-225,472,-225,473],[68.2,1610,-82,1598,-48,1532,-74,1543,-105],[71.3,1688,-14,1648,-29,1662,-64,1689,-54,1688,-50,1700,-46],[55.8,49.9,187,96.4,166,114.1,205,65.7,224],[55.8,82.6,110.1,107.5,99.5,120.2,129.3,95.3,140],[55.8,16.7,136,57.6,116.4,67.7,136,50.7,143,58.1,160,31.9,171],[8,2465,7,2464,0,2552,7,2555,24,2549,25,2550,31,2539,33,2542,49,2487,58,2480,19,2475,19,2473,5],[85,634,-291,633,-287,626,-283,634,-276,636,-280,640,-276,611,-236,531,-199,531,-204,540,-208,531,-214,528,-212,526,-214,553,-254],[55,1628,931,1616,904,1735,862,1743,881,1696,897,1677,904,1678,908],[8,2225,222,2248,231,2234,268,2230,266,2230,268,2210,261],[8,2395,239,2375,274,2336,254,2345,237],[8,2380,281,2375,277,2397,238,2448,236,2448,238,2452,241,2462,276,2459,281,2425,290,2420,271,2411,273,2390,263],[8,2509,195,2510,220,2475,218,2475,201,2485,201,2485,198,2492,198,2493,200,2500,201,2500,195],[8,2388,454,2427,445,2433,461,2393,471],[8,2352,532,2365,527,2375,556,2373,557,2376,563,2363,568,2338,576,2330,553,2336,550,2339,552,2356,546],[8,2372,298,2400,312,2406,326,2388,332,2386,327,2363,315],[8,-322,199,-304,192,-283,237,-302,246],[8,-341,216,-319,206,-305,239,-326,248],[8,-304,192,-267,175,-248,221,-283,237],[8,-160,288,-145,322,-202,347,-217,313],[8,1549,-39,1528,18,1509,12,1530,-46],[8,-891,605,-890,629,-925,632,-926,608],[8,-936,572,-932,599,-952,600,-952,604,-971,605,-972,574],[8,-991,446,-989,467,-1024,469,-1025,448],[8,-988,484,-986,484,-984,519,-1025,523,-1027,486],[8,-964,461,-963,487,-955,487,-954,509,-978,511,-981,462],[8,-1120,478,-1097,522,-1110,528,-1133,484],[8,-1088,442,-1060,497,-1090,512,-1118,457],[8,-1123,229,-1096,272,-1214,345,-1241,304],[8,-1050,191,-1035,218,-1103,260,-1120,233],[8,-1043,232,-1034,247,-1078,273,-1086,258],[8,-1001,537,-995,557,-994,570,-1022,572,-1023,563,-1027,554,-1028,538],[8,-1e3,630,-1003,594,-979,593,-978,630],[76.8,2275,684,2273,684,2274,686,2276,685,2279,694,2265,699,2260,700,2254,681,2272,675],[15.8,2253,740,2244,743,2235,716,2234,714,2243,711],[75.7,2292,670,2298,687,2279,694,2272,674,2291,667],[31.2,2302,704,2307,718,2295,722,2290,708],[76.6,2402,639,2416,675,2416,680,2399,686,2390,655,2384,657,2377,638,2399,631],[14.6,2229,719,2238,745,2233,746,2227,728,2224,721],[14.6,2254,720,2260,737,2253,740,2243,711,2246,710,2248,718,2250,717,2248,710,2250,709],[74.4,2335,653,2336,659,2315,667,2337,659,2341,672,2316,681,2310,661],[74.4,2214,708,2211,708,2212,711,2214,710,2218,721,2204,727,2201,729,2190,709,2190,706,2193,702,2209,697],[30.6,2276,729,2259,734,2254,720,2271,715],[76.9,2316,681,2298,687,2293,675,2291,667,2310,661],[32.5,2399,686,2384,692,2378,677,2395,672],[77.4,2366,663,2341,672,2337,659,2335,653,2360,645],[75.2,2260,700,2216,716,2214,710,2209,697,2254,681],[76.2,2380,647,2378,647,2379,650,2381,649,2384,657,2367,663,2360,645,2377,638],[17.2,2290,708,2296,724,2291,728,2286,729,2279,709,2289,705],[35.5,2331,710,2307,718,2302,704,2326,696],[33.7,2384,692,2372,696,2367,681,2378,677],[30.4,2372,696,2343,706,2338,692,2367,681],[73.8,2428,713,2431,724,2419,728,2410,696,2421,693],[17.2,2410,696,2419,728,2414,730,2412,721,2403,694,2409,692],[126.2,2438,743,2420,749,2415,732,2414,730,2431,724],[18.6,2443,758,2457,796,2456,798,2453,794,2447,784,2444,775,2441,776,2439,775,2431,762,2441,758],[14.5,2439,775,2456,798,2443,807,2417,770,2418,768,2431,762],[74.3,2462,811,2473,836,2468,839,2451,817,2451,814,2459,810],[15,2364,710,2372,720,2364,724,2365,727,2364,728,2368,739,2361,742,2355,726,2359,725,2358,720,2354,722,2350,713,2362,709],[15.9,2322,767,2334,795,2328,798,2314,766,2321,764],[22.8,2328,798,2322,800,2317,790,2322,788,2321,785,2316,787,2313,781,2318,779,2317,776,2312,778,2310,772,2312,771,2311,768,2314,766],[15.7,2305,729,2316,760,2314,761,2314,766,2313,767,2298,730,2305,728],[29.7,2337,774,2334,775,2337,782,2339,781,2343,791,2334,795,2329,785,2332,784,2329,776,2326,777,2322,767,2333,763],[12.6,2256,776,2259,780,2262,779,2264,783,2259,786,2241,795,2234,784,2255,772],[15.5,2263,794,2275,821,2270,824,2259,802,2257,796,2260,795,2259,792,2261,791],[21.9,2350,754,2352,759,2345,763,2348,769,2363,762,2369,779,2349,788,2338,757,2350,752],[27.9,2395,753,2379,760,2373,751,2388,742],[15.3,2388,742,2361,756,2358,757,2356,752,2384,738],[26,2634,713,2638,717,2658,753,2659,756,2657,759,2607,786,2603,783,2582,746,2582,741,2630,714],[18.8,606,108,623,145,524,189,441,169,441,167,451,126,520,142,604,104],[8.7,578,-159,622,-149,585,25,541,16,537,35,563,41,581,45,568,103,524,94,523,97,521,96,575,-160],[12.4,631,-198,633,-196,622,-149,578,-159,575,-160,579,-175],[3.1,543,105,546,106,545,112,542,112,542,113,521,108,522,100],[8.5,557,-164,562,-153,553,-111,434,-58,455,-10,453,-8,456,-2,401,-13,371,-82],[8.2,459,-2,442,69,396,109,472,127,471,130,411,116,390,111,440,68,456,-2,453,-8,455,-10],[8,-905,271,-909,275,-903,281,-899,276,-862,308,-866,312,-860,318,-856,313,-839,328,-864,355,-848,369,-868,392,-884,377,-898,393,-970,332,-910,266],[8,-957,224,-908,268,-918,279,-967,235],[8,-840,329,-828,336,-818,338,-812,336,-811,363,-789,361,-789,366,-807,368,-816,367,-820,364,-849,339],[8,-557,526,-556,569,-578,570,-578,513,-575,511,-553,509,-553,526],[8,1006,534,982,515,984,512,978,507,988,497,995,499,1018,519],[8,1053,473,1034,496,1040,502,1025,519,1001,499,1036,458],[62,-310,501,-301,503,-300,501,-295,501,-295,508,-297,508,-295,510,-296,526,-293,526,-294,552,-332,554,-340,555,-340,557,-350,558,-350,554,-348,554,-350,543,-341,543,-341,546,-328,545,-328,543,-320,544,-318,542,-314,542,-314,543,-305,543,-305,541,-307,541,-307,534,-305,534,-307,532,-306,517,-308,509,-309,509],[62,-375,558,-384,556,-384,559,-389,559,-390,551,-388,551,-389,549,-388,534,-391,534,-390,508,-352,506,-344,506,-344,503,-334,503,-334,506,-336,506,-334,517,-343,518,-343,514,-356,515,-356,517,-364,516,-366,518,-379,517,-379,519,-377,519,-377,526,-379,526,-377,528,-378,542,-377,542,-376,551,-375,551],[8,-322,580,-314,582,-312,580,-308,580,-310,594,-310,599,-308,599,-308,613,-324,613,-324,615,-332,614,-332,615,-351,615,-351,617,-357,615,-360,615,-360,617,-365,617,-365,615,-370,615,-370,617,-382,615,-382,606,-384,606,-383,596,-386,592,-386,584,-381,584,-379,586,-376,586,-375,583,-370,583,-370,591,-372,591,-373,596,-371,605,-356,604,-356,606,-354,606,-354,603,-346,605,-346,603,-340,603,-340,605,-335,605,-335,603,-319,604,-319,601,-321,601,-319,594,-321,594,-322,590],[8,-574,235,-562,230,-542,275,-554,280],[8,-903,215,-895,209,-885,220,-878,214,-867,226,-861,221,-840,245,-848,252,-850,249,-856,254,-864,245,-869,250,-880,238,-882,240],[102.3,2374,387,2394,379,2406,407,2385,414],[9.3,835,399,824,408,804,384,815,375],[9.3,650,196,635,178,636,175,643,169,646,169,661,187,660,190,653,195],[8,1434,-19,1408,-28,1427,-80,1430,-81,1454,-73],[8,1509,12,1481,1,1501,-57,1530,-46],[8,890,-327,890,-307,885,-308,885,-296,868,-296,868,-327],[8,473,542,477,572,455,574,451,544],[8,-121.5,117.8,-112.9,138,-178,166,-187,146],[8,-115,133,-68.3,112.8,-74.8,97.8,-63.9,93,-49.7,125.6,-107.4,150],[8,-115,133,-121.5,117.8,-74.8,97.8,-68.3,112.8],[8,-544,393,-557,413,-537,424,-546,431,-570,415,-544,374,-533,388,-538,397],[9,37.3,-36.2,53.1,-1.1,108,-25.5,92.2,-60.6]],terra:[3488.6,2038.5,3506.4,2039.6,3554.2,2055.4,3556.1,2050.7,3608.8,2069.9,3712.6,2127.8,3734.8,2151.8,3739.5,2167.8,3734,2190.8,3717.7,2217.3,3713.4,2218.9,3702.9,2244.9,3622.5,2379.7,3614.1,2396.2,3617.8,2401.3,3625.4,2400.7,3635.7,2388.8,3762.2,2194.5,3777.6,2181.8,3789.5,2183.5,3837.7,2203.8,3872.8,2226.8,4014,2296,4052.5,2320.4,4076.1,2343.6,4094.1,2353.9,4113.6,2357.2,4127.5,2354.3,4159.3,2335.8,4190.5,2308,4194.2,2296.5,4196.9,2238.3,4193.6,2221.4,4186.8,2212,4184.8,2154.7,4177.4,2141.6,4174.8,2124.5,4173.2,2080,4175.8,2039.6,4193.2,1983.9,4240.2,1894.6,4245.9,1866.2,4246.4,1846.1,4206,1069.4,4198.9,1025.4,4179.5,988.6,4159.5,965.7,4106.6,930.5,4083.9,924.2,4067.5,923.9,4058.6,931.4,4007.3,934.7,4004.2,932.7,3947.4,938.3,3937,936.5,3913.3,940.4,3902.5,940.6,3899.9,936.4,3885.6,934.3,3823.3,937.2,3792.7,941.5,3788.8,945.4,3778.8,943,3778.1,952.2,3762,953,3761.5,944.5,3756.7,942,3644.4,943.9,3625.1,947.4,3619.6,943.9,3609.1,944,3535.5,956.4,3448.6,961.1,3446.8,966.3,3431.7,958.2,3413.9,960.9,3375.9,932.7,3386.5,920,3381.8,917.2,3371.5,930.2,3209.1,811,3198.8,775.3,3153.5,772.3,3132.2,740.2,3139.4,729.6,3121.2,707.1,3110,715.8,3092.3,694.6,3100.1,687.1,3087.7,673,3073.4,684.4,3051.8,658.8,3066.9,644.9,3063.5,641.2,3048.5,654.8,3005,606.9,3001,609.9,3002.5,614.7,3009.5,617.8,3037.8,653.6,2988,684.9,2985.4,684,2936.9,604.2,2975.1,581.2,2991,600.8,2996.3,598.9,2996.6,595.5,2980.1,575.9,2981.2,566.2,2984.9,563.7,3026.9,567.7,3036.8,534.5,3029.1,532.2,3020.1,556.9,2997.9,554.9,2996,552,3003.4,526.2,2995.6,524.1,2986.4,551.6,2960.6,551.6,2760.3,275.2,2747,285,2917.6,521.1,2914.1,527.1,2888.2,542.1,2838.7,465.9,2804.6,487.4,2793.1,474.5,2708.9,337.4,2731.1,318.5,2721.4,305,2691.7,314.6,2678.6,298.2,2674,266.9,2678.2,265.8,2662.6,158.9,2598.4,-20,2590.1,-28,2546.4,-28.2,2546.9,-20.3,2534.4,-19.7,2493.4,-25.2,2471.9,-37.6,2384.7,-28.6,2383.5,-34.7,2361.2,-31.2,2356.3,-33.6,2480.6,-369.4,2478,-374.3,2407.8,-400,2402,-397,2287.7,-90.7,2281.3,-80.8,2262.6,-64.5,2233.6,-53.3,2216.5,-52.4,2175.9,-61.5,1212.7,-415.2,1167.2,-421.8,721.5,-432.6,690.6,-430.2,659.1,-421,-684,173.2,-736.4,193.8,-764.3,199.1,-803.9,200.3,-846.1,190.6,-852.6,187,-1384.6,-1014.7,-1375.9,-1060.7,-1364.6,-1077.6,-1147.7,-1324.8],piers:[[2534.4,-19.7,2546.9,-20.3,2545.6,-38.4,2551.4,-38.7,2551.4,-43.7,2511.7,-42,2511.9,-35.4,2533.6,-37.1,2534.4,-19.7],[2917.6,521.1,2933.4,514,2760.3,275.2,2747,285,2917.6,521.1]],espelhos:[[2329.6,-148.8,2319.4,-152.7,2292,-84.5,2309.1,-87.9,2315.3,-89,2319.4,-106,2329.6,-148.8],[2366.2,-279.5,2409.7,-396.2,2459.7,-377.8,2416.1,-261.1,2409.7,-264.1,2411.3,-269.4,2438.1,-355.4,2430.3,-365.5,2418.4,-362.4,2390.1,-297.8,2382.5,-280.5,2379.7,-274.3,2366.2,-279.5],[2365,-134.7,2345,-97.4,2334.9,-78.6,2336.8,-76.2,2342.7,-64.4,2370.1,-132.7,2365,-134.7],[2321.5,-159.2,2331.2,-155.4,2335.6,-173.7,2361.4,-232.6,2370.1,-252.4,2372.1,-256.8,2374.1,-261.5,2360.5,-267.1,2321.5,-159.2],[2369.1,-142.3,2374.2,-139.8,2380.7,-152.7,2377.7,-153.8,2386.1,-177.2,2411.2,-247.5,2405.5,-250.1,2404.1,-245.6,2396.5,-220.4,2387,-189.1,2379.6,-164.8,2377.6,-158.1,2369.1,-142.3]],ilhas:[[-684,-666.6,-726.7,-545.9,-729.5,-513.2,-721.7,-481.1,-704.3,-448.5,-690.3,-440,-673.1,-440.3,-661.1,-452.4,-642.3,-500.8,-660.2,-632.6,-652.1,-680.7,-639.8,-692.7,-621.7,-686.7,-502.9,-747.6,-513.3,-766,-508.7,-792.1,-522.8,-856.8,-557.2,-939.8,-591.7,-986.5,-586.5,-1012.1,-598.6,-1002.2,-605.1,-1007.1,-602.6,-1025.5,-613.5,-1023.3,-616.6,-1011.5,-656.6,-1029.4,-678.3,-1026.5,-702.9,-1035.1,-747.2,-1007.2,-775.6,-998.7,-793,-975,-797.7,-956.1,-835.3,-916,-845.6,-883.9,-897.8,-827.3,-904.6,-796.4,-897.3,-776.3,-868.3,-758.8,-798.4,-768.4,-781.9,-793.3,-784.2,-812.8,-791,-822.1,-815.4,-817,-834.1,-826.3,-844.1,-839.6,-844.5,-861.7,-827.8,-872.5,-818.6,-897.4,-802.5,-900.1,-771.7,-893.1,-760.3,-880.6,-746.7,-847,-716,-827.4,-709.6,-814.9,-714.8,-804.7,-689.1,-781,-678.2,-759.5,-673.8,-739.3,-684,-666.6],[2750.8,3.4,2764.1,33.1,2761.9,40.1,2829.6,135.1,2829.4,146.9,2817.3,156.8,2833.2,174.8,3575.3,430.6,3671.6,149.8,3667.2,146.4,3651.5,188.3,3578.3,404.5,3551.8,415.4,3201.5,293.6,3215.7,255,3167.6,236.9,3180.1,201.5,3245.4,221.7,3529.4,172,3610.2,-47.1,2853.3,-303.6,2773.3,-79.2,2759.9,-81,2755.3,-76,2748.2,-54.3,2740.9,-57.4,2732.5,-34,2750.8,3.4]],vias:[[18,-885,251,-908,219,-935,188,-959,159,-978,138,-993,119,-1003,103,-1010,88,-1024,60,-1064,-32,-1170,-276,-1187,-315,-1200,-346,-1226,-405],[18,-797,703,-793,763,-789,810,-785,882],[13,2392,576,2387,584,2382,589,2377,592,2372,594,2251,636,2246,638,2232,643,2191,656,2184,659,2156,668],[10,2392,576,2384,575,2376,575,2372,575,2366,577,2294,600],[10,626,1090,610,1079,596,1072,578,1068,562,1068,546,1071,523,1078,479,1093],[10,-747,520,-748,502,-750,483,-750,480],[13,483,1147,471,1111,443,1028,414,945,380,849,375,835,369,824,362,812,351,796,337,778,324,761,318,752,314,744],[13,231,595,232,598,235,602,255,636,261,646,269,663,303,740,311,755,315,762,321,770,326,776],[10,61,430,60,432,59,434,57,436,54,438,35,448,30,450,10,460,4,464,-5,469,-35,485,-53,490,-79,495,-94,497,-101,497,-120,498,-141,498,-150,497,-164,495,-194,491,-221,487,-226,486,-239,484,-251,483,-257,482],[8,-278,399,-272,414,-250,462,-248,466,-247,470,-247,472,-247,474,-249,477,-251,479,-257,482],[13,-8,127,-2,125,30,111,69,94,100,80,105,78,113,74,122,65,128,59,134,50,138,42,142,33,144,24],[8,-671,1333,-664,1332,-661,1329,-658,1326,-656,1320,-618,1226,-606,1204,-583,1172,-564,1142,-510,1064],[10,-257,482,-262,482,-313,485,-351,487,-404,490],[13,-586,1039,-600,1066,-613,1084,-627,1102,-641,1115,-655,1127,-681,1142,-697,1149,-718,1157],[13,2793,1162,2797,1176,2800,1183,2825,1257,2829,1269],[13,2430,1158,2437,1157],[10,979,1664,974,1652,924,1490,904,1433,873,1333,859,1286,857,1282,854,1271],[10,820,1170,841,1163,848,1161,861,1157,958,1122,980,1114,982,1114,999,1108],[8,682,178,672,165,661,150,660,148,654,142],[13,2197,1204,2201,1215,2205,1226,2211,1241,2219,1264],[13,2241,142,2254,178],[13,2635,508,2626,478,2611,426,2594,368,2592,361],[13,2062,145,2059,155,2056,160,2052,164,2048,167,2043,171,2038,174,2032,176,2027,178,2024,178,2020,179,2015,179,2008,179,1968,178,1928,178,1913,178,1902,177,1896,177,1880,177],[13,-1147,1208,-1183,1211],[8,336,191,335,192,322,206,290,241,280,252,273,259,267,266,262,272,258,280],[8,1221,-102,1150,-90,1146,-89,1060,-76],[8,1415,131,1403,132,1353,142,1336,144,1312,147,1294,147,1276,145,1265,143,1258,141,1237,133,1225,128,1215,123],[8,-818,619,-819,622,-820,625,-822,628,-824,629,-825,631,-827,632,-829,634,-831,635,-840,640],[13,144,24,148,6,151,-6,156,-16,161,-25,167,-30,175,-36,184,-40,201,-48,204,-49,255,-72,265,-77,271,-79,276,-80,286,-81,305,-83,318,-85,328,-86,334,-86,341,-86,346,-87,353,-88,362,-91],[13,140,432,131,419],[18,-1050,48,-1191,-267,-1336,-594],[18,-780,375,-791,357,-801,346,-811,336,-884,264,-953,198,-967,184,-978,171,-991,155,-1002,140,-1011,126,-1016,117,-1022,107,-1029,93,-1039,72,-1050,48],[18,-718,1291,-723,1191,-726,1153,-728,1117],[10,714,1148,680,1159,596,1188],[8,1233,905,1232,894,1231,887,1228,879,1227,875,1225,866,1223,862,1220,855,1217,846,1214,840,1212,836],[13,2346,441,2348,448,2351,456],[13,1559,439,1562,442,1566,447,1599,476,1772,626],[8,1410,543,1496,485,1516,470,1543,451,1547,448,1554,443,1559,439],[10,-404,490,-406,489,-407,487,-409,485,-410,482,-411,480,-411,477,-412,472,-412,470,-412,467,-412,465,-412,463,-410,459,-408,456],[10,32,261,48,254],[10,-698,1336,-701,1290,-707,1193,-708,1190],[13,-334,272,-328,269,-320,265,-191,208,-170,198,-43,143,-38,140,-24,134],[13,2106,148,2130,138,2132,137,2140,133,2146,131,2163,122,2169,120,2175,120,2180,121,2210,133,2216,135,2227,139,2241,142],[13,2270,223,2273,234,2294,293,2296,298,2299,307,2324,379,2337,415],[13,1624,-21,1676,-1,1718,14,1772,35,1786,40,1809,49,1826,56,1903,86,1913,91,2051,140,2062,145],[8,2106,148,2107,143,2108,137,2110,131,2122,99,2130,78,2148,34,2148,32,2147,30,2145,28],[13,1880,177,1868,177],[8,2094,542,2099,531,2101,527,2102,525,2103,522],[13,1879,766,1656,844,1650,846,1483,904,1462,911,1459,912,1453,914],[10,1774,783,1714,804,1650,826,1644,828,1598,844,1581,850,1565,856,1510,875,1486,883],[10,983,1058,976,1061,837,1109,830,1112,793,1123,774,1129],[13,2428,600,2435,599,2491,590,2509,588,2527,581,2562,569],[10,854,1271,844,1238,827,1190,825,1184,820,1170],[10,811,1155,801,1140],[13,811,1155,842,1144,920,1116,1004,1086,1011,1084,1163,1031,1189,1022],[10,-806,799,-799,885,-799,893,-796,954,-794,977,-787,1093],[10,2896,1246,2870,1254,2851,1261,2843,1264,2829,1269],[8,1212,836,1208,829,1193,796,1192,794],[8,1164,752,1152,738,1150,735,1146,731],[10,-738,675,-747,527,-747,520],[10,-715,1058,-717,1021],[18,-728,1117,-731,1060],[10,353,1273,169,1337,163,1339,146,1345],[18,-747,806,-748,777],[10,465,1234,371,1266,365,1269,353,1273],[10,-713,1084,-715,1058],[10,-717,1021,-718,998],[13,-604,445,-610,454],[10,-563,1055,-560,1036,-559,1017],[8,424,480,423,482,421,484,417,489,414,492,409,498],[8,409,498,403,504,400,506,396,510,390,514,384,518,376,522,370,525,366,527,361,529,358,529,354,530,348,531,343,531,337,531],[8,2140,1310,2136,1303,2129,1283,2128,1279],[13,1830,669,1834,670,1840,671,1852,673,1866,681,1878,693,1879,696,1883,705,1891,723,1893,727,1897,740],[13,598,1202,456,1252,376,1279,370,1281,204,1339,181,1348],[13,610,1236,697,1204],[13,801,1140,714,1164,674,1176,598,1202],[13,2864,899,2862,894,2842,866,2824,842,2821,837,2817,832,2812,826,2810,822,2808,820,2796,804],[13,2637,515,2635,508],[8,-1e3,727,-898,683,-841,658,-835,655],[13,2543,1009,2565,1071,2567,1076,2572,1091],[10,1176,1011,1170,1006,1167,1004,1162,1001,1159,1e3,1153,1e3],[13,1176,1011,1013,1068,1006,1070,886,1112],[13,2464,1155,2476,1157,2480,1158,2576,1160,2582,1160],[20,-720,1767,-717,1750,-717,1738,-718,1725,-720,1703,-724,1687,-729,1668,-737,1646,-747,1626,-756,1611,-772,1593,-791,1575,-817,1555,-873,1517,-895,1500,-911,1484,-928,1465,-947,1437,-963,1411,-981,1378,-994,1348,-1015,1281,-1033,1237,-1039,1224,-1047,1208],[20,-1186,1065,-1163,1096,-948,1453,-931,1476,-915,1493,-892,1514,-864,1534,-824,1562,-798,1581,-780,1598,-764,1616,-755,1631,-746,1649,-738,1670,-733,1685,-729,1705,-728,1721,-728,1726,-728,1738,-729,1751,-731,1763],[8,-1442,90,-1401,156,-1382,186,-1375,197,-1356,228,-1348,240,-1330,268,-1262,379,-1255,390,-1252,393,-1249,396,-1245,398,-1242,398,-1237,398,-1232,398],[13,-913,1182,-992,1192,-1024,1195,-1061,1198,-1078,1200],[8,355,160,358,163,360,164,364,166,375,168,377,169,428,181,522,203],[18,-809,478,-797,703],[10,2834,1285,2849,1280,2887,1266,2900,1261],[18,-1278,-438,-1312,-515,-1358,-617,-1369,-640,-1380,-662,-1386,-672,-1394,-683,-1402,-693,-1412,-704,-1422,-715,-1432,-724,-1442,-732],[18,-1204,-271,-1246,-367,-1256,-389,-1267,-414,-1271,-422,-1273,-427],[8,1234,-85,1242,-92,1247,-98,1251,-105,1255,-112,1258,-118,1263,-131,1265,-136,1267,-140,1268,-142,1269,-145,1272,-148,1274,-150],[13,2635,508,2630,505,2625,502,2619,500,2612,499,2605,498,2599,498,2592,499,2584,500,2570,502,2562,504,2545,510],[13,314,744,311,738,307,730,277,655,269,639,258,619],[13,1910,771,1916,789],[13,1910,771,1931,764,1965,752,1970,750,2028,730],[13,1548,187,1537,225,1525,268,1523,280,1521,290,1521,300,1523,324,1523,328,1525,346],[13,-804,1205,-802,1205,-795,1205,-789,1207,-784,1209,-779,1212],[18,-1261,-97,-1256,-84,-1247,-63],[18,-810,305,-792,304,-784,303],[18,-810,286,-820,284,-829,283,-839,280,-847,278,-856,273,-865,267,-875,260,-885,251],[13,2151,1272,2147,1271,2144,1270,2141,1268,2138,1266,2136,1263],[10,596,1188,465,1234],[10,634,1244,750,1199,797,1179],[18,-838,351,-824,367,-797,410,-774,446,-770,453,-767,457,-764,461,-761,464,-758,467,-753,472,-748,475,-745,478,-741,480,-737,483,-731,486,-725,488,-718,490,-711,492,-705,493],[13,-636,472,-680,475,-687,475,-694,474,-699,474,-707,472,-710,471,-715,469,-718,467,-723,465,-727,462,-730,459,-732,457,-737,452,-739,448,-743,441],[13,950,-267,980,-266,1013,-266,1041,-267,1064,-267,1079,-268,1087,-269,1095,-271,1104,-274,1114,-275,1122,-274,1128,-273,1136,-271,1145,-267,1152,-261,1162,-250,1163,-248,1167,-242,1172,-232],[13,1185,-212,1200,-190,1205,-184,1212,-178,1219,-173,1226,-169,1232,-166,1247,-160,1252,-158,1264,-154,1274,-150,1405,-102,1423,-95,1427,-94,1467,-79,1502,-66],[13,1174,-264,1168,-267,1161,-271,1153,-277,1147,-281,1138,-285,1132,-287,1125,-288,1119,-289,1113,-288,1104,-287,1092,-284,1082,-282,1071,-281,1062,-281,933,-284],[13,-555,360,-557,364,-571,388,-587,415,-602,440,-604,445],[18,-705,493,-700,494,-695,494,-683,494,-678,494,-556,487],[10,1972,770,1977,768,2003,759,2020,753],[13,-611,478,-611,481,-611,485,-610,497,-610,502],[10,-747,520,-745,516,-744,513,-741,511,-738,510,-733,509,-725,509,-684,506],[10,-278,399,-272,396,-221,374,-126,331,-80,310,11,271,15,269,32,261],[13,-579,1011,-579,1019,-581,1028,-586,1039],[13,-1115,1238,-1082,1247,-1075,1249,-1068,1250,-1062,1250,-1048,1249,-1036,1248,-943,1237,-901,1233,-896,1233,-873,1229,-829,1224,-825,1224,-821,1224,-816,1224,-812,1224,-809,1225,-803,1227,-801,1228,-793,1232,-787,1235],[18,-778,1241,-775,1295,-773,1323,-771,1351],[10,-578,753,-580,715,-591,523,-591,519,-593,501],[10,2377,628,2383,626,2396,622,2400,621,2403,620,2406,619,2409,618],[18,-1247,-452,-1248,-454,-1253,-467,-1276,-518,-1316,-607,-1362,-711,-1367,-722,-1371,-730,-1376,-737],[8,-1088,290,-1212,363,-1235,377,-1255,390,-1268,398,-1312,424,-1350,447,-1373,461,-1375,462,-1381,466,-1388,471,-1394,476,-1400,480,-1408,488,-1413,494,-1416,497,-1423,506],[8,202,344,165,369,161,371,159,372,157,373,155,373,154,373,152,373,149,373,146,372,144,372,142,371,140,370,139,370,137,369,135,368],[13,121,-21,105,-14,86,-4,50,12,34,20,16,30,-19,49,-23,51,-27,54,-39,60],[8,2793,1162,2810,1167,2814,1167,2855,1167],[8,501,204,497,202,376,174,368,172,364,171,360,171,357,171,354,171],[8,487,275,472,329,464,359,462,367,461,372,458,381,452,402,440,436,429,471,427,476,424,480],[8,522,203,528,204,533,204,536,204,538,203,542,202,633,163,636,161,661,150],[13,326,776,334,786],[13,352,814,359,827,366,841,393,913,476,1149],[13,334,786,343,798,352,814],[13,258,619,189,508],[13,189,508,140,432],[8,1525,346,1492,369,1463,389,1428,413,1364,459,1357,464,1321,490,1292,511,1286,515,1177,591,1147,612,1089,652],[8,1053,610,1051,608,1012,566,991,543,972,522],[13,131,419,129,415,128,412,126,409,125,404,124,400,124,396,125,392],[10,1446,897,1428,903,1421,906,1386,918,1356,928,1284,954],[8,1215,997,1217,987,1220,977],[10,1242,1023,1250,1021,1267,1015,1276,1012,1327,993,1352,985,1432,957,1438,955,1468,945,1474,943,1478,941,1482,940,1511,930,1549,917,1602,900,1606,899,1654,880],[10,245,1378,262,1372,316,1353,371,1334,388,1328,447,1308,453,1306,465,1302,475,1299,634,1244],[18,-885,251,-928,207,-982,153,-1013,125,-1029,105,-1066,39],[8,1215,123,1200,125,1185,127,1084,141,976,156,968,157,959,158,833,173,724,186,714,186,707,185,701,184,692,182,682,178],[18,-748,777,-754,685,-757,631],[10,-404,490,-406,491,-408,493,-409,495,-410,498,-410,502,-399,764,-398,781,-399,798,-402,812,-406,822,-414,836,-540,1022],[10,-708,1190,-703,1185,-700,1182,-695,1180,-685,1176,-672,1170,-666,1168,-655,1162,-645,1157,-637,1152,-631,1146,-623,1140,-616,1134,-615,1133,-613,1130,-563,1055],[13,-582,941,-580,955,-578,987,-578,999,-579,1011],[13,-469,332,-354,280,-348,278,-334,272],[18,-1428,-410,-1386,-309,-1270,-42,-1245,-4,-1222,23,-1202,40,-1090,122,-1050,152,-1005,192,-907,281],[8,1215,123,1195,112,1174,98,1162,86,1136,58,1103,21,1100,17,1098,12,1093,2,1088,-9,1080,-26,1066,-59,1060,-76],[13,2592,361,2590,350,2588,342],[8,1624,-21,1628,-32,1629,-35,1630,-37,1644,-73,1648,-83,1650,-86],[8,661,150,671,146,681,141,690,135,706,124,716,115,720,109,726,98,738,72,742,62,744,55,745,49],[8,388,18,389,24,389,29,389,33,388,36,386,39,384,42,382,45,375,51,361,63,335,84,333,87,330,90,329,93,326,98,326,101,326,104,326,108,326,112,327,115,328,118,330,122,333,126,349,149,352,155,355,160],[18,-488,171,-391,130,-63,-16,105,-90,241,-149,263,-159,341,-194,502,-264,512,-269,585,-300,649,-328],[13,1428,-169,1330,-206,1311,-213],[13,1868,177,1851,176,1775,171,1774,171,1773,171,1731,170,1697,169,1686,169,1673,170,1569,190,1563,190,1559,190,1555,189,1548,187],[8,654,142,639,122,602,77,597,68,596,63,594,52,594,45,595,38,597,27,600,12,623,-98,645,-196,647,-205,649,-217],[8,1060,-76,1058,-78,1055,-85,1053,-90,1046,-125,1045,-128,1046,-131],[13,2708,1161,2730,1161,2772,1161,2793,1162],[8,2148,652,2138,635,2135,632,2112,591],[13,1624,-21,1582,94,1573,121,1556,166,1554,172,1548,187],[13,2392,576,2402,600],[13,2452,1155,2464,1155],[8,2437,1157,2433,1145,2408,1102,2403,1095,2403,1094,2401,1091,2400,1089,2399,1087,2398,1085,2323,958,2295,913,2288,901,2274,879,2253,841,2252,837],[10,1916,789,1940,781,1972,770],[10,2148,652,2129,659,2122,661,2086,674],[13,2340,621,2370,611,2377,609,2402,600],[13,2156,668,2139,675,2132,677,2050,706,1986,729,1981,731,1932,748,1924,750,1904,757],[8,2174,698,2165,683],[8,2156,668,2148,652],[8,2165,683,2156,668],[8,2250,827,2234,798,2211,758,2190,725,2188,720,2185,716,2174,698],[13,1897,740,1904,757],[13,1904,757,1910,771],[13,1904,757,1885,764,1879,766],[10,1897,740,1878,746,1872,748,1774,783],[13,1453,914,1452,914,1434,920,1427,923,1251,985,1243,988,1215,997],[13,1530,904,1648,863,1655,861,1688,849,1876,784,1884,780,1910,771],[13,1211,1014,1238,1005,1246,1002,1261,997,1425,940,1432,938,1466,926],[8,1211,1014,1215,997],[10,820,1170,811,1155],[10,801,1140,790,1132,782,1130,774,1129],[13,2402,600,2406,610],[18,-838,351,-825,379,-819,397,-814,420,-811,441,-809,478],[8,1593,1171,1614,1226,1615,1228,1622,1243,1624,1247,1625,1248,1626,1252,1675,1352,1678,1357,1678,1361,1678,1364,1677,1370],[8,1626,1252,1624,1258,1624,1265,1668,1354,1669,1360,1669,1363,1669,1367,1666,1372],[8,2452,1155,2451,1147,2450,1138,2417,1099,2412,1090,2410,1087,2408,1084,2408,1083,2406,1081,2331,954,2303,909,2296,896,2262,837,2258,834],[13,2643,1160,2654,1159],[13,2619,1160,2643,1160],[8,2464,1155,2467,1154,2488,1143,2562,1097,2572,1091],[10,-1589,-691,-1583,-685,-1562,-663,-1550,-646,-1538,-626,-1519,-589,-1420,-368,-1321,-134,-1288,-61,-1287,-57,-1284,-51,-1278,-41],[13,2654,1159,2708,1161],[8,2708,1172,2708,1168,2708,1161],[8,-1176,784,-1240,810,-1253,816],[13,-56,68,-52,74,-36,110,-33,115,-33,116,-30,121,-27,128,-24,134],[10,-80,310,-73,322,-66,334,-6,434,0,444,3,449,4,450,10,460],[13,32,261,40,278,57,318,58,325,58,330,57,339],[8,-510,1064,-406,913,-384,880,-369,858,-296,752,-287,739,-276,721,-273,715,-271,708,-266,693,-263,676,-246,579,-244,563,-242,543,-240,506,-240,498,-239,484],[13,-602,635,-599,693,-599,702,-593,803,-588,880,-587,898,-587,905],[18,-1080,98,-1056,121,-1043,132,-996,174,-949,218],[18,-890,273,-875,286,-869,291,-862,295,-852,299,-842,303,-833,304,-821,306,-810,305],[13,1916,789,1941,848,1942,852,1959,895,1978,944,1982,953,1995,986,1997,991,2015,1038,2018,1046,2031,1076,2038,1091,2060,1147,2062,1152,2065,1156,2067,1158,2069,1160],[10,797,1179,820,1170],[13,697,1204,785,1165,811,1155],[10,-610,502,-603,501,-600,501,-593,501],[10,-632,503,-626,503,-621,502,-610,502],[18,645,-340,590,-316,580,-311,507,-279,334,-203,175,-132,43,-74,-81,-20,-200,34,-412,127,-698,252,-716,260],[10,-750,480,-751,466,-752,454],[8,-1395,500,-1390,495,-1386,493,-1383,490,-1376,485,-1371,482,-1367,479,-1366,478,-1361,475,-1337,461,-1303,441,-1278,426,-1264,417,-1262,416,-1248,408,-1232,398,-1224,394,-1222,393,-1201,380,-1149,348,-1082,308],[10,2829,1269,2816,1273,2813,1275,2762,1292,2749,1297],[13,2829,1269,2834,1285],[8,1136,-170,1139,-172,1141,-174,1145,-180,1164,-211,1169,-219,1171,-224,1172,-232],[8,1100,17,1116,5,1169,-35],[8,1674,-146,1721,-129,1742,-121,1855,-78,1914,-57,1964,-39],[18,804,-355,746,-358,722,-358,704,-356,676,-351,658,-345,645,-340],[13,48,254,35,226,2,149,0,144,-8,127],[13,57,339,54,344,51,348,49,353,47,358,46,362,45,367,44,372,44,379,45,383,46,388,47,391,50,396,52,398,54,401,58,404,61,407],[13,91,412,100,409,107,406,112,404,115,402,120,397,125,392],[13,135,368,135,365,135,363,134,359,132,355,131,351,129,348,127,345,123,342,121,340,117,338,113,336,108,333,102,331,97,329,90,328],[13,1189,1022,1211,1014],[10,1205,1036,1242,1023],[13,1215,997,1176,1011],[10,1220,977,1153,1e3],[10,1189,1022,1176,1011],[10,1205,1036,1198,1029,1189,1022],[8,1205,1036,1207,1026,1211,1014],[8,1220,977,1226,946,1227,938,1231,920,1232,913,1233,907],[13,886,1112,843,1127,836,1129,801,1140],[10,1279,1300,1272,1288,1268,1279,1265,1267,1262,1258],[8,228,591,244,581,290,558,310,546,327,534,332,532,334,531,337,531],[10,61,407,62,411,62,416,63,421,62,425,62,428,61,430],[13,61,407,66,409,71,411,77,412,82,412,85,412,91,412],[8,2120,1244,2119,1241,2119,1239,2118,1238,2117,1237,2116,1236,2114,1235,2112,1235,2111,1236,2108,1236,2104,1238],[13,2139,1225,2178,1211,2197,1204],[13,2197,1204,2212,1200,2270,1186,2363,1168,2430,1158],[13,2224,1300,2223,1300,2213,1293,2205,1287,2198,1282,2190,1278,2151,1272],[8,1046,-131,1049,-134,1054,-136,1066,-140,1091,-150,1125,-165,1136,-170],[13,1219,-245,1203,-252,1194,-256,1182,-261,1174,-264],[18,649,-328,664,-334,682,-339,702,-344,724,-346,742,-346,799,-344],[10,-567,920,-570,877,-570,875],[13,-489,395,-491,378,-492,372,-492,368,-491,364,-490,358,-488,353,-487,350,-485,347,-483,344,-482,342,-480,339,-476,336,-473,334,-469,332],[8,-369,858,-402,838],[8,1482,940,1489,952,1491,955,1495,964,1526,1030,1545,1070,1548,1077,1568,1117,1570,1122,1573,1128,1593,1171],[13,-707,276,-685,265,-660,254,-537,201,-524,195],[13,332,-102,339,-95,342,-91,346,-87],[13,255,-146,258,-146,262,-146,266,-146,271,-145,272,-145,275,-144,278,-143,290,-135,319,-113,324,-109,327,-106,332,-102],[8,745,49,752,49,817,48,914,31,941,26,961,24,984,24,1028,25,1055,25,1075,22,1088,20,1100,17],[10,1262,1258,1254,1234,1246,1203,1222,1114,1208,1060,1206,1049,1205,1036],[18,-757,631,-771,418,-774,395,-780,375],[13,-610,454,-611,458,-611,463,-611,469,-611,474,-611,478],[8,2145,28,2131,23,2121,19,2109,14,2072,1,2030,-15,1981,-33,1964,-39],[13,332,-102,289,-97,277,-96,268,-94,262,-92,253,-88,207,-68,195,-62,192,-60,171,-50,121,-21],[8,649,-217,651,-228,652,-237],[8,1169,-35,1213,-67,1222,-73,1229,-79,1234,-85],[13,652,-237,615,-221,613,-220,542,-188,414,-130,391,-120,372,-112,360,-107,354,-105,344,-103,332,-102],[13,-587,905,-585,923],[10,-570,875,-575,802,-576,786,-578,753],[10,-480,486,-479,486,-462,479,-458,477,-453,475,-446,472,-442,470,-437,468],[13,-495,268,-497,270,-504,281,-507,285,-534,326,-536,330,-545,343],[13,362,-91,370,-94,382,-99,396,-105,421,-116,559,-177,615,-202,620,-204,649,-217],[10,2174,698,2200,690,2253,673,2258,672,2321,649],[13,2735,716,2710,676,2707,671,2705,667,2702,663,2690,641,2678,617,2670,600,2649,551,2647,546,2645,540,2637,515],[8,654,142,627,153,621,155,618,157,612,159,550,187,542,190,539,192,536,194,532,196],[8,1146,731,1140,722,1089,652],[13,-779,1212,-776,1214,-774,1215,-773,1217,-771,1220,-768,1225,-763,1245],[13,2562,569,2587,560,2604,551,2611,547,2617,543,2620,541,2624,538,2628,534,2632,528,2635,522,2637,515],[10,-756,377,-755,342],[13,574,1406,558,1360,539,1304,494,1179],[13,476,1149,485,1178],[10,-755,342,-757,327,-759,316,-759,313],[10,-759,303,-756,295],[18,-784,303,-783,303,-776,301,-765,298],[20,-1047,1208,-1057,1194,-1080,1165,-1121,1128,-1136,1111],[13,-1078,1200,-1102,1203],[10,1284,954,1248,967,1239,970,1220,977],[18,-782,284,-786,285],[13,872,-285,815,-288,785,-288,773,-286,760,-283,674,-246,660,-240,652,-237],[8,1089,652,1082,644,1057,615,1053,610],[13,2344,435,2346,441],[13,2351,456,2353,463],[13,1525,346,1527,359,1529,370,1533,385,1537,399,1544,415,1548,424],[10,-756,405,-756,377],[10,1153,1e3,1141,1004,1135,1006],[8,2004,1271,1972,1281,1965,1283,1960,1285,1936,1293],[8,2055,1337,2056,1323,2059,1277,2059,1272,2058,1266,2056,1260,2053,1254],[10,999,1108,1010,1104,1017,1102,1178,1044,1205,1036],[18,-1226,-405,-1237,-430],[18,-1171,-197,-1204,-271],[18,-1066,39,-1124,-89,-1142,-131,-1158,-167],[10,2246,618,2245,618,2240,620,2221,627,2213,629],[13,2136,1263,2129,1241,2129,1239,2129,1237,2129,1235,2130,1233,2132,1232,2135,1229,2139,1225],[13,-545,343,-548,349,-555,360],[13,2890,948,2878,926,2872,916,2870,911,2864,899],[8,2814,932,2821,927,2825,924,2844,912,2848,909,2860,902,2864,899],[13,-39,60,-56,68],[8,2749,1297,2747,1290,2710,1183,2708,1177,2708,1172],[13,76,313,71,304,58,276,56,271,48,254],[10,-1278,-41,-1247,6,-1218,35,-1158,81],[13,-8,127,-11,121,-30,80,-32,75,-36,66,-39,60],[13,-24,134,-8,127],[13,-56,68,-71,74,-105,89,-206,134,-217,139,-227,144,-345,196,-349,198,-358,202,-364,204,-476,255,-481,257,-485,259,-489,262,-492,265,-495,268],[8,743,1307,823,1281,836,1277,841,1275,854,1271],[13,494,1179,483,1147],[10,2321,649,2334,644,2346,639],[13,2165,683,2192,673,2222,663],[13,649,-217,680,-231,758,-265,768,-268,779,-271,791,-272,806,-272,821,-270,838,-269,872,-268],[10,1654,880,1662,877,1702,863,1707,862,1741,850,1818,822,1882,800,1891,798,1916,789],[13,1466,926,1469,924,1474,923,1530,904],[18,-1381,-372,-1359,-321,-1344,-290,-1328,-258,-1313,-223,-1300,-196,-1277,-142,-1271,-128,-1267,-116,-1261,-97],[18,-1273,-427,-1278,-438],[13,2104,1212,2108,1220,2110,1223,2111,1225,2112,1226,2115,1228,2119,1229,2122,1229,2124,1228,2131,1227,2139,1225],[8,2082,1245,2053,1254],[10,-559,1017,-564,949,-567,920],[10,-540,1022,-550,1038],[10,-408,456,-299,408,-297,407,-294,406,-278,399],[8,755,267,709,210,682,178],[13,131,382,133,378,134,374,135,371,135,368],[8,234,312,233,314,227,320,202,344],[13,112,414,115,416,118,418,120,420,121,422,228,591,231,595],[13,90,328,85,328,80,328,76,328,72,329,69,331,65,333,62,335,57,339],[10,-577,500,-564,499],[10,-708,1190,-708,1175],[13,-1102,1203,-1147,1208],[10,-708,1175,-713,1084],[13,-763,1245,-760,1295,-759,1319,-750,1477],[13,-1115,1238,-908,1216],[13,2254,178,2263,205,2265,209,2270,223],[8,2233,175,2232,172,2233,167,2241,142],[10,-818,619,-815,662],[18,-1225,-22,-1219,-13,-1211,-4,-1198,7,-1178,23,-1126,60,-1112,70,-1108,72,-1102,77],[13,-787,1235,-778,1241],[20,-1136,1111,-1156,1095,-1180,1070,-1204,1032,-1341,810,-1476,588,-1647,308,-1654,296],[20,-1653,300,-1476,591,-1341,813,-1186,1065],[13,-585,923,-582,941],[13,485,1178,531,1308,549,1362,566,1410],[10,453,1102,426,1111,392,1123],[10,774,1129,714,1148],[10,1135,1006,1007,1050,1e3,1052,983,1058],[8,1029,1212,1041,1259,1061,1328,1069,1357,1088,1426,1094,1448],[8,999,1108,1005,1130,1011,1149,1017,1170,1029,1212],[18,-738,947,-747,806],[13,2122,698,2133,694,2140,691,2165,683],[13,1172,-232,1185,-212],[13,-770,1125,-768,1158,-766,1193,-764,1223,-764,1228,-763,1245],[18,-783,1145,-782,1160,-782,1175],[13,2402,600,2410,599,2414,599,2428,600],[10,2137,712,2143,710,2150,707,2174,698],[13,-24,134,-16,152,5,200,23,241,25,246,32,261],[18,-779,1212,-778,1241],[8,532,196,526,200,524,201,522,203,517,204,513,204,508,204,501,204],[8,-1325,-10,-1286,-34,-1281,-39,-1278,-41],[8,2220,215,2231,181,2232,177,2233,175],[8,2091,549,2094,542],[8,2258,834,2250,827],[8,2252,837,2250,827],[8,1264,-154,1262,-148,1261,-143,1260,-138,1255,-125,1253,-121,1251,-117,1249,-115,1247,-113,1245,-111,1242,-109,1240,-107,1236,-106,1234,-105,1230,-104,1221,-102],[8,1233,907,1233,905],[18,-749,292,-745,290,-738,286],[18,-786,285,-797,286,-810,286],[18,-772,1096,-770,1125],[18,-782,1175,-780,1193,-779,1212],[10,-564,499,-552,498],[10,-563,1055,-550,1038],[10,392,1123,371,1133,359,1140,350,1149,341,1162,335,1177,332,1188,331,1201,333,1210,335,1218,351,1267,353,1273],[13,-1540,1276,-1523,1274,-1115,1238],[10,1975,713,1924,731,1916,733,1897,740],[18,-787,1093,-786,1104,-783,1145],[18,-907,281,-872,314,-849,337,-838,351],[18,-1247,-63,-1240,-48,-1236,-40,-1231,-31,-1225,-22],[18,-1102,77,-1080,98],[18,-949,218,-890,273],[18,-756,295,-749,292],[18,-765,298,-756,295],[18,-738,286,-694,263,-664,249,-488,171],[13,-762,402,-770,389,-780,375],[8,-1039,260,-1088,290],[8,-1314,860,-1300,854,-1278,845,-1246,831],[8,-1132,783,-1090,765],[8,-1096,750,-1139,768],[8,-1053,732,-1096,750],[8,-1246,831,-1229,824,-1180,803,-1137,785,-1132,783],[8,-835,655,-833,654,-831,654,-830,654,-829,655,-828,655,-826,655,-825,655,-824,656,-822,657,-820,658,-818,660,-815,662],[8,-840,640,-847,643,-904,668,-1010,714,-1053,732],[8,-402,838,-408,837,-414,836],[13,91,412,106,413,110,414,112,414],[8,346,-87,349,-82,356,-74],[8,522,203,513,211,509,214,506,218,502,222],[8,502,222,501,224,500,228,498,232,493,250,488,271,488,272,487,275],[8,356,-74,361,-67,366,-58,373,-42,376,-36,379,-28,381,-18,388,18],[8,1548,187,1542,184,1533,180,1507,166],[8,1507,166,1494,160,1486,155,1456,139,1447,135,1446,135,1436,132,1424,131,1415,131],[10,-730,800,-738,675],[10,-753,439,-754,435],[18,-1158,-167,-1165,-184],[13,1311,-213,1295,-219,1219,-245],[8,1172,-232,1174,-239,1177,-246,1179,-253,1180,-257,1182,-261],[13,2090,152,2094,152,2098,151,2106,148],[13,1548,424,1552,431,1559,439],[13,1809,657,1815,662,1828,668,1830,669],[8,1183,776,1174,765],[13,2430,681,2447,730,2449,735,2453,748],[13,2409,618,2425,667,2427,672,2430,681],[13,2492,858,2494,866,2525,954,2535,986,2536,991],[13,2470,798,2488,850,2492,858],[13,2453,748,2465,784,2466,788,2470,798],[13,2572,1091,2588,1136,2590,1140],[13,2536,991,2539,998,2542,1005,2543,1009],[13,2219,1264,2220,1269,2221,1273,2223,1284,2223,1287,2224,1300],[8,2128,1279,2125,1265,2124,1262,2120,1244],[13,-908,1216,-804,1205],[13,-1183,1211,-1391,1225],[13,466,1286,610,1236],[13,-718,1157,-729,1160,-737,1161,-746,1163,-773,1167,-820,1172,-913,1182],[13,1502,-66,1543,-51,1596,-31,1600,-30,1601,-30,1615,-24,1624,-21],[13,2353,463,2361,484,2369,509],[18,-785,882,-780,953,-778,990,-772,1096],[10,-815,662,-809,738,-806,799],[13,-738,286,-716,276,-707,276],[8,1328,603,1410,543],[8,1146,731,1320,608,1328,603],[8,1174,765,1172,762,1164,752],[13,2069,1160,2072,1163,2078,1167,2082,1169,2086,1172,2088,1174,2090,1176,2092,1179,2094,1183,2096,1187,2104,1212],[10,1480,885,1477,886,1454,894,1451,895,1446,897],[13,2474,536,2463,543,2429,560,2423,563,2404,571,2400,573,2392,576],[13,2369,509,2379,538,2382,544,2383,549,2392,576],[8,2780,955,2814,932],[8,2053,1254,2004,1271],[13,2241,656,2251,653,2322,628,2340,621],[8,2740,981,2770,961,2780,955],[13,2028,730,2122,698],[8,2156,381,2159,373,2161,369,2162,365,2184,308,2188,299,2190,292,2192,287,2211,239],[10,2061,738,2093,727,2096,726],[10,2213,629,2182,641],[13,1772,626,1774,628,1809,657],[18,-1165,-184,-1171,-197],[13,2222,663,2241,656],[8,1192,794,1187,784,1183,776],[10,2020,753,2049,742,2061,738],[10,2096,726,2137,712],[10,-593,501,-588,500,-582,500,-577,500],[13,-610,502,-609,520,-602,635],[10,-437,468,-432,466,-422,462,-408,456],[10,-684,506,-632,503],[10,-552,498,-537,497,-520,495,-512,495,-506,494,-502,493,-496,492,-492,490,-486,489,-480,486],[13,2545,510,2528,515,2490,528],[8,2112,591,2097,568,2095,565,2091,557],[8,2091,557,2090,554,2091,549],[8,2103,522,2108,506,2131,446,2156,381],[8,2211,239,2220,215],[13,2337,415,2344,435],[10,-1080,140,-1068,155,-1058,169,-1048,184,-1032,211,-1023,225,-1020,231,-1017,239,-1016,244,-1013,259],[10,-822,524,-818,619],[10,-752,454,-752,451,-753,443,-753,439],[10,-1012,323,-1010,330,-1006,337,-1001,342,-844,484,-840,487,-832,495,-828,500,-826,505,-824,509,-822,515,-822,524],[8,2699,1007,2706,1002,2716,996,2740,981],[10,2294,600,2289,602,2246,618],[10,2182,641,2175,643,2148,652],[10,2086,674,2065,681,1980,711,1975,713],[10,2346,639,2377,628],[8,2667,1028,2699,1007],[13,2490,528,2482,531,2474,536],[13,-524,195,-74,-2,-67,-5,-57,-10,96,-77,249,-144,255,-146],[10,1486,883,1480,885],[10,-1158,81,-1080,140],[10,479,1093,470,1096],[8,-1253,816,-1307,838,-1323,845],[8,-1139,768,-1144,770,-1176,784],[13,2596,1159,2604,1159,2608,1159,2613,1159,2619,1160],[18,-1237,-430,-1241,-439,-1247,-452],[8,-1090,765,-1046,747,-1031,740,-1e3,727],[8,355,160,355,163,355,167,354,170,354,171,352,174,351,176,336,191],[8,-1016,244,-1017,246,-1019,248,-1021,249,-1026,252,-1039,260],[8,-1034,292,-1031,292,-1024,292,-1015,290],[8,-1082,308,-1064,299,-1060,298,-1055,296,-1050,295,-1044,294,-1039,293,-1034,292],[10,-718,998,-730,800],[18,-731,1060,-738,947],[8,1474,923,1482,940],[13,125,392,127,390,129,385,131,382],[8,2572,1091,2579,1086,2582,1084,2590,1079,2595,1076,2619,1060,2667,1028],[8,258,280,254,287,251,292,240,306,234,312],[13,90,328,86,325,83,322,79,318,76,313],[13,-39,60,-45,46,-56,23,-62,9,-65,4,-65,1,-64,-2,-61,-6,-57,-10],[10,714,1148,702,1145,692,1141,682,1135,651,1110,628,1092,626,1090],[13,2590,1140,2596,1159],[13,2582,1160,2596,1159],[8,2868,1167,2875,1166],[8,2855,1167,2868,1167],[13,2796,804,2774,773,2744,731,2740,724,2735,716],[13,2406,610,2409,618],[8,2104,1238,2082,1245],[13,2437,1157,2452,1155],[10,-759,313,-759,303],[8,1650,-86,1656,-101,1663,-117,1674,-146],[13,2062,145,2081,151,2090,152],[18,-716,260,-749,276,-754,277,-763,280,-769,281,-782,284],[13,-743,441,-750,427,-756,415,-762,402],[18,-556,487,-547,486,-538,485,-531,484,-527,483,-524,482,-520,481,-516,480,-513,478,-510,476,-507,475,-504,472,-502,470,-500,468,-497,465,-495,463,-492,459,-490,455,-488,451,-487,447,-485,442,-484,435,-484,430,-484,424,-486,412,-489,395],[13,-610,454,-614,460,-616,462,-618,464,-621,466,-623,468,-626,469,-627,470,-630,471,-632,472,-636,472],[10,-754,435,-756,405],[10,-1013,259,-1012,264,-1013,266,-1013,278,-1015,288,-1015,290,-1015,293,-1016,296,-1016,302,-1015,306,-1015,311,-1014,316,-1012,323]],trilhos:[[2148.2,16.8,2076,-9.9],[-582.4,772.7,-584.9,725.3,-592.2,633,-599.2,510.7],[950.5,-274.8,871.6,-277.3],[871.6,-277.3,806.4,-280.3],[345.6,195.1,350.7,188.5,358.4,174.7,359.7,170.9,360.4,164.3,359,157,356.5,151.6,333.3,115.1,331.1,105.6,332.3,97.2,336.2,90,341.6,84,386.3,47.5,389.7,43.9,394.8,33.2,395.1,24.5,383.3,-27,379.4,-39.9,364.4,-75.5,360.3,-83.1,353.3,-88.5,341.9,-91.4,322.1,-92.1,310.6,-90.9],[2903.9,739.2,2827.9,786.2,2820.6,791.7,2815,799.6,2809.6,822,2803.9,830.2,2798.1,835,2760.3,856.7,2664.5,915.1,2416.7,1079.8,2404,1086.8,2395.5,1090.4,2322.9,1107.8,2097.5,1156.7,2032.7,1171.7,1969.2,1184,1929.1,1188.6,1645.4,1245.9],[984.8,779,1137.7,741.5],[412.4,483.3,549.6,711.9,562.1,730.3,589.4,765.1],[115,64.5,128.2,58.8,135.9,56.7,139.8,56.6,147.1,58.1,151.2,59.8,156.1,63.3,173.6,81.5,185.3,98.9,191.9,111,198.7,126.1],[2146.4,22.7,2172.6,33.2,2182.4,38.3,2198.2,49.3,2205,55.2,2217,68.1,2223,76.4,2232.3,92.9,2237.9,106.5,2249,138.1],[1256.4,-70.7,1372.5,-28.1],[2352.7,451.2,2357.3,456.7,2365.4,472.4],[2369,470,2357.6,449.4,2351.2,443.3],[2061.6,-8.6,2024.7,-28.9],[1530.3,-206.5,1502.9,-223.6],[394.8,-112.2,378.9,-102.6,372.4,-96.7,369.2,-92,367,-85.2,366.6,-77.6,370,-62.2],[169.2,-40.6,153.2,-29.5,145.3,-22.7,140.8,-16.6,139.3,-13.1,137.9,-5.3,138.8,2.8,147,34.9,150.2,43.4,157.8,58.8,173.6,81.5],[1502.9,-223.6,1481.8,-231,1435.1,-241.2,1320,-285,1224.2,-319.7],[169.2,-40.6,109.4,-9,48.7,18.7,34.3,26.1,-36,66.1,-52.5,74.2,-455.2,252.2],[415.2,480.6,267.6,310.8,265,306.7,263.4,303,262.4,295.2,262.7,291.1,265.3,283.7,267.9,279.5,293.1,252],[238.2,238,248.6,255.8,255.1,261.6,258.3,263.3,267,265.6,278.1,263.4,285.6,258.7,293.1,252],[345.6,195.1,367.9,171.9,371.5,169.8,377.2,167.9,381.2,167.6,390.7,168.7],[1413.4,832.5,1378.3,846.3],[1379.5,849.6,1414.2,836],[593,764.4,565.2,729.4,552.4,710.4,415.2,480.6],[311.8,368.8,336.4,389.8],[1531.6,1066.8,1517.4,1018.7],[293.1,252,345.6,195.1],[-489.7,333.5,-472,325.6],[238.2,238,247.2,262.1,255.7,294.4,259.8,306,265.7,314.9,291.4,346.1,311.8,368.8],[-514.8,313.2,-534.3,346.2],[2776.3,1640.9,2716.4,1469.1,2667.6,1325.3,2617.6,1186.2,2603.2,1142.4,2553.5,1001.8,2507.6,866.8,2417.3,610.2,2369,470],[-597.2,445,-603.3,463.7,-604.6,471.7,-602.5,511.3],[310.6,-90.9,276.7,-87.3,267.5,-85.4,259.2,-82.4,194.9,-53.5],[1546.9,1098.9,1608.4,1229.7],[1378.3,846.3,1335.2,862.7,1273.3,887.7,1263.3,889.5,1256.2,888.4,1246.7,882.2,1243.1,878.1,1240,872.8,1234.7,851.5,1227.8,832.3,1210,790.4,1194,755.8,1188.5,747.4,1181.9,741.2,1176.8,738.1,1164.9,734.2,1155.9,734.1,1149.5,735.2,1076.4,753.1,1064.1,755.7,1029.8,760.1,982.9,771.3],[1211.4,-73.3,1216,-76.4,1222.1,-78.6,1228.7,-79.2,1233.7,-78.7,1256.4,-70.7],[1372.5,-28.1,1378.9,-26.3,1385.7,-25.7,1392,-26.6,1400.5,-31.1,1404.7,-35.7,1408.2,-41.8,1427.4,-93.5],[1427.4,-93.5,1451.2,-161.1,1463.1,-202.6],[1463.1,-202.6,1465.5,-208.3,1468.9,-213.1,1475.6,-218.2,1481,-220.3,1488.4,-220.9,1494.3,-220,1586,-186.1],[1586,-186.1,1743.3,-125.8,2146.4,22.7],[2365.4,472.4,2550,1004.1,2663.3,1326.8,2685,1391.6,2841.6,1838.2],[2047.7,1175.6,2065.4,1171.3,2089.1,1163.4,2119.1,1155.2,2326,1110.4,2384.5,1096.8,2397,1093.1,2410.2,1087.2,2433.7,1073,2475.4,1049.9,2531.4,1012.4],[2531.4,1012.4,2552.3,998.3,2588.1,969.8,2613.5,952.8],[1137.7,741.5,1113,743.8],[198.7,126.1,209.4,150.2,215.4,165.8,226.1,204.5,238.2,238],[390.7,168.7,511.9,197.8,520,199.6,531.3,200.6,541.1,199.3,551,195.7,625.8,162.5],[625.8,162.5,667.8,144.3,676.5,139.7,708.8,117,713.9,111.5,720.2,102,739.3,61.1,746.1,53.1,752,48.8,762.4,46.3,816.6,44.2,828.9,43,871.8,36.8,940.3,24.7,957.5,22.5,976.9,21.8,1050.1,22.6,1075.9,19.5,1083.8,17.8,1097.8,11.9,1211.4,-73.3],[1645.4,1245.9,1635.7,1247.1,1627.9,1246,1622.2,1243.3,1617,1237.5,1613.9,1232.7,1596.5,1196.3,1582.5,1157.9,1553.5,1096.1],[1834.9,1211.2,1918.6,1194.1,1963.7,1191.5,2047.7,1175.6],[878.2,802.2,924.8,779.4,938.2,774.1,1052.2,745.9,1069.8,744.7,1093.9,747.4,1103,746.5],[2007.2,588.5,1851.4,658.7,1794.1,679.9,1685.8,723,1647,739.6,1538.8,783.2,1413.4,832.5],[1414.2,836,1617.1,755.3,1700,723.9,1833.8,670.1,2048.9,573.3,2106,546.7,2218.5,481.9,2227.1,477.8,2234.7,474.8,2323.7,446.6],[913.3,796.2,921.9,792.7,934,784.5,940.8,781.4],[-540.7,362,-533.4,354.8,-525.9,349.9,-489.7,333.5],[1379.5,849.6,1388.9,847.2,1408.2,845.6,1413.8,846.1,1419.7,847.9,1425.4,850.9,1433.3,858.8,1480.2,956.3,1546.9,1098.9],[589.4,765.1,595.5,776.3,603.6,803.5,612,825.8,615.4,832.9,622.8,841.8,633.6,849.3,641,852,686.5,863.9,694.8,865.3,700.9,865.4,713.1,863.8,749.2,850.3],[2249,138.1,2304.6,295.4,2319.4,340.4,2365.4,472.4],[963.3,776,922.5,786.1,916.7,788,902.6,794.6,797.1,828,717.5,858.7,706.8,861.4,695.3,861.9,686,860.2,642.9,849.2,633.8,845.7,628.3,842.3,621.3,835.6,615.9,826.7,611.4,815.1,599,775.1,593,764.4],[1553.5,1096.1,1501.1,984.2,1469.2,924.4,1439,861.5,1435.8,856.4,1428.8,849,1420.3,844.3,1416.1,843.1,1404.9,842.4,1389.3,843.7,1378.3,846.3],[2369,470,2355.3,433.7,2308.1,294.2,2290.3,246.7,2283.5,224.4,2252.2,137.2],[2252.2,137.2,2235.7,92.7,2227.9,77.6,2218.1,63.5,2205.5,50.5,2197.9,44.2,2189,38.2,2158.6,21.2,2148.2,16.8],[2076,-9.9,1745.5,-131.7,1597.4,-188.8,1540.9,-209.6],[1540.9,-209.6,1502.9,-223.6],[1224.2,-319.7,1210.3,-324.1,1207,-324.5,1199.6,-323.7,1194.1,-322,1185.8,-317.3,1158.5,-297.4,1142.1,-289.9,1088.2,-276.4,1065.8,-274.1],[1065.8,-274.1,950.5,-274.8],[806.4,-280.3,783.9,-280.2,776.6,-279.4,762.4,-275.9,677,-239.1,615.3,-213.9,535.7,-178.5],[535.7,-178.5,506.5,-164.7,476.3,-148.8,429.5,-127.7],[429.5,-127.7,371,-101.5,357.4,-97.6,310.6,-90.9],[194.9,-53.5,169.2,-40.6],[-455.2,252.2,-476,262.1,-488.1,271.5,-496.8,282.9,-514.8,313.2],[-602.5,511.3,-595.4,633.5,-592.4,702.2,-584.6,833.1],[-592.2,633,-597.2,607.4],[-595.4,633.5,-593.5,607.2],[-599.2,510.7,-601.2,470.7,-596.6,453,-594,446.5],[-472,325.6,-350.8,272,-236.4,220.2,-27.1,128.3,115,64.5],[311.8,368.8,408.3,477.2,412.4,483.3],[344.3,398.8,358.8,412],[600.9,793.9,611.4,815.1],[749.2,850.3,801.4,830.6,874.7,806.9,894.4,801,954.9,786.2],[1137.7,741.5,1156.1,737.5,1164.8,737.9,1171.3,739.4,1179.2,743.2,1183.8,747.1,1188.3,752.6,1193,760.9,1224.6,833.7,1231.1,852.1,1236.6,874,1240.3,880.4,1246.4,887.1,1250.8,890.1,1256.5,892.3,1262.5,892.8,1268.8,892.2,1299.9,880.7],[1299.9,880.7,1379.5,849.6],[1608.4,1229.7,1614,1239.3,1620.3,1245.5,1628.2,1249.8,1634.2,1250.7,1639.3,1250.7,1708.9,1236.8],[1708.9,1236.8,1834.9,1211.2],[2360.2,1099.1,2384.5,1096.8],[2613.5,952.8,2688.3,904,2761.8,859.7,2799.4,838.4],[2799.4,838.4,2805.1,834.5,2808.8,830.7,2812.1,825.5,2817.9,801.5,2823,794.3,2829.6,789.2,2905.8,742.1],[2322.7,443.4,2279.1,457.7,2228.7,473,2210.7,480.2,2170.7,502.5,2091.3,549.2,2007.2,588.5],[2198.6,493.3,2170.7,502.5],[-1003.9,265.8,-952.2,312.2],[-1007.1,233.6,-963,273.4],[-806.4,401.9,-826.8,400.8,-832.6,399.5,-843.3,394.5,-848.2,390.9],[-857,382.9,-895.3,347.5,-936,311.8],[-848.2,390.9,-830.9,406.1,-821.4,410.5,-810.7,412.4],[-643,484.6,-697.9,486.8,-706.3,485.9,-715,483.3,-722.7,479.9,-733.1,471.2,-737.7,465.6,-752.9,443.3,-762.1,428,-774.4,410.6,-778.6,406.8,-788.6,402.3],[2323.7,446.6,2330.6,444.8,2336.2,444.4,2342,445.3,2348.1,447.6,2352.7,451.2],[2351.2,443.3,2346.1,441.3,2335.2,440.2,2322.7,443.4],[-594,446.5,-562.2,393.4,-540.7,362],[-534.3,346.2,-565,391.9],[-915,346.6,-918.2,342.4,-931.3,317,-933.7,313.8],[-896.8,331.1,-936,311.8],[-945.5,303.6,-950.5,296.5,-958.3,279.5,-963,273.4],[-565,391.9,-597.2,445],[-597.2,445,-611.2,468.8,-616.8,475.8,-626,481.7,-636.2,484.2,-643,484.6],[-788.6,402.3,-797.1,401.4,-806.4,401.9],[954.9,786.2,984.8,779],[982.9,771.3,963.3,776],[-909.5,351.4,-863.9,391.5],[-810.7,412.4,-789,413,-780.2,415.4,-774.2,419.2,-761.8,435.6,-740.6,467.5,-736.3,472.5,-729.8,478.9,-724.5,482.5,-717.5,485.9,-708.9,488.7,-693.8,490.4,-632.5,487,-621.7,483.4,-615,478.4,-611.1,474.4,-602.3,460.4],[-602.3,460.4,-594,446.5],[-849.5,375.1,-892.3,335],[-937.5,296.2,-896.8,331.1],[-584.6,833.1,-583.5,860.6],[-577.6,860.1,-582.4,772.7],[-892.3,335,-896.8,331.1],[-915,346.6,-909.5,351.4],[-944.8,304.2,-1006.9,248.7],[-963,273.4,-937.5,296.2],[-936,311.8,-944.8,304.2],[-952.2,312.2,-915,346.6],[-806.4,401.9,-819.1,399.1,-824.6,396.5,-829.5,393,-849.5,375.1],[-863.9,391.5,-849.9,404.2,-840.9,409.6,-835.1,411.4,-830,412,-810.7,412.4],[-848.2,390.9,-857,382.9],[358.8,412,367.9,419.4]],rota:[2104.5,.6,2076,-9.9,2024.7,-28.9,1985.2,-43.6,1918.1,-68.3,1859,-89.8,1745.5,-131.7,1678.2,-157.5,1655.9,-166.4,1597.4,-188.8,1567.3,-199.8,1540.9,-209.6,1502.9,-223.6,1490.4,-228.2,1481.8,-231,1471.7,-233.4,1466.7,-234.3,1452.7,-236.9,1443.1,-239,1435.1,-241.2,1320,-285,1283.4,-298.4,1252,-309.6,1224.2,-319.7,1221.2,-320.8,1216.1,-322.5,1213.2,-323.5,1210.3,-324.1,1207,-324.5,1203.4,-324.3,1199.6,-323.7,1194.1,-322,1190.1,-320,1185.8,-317.3,1179.1,-312.6,1163.3,-300.4,1158.5,-297.4,1152.2,-294.2,1146.8,-291.7,1142.1,-289.9,1137.8,-288.6,1132.4,-287,1124.6,-285.1,1100.4,-279.1,1088.2,-276.4,1076,-274.7,1065.8,-274.1,990.8,-274.3,950.5,-274.8,871.6,-277.3,832.5,-278.7,806.4,-280.3,798.1,-280.6,791.2,-280.6,783.9,-280.2,776.6,-279.4,770.2,-278,762.4,-275.9,754,-272.7,677,-239.1,650.6,-228.4,634.5,-221.9,615.3,-213.9,599.7,-207,576.6,-197,544.2,-182.4,535.7,-178.5,521.6,-172.2,506.5,-164.7,488.1,-154.9,476.3,-148.8,464.2,-143.2,429.5,-127.7,418,-122.5,394.8,-112.2,381.2,-106,371,-101.5,363.5,-99.2,357.4,-97.6,345.3,-95.7,338.7,-94.9,310.6,-90.9,276.7,-87.3,267.5,-85.4,259.2,-82.4,219.4,-64.4,204.7,-57.8,194.9,-53.5,169.2,-40.6,135.7,-22.4,122.9,-15.7,109.4,-9,64.9,11.2,56.9,14.9,48.7,18.7,34.3,26.1,19.1,34.6,-19.6,56.8,-27.7,61.4,-36,66.1,-52.5,74.2,-68.4,81.2,-181.6,131.8,-203.5,141.2,-213.6,145.6,-224.7,150.3,-346.7,204.1,-355.5,208,-360.9,210.4,-455.2,252.2,-464.5,256.3,-470.3,259,-476,262.1,-480.9,265.4,-485.1,268.8,-488.1,271.5,-490.9,274.7,-492.9,277.3,-496.8,282.9,-500.3,288.9,-514.8,313.2],marcos:[["Parada dos Museus",0],["Parada dos Navios / Valongo",573],["Utopia AquaRio",908],["Cidade do Samba Tia Ciata",1614],["Santo Cristo",1998],["Cordeiro da Graça",2445],["Rodoviária",2832]],ponte:[-207.8,-2664.8,-99.1,-2783.2,-37,-2841.2,23.4,-2889.1,98.4,-2941.2,176.6,-2986.9,266,-3028.7,372.4,-3069.2,480.6,-3099.7,590.1,-3117.1,683.9,-3125.2,800.9,-3125.3,997.7,-3108.1,1237.5,-3084.8,1476.7,-3061.7,1712.1,-3038.1,1874.9,-3021.9,2113.6,-2998.9,2352,-2975.5,2591.3,-2952.4,2908.2,-2921.8,3147.5,-2898.6,3383.5,-2875.6,3621.5,-2852.1,3861.2,-2828.8,4100.2,-2805.4,4263.1,-2790,4547.6,-2763.8,4547.6,-2763.8,5239.7,-2695.1,5525,-2667.2,5688.2,-2651.4,5924.9,-2628.3,6163.3,-2605.2,6402.4,-2582.1,6640.4,-2559.1,7121.6,-2513.2,7464.2,-2476.9,7586.8,-2465.5,7783.3,-2446.3,7946.3,-2430.8,8100.5,-2414.1,8251.8,-2380.9,8371.1,-2339.5,8708.5,-2158.4],paradas:{Harmonia:[1136.1,-16.6],"Parada dos Museus":[2104.5,.6],"São Bento":[2322.9,338.6],Candelária:[2428.2,640.5],"Sete de Setembro":[2563.5,1029.4],"Parada dos Navios / Valongo":[1567.3,-199.8],"Utopia AquaRio":[1252,-309.6],"Cidade do Samba Tia Ciata":[576.6,-197],Equador:[-236.4,220.2],"Pereira Reis":[73.3,83.1],Tiradentes:[2012.1,1179.1],Rodoviária:[-514.8,313.2],Saara:[1546.9,1098.9],Providência:[593.1,177.1],"Cordeiro da Graça":[-181.6,131.8],Gamboa:[319.2,224.1],Colombo:[2508,1027.8],"Cristiano Ottoni / Pequena África":[1206.4,792],"Vila Olímpica":[291.4,346.1],"Santo Cristo":[219.4,-64.4],Carioca:[2646.6,1266.1],"Camerino / Rosas Negras":[1743.9,700.1],"Santa Rita / Pretos Novos":[2137.4,522.2],Central:[981,763.5],"Terminal Gentileza":[-892.3,335],"Praia Formosa":[-584.6,833.1]}}});function pl(i){let t=[],e=[],n=[],s=[],r=[],o=new Bt,a=["#e9dfcd","#dccfb9","#efe8da","#d3c4ae","#e2d4c4","#cdbfae","#d9c1a6"];for(let h of i){let u=xn(h.slice(1)),f=h[0];m4(u)<0&&u.reverse();let p=u.reduce((x,A)=>x+A[0],0)/u.length,g=u.reduce((x,A)=>x+A[1],0)/u.length,_=ii(p,g)-(ii(p,g)>0?8:0),m=ii(p,g)+f,d=$t();o.set(a[d*7|0]).multiplyScalar(.86+$t()*.16);let M=0;for(let x=0;x<u.length;x++){let A=u[x],T=u[(x+1)%u.length],R=T[0]-A[0],P=T[1]-A[1],b=Math.hypot(R,P)||1,y=t.length/3;for(let[L,k,z]of[[A,_,0],[A,m,0],[T,m,b],[T,_,b]])t.push(L[0],k,L[1]),e.push(P/b,0,-R/b),n.push(M+z,k-m+f,f>5?d+1:0),s.push(o.r,o.g,o.b);r.push(y,y+1,y+2,y,y+2,y+3),M+=b}let v=t.length/3;for(let x of u)t.push(x[0],m,x[1]),e.push(0,1,0),n.push(0,0,0),s.push(o.r*.93,o.g*.9,o.b*.87);for(let x of gn.triangulateShape(u.map(A=>new at(...A)),[]))r.push(v+x[0],v+x[2],v+x[1])}let c=new le,l=(h,u)=>new Jt(h,u);return c.setAttribute("position",l(t,3)),c.setAttribute("normal",l(e,3)),c.setAttribute("aw",l(n,3)),c.setAttribute("color",l(s,3)),c.setIndex(r),c}function g4(){let i=Ht("#ffffff",{vertexColors:!0,roughness:.9});return i.onBeforeCompile=t=>{t.uniforms.uNoite=se.uNoite,t.vertexShader=`attribute vec3 aw;varying vec3 vW;
`+t.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vW=aw;`),t.fragmentShader=`uniform float uNoite;varying vec3 vW;float hh(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
`+t.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
     vec2 q=vW.xy/vec2(3.4,3.1),fr=fract(q),aa=fwidth(q);float lod=1.-smoothstep(.25,.7,max(aa.x,aa.y));
     float jan=step(.22,fr.x)*step(fr.x,.78)*step(.3,fr.y)*step(fr.y,.8)*step(1.,vW.z);jan=mix(.28*step(1.,vW.z),jan,lod);
     float ac=step(.62,hh(floor(q)+floor(vW.z*97.)));ac=mix(.36,ac,lod);diffuseColor.rgb*=1.-jan*.42;`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
totalEmissiveRadiance+=vec3(1.,.66,.32)*jan*ac*uNoite*.95;`)},i}function l2(i,t,e){let n=[],s=[];for(let[o,a]of i){let c=(e||o)/2,l=n.length/3;a.forEach((h,u)=>{let f=a[Math.max(u-1,0)],p=a[Math.min(u+1,a.length-1)],g=p[0]-f[0],_=p[1]-f[1],m=Math.hypot(g,_)||1,d=ii(...h)+t;if(n.push(h[0]+_/m*c,d,h[1]-g/m*c,h[0]-_/m*c,d,h[1]+g/m*c),u){let M=l+u*2;s.push(M-2,M-1,M,M-1,M+1,M)}})}let r=new le;return r.setAttribute("position",new Jt(n,3)),r.setIndex(s),r.computeVertexNormals(),r}function Ks(i,t,e){let n=en([[0,4.6,0,2.5],[1.3,3.9,.7,1.8],[-1.2,4,-.8,1.9]].map(([c,l,h,u])=>new ti(u,1).translate(c,l,h))),s=new Nn(n,Ht("#ffffff",{flatShading:!0}),i.length),r=new Nn(new tn(.18,.28,3.4,5).translate(0,1.6,0),Ht("#6b4a33"),i.length),o=new ge,a=new Bt;return i.forEach((c,l)=>{o.position.set(c[0],c[2]||0,c[1]),o.rotation.y=$t()*6,o.scale.setScalar((c[3]||1)*(.75+$t()*.6)),o.updateMatrix(),s.setMatrixAt(l,o.matrix),r.setMatrixAt(l,o.matrix),s.setColorAt(l,a.setHSL(.22+$t()*.08,.32+$t()*.12,.2+$t()*.1))}),s.castShadow=!!e,s.receiveShadow=!0,t.add(s,r),s}function gl(i){let t=new It(new ln(26e3,26e3).rotateX(-Math.PI/2),Io("#1d5a70",.09,.32));t.position.set(1500,-1.6,0),i.add(t);let e=Ht("#cfc3ae",{roughness:1}),n=new It(ml([...xn(Be.terra),[-4500,-1324],[-4500,6e3],[3488,6e3]],0),e);n.receiveShadow=!0,i.add(n);for(let Y of[...Be.piers,...Be.ilhas]){let rt=new It(ml(xn(Y),.02),e);i.add(rt)}let s=[[0,xn(Be.terra)],...Be.piers.map(Y=>[0,xn(Y)])],r=[],o=[];for(let[,Y]of s)Y.forEach((rt,pt)=>{let B=r.length/3;r.push(rt[0],0,rt[1],rt[0],-3,rt[1]),pt&&o.push(B-2,B-1,B,B-1,B+1,B)});let a=new le;a.setAttribute("position",new Jt(r,3)),a.setIndex(o),a.computeVertexNormals(),i.add(new It(a,Ht("#a99c88",{side:Ve})));let c=new ln(2600,1300,90,45).rotateX(-Math.PI/2).translate(950,0,700),l=c.attributes.position;for(let Y=0;Y<l.count;Y++)l.setY(Y,ii(l.getX(Y),l.getZ(Y))-.6);c.computeVertexNormals(),i.add(new It(c,Ht("#93966f",{flatShading:!0})));let h=(Y,rt)=>(Y.polygonOffset=!0,Y.polygonOffsetFactor=-rt,Y.polygonOffsetUnits=-rt*4,Y.side=Ve,Y),u=new It(l2(Be.vias.map(Y=>[Y[0],xn(Y.slice(1))]),.08),h(Ht("#8d867b"),1));u.receiveShadow=!0,i.add(u);let f=Be.trilhos.map(Y=>[0,xn(Y)]).filter(Y=>!Y[1].some(rt=>ii(...rt)>6)),p=new It(l2(f,.14,3.4),h(Ht("#a3a57c"),2));p.receiveShadow=!0,i.add(p);for(let Y of[-.72,.72]){let rt=f.map(([,pt])=>[0,pt.map((B,Q)=>{let lt=pt[Math.max(Q-1,0)],j=pt[Math.min(Q+1,pt.length-1)],gt=Math.hypot(j[0]-lt[0],j[1]-lt[1])||1;return[B[0]+(j[1]-lt[1])/gt*Y,B[1]-(j[0]-lt[0])/gt*Y]})]);i.add(new It(l2(rt,.2,.16),h(Ht("#5d5a55",{metalness:.5,roughness:.4}),3)))}let g=[],_=[];for(let Y of Be.pred)(Math.hypot(Y[1],Y[2])<330?g:_).push(Y);let m=g4(),d=new It(pl(g),m);d.castShadow=d.receiveShadow=!0,i.add(d,new It(pl(_),m));let M=[[-820,6300,690,800],[-2600,6100,560,1300],[-5200,5600,760,1500],[-8300,5300,980,1700],[900,6700,430,1e3],[2600,6900,330,800],[4900,5950,400,300],[4300,6e3,215,330],[-700,3600,190,800],[1300,4200,150,700]],v=new ln(17500,5600,150,56).rotateX(-Math.PI/2).translate(-2400,0,5300),x=v.attributes.position;for(let Y=0;Y<x.count;Y++){let rt=x.getX(Y),pt=x.getZ(Y),B=0;for(let[Q,lt,j,gt]of M)B=Math.max(B,j*Math.exp(-((((rt-Q)**2+(pt-lt)**2)/(gt*gt))**.8)));x.setY(Y,B*(1+.1*Math.sin(rt*.011+pt*.007)+.06*Math.sin(rt*.027-pt*.019))-14)}v.computeVertexNormals(),i.add(new It(v,Ht("#5f7258",{flatShading:!0,roughness:1})));let A=new It(en([new Re(16,90,14).translate(0,45,0),new Re(84,12,10).translate(0,68,0),new ei(9,8,8).translate(0,96,0)]),Ht("#f3ede2",{emissive:"#fff2d8"}));A.position.set(-820,680,6250),i.add(A);let T=new ln(3600,9e3,24,60).rotateX(-Math.PI/2).translate(9600,0,1500),R=T.attributes.position;for(let Y=0;Y<R.count;Y++){let rt=R.getX(Y),pt=R.getZ(Y);R.setY(Y,Math.max(0,(rt-7900)/1700)*(90+110*Math.sin(pt*.0021+1)**2+50*Math.sin(pt*.006))-6)}T.computeVertexNormals(),i.add(new It(T,Ht("#6d7c66",{flatShading:!0})));let P=Y=>14+58*Math.exp(-(((Y-4300)/1500)**4)),b=xn(Be.ponte),y=[],L=[];for(let Y=1;Y<b.length;Y++){let[rt,pt]=b[Y-1],[B,Q]=b[Y],lt=Math.hypot(B-rt,Q-pt);if(lt<2)continue;let j=new Re(lt+3,6,26);j.applyMatrix4(new Kt().makeRotationFromEuler(new Ge(0,-Math.atan2(Q-pt,B-rt),Math.atan2(P(B)-P(rt),lt),"YXZ")).setPosition((rt+B)/2,(P(rt)+P(B))/2,(pt+Q)/2)),y.push(j);for(let gt=0;gt<lt;gt+=95){let Pt=rt+(B-rt)*gt/lt,Lt=pt+(Q-pt)*gt/lt;Math.abs(Pt-4300)<150||L.push(new Re(7,P(Pt)+4,18).translate(Pt,P(Pt)/2-2,Lt))}}let k=new It(en([...y,...L]),Ht("#cfc8bb",{emissive:"#ffb765"}));i.add(k);let z=f.flatMap(([,Y])=>Y.slice(1).map((rt,pt)=>[...Y[pt],...rt])).filter(Y=>Y[0]!==Y[2]||Y[1]!==Y[3]),N=(Y,rt)=>z.every(([pt,B,Q,lt])=>{let j=Q-pt,gt=lt-B,Pt=Math.max(0,Math.min(1,((Y-pt)*j+(rt-B)*gt)/(j*j+gt*gt)));return Math.hypot(Y-pt-j*Pt,rt-B-gt*Pt)>5.5}),G=[],H=[];for(let Y of Be.vias){let rt=xn(Y.slice(1));for(let pt=1;pt<rt.length;pt++){let[B,Q]=rt[pt-1],[lt,j]=rt[pt],gt=Math.hypot(lt-B,j-Q),Pt=Math.floor(gt/34+$t());for(let Lt=0;Lt<Pt;Lt++){let Yt=(Lt+.5)/Pt,tt=$t()>.5?1:-1,st=Y[0]/2+2,C=B+(lt-B)*Yt+(j-Q)/gt*st*tt,_t=Q+(j-Q)*Yt-(lt-B)/gt*st*tt;G.push(C,ii(C,_t)+8,_t),$t()<.34&&Math.hypot(C,_t)>62&&Math.hypot(C+95,_t-95)>28&&N(C,_t)&&H.push([C,_t,ii(C,_t)])}}}Ks(H,i);let it=new le;it.setAttribute("position",new Jt(G,3));let q=new as(it,new yi({color:"#ffc27a",size:9,transparent:!0,opacity:0,depthWrite:!1,blending:xi,map:Lo()}));i.add(q);let ct=new Si({color:"#f4efe6",roughness:.6}),ft=[];for(let[Y,rt,pt,B]of[[-250,-900,1,3],[700,-1250,1.6,-2.4],[1700,-900,1,2.6],[300,-1900,2.6,2]]){let Q=new It(en([new Re(34,4,9),new Re(14,6,6).translate(-5,5,0),new tn(4.5,4.5,4,3).rotateY(Math.PI/2).translate(18,0,0)].map(lt=>lt.toNonIndexed())),ct);Q.scale.setScalar(pt),Q.position.set(Y,0,rt),B<0&&(Q.rotation.y=Math.PI),Q.userData={x:Y,v:B},i.add(Q),ft.push(Q)}return{tick(Y){let rt=se.uNoite.value;q.material.opacity=Math.max(0,rt-.1)*.95,k.material.emissiveIntensity=rt*.28,A.material.emissiveIntensity=rt*.9;for(let pt of ft)pt.position.x=pt.userData.x+Y*pt.userData.v%500,pt.position.y=Math.sin(Y*.8+pt.userData.x)*.4}}}function Lo(){let i=document.createElement("canvas");i.width=i.height=64;let t=i.getContext("2d"),e=t.createRadialGradient(32,32,0,32,32,32);return e.addColorStop(0,"#fff"),e.addColorStop(.25,"rgba(255,255,255,.55)"),e.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=e,t.fillRect(0,0,64,64),new cs(i)}var ii,fl,$t,xn,m4,Ht,ml,si,h2,u2=kn(()=>{ds();a2();c2();Po();ii=(i,t)=>{let e=0;for(let[n,s,r,o]of[[590,520,95,165],[430,640,60,150],[1800,430,38,150],[-60,1130,52,190],[1e3,470,45,150]])e+=r*Math.exp(-((i-n)**2+(t-s)**2)/(o*o));return e<2.5?0:e-2.5},fl=7,$t=()=>(fl=fl*16807%2147483647)/2147483647,xn=i=>{let t=[];for(let e=0;e<i.length;e+=2)t.push([i[e],i[e+1]]);return t},m4=i=>i.reduce((t,e,n)=>{let s=i[(n+1)%i.length];return t+e[0]*s[1]-s[0]*e[1]},0)/2,Ht=(i,t={})=>new Si({color:i,roughness:.85,...t});ml=(i,t)=>{let e=new _o(new jn(i.map(n=>new at(n[0],-n[1]))));return e.rotateX(-Math.PI/2),e.translate(0,t,0),e},si=(()=>{let i=xn(Be.rota).filter((e,n,s)=>!n||Math.hypot(e[0]-s[n-1][0],e[1]-s[n-1][1])>.5),t=[0];for(let e=1;e<i.length;e++)t.push(t[e-1]+Math.hypot(i[e][0]-i[e-1][0],i[e][1]-i[e-1][1]));return{total:t.at(-1),em(e,n){e=Math.max(0,Math.min(t.at(-1)-.01,e));let s=1;for(;t[s]<e;)s++;let r=(e-t[s-1])/(t[s]-t[s-1]);return n.set(i[s-1][0]+(i[s][0]-i[s-1][0])*r,0,i[s-1][1]+(i[s][1]-i[s-1][1])*r)}}})(),h2=Be.marcos});function _4(){let i=document.createElement("canvas");i.width=1024,i.height=160;let t=i.getContext("2d");t.fillStyle="#e9b877",t.fillRect(0,0,1024,160);for(let n=0;n<4;n++){t.fillStyle="#8a4a2c",t.fillRect(0,n*40+34,1024,6);for(let s=4;s<1020;){let r=4+$t()*8,o=16+$t()*15;if($t()<.14){s+=r*2.5;continue}t.fillStyle=["#a63d2a","#3f6f86","#f3e2b8","#55703c","#dca23c","#6b3218","#c86f4a"][$t()*7|0],t.fillRect(s,n*40+34-o,r-1,o),s+=r}}t.fillStyle="#f0dfbd";for(let n=0;n<=6;n++)t.fillRect(n*170-5,0,10,160);let e=new cs(i);return e.colorSpace=ke,e.anisotropy=4,new Si({map:e,emissiveMap:e,emissive:"#fff",emissiveIntensity:.55,roughness:.6})}function _l(i){let t=new ve;t.position.set(4,0,-3),t.rotation.y=.418,i.add(t);let e=Ht("#dcc08a",{emissive:"#c98a3c"}),n=Ht("#b9853a",{emissive:"#d98a35"}),s=Ht("#c08560",{roughness:.9}),r=Ht("#33454d",{roughness:.12,metalness:.4}),o=Ht("#5b5648",{emissive:"#ffbe6b",roughness:.4}),a=Ht("#6d4c2a",{transparent:!0,opacity:.55}),c=Ht("#55703c",{flatShading:!0}),l=22,h=78/l,u=2.95,f=[],p=[],g=[],_=[],m=[],d=[],M=[],v=[],x=(N,G)=>9.4+[0,1.1,2.2,1.1][(N+(G>0?1:0))%4];for(let N of[-1,1]){for(let G=0;G<=l;G++){let H=Math.max(G<l?x(G,N):0,G?x(G-1,N):0)+.55;f.push([-39+G*h,xe/2+2.3,N*(6+H)/2,[.34,xe-4.8,H-6]])}for(let G=0;G<l;G++){let H=-39+(G+.5)*h,it=x(G,N),q=N<0?G===12:G===9;for(let ct=0;ct<19;ct++){let ft=5+ct*u;p.push([H,ft,N*(6.4+it)/2,[h,.24,it-6.4]]),g.push([H,ft+.62,N*(it-.06),[h-.36,1,.07]]),q?v.push([H,ft+1.5,N*7.25,[h-.5,2.5,.1]]):($t()<.55?m:_).push([H+($t()-.5)*.3,ft+1.35,N*7.36,[h*.66,2.25,.1]]),$t()<.62&&!(N<0&&G===6&&ct>13&&ct<17)&&d.push([H+($t()-.5)*2,ft+.95,N*(it-.5),[.5+$t()*.5,.45+$t()*.5,.42]])}}}let A=new Re(1,1,1);Ie(A,e,f,t,1),Ie(A,e,p,t,1),Ie(A,a,g,t),Ie(A,e,g.map(N=>[N[0],N[1]+.54,N[2],[N[3][0],.08,.14]]),t),Ie(A,r,_,t),Ie(A,o,m,t),Ie(A,o,v,t),Ie(new ti(1,0),c,d,t),Ie(new ti(1,1),c,[[-17.1,50.1,-11.1,[.34,.38,.3]],[-16.7,49.95,-11.2,[.26,.3,.24]]],t);let T=(N,G,H)=>{let it=new It(N,G);return it.castShadow=!!H,it.receiveShadow=!0,t.add(it),it};T(jt(77.6,xe-5,14.6,0,(xe+5)/2,0),n,1);for(let N of[-1,1])T(jt(.5,xe-4.4,6.6,N*39,xe/2+3,-5.6),e,1),T(jt(.5,xe-4.4,6.6,N*39,xe/2+3,5.6),e,1),Ie(A,o,Array.from({length:19},(G,H)=>[N*38.9,5+H*u+1.4,0,[.2,2.2,2.6]]),t);T(jt(76,5,13,0,2.5,0),Ht("#c9a267")),Ie(A,o,Array.from({length:14},(N,G)=>[-13.4+G*3.85,1.9,6.6,[3.1,3.1,.12]]),t);let R=new It(jt(22.6,3.3,.14,-26.9,1.9,6.62),_4());t.add(R),Ie(new tn(.32,.32,5,8),e,Array.from({length:12},(N,G)=>[-38+G*6.9,2.5,9.6]),t,1),Ie(A,Ht("#a63d2a"),Array.from({length:10},(N,G)=>[-36.4+G*3.85,3.7,8,[3.5,.16,2.6]]),t,1),T(jt(79,.5,22,0,xe+.1,0),e,1),T(jt(66,.1,17.5,4.5,xe+.42,0),s);let P=new It(new ln(8.6,18).rotateX(-Math.PI/2),Io("#2fa39a",1.1,.22));P.position.set(-33.6,xe+.62,0),t.add(P),T(en([jt(.4,.5,18.8,-29.1,xe+.5,0),jt(.4,.5,18.8,-38.1,xe+.5,0),jt(9,.5,.4,-33.6,xe+.5,9.2),jt(9,.5,.4,-33.6,xe+.5,-9.2)]),Ht("#4f8f83")),T(jt(40,3.2,9,15,xe+2,0),Ht("#b4663f",{emissive:"#d98a35"}),1),T(jt(46,.4,13,14,xe+3.8,0),e,1),Ie(A,o,Array.from({length:9},(N,G)=>[-2+G*4.2,xe+1.7,-4.55,[3.4,2.3,.1]]),t);let b=en([jt(.75,.14,1.5,0,.4,.25),jt(.75,.14,.8,0,.62,-.75).rotateX(0)]);Ie(b,Ht("#f2e6cf"),Array.from({length:7},(N,G)=>[-26.6,xe+.45,-7+G*2.3,[1.2,1.2,1.2],Math.PI/2]),t,1);let y=[];for(let N=-38;N<=39;N+=1.3)for(let G of[-1,1])N<-29&&G<0&&$t()<.7||y.push([N,xe+.7,G*10.4,[.8+$t()*.5,.45+$t()*.5,.6]]);Ie(new ti(1,0),c,y,t),Ie(A,Ht("#d9c49a",{transparent:!0,opacity:.35}),[[-33.6,xe+1.05,-10.6,[10,.9,.06]],[-38.9,xe+1.05,0,[.06,.9,21]]],t);let L=new It(jt(96,.16,38,2,.09,2),Ht("#ddd0b8"));L.receiveShadow=!0,t.add(L);let k=new It(jt(84,.2,8,0,.14,-14.5),Ht("#7f8f55"));k.receiveShadow=!0,t.add(k),Ks([...Array.from({length:13},(N,G)=>[-41+G*7,-15+$t()*3]),...[-40,-30,-19,-7,20,31,41].map(N=>[N,17+$t()*2]),[-45,-6],[-45,5]],t,1);let z=new Mo("#ffb765",0,60,1.6);return z.position.set(-20,4,15),t.add(z),{g:t,tick(){let N=se.uNoite.value;e.emissiveIntensity=N*.2,n.emissiveIntensity=N*.42,o.emissiveIntensity=.1+N*1.5,z.intensity=N*420}}}function xl(i){let t=new ve;i.add(t);let e=Ht("#f1efe9",{roughness:.35,metalness:.1}),n=Ht("#23303a",{roughness:.15,metalness:.4,emissive:"#ffd9a0"}),s=Ht("#4f8f83",{roughness:.5}),r=[];for(let l=0;l<7;l++){let h=new ve,u=l===0||l===6,f=new It(jt(5.9,2.9,2.6,0,1.95,0),e),p=new It(jt(5.92,1.25,2.64,0,2.25,0),n),g=new It(jt(5.94,.22,2.66,0,1.02,0),s),_=new It(jt(4,.4,1.8,0,3.6,0),Ht("#c9c5bc"));if(f.castShadow=!0,h.add(f,p,g,_),u){let m=l===0?1:-1,d=new It(new tn(1.3,1.32,2.5,16,1,!1,0,Math.PI).rotateY(m>0?0:Math.PI).translate(m*2.9,1.85,0),n);d.castShadow=!0,h.add(d)}t.add(h),r.push(h)}let o=new so(new ks({map:Lo(),color:"#fff0cc",transparent:!0,depthWrite:!1,blending:xi}));o.scale.setScalar(5),t.add(o);let a=new I,c=new I;return{g:t,s:2050,pos:new I,por(l){this.s=l,r.forEach((h,u)=>{si.em(l-u*6.25+2.6,a),si.em(l-u*6.25-2.6,c),h.position.set((a.x+c.x)/2,.15,(a.z+c.z)/2),h.rotation.y=-Math.atan2(a.z-c.z,a.x-c.x),h.visible=l-u*6.25>4&&l-u*6.25<si.total-4}),this.pos.copy(r[3].position),si.em(l+5,a),o.position.set(a.x,1.4,a.z),o.material.opacity=.15+se.uNoite.value*.7,n.emissiveIntensity=se.uNoite.value*.7}}}function vl(i){let t=new ve;t.position.set(861,0,-308.5),t.rotation.y=-.228,i.add(t);let e=40,n=47,s=Ht("#f4f1ea",{roughness:.5,emissive:"#ffe2b8"}),r=new ve;r.position.y=n,t.add(r);for(let x of[-2.4,2.4])r.add(new It(new Zs(e,.55,6,72).translate(0,0,x),s));r.add(new It(new Zs(e-4,.3,5,60),s),new It(new tn(2.6,2.6,9,16).rotateX(Math.PI/2),s));let o=[];for(let x=0;x<36;x++){let A=x/36*Math.PI*2;o.push(new tn(.13,.13,e,4).translate(0,e/2,0).rotateX(x%2?.05:-.05).rotateZ(A))}r.add(new It(en(o),s));let a=[];for(let x of[-1,1])for(let A of[-1,1]){let T=new tn(.9,1.3,n+6,8);T.applyMatrix4(new Kt().makeRotationFromEuler(new Ge(A*-.2,0,x*.42)).setPosition(x*10.5,n/2,A*9.2)),a.push(T)}a.push(jt(50,5,26,0,2.5,0));let c=new It(en(a),s);t.add(c);let l=54,h=new Nn(new fo(1.35,1.1,4,10).rotateZ(Math.PI/2),Ht("#3f6f86",{roughness:.2,metalness:.3,emissive:"#9fe0ff"}),l);t.add(h),h.frustumCulled=!1;let u=216,f=new Float32Array(u*3),p=new Float32Array(u*3);for(let x=0;x<u;x++){let A=x/u*Math.PI*2,T=x%2?e:e-4;f.set([Math.cos(A)*T,Math.sin(A)*T,x%4<2?3:-3],x*3)}let g=new le;g.setAttribute("position",new be(f,3)),g.setAttribute("color",new be(p,3));let _=new as(g,new yi({size:7,vertexColors:!0,transparent:!0,depthWrite:!1,blending:xi,map:Lo()}));r.add(_);let m=new ge,d=new Bt,M=0,v=0;return{g:t,centro:new I(861,n,-308.5),vida(){v=1},tick(x,A){v=Math.max(0,v-A/9);let T=Math.sin(Math.min(1,v*3)*Math.PI/2);M+=A*(.035+T*.5),r.rotation.z=M;for(let P=0;P<l;P++){let b=M+P/l*Math.PI*2;m.position.set(Math.cos(b)*(e+1.9),n+Math.sin(b)*(e+1.9),0),m.updateMatrix(),h.setMatrixAt(P,m.matrix)}h.instanceMatrix.needsUpdate=!0;let R=Math.max(se.uNoite.value,T);for(let P=0;P<u;P++){let b=.5+.5*Math.sin(P/u*Math.PI*8-x*(1.6+T*5));d.setHSL(T>.05?(P/u+x*.12)%1:.09+.06*b,T>.05?.75:.85,.5).multiplyScalar(R*(.35+b*.9)),p.set([d.r,d.g,d.b],P*3)}g.attributes.color.needsUpdate=!0,s.emissiveIntensity=se.uNoite.value*.35,h.material.emissiveIntensity=se.uNoite.value*.6+T*.4}}}function yl(i){let t=new ve;t.position.set(990,0,-308),t.rotation.y=.004,i.add(t);let e=Ht("#2f7fa3",{roughness:.35,emissive:"#2aa6d6"}),n=Ht("#e8eef0"),s=new It(jt(150,20,42,14,10,0),n);s.castShadow=!0,t.add(s);let r=new It(jt(26,15,40,-74,7.5,0),e);t.add(r);let o=[];for(let _ of[-1,1])for(let m=0;m<30;m++)o.push([-58+m*5,8+Math.sin(m*.55)*3.2,_*21.4,[4.6,9+Math.sin(m*.55+1)*4,.8]]);Ie(new Re(1,1,1),e,o,t);let a=110,c=en([new ei(1,10,8).scale(1.7,.8,.4),new po(.75,1.3,4).rotateZ(-Math.PI/2).scale(1,1,.25).translate(-2.1,0,0)].map(_=>_.toNonIndexed())),l=new Nn(c,Ht("#ffffff",{roughness:.3,metalness:.25,emissive:"#335a66"}),a),h=[];l.frustumCulled=!1,l.visible=!1;let u=new Bt;for(let _=0;_<a;_++)h.push([$t()*6.28,18+$t()*46,$t()*30,.35+$t()*.3,.8+$t()*1.5]),l.setColorAt(_,u.set(["#f2b544","#5fc4d8","#f08a5d","#dfeef2","#3d8fc2"][$t()*5|0]));t.add(l);let f=new ge,p=0,g=0;return{g:t,vida(){g=14},tick(_,m){g-=m,p+=((g>0?1:0)-p)*Math.min(1,m*1.4),l.visible=p>.01,e.emissiveIntensity=se.uNoite.value*.5+p*.35,l.visible&&(h.forEach(([d,M,v,x,A],T)=>{let R=d+_*x;f.position.set(Math.cos(R)*M*(.4+.6*p)*1.25,12+p*(12+v)+Math.sin(_*1.3+T)*1.6,Math.sin(R)*M*p*.8),f.rotation.set(0,-R-Math.PI/2+Math.sin(_*7+T)*.16,0),f.scale.setScalar(A*p*1.25),f.updateMatrix(),l.setMatrixAt(T,f.matrix)}),l.instanceMatrix.needsUpdate=!0)}}}function Ml(i){let t=new ve;t.position.set(2371,0,-208),t.rotation.y=Math.atan2(314.5,117.8),i.add(t);let e=Ht("#f5f3ee",{roughness:.4,side:Ve,emissive:"#ffe9c8"}),n=Ht("#3a4c55",{roughness:.1,metalness:.5,emissive:"#ffca85"}),s=300,r=40,o=[],a=[],c=_=>[4+15*Math.sin(Math.PI*Math.min(1,.12+_*.88))**.7,5+13*Math.sin(Math.PI*(.1+_*.8))**1.2,4+11*(2*_-1)**2];for(let _=0;_<=r;_++){let m=_/r,d=(m-.5)*s,[M,v,x]=c(m);for(let[A,T]of[[-1,.35],[-.55,1],[.55,1],[1,.35],[.5,0],[-.5,0]])o.push(d,x+T*v,A*M);if(_)for(let A=0;A<6;A++){let T=_*6,R=T-6+A,P=T-6+(A+1)%6,b=T+A,y=T+(A+1)%6;a.push(R,P,b,P,y,b)}}let l=new le;l.setAttribute("position",new Jt(o,3)),l.setIndex(a);let h=l.toNonIndexed();h.computeVertexNormals();let u=new It(h,e);t.add(u),t.add(new It(jt(170,9,20,0,4.5,0),n));let f=[];for(let _=0;_<26;_++)for(let m of[-1,1]){let d=.06+_/26*.88,[M,v,x]=c(d),A=new ve;A.position.set((d-.5)*s,x+v+.2,m*1.2);let T=new It(jt(4.6,.5,M*1.5,0,0,m*M*.75),e);A.add(T),t.add(A),f.push([A,m,_])}let p=0,g=0;return{g:t,vida(){g=11},tick(_,m){g-=m,p+=((g>0?1:0)-p)*Math.min(1,m*1.5);for(let[d,M,v]of f)d.rotation.x=-M*(.42+p*(.5+.35*Math.sin(_*2-v*.35))+.03*Math.sin(_*.6-v*.2));e.emissiveIntensity=se.uNoite.value*.35,n.emissiveIntensity=.1+se.uNoite.value}}}function Sl(i,t){let e=_=>{for(let m=2;m<t.length;m+=2){let[d,M,v,x]=[t[m-2],t[m-1],t[m],t[m+1]];if((d-_)*(v-_)<=0&&d!==v&&Math.max(M,x)<260&&_>-800&&_<1700)return M+(x-M)*(_-d)/(v-d)}return-300},n=Ht("#8fd0a4",{transparent:!0,opacity:.82,emissive:"#4fae78",emissiveIntensity:.25}),s=Ht("#f3e2b8",{transparent:!0,opacity:.9,emissive:"#dcb46c",emissiveIntensity:.3}),r=Ht("#a8dcc0",{transparent:!0,opacity:.5,emissive:"#5cc194",emissiveIntensity:.35,depthWrite:!1}),o=new Hs({color:"#f3e2b8"}),a=new ve,c=new ve;i.add(a,c);let l={parque:[],mata:[]},h=(_,m)=>{let d=new ve,M=e(_)-m-26;d.position.set(_,0,M);let v=new jn;for(let A=0;A<=28;A++){let T=A/28*Math.PI*2,R=m*(1+.16*Math.sin(T*3+_));v[A?"lineTo":"moveTo"](Math.cos(T)*R*1.35,Math.sin(T)*R)}let x=new go(v,{depth:3,bevelEnabled:!1}).rotateX(-Math.PI/2);d.add(new It(x,n)),d.add(new It(jt(7,1.4,m+34,0,1.6,(m+34)/2),s)),Ks(Array.from({length:12},()=>{let A=$t()*6.28,T=Math.sqrt($t())*m*.75;return[Math.cos(A)*T*1.3,Math.sin(A)*T,3,1.5]}),d),a.add(d),l.parque.push(d)};for(let _ of[-430,-220,0,215,400,560,1e3,1180,1360,1520,1640])h(_,34+$t()*12);let u=new ve;u.position.set(760,0,e(760)),u.add(new It(jt(26,4,330,0,1,-165),s));let f=new It(en([jt(34,20,250,38,8,-185),jt(28,16,190,38,26,-180),jt(20,8,120,38,38,-175)]),Ht("#ffffff",{transparent:!0,opacity:.9}));u.add(f),a.add(u),l.parque.push(u);for(let[_,m,d,M,v]of[[1120,-95,34,34,259],[1185,-120,30,36,215],[1262,-80,34,30,240],[1310,-20,40,28,180],[1075,-25,30,30,170],[1250,60,46,26,120]]){let x=new ve;x.position.set(_,0,m);let A=jt(d,v,M,0,v/2,0);x.add(new It(A,r)),x.add(new ao(new mo(A),o));for(let T=30;T<v;T+=34)x.add(new It(jt(d+5,2.4,M+5,0,T,0),n));c.add(x),l.mata.push(x)}let p=new ve;Ks(Array.from({length:150},()=>[1190+($t()-.5)*300,-45+($t()-.5)*210,0,1.7]),p),c.add(p),l.mata.push(p);let g={parque:0,mata:0};return{tick(_,m){for(let d in g){g[d]=Ti.clamp(g[d]+(m===d?_/2.6:-_/.9),0,1);let M=d==="mata"?c:a;M.visible=g[d]>0,M.visible&&l[d].forEach((v,x)=>{let A=l[d].length,T=Ti.clamp(g[d]*1.8-x/A*.8,.001,1),R=1-(1-T)**3;d==="mata"?v.scale.set(1,R,1):v.scale.setScalar(R)})}}}}var jt,Ie,xe,bl=kn(()=>{ds();a2();Po();u2();jt=(i,t,e,n=0,s=0,r=0)=>new Re(i,t,e).translate(n,s,r),Ie=(i,t,e,n,s)=>{let r=new Nn(i,t,e.length),o=new ge;return e.forEach((a,c)=>{o.position.set(a[0],a[1],a[2]),o.rotation.set(0,a[4]||0,0);let l=a[3]||[1,1,1];o.scale.set(...l),o.updateMatrix(),r.setMatrixAt(c,o.matrix)}),r.castShadow=!!s,r.receiveShadow=!0,n.add(r),r},xe=5+19*2.95});var ri,ue,wl,Tl=kn(()=>{ri="assets/entorno/",ue=[{id:"amanhecer",menu:"Amanhecer na Baía",h:7.1,p:[-190,74,-235],f:[2,33,0],lim:1.2,t:"Bom dia, Erê",x:"Deslize e passe um dia no Residencial Erê, no Porto Maravilha.",marc:["cristo"],b:"Ver a fachada",fotos:[["fachada.webp","Fachada com projeto de Isay Weinfeld"],["rooftop.webp","Rooftop com a Baía ao fundo"]]},{id:"vlt",menu:"VLT na frente",h:8.2,p:[-98,46,132],f:[7,22,13],lim:.45,t:"O VLT passa na sua frente",x:"Os trilhos correm pela Av. Oscar Niemeyer, a rua do prédio. Embarque na Praça Mauá e venha para casa.",toque:"vlt",ac:"Fazer o trajeto do VLT",b:"Ver o VLT",fotos:[[ri+"vlt.webp","VLT Carioca","vlt"]]},{id:"museu",menu:"Museu do Amanhã",h:10,p:[2650,58,-505],f:[2378,17,-225],lim:.9,t:"Museu do Amanhã no caminho",x:"A cerca de 2,4 km do Erê, na Praça Mauá. Toque no museu e veja as asas se moverem.",toque:"museu",ac:"Mover as asas",b:"Ver fotos",fotos:[[ri+"museu.webp","Museu do Amanhã","museu"],[ri+"maua.webp","Praça Mauá","maua"],[ri+"kobra.webp","Mural Etnias, de Eduardo Kobra","kobra"]]},{id:"aquario",menu:"AquaRio",h:12.5,p:[1165,74,-545],f:[985,27,-306],lim:.7,t:"Domingo com as crianças no AquaRio",x:"Fica a cerca de 1 km do prédio. Toque nele e solte os peixes.",toque:"aquario",ac:"Soltar os peixes",b:"Ver fotos",fotos:[[ri+"aquario.webp","Peixes do AquaRio","aquario"],[ri+"roda.webp","AquaRio e roda gigante","roda"]]},{id:"roda",menu:"Roda gigante",h:14.5,p:[742,38,-440],f:[861,42,-308],lim:.8,t:"A roda gigante é sua vizinha",x:"Ela fica a uns 900 metros do Erê. Toque para girar.",toque:"roda",ac:"Girar a roda",b:"Ver foto",fotos:[[ri+"roda.webp","Roda gigante e AquaRio","roda"]]},{id:"parque",menu:"Futuro: Parque do Porto",h:15,p:[-430,135,-350],f:[480,0,-405],lim:.5,st:"Projeto anunciado, obra sem data",t:"Vem aí: Parque do Porto",x:"A Prefeitura quer trazer praças flutuantes, ciclovia e um novo píer de cruzeiros para a orla.",futuro:"parque",b:"Ver o projeto",fotos:[["parque-do-porto.mp4","Como o Parque do Porto pode ficar",null,"Simulação do projeto, divulgada pela Prefeitura do Rio em 2024. Pode mudar.","largo"]],fonte:["Prefeitura do Rio","https://x.com/Prefeitura_Rio/status/1995926794797809851"]},{id:"mata",menu:"Futuro: Mata Maravilha",h:15.3,p:[640,250,-640],f:[1180,95,-60],lim:.7,st:"Lei sancionada em 23/12/2026",t:"Vem aí: Mata Maravilha",x:"O Moinho Fluminense será restaurado, e a área pode ganhar parques, hotéis e torres de até 259 metros.",futuro:"mata",fonte:["Agenda do Poder","https://agendadopoder.com.br/mata-maravilha-rio-libera-predios-de-ate-259-m-na-zona-portuaria/"]},{id:"biblioteca",menu:"Biblioteca Erê",h:15.7,loc:1,p:[-35.5,3,16.5],f:[-17,3.6,6],lim:.4,t:"No térreo, a Biblioteca Erê",x:"O prédio leva o nome dela. A biblioteca nasceu na Gamboa, na Pequena África, e ganha sede nova aqui.",b:"Entrar na biblioteca",fotos:[["biblioteca.webp","Biblioteca Erê"],["biblioteca-fora.webp","Frente para a rua"],[ri+"pedra.webp","Pedra do Sal, na Pequena África","pedra"]]},{id:"piscina",menu:"Piscina no rooftop",h:16.75,loc:1,p:[-41.5,71,19],f:[-29.5,60.5,-12],lim:.6,t:"Fim de tarde na piscina",x:"Você sobe para o rooftop e encontra a Baía, a Ponte e o deck. Sport bar e churrasqueira ficam ao lado.",b:"Conhecer o rooftop",fotos:[["piscina.webp","Piscina e deck"],["piscina-sol.webp","Pôr do sol na piscina"],["sportbar.webp","Sport bar"],["churrasqueira.webp","Churrasqueira"],["lounge.webp","Lounge"]]},{id:"varanda",menu:"Pôr do sol na varanda",h:17.38,loc:1,p:[-14.8,50.8,-8.9],f:[-34.8,49.9,-43.5],orb:0,lim:.55,t:"O sol se despede da varanda",x:"A vista muda conforme o lado e o andar. Eu te mostro o que cada apartamento enxerga.",b:"Ver a varanda",fotos:[["varanda.webp","Varanda decorada, sugestão"]]},{id:"noite",menu:"Noite no Porto",h:19.8,p:[-205,64,128],f:[14,31,-8],lim:3.2,t:"Boa noite, vizinho",x:"Gostou do passeio? Me chama e a gente marca a sua visita ao decorado.",zap:1,b:"Ver o prédio à noite",fotos:[["aereo.mp4","Vista aérea ao entardecer"],["noite.webp","Residencial Erê à noite"]],marc:["roda"]}],wl="https://wa.me/5521994053744?text="+encodeURIComponent("Oi, Well! Fiz o passeio em 3D do Residencial Erê e quero conhecer.")});var Fn,El=kn(()=>{Fn={museu:{autor:"Mariordo (Mario Roberto Durán Ortiz)",lic:"CC BY-SA 4.0",url:"https://commons.wikimedia.org/wiki/File:Museu_do_Amanha_05_2016_Rio_2085.jpg"},roda:{autor:"Mwaldeck",lic:"Public domain",url:"https://commons.wikimedia.org/wiki/File:AquaRio_RioStar.jpg"},aquario:{autor:"Rjcastillo",lic:"CC BY-SA 4.0",url:"https://commons.wikimedia.org/wiki/File:Jurel_Gigante_A74261820241123.jpg"},maua:{autor:"Wilfredo Rodríguez (Wilfredor)",lic:"CC0",url:"https://commons.wikimedia.org/wiki/File:Pra%C3%A7a_Mau%C3%A1,_Rio_de_Janeiro,_Brazil.jpg"},pedra:{autor:"Felipe Restrepo Acosta",lic:"CC BY-SA 4.0",url:"https://commons.wikimedia.org/wiki/File:2018_Rio_de_Janeiro_-_Pedra_do_Sal.jpg"},vlt:{autor:"Alex Ferro",lic:"Public domain",url:"https://commons.wikimedia.org/wiki/File:VLT_Carioca,_Alex_Ferro.jpg"},kobra:{autor:"MVmath20",lic:"CC BY-SA 4.0",url:"https://commons.wikimedia.org/wiki/File:20170824_mural_de_eduardo_kobra_afrika_rio_de_janeiro.jpg"}}});var T4=Il(()=>{ds();Po();u2();bl();Tl();c2();El();var Me=i=>document.querySelector(i),Je=Ti.clamp,On=matchMedia("(prefers-reduced-motion: reduce)").matches,ye=(i,t,e)=>{let n=document.createElement(i);return t&&(n.className=t),e&&(n.textContent=e),n},vn=Me("#trilho"),y4=Me("#cartoes"),M4=Me("#lista");ue.forEach((i,t)=>{let e=ye("section");e.id=i.id,vn.append(e);let n=ye("article","cartao");i.st&&n.append(ye("span","selo",i.st)),n.append(ye(t?"h2":"h1","",i.t),ye("p","",i.x));let s=ye("div","acoes");if(i.zap){let a=ye("a","bt cheio","Quero conhecer");a.href=wl,a.target="_blank",a.rel="noopener",s.append(a)}if(i.ac){let a=ye("button","bt cheio",i.ac);a.onclick=()=>d2(i.toque),s.append(a)}if(i.b){let a=ye("button","bt",i.b);a.onclick=()=>b4(i),s.append(a)}if(i.fonte){let a=ye("a","bt","Fonte: "+i.fonte[0]);a.href=i.fonte[1],a.target="_blank",a.rel="noopener",s.append(a)}n.append(s),y4.append(n),i.el=n;let r=ye("button","",i.menu);r.onclick=()=>{Me("#menu").close(),fs(t)};let o=ye("li");o.append(r),M4.append(o),i.li=r});var fs=()=>{},d2=()=>{},S4=Me("#galeria");function b4(i){let t=Me("#fotos");t.replaceChildren();for(let[e,n,s,r,o]of i.fotos){let a=ye("figure",o),c,l=e.includes("/")?e:"assets/"+e;e.endsWith("mp4")?(c=ye("video"),Object.assign(c,{src:l,muted:!0,loop:!0,playsInline:!0,autoplay:!On,controls:On})):(c=ye("img"),c.src=l,c.alt=n);let h=ye("figcaption","",n);s?h.append(ye("small","",`Foto: ${Fn[s].autor}, ${Fn[s].lic}`)):h.append(ye("small","",r||"Imagem ilustrativa. Fonte: Cury")),a.append(c,h),t.append(a)}S4.showModal(),t.scrollLeft=0}for(let i of document.querySelectorAll("dialog"))i.addEventListener("click",t=>{(t.target===i||t.target.closest(".fechar"))&&i.close()}),i.addEventListener("close",()=>Me("#fotos").replaceChildren());Me("#abrir").onclick=()=>Me("#menu").showModal();Me("#creditos").onclick=()=>{Me("#menu").close(),Me("#cred").showModal()};for(let i in Fn){let t=ye("li"),e=ye("a","",Fn[i].url.split("File:")[1]?decodeURIComponent(Fn[i].url.split("File:")[1]).replace(/_/g," ").replace(/\.jpg$/i,""):i);e.href=Fn[i].url,e.target="_blank",e.rel="noopener",t.append(e,` por ${Fn[i].autor}, ${Fn[i].lic}. Reduzida.`),Me("#lc").append(t)}var $e;try{$e=new to({canvas:Me("#tela"),antialias:!0,powerPreference:"high-performance"})}catch{document.body.classList.add("sem3d","pronto")}if($e)w4();else{fs=t=>vn.children[t].scrollIntoView();let i=new IntersectionObserver(t=>t.forEach(e=>{e.isIntersecting&&ue.forEach(n=>n.el.classList.toggle("on",n.id===e.target.id))}),{threshold:.6});[...vn.children].forEach(t=>i.observe(t))}function w4(){$e.toneMapping=Y1,$e.toneMappingExposure=1.12,$e.shadowMap.enabled=!0,$e.shadowMap.type=q1;let i=new no,t=new Ue(50,1,1,16e3);t.rotation.order="YXZ",i.fog=new eo("#fff",900,11500),i.add(ul());let e=new vo("#fff","#8d7a5c",1),n=new So("#fff",1);n.castShadow=!0,n.shadow.mapSize.setScalar(innerWidth<700?1024:2048),Object.assign(n.shadow.camera,{left:-120,right:120,top:120,bottom:-120,near:10,far:700}),n.shadow.bias=-6e-4,n.shadow.normalBias=.5,i.add(e,n,n.target);let s=gl(i),r=_l(i),o=xl(i),a=vl(i),c=yl(i),l=Ml(i),h=Sl(i,Be.terra);r.g.updateMatrixWorld();let u=new I,f=(D,J)=>(u.copy(J).sub(D),[Math.atan2(-u.x,-u.z),Math.atan2(u.y,Math.hypot(u.x,u.z))]);for(let D of ue)D.P=new I(...D.p),D.F=new I(...D.f),D.loc&&(r.g.localToWorld(D.P),r.g.localToWorld(D.F)),[D.yaw,D.pit]=f(D.P,D.F),D.orb??(D.orb=1);let p=r.g.localToWorld(new I(-42,62,-62)),g=r.g.localToWorld(new I(-95,70,-70)),_={[ue.findIndex(D=>D.id==="piscina")]:p,[ue.findIndex(D=>D.id==="varanda")]:g},m=(D,J)=>D+Math.atan2(Math.sin(J-D),Math.cos(J-D)),d=(D,J,St)=>D+(J-D)*St,M=D=>D*D*D*(D*(D*6-15)+10),v={p:new I,f:new I,yaw:0,pit:0,orb:1,lim:1,near:1},x=new I,A=new I;function T(D){let J=Math.min(Math.floor(D),ue.length-2),St=ue[J],bt=ue[J+1],ht=M(Je(D-J,0,1)),Gt=St.P.distanceTo(bt.P);_[J]?A.copy(_[J]):A.copy(St.P).add(bt.P).multiplyScalar(.5).setY(Math.max(St.P.y,bt.P.y)+Gt*.16),v.p.copy(St.P).multiplyScalar((1-ht)**2).addScaledVector(A,2*ht*(1-ht)).addScaledVector(bt.P,ht*ht),v.f.lerpVectors(St.F,bt.F,ht);let zt=St.yaw,ee=m(St.yaw,bt.yaw);if(v.yaw=d(zt,ee,ht),v.pit=d(St.pit,bt.pit,ht),Gt>400){let U=Math.sin(Math.PI*ht),mt=f(v.p,(ht<.5,bt.F));v.yaw=d(v.yaw,m(v.yaw,mt[0]),U*.85),v.pit=d(v.pit,mt[1],U*.7)}v.orb=d(St.orb,bt.orb,ht),v.lim=d(St.lim,bt.lim,ht),v.h=d(St.h,bt.h,Je(D-J,0,1))}let R=0,P=0,b=0,y=0,L=0,k=null,z=0,N=0,G=0,H="",it=null;vn.addEventListener("pointerdown",D=>{D.isPrimary&&(k=[D.clientX,D.clientY],it=[D.clientX,D.clientY,performance.now()],z=0,L=0,H="",G=0)}),addEventListener("pointermove",D=>{if(!k||!D.isPrimary)return;let J=D.clientX-k[0],St=D.clientY-k[1];k=[D.clientX,D.clientY],z+=Math.abs(J)+Math.abs(St),!H&&z>8&&(H=D.pointerType!=="mouse"&&Math.abs(D.clientY-it[1])>Math.abs(D.clientX-it[0])?"y":"x"),H==="y"?B||(G=(it[1]-D.clientY)/innerHeight*.55):H&&(R-=J*.0052,L=-J*.0052,D.pointerType==="mouse"&&(P=Je(P+St*.002,-.15,.22)),N=1)}),addEventListener("pointerup",D=>{if(k&&H==="y"){let J=it[1]-D.clientY,St=Math.abs(J)/(performance.now()-it[2]);(Math.abs(J)>50||Math.abs(J)>20&&St>.35)&&(B&&Lt(),Pt(Je(Math.round(scrollY/vn.children[0].offsetHeight)+Math.sign(J),0,ue.length-1))),G=0}k&&z<=8&&D.target.closest("#trilho")&&Y(D),k=null}),addEventListener("pointercancel",()=>{k=null,G=0});let q=new bo,ct=(D,J,St)=>{let bt=new It(new Re(...St));return bt.position.set(...J),bt.visible=!1,bt.userData.k=D,bt.updateMatrixWorld(),bt},ft=[ct("roda",[861,46,-308],[92,96,60]),ct("aquario",[985,20,-308],[190,55,70]),ct("museu",[2371,20,-208],[160,60,340]),ct("vlt",[0,2,0],[50,12,50])];ft[2].rotation.y=0;function Y(D){q.setFromCamera(new at(D.clientX/innerWidth*2-1,1-D.clientY/C*2),t),ft[3].position.copy(o.pos),ft[3].updateMatrixWorld();let J=q.intersectObjects(ft)[0];J&&d2(J.object.userData.k)}let rt=0,pt=null,B=null,Q=ue[0].h,lt=-1,j={p:new I,yaw:0,pit:0},gt=()=>{j.p.copy(t.position),j.yaw=t.rotation.y,j.pit=t.rotation.x},Pt=D=>{document.documentElement.classList.add("salto"),scrollTo(0,vn.children[D].offsetTop),requestAnimationFrame(()=>document.documentElement.classList.remove("salto"))};fs=(D,J)=>{B&&Lt(),gt(),Pt(D),rt=D,R=P=b=y=L=0,pt=J||On?null:{k:0,d:Je(j.p.distanceTo(ue[D].P)/500,1.6,3.4)},(J||On)&&(Q=ue[D].h)},d2=D=>{B||(navigator.vibrate?.(12),D==="roda"&&a.vida(),D==="aquario"&&c.vida(),D==="museu"&&l.vida(),D==="vlt"&&(gt(),B={t:0,s:20},document.body.classList.add("carona")))};function Lt(){B=null,document.body.classList.remove("carona"),gt(),pt={k:0,d:2.2}}Me("#descer").onclick=()=>{B&&Lt()};let Yt={cristo:["Cristo Redentor",new I(-820,800,6250)],roda:["Roda gigante",new I(861,100,-308)]},tt={};for(let D in Yt){let J=ye("span","tag",Yt[D][0]);Me("#tags").append(J),tt[D]=J}let st=0,C=0,_t=Math.min(devicePixelRatio,(navigator.deviceMemory||8)<=4?1.5:2),ot=_t,At=matchMedia("(min-aspect-ratio:6/5)");function dt(){st=innerWidth,C=Me("#tela").clientHeight,$e.setPixelRatio(_t),$e.setSize(st,C,!1),t.aspect=st/C;let D=st/C,J=!At.matches;t.fov=Je(2*Math.atan(Math.tan(J?.245:.33)/Math.min(D,1.9))*180/Math.PI,J?44:36,68),J?t.setViewOffset(st,C,0,C*.13,st,C):t.setViewOffset(st,C,-st*(D>2.6?.08:.14),C*.02,st,C),t.updateProjectionMatrix()}let Ot=0,Tt;addEventListener("resize",()=>{clearTimeout(Tt),Tt=setTimeout(()=>{(innerWidth!==st||Me("#tela").clientHeight!==C)&&dt();let D=vn.children[0].offsetHeight;D!==Ot&&(Ot=D,Pt(Math.max(0,lt)),rt=Math.max(0,lt))},120)}),dt(),Ot=vn.children[0].offsetHeight;let E=new Bt,S=new I,V=new I,$=performance.now(),et=0,K=0,Rt=0;function xt(D){let J=Math.min((D-$)/1e3,.05),St=D-$;$=D,et+=J,se.uT.value=et;let bt=Je(scrollY/vn.children[0].offsetHeight+G,0,ue.length-1);if(B&&Math.abs(bt-1)>.4&&Lt(),On)rt=bt;else{let Ct=(bt-rt)*(1-Math.exp(-J*3.2));rt+=Je(Ct,-J*.62,J*.62),Math.abs(bt-rt)<4e-4&&(rt=bt)}B||T(rt);let ht=Math.round(rt);ht!==lt&&(lt=ht,ue.forEach((Ct,re)=>{Ct.el.classList.toggle("on",re===ht),Ct.el.inert=re!==ht,Ct.li.toggleAttribute("aria-current",re===ht)}),Et&&history.replaceState(null,"","#"+ue[ht].id),document.body.classList.toggle("comeco",ht===0),document.body.classList.toggle("fim",ht===ue.length-1));let Gt=Math.abs(bt-rt);Gt>.05&&(R*=Math.exp(-J*3),P*=Math.exp(-J*3)),!k&&Math.abs(L)>1e-4&&(R+=L*J*55,L*=Math.exp(-J*3.5)),R=Je(R,-v.lim,v.lim),b+=(R-b)*(1-Math.exp(-J*(k?18:7))),y+=(P-y)*(1-Math.exp(-J*8));let zt=On||N?0:Math.sin(et*.22)*.07*Math.min(1,v.lim);if(B){B.t+=J/21;let Ct=Je(B.t,0,1);o.por(d(150,2262,Ct<.5?2*Ct*Ct*.6+Ct*.4:1-(2*(1-Ct)*(1-Ct)*.6+(1-Ct)*.4)));let re=[...h2].reverse().find(Pe=>Pe[1]<=o.s+60)||h2[0];Me("#parada").textContent=o.s>2140?"Residencial Erê":re[0],Ct>=1&&Lt()}else o.por(1985+(et*13+165)%560);if(B){si.em(o.s-58,x),si.em(o.s+70,A),x.y=17,A.y=4;let Ct=f(x,A);v.p.copy(x);let re=B.y??Ct[0];B.y=m(re,re+Math.atan2(Math.sin(Ct[0]-re),Math.cos(Ct[0]-re))*(1-Math.exp(-J*2.4))),v.yaw=B.y,v.pit=-.12,v.orb=0,v.lim=.9,v.h=9.5,B.voo||(B.voo=1,pt={k:0,d:2.6})}let ee=b+zt,U=v.p.x,mt=v.p.y,Z=v.p.z;if(v.orb>0){let Ct=ee*v.orb,re=Math.cos(Ct),Pe=Math.sin(Ct),ps=U-v.f.x,ms=Z-v.f.z;U=v.f.x+ps*re+ms*Pe,Z=v.f.z-ps*Pe+ms*re,mt=Math.max(3,mt+y*160*v.orb)}t.position.set(U,mt,Z);let nt=v.yaw+ee,yt=v.pit-y*(v.orb>0?.55:-1);if(pt){pt.k+=J/pt.d;let Ct=M(Je(pt.k,0,1)),re=j.p.distanceTo(t.position);t.position.lerpVectors(j.p,t.position,Ct),t.position.y+=Math.sin(Math.PI*Ct)*re*.14,nt=d(j.yaw,m(j.yaw,nt),Ct),yt=d(j.pit,yt,Ct),pt.k>=1&&(pt=null)}t.rotation.set(yt,nt,0);let Mt=!B&&!pt&&Math.abs(rt-ue.findIndex(Ct=>Ct.id==="varanda"))<.45?.15:1.2;t.near!==Mt&&(t.near=Mt,t.updateProjectionMatrix()),Q+=(v.h-Q)*(1-Math.exp(-J*2.2)),o2(Q),i.fog.color.copy(se.uHor.value).lerp(se.uTop.value,.22),e.color.copy(se.uTop.value).lerp(E.set("#fff"),.55),e.groundColor.set("#a58a63").multiplyScalar(1-se.uNoite.value*.6),e.intensity=ni.geral*1.15,n.color.copy(se.uSunC.value),n.intensity=ni.forca;let kt=B?o.pos:Math.hypot(t.position.x,t.position.z)<700?S.set(4,20,0):v.f;n.target.position.copy(kt),n.position.copy(kt).addScaledVector(ni.dir,340),s.tick(et),r.tick(),a.tick(et,J),c.tick(et,J),l.tick(et,J),h.tick(On?9:J,!B&&Gt<.45?ue[ht].futuro:""),$e.render(i,t);let de=Math.floor(Q),Ee=Math.floor((Q-de)*12)*5;Me("#hora").textContent=`${String(de).padStart(2,"0")}:${String(Ee).padStart(2,"0")}`,Me("#dia").style.transform=`scaleX(${rt/(ue.length-1)})`;for(let Ct in tt){let re=!B&&!pt&&Gt<.05&&ue[ht].marc?.includes(Ct);u.copy(Yt[Ct][1]).project(t);let Pe=re&&u.z<1&&Math.abs(u.x)<.86&&u.y<.8;tt[Ct].classList.toggle("on",Pe),Pe&&(tt[Ct].style.transform=`translate(${Je((u.x+1)/2*st,66,st-66)}px,${(1-u.y)/2*C}px) translate(-50%,-100%)`)}if(K+=St,++Rt===40){let Ct=K/40;Ct>27&&_t>.9?(_t=Math.max(.9,_t-.25),dt()):Ct<14&&_t<ot&&Gt<.01&&(_t=Math.min(ot,_t+.25),dt()),K=Rt=0}window.__q=(window.__q||0)+1}let Et=!1,Wt=ue.findIndex(D=>"#"+D.id===location.hash);history.scrollRestoration="manual",o2(ue[Math.max(0,Wt)].h),T(Math.max(0,Wt)),Promise.race([Promise.all([$e.compileAsync(i,t),document.fonts.ready,new Promise(D=>setTimeout(D,1500))]),new Promise(D=>setTimeout(D,7e3))]).then(()=>{fs(Math.max(0,Wt),1),Et=!0,Wt<=0&&!On&&(t.position.set(-900,60,-1300),gt(),[j.yaw,j.pit]=f(t.position,ue[0].F),pt={k:0,d:5},Q=5.5),$=performance.now(),$e.setAnimationLoop(xt),requestAnimationFrame(()=>requestAnimationFrame(()=>document.body.classList.add("pronto")))}),addEventListener("hashchange",()=>{let D=ue.findIndex(J=>"#"+J.id===location.hash);D>=0&&D!==lt&&fs(D)}),addEventListener("keydown",D=>{if(document.querySelector("dialog[open]"))return;let J={ArrowDown:1,PageDown:1,ArrowUp:-1,PageUp:-1}[D.key];J&&(D.preventDefault(),vn.children[Je(lt+J,0,ue.length-1)].scrollIntoView({behavior:On?"auto":"smooth"})),D.key==="ArrowLeft"&&(R-=.2),D.key==="ArrowRight"&&(R+=.2)}),window.__ir=D=>fs(D),window.__ere={info:()=>({calls:$e.info.render.calls,tri:$e.info.render.triangles,x:rt,dpr:_t,h:Q,cam:t.position.toArray().map(Math.round)}),x:()=>rt}}});T4();})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
