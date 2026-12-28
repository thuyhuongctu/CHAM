/* ============================================================================
   BizOn Clay – chân trang đất sét dùng chung cho trang bản đất sét.
   Bơm #clay-footer vào cuối <body>. Nạp SAU bizon-clay-i18n.js.
   ========================================================================== */
(function(){
  if(window.__bizonClayFooter) return; window.__bizonClayFooter = true;
  /* Trang được nhúng trong khung (vd pilot nhúng Learning Edition) dùng menu của trang ngoài */
  try{ if(window.top !== window.self) return; }catch(e){ return; }

  /* Trang ở thư mục con nạp '../js/bizon-clay-footer.js' → gắn tiền tố gốc cho liên kết tương đối */
  var cs = document.currentScript;
  var BASE = 'https://bizonland.com/';   /* site CHAM độc lập: menu dẫn về bizonland.com */
  function u(h){ return /^(?:[a-z]+:|#|\/)/i.test(h) ? h : BASE + h; }

  function esc(s){ return String(s).replace(/[&<>"]/g, function(c){ return ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'})[c]; }); }
  /* Mỗi cột là một <details>: máy tính luôn mở (tiêu đề không bấm được); điện thoại ≤ 560 px gập lại, bấm tiêu đề để mở,
     để 5 cột không làm trang dài thêm nửa màn hình (đặc tả 017, PR 2) */
  function col(titleVi, titleEn, links){
    return '<details class="cf-col" open><summary><h4 data-en="'+esc(titleEn)+'">'+esc(titleVi)+'</h4></summary>'
      + links.map(function(l){ return '<a href="'+u(l.href)+'" data-en="'+esc(l.en)+'">'+esc(l.vi)+'</a>'; }).join('')
      + '</details>';
  }

  var GP = 'https://play.google.com/store/apps/details?id=io.github.thuyhuongctu.bizon';
  var MS = 'https://apps.microsoft.com/detail/9MVDTHNNN8ZK';
  /* Chân trang chuẩn quốc tế (đặc tả 017, PR 2 – 02/12/2026): 5 cột khớp 5 nhóm của menu (window.BZ_SITE trong
     js/bizon-clay-nav.js, luôn nạp trước tệp này), hàng mạng xã hội, hàng pháp lý cuối trang.
     Riêng cột «Trò chơi» giữ đúng 5 bản 3D theo Hành trình 3 bậc (chị duyệt 12/11/2026): chân trang là lối vào chơi thẳng.
     Tên tệp có dấu cách thì mã hoá %20. */
  var SITE = window.BZ_SITE || { groups: [], legal: [
      { href:'chinh-sach.html', vi:'Chính sách dữ liệu & quyền riêng tư', en:'Data & privacy policy' },
      { href:'tiep-can.html', vi:'Tuyên bố tiếp cận', en:'Accessibility statement' } ],
    social: [ { id:'youtube', href:'https://www.youtube.com/@jemappellehuong', vi:'Kênh YouTube BizOnland', en:'BizOnland on YouTube' } ] };
  var GAMES_3D = [
    { href:'hub-3d.html', vi:'🧭 Bến BizOn 3D', en:'🧭 BizOn Wharf 3D' },
    { href:'ben-phu-sa-3d.html', vi:'Bến Phù Sa 3D · Bậc 1', en:'Bến Phù Sa 3D · Tier 1' },
    { href:'BizOn%20Game%203D.html', vi:'Bật Nghiệp 3D · Bậc 2', en:'Bật Nghiệp 3D · Tier 2' },
    { href:'Ho%20Chieu%20Thuong%20Hieu%203D.html', vi:'Hộ Chiếu Thương Hiệu 3D · Bậc 3', en:'Brand Passport 3D · Tier 3' },
    { href:'lab/ho-chieu-sau-rieng-3d.html', vi:'Hộ Chiếu Sầu Riêng 3D · Bậc 3', en:'Durian Passport 3D · Tier 3' }
  ];
  /* Trò chơi nhỏ 2D (BizOn Arcade) đặt ở cột «Tài nguyên», như cột «Sáng tạo» trước đây */
  var EXTRA = { 'tai-nguyen': [ { href:'games.html', vi:'BizOn Arcade', en:'BizOn Arcade' } ] };
  var cols = SITE.groups.map(function(g){
    var links = g.id === 'tro-choi' ? GAMES_3D : g.items.concat(EXTRA[g.id] || []);
    return col(g.vi, g.en, links);
  }).join('');
  var social = SITE.social.map(function(x){
    return '<a class="cf-gp cf-'+(x.id === 'youtube' ? 'yt' : esc(x.id))+'" href="'+esc(x.href)+'" target="_blank" rel="noopener" aria-label="'+esc(x.vi)+'" data-en-aria="'+esc(x.en)+'">'
      + '<span data-en="▶ '+esc(x.en)+'">▶ '+esc(x.vi)+'</span></a>';
  }).join('');
  var legal = SITE.legal.map(function(l){ return '<a href="'+u(l.href)+'" data-en="'+esc(l.en)+'">'+esc(l.vi)+'</a>'; }).join('');
  var YEAR = new Date().getFullYear();

  var disVi = 'Trang web chỉ phục vụ mục đích giáo dục và nghiên cứu, không đại diện cho bất kỳ tổ chức chính trị nào. Hình ảnh quốc kỳ, bản đồ chỉ mang ý nghĩa minh họa văn hóa – giáo dục; quần đảo Hoàng Sa và Trường Sa thuộc chủ quyền Việt Nam. Bản đồ dữ liệu dùng ranh giới Natural Earth (dữ liệu công cộng), tham chiếu Bản đồ nền – Hệ thống VNSDI, Bộ Nông nghiệp và Môi trường.';
  var disEn = 'This website serves educational and research purposes only and does not represent any political organization. Flag and map images are cultural and educational illustrations only; the Hoàng Sa and Trường Sa archipelagos are part of Viet Nam. Data maps use Natural Earth boundaries (public domain), referenced against the national basemap of the VNSDI system, Ministry of Agriculture and Environment.';

  var f = document.createElement('footer');
  f.id = 'clay-footer';
  /* Bố cục: khối thương hiệu (logo + mô tả + Google Play + mạng xã hội + ngôn ngữ) | 5 cột theo nhóm menu (2 cột trên điện thoại)
     | dải dưới cùng (hàng pháp lý · bản quyền · DOI · hộp thư, miễn trừ) */
  f.innerHTML =
    '<div class="cf-wave" aria-hidden="true"></div>'
    + '<div class="cf-inner">'
      + '<div class="cf-top">'
        + '<div class="cf-brand">'
          + '<a class="cf-logo" href="'+u('index.html')+'" aria-label="BizOn">Biz<span class="cf-o" aria-hidden="true"></span>n</a>'
          + '<p data-en="Decision simulations for business education – from the Mekong Delta.">Mô phỏng ra quyết định cho giáo dục kinh doanh – từ Đồng bằng sông Cửu Long.</p>'
          /* 25/12/2026: thêm nút Microsoft Store. Ba lối cài nằm trong .cf-tai; điện thoại chỉ còn tên cửa hàng (chữ «Tải trên» vẫn còn
             cho trình đọc màn hình) để hai nút chung một hàng, chân trang không dài thêm. */
          + '<div class="cf-tai">'
          + '<a class="cf-gp" href="'+GP+'" target="_blank" rel="noopener"><span><span class="cf-tai-pre" data-en="▶ Get it on ">▶ Tải trên </span>Google Play</span></a>'
          + '<a class="cf-gp cf-ms" href="'+MS+'" target="_blank" rel="noopener"><span><span class="cf-tai-pre" data-en="Get it from ">Tải trên </span>Microsoft Store</span></a>'
          /* iPhone không có bản App Store: cài thẳng từ web, xem mục #iphone của trang hướng dẫn (24/12/2026) */
          + '<a class="cf-gp cf-ios" href="'+u('huong-dan-cai-dat.html')+'#iphone" data-en="📱 Install on iPhone">📱 Cài trên iPhone</a>'
          + '</div>'
          /* Hàng mạng xã hội (kênh YouTube BizOnland, chị gửi 22/11/2026: MV, video bài học, video hướng dẫn) */
          + '<div class="cf-social" role="group" aria-label="Mạng xã hội" data-en-aria="Social media">' + social + '</div>'
          + '<div class="cf-lang" role="group" aria-label="Ngôn ngữ / Language">'
            + '<button type="button" data-lang="vi" aria-pressed="true">Tiếng Việt</button>'
            + '<button type="button" data-lang="en" aria-pressed="false">English</button>'
          + '</div>'
          /* Đặc tả 020: chọn giao diện Aqua / Đất sét. Ở màn máy tính nút ☰ ẩn, nên chân trang là lối vào chung mọi bề rộng */
          + (window.clayPaletteHtml ? window.clayPaletteHtml('cf-mau') : '')
        + '</div>'
        + '<nav class="cf-cols" aria-label="Liên kết chân trang" data-en-aria="Footer links">' + cols + '</nav>'
      + '</div>'
      + '<div class="cf-bottom">'
        + '<nav class="cf-legal cf-legal-links" aria-label="Pháp lý" data-en-aria="Legal">' + legal + '</nav>'
        + '<div class="cf-legal">'
          + '<span data-en="© '+YEAR+' Bizonland · Do Thuy Huong &amp; Phan Anh Tu · All rights reserved">© '+YEAR+' Bizonland · Đỗ Thùy Hương &amp; Phan Anh Tú · Bảo lưu mọi quyền</span>'
          + '<span><span data-en="Cite as:" data-vi="Trích dẫn:">Trích dẫn:</span> <a href="https://doi.org/10.5281/zenodo.25561352" target="_blank" rel="noopener">doi:10.5281/zenodo.25561352</a></span>'
        + '</div>'
        /* Hộp thư chung là kênh chính; email hai tác giả đi kèm cho liên hệ học thuật/cấp phép */
        + '<div class="cf-legal cf-mail" style="margin-top:6px">'
          + '<span><span data-en="Main inbox:">Hộp thư chung:</span> <a href="mailto:bricoleur@bizonland.com">bricoleur@bizonland.com</a></span>'
          + '<span><span data-en="Authors: Do Thuy Huong">Tác giả: Đỗ Thùy Hương</span> · <a href="mailto:thuyhuongctu@gmail.com">thuyhuongctu@gmail.com</a></span>'
          + '<span><span data-en="Assoc. Prof. Dr. Phan Anh Tu">PGS.TS. Phan Anh Tú</span> · <a href="mailto:patu@ctu.edu.vn">patu@ctu.edu.vn</a></span>'
        + '</div>'
        /* Tiện ích (chị gửi 22/12/2026): công cụ kiểm tra văn bản ký số của Trung tâm Chứng thực điện tử quốc gia (NEAC).
           Văn bản ký số của tác giả (quyết định, giấy chứng nhận dạng PDF) ai cũng tự kiểm được ở đây. Chỉ liên kết, không nhúng. */
        + '<div class="cf-legal cf-tien-ich" style="margin-top:6px">'
          + '<span><span data-en="Utilities:">Tiện ích:</span> <a href="https://neac.gov.vn/vi" target="_blank" rel="noopener" data-en="Verify a digitally signed document (NEAC) ↗">Kiểm tra văn bản ký số (NEAC) ↗</a></span>'
        + '</div>'
        + '<div class="cf-dis" data-en="'+esc(disEn)+'">'+esc(disVi)+'</div>'
      + '</div>'
    + '</div>';

  document.body.appendChild(f);
  if (window.claySyncPalette) window.claySyncPalette();

  var mq = window.matchMedia ? window.matchMedia('(max-width:560px)') : null, colsEl = f.querySelectorAll('.cf-col');
  function fitCols(){ var phone = !!(mq && mq.matches); [].forEach.call(colsEl, function(d){ d.open = !phone; var sm = d.querySelector('summary'); if (phone) sm.removeAttribute('tabindex'); else sm.setAttribute('tabindex', '-1'); }); }
  fitCols(); if (mq) { if (mq.addEventListener) mq.addEventListener('change', fitCols); else if (mq.addListener) mq.addListener(fitCols); }
  /* Máy tính: tiêu đề cột chỉ là nhãn, không gập */
  [].forEach.call(colsEl, function(d){ d.querySelector('summary').addEventListener('click', function(e){ if (!(mq && mq.matches)) e.preventDefault(); }); });

  /* Nút đổi ngôn ngữ ở chân trang (người cuộn hết trang không phải quay lên menu) */
  var lb = f.querySelectorAll('.cf-lang button');
  [].forEach.call(lb, function(b){ b.addEventListener('click', function(){ if(window.clayApplyLang) window.clayApplyLang(b.getAttribute('data-lang')); }); });
  function syncLang(l){ [].forEach.call(lb, function(b){ b.setAttribute('aria-pressed', String(b.getAttribute('data-lang') === l)); }); }
  window.addEventListener('bizon:langchange', function(e){ syncLang(e.detail && e.detail.lang); });
  syncLang(window.clayCurrentLang ? window.clayCurrentLang() : 'vi');

  /* Dịch chân trang vừa bơm theo ngôn ngữ hiện tại, không lưu lựa chọn */
  if(window.clayRefreshLang) window.clayRefreshLang();

  /* 17/12/2026 – canh đều chữ. Chị: «Trang BizOn cũng cần canh đều chữ».
     Đoạn văn (p, li, figcaption, dd, blockquote) dài từ hai dòng và từ 60 ký tự trở lên được canh đều hai bên.
     17/12/2026 (chị: «canh đều nhưng cần linh động các nội dung canh giữa»): đoạn vốn canh giữa giữ nguyên canh giữa; đoạn có
     một chuỗi dài liền mạch (địa chỉ thư, đường dẫn) không canh đều, vì dòng đứng trước chuỗi ấy bị giãn khoảng trắng rất rộng. Giữ nguyên: chữ một dòng, tiêu đề, nút, menu, chân trang, ô nhập, khối có ảnh hay khối con,
     chữ có xuống dòng tay (<br>). Canh đều không đổi chỗ ngắt dòng nên trang không xô lệch (CLS không đổi).
     17/12/2026 (chị: «các chỗ chữ canh giữa bị canh đều cần chỉnh»): mỗi lần quét gỡ lớp cũ rồi đo lại, để đoạn canh giữa do thừa
     hưởng (bố cục điện thoại) không bị lớp cũ đè lên; bỏ qua chữ cỡ lớn từ 22px và cột quá hẹp.
     20/12/2026 (chị: «trang bizonland cũng rà canh đều, canh giữa như vậy»): bỏ luật «chuỗi liền 22 ký tự», thay bằng đo thật:
     canh đều xong, dòng nào giãn quá 0,75 lần cỡ chữ thì đoạn về canh trái (kể cả đoạn trang tự canh đều, lớp .bz-trai). Đoạn và
     tiêu đề canh giữa nhiều dòng được chia dòng cân nhau (.bz-can, text-wrap: balance). Dấu « · », « / » bám vào chữ đứng trước.
     24/12/2026 (chị: «rà soát hiển thị chữ chưa canh đều, canh giữa», toàn bizonland.com): đo 59 trang, hai chỗ sót. (1) Đoạn
     display:flow-root (mô tả game ở trang chủ) bị bỏ qua dù vẫn là khối: nay nhận như block. (2) Tiếng Anh ở điện thoại: 526 đoạn về
     canh trái, so với 328 đoạn canh đều, vì từ tiếng Anh dài nên dòng giãn rộng. Tiếng Anh, tiếng Pháp nay cho ngắt âm tiết
     (hyphens:auto, theo lang của trang) để dòng kín hơn; tiếng Việt vẫn hyphens:manual (từ một âm tiết, không cần ngắt).
     Ngắt âm tiết nằm ở lớp riêng .bz-ngat, lần quét sau KHÔNG gỡ: gỡ ra gắn lại thì chỗ xuống dòng đổi, trang xô. Đặt qua :where()
     cho nhẹ hơn CSS của trang, nên khối nào trang tự tắt ngắt (.dps-the p: hyphens:manual) vẫn giữ.
     Chừa một đoạn: thêm data-khong-deu. Tắt cả trang: <html data-khong-deu>. */
  (function(){
    var goc = document.documentElement;
    if(goc.hasAttribute('data-khong-deu') || !window.getComputedStyle) return;
    var kieu = document.createElement('style'); kieu.id = 'bz-canh-deu';
    kieu.textContent = '.bz-deu{text-align:justify;text-justify:inter-word;hyphens:manual}:where(html[lang|=en],html[lang|=fr]) .bz-ngat{-webkit-hyphens:auto;hyphens:auto}.bz-trai{text-align:start!important}.bz-can{text-wrap:balance}';
    document.head.appendChild(kieu);
    var LOP = ['bz-deu', 'bz-deu-giua', 'bz-trai', 'bz-can'];
    /* Khoảng trắng lớn nhất giữa hai chữ liền nhau trên cùng một dòng, tính theo cỡ chữ. Chỉ đọc chữ đang hiện. */
    function kheLon(el, co){
      var tw = document.createTreeWalker(el, NodeFilter.SHOW_TEXT), n, r = document.createRange(), truoc = null, max = 0;
      while((n = tw.nextNode())){
        if(!n.parentElement || !n.parentElement.getClientRects().length) continue;
        var re = /\S+/g, m;
        while((m = re.exec(n.data))){
          r.setStart(n, m.index); r.setEnd(n, m.index + m[0].length);
          var rs = r.getClientRects(); if(!rs.length) continue;
          var a = rs[0], z = rs[rs.length - 1];
          if(truoc && Math.abs(a.top - truoc.top) < a.height / 2 && a.left - truoc.right > max) max = a.left - truoc.right;
          truoc = { top: z.top, right: z.right };
        }
      }
      return max / co;
    }
    /* Dấu ngăn cách có cách hai bên (« · », « / », « – », « | ») bám vào chữ đứng trước bằng khoảng trắng không ngắt, để dấu
       không rơi xuống đầu dòng mới. Chỉ đổi chữ trong đoạn văn và tiêu đề; đổi ngôn ngữ thì bộ dịch ghi lại chữ, lần quét sau bám lại. */
    function giuDau(ds){
      for(var i = 0; i < ds.length; i++){
        var tw = document.createTreeWalker(ds[i], NodeFilter.SHOW_TEXT), n;
        /* Chỉ đoạn chữ dài từ 40 ký tự: ô số ngắn do game tự ghi («375 / 400», «Tuần 2 · 4/5») để nguyên, kẻo đổi chữ mà game
           hay test so khớp (20/12/2026: Dây chuyền sầu riêng đọc lại «375 / 400» sau khi tải lại trang). */
        while((n = tw.nextNode())) if(n.data.length >= 40 && / [·•|–—\/] /.test(n.data)) n.data = n.data.replace(/ ([·•|–—\/]) /g, '\u00a0$1 ');
      }
    }
    function canhDeu(){
      /* Gỡ lớp cũ trước khi đo: .bz-deu đặt trên chính đoạn văn nên đè lên kiểu canh giữa THỪA HƯỞNG từ khối cha. Không gỡ thì đoạn
         được canh đều lúc bố cục còn canh trái (máy tính) vẫn canh đều khi bố cục chuyển sang canh giữa (xoay máy, thu cửa sổ), vì lần
         quét sau chỉ đọc thấy 'justify'. Canh đều không đổi chỗ ngắt dòng nên gỡ rồi gắn lại không làm trang xô. */
      var cu = [], cuEl = document.body.querySelectorAll('.bz-deu, .bz-deu-giua, .bz-trai, .bz-can');
      for(var j = 0; j < cuEl.length; j++){
        cu.push([cuEl[j], LOP.filter(function(l){ return cuEl[j].classList.contains(l); })]);
        cuEl[j].classList.remove.apply(cuEl[j].classList, LOP);
      }
      var ds = [].filter.call(document.body.querySelectorAll('p, li, figcaption, dd, blockquote, h1, h2, h3'), function(el){
        return !el.closest('nav, dialog, pre, form, [hidden], [data-khong-deu], [contenteditable]');
      });
      giuDau(ds);
      var viec = [], giua = [], soi = [];
      for(var i = 0; i < ds.length; i++){
        var el = ds[i], tieuDe = /^H[1-3]$/.test(el.tagName);
        if(!el.getClientRects().length) continue;
        if(!tieuDe && el.querySelector('br, p, ul, ol, div, table, figure, img, video, audio, canvas, svg, button, input, select, textarea, h1, h2, h3, h4, pre')) continue;
        var cs = getComputedStyle(el);
        if(cs.display !== 'block' && cs.display !== 'list-item' && cs.display !== 'flow-root') continue;
        var dong = parseFloat(cs.lineHeight) || parseFloat(cs.fontSize) * 1.5;
        var cao = el.clientHeight - parseFloat(cs.paddingTop) - parseFloat(cs.paddingBottom);
        var ta = cs.textAlign, co = parseFloat(cs.fontSize) || 16;
        if(cao <= dong * 1.6) continue;   // chữ một dòng: để nguyên
        if(ta === 'center'){ if(!el.querySelector('br')) giua.push(el); continue; }   // canh giữa nhiều dòng: chia dòng cân nhau
        if(tieuDe || el.closest('header, footer')) continue;   // tiêu đề, đầu trang, chân trang: không canh đều
        if(ta === 'justify'){ soi.push([el, co]); continue; }   // trang tự canh đều: vẫn đo khe bên dưới
        if(!(ta === 'start' || ta === 'left')) continue;   // canh phải, canh riêng: để nguyên
        if((el.innerText || el.textContent || '').replace(/\s+/g, ' ').trim().length < 60) continue;
        if(co >= 22) continue;   // chữ cỡ lớn (khẩu hiệu, lời chào): canh đều giãn khoảng trắng rất rộng
        if(el.clientWidth / co < 16) continue;   // cột quá hẹp (dưới khoảng 32 ký tự một dòng): canh đều ra lỗ hổng
        viec.push(el); soi.push([el, co]);
      }
      viec.forEach(function(el){ el.classList.add('bz-deu', 'bz-ngat'); });
      giua.forEach(function(el){ el.classList.add('bz-can'); });
      /* Đo lại sau khi canh đều: dòng nào giãn quá 0,75 lần cỡ chữ (từ dài, địa chỉ thư, đường dẫn, cột hẹp) thì cả đoạn về canh
         trái. Đọc hết rồi mới ghi để trình duyệt chỉ dàn trang một lần. */
      soi.filter(function(x){ return kheLon(x[0], x[1]) > 0.75; }).forEach(function(x){
        if(x[0].classList.contains('bz-deu')) x[0].classList.remove('bz-deu'); else x[0].classList.add('bz-trai');
      });
      /* Đoạn đang ẩn lúc quét (khối gập, lớp phủ chưa mở) thì không đo được: trả lại lớp cũ, khỏi lúc hiện ra bị canh trái. */
      for(var k = 0; k < cu.length; k++) if(!cu[k][0].getClientRects().length) cu[k][0].classList.add.apply(cu[k][0].classList, cu[k][1]);
    }
    var hen = 0, lai = function(){ clearTimeout(hen); hen = setTimeout(canhDeu, 180); };
    window.bzCanhDeu = canhDeu;
    canhDeu();
    window.addEventListener('load', lai);
    window.addEventListener('resize', lai);
    window.addEventListener('bizon:langchange', lai);
    document.addEventListener('toggle', lai, true);   // mở khối gập (details): đo lại đoạn vừa hiện
    if(document.fonts && document.fonts.ready) document.fonts.ready.then(lai);
  })();
})();
