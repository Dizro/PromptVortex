// Array of prompts for desktop text
const desktopText = `/imagine close up, modern cowboy on a ranch, his eyes are filled with the cosmos, realistic
    /imagine city areal perspective. streets glowing, concrete architecture, green roofs, people on the streets
    /imagine the beginning of the universe by Monet
    /imagine looking up a never ending staircase by Jean Giraud Moebius
    /imagine abstract, cycle, organic, powerful, behance
    /imagine gorgeous bouquet still life painting in the style of Odilon Redon and Henri Fantin-Latour
    /imagine a warm sunny beach near an ocean full of pikachu's
    /imagine 3d render of gold rings, geometric, circles, triangles, psychedelic, infinity pool, eccojams, vaporwave, oneohtrix point never, golden hour, glossy reflections and light rays, portals into other worlds
    /imagine intricate jungle landscape by albrecht durer, henri rousseau, pieter brueghel the elder, mattisse
    /imagine cyberpunk cat rabbit hacker, googles, anime style
    /imagine banana with glasses dancing, ghibli style
    /imagine corgis dancing in vibrant victorian dresses, Rococo style, in a large luxurious ballroom
    /imagine A wise/meditating/fantasy wizard sitting in complex/intricate meadow with mountains/fields, painted by Japanese artist Koji Miromoto using detailed/hyperfine/lineart/print black paper ink techniques and exotic glowy psychedelic ink, autochrome colors/style. Stylized/detailed/textured, gradients, graduated colors, fine line details.
    /imagine 1960s illustration of the beginning of life on Earth
    /imagine commodore 1351 mouse. 80s sythwave style. hyper realistic
    /imagine map of steampunk desert
    /imagine francisco goya scene oil painting watercolor sci-fi science fiction cyberpunk time machine
    /imagine Portrait of a cyber glitch sorceress causing video corruption with her magic
    /imagine a realistic ancient temple, crumbling stone, vines, extreme detail, statues, octane render, volumetric fog, realistic lighting, reflections
    /imagine giant red crystals in a desert with two suns
    /imagine Robin Williams in the style of John Allison
    /imagine standing in front of a castle
    /imagine a professional photorealistic Portrait of an Astronaut by Peter Mohrbacher,Shaun Tan and Seb McKinnon,realistic eyes,realistic hair,,Beautiful Hit Tech costume and Helmet details,Beautiful dramatic dark moody lighting,Cinematographic Atmosphere,photorealism glossy magazine painting,Octane Render,Deep Color,8k Resolution,High Details,Flickr,DSLR,CGsociety,Artstation
    /imagine Matter condensed from energy, life built upon matter, consciousness upon life
    /imagine hyperreal swirling watercolors trapped in a soap bubble, 4k render
    /imagine beautiful painting of clouds with sunrise, by john martin, Trending on artstation, pastel aesthetic
    /imagine modern futuristic lampshade with art nouveau inspiration
    /imagine photo shot on Leica IIIf with 50mm f/2 Summar; 1/50 sec; f/4
    /imagine sharp alphabet typography by Walter Gropius
    /imagine four dogs playing poker in a crowded room, by Malcolm Liepke and Lovis Corinth, oilpainting
    /imagine invitation made with old paper written with cursive font pyrographic words in the center | red wax seal above in the top-left corner, cinematic light, artstation
    /imagine aisle view of the festival street market in AlUla, many booths, seating areas, natural materials, cinematic shot
    /imagine japanese temple, sakura, detailed oil painting, by Mateusz Urbanowicz
    /imagine a stegosaurus drawn by John Singer Sargent
    /imagine a mysterious forest with many fireflies, trees with large roots covered in moss, green vegetation, Studio Ghibli animation style, Japanese animation film background,
    /imagine the universe in our ancestors eyes
    /imagine The inside of a gothic cathedral that looks like a tropical alien utopian jungle rainforest, dramatic cinematic lighting
    /imagine A hero stands alone, artstation, highly detailed, cinematic
    /imagine symmetric texture repetition on a tree on a beautiful mountain landscape
    /imagine midcentury luchador mask, risograph
    /imagine ultra detailed line drawing, black and white and red, pen and ink, high tech cyberpunk geisha with headphones and sunglasses and VR goggles in style of Shohei Otomo
    /imagine interior of master bedroom in victorian mansion, window, dan mindel cinematography, 35mm, movie scene, pitch black, realistic lighting, perspective shots, moody atmosphere, light coming from outside, HDRI
    /imagine the alien robot queen holding a party at the dome castle in HQ Cloud City during a technicolor sunset
    /imagine corporate memphis style, mural, pride month, white background, vector, characters waving pride flags, celebration
    /imagine abstract painting of coral reef
    /imagine a calico cat taking a nap on a kiwi
    /imagine Dreamy landscape depiction inspired by the works of Katsushika Hokusai, trending on artstation
    /imagine garden bridge over swan pond monet garden lillies and hanging trees art
    /imagine green dragon roosting above its lair in the ruins of a fantasy medieval city
    /imagine rainwater flowing through a complex system of ancient stone pipes and a gargoyle watching
    /imagine butterflies flit in a sunlit field. Hiroshige Japanese woodblock print.
    /imagine hourglass heart, liquid, grand canyon background, fleeting, ephemerality of time
    /imagine miniature watermelon delicately balanced on fingertip
    /imagine a phone held extremely close against an xray of a skeleton sitting on a sofa, side by side view
    /imagine eclipse in a tiny keychain bottle, dangling around a walking woman's purse, dynamic pose, macro photography
    /imagine peaceful prehistoric marine lagaxy life, adventure, bold outlines, bold colors, psychedelic swirls patterns
    /imagine kid's back, low angle, staring up at mobius spaceship landing in ancient china
    /imagine Jupiter sitting on a chair on Saturn
    /imagine marble sculpture of an orange, museum gallery, exhibit
    /imagine dancing female astronaut exploring a floating food planet, bold colors, bold outlines, tshirt design
    /imagine dead tree and castle shaped like the silhouette of a skull, negative space
    /imagine cute little acorn doll with glasses in the forest, tilt shift, intricate details, 8k, photoshoot, contrast, studio lighting
    /imagine dolphin submarine pod flying in space, saturn background, bold outlines
    /imagine zebra strips manga portraits
    /imagine an illustration of a wooden magic wand with an aura of void around it, stars glitter subtly around it, closeup, fantasy card game art trending on artstation concept art by Jason Chan`.split('\n').map(line => line.replace(/\t/g, '    '));

