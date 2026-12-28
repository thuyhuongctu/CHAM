#!/usr/bin/env python3
"""Dựng site CHAM độc lập từ thư mục cham/ của bizonland.com.

Nguồn là bản dựng bizonland.com (kho BizOn-Site). Ở đó các trang CHAM nằm trong
cham/ và mượn CSS, JS, ảnh của cả site qua đường dẫn ../ . Script này chép đúng
những tệp các trang ấy dùng sang gốc kho CHAM và viết lại đường dẫn, để kho tự
chạy ở cham.jemappellehuong.com mà không cần bizonland.com.

    python3 scripts/dong-bo-tu-bizon.py /duong/dan/toi/bizon-site

Chạy lại được nhiều lần: mỗi lần chép đè toàn bộ phần sinh ra. Không đụng
README.md, CITATION.cff, CNAME, .github/ và chính script này.
"""
import re
import shutil
import sys
from pathlib import Path

GOC_BIZON = "https://bizonland.com/"
GOC_CHAM = "https://cham.jemappellehuong.com/"
# Trang của BizOn mà các trang CHAM dẫn tới: thành liên kết tuyệt đối.
TRANG_BIZON = ("cham-homestay.html", "thu-vien-tinh-huong.html")
# Thanh điều hướng và chân trang dựng liên kết tới các trang BizOn từ BASE.
MENU = ("js/bizon-clay-nav.js", "js/bizon-clay-footer.js")
MUA = ("js/tuyet-roi.js", "js/qua-noel.js", "js/phao-hoa.js")
SW = "if('serviceWorker' in navigator){"


def loi(msg):
    sys.exit("dong-bo-tu-bizon: " + msg)


def viet_lai_html(s):
    for t in TRANG_BIZON:
        s = s.replace('"../' + t, '"' + GOC_BIZON + t)
    s = re.sub(r"\.\./(assets|css|js)/", r"\1/", s)
    s = s.replace(GOC_BIZON + "cham/", GOC_CHAM)
    s = s.replace('href="/chinh-sach.html"', 'href="chinh-sach.html"')
    if "../" in s:
        loi("còn đường dẫn ../ chưa viết lại trong HTML")
    return s


def viet_lai_js(ten, s):
    s = s.replace("../assets/", "assets/").replace("'../js/tuyet-roi.js'", "'js/tuyet-roi.js'")
    if ten == "js/bizon-clay-i18n.js":
        # Site độc lập không có sw.js: bỏ lệnh đăng ký, kẻo mỗi lần mở trang là một yêu cầu 404.
        if s.count(SW) != 1:
            loi("không tìm thấy đúng một chỗ đăng ký service worker trong " + ten)
        s = s.replace(SW, "if(false && 'serviceWorker' in navigator){   /* site CHAM độc lập: không có sw.js */")
    if ten in MENU:
        cu = re.search(r"var BASE = cs \? .*? : '';", s)
        if not cu:
            loi("không tìm thấy dòng BASE trong " + ten)
        s = s.replace(cu.group(0), "var BASE = '" + GOC_BIZON + "';   /* site CHAM độc lập: menu dẫn về bizonland.com */")
    return s


def main():
    if len(sys.argv) != 2:
        loi("cần đúng một tham số: đường dẫn tới bản dựng bizonland.com")
    nguon = Path(sys.argv[1]).resolve()
    dich = Path(__file__).resolve().parent.parent
    if not (nguon / "cham" / "index.html").is_file():
        loi("không thấy cham/index.html trong " + str(nguon))

    can = set()          # tệp ngoài cham/ phải chép nguyên
    js_can = set()

    # 1. Các trang
    for trang in sorted((nguon / "cham").glob("*.html")):
        s = trang.read_text(encoding="utf-8")
        for m in re.finditer(r"\.\./((?:assets|css|js)/[^\"'?#)\s]+)", s):
            (js_can if m.group(1).startswith("js/") else can).add(m.group(1))
        (dich / trang.name).write_text(viet_lai_html(s), encoding="utf-8")
    shutil.copy2(nguon / "cham" / "manifest.webmanifest", dich / "manifest.webmanifest")
    shutil.copytree(nguon / "cham" / "icons", dich / "icons", dirs_exist_ok=True)

    # 2. JS: tệp các trang gọi, cộng chuỗi hiệu ứng theo mùa nạp lúc chạy
    #    (cham-kit.js -> tuyet-roi.js -> qua-noel.js / phao-hoa.js) và ảnh của chúng
    js_can.update(MUA)
    for ten in MUA:
        for m in re.finditer(r"'(assets/(?:character|noel)/[^']+\.webp)'", (nguon / ten).read_text(encoding="utf-8")):
            can.add(m.group(1))
    for p in (nguon / "assets" / "noel").glob("*.webp"):      # qua-noel.js ghép tên quà lúc chạy
        can.add("assets/noel/" + p.name)
    for ten in sorted(js_can):
        s = (nguon / ten).read_text(encoding="utf-8")
        (dich / ten).parent.mkdir(parents=True, exist_ok=True)
        (dich / ten).write_text(viet_lai_js(ten, s), encoding="utf-8")

    # 3. CSS và những tệp CSS gọi bằng url(...)
    for ten in sorted(t for t in can if t.startswith("css/")):
        s = (nguon / ten).read_text(encoding="utf-8")
        for m in re.finditer(r"url\(\s*['\"]?(\.\./[^'\")?#]+)", s):
            p = (nguon / "css" / m.group(1)).resolve()
            if p.is_file():
                can.add(str(p.relative_to(nguon)))

    # 4. Ảnh: cả assets/cham/ (JS ghép tên tệp lúc chạy) cộng các tệp lẻ
    shutil.copytree(nguon / "assets" / "cham", dich / "assets" / "cham", dirs_exist_ok=True)
    for ten in sorted(can):
        if ten.startswith("assets/cham/"):
            continue
        p = nguon / ten
        if not p.is_file():
            loi("thiếu tệp nguồn: " + ten)
        (dich / ten).parent.mkdir(parents=True, exist_ok=True)
        shutil.copy2(p, dich / ten)

    print("trang:", len(list(dich.glob("*.html"))), "| js:", len(js_can), "| tệp lẻ:", len(can))


if __name__ == "__main__":
    main()
