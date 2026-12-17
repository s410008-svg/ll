const topicData={origin:{title:'香蕉為什麼會彎？',body:'這是一個適合從植物生長方向開始的問題。香蕉果實在生長過程中會受到向地性與光照等因素影響，逐步形成彎曲外觀。你會先查哪一個變因？'},label:{title:'「天然」是科學詞嗎？',body:'「天然」在廣告語境中很常見，但它不是看到就能直接判定安全或有益的科學結論。試著把問題改寫成：成分是什麼？證據來自哪裡？比較基準又是什麼？'},taste:{title:'好吃可以被測量嗎？',body:'味覺感受有主觀成分，但食品科學仍能用糖度、硬度、香氣與消費者測試等方法描述它。測量不會消除感受，只是讓討論多一種共同語言。'}};
document.querySelectorAll('.detail-toggle').forEach(button=>{button.addEventListener('click',()=>{const detail=document.getElementById(button.dataset.target);const open=detail.classList.toggle('open');button.setAttribute('aria-expanded',open);button.querySelector('span').textContent=open?'－':'＋';});});
document.querySelectorAll('.topic').forEach(button=>{button.addEventListener('click',()=>{document.querySelectorAll('.topic').forEach(item=>{item.classList.remove('active');item.setAttribute('aria-selected','false')});button.classList.add('active');button.setAttribute('aria-selected','true');const data=topicData[button.dataset.topic];document.querySelector('#topic-title').textContent=data.title;document.querySelector('#topic-body').textContent=data.body;document.querySelector('#thought').value='';document.querySelector('#form-status').textContent='';});});
document.querySelector('#submit-thought').addEventListener('click',()=>{const thought=document.querySelector('#thought').value.trim();document.querySelector('#form-status').textContent=thought?'已儲存在本機瀏覽器的本次頁面中，帶著這個假設繼續查證吧。':'先寫下一個假設，再送出你的思考。';});

const questionResponses={觀察:'下一步：把「香蕉很熟」改成可觀察的描述，例如皮色、斑點比例、果肉硬度；先不急著解釋原因。',假設:'下一步：把句子中的「都、一定、天然、好吃」圈起來，檢查它們是否把其他可能性排除得太早。',證據:'下一步：列出什麼結果會讓你改變想法，並區分一次經驗、可重複觀察與正式資料。',系統:'下一步：把品種、時間、溫度、保存、運輸與人的感受放到同一張圖上，看看問題如何改變。'};
document.querySelectorAll('.question-filter').forEach(button=>{button.addEventListener('click',()=>{document.querySelectorAll('.question-filter').forEach(item=>item.classList.remove('active'));button.classList.add('active');const filter=button.dataset.filter;document.querySelectorAll('.question-card').forEach(card=>{card.classList.toggle('is-hidden',filter!=='all'&&card.dataset.kind!==filter);});});});
document.querySelectorAll('.question-more').forEach(button=>{button.addEventListener('click',()=>{document.querySelector('#question-response').textContent=questionResponses[button.dataset.question];});});
const mapData={plant:{title:'植物與分類',short:'先知道香蕉屬於芭蕉科、芭蕉屬，並理解日常名稱與科學分類不一定重疊。這一層適合快速建立共同語言。',medium:'再追問：我們平常說的「香蕉」是否包含不同品種？植物的莖、果實與生長方式，如何影響分類？',deep:'深入時，請比較植物學名詞、栽培品種與日常稱呼，並為每個說法記下來源與定義。'},food:{title:'食品與熟成',short:'先觀察顏色、質地與氣味的變化，不急著把「熟」直接等同於「更有營養」或「一定更好吃」。',medium:'再整理溫度、時間、品種與保存方式，思考哪些是變因、哪些是結果，避免只用單一經驗下結論。',deep:'深入時可查食品科學資料，確認測量方法、樣本數與適用範圍；不同條件不應直接互相比較。'},method:{title:'研究與查證',short:'先問：這個說法的來源是什麼？它是觀察、推論、研究結果，還是宣傳語句？',medium:'再做交叉查證：找定義、找方法、找限制，並記下哪些地方仍然不知道。',deep:'深入時建立自己的資料卡：主張、證據、來源、日期、反例與信心程度，讓知識可以被回頭檢查。'}};
let currentMap='plant';let currentDose='short';
function renderMap(){const data=mapData[currentMap];const doseNames={short:'1 分鐘摘要',medium:'5 分鐘展開',deep:'深入查證'};document.querySelector('#map-title').textContent=data.title;document.querySelector('#map-dose').textContent=doseNames[currentDose];document.querySelector('#map-text').textContent=data[currentDose];const tips={short:'適合：剛接觸主題、需要先抓住關鍵詞的人。',medium:'適合：想形成自己的問題清單，再開始閱讀的人。',deep:'適合：準備寫報告、需要追溯定義與證據的人。'};document.querySelector('#map-tip').textContent=tips[currentDose];}
document.querySelectorAll('.map-tab').forEach(button=>{button.addEventListener('click',()=>{document.querySelectorAll('.map-tab').forEach(item=>item.classList.remove('active'));button.classList.add('active');currentMap=button.dataset.map;renderMap();});});
document.querySelectorAll('.dose').forEach(button=>{button.addEventListener('click',()=>{document.querySelectorAll('.dose').forEach(item=>item.classList.remove('active'));button.classList.add('active');currentDose=button.dataset.dose;renderMap();});});

