"""End-to-end checks for CardioAtlas. Requires the local preview server."""
import csv
import io
import json
from pathlib import Path

from openpyxl import load_workbook
from playwright.sync_api import sync_playwright

BASE = Path(__file__).resolve().parent.parent / "docs"
OUT = Path(__file__).resolve().parent / "artifacts"
OUT.mkdir(parents=True, exist_ok=True)
URL = "http://127.0.0.1:8765"


def run():
    with sync_playwright() as p:
        browser = p.chromium.launch()
        page = browser.new_page(viewport={"width": 1440, "height": 1000}, device_scale_factor=1)
        errors = []
        page.on("pageerror", lambda error: errors.append(str(error)))
        page.goto(URL, wait_until="networkidle")
        page.wait_for_selector("#table-body tr")

        datasets = page.evaluate("window.CARDIO_DATASETS")
        count = len(datasets)
        assert count == 57, count
        assert len({d["id"] for d in datasets}) == count
        assert page.locator("#table-body tr").count() == count
        assert page.locator("#stat-total").inner_text() == str(count)
        assert page.evaluate("typeof XLSX !== 'undefined'")

        for d in datasets:
            for key in ["name", "fullName", "description", "notes", "source", "license", "format", "access", "commercial"]:
                assert d[key], (d["name"], key)
            assert d["source"].startswith(("https://", "http://"))
            assert d["scope"] in ["imaging", "ecg", "multi"]
            assert d["imageCount"] is None or d["imageCount"] > 0
            assert d["caseCount"] is None or d["caseCount"] > 0
            assert d["modalities"]
            assert d["tasks"]

        page.screenshot(path=str(OUT / "preview-desktop.png"), full_page=False)

        def search(text):
            page.locator("#search-main").fill(text)
            page.wait_for_timeout(260)

        # Search + detail + URL restore
        search("ACDC")
        assert page.locator("#table-body tr").count() == 1
        assert "q=ACDC" in page.url
        page.locator(".name-button").click()
        assert page.locator("#detail-dialog").is_visible()
        assert "ACDC" in page.locator("#detail-title").inner_text()
        assert page.locator(".source-link").first.get_attribute("href").startswith("https://")
        page.keyboard.press("Escape")
        assert not page.locator("#detail-dialog").is_visible()
        page.reload(wait_until="networkidle")
        assert page.locator("#table-body tr").count() == 1
        assert page.locator("#search-main").input_value() == "ACDC"

        # Chinese alias and modality search agree
        page.locator("#reset-filters").click()
        search("磁共振")
        mri = page.locator("#table-body tr").count()
        assert mri >= sum("MRI" in d["modalities"] for d in datasets)
        search("MRI")
        assert page.locator("#table-body tr").count() == mri
        page.locator("#reset-filters").click()
        search("<img src=x onerror=alert(1)>")
        assert page.locator("#empty-state").is_visible()
        assert page.locator("#empty-state img").count() == 0
        page.locator("#empty-reset").click()
        assert page.locator("#table-body tr").count() == count
        page.locator("#reset-filters").click()

        # Scope tabs
        page.locator('[data-scope="ecg"]').click()
        assert page.locator("#table-body tr").count() == sum(d["scope"] == "ecg" for d in datasets)
        page.locator('[data-scope="all"]').click()

        # Faceted intersection
        page.locator('input[data-facet="modality"][value="MRI"]').check()
        page.locator('input[data-facet="task"][value="分割"]').check()
        expected = sum("MRI" in d["modalities"] and "分割" in d["tasks"] for d in datasets)
        assert page.locator("#table-body tr").count() == expected
        saved_url = page.url
        assert "modality=MRI" in saved_url and "task=" in saved_url
        page.reload(wait_until="networkidle")
        assert page.locator("#table-body tr").count() == expected
        page.locator("#reset-filters").click()

        # Sorting
        page.locator("#sort-select").select_option("year")
        years = [int(x) for x in page.locator("#table-body tr td:nth-child(6)").all_inner_texts() if x.strip().isdigit()]
        assert years == sorted(years, reverse=True)
        page.locator("#sort-select").select_option("rank")

        # Views
        page.locator('[data-view="cards"]').click()
        assert page.locator(".dataset-card").count() == count
        page.locator('[data-view="stats"]').click()
        assert page.locator(".stats-card").count() == 4
        page.locator('[data-view="table"]').click()

        # Column chooser
        page.locator("#columns-menu summary").click()
        page.locator('input[data-column="license"]').check()
        assert "开源协议" in page.locator("#table-head").inner_text()
        page.locator('input[data-column="notes"]').check()
        assert "备注" in page.locator("#table-head").inner_text()
        page.reload(wait_until="networkidle")
        assert "开源协议" in page.locator("#table-head").inner_text()
        page.locator("#columns-menu summary").click()
        page.locator('input[data-column="license"]').uncheck()
        page.locator('input[data-column="notes"]').uncheck()
        page.keyboard.press("Escape")

        # Theme
        before = page.evaluate("document.documentElement.dataset.theme")
        page.locator("#theme-toggle").click()
        after = page.evaluate("document.documentElement.dataset.theme")
        assert before != after
        page.locator("#theme-toggle").click()

        # CSV export
        page.locator("#export-menu summary").click()
        with page.expect_download() as info:
            page.locator('[data-export="csv"]').click()
        csv_path = Path(info.value.path())
        rows = list(csv.reader(io.StringIO(csv_path.read_text(encoding="utf-8-sig"))))
        assert len(rows) == count + 1
        assert len(rows[0]) == 18
        assert rows[0][0] == "数据集名称"

        # XLSX export
        page.locator("#export-menu summary").click()
        with page.expect_download() as info:
            page.locator('[data-export="xlsx"]').click()
        xlsx_path = Path(info.value.path())
        assert xlsx_path.stat().st_size > 5000
        export_copy = OUT / "test-export.xlsx"
        export_copy.write_bytes(xlsx_path.read_bytes())
        wb = load_workbook(export_copy, read_only=True, data_only=True)
        assert wb.sheetnames == ["心脏数据集", "字段说明"]
        assert wb["心脏数据集"].max_row == count + 1
        wb.close()

        # About
        page.locator("[data-open-about]").first.click()
        assert page.locator("#detail-dialog").is_visible()
        assert "一张为心脏研究整理的目录" in page.locator("#detail-title").inner_text()
        page.keyboard.press("Escape")

        # Keyboard shortcut
        page.locator("body").click(position={"x": 700, "y": 300})
        page.keyboard.press("/")
        assert page.locator("#search-main").evaluate("(el) => el === document.activeElement")

        # Responsive
        for width in [390, 768, 1024, 1440]:
            page.set_viewport_size({"width": width, "height": 844})
            assert page.evaluate("document.documentElement.scrollWidth <= window.innerWidth"), f"Overflow at {width}"
            if width == 390:
                page.locator("#filter-toggle").click()
                assert page.locator("#filters").is_visible()
                page.locator('input[data-facet="modality"][value="超声"]').check()
                expected_us = sum("超声" in d["modalities"] for d in datasets)
                page.locator("#apply-filters").click()
                assert page.locator("#table-body tr").count() == expected_us
                assert page.evaluate("document.documentElement.scrollWidth <= window.innerWidth")
                page.screenshot(path=str(OUT / "preview-mobile.png"), full_page=False)
                page.locator("#filter-toggle").click()
                page.locator("#reset-filters").click()
                page.locator("#apply-filters").click()

        # Direct file open
        page.goto((BASE / "index.html").as_uri(), wait_until="networkidle")
        page.wait_for_selector("#table-body tr")
        assert page.locator("#table-body tr").count() == count
        page.locator("#search-main").fill("ACDC")
        page.wait_for_timeout(300)
        assert page.locator("#table-body tr").count() == 1

        assert not errors, errors
        browser.close()
        print(json.dumps({
            "datasets": count,
            "tests": "passed",
            "browser_errors": errors,
            "views": ["table", "cards", "stats"],
            "exports": ["csv", "xlsx"],
            "viewports": [390, 768, 1024, 1440],
            "direct_file_open": "passed",
        }, ensure_ascii=False))


if __name__ == "__main__":
    run()