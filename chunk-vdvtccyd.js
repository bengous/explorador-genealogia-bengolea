import{e,a,r,n,S,i,w,h,Z,Et,z,W,N,M,T,U}from"./chunk-hgzgecb8.js";import{dt}from"./chunk-m1g188ks.js";var O=new r;function P(t,o){o.clear();let s=o.matrix;for(let l=0;l<t.length;l++){let c=t[l];if(c.globalDisplayStatus<7)continue;let u=c.renderGroup??c.parentRenderGroup;if(u?.isCachedAsTexture)o.matrix=O.copyFrom(u.textureOffsetInverseTransform).append(c.worldTransform);else if(u?._parentCacheAsTextureRenderGroup)o.matrix=O.copyFrom(u._parentCacheAsTextureRenderGroup.inverseWorldTransform).append(c.groupTransform);else o.matrix=c.worldTransform;o.addBounds(c.bounds)}return o.matrix=s,o}function A(t){return typeof t.getCanvasFilterString==="function"}class E{constructor(){this.skip=!1,this.useClip=!1,this.filters=null,this.container=null,this.bounds=new S,this.cssFilterString=""}}class G{constructor(t){this._filterStack=[],this._filterStackIndex=0,this._savedStates=[],this._alphaMultiplier=1,this._warnedFilterTypes=new Set,this.renderer=t}push(t){let o=this._pushFilterFrame(),s=t.filterEffect.filters;if(o.skip=!1,o.useClip=!1,o.filters=s,o.container=t.container,o.cssFilterString="",s.every((f)=>!f.enabled)){o.skip=!0;return}let l=[],c=1;for(let f of s){if(!f.enabled)continue;if(!A(f)){this._warnUnsupportedFilter(f);continue}let d=f.getCanvasFilterString();if(d===null){this._warnUnsupportedFilter(f);continue}if(d)l.push(d)}if(l.length===0&&c===1){o.skip=!0;return}o.cssFilterString=l.join(" "),this._calculateFilterArea(t,o.bounds),o.useClip=!!t.filterEffect.filterArea;let u=this.renderer.canvasContext.activeContext,p=u.filter||"none";if(this._savedStates.push({filter:p,alphaMultiplier:this._alphaMultiplier}),o.useClip&&Number.isFinite(o.bounds.width)&&Number.isFinite(o.bounds.height)&&o.bounds.width>0&&o.bounds.height>0){let f=this.renderer.canvasContext.activeResolution||1;u.save(),u.setTransform(1,0,0,1,0,0),u.beginPath(),u.rect(o.bounds.x*f,o.bounds.y*f,o.bounds.width*f,o.bounds.height*f),u.clip()}else o.useClip=!1;if(c!==1)this._alphaMultiplier*=c;if(o.cssFilterString)u.filter=p!=="none"?`${p} ${o.cssFilterString}`:o.cssFilterString}pop(){let t=this._popFilterFrame();if(t.skip)return;let o=this._savedStates.pop();if(!o)return;let s=this.renderer.canvasContext.activeContext;if(t.useClip)s.restore();else s.filter=o.filter;this._alphaMultiplier=o.alphaMultiplier}generateFilteredTexture({texture:t,filters:o}){if(!o?.length||o.every((_)=>!_.enabled))return t;let s=[],l=1;for(let _ of o){if(!_.enabled)continue;if(!A(_)){this._warnUnsupportedFilter(_);continue}let b=_.getCanvasFilterString();if(b===null){this._warnUnsupportedFilter(_);continue}if(b)s.push(b)}if(s.length===0&&l===1)return t;let c=h.getCanvasSource(t);if(!c)return t;let u=t.frame,p=t.source._resolution??t.source.resolution??1,{width:f,height:d}=u,g=Z.getOptimalCanvasAndContext(f,d,p),{canvas:x,context:m}=g;if(m.setTransform(1,0,0,1,0,0),m.clearRect(0,0,x.width,x.height),s.length)m.filter=s.join(" ");if(l!==1)m.globalAlpha=l;let F=u.x*p,y=u.y*p,v=f*p,k=d*p;return m.drawImage(c,F,y,v,k,0,0,v,k),m.filter="none",m.globalAlpha=1,Et(x,f,d,p)}_calculateFilterArea(t,o){if(t.renderables)P(t.renderables,o);else if(t.filterEffect.filterArea)o.clear(),o.addRect(t.filterEffect.filterArea),o.applyMatrix(t.container.worldTransform);else t.container.getFastGlobalBounds(!0,o);if(t.container){let l=(t.container.renderGroup||t.container.parentRenderGroup)?.cacheToLocalTransform;if(l)o.applyMatrix(l)}}_warnUnsupportedFilter(t){let o=t?.constructor?.name||"Filter";if(this._warnedFilterTypes.has(o))return;this._warnedFilterTypes.add(o),console.warn(`CanvasRenderer: filter "${o}" is not supported in Canvas2D and will be skipped.`)}get alphaMultiplier(){return this._alphaMultiplier}_pushFilterFrame(){let t=this._filterStack[this._filterStackIndex];if(!t)t=this._filterStack[this._filterStackIndex]=new E;return this._filterStackIndex++,t}_popFilterFrame(){if(this._filterStackIndex<=0)return this._filterStack[0];return this._filterStackIndex--,this._filterStack[this._filterStackIndex]}destroy(){this._filterStack=null,this._savedStates=null,this._warnedFilterTypes=null,this._alphaMultiplier=1}}G.extension={type:[e.CanvasSystem],name:"filter"};class R{constructor(t){this._renderer=t}push(t,o,s){this._renderer.renderPipes.batch.break(s),s.add({renderPipeId:"filter",canBundle:!1,action:"pushFilter",container:o,filterEffect:t})}pop(t,o,s){this._renderer.renderPipes.batch.break(s),s.add({renderPipeId:"filter",action:"popFilter",canBundle:!1})}execute(t){if(t.action==="pushFilter")this._renderer.filter.push(t);else if(t.action==="popFilter")this._renderer.filter.pop()}destroy(){this._renderer=null}}R.extension={type:[e.WebGLPipes,e.WebGPUPipes,e.CanvasPipes],name:"filter"};var V=`in vec2 aPosition;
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
`;var B=`struct GlobalFilterUniforms {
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
`;class I extends dt{constructor(){let t=W.from({vertex:{source:B,entryPoint:"mainVertex"},fragment:{source:B,entryPoint:"mainFragment"},name:"passthrough-filter"}),o=z.from({vertex:V,fragment:Y,name:"passthrough-filter"});super({gpuProgram:t,glProgram:o})}}var L=new U({attributes:{aPosition:{buffer:new Float32Array([0,0,1,0,1,1,0,1]),format:"float32x2",stride:8,offset:0}},indexBuffer:new Uint32Array([0,1,2,0,2,3])});class q{constructor(){this.skip=!1,this.inputTexture=null,this.backTexture=null,this.filters=null,this.bounds=new S,this.container=null,this.blendRequired=!1,this.outputRenderSurface=null,this.firstEnabledIndex=-1,this.lastEnabledIndex=-1}}class C{constructor(t){this._filterStackIndex=0,this._filterStack=[],this._filterGlobalUniforms=new T({uInputSize:{value:new Float32Array(4),type:"vec4<f32>"},uInputPixel:{value:new Float32Array(4),type:"vec4<f32>"},uInputClamp:{value:new Float32Array(4),type:"vec4<f32>"},uOutputFrame:{value:new Float32Array(4),type:"vec4<f32>"},uGlobalFrame:{value:new Float32Array(4),type:"vec4<f32>"},uOutputTexture:{value:new Float32Array(4),type:"vec4<f32>"}}),this._globalFilterBindGroup=new N({}),this.renderer=t}init(){w.on("evict",this._unbindPassTextures,this)}get activeBackTexture(){return this._activeFilterData?.backTexture}push(t){let o=this.renderer,s=t.filterEffect.filters,l=this._pushFilterData();l.skip=!1,l.filters=s,l.container=t.container,l.outputRenderSurface=o.renderTarget.renderSurface;let c=o.renderTarget.renderTarget.colorTexture.source,{resolution:u,antialias:p}=c;if(s.every((g)=>!g.enabled)){l.skip=!0;return}let f=l.bounds;if(this._calculateFilterArea(t,f),this._calculateFilterBounds(l,o.renderTarget.rootViewPort,p,u,1),l.skip)return;let d=this._getPreviousFilterData();this._setupFilterTextures(l,f,o,d)}generateFilteredTexture({texture:t,filters:o}){if(o.every((g)=>!g.enabled))return t;let s=this._pushFilterData();this._activeFilterData=s,s.skip=!1,s.filters=o;let l=t.source,{resolution:c,antialias:u}=l,p=s.bounds;if(p.clear(),p.addRect(t.frame),this._calculateFilterBounds(s,p.rectangle,u,c,0),s.skip)return this._popFilterData(),t;s.outputRenderSurface=w.getOptimalTexture({width:p.width,height:p.height,resolution:s.resolution,antialias:s.antialias}),s.backTexture=i.EMPTY,s.inputTexture=t,this.renderer.renderTarget.finishRenderPass(),this._applyFiltersToTexture(s,!0),this._unbindPassTextures();let d=s.outputRenderSurface;return d.source.alphaMode="premultiplied-alpha",this._popFilterData(),d}pop(){let t=this.renderer,o=this._popFilterData();if(o.skip)return;if(t.globalUniforms.pop(),t.renderTarget.finishRenderPass(),this._activeFilterData=o,this._applyFiltersToTexture(o,!1),o.blendRequired)w.returnTexture(o.backTexture);w.returnTexture(o.inputTexture)}getBackTexture(t,o,s){let{_resolution:l,format:c}=t.colorTexture.source,u=w.getOptimalTexture({width:o.width,height:o.height,resolution:l,format:c});return this._copyBackTexture(t,u,o,s)}_copyBackTexture(t,o,s,l){let c=o.source._resolution,{minX:u,minY:p}=s;if(l)u-=l.minX,p-=l.minY;u=Math.floor(u*c+1e-6),p=Math.floor(p*c+1e-6);let f=Math.min(Math.ceil(s.width*c),o.source.pixelWidth),d=Math.min(Math.ceil(s.height*c),o.source.pixelHeight);return this.renderer.renderTarget.copyToTexture(t,o,{x:u,y:p},{width:f,height:d},{x:0,y:0}),o}applyFilter(t,o,s,l){let c=this.renderer,u=this._activeFilterData,f=u.outputRenderSurface===s,d=this._findClosestFilterData(),g=d?d.inputTexture.source._resolution:c.renderTarget.rootRenderTarget.colorTexture.source._resolution,x=0,m=0;if(f&&d)x=d.bounds.minX,m=d.bounds.minY;this._updateFilterUniforms(o,s,u,x,m,g,f,l);let F=t.enabled?t:this._getPassthroughFilter();this._setupBindGroupsAndRender(F,o,c)}calculateSpriteMatrix(t,o){let s=this._activeFilterData,l=t.set(s.inputTexture._source.width,0,0,s.inputTexture._source.height,s.bounds.minX,s.bounds.minY),c=o.worldTransform.copyTo(r.shared),u=o.renderGroup||o.parentRenderGroup;if(u&&u.cacheToLocalTransform)c.prepend(u.cacheToLocalTransform);return c.invert(),l.prepend(c),l.scale(1/o.texture.orig.width,1/o.texture.orig.height),l.translate(o.anchor.x,o.anchor.y),l}destroy(){this._passthroughFilter?.destroy(!0),this._passthroughFilter=null,w.off("evict",this._unbindPassTextures,this),this._globalFilterBindGroup.destroy()}_unbindPassTextures(){let t=this._globalFilterBindGroup;t.setResourceUnwatched(i.EMPTY.source,1),t.setResourceUnwatched(i.EMPTY.source.style,2),t.setResourceUnwatched(i.EMPTY.source,3)}_getPassthroughFilter(){return this._passthroughFilter??(this._passthroughFilter=new I),this._passthroughFilter}_setupBindGroupsAndRender(t,o,s){if(s.renderPipes.uniformBatch){let l=s.renderPipes.uniformBatch.getUboResource(this._filterGlobalUniforms);this._globalFilterBindGroup.setResourceUnwatched(l,0)}else this._globalFilterBindGroup.setResourceUnwatched(this._filterGlobalUniforms,0);if(this._globalFilterBindGroup.setResourceUnwatched(o.source,1),this._globalFilterBindGroup.setResourceUnwatched(o.source.style,2),t.groups[0]=this._globalFilterBindGroup,s.encoder.draw({geometry:L,shader:t,state:t._state,topology:"triangle-list"}),s.type===M.WEBGL)s.renderTarget.finishRenderPass()}_setupFilterTextures(t,o,s,l){if(t.backTexture=i.EMPTY,t.inputTexture=w.getOptimalTexture({width:o.width,height:o.height,resolution:t.resolution,antialias:t.antialias}),t.blendRequired){s.renderTarget.finishRenderPass();let c=s.renderTarget.getRenderTarget(t.outputRenderSurface),u=c.colorTexture.source,p=w.getAlignedTexture(t.inputTexture,u._resolution,u.format);t.backTexture=this._copyBackTexture(c,p,o,l?.bounds)}s.renderTarget.bind({target:t.inputTexture,clear:!0}),s.globalUniforms.push({offset:o})}_updateFilterUniforms(t,o,s,l,c,u,p,f){let d=this._filterGlobalUniforms.uniforms,{uOutputFrame:g,uInputSize:x,uInputPixel:m,uInputClamp:F,uGlobalFrame:y,uOutputTexture:v}=d;if(p)g[0]=s.bounds.minX-l,g[1]=s.bounds.minY-c;else g[0]=0,g[1]=0;g[2]=t.frame.width,g[3]=t.frame.height,x[0]=t.source.width,x[1]=t.source.height,x[2]=1/x[0],x[3]=1/x[1],m[0]=t.source.pixelWidth,m[1]=t.source.pixelHeight,m[2]=1/m[0],m[3]=1/m[1],F[0]=.5*m[2],F[1]=.5*m[3],F[2]=t.frame.width*x[2]-.5*m[2],F[3]=t.frame.height*x[3]-.5*m[3];let k=this.renderer.renderTarget.rootRenderTarget.colorTexture;if(y[0]=l*u,y[1]=c*u,y[2]=k.source.width*u,y[3]=k.source.height*u,o instanceof i)o.source.resource=null;let _=this.renderer.renderTarget.getRenderTarget(o);if(this.renderer.renderTarget.bind({target:o,clear:!!f}),o instanceof i)v[0]=o.frame.width,v[1]=o.frame.height;else v[0]=_.width,v[1]=_.height;v[2]=_.isRoot?-1:1,this._filterGlobalUniforms.update()}_findClosestFilterData(){for(let t=this._filterStackIndex-1;t>=0;t--){let o=this._filterStack[t];if(!o.skip)return o}return null}_calculateFilterArea(t,o){if(t.renderables)P(t.renderables,o);else if(t.filterEffect.filterArea)o.clear(),o.addRect(t.filterEffect.filterArea),o.applyMatrix(t.container.worldTransform);else t.container.getFastGlobalBounds(!0,o);if(t.container){let l=(t.container.renderGroup||t.container.parentRenderGroup).cacheToLocalTransform;if(l)o.applyMatrix(l)}}_applyFiltersToTexture(t,o){let{inputTexture:s,bounds:l,filters:c,firstEnabledIndex:u,lastEnabledIndex:p}=t;if(this._globalFilterBindGroup.setResourceUnwatched(s.source.style,2),this._globalFilterBindGroup.setResourceUnwatched(t.backTexture.source,3),u===p)c[u].apply(this,s,t.outputRenderSurface,o);else{let f=t.inputTexture,d=w.getOptimalTexture({width:l.width,height:l.height,resolution:f.source._resolution}),g=d;for(let x=u;x<p;x++){let m=c[x];if(!m.enabled)continue;m.apply(this,f,g,!0);let F=f;f=g,g=F}c[p].apply(this,f,t.outputRenderSurface,o),w.returnTexture(d)}}_calculateFilterBounds(t,o,s,l,c){let u=this.renderer,{bounds:p,filters:f}=t,d=1/0,g=0,x=!0,m=!1,F=!1,y=!0,v=-1,k=-1;for(let _=0;_<f.length;_++){let b=f[_];if(!b.enabled)continue;if(v===-1)v=_;if(k=_,d=Math.min(d,b.resolution==="inherit"?l:b.resolution),g+=b.padding,b.antialias==="off")x=!1;else if(b.antialias==="inherit")x&&(x=s);if(!b.clipToViewport)y=!1;if(!(b.compatibleRenderers&u.type)){F=!1;break}if(b.blendRequired&&!(u.backBuffer?.useBackBuffer??!0)){n("Blend filter requires backBuffer on WebGL renderer to be enabled. Set `useBackBuffer: true` in the renderer options."),F=!1;break}F=!0,m||(m=b.blendRequired)}if(!F){t.skip=!0;return}if(y)p.fitBounds(0,o.width/l,0,o.height/l);if(p.scale(d).ceil().scale(1/d).pad((g|0)*c),!p.isPositive){t.skip=!0;return}t.antialias=x,t.resolution=d,t.blendRequired=m,t.firstEnabledIndex=v,t.lastEnabledIndex=k}_popFilterData(){return this._filterStackIndex--,this._filterStack[this._filterStackIndex]}_getPreviousFilterData(){for(let t=this._filterStackIndex-2;t>=0;t--){let o=this._filterStack[t];if(!o.skip)return o}return null}_pushFilterData(){let t=this._filterStack[this._filterStackIndex];if(!t)t=this._filterStack[this._filterStackIndex]=new q;return this._filterStackIndex++,t}}C.extension={type:[e.WebGLSystem,e.WebGPUSystem],name:"filter"};a.add(C,G);a.add(R);
