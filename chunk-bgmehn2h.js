import{e,a,r,n,w,i,E,p,W,Vt,G,K,z,P,T,H}from"./chunk-vtf36zrr.js";import{kt}from"./chunk-gssh03ap.js";var U=new r;function k(t,o){o.clear();let s=o.matrix;for(let l=0;l<t.length;l++){let c=t[l];if(c.globalDisplayStatus<7)continue;let u=c.renderGroup??c.parentRenderGroup;if(u?.isCachedAsTexture)o.matrix=U.copyFrom(u.textureOffsetInverseTransform).append(c.worldTransform);else if(u?._parentCacheAsTextureRenderGroup)o.matrix=U.copyFrom(u._parentCacheAsTextureRenderGroup.inverseWorldTransform).append(c.groupTransform);else o.matrix=c.worldTransform;o.addBounds(c.bounds)}return o.matrix=s,o}function O(t){return typeof t.getCanvasFilterString==="function"}class A{constructor(){this.skip=!1,this.useClip=!1,this.filters=null,this.container=null,this.bounds=new w,this.cssFilterString=""}}class R{constructor(t){this._filterStack=[],this._filterStackIndex=0,this._savedStates=[],this._alphaMultiplier=1,this._warnedFilterTypes=new Set,this.renderer=t}push(t){let o=this._pushFilterFrame(),s=t.filterEffect.filters;if(o.skip=!1,o.useClip=!1,o.filters=s,o.container=t.container,o.cssFilterString="",s.every((d)=>!d.enabled)){o.skip=!0;return}let l=[],c=1;for(let d of s){if(!d.enabled)continue;if(!O(d)){this._warnUnsupportedFilter(d);continue}let h=d.getCanvasFilterString();if(h===null){this._warnUnsupportedFilter(d);continue}if(h)l.push(h)}if(l.length===0&&c===1){o.skip=!0;return}o.cssFilterString=l.join(" "),this._calculateFilterArea(t,o.bounds),o.useClip=!!t.filterEffect.filterArea;let u=this.renderer.canvasContext.activeContext,f=u.filter||"none";if(this._savedStates.push({filter:f,alphaMultiplier:this._alphaMultiplier}),o.useClip&&Number.isFinite(o.bounds.width)&&Number.isFinite(o.bounds.height)&&o.bounds.width>0&&o.bounds.height>0){let d=this.renderer.canvasContext.activeResolution||1;u.save(),u.setTransform(1,0,0,1,0,0),u.beginPath(),u.rect(o.bounds.x*d,o.bounds.y*d,o.bounds.width*d,o.bounds.height*d),u.clip()}else o.useClip=!1;if(c!==1)this._alphaMultiplier*=c;if(o.cssFilterString)u.filter=f!=="none"?`${f} ${o.cssFilterString}`:o.cssFilterString}pop(){let t=this._popFilterFrame();if(t.skip)return;let o=this._savedStates.pop();if(!o)return;let s=this.renderer.canvasContext.activeContext;if(t.useClip)s.restore();else s.filter=o.filter;this._alphaMultiplier=o.alphaMultiplier}generateFilteredTexture({texture:t,filters:o}){if(!o?.length||o.every((_)=>!_.enabled))return t;let s=[],l=1;for(let _ of o){if(!_.enabled)continue;if(!O(_)){this._warnUnsupportedFilter(_);continue}let b=_.getCanvasFilterString();if(b===null){this._warnUnsupportedFilter(_);continue}if(b)s.push(b)}if(s.length===0&&l===1)return t;let c=p.getCanvasSource(t);if(!c)return t;let u=t.frame,f=t.source._resolution??t.source.resolution??1,{width:d,height:h}=u,g=W.getOptimalCanvasAndContext(d,h,f),{canvas:x,context:m}=g;if(m.setTransform(1,0,0,1,0,0),m.clearRect(0,0,x.width,x.height),s.length)m.filter=s.join(" ");if(l!==1)m.globalAlpha=l;let F=u.x*f,y=u.y*f,v=d*f,S=h*f;return m.drawImage(c,F,y,v,S,0,0,v,S),m.filter="none",m.globalAlpha=1,Vt(x,d,h,f)}_calculateFilterArea(t,o){if(t.renderables)k(t.renderables,o);else if(t.filterEffect.filterArea)o.clear(),o.addRect(t.filterEffect.filterArea),o.applyMatrix(t.container.worldTransform);else t.container.getFastGlobalBounds(!0,o);if(t.container){let l=(t.container.renderGroup||t.container.parentRenderGroup)?.cacheToLocalTransform;if(l)o.applyMatrix(l)}}_warnUnsupportedFilter(t){let o=t?.constructor?.name||"Filter";if(this._warnedFilterTypes.has(o))return;this._warnedFilterTypes.add(o),console.warn(`CanvasRenderer: filter "${o}" is not supported in Canvas2D and will be skipped.`)}get alphaMultiplier(){return this._alphaMultiplier}_pushFilterFrame(){let t=this._filterStack[this._filterStackIndex];if(!t)t=this._filterStack[this._filterStackIndex]=new A;return this._filterStackIndex++,t}_popFilterFrame(){if(this._filterStackIndex<=0)return this._filterStack[0];return this._filterStackIndex--,this._filterStack[this._filterStackIndex]}destroy(){this._filterStack=null,this._savedStates=null,this._warnedFilterTypes=null,this._alphaMultiplier=1}}R.extension={type:[e.CanvasSystem],name:"filter"};class C{constructor(t){this._renderer=t}push(t,o,s){this._renderer.renderPipes.batch.break(s),s.add({renderPipeId:"filter",canBundle:!1,action:"pushFilter",container:o,filterEffect:t})}pop(t,o,s){this._renderer.renderPipes.batch.break(s),s.add({renderPipeId:"filter",action:"popFilter",canBundle:!1})}execute(t){if(t.action==="pushFilter")this._renderer.filter.push(t);else if(t.action==="popFilter")this._renderer.filter.pop()}destroy(){this._renderer=null}}C.extension={type:[e.WebGLPipes,e.WebGPUPipes,e.CanvasPipes],name:"filter"};var V=`in vec2 aPosition;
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
`;class M extends kt{constructor(){let t=K.from({vertex:{source:I,entryPoint:"mainVertex"},fragment:{source:I,entryPoint:"mainFragment"},name:"passthrough-filter"}),o=G.from({vertex:V,fragment:Y,name:"passthrough-filter"});super({gpuProgram:t,glProgram:o})}}var L=new H({attributes:{aPosition:{buffer:new Float32Array([0,0,1,0,1,1,0,1]),format:"float32x2",stride:8,offset:0}},indexBuffer:new Uint32Array([0,1,2,0,2,3])});class q{constructor(){this.skip=!1,this.inputTexture=null,this.backTexture=null,this.filters=null,this.bounds=new w,this.container=null,this.blendRequired=!1,this.outputRenderSurface=null,this.firstEnabledIndex=-1,this.lastEnabledIndex=-1}}class B{constructor(t){this._filterStackIndex=0,this._filterStack=[],this._filterGlobalUniforms=new T({uInputSize:{value:new Float32Array(4),type:"vec4<f32>"},uInputPixel:{value:new Float32Array(4),type:"vec4<f32>"},uInputClamp:{value:new Float32Array(4),type:"vec4<f32>"},uOutputFrame:{value:new Float32Array(4),type:"vec4<f32>"},uGlobalFrame:{value:new Float32Array(4),type:"vec4<f32>"},uOutputTexture:{value:new Float32Array(4),type:"vec4<f32>"}}),this._globalFilterBindGroup=new z({}),this.renderer=t}init(){E.on("evict",this._unbindPassTextures,this)}get activeBackTexture(){return this._activeFilterData?.backTexture}push(t){let o=this.renderer,s=t.filterEffect.filters,l=this._pushFilterData();l.skip=!1,l.filters=s,l.container=t.container,l.outputRenderSurface=o.renderTarget.renderSurface;let c=o.renderTarget.renderTarget.colorTexture.source,{resolution:u,antialias:f}=c;if(s.every((g)=>!g.enabled)){l.skip=!0;return}let d=l.bounds;if(this._calculateFilterArea(t,d),this._calculateFilterBounds(l,o.renderTarget.rootViewPort,f,u,1),l.skip)return;let h=this._getPreviousFilterData();this._setupFilterTextures(l,d,o,h)}generateFilteredTexture({texture:t,filters:o}){if(o.every((g)=>!g.enabled))return t;let s=this._pushFilterData();this._activeFilterData=s,s.skip=!1,s.filters=o;let l=t.source,{resolution:c,antialias:u}=l,f=s.bounds;if(f.clear(),f.addRect(t.frame),this._calculateFilterBounds(s,f.rectangle,u,c,0),s.skip)return this._popFilterData(),t;s.outputRenderSurface=E.getOptimalTexture({width:f.width,height:f.height,resolution:s.resolution,antialias:s.antialias}),s.backTexture=i.EMPTY,s.inputTexture=t,this.renderer.renderTarget.finishRenderPass(),this._applyFiltersToTexture(s,!0),this._unbindPassTextures();let h=s.outputRenderSurface;return h.source.alphaMode="premultiplied-alpha",this._popFilterData(),h}pop(){let t=this.renderer,o=this._popFilterData();if(o.skip)return;if(t.globalUniforms.pop(),t.renderTarget.finishRenderPass(),this._activeFilterData=o,this._applyFiltersToTexture(o,!1),o.blendRequired)E.returnTexture(o.backTexture);E.returnTexture(o.inputTexture)}getBackTexture(t,o,s){let{_resolution:l,format:c}=t.colorTexture.source,u=E.getOptimalTexture({width:o.width,height:o.height,resolution:l,format:c});return this._copyBackTexture(t,u,o,s)}_copyBackTexture(t,o,s,l){let c=o.source._resolution,{minX:u,minY:f}=s;if(l)u-=l.minX,f-=l.minY;u=Math.floor(u*c+1e-6),f=Math.floor(f*c+1e-6);let d=Math.min(Math.ceil(s.width*c),o.source.pixelWidth),h=Math.min(Math.ceil(s.height*c),o.source.pixelHeight);return this.renderer.renderTarget.copyToTexture(t,o,{x:u,y:f},{width:d,height:h},{x:0,y:0}),o}applyFilter(t,o,s,l){let c=this.renderer,u=this._activeFilterData,d=u.outputRenderSurface===s,h=this._findClosestFilterData(),g=h?h.inputTexture.source._resolution:c.renderTarget.rootRenderTarget.colorTexture.source._resolution,x=0,m=0;if(d&&h)x=h.bounds.minX,m=h.bounds.minY;this._updateFilterUniforms(o,s,u,x,m,g,d,l);let F=t.enabled?t:this._getPassthroughFilter();this._setupBindGroupsAndRender(F,o,c)}calculateSpriteMatrix(t,o){let s=this._activeFilterData,l=t.set(s.inputTexture._source.width,0,0,s.inputTexture._source.height,s.bounds.minX,s.bounds.minY),c=o.worldTransform.copyTo(r.shared),u=o.renderGroup||o.parentRenderGroup;if(u&&u.cacheToLocalTransform)c.prepend(u.cacheToLocalTransform);return c.invert(),l.prepend(c),l.scale(1/o.texture.orig.width,1/o.texture.orig.height),l.translate(o.anchor.x,o.anchor.y),l}destroy(){this._passthroughFilter?.destroy(!0),this._passthroughFilter=null,E.off("evict",this._unbindPassTextures,this),this._globalFilterBindGroup.destroy()}_unbindPassTextures(){let t=this._globalFilterBindGroup;t.setResourceUnwatched(i.EMPTY.source,1),t.setResourceUnwatched(i.EMPTY.source.style,2),t.setResourceUnwatched(i.EMPTY.source,3)}_getPassthroughFilter(){return this._passthroughFilter??(this._passthroughFilter=new M),this._passthroughFilter}_setupBindGroupsAndRender(t,o,s){if(s.renderPipes.uniformBatch){let l=s.renderPipes.uniformBatch.getUboResource(this._filterGlobalUniforms);this._globalFilterBindGroup.setResourceUnwatched(l,0)}else this._globalFilterBindGroup.setResourceUnwatched(this._filterGlobalUniforms,0);if(this._globalFilterBindGroup.setResourceUnwatched(o.source,1),this._globalFilterBindGroup.setResourceUnwatched(o.source.style,2),t.groups[0]=this._globalFilterBindGroup,s.encoder.draw({geometry:L,shader:t,state:t._state,topology:"triangle-list"}),s.type===P.WEBGL)s.renderTarget.finishRenderPass()}_setupFilterTextures(t,o,s,l){if(t.backTexture=i.EMPTY,t.inputTexture=E.getOptimalTexture({width:o.width,height:o.height,resolution:t.resolution,antialias:t.antialias}),t.blendRequired){s.renderTarget.finishRenderPass();let c=s.renderTarget.getRenderTarget(t.outputRenderSurface),u=c.colorTexture.source,f=E.getAlignedTexture(t.inputTexture,u._resolution,u.format);t.backTexture=this._copyBackTexture(c,f,o,l?.bounds)}s.renderTarget.bind({target:t.inputTexture,clear:!0}),s.globalUniforms.push({offset:o})}_updateFilterUniforms(t,o,s,l,c,u,f,d){let h=this._filterGlobalUniforms.uniforms,{uOutputFrame:g,uInputSize:x,uInputPixel:m,uInputClamp:F,uGlobalFrame:y,uOutputTexture:v}=h;if(f)g[0]=s.bounds.minX-l,g[1]=s.bounds.minY-c;else g[0]=0,g[1]=0;g[2]=t.frame.width,g[3]=t.frame.height,x[0]=t.source.width,x[1]=t.source.height,x[2]=1/x[0],x[3]=1/x[1],m[0]=t.source.pixelWidth,m[1]=t.source.pixelHeight,m[2]=1/m[0],m[3]=1/m[1],F[0]=.5*m[2],F[1]=.5*m[3],F[2]=t.frame.width*x[2]-.5*m[2],F[3]=t.frame.height*x[3]-.5*m[3];let S=this.renderer.renderTarget.rootRenderTarget.colorTexture;if(y[0]=l*u,y[1]=c*u,y[2]=S.source.width*u,y[3]=S.source.height*u,o instanceof i)o.source.resource=null;let _=this.renderer.renderTarget.getRenderTarget(o);if(this.renderer.renderTarget.bind({target:o,clear:!!d}),o instanceof i)v[0]=o.frame.width,v[1]=o.frame.height;else v[0]=_.width,v[1]=_.height;v[2]=_.isRoot?-1:1,this._filterGlobalUniforms.update()}_findClosestFilterData(){for(let t=this._filterStackIndex-1;t>=0;t--){let o=this._filterStack[t];if(!o.skip)return o}return null}_calculateFilterArea(t,o){if(t.renderables)k(t.renderables,o);else if(t.filterEffect.filterArea)o.clear(),o.addRect(t.filterEffect.filterArea),o.applyMatrix(t.container.worldTransform);else t.container.getFastGlobalBounds(!0,o);if(t.container){let l=(t.container.renderGroup||t.container.parentRenderGroup).cacheToLocalTransform;if(l)o.applyMatrix(l)}}_applyFiltersToTexture(t,o){let{inputTexture:s,bounds:l,filters:c,firstEnabledIndex:u,lastEnabledIndex:f}=t;if(this._globalFilterBindGroup.setResourceUnwatched(s.source.style,2),this._globalFilterBindGroup.setResourceUnwatched(t.backTexture.source,3),u===f)c[u].apply(this,s,t.outputRenderSurface,o);else{let d=t.inputTexture,h=E.getOptimalTexture({width:l.width,height:l.height,resolution:d.source._resolution}),g=h;for(let x=u;x<f;x++){let m=c[x];if(!m.enabled)continue;m.apply(this,d,g,!0);let F=d;d=g,g=F}c[f].apply(this,d,t.outputRenderSurface,o),E.returnTexture(h)}}_calculateFilterBounds(t,o,s,l,c){let u=this.renderer,{bounds:f,filters:d}=t,h=1/0,g=0,x=!0,m=!1,F=!1,y=!0,v=-1,S=-1;for(let _=0;_<d.length;_++){let b=d[_];if(!b.enabled)continue;if(v===-1)v=_;if(S=_,h=Math.min(h,b.resolution==="inherit"?l:b.resolution),g+=b.padding,b.antialias==="off")x=!1;else if(b.antialias==="inherit")x&&(x=s);if(!b.clipToViewport)y=!1;if(!(b.compatibleRenderers&u.type)){F=!1;break}if(b.blendRequired&&!(u.backBuffer?.useBackBuffer??!0)){n("Blend filter requires backBuffer on WebGL renderer to be enabled. Set `useBackBuffer: true` in the renderer options."),F=!1;break}F=!0,m||(m=b.blendRequired)}if(!F){t.skip=!0;return}if(y)f.fitBounds(0,o.width/l,0,o.height/l);if(f.scale(h).ceil().scale(1/h).pad((g|0)*c),!f.isPositive){t.skip=!0;return}t.antialias=x,t.resolution=h,t.blendRequired=m,t.firstEnabledIndex=v,t.lastEnabledIndex=S}_popFilterData(){return this._filterStackIndex--,this._filterStack[this._filterStackIndex]}_getPreviousFilterData(){for(let t=this._filterStackIndex-2;t>=0;t--){let o=this._filterStack[t];if(!o.skip)return o}return null}_pushFilterData(){let t=this._filterStack[this._filterStackIndex];if(!t)t=this._filterStack[this._filterStackIndex]=new q;return this._filterStackIndex++,t}}B.extension={type:[e.WebGLSystem,e.WebGPUSystem],name:"filter"};a.add(B,R);a.add(C);
