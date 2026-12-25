import{e,a,n,o,S,i,w,h,W,Ht,G,K,N,M,T,V}from"./chunk-gw9ywdhv.js";import{Ct}from"./chunk-pqgesxrz.js";var O=new n;function P(t,r){r.clear();let s=r.matrix;for(let l=0;l<t.length;l++){let c=t[l];if(c.globalDisplayStatus<7)continue;let u=c.renderGroup??c.parentRenderGroup;if(u?.isCachedAsTexture)r.matrix=O.copyFrom(u.textureOffsetInverseTransform).append(c.worldTransform);else if(u?._parentCacheAsTextureRenderGroup)r.matrix=O.copyFrom(u._parentCacheAsTextureRenderGroup.inverseWorldTransform).append(c.groupTransform);else r.matrix=c.worldTransform;r.addBounds(c.bounds)}return r.matrix=s,r}function A(t){return typeof t.getCanvasFilterString==="function"}class E{constructor(){this.skip=!1,this.useClip=!1,this.filters=null,this.container=null,this.bounds=new S,this.cssFilterString=""}}class R{constructor(t){this._filterStack=[],this._filterStackIndex=0,this._savedStates=[],this._alphaMultiplier=1,this._warnedFilterTypes=new Set,this.renderer=t}push(t){let r=this._pushFilterFrame(),s=t.filterEffect.filters;if(r.skip=!1,r.useClip=!1,r.filters=s,r.container=t.container,r.cssFilterString="",s.every((f)=>!f.enabled)){r.skip=!0;return}let l=[],c=1;for(let f of s){if(!f.enabled)continue;if(!A(f)){this._warnUnsupportedFilter(f);continue}let d=f.getCanvasFilterString();if(d===null){this._warnUnsupportedFilter(f);continue}if(d)l.push(d)}if(l.length===0&&c===1){r.skip=!0;return}r.cssFilterString=l.join(" "),this._calculateFilterArea(t,r.bounds),r.useClip=!!t.filterEffect.filterArea;let u=this.renderer.canvasContext.activeContext,p=u.filter||"none";if(this._savedStates.push({filter:p,alphaMultiplier:this._alphaMultiplier}),r.useClip&&Number.isFinite(r.bounds.width)&&Number.isFinite(r.bounds.height)&&r.bounds.width>0&&r.bounds.height>0){let f=this.renderer.canvasContext.activeResolution||1;u.save(),u.setTransform(1,0,0,1,0,0),u.beginPath(),u.rect(r.bounds.x*f,r.bounds.y*f,r.bounds.width*f,r.bounds.height*f),u.clip()}else r.useClip=!1;if(c!==1)this._alphaMultiplier*=c;if(r.cssFilterString)u.filter=p!=="none"?`${p} ${r.cssFilterString}`:r.cssFilterString}pop(){let t=this._popFilterFrame();if(t.skip)return;let r=this._savedStates.pop();if(!r)return;let s=this.renderer.canvasContext.activeContext;if(t.useClip)s.restore();else s.filter=r.filter;this._alphaMultiplier=r.alphaMultiplier}generateFilteredTexture({texture:t,filters:r}){if(!r?.length||r.every((_)=>!_.enabled))return t;let s=[],l=1;for(let _ of r){if(!_.enabled)continue;if(!A(_)){this._warnUnsupportedFilter(_);continue}let b=_.getCanvasFilterString();if(b===null){this._warnUnsupportedFilter(_);continue}if(b)s.push(b)}if(s.length===0&&l===1)return t;let c=h.getCanvasSource(t);if(!c)return t;let u=t.frame,p=t.source._resolution??t.source.resolution??1,{width:f,height:d}=u,g=W.getOptimalCanvasAndContext(f,d,p),{canvas:x,context:m}=g;if(m.setTransform(1,0,0,1,0,0),m.clearRect(0,0,x.width,x.height),s.length)m.filter=s.join(" ");if(l!==1)m.globalAlpha=l;let F=u.x*p,y=u.y*p,v=f*p,k=d*p;return m.drawImage(c,F,y,v,k,0,0,v,k),m.filter="none",m.globalAlpha=1,Ht(x,f,d,p)}_calculateFilterArea(t,r){if(t.renderables)P(t.renderables,r);else if(t.filterEffect.filterArea)r.clear(),r.addRect(t.filterEffect.filterArea),r.applyMatrix(t.container.worldTransform);else t.container.getFastGlobalBounds(!0,r);if(t.container){let l=(t.container.renderGroup||t.container.parentRenderGroup)?.cacheToLocalTransform;if(l)r.applyMatrix(l)}}_warnUnsupportedFilter(t){let r=t?.constructor?.name||"Filter";if(this._warnedFilterTypes.has(r))return;this._warnedFilterTypes.add(r),console.warn(`CanvasRenderer: filter "${r}" is not supported in Canvas2D and will be skipped.`)}get alphaMultiplier(){return this._alphaMultiplier}_pushFilterFrame(){let t=this._filterStack[this._filterStackIndex];if(!t)t=this._filterStack[this._filterStackIndex]=new E;return this._filterStackIndex++,t}_popFilterFrame(){if(this._filterStackIndex<=0)return this._filterStack[0];return this._filterStackIndex--,this._filterStack[this._filterStackIndex]}destroy(){this._filterStack=null,this._savedStates=null,this._warnedFilterTypes=null,this._alphaMultiplier=1}}R.extension={type:[e.CanvasSystem],name:"filter"};class C{constructor(t){this._renderer=t}push(t,r,s){this._renderer.renderPipes.batch.break(s),s.add({renderPipeId:"filter",canBundle:!1,action:"pushFilter",container:r,filterEffect:t})}pop(t,r,s){this._renderer.renderPipes.batch.break(s),s.add({renderPipeId:"filter",action:"popFilter",canBundle:!1})}execute(t){if(t.action==="pushFilter")this._renderer.filter.push(t);else if(t.action==="popFilter")this._renderer.filter.pop()}destroy(){this._renderer=null}}C.extension={type:[e.WebGLPipes,e.WebGPUPipes,e.CanvasPipes],name:"filter"};var z=`in vec2 aPosition;
out vec2 vTextureCoord;

uniform vec4 uInputSize;
uniform vec4 uOutputFrame;
uniform vec4 uOutputTexture;

vec4 filterVertexPosition( void )
{
    vec2 position = aPosition * uOutputFrame.zw + uOutputFrame.xy;
    
    position.x = position.x * (2.0 / uOutputTexture.x) - 1.0;
    position.y = position.y * (2.0*uOutputTexture.z / uOutputTexture.y) - uOutputTexture.z;

    return vec4(position, 0.0, 1.0);
}

vec2 filterTextureCoord( void )
{
    return aPosition * (uOutputFrame.zw * uInputSize.zw);
}

void main(void)
{
    gl_Position = filterVertexPosition();
    vTextureCoord = filterTextureCoord();
}
`;var Y=`in vec2 vTextureCoord;
out vec4 finalColor;
uniform sampler2D uTexture;
void main() {
    finalColor = texture(uTexture, vTextureCoord);
}
`;var I=`struct GlobalFilterUniforms {
  uInputSize: vec4<f32>,
  uInputPixel: vec4<f32>,
  uInputClamp: vec4<f32>,
  uOutputFrame: vec4<f32>,
  uGlobalFrame: vec4<f32>,
  uOutputTexture: vec4<f32>,
};

@group(0) @binding(0) var <uniform> gfu: GlobalFilterUniforms;
@group(0) @binding(1) var uTexture: texture_2d<f32>;
@group(0) @binding(2) var uSampler: sampler;

struct VSOutput {
  @builtin(position) position: vec4<f32>,
  @location(0) uv: vec2<f32>
};

fn filterVertexPosition(aPosition: vec2<f32>) -> vec4<f32>
{
    var position = aPosition * gfu.uOutputFrame.zw + gfu.uOutputFrame.xy;

    position.x = position.x * (2.0 / gfu.uOutputTexture.x) - 1.0;
    position.y = position.y * (2.0 * gfu.uOutputTexture.z / gfu.uOutputTexture.y) - gfu.uOutputTexture.z;

    return vec4(position, 0.0, 1.0);
}

fn filterTextureCoord(aPosition: vec2<f32>) -> vec2<f32>
{
    return aPosition * (gfu.uOutputFrame.zw * gfu.uInputSize.zw);
}

@vertex
fn mainVertex(
  @location(0) aPosition: vec2<f32>,
) -> VSOutput {
  return VSOutput(
   filterVertexPosition(aPosition),
   filterTextureCoord(aPosition)
  );
}

@fragment
fn mainFragment(
  @location(0) uv: vec2<f32>,
) -> @location(0) vec4<f32> {
    return textureSample(uTexture, uSampler, uv);
}
`;class U extends Ct{constructor(){let t=K.from({vertex:{source:I,entryPoint:"mainVertex"},fragment:{source:I,entryPoint:"mainFragment"},name:"passthrough-filter"}),r=G.from({vertex:z,fragment:Y,name:"passthrough-filter"});super({gpuProgram:t,glProgram:r})}}var L=new V({attributes:{aPosition:{buffer:new Float32Array([0,0,1,0,1,1,0,1]),format:"float32x2",stride:8,offset:0}},indexBuffer:new Uint32Array([0,1,2,0,2,3])});class q{constructor(){this.skip=!1,this.inputTexture=null,this.backTexture=null,this.filters=null,this.bounds=new S,this.container=null,this.blendRequired=!1,this.outputRenderSurface=null,this.firstEnabledIndex=-1,this.lastEnabledIndex=-1}}class B{constructor(t){this._filterStackIndex=0,this._filterStack=[],this._filterGlobalUniforms=new T({uInputSize:{value:new Float32Array(4),type:"vec4<f32>"},uInputPixel:{value:new Float32Array(4),type:"vec4<f32>"},uInputClamp:{value:new Float32Array(4),type:"vec4<f32>"},uOutputFrame:{value:new Float32Array(4),type:"vec4<f32>"},uGlobalFrame:{value:new Float32Array(4),type:"vec4<f32>"},uOutputTexture:{value:new Float32Array(4),type:"vec4<f32>"}}),this._globalFilterBindGroup=new N({}),this.renderer=t}init(){w.on("evict",this._unbindPassTextures,this)}get activeBackTexture(){return this._activeFilterData?.backTexture}push(t){let r=this.renderer,s=t.filterEffect.filters,l=this._pushFilterData();l.skip=!1,l.filters=s,l.container=t.container,l.outputRenderSurface=r.renderTarget.renderSurface;let c=r.renderTarget.renderTarget.colorTexture.source,{resolution:u,antialias:p}=c;if(s.every((g)=>!g.enabled)){l.skip=!0;return}let f=l.bounds;if(this._calculateFilterArea(t,f),this._calculateFilterBounds(l,r.renderTarget.rootViewPort,p,u,1),l.skip)return;let d=this._getPreviousFilterData();this._setupFilterTextures(l,f,r,d)}generateFilteredTexture({texture:t,filters:r}){if(r.every((g)=>!g.enabled))return t;let s=this._pushFilterData();this._activeFilterData=s,s.skip=!1,s.filters=r;let l=t.source,{resolution:c,antialias:u}=l,p=s.bounds;if(p.clear(),p.addRect(t.frame),this._calculateFilterBounds(s,p.rectangle,u,c,0),s.skip)return this._popFilterData(),t;s.outputRenderSurface=w.getOptimalTexture({width:p.width,height:p.height,resolution:s.resolution,antialias:s.antialias}),s.backTexture=i.EMPTY,s.inputTexture=t,this.renderer.renderTarget.finishRenderPass(),this._applyFiltersToTexture(s,!0),this._unbindPassTextures();let d=s.outputRenderSurface;return d.source.alphaMode="premultiplied-alpha",this._popFilterData(),d}pop(){let t=this.renderer,r=this._popFilterData();if(r.skip)return;if(t.globalUniforms.pop(),t.renderTarget.finishRenderPass(),this._activeFilterData=r,this._applyFiltersToTexture(r,!1),r.blendRequired)w.returnTexture(r.backTexture);w.returnTexture(r.inputTexture)}getBackTexture(t,r,s){let{_resolution:l,format:c}=t.colorTexture.source,u=w.getOptimalTexture({width:r.width,height:r.height,resolution:l,format:c});return this._copyBackTexture(t,u,r,s)}_copyBackTexture(t,r,s,l){let c=r.source._resolution,{minX:u,minY:p}=s;if(l)u-=l.minX,p-=l.minY;u=Math.floor(u*c+1e-6),p=Math.floor(p*c+1e-6);let f=Math.min(Math.ceil(s.width*c),r.source.pixelWidth),d=Math.min(Math.ceil(s.height*c),r.source.pixelHeight);return this.renderer.renderTarget.copyToTexture(t,r,{x:u,y:p},{width:f,height:d},{x:0,y:0}),r}applyFilter(t,r,s,l){let c=this.renderer,u=this._activeFilterData,f=u.outputRenderSurface===s,d=this._findClosestFilterData(),g=d?d.inputTexture.source._resolution:c.renderTarget.rootRenderTarget.colorTexture.source._resolution,x=0,m=0;if(f&&d)x=d.bounds.minX,m=d.bounds.minY;this._updateFilterUniforms(r,s,u,x,m,g,f,l);let F=t.enabled?t:this._getPassthroughFilter();this._setupBindGroupsAndRender(F,r,c)}calculateSpriteMatrix(t,r){let s=this._activeFilterData,l=t.set(s.inputTexture._source.width,0,0,s.inputTexture._source.height,s.bounds.minX,s.bounds.minY),c=r.worldTransform.copyTo(n.shared),u=r.renderGroup||r.parentRenderGroup;if(u&&u.cacheToLocalTransform)c.prepend(u.cacheToLocalTransform);return c.invert(),l.prepend(c),l.scale(1/r.texture.orig.width,1/r.texture.orig.height),l.translate(r.anchor.x,r.anchor.y),l}destroy(){this._passthroughFilter?.destroy(!0),this._passthroughFilter=null,w.off("evict",this._unbindPassTextures,this),this._globalFilterBindGroup.destroy()}_unbindPassTextures(){let t=this._globalFilterBindGroup;t.setResourceUnwatched(i.EMPTY.source,1),t.setResourceUnwatched(i.EMPTY.source.style,2),t.setResourceUnwatched(i.EMPTY.source,3)}_getPassthroughFilter(){return this._passthroughFilter??(this._passthroughFilter=new U),this._passthroughFilter}_setupBindGroupsAndRender(t,r,s){if(s.renderPipes.uniformBatch){let l=s.renderPipes.uniformBatch.getUboResource(this._filterGlobalUniforms);this._globalFilterBindGroup.setResourceUnwatched(l,0)}else this._globalFilterBindGroup.setResourceUnwatched(this._filterGlobalUniforms,0);if(this._globalFilterBindGroup.setResourceUnwatched(r.source,1),this._globalFilterBindGroup.setResourceUnwatched(r.source.style,2),t.groups[0]=this._globalFilterBindGroup,s.encoder.draw({geometry:L,shader:t,state:t._state,topology:"triangle-list"}),s.type===M.WEBGL)s.renderTarget.finishRenderPass()}_setupFilterTextures(t,r,s,l){if(t.backTexture=i.EMPTY,t.inputTexture=w.getOptimalTexture({width:r.width,height:r.height,resolution:t.resolution,antialias:t.antialias}),t.blendRequired){s.renderTarget.finishRenderPass();let c=s.renderTarget.getRenderTarget(t.outputRenderSurface),u=c.colorTexture.source,p=w.getAlignedTexture(t.inputTexture,u._resolution,u.format);t.backTexture=this._copyBackTexture(c,p,r,l?.bounds)}s.renderTarget.bind({target:t.inputTexture,clear:!0}),s.globalUniforms.push({offset:r})}_updateFilterUniforms(t,r,s,l,c,u,p,f){let d=this._filterGlobalUniforms.uniforms,{uOutputFrame:g,uInputSize:x,uInputPixel:m,uInputClamp:F,uGlobalFrame:y,uOutputTexture:v}=d;if(p)g[0]=s.bounds.minX-l,g[1]=s.bounds.minY-c;else g[0]=0,g[1]=0;g[2]=t.frame.width,g[3]=t.frame.height,x[0]=t.source.width,x[1]=t.source.height,x[2]=1/x[0],x[3]=1/x[1],m[0]=t.source.pixelWidth,m[1]=t.source.pixelHeight,m[2]=1/m[0],m[3]=1/m[1],F[0]=.5*m[2],F[1]=.5*m[3],F[2]=t.frame.width*x[2]-.5*m[2],F[3]=t.frame.height*x[3]-.5*m[3];let k=this.renderer.renderTarget.rootRenderTarget.colorTexture;if(y[0]=l*u,y[1]=c*u,y[2]=k.source.width*u,y[3]=k.source.height*u,r instanceof i)r.source.resource=null;let _=this.renderer.renderTarget.getRenderTarget(r);if(this.renderer.renderTarget.bind({target:r,clear:!!f}),r instanceof i)v[0]=r.frame.width,v[1]=r.frame.height;else v[0]=_.width,v[1]=_.height;v[2]=_.isRoot?-1:1,this._filterGlobalUniforms.update()}_findClosestFilterData(){for(let t=this._filterStackIndex-1;t>=0;t--){let r=this._filterStack[t];if(!r.skip)return r}return null}_calculateFilterArea(t,r){if(t.renderables)P(t.renderables,r);else if(t.filterEffect.filterArea)r.clear(),r.addRect(t.filterEffect.filterArea),r.applyMatrix(t.container.worldTransform);else t.container.getFastGlobalBounds(!0,r);if(t.container){let l=(t.container.renderGroup||t.container.parentRenderGroup).cacheToLocalTransform;if(l)r.applyMatrix(l)}}_applyFiltersToTexture(t,r){let{inputTexture:s,bounds:l,filters:c,firstEnabledIndex:u,lastEnabledIndex:p}=t;if(this._globalFilterBindGroup.setResourceUnwatched(s.source.style,2),this._globalFilterBindGroup.setResourceUnwatched(t.backTexture.source,3),u===p)c[u].apply(this,s,t.outputRenderSurface,r);else{let f=t.inputTexture,d=w.getOptimalTexture({width:l.width,height:l.height,resolution:f.source._resolution}),g=d;for(let x=u;x<p;x++){let m=c[x];if(!m.enabled)continue;m.apply(this,f,g,!0);let F=f;f=g,g=F}c[p].apply(this,f,t.outputRenderSurface,r),w.returnTexture(d)}}_calculateFilterBounds(t,r,s,l,c){let u=this.renderer,{bounds:p,filters:f}=t,d=1/0,g=0,x=!0,m=!1,F=!1,y=!0,v=-1,k=-1;for(let _=0;_<f.length;_++){let b=f[_];if(!b.enabled)continue;if(v===-1)v=_;if(k=_,d=Math.min(d,b.resolution==="inherit"?l:b.resolution),g+=b.padding,b.antialias==="off")x=!1;else if(b.antialias==="inherit")x&&(x=s);if(!b.clipToViewport)y=!1;if(!(b.compatibleRenderers&u.type)){F=!1;break}if(b.blendRequired&&!(u.backBuffer?.useBackBuffer??!0)){o("Blend filter requires backBuffer on WebGL renderer to be enabled. Set `useBackBuffer: true` in the renderer options."),F=!1;break}F=!0,m||(m=b.blendRequired)}if(!F){t.skip=!0;return}if(y)p.fitBounds(0,r.width/l,0,r.height/l);if(p.scale(d).ceil().scale(1/d).pad((g|0)*c),!p.isPositive){t.skip=!0;return}t.antialias=x,t.resolution=d,t.blendRequired=m,t.firstEnabledIndex=v,t.lastEnabledIndex=k}_popFilterData(){return this._filterStackIndex--,this._filterStack[this._filterStackIndex]}_getPreviousFilterData(){for(let t=this._filterStackIndex-2;t>=0;t--){let r=this._filterStack[t];if(!r.skip)return r}return null}_pushFilterData(){let t=this._filterStack[this._filterStackIndex];if(!t)t=this._filterStack[this._filterStackIndex]=new q;return this._filterStackIndex++,t}}B.extension={type:[e.WebGLSystem,e.WebGPUSystem],name:"filter"};a.add(B,R);a.add(C);