// ASCII logo lines
const logoLines = [
  String.raw` __  __ _    _  _                            `,
  String.raw`|  \/  (_)__| |(_)___ _  _ _ _ _ _  ___ _  _ `,
  String.raw`| |\/| | / _| || / _ \ || | '_| ' \/ -_) || |`,
  String.raw`|_|  |_|_\__,_|/ \___/\_,_|_| |_||_\___|\_, |`,
  String.raw`             |__/                       |__/ `
];

// ASCII art for mobile text
const mobileText = `
                              u                                                                                             u                                                                     y      y


                                     e                                     e

                                              n                                                                                             n                                                                               j                                j



                                                            q                                                                                             q                                     k    k



                                               k                                                                                             k                                                                                                                                                            h                h






                                                                                                                                                                                                  f      f


                                                  u                                                                                             u                                                           y                y




         n                                                          n                                                 d                                                ld                                                l



 a                                                                  n a                                                                  n


                                                    c                                                    c





                                x                          n w                g                                x                          n w                g



                                                  z                                                  z



`.split('\n').map(line => line.replace(/\t/g, '    '));

// Math functions
const { sin, cos, round, sqrt, max, floor } = Math;

// Clamp value between min and max
function clamp(min, val, max) {
  return val > max ? max : val < min ? min : val;
}

// Ease-in quadratic for smooth fade
function easeInQuad(t) {
  return 1 - (1 - t) ** 2;
}

// Linear interpolation between a and b by t
function lerp(a, b, t) {
  return a * (1 - t) + b * t;
}