const archiveKey='tianjiao-knowledge-archive';
let archiveItems=[];
try{archiveItems=JSON.parse(localStorage.getItem(archiveKey)||'[]');}catch(error){archiveItems=[];}
function escapeHtml(value){return String(value).replace(/[&<>'"]/g,character=>({'&':'&amp;','<':'&lt;','>':'&gt;',"'":'&#39;','"':'&quot;'}[character]));}
function renderArchive(){const list=document.querySelector('#archive-list');const count=document.querySelector('#archive-count');count.textContent=`${archiveItems.length} 張本機卡片`;if(!archiveItems.length){list.innerHTML='<p class="archive-empty">還沒有卡片。成為第一位留下知識的人。</p>';return;}list.innerHTML=archiveItems.map(item=>{const rawLink=item.source||`https://zh.wikipedia.org/zh-tw/Special:Search?search=${encodeURIComponent(item.title)}`;const link=/^https?:\/\//i.test(rawLink)?rawLink:'#';return `<article class="archive-card"><div class="archive-card-top"><h4>${escapeHtml(item.title)}</h4><span class="archive-card-tag">${escapeHtml(item.type)}</span></div><p>${escapeHtml(item.note)}</p><a href="${escapeHtml(link)}" target="_blank" rel="noopener">開啟資料來源／維基百科搜尋 ↗</a></article>`;}).join('');}
document.querySelector('#archive-form').addEventListener('submit',event=>{event.preventDefault();const title=document.querySelector('#archive-title').value.trim();const type=document.querySelector('#archive-type').value;const source=document.querySelector('#archive-source').value.trim();const note=document.querySelector('#archive-note').value.trim();if(!title||!note)return;archiveItems.unshift({title,type,source,note});try{localStorage.setItem(archiveKey,JSON.stringify(archiveItems));}catch(error){}renderArchive();event.target.reset();document.querySelector('#archive-status').textContent='已收納在這台裝置的本機知識檔案中。';});
renderArchive();

// Self-contained WebGL equirectangular panorama viewer (no API or backend required).
(() => {
  const canvas = document.querySelector('#farm-panorama');
  const status = document.querySelector('#panorama-status');
  const resetButton = document.querySelector('#panorama-reset');
  const frame = document.querySelector('#panorama-frame');
  const panorama = document.querySelector('#panorama-fallback');
  if (!canvas || !status || !frame || !panorama) return;
  status.hidden = false;

  const gl = canvas.getContext('webgl', { alpha: false, antialias: true });
  if (!gl) {
    status.textContent = '此瀏覽器未支援 360° 檢視，請改用支援 WebGL 的瀏覽器。';
    return;
  }

  const vertexSource = `
    attribute vec2 a_position;
    varying vec2 v_uv;
    void main() {
      v_uv = a_position * 0.5 + 0.5;
      gl_Position = vec4(a_position, 0.0, 1.0);
    }
  `;
  const fragmentSource = `
    precision highp float;
    varying vec2 v_uv;
    uniform sampler2D u_panorama;
    uniform float u_aspect;
    uniform float u_yaw;
    uniform float u_pitch;
    uniform float u_fov;
    const float PI = 3.141592653589793;
    void main() {
      vec2 screen = (v_uv * 2.0 - 1.0) * vec2(u_aspect, 1.0) * tan(u_fov * 0.5);
      vec3 direction = normalize(vec3(screen.x, screen.y, -1.0));
      float cp = cos(u_pitch);
      float sp = sin(u_pitch);
      direction = vec3(direction.x, direction.y * cp - direction.z * sp, direction.y * sp + direction.z * cp);
      float cy = cos(u_yaw);
      float sy = sin(u_yaw);
      direction = vec3(direction.x * cy + direction.z * sy, direction.y, -direction.x * sy + direction.z * cy);
      vec2 panoUV = vec2(atan(direction.x, -direction.z) / (2.0 * PI) + 0.5,
                         asin(clamp(direction.y, -1.0, 1.0)) / PI + 0.5);
      gl_FragColor = texture2D(u_panorama, panoUV);
    }
  `;

  function compileShader(type, source) {
    const shader = gl.createShader(type);
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
      const message = gl.getShaderInfoLog(shader) || 'Unknown shader error';
      gl.deleteShader(shader);
      throw new Error(message);
    }
    return shader;
  }

  let program;
  try {
    program = gl.createProgram();
    gl.attachShader(program, compileShader(gl.VERTEX_SHADER, vertexSource));
    gl.attachShader(program, compileShader(gl.FRAGMENT_SHADER, fragmentSource));
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(program));
  } catch (error) {
    status.textContent = '360° 檢視器初始化失敗：' + error.message;
    return;
  }

  gl.useProgram(program);
  const vertices = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, vertices);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]), gl.STATIC_DRAW);
  const position = gl.getAttribLocation(program, 'a_position');
  gl.enableVertexAttribArray(position);
  gl.vertexAttribPointer(position, 2, gl.FLOAT, false, 0, 0);

  const uniforms = {
    aspect: gl.getUniformLocation(program, 'u_aspect'),
    yaw: gl.getUniformLocation(program, 'u_yaw'),
    pitch: gl.getUniformLocation(program, 'u_pitch'),
    fov: gl.getUniformLocation(program, 'u_fov'),
    panorama: gl.getUniformLocation(program, 'u_panorama')
  };
  const texture = gl.createTexture();
  gl.activeTexture(gl.TEXTURE0);
  gl.bindTexture(gl.TEXTURE_2D, texture);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
  gl.uniform1i(uniforms.panorama, 0);

  let yaw = 0;
  let pitch = 0;
  let fov = 75 * Math.PI / 180;
  let dragging = false;
  let lastX = 0;
  let lastY = 0;
  let imageReady = false;

  function draw() {
    if (imageReady) {
      const rect = canvas.getBoundingClientRect();
      const pixelRatio = Math.min(window.devicePixelRatio || 1, 2);
      const width = Math.max(1, Math.round(rect.width * pixelRatio));
      const height = Math.max(1, Math.round(rect.height * pixelRatio));
      if (canvas.width !== width || canvas.height !== height) {
        canvas.width = width;
        canvas.height = height;
        gl.viewport(0, 0, width, height);
      }
      gl.uniform1f(uniforms.aspect, width / height);
      gl.uniform1f(uniforms.yaw, yaw);
      gl.uniform1f(uniforms.pitch, pitch);
      gl.uniform1f(uniforms.fov, fov);
      gl.drawArrays(gl.TRIANGLES, 0, 6);
    }
    requestAnimationFrame(draw);
  }

  function uploadPanorama() {
    if (imageReady || !panorama.complete || !panorama.naturalWidth) return;
    try {
      gl.bindTexture(gl.TEXTURE_2D, texture);
      gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, panorama);
      const textureError = gl.getError();
      if (textureError !== gl.NO_ERROR) throw new Error('WebGL texture error ' + textureError);
      imageReady = true;
      frame.classList.add('is-ready');
      status.hidden = true;
    } catch (error) {
      status.textContent = '全景圖片已載入，但瀏覽器無法啟動 360° 檢視；可先查看靜態全景圖。';
    }
  }
  panorama.addEventListener('load', uploadPanorama, { once: true });
  panorama.addEventListener('error', () => { status.textContent = '全景圖片載入失敗，請確認 assets/banana-grove-360.png 檔案存在。'; }, { once: true });
  if (panorama.complete && panorama.naturalWidth) uploadPanorama();

  canvas.addEventListener('pointerdown', event => {
    dragging = true;
    lastX = event.clientX;
    lastY = event.clientY;
    canvas.setPointerCapture(event.pointerId);
  });
  canvas.addEventListener('pointermove', event => {
    if (!dragging) return;
    const rect = canvas.getBoundingClientRect();
    yaw -= (event.clientX - lastX) / Math.max(rect.width, 1) * Math.PI;
    pitch = Math.max(-1.45, Math.min(1.45, pitch + (event.clientY - lastY) / Math.max(rect.height, 1) * Math.PI));
    lastX = event.clientX;
    lastY = event.clientY;
  });
  const stopDragging = () => { dragging = false; };
  canvas.addEventListener('pointerup', stopDragging);
  canvas.addEventListener('pointercancel', stopDragging);
  canvas.addEventListener('wheel', event => {
    event.preventDefault();
    fov = Math.max(40 * Math.PI / 180, Math.min(100 * Math.PI / 180, fov + event.deltaY * 0.001));
  }, { passive: false });
  canvas.addEventListener('keydown', event => {
    const step = 0.12;
    if (event.key === 'ArrowLeft') yaw -= step;
    else if (event.key === 'ArrowRight') yaw += step;
    else if (event.key === 'ArrowUp') pitch = Math.min(1.45, pitch + step);
    else if (event.key === 'ArrowDown') pitch = Math.max(-1.45, pitch - step);
    else if (event.key === '+' || event.key === '=') fov = Math.max(40 * Math.PI / 180, fov - 0.08);
    else if (event.key === '-') fov = Math.min(100 * Math.PI / 180, fov + 0.08);
    else return;
    event.preventDefault();
  });
  resetButton?.addEventListener('click', () => { yaw = 0; pitch = 0; fov = 75 * Math.PI / 180; });
  draw();
})();

