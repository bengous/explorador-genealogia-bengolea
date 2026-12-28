import{e,l,r,o,T,i,C,p,Z,en,G,J,L,R,E,Y}from"./chunk-0anbq76g.js";import{$t}from"./chunk-bspxtxxb.js";var U=new r;function S(t,n){n.clear();let s=n.matrix;for(let a=0;a<t.length;a++){let c=t[a];if(c.globalDisplayStatus<7)continue;let u=c.renderGroup??c.parentRenderGroup;if(u?.isCachedAsTexture)n.matrix=U.copyFrom(u.textureOffsetInverseTransform).append(c.worldTransform);else if(u?._parentCacheAsTextureRenderGroup)n.matrix=U.copyFrom(u._parentCacheAsTextureRenderGroup.inverseWorldTransform).append(c.groupTransform);else n.matrix=c.worldTransform;n.addBounds(c.bounds)}return n.matrix=s,n}function O(t){return typeof t.getCanvasFilterString==="function"}class A{constructor(){this.skip=!1,this.useClip=!1,this.filters=null,this.container=null,this.bounds=new T,this.cssFilterString=""}}class k{constructor(t){this._filterStack=[],this._filterStackIndex=0,this._savedStates=[],this._alphaMultiplier=1,this._warnedFilterTypes=new Set,this.renderer=t}push(t){let n=this._pushFilterFrame(),s=t.filterEffect.filters;if(n.skip=!1,n.useClip=!1,n.filters=s,n.container=t.container,n.cssFilterString="",s.every((d)=>!d.enabled)){n.skip=!0;return}let a=[],c=1;for(let d of s){if(!d.enabled)continue;if(!O(d)){this._warnUnsupportedFilter(d);continue}let h=d.getCanvasFilterString();if(h===null){this._warnUnsupportedFilter(d);continue}if(h)a.push(h)}if(a.length===0&&c===1){n.skip=!0;return}n.cssFilterString=a.join(" "),this._calculateFilterArea(t,n.bounds),n.useClip=!!t.filterEffect.filterArea;let u=this.renderer.canvasContext.activeContext,f=u.filter||"none";if(this._savedStates.push({filter:f,alphaMultiplier:this._alphaMultiplier}),n.useClip&&Number.isFinite(n.bounds.width)&&Number.isFinite(n.bounds.height)&&n.bounds.width>0&&n.bounds.height>0){let d=this.renderer.canvasContext.activeResolution||1;u.save(),u.setTransform(1,0,0,1,0,0),u.beginPath(),u.rect(n.bounds.x*d,n.bounds.y*d,n.bounds.width*d,n.bounds.height*d),u.clip()}else n.useClip=!1;if(c!==1)this._alphaMultiplier*=c;if(n.cssFilterString)u.filter=f!=="none"?`${f} ${n.cssFilterString}`:n.cssFilterString}pop(){let t=this._popFilterFrame();if(t.skip)return;let n=this._savedStates.pop();if(!n)return;let s=this.renderer.canvasContext.activeContext;if(t.useClip)s.restore();else s.filter=n.filter;this._alphaMultiplier=n.alphaMultiplier}generateFilteredTexture({texture:t,filters:n}){if(!n?.length||n.every((_)=>!_.enabled))return t;let s=[],a=1;for(let _ of n){if(!_.enabled)continue;if(!O(_)){this._warnUnsupportedFilter(_);continue}let b=_.getCanvasFilterString();if(b===null){this._warnUnsupportedFilter(_);continue}if(b)s.push(b)}if(s.length===0&&a===1)return t;let c=p.getCanvasSource(t);if(!c)return t;let u=t.frame,f=t.source._resolution??t.source.resolution??1,{width:d,height:h}=u,g=Z.getOptimalCanvasAndContext(d,h,f),{canvas:x,context:m}=g;if(m.setTransform(1,0,0,1,0,0),m.clearRect(0,0,x.width,x.height),s.length)m.filter=s.join(" ");if(a!==1)m.globalAlpha=a;let F=u.x*f,y=u.y*f,v=d*f,w=h*f;return m.drawImage(c,F,y,v,w,0,0,v,w),m.filter="none",m.globalAlpha=1,en(x,d,h,f)}_calculateFilterArea(t,n){if(t.renderables)S(t.renderables,n);else if(t.filterEffect.filterArea)n.clear(),n.addRect(t.filterEffect.filterArea),n.applyMatrix(t.container.worldTransform);else t.container.getFastGlobalBounds(!0,n);if(t.container){let a=(t.container.renderGroup||t.container.parentRenderGroup)?.cacheToLocalTransform;if(a)n.applyMatrix(a)}}_warnUnsupportedFilter(t){let n=t?.constructor?.name||"Filter";if(this._warnedFilterTypes.has(n))return;this._warnedFilterTypes.add(n),console.warn(`CanvasRenderer: filter "${n}" is not supported in Canvas2D and will be skipped.`)}get alphaMultiplier(){return this._alphaMultiplier}_pushFilterFrame(){let t=this._filterStack[this._filterStackIndex];if(!t)t=this._filterStack[this._filterStackIndex]=new A;return this._filterStackIndex++,t}_popFilterFrame(){if(this._filterStackIndex<=0)return this._filterStack[0];return this._filterStackIndex--,this._filterStack[this._filterStackIndex]}destroy(){this._filterStack=null,this._savedStates=null,this._warnedFilterTypes=null,this._alphaMultiplier=1}}k.extension={type:[e.CanvasSystem],name:"filter"};class P{constructor(t){this._renderer=t}push(t,n,s){this._renderer.renderPipes.batch.break(s),s.add({renderPipeId:"filter",canBundle:!1,action:"pushFilter",container:n,filterEffect:t})}pop(t,n,s){this._renderer.renderPipes.batch.break(s),s.add({renderPipeId:"filter",action:"popFilter",canBundle:!1})}execute(t){if(t.action==="pushFilter")this._renderer.filter.push(t);else if(t.action==="popFilter")this._renderer.filter.pop()}destroy(){this._renderer=null}}P.extension={type:[e.WebGLPipes,e.WebGPUPipes,e.CanvasPipes],name:"filter"};var z=`in vec2 aPosition;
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
`;var V=`in vec2 vTextureCoord;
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
`;class M extends $t{constructor(){let t=J.from({vertex:{source:I,entryPoint:"mainVertex"},fragment:{source:I,entryPoint:"mainFragment"},name:"passthrough-filter"}),n=G.from({vertex:z,fragment:V,name:"passthrough-filter"});super({gpuProgram:t,glProgram:n})}}var W=new Y({attributes:{aPosition:{buffer:new Float32Array([0,0,1,0,1,1,0,1]),format:"float32x2",stride:8,offset:0}},indexBuffer:new Uint32Array([0,1,2,0,2,3])});class q{constructor(){this.skip=!1,this.inputTexture=null,this.backTexture=null,this.filters=null,this.bounds=new T,this.container=null,this.blendRequired=!1,this.outputRenderSurface=null,this.firstEnabledIndex=-1,this.lastEnabledIndex=-1}}class B{constructor(t){this._filterStackIndex=0,this._filterStack=[],this._filterGlobalUniforms=new E({uInputSize:{value:new Float32Array(4),type:"vec4<f32>"},uInputPixel:{value:new Float32Array(4),type:"vec4<f32>"},uInputClamp:{value:new Float32Array(4),type:"vec4<f32>"},uOutputFrame:{value:new Float32Array(4),type:"vec4<f32>"},uGlobalFrame:{value:new Float32Array(4),type:"vec4<f32>"},uOutputTexture:{value:new Float32Array(4),type:"vec4<f32>"}}),this._globalFilterBindGroup=new L({}),this.renderer=t}init(){C.on("evict",this._unbindPassTextures,this)}get activeBackTexture(){return this._activeFilterData?.backTexture}push(t){let n=this.renderer,s=t.filterEffect.filters,a=this._pushFilterData();a.skip=!1,a.filters=s,a.container=t.container,a.outputRenderSurface=n.renderTarget.renderSurface;let c=n.renderTarget.renderTarget.colorTexture.source,{resolution:u,antialias:f}=c;if(s.every((g)=>!g.enabled)){a.skip=!0;return}let d=a.bounds;if(this._calculateFilterArea(t,d),this._calculateFilterBounds(a,n.renderTarget.rootViewPort,f,u,1),a.skip)return;let h=this._getPreviousFilterData();this._setupFilterTextures(a,d,n,h)}generateFilteredTexture({texture:t,filters:n}){if(n.every((g)=>!g.enabled))return t;let s=this._pushFilterData();this._activeFilterData=s,s.skip=!1,s.filters=n;let a=t.source,{resolution:c,antialias:u}=a,f=s.bounds;if(f.clear(),f.addRect(t.frame),this._calculateFilterBounds(s,f.rectangle,u,c,0),s.skip)return this._popFilterData(),t;s.outputRenderSurface=C.getOptimalTexture({width:f.width,height:f.height,resolution:s.resolution,antialias:s.antialias}),s.backTexture=i.EMPTY,s.inputTexture=t,this.renderer.renderTarget.finishRenderPass(),this._applyFiltersToTexture(s,!0),this._unbindPassTextures();let h=s.outputRenderSurface;return h.source.alphaMode="premultiplied-alpha",this._popFilterData(),h}pop(){let t=this.renderer,n=this._popFilterData();if(n.skip)return;if(t.globalUniforms.pop(),t.renderTarget.finishRenderPass(),this._activeFilterData=n,this._applyFiltersToTexture(n,!1),n.blendRequired)C.returnTexture(n.backTexture);C.returnTexture(n.inputTexture)}getBackTexture(t,n,s){let{_resolution:a,format:c}=t.colorTexture.source,u=C.getOptimalTexture({width:n.width,height:n.height,resolution:a,format:c});return this._copyBackTexture(t,u,n,s)}_copyBackTexture(t,n,s,a){let c=n.source._resolution,{minX:u,minY:f}=s;if(a)u-=a.minX,f-=a.minY;u=Math.floor(u*c+1e-6),f=Math.floor(f*c+1e-6);let d=Math.min(Math.ceil(s.width*c),n.source.pixelWidth),h=Math.min(Math.ceil(s.height*c),n.source.pixelHeight);return this.renderer.renderTarget.copyToTexture(t,n,{x:u,y:f},{width:d,height:h},{x:0,y:0}),n}applyFilter(t,n,s,a){let c=this.renderer,u=this._activeFilterData,d=u.outputRenderSurface===s,h=this._findClosestFilterData(),g=h?h.inputTexture.source._resolution:c.renderTarget.rootRenderTarget.colorTexture.source._resolution,x=0,m=0;if(d&&h)x=h.bounds.minX,m=h.bounds.minY;this._updateFilterUniforms(n,s,u,x,m,g,d,a);let F=t.enabled?t:this._getPassthroughFilter();this._setupBindGroupsAndRender(F,n,c)}calculateSpriteMatrix(t,n){let s=this._activeFilterData,a=t.set(s.inputTexture._source.width,0,0,s.inputTexture._source.height,s.bounds.minX,s.bounds.minY),c=n.worldTransform.copyTo(r.shared),u=n.renderGroup||n.parentRenderGroup;if(u&&u.cacheToLocalTransform)c.prepend(u.cacheToLocalTransform);return c.invert(),a.prepend(c),a.scale(1/n.texture.orig.width,1/n.texture.orig.height),a.translate(n.anchor.x,n.anchor.y),a}destroy(){this._passthroughFilter?.destroy(!0),this._passthroughFilter=null,C.off("evict",this._unbindPassTextures,this),this._globalFilterBindGroup.destroy()}_unbindPassTextures(){let t=this._globalFilterBindGroup;t.setResourceUnwatched(i.EMPTY.source,1),t.setResourceUnwatched(i.EMPTY.source.style,2),t.setResourceUnwatched(i.EMPTY.source,3)}_getPassthroughFilter(){return this._passthroughFilter??(this._passthroughFilter=new M),this._passthroughFilter}_setupBindGroupsAndRender(t,n,s){if(s.renderPipes.uniformBatch){let a=s.renderPipes.uniformBatch.getUboResource(this._filterGlobalUniforms);this._globalFilterBindGroup.setResourceUnwatched(a,0)}else this._globalFilterBindGroup.setResourceUnwatched(this._filterGlobalUniforms,0);if(this._globalFilterBindGroup.setResourceUnwatched(n.source,1),this._globalFilterBindGroup.setResourceUnwatched(n.source.style,2),t.groups[0]=this._globalFilterBindGroup,s.encoder.draw({geometry:W,shader:t,state:t._state,topology:"triangle-list"}),s.type===R.WEBGL)s.renderTarget.finishRenderPass()}_setupFilterTextures(t,n,s,a){if(t.backTexture=i.EMPTY,t.inputTexture=C.getOptimalTexture({width:n.width,height:n.height,resolution:t.resolution,antialias:t.antialias}),t.blendRequired){s.renderTarget.finishRenderPass();let c=s.renderTarget.getRenderTarget(t.outputRenderSurface),u=c.colorTexture.source,f=C.getAlignedTexture(t.inputTexture,u._resolution,u.format);t.backTexture=this._copyBackTexture(c,f,n,a?.bounds)}s.renderTarget.bind({target:t.inputTexture,clear:!0}),s.globalUniforms.push({offset:n})}_updateFilterUniforms(t,n,s,a,c,u,f,d){let h=this._filterGlobalUniforms.uniforms,{uOutputFrame:g,uInputSize:x,uInputPixel:m,uInputClamp:F,uGlobalFrame:y,uOutputTexture:v}=h;if(f)g[0]=s.bounds.minX-a,g[1]=s.bounds.minY-c;else g[0]=0,g[1]=0;g[2]=t.frame.width,g[3]=t.frame.height,x[0]=t.source.width,x[1]=t.source.height,x[2]=1/x[0],x[3]=1/x[1],m[0]=t.source.pixelWidth,m[1]=t.source.pixelHeight,m[2]=1/m[0],m[3]=1/m[1],F[0]=.5*m[2],F[1]=.5*m[3],F[2]=t.frame.width*x[2]-.5*m[2],F[3]=t.frame.height*x[3]-.5*m[3];let w=this.renderer.renderTarget.rootRenderTarget.colorTexture;if(y[0]=a*u,y[1]=c*u,y[2]=w.source.width*u,y[3]=w.source.height*u,n instanceof i)n.source.resource=null;let _=this.renderer.renderTarget.getRenderTarget(n);if(this.renderer.renderTarget.bind({target:n,clear:!!d}),n instanceof i)v[0]=n.frame.width,v[1]=n.frame.height;else v[0]=_.width,v[1]=_.height;v[2]=_.isRoot?-1:1,this._filterGlobalUniforms.update()}_findClosestFilterData(){for(let t=this._filterStackIndex-1;t>=0;t--){let n=this._filterStack[t];if(!n.skip)return n}return null}_calculateFilterArea(t,n){if(t.renderables)S(t.renderables,n);else if(t.filterEffect.filterArea)n.clear(),n.addRect(t.filterEffect.filterArea),n.applyMatrix(t.container.worldTransform);else t.container.getFastGlobalBounds(!0,n);if(t.container){let a=(t.container.renderGroup||t.container.parentRenderGroup).cacheToLocalTransform;if(a)n.applyMatrix(a)}}_applyFiltersToTexture(t,n){let{inputTexture:s,bounds:a,filters:c,firstEnabledIndex:u,lastEnabledIndex:f}=t;if(this._globalFilterBindGroup.setResourceUnwatched(s.source.style,2),this._globalFilterBindGroup.setResourceUnwatched(t.backTexture.source,3),u===f)c[u].apply(this,s,t.outputRenderSurface,n);else{let d=t.inputTexture,h=C.getOptimalTexture({width:a.width,height:a.height,resolution:d.source._resolution}),g=h;for(let x=u;x<f;x++){let m=c[x];if(!m.enabled)continue;m.apply(this,d,g,!0);let F=d;d=g,g=F}c[f].apply(this,d,t.outputRenderSurface,n),C.returnTexture(h)}}_calculateFilterBounds(t,n,s,a,c){let u=this.renderer,{bounds:f,filters:d}=t,h=1/0,g=0,x=!0,m=!1,F=!1,y=!0,v=-1,w=-1;for(let _=0;_<d.length;_++){let b=d[_];if(!b.enabled)continue;if(v===-1)v=_;if(w=_,h=Math.min(h,b.resolution==="inherit"?a:b.resolution),g+=b.padding,b.antialias==="off")x=!1;else if(b.antialias==="inherit")x&&(x=s);if(!b.clipToViewport)y=!1;if(!(b.compatibleRenderers&u.type)){F=!1;break}if(b.blendRequired&&!(u.backBuffer?.useBackBuffer??!0)){o("Blend filter requires backBuffer on WebGL renderer to be enabled. Set `useBackBuffer: true` in the renderer options."),F=!1;break}F=!0,m||(m=b.blendRequired)}if(!F){t.skip=!0;return}if(y)f.fitBounds(0,n.width/a,0,n.height/a);if(f.scale(h).ceil().scale(1/h).pad((g|0)*c),!f.isPositive){t.skip=!0;return}t.antialias=x,t.resolution=h,t.blendRequired=m,t.firstEnabledIndex=v,t.lastEnabledIndex=w}_popFilterData(){return this._filterStackIndex--,this._filterStack[this._filterStackIndex]}_getPreviousFilterData(){for(let t=this._filterStackIndex-2;t>=0;t--){let n=this._filterStack[t];if(!n.skip)return n}return null}_pushFilterData(){let t=this._filterStack[this._filterStackIndex];if(!t)t=this._filterStack[this._filterStackIndex]=new q;return this._filterStackIndex++,t}}B.extension={type:[e.WebGLSystem,e.WebGPUSystem],name:"filter"};l.add(B,k);l.add(P);