// Draw animated text on canvas
function drawText(canvas, dpr, width, height, time, isMobile) {
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  // Speed: higher multiplier = faster. Mobile slower
  const speed = isMobile ? time * 0.0001 : time * 0.001;

  // Logo fade progress (0-1)
  const fade = easeInQuad(clamp(0, time * 0.0005, 1));

  const pxWidth = width * dpr;
  const pxHeight = height * dpr;
  canvas.width = pxWidth;
  canvas.height = pxHeight;
  canvas.style.width = `${width}px`;
  canvas.style.height = `${height}px`;

  const textLines = isMobile ? mobileText : desktopText;
  const lineCount = textLines.length;

  // Background color
  ctx.fillStyle = '#061434';
  ctx.fillRect(0, 0, pxWidth, pxHeight);

  const fontSize = Math.ceil(pxHeight / lineCount);

  // Font: change 'monospace' for different style
  ctx.font = `${fontSize}px monospace`;

  const charWidth = ctx.measureText('M').width;
  const charCount = floor(pxWidth / charWidth);
  const logoX = max(0, round((charCount - logoLines[0].length) / 2));
  const logoY = round((lineCount - logoLines.length) / 2);

  for (let y = 0; y < lineCount; y++) {
    let lineStr = '';
    let logoStr = '';
    const normY = 1 - y * 2 / lineCount;

    for (let x = 0; x < charCount; x++) {
      const normX = x * 2 / charCount - 1;
      const dist = sqrt(normX * normX + normY * normY);

      // Rotation angle: adjust 0.1 for speed; negative for reverse
      const angle = speed * 0.1 / max(0.1, dist);

      const s = sin(angle);
      const c = cos(angle);

      // Rotated coords: modify for patterns, e.g. + sin(speed) for pulse
      const rotX = normX * c + normY * s;
      const rotY = normX * s - normY * c;

      const srcX = floor((rotX + 1) / 2 * charCount);
      const srcY = floor((rotY + 1) / 2 * lineCount) % lineCount;

      let char = (srcX < 0 || srcX >= charCount || srcY < 0 || srcY >= lineCount)
        ? ' '
        : textLines[srcY][srcX] ?? ' ';

      if (y >= logoY && y < logoY + logoLines.length &&
          x >= logoX && x < logoX + logoLines[0].length) {
        const lx = x - logoX;
        const ly = y - logoY;
        const logoChar = logoLines[ly][lx] ?? char;

        if (logoChar !== ' ' || (lx > 0 && logoLines[ly][lx - 1] !== ' ') ||
            (lx < logoLines[0].length - 1 && logoLines[ly][lx + 1] !== ' ')) {
          const srcCode = char.charCodeAt(0);
          const logoCode = logoChar.charCodeAt(0);
          char = String.fromCharCode(round(lerp(srcCode, logoCode, fade)));
          logoStr += char;
        } else {
          logoStr += ' ';
        }
      }

      lineStr += char;
    }

    // Text color: hsl for easy changes
    ctx.fillStyle = 'hsl(220, 48%, 48%)';
    ctx.font = `${fontSize}px monospace`;
    ctx.fillText(lineStr, 0, y * fontSize);

    if (y >= logoY && y < logoY + logoLines.length) {
      // Logo color: adjust rgba for different hue
      ctx.fillStyle = `rgba(255, 255, 255, ${fade})`;
      ctx.font = `bold ${fontSize}px monospace`;
      ctx.fillText(logoStr, logoX * charWidth, y * fontSize);
    }
  }
}

// Vertex shader
const vertShader = `
  attribute vec4 aVertexPosition;
  attribute vec2 aTextureCoord;
  varying lowp vec2 vTextureCoord;
  void main(void) {
    gl_Position = aVertexPosition;
    vTextureCoord = aTextureCoord;
  }
`;

// Fragment shader with effects
const fragShader = `
  precision lowp float;
  varying vec2 vTextureCoord;
  uniform sampler2D uSampler;
  uniform float uTime;
  uniform vec2 uResolution;

  float easeOutQuad(float t) { return t * (2.0 - t); }

  void main() {
    vec2 uv = vTextureCoord;

    float curvatureDuration = 3000.0;
    float curvatureProgress = min(uTime / curvatureDuration, 1.0);
    float curvatureAmount = easeOutQuad(curvatureProgress);

    vec2 curved_uv = uv * 2.0 - 1.0;
    curved_uv *= 1.0 + (0.1 * curvatureAmount);
    curved_uv *= 1.0 - (0.085 * curvatureAmount) + (0.05 * curvatureAmount) * pow(abs(curved_uv.yx), vec2(2.0));
    curved_uv = (curved_uv * 0.5 + 0.5);

    if (curved_uv.x < 0.0 || curved_uv.x > 1.0 || curved_uv.y < 0.0 || curved_uv.y > 1.0) {
      gl_FragColor = vec4(0.0, 0.0, 0.0, 0.0);
      return;
    }

    float decay = .005 * exp(-uTime / 750.);
    float r = texture2D(uSampler, vec2(curved_uv.x + decay, curved_uv.y)).r;
    float g = texture2D(uSampler, curved_uv).g;
    float b = texture2D(uSampler, vec2(curved_uv.x - decay, curved_uv.y)).b;

    vec4 texColor = vec4(r, g, b, 1.0);

    float scanline_speed = 0.0000005;
    float scanline = max(0.0, sin((curved_uv.y + uTime * scanline_speed) * uResolution.y * 1.0)) * 0.5;
    float scanline_opacity = 0.4;
    texColor.rgb = mix(texColor.rgb, texColor.rgb - vec3(scanline), scanline_opacity);

    float vignette = 1.0 - length(curved_uv - 0.5) * .7;
    texColor.rgb *= vignette;

    texColor.rgb *= 2.5;

    texColor.rgb = 1.0 - exp(-texColor.rgb);

    gl_FragColor = texColor;
  }
`;

