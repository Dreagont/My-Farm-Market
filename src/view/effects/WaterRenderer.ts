import { Container, defaultFilterVert, Filter, GlProgram, Sprite } from 'pixi.js';
import type { Lookup } from '../assets/BundleManager';

// This ROI renders into a native target before camera scaling. UVs cannot reach the banks or UI.
const fragment = `
in vec2 vTextureCoord;
out vec4 finalColor;
uniform sampler2D uTexture;
uniform highp vec4 uInputSize;
uniform float uTime;
void main(){
  vec2 p=floor(vTextureCoord*uInputSize.xy);
  float flow=sin(uTime*1.5+p.y*.22)+cos(p.y*.17-uTime);
  float mask=step(13.,p.x)*step(p.x,50.);
  vec2 uv=vTextureCoord+vec2(flow*.25*mask,0.)*uInputSize.zw;
  vec4 bed=texture(uTexture,uv);
  float band=mod(p.y-floor(uTime*4.),23.);
  float wave=step(0.85,sin(floor(p.x/4.)+band*.42+uTime*.4));
  float strip=(1.-step(13.,p.x))*step(0.1,sin(p.y*.55+uTime))*step(p.y,58.);
  float ripple=step(.84,cos(length(p-vec2(39.,65.))*.9-uTime*4.))*(1.-step(11.,length(p-vec2(39.,65.))));
  finalColor=vec4(mix(bed.rgb,vec3(.07,.26,.28),.42*strip)+vec3(.05,.12,.13)*(wave+ripple),bed.a);
}`;
const program = () => GlProgram.from({ vertex: defaultFilterVert, fragment });

// Probe the same preprocessed sources as the filter. A driver can reject a link
// even when high precision is advertised. Pixi's diagnostic alone is insufficient.
export function supportsFlow(gl: WebGLRenderingContext) {
  const source = program();
  const probe = gl.createProgram();
  if (!probe) return false;
  try {
    for (const [type, src] of [
      [gl.VERTEX_SHADER, source.vertex],
      [gl.FRAGMENT_SHADER, source.fragment],
    ] as const) {
      const shader = gl.createShader(type);
      if (!shader || !src) return false;
      gl.shaderSource(shader, src);
      gl.compileShader(shader);
      gl.attachShader(probe, shader);
      gl.deleteShader(shader);
    }
    gl.linkProgram(probe);
    return !!gl.getProgramParameter(probe, gl.LINK_STATUS);
  } finally {
    gl.deleteProgram(probe);
  }
}

export class WaterRenderer {
  readonly layer = new Container();
  private frames: ((time: number) => void)[] = [];
  private filter?: Filter;
  constructor(texture: Lookup, medium: boolean, rain: boolean, rows = 12) {
    const channel = this.layer.addChild(new Container());
    const banks = this.layer.addChild(new Container());
    for (let j = 0; j < rows; j++)
      for (let x = 0; x < 4; x++) {
        const edge = x === 0 || x === 3;
        const tile = (parent: Container, name: string) => {
          const choices = [0, 1, 2, 3].map((i) => texture('terrain.' + name, i));
          const s = parent.addChild(new Sprite(choices[0]));
          s.position.set(x * 16, j * 16);
          this.frames.push((t) => {
            s.texture = choices[(Math.floor(t * 8) + x) % 4]!;
          });
        };
        tile(channel, edge ? 'water_shallow' : 'water_deep');
        if (edge) tile(banks, x ? 'riverbank_e' : 'riverbank_w');
      }
    if (medium) {
      this.filter = new Filter({
        glProgram: program(),
        resources: { water: { uTime: { value: 0, type: 'f32' } } },
      });
      channel.filters = [this.filter];
      this.frames.push((t) => {
        this.filter!.resources.water.uniforms.uTime = Math.floor(t * 30) / 30;
      });
    }
    for (let offset = 0; offset < rows * 16; offset += 192)
      for (const [x, localY] of [
        [15, 8],
        [39, 38],
        [25, 81],
        [41, 155],
        [16, 172],
      ] as const) {
        const y = localY + offset;
        if (y + 16 > rows * 16) continue;
        const s = this.layer.addChild(new Sprite(texture('fx.glint')));
        s.position.set(x, y);
        this.frames.push((t) => {
          s.alpha = 0.55 + 0.44 * Math.sin(t * 4 + x);
        });
        if (rain && y > 10) {
          const ring = this.layer.addChild(new Sprite(texture('fx.ripple')));
          ring.position.set(x - 3, y - 8);
          this.frames.push((t) => {
            ring.texture = texture('fx.ripple', Math.floor(t * 4 + x) % 2);
          });
        }
      }
    this.layer.x = 208;
  }
  tick(t: number) {
    for (const update of this.frames) update(t % 120);
  }
  destroy() {
    this.filter?.destroy();
  }
}
