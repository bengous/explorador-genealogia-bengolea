import{e,l,r,o,E,i,C,y,ee,sn,F,oe,U,R,T,V}from"./chunk-1058bzs7.js";import{jt}from"./chunk-p4nb7nf6.js";var O=new r;function k(t,n){n.clear();let s=n.matrix;for(let a=0;a<t.length;a++){let c=t[a];if(c.globalDisplayStatus<7)continue;let u=c.renderGroup??c.parentRenderGroup;if(u?.isCachedAsTexture)n.matrix=O.copyFrom(u.textureOffsetInverseTransform).append(c.worldTransform);else if(u?._parentCacheAsTextureRenderGroup)n.matrix=O.copyFrom(u._parentCacheAsTextureRenderGroup.inverseWorldTransform).append(c.groupTransform);else n.matrix=c.worldTransform;n.addBounds(c.bounds)}return n.matrix=s,n}function A(t){return typeof t.getCanvasFilterString==="function"}class z{constructor(){this.skip=!1,this.useClip=!1,this.filters=null,this.container=null,this.bounds=new E,this.cssFilterString=""}}class P{constructor(t){this._filterStack=[],this._filterStackIndex=0,this._savedStates=[],this._alphaMultiplier=1,this._warnedFilterTypes=new Set,this.renderer=t}push(t){let n=this._pushFilterFrame(),s=t.filterEffect.filters;if(n.skip=!1,n.useClip=!1,n.filters=s,n.container=t.container,n.cssFilterString="",s.every((f)=>!f.enabled)){n.skip=!0;return}let a=[],c=1;for(let f of s){if(!f.enabled)continue;if(!A(f)){this._warnUnsupportedFilter(f);continue}let d=f.getCanvasFilterString();if(d===null){this._warnUnsupportedFilter(f);continue}if(d)a.push(d)}if(a.length===0&&c===1){n.skip=!0;return}n.cssFilterString=a.join(" "),this._calculateFilterArea(t,n.bounds),n.useClip=!!t.filterEffect.filterArea;let u=this.renderer.canvasContext.activeContext,p=u.filter||"none";if(this._savedStates.push({filter:p,alphaMultiplier:this._alphaMultiplier}),n.useClip&&Number.isFinite(n.bounds.width)&&Number.isFinite(n.bounds.height)&&n.bounds.width>0&&n.bounds.height>0){let f=this.renderer.canvasContext.activeResolution||1;u.save(),u.setTransform(1,0,0,1,0,0),u.beginPath(),u.rect(n.bounds.x*f,n.bounds.y*f,n.bounds.width*f,n.bounds.height*f),u.clip()}else n.useClip=!1;if(c!==1)this._alphaMultiplier*=c;if(n.cssFilterString)u.filter=p!=="none"?`${p} ${n.cssFilterString}`:n.cssFilterString}pop(){let t=this._popFilterFrame();if(t.skip)return;let n=this._savedStates.pop();if(!n)return;let s=this.renderer.canvasContext.activeContext;if(t.useClip)s.restore();else s.filter=n.filter;this._alphaMultiplier=n.alphaMultiplier}generateFilteredTexture({texture:t,filters:n}){if(!n?.length||n.every((g)=>!g.enabled))return t;let s=[],a=1;for(let g of n){if(!g.enabled)continue;if(!A(g)){this._warnUnsupportedFilter(g);continue}let b=g.getCanvasFilterString();if(b===null){this._warnUnsupportedFilter(g);continue}if(b)s.push(b)}if(s.length===0&&a===1)return t;let c=y.getCanvasSource(t);if(!c)return t;let u=t.frame,p=t.source._resolution??t.source.resolution??1,{width:f,height:d}=u,x=ee.getOptimalCanvasAndContext(f,d,p),{canvas:m,context:h}=x;if(h.setTransform(1,0,0,1,0,0),h.clearRect(0,0,m.width,m.height),s.length)h.filter=s.join(" ");if(a!==1)h.globalAlpha=a;let _=u.x*p,w=u.y*p,v=f*p,S=d*p;return h.drawImage(c,_,w,v,S,0,0,v,S),h.filter="none",h.globalAlpha=1,sn(m,f,d,p)}_calculateFilterArea(t,n){if(t.renderables)k(t.renderables,n);else if(t.filterEffect.filterArea)n.clear(),n.addRect(t.filterEffect.filterArea),n.applyMatrix(t.container.worldTransform);else t.container.getFastGlobalBounds(!0,n);if(t.container){let a=(t.container.renderGroup||t.container.parentRenderGroup)?.cacheToLocalTransform;if(a)n.applyMatrix(a)}}_warnUnsupportedFilter(t){let n=t?.constructor?.name||"Filter";if(this._warnedFilterTypes.has(n))return;this._warnedFilterTypes.add(n),console.warn(`CanvasRenderer: filter "${n}" is not supported in Canvas2D and will be skipped.`)}get alphaMultiplier(){return this._alphaMultiplier}_pushFilterFrame(){let t=this._filterStack[this._filterStackIndex];if(!t)t=this._filterStack[this._filterStackIndex]=new z;return this._filterStackIndex++,t}_popFilterFrame(){if(this._filterStackIndex<=0)return this._filterStack[0];return this._filterStackIndex--,this._filterStack[this._filterStackIndex]}destroy(){this._filterStack=null,this._savedStates=null,this._warnedFilterTypes=null,this._alphaMultiplier=1}}P.extension={type:[e.CanvasSystem],name:"filter"};class G{constructor(t){this._renderer=t}push(t,n,s){this._renderer.renderPipes.batch.break(s),s.add({renderPipeId:"filter",canBundle:!1,action:"pushFilter",container:n,filterEffect:t})}pop(t,n,s){this._renderer.renderPipes.batch.break(s),s.add({renderPipeId:"filter",action:"popFilter",canBundle:!1})}execute(t){if(t.action==="pushFilter")this._renderer.filter.push(t);else if(t.action==="popFilter")this._renderer.filter.pop()}destroy(){this._renderer=null}}G.extension={type:[e.WebGLPipes,e.WebGPUPipes,e.CanvasPipes],name:"filter"};var Y=`in vec2 aPosition;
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
`;var q=`in vec2 vTextureCoord;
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
`;class M extends jt{constructor(){let t=oe.from({vertex:{source:I,entryPoint:"mainVertex"},fragment:{source:I,entryPoint:"mainFragment"},name:"passthrough-filter"}),n=F.from({vertex:Y,fragment:q,name:"passthrough-filter"});super({gpuProgram:t,glProgram:n})}}var L=new V({attributes:{aPosition:{buffer:new Float32Array([0,0,1,0,1,1,0,1]),format:"float32x2",stride:8,offset:0}},indexBuffer:new Uint32Array([0,1,2,0,2,3])});class W{constructor(){this.skip=!1,this.inputTexture=null,this.backTexture=null,this.filters=null,this.bounds=new E,this.container=null,this.blendRequired=!1,this.outputRenderSurface=null,this.firstEnabledIndex=-1,this.lastEnabledIndex=-1}}class B{constructor(t){this._filterStackIndex=0,this._filterStack=[],this._filterGlobalUniforms=new T({uInputSize:{value:new Float32Array(4),type:"vec4<f32>"},uInputPixel:{value:new Float32Array(4),type:"vec4<f32>"},uInputClamp:{value:new Float32Array(4),type:"vec4<f32>"},uOutputFrame:{value:new Float32Array(4),type:"vec4<f32>"},uGlobalFrame:{value:new Float32Array(4),type:"vec4<f32>"},uOutputTexture:{value:new Float32Array(4),type:"vec4<f32>"}}),this._globalFilterBindGroup=new U({}),this.renderer=t}init(){C.on("evict",this._unbindPassTextures,this)}get activeBackTexture(){return this._activeFilterData?.backTexture}push(t){let n=this.renderer,s=t.filterEffect.filters,a=this._pushFilterData();a.skip=!1,a.filters=s,a.container=t.container,a.outputRenderSurface=n.renderTarget.renderSurface;let c=n.renderTarget.renderTarget.colorTexture.source,{resolution:u,antialias:p}=c;if(s.every((x)=>!x.enabled)){a.skip=!0;return}let f=a.bounds;if(this._calculateFilterArea(t,f),this._calculateFilterBounds(a,n.renderTarget.rootViewPort,p,u,1),a.skip)return;let d=this._getPreviousFilterData();this._setupFilterTextures(a,f,n,d)}generateFilteredTexture({texture:t,filters:n}){if(n.every((x)=>!x.enabled))return t;let s=this._pushFilterData();this._activeFilterData=s,s.skip=!1,s.filters=n;let a=t.source,{resolution:c,antialias:u}=a,p=s.bounds;if(p.clear(),p.addRect(t.frame),this._calculateFilterBounds(s,p.rectangle,u,c,0),s.skip)return this._popFilterData(),t;s.outputRenderSurface=C.getOptimalTexture({width:p.width,height:p.height,resolution:s.resolution,antialias:s.antialias}),s.backTexture=i.EMPTY,s.inputTexture=t,this.renderer.renderTarget.finishRenderPass(),this._applyFiltersToTexture(s,!0),this._unbindPassTextures();let d=s.outputRenderSurface;return d.source.alphaMode="premultiplied-alpha",this._popFilterData(),d}pop(){let t=this.renderer,n=this._popFilterData();if(n.skip)return;if(t.globalUniforms.pop(),t.renderTarget.finishRenderPass(),this._activeFilterData=n,this._applyFiltersToTexture(n,!1),n.blendRequired)C.returnTexture(n.backTexture);C.returnTexture(n.inputTexture)}getBackTexture(t,n,s){let{_resolution:a,format:c}=t.colorTexture.source,u=C.getOptimalTexture({width:n.width,height:n.height,resolution:a,format:c});return this._copyBackTexture(t,u,n,s)}_copyBackTexture(t,n,s,a){let c=n.source._resolution,{minX:u,minY:p}=s;if(a)u-=a.minX,p-=a.minY;u=Math.floor(u*c+1e-6),p=Math.floor(p*c+1e-6);let f=Math.min(Math.ceil(s.width*c),n.source.pixelWidth),d=Math.min(Math.ceil(s.height*c),n.source.pixelHeight);return this.renderer.renderTarget.copyToTexture(t,n,{x:u,y:p},{width:f,height:d},{x:0,y:0}),n}applyFilter(t,n,s,a){let c=this.renderer,u=this._activeFilterData,f=u.outputRenderSurface===s,d=this._findClosestFilterData(),x=d?d.inputTexture.source._resolution:c.renderTarget.rootRenderTarget.colorTexture.source._resolution,m=0,h=0;if(f&&d)m=d.bounds.minX,h=d.bounds.minY;this._updateFilterUniforms(n,s,u,m,h,x,f,a);let _=t.enabled?t:this._getPassthroughFilter();this._setupBindGroupsAndRender(_,n,c)}calculateSpriteMatrix(t,n){let s=this._activeFilterData,a=t.set(s.inputTexture._source.width,0,0,s.inputTexture._source.height,s.bounds.minX,s.bounds.minY),c=n.worldTransform.copyTo(r.shared),u=n.renderGroup||n.parentRenderGroup;if(u&&u.cacheToLocalTransform)c.prepend(u.cacheToLocalTransform);return c.invert(),a.prepend(c),a.scale(1/n.texture.orig.width,1/n.texture.orig.height),a.translate(n.anchor.x,n.anchor.y),a}destroy(){this._passthroughFilter?.destroy(!0),this._passthroughFilter=null,C.off("evict",this._unbindPassTextures,this),this._globalFilterBindGroup.destroy()}_unbindPassTextures(){let t=this._globalFilterBindGroup;t.setResourceUnwatched(i.EMPTY.source,1),t.setResourceUnwatched(i.EMPTY.source.style,2),t.setResourceUnwatched(i.EMPTY.source,3)}_getPassthroughFilter(){return this._passthroughFilter??(this._passthroughFilter=new M),this._passthroughFilter}_setupBindGroupsAndRender(t,n,s){if(s.renderPipes.uniformBatch){let a=s.renderPipes.uniformBatch.getUboResource(this._filterGlobalUniforms);this._globalFilterBindGroup.setResourceUnwatched(a,0)}else this._globalFilterBindGroup.setResourceUnwatched(this._filterGlobalUniforms,0);if(this._globalFilterBindGroup.setResourceUnwatched(n.source,1),this._globalFilterBindGroup.setResourceUnwatched(n.source.style,2),t.groups[0]=this._globalFilterBindGroup,s.encoder.draw({geometry:L,shader:t,state:t._state,topology:"triangle-list"}),s.type===R.WEBGL)s.renderTarget.finishRenderPass()}_setupFilterTextures(t,n,s,a){if(t.backTexture=i.EMPTY,t.inputTexture=C.getOptimalTexture({width:n.width,height:n.height,resolution:t.resolution,antialias:t.antialias}),t.blendRequired){s.renderTarget.finishRenderPass();let c=s.renderTarget.getRenderTarget(t.outputRenderSurface),u=c.colorTexture.source,p=C.getAlignedTexture(t.inputTexture,u._resolution,u.format);t.backTexture=this._copyBackTexture(c,p,n,a?.bounds)}s.renderTarget.bind({target:t.inputTexture,clear:!0}),s.globalUniforms.push({offset:n})}_updateFilterUniforms(t,n,s,a,c,u,p,f){let d=this._filterGlobalUniforms.uniforms,{uOutputFrame:x,uInputSize:m,uInputPixel:h,uInputClamp:_,uGlobalFrame:w,uOutputTexture:v}=d;if(p)x[0]=s.bounds.minX-a,x[1]=s.bounds.minY-c;else x[0]=0,x[1]=0;x[2]=t.frame.width,x[3]=t.frame.height,m[0]=t.source.width,m[1]=t.source.height,m[2]=1/m[0],m[3]=1/m[1],h[0]=t.source.pixelWidth,h[1]=t.source.pixelHeight,h[2]=1/h[0],h[3]=1/h[1],_[0]=.5*h[2],_[1]=.5*h[3],_[2]=t.frame.width*m[2]-.5*h[2],_[3]=t.frame.height*m[3]-.5*h[3];let S=this.renderer.renderTarget.rootRenderTarget.colorTexture;if(w[0]=a*u,w[1]=c*u,w[2]=S.source.width*u,w[3]=S.source.height*u,n instanceof i)n.source.resource=null;let g=this.renderer.renderTarget.getRenderTarget(n);if(this.renderer.renderTarget.bind({target:n,clear:!!f}),n instanceof i)v[0]=n.frame.width,v[1]=n.frame.height;else v[0]=g.width,v[1]=g.height;v[2]=g.isRoot?-1:1,this._filterGlobalUniforms.update()}_findClosestFilterData(){for(let t=this._filterStackIndex-1;t>=0;t--){let n=this._filterStack[t];if(!n.skip)return n}return null}_calculateFilterArea(t,n){if(t.renderables)k(t.renderables,n);else if(t.filterEffect.filterArea)n.clear(),n.addRect(t.filterEffect.filterArea),n.applyMatrix(t.container.worldTransform);else t.container.getFastGlobalBounds(!0,n);if(t.container){let a=(t.container.renderGroup||t.container.parentRenderGroup).cacheToLocalTransform;if(a)n.applyMatrix(a)}}_applyFiltersToTexture(t,n){let{inputTexture:s,bounds:a,filters:c,firstEnabledIndex:u,lastEnabledIndex:p}=t;if(this._globalFilterBindGroup.setResourceUnwatched(s.source.style,2),this._globalFilterBindGroup.setResourceUnwatched(t.backTexture.source,3),u===p)c[u].apply(this,s,t.outputRenderSurface,n);else{let f=t.inputTexture,d=C.getOptimalTexture({width:a.width,height:a.height,resolution:f.source._resolution}),x=d;for(let m=u;m<p;m++){let h=c[m];if(!h.enabled)continue;h.apply(this,f,x,!0);let _=f;f=x,x=_}c[p].apply(this,f,t.outputRenderSurface,n),C.returnTexture(d)}}_calculateFilterBounds(t,n,s,a,c){let u=this.renderer,{bounds:p,filters:f}=t,d=1/0,x=0,m=!0,h=!1,_=!1,w=!0,v=-1,S=-1;for(let g=0;g<f.length;g++){let b=f[g];if(!b.enabled)continue;if(v===-1)v=g;if(S=g,d=Math.min(d,b.resolution==="inherit"?a:b.resolution),x+=b.padding,b.antialias==="off")m=!1;else if(b.antialias==="inherit")m&&(m=s);if(!b.clipToViewport)w=!1;if(!(b.compatibleRenderers&u.type)){_=!1;break}if(b.blendRequired&&!(u.backBuffer?.useBackBuffer??!0)){o("Blend filter requires backBuffer on WebGL renderer to be enabled. Set `useBackBuffer: true` in the renderer options."),_=!1;break}_=!0,h||(h=b.blendRequired)}if(!_){t.skip=!0;return}if(w)p.fitBounds(0,n.width/a,0,n.height/a);if(p.scale(d).ceil().scale(1/d).pad((x|0)*c),!p.isPositive){t.skip=!0;return}t.antialias=m,t.resolution=d,t.blendRequired=h,t.firstEnabledIndex=v,t.lastEnabledIndex=S}_popFilterData(){return this._filterStackIndex--,this._filterStack[this._filterStackIndex]}_getPreviousFilterData(){for(let t=this._filterStackIndex-2;t>=0;t--){let n=this._filterStack[t];if(!n.skip)return n}return null}_pushFilterData(){let t=this._filterStack[this._filterStackIndex];if(!t)t=this._filterStack[this._filterStackIndex]=new W;return this._filterStackIndex++,t}}B.extension={type:[e.WebGLSystem,e.WebGPUSystem],name:"filter"};l.add(B,P);l.add(G);