// Setup WebGL
function initGL(canvas) {
  const gl = canvas.getContext('webgl');
  if (!gl) {
    console.error('WebGL not supported');
    return null;
  }

  const vs = gl.createShader(gl.VERTEX_SHADER);
  gl.shaderSource(vs, vertShader);
  gl.compileShader(vs);
  if (!gl.getShaderParameter(vs, gl.COMPILE_STATUS)) {
    console.error('VS error:', gl.getShaderInfoLog(vs));
    return null;
  }

  const fs = gl.createShader(gl.FRAGMENT_SHADER);
  gl.shaderSource(fs, fragShader);
  gl.compileShader(fs);
  if (!gl.getShaderParameter(fs, gl.COMPILE_STATUS)) {
    console.error('FS error:', gl.getShaderInfoLog(fs));
    return null;
  }

  const prog = gl.createProgram();
  gl.attachShader(prog, vs);
  gl.attachShader(prog, fs);
  gl.linkProgram(prog);
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) {
    console.error('Link error:', gl.getProgramInfoLog(prog));
    return null;
  }

  gl.useProgram(prog);

  const posLoc = gl.getAttribLocation(prog, 'aVertexPosition');
  const texLoc = gl.getAttribLocation(prog, 'aTextureCoord');
  const sampLoc = gl.getUniformLocation(prog, 'uSampler');
  const timeLoc = gl.getUniformLocation(prog, 'uTime');
  const resLoc = gl.getUniformLocation(prog, 'uResolution');

  const posBuf = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, posBuf);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([
    -1.0, -1.0, 1.0, -1.0, -1.0, 1.0,
    -1.0, 1.0, 1.0, -1.0, 1.0, 1.0
  ]), gl.STATIC_DRAW);

  const texBuf = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, texBuf);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([
    0.0, 1.0, 1.0, 1.0, 0.0, 0.0,
    0.0, 0.0, 1.0, 1.0, 1.0, 0.0
  ]), gl.STATIC_DRAW);

  const tex = gl.createTexture();
  gl.bindTexture(gl.TEXTURE_2D, tex);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);

  return { gl, prog, posLoc, texLoc, sampLoc, timeLoc, resLoc, posBuf, texBuf, tex };
}

document.addEventListener('DOMContentLoaded', () => {
  const mainCanvas = document.getElementById('animation-canvas');
  if (!mainCanvas) return;

  const glSetup = initGL(mainCanvas);
  if (!glSetup) return;

  const offCanvas = document.createElement('canvas');
  const dpr = window.devicePixelRatio || 1;
  const isMobile = /mobile/i.test(navigator.userAgent);

  function loop(time = 0) {
    const w = window.innerWidth;
    const h = window.innerHeight;

    mainCanvas.width = w * dpr;
    mainCanvas.height = h * dpr;
    mainCanvas.style.width = `${w}px`;
    mainCanvas.style.height = `${h}px`;

    offCanvas.width = mainCanvas.width;
    offCanvas.height = mainCanvas.height;
    drawText(offCanvas, dpr, w, h, time, isMobile);

    const { gl, posLoc, texLoc, sampLoc, timeLoc, resLoc, posBuf, texBuf, tex } = glSetup;

    gl.viewport(0, 0, gl.canvas.width, gl.canvas.height);
    gl.clearColor(0, 0, 0, 1);
    gl.clear(gl.COLOR_BUFFER_BIT);

    gl.bindBuffer(gl.ARRAY_BUFFER, posBuf);
    gl.enableVertexAttribArray(posLoc);
    gl.vertexAttribPointer(posLoc, 2, gl.FLOAT, false, 0, 0);

    gl.bindBuffer(gl.ARRAY_BUFFER, texBuf);
    gl.enableVertexAttribArray(texLoc);
    gl.vertexAttribPointer(texLoc, 2, gl.FLOAT, false, 0, 0);

    gl.bindTexture(gl.TEXTURE_2D, tex);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, offCanvas);

    gl.uniform1i(sampLoc, 0);
    gl.uniform1f(timeLoc, time);
    gl.uniform2f(resLoc, gl.canvas.width, gl.canvas.height);

    gl.drawArrays(gl.TRIANGLES, 0, 6);

    requestAnimationFrame(loop);
  }

  loop();
});