// Product-first exhibition interaction: choose an item, draw a prompt, and keep a note locally.
(() => {
  const products = {
    chips: {
      index: 'ITEM 01',
      title: '知識香蕉片',
      copy: '以香蕉為入口，把知識圖解帶進日常零食。',
      questions: [
        '香蕉為什麼會彎？先描述你觀察到的形狀，再想想可能原因。',
        '哪些是你看到的事實，哪些是你對香蕉的推測？',
        '如果只有一分鐘，你會先查香蕉的哪個問題？'
      ]
    },
    pineapple: {
      index: 'ITEM 02',
      title: '教育型鳳梨酥盒',
      copy: '包裝以鳳梨品種與果實圖解為主題，讓禮盒也成為閱讀入口。',
      questions: [
        '鳳梨品種要怎麼比較？你會先觀察哪些特徵？',
        '包裝上的知識圖解，怎樣才能讓人一眼看懂？',
        '看起來相似的水果，還可能有哪些不同之處？'
      ]
    },
    coaster: {
      index: 'ITEM 03',
      title: '知識軟木杯墊',
      copy: '把圖解與知識內容放進日常使用的小物，讓一張杯墊也能引發好奇。',
      questions: [
        '什麼知識值得出現在每天使用的物件上？',
        '你會用哪一張圖，向朋友解釋一個問題？',
        '一張小杯墊能放多少資訊，才清楚又不擁擠？'
      ]
    }
  };
  const selector = document.querySelector('.product-selector');
  const title = document.querySelector('#product-title');
  const copy = document.querySelector('#product-copy');
  const indexLabel = document.querySelector('#product-index');
  const question = document.querySelector('#product-question');
  const drawButton = document.querySelector('#draw-question');
  const bagToggle = document.querySelector('#bag-toggle');
  const bagCount = document.querySelector('#bag-count');
  const bagPanel = document.querySelector('#bag-panel');
  const addToBag = document.querySelector('#add-to-bag');
  const form = document.querySelector('#visitor-note-form');
  const textarea = document.querySelector('#visitor-note');
  const counter = document.querySelector('#visitor-note-count');
  const status = document.querySelector('#visitor-note-status');
  const list = document.querySelector('#visitor-note-list');
  if (!selector || !title || !copy || !indexLabel || !question || !drawButton || !bagToggle || !bagCount || !bagPanel || !addToBag || !form || !textarea || !counter || !status || !list) return;

  let selectedProduct = 'chips';
  const bag = new Map();
  let visitorNotes = [];
  let storageAvailable = true;
  const storageKey = 'tianjiao-display-notes-v1';
  try {
    const stored = JSON.parse(localStorage.getItem(storageKey) || '[]');
    if (Array.isArray(stored)) visitorNotes = stored.filter(note => note && typeof note.text === 'string').slice(-8);
  } catch (error) {
    storageAvailable = false;
  }

  function showProduct(productKey) {
    const product = products[productKey];
    if (!product) return;
    selectedProduct = productKey;
    indexLabel.textContent = product.index;
    title.textContent = product.title;
    copy.textContent = product.copy;
    question.textContent = product.questions[0];
    selector.querySelectorAll('.product-choice').forEach(button => {
      const active = button.dataset.product === productKey;
      button.classList.toggle('active', active);
      button.setAttribute('aria-pressed', String(active));
    });
  }

  selector.addEventListener('click', event => {
    const button = event.target.closest('.product-choice');
    if (button) showProduct(button.dataset.product);
  });
  drawButton.addEventListener('click', () => {
    const choices = products[selectedProduct].questions;
    const alternatives = choices.filter(item => item !== question.textContent);
    question.textContent = alternatives[Math.floor(Math.random() * alternatives.length)] || choices[0];
  });

  function renderBag() {
    const total = [...bag.values()].reduce((sum, quantity) => sum + quantity, 0);
    bagCount.textContent = String(total);
    bagPanel.replaceChildren();
    if (!total) {
      const empty = document.createElement('p');
      empty.textContent = '選物袋目前是空的，先逛逛商品吧。';
      bagPanel.append(empty);
      return;
    }
    const bagList = document.createElement('div');
    bagList.className = 'bag-list';
    bag.forEach((quantity, productKey) => {
      const row = document.createElement('div');
      row.className = 'bag-row';
      const name = document.createElement('span');
      name.textContent = products[productKey].title;
      const amount = document.createElement('span');
      amount.textContent = `已選 ${quantity} 件`;
      row.append(name, amount);
      bagList.append(row);
    });
    const note = document.createElement('p');
    note.className = 'bag-footnote';
    note.textContent = '概念選物袋僅供展示互動，不含價格、訂購或付款。';
    const clear = document.createElement('button');
    clear.type = 'button';
    clear.className = 'visitor-note-delete';
    clear.textContent = '清空選物袋';
    clear.addEventListener('click', () => { bag.clear(); renderBag(); });
    bagPanel.append(bagList, note, clear);
  }

  bagToggle.addEventListener('click', () => {
    const expanded = bagToggle.getAttribute('aria-expanded') === 'true';
    bagToggle.setAttribute('aria-expanded', String(!expanded));
    bagPanel.hidden = expanded;
  });
  addToBag.addEventListener('click', () => {
    bag.set(selectedProduct, (bag.get(selectedProduct) || 0) + 1);
    renderBag();
    bagPanel.hidden = false;
    bagToggle.setAttribute('aria-expanded', 'true');
    bagToggle.focus();
  });

  function renderNotes() {
    list.replaceChildren();
    visitorNotes.slice().reverse().forEach((note, indexFromEnd) => {
      const noteIndex = visitorNotes.length - 1 - indexFromEnd;
      const item = document.createElement('div');
      item.className = 'visitor-note-item';
      const text = document.createElement('p');
      text.textContent = `${note.product}｜${note.text}`;
      const remove = document.createElement('button');
      remove.type = 'button';
      remove.className = 'visitor-note-delete';
      remove.textContent = '移除';
      remove.setAttribute('aria-label', `移除「${note.product}」的想法`);
      remove.addEventListener('click', () => {
        visitorNotes.splice(noteIndex, 1);
        try {
          localStorage.setItem(storageKey, JSON.stringify(visitorNotes));
          storageAvailable = true;
        } catch (error) {
          storageAvailable = false;
        }
        renderNotes();
        status.textContent = '已從本頁紀錄移除。';
      });
      item.append(text, remove);
      list.append(item);
    });
  }

  textarea.addEventListener('input', () => { counter.textContent = `${textarea.value.length} / 240`; });
  form.addEventListener('submit', event => {
    event.preventDefault();
    const noteText = textarea.value.trim();
    if (!noteText) {
      status.textContent = '先寫下一句想法，再保存。';
      textarea.focus();
      return;
    }
    visitorNotes.push({ product: products[selectedProduct].title, question: question.textContent, text: noteText, savedAt: Date.now() });
    visitorNotes = visitorNotes.slice(-8);
    try {
      localStorage.setItem(storageKey, JSON.stringify(visitorNotes));
      storageAvailable = true;
    } catch (error) {
      storageAvailable = false;
    }
    renderNotes();
    textarea.value = '';
    counter.textContent = '0 / 240';
    status.textContent = storageAvailable ? '想法已保存在這台裝置。' : '瀏覽器未開放本機儲存；想法暫存在本頁，重新整理後不會保留。';
  });

  showProduct(selectedProduct);
  renderBag();
  renderNotes();
})();
