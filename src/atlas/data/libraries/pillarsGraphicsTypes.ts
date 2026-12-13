import type { JsMajorGroup } from '../../types/atlas';

export const PILLAR_4_THEMES: JsMajorGroup = {
  id: 'pillar-4-themes',
  scope: 'public',
  name: '4. Giao diện, Theme & Màu sắc',
  description: 'Hệ thống 12 ThemeId chuẩn hóa (7 sáng, 5 tối) đạt chuẩn tương phản WCAG AA (>= 4.5) dùng chung cho Slidekit, Remotion và MDX-Book.',
  groups: [
    {
      id: 'themes-presets',
      name: '12 Bộ Theme Chuẩn',
      description: 'Danh sách định danh và bản đồ bảng màu 12 ThemeId.',
      items: [
        {
          id: 'THEME_IDS',
          groupId: 'themes-presets',
          name: 'THEME_IDS',
          title: 'THEME_IDS',
          kind: 'const',
          subpath: './themes',
          summary: 'Danh sách bất biến gồm đúng 12 định danh ThemeId chuẩn hệ sinh thái.',
          definition: 'Gồm 7 theme sáng/sách (sgk-vietnam..exam-universal) và 5 theme tối/kỹ thuật (blueprint-cad..risograph-studio).',
          modules: [{ name: 'fastinorganicchemistry/themes', purpose: 'Theme registry' }],
          relatedApis: [{ name: 'THEMES', targetId: 'THEMES', note: 'Chi tiết bảng màu 12 theme' }],
          syntax: { signature: 'const THEME_IDS: readonly ThemeId[]', parameters: [], returnType: 'readonly ThemeId[]' },
          exampleCode: `import { THEME_IDS, getTheme, contrastRatio } from 'fastinorganicchemistry/themes';
import { toTable } from 'fastinorganicchemistry/serialization';
const rows = THEME_IDS.map((id) => {
  const t = getTheme(id);
  return {
    id,
    name: t.meta.name,
    mode: t.meta.mode,
    inkCanvasContrast: contrastRatio(t.slots.ink, t.slots.canvas),
    wcagAA: contrastRatio(t.slots.ink, t.slots.canvas) >= 4.5 ? 'PASS' : 'FAIL',
  };
});
return {
  count: THEME_IDS.length,
  table: toTable(rows, [
    { key: 'id', label: 'ThemeId' },
    { key: 'name', label: 'Tên hiển thị' },
    { key: 'mode', label: 'Chế độ' },
    { key: 'inkCanvasContrast', label: 'Tương phản', align: 'right' },
    { key: 'wcagAA', label: 'WCAG AA' },
  ], 'Kiểm định WCAG AA của 12 ThemeId chuẩn'),
};`,
        },
        {
          id: 'THEMES',
          groupId: 'themes-presets',
          name: 'THEMES',
          title: 'THEMES',
          kind: 'const',
          subpath: './themes',
          summary: 'Bản đồ bất biến chứa toàn bộ 12 ThemeSpec (slots màu & metadata).',
          definition: 'Ánh xạ 1-1 từ ThemeId sang cấu trúc bảng màu chuẩn.',
          modules: [{ name: 'fastinorganicchemistry/themes', purpose: 'Theme definitions' }],
          relatedApis: [{ name: 'getTheme', targetId: 'getTheme', note: 'Tra cứu 1 theme theo ID' }],
          syntax: { signature: 'const THEMES: Readonly<Record<ThemeId, ThemeSpec>>', parameters: [], returnType: 'Readonly<Record<ThemeId, ThemeSpec>>' },
          exampleCode: `import { THEMES } from 'fastinorganicchemistry/themes';
return { theme: THEMES['sgk-vietnam'], totalThemes: Object.keys(THEMES).length };`,
        },
        {
          id: 'getTheme',
          groupId: 'themes-presets',
          name: 'getTheme',
          title: 'getTheme(id)',
          kind: 'function',
          subpath: './themes',
          summary: 'Lấy đặc tả ThemeSpec theo ThemeId; ném lỗi NOT_FOUND nếu ID không hợp lệ.',
          definition: 'Trả về bản sao đóng băng sẵn của theme để xem trên tab Swatches hoặc truyền vào SceneIR.',
          modules: [{ name: 'fastinorganicchemistry/themes', purpose: 'Theme lookup' }],
          relatedApis: [{ name: 'resolveTheme', targetId: 'resolveTheme', note: 'Phân giải ThemeId hoặc ThemeSpec' }],
          syntax: {
            signature: 'getTheme(id: ThemeId): ThemeSpec',
            parameters: [{ name: 'id', type: 'ThemeId', required: true, description: 'Một trong 12 ThemeId chuẩn.' }],
            returnType: 'ThemeSpec',
          },
          exampleCode: `import { getTheme } from 'fastinorganicchemistry/themes';
return getTheme('blueprint-cad');`,
        },
        {
          id: 'resolveTheme',
          groupId: 'themes-presets',
          name: 'resolveTheme',
          title: 'resolveTheme(idOrSpec?)',
          kind: 'function',
          subpath: './themes',
          summary: 'Chuẩn hóa đầu vào undefined / ThemeId / ThemeSpec thành đối tượng ThemeSpec hoàn chỉnh.',
          definition: 'Mặc định trả về theme "sgk-vietnam" khi truyền undefined.',
          modules: [{ name: 'fastinorganicchemistry/themes', purpose: 'Theme resolution' }],
          relatedApis: [{ name: 'getTheme', targetId: 'getTheme', note: 'Tra cứu nghiêm ngặt theo ID' }],
          syntax: {
            signature: 'resolveTheme(idOrSpec?: ThemeId | ThemeSpec): ThemeSpec',
            parameters: [{ name: 'idOrSpec', type: 'ThemeId | ThemeSpec', required: false, description: 'ID theme hoặc ThemeSpec.' }],
            returnType: 'ThemeSpec',
          },
          exampleCode: `import { resolveTheme } from 'fastinorganicchemistry/themes';
return resolveTheme('chalkboard-atelier');`,
        },
        {
          id: 'listThemes',
          groupId: 'themes-presets',
          name: 'listThemes',
          title: 'listThemes(mode?)',
          kind: 'function',
          subpath: './themes',
          summary: 'Liệt kê toàn bộ 12 theme hoặc lọc riêng theo chế độ "light" (7) / "dark" (5).',
          definition: 'Trả về mảng bất biến các ThemeSpec.',
          modules: [{ name: 'fastinorganicchemistry/themes', purpose: 'Theme filtering' }],
          relatedApis: [{ name: 'THEME_IDS', targetId: 'THEME_IDS', note: 'Danh sách ID' }],
          syntax: {
            signature: 'listThemes(mode?: "light" | "dark"): readonly ThemeSpec[]',
            parameters: [{ name: 'mode', type: "'light' | 'dark'", required: false, description: 'Chế độ sáng/tối cần lọc.' }],
            returnType: 'readonly ThemeSpec[]',
          },
          exampleCode: `import { listThemes } from 'fastinorganicchemistry/themes';
const darkThemes = listThemes('dark');
return {
  lightCount: listThemes('light').length,
  darkCount: darkThemes.length,
  theme: darkThemes[0],
  darkIds: darkThemes.map((t) => t.id),
};`,
        },
      ],
    },
    {
      id: 'themes-color-wcag',
      name: 'Kiểm định Màu & WCAG AA',
      description: 'Tính độ chói tương đối, tỷ số tương phản màu và kiểm định đạt chuẩn WCAG AA.',
      items: [
        {
          id: 'relativeLuminance',
          groupId: 'themes-color-wcag',
          name: 'relativeLuminance',
          title: 'relativeLuminance(hexColor)',
          kind: 'function',
          subpath: './themes',
          summary: 'Tính độ chói tương đối theo chuẩn W3C WCAG 2.1 (0 cho đen tuyệt đối, 1 cho trắng tuyệt đối).',
          definition: 'Chuyển đổi kênh sRGB sang tuyến tính và tính tổng trọng số 0.2126R + 0.7152G + 0.0722B.',
          modules: [{ name: 'fastinorganicchemistry/themes', purpose: 'WCAG color math' }],
          relatedApis: [{ name: 'contrastRatio', targetId: 'contrastRatio', note: 'Tính tỷ số tương phản' }],
          syntax: {
            signature: 'relativeLuminance(hexColor: string): number',
            parameters: [{ name: 'hexColor', type: 'string', required: true, description: 'Mã màu hex #RRGGBB hoặc #RGB.' }],
            returnType: 'number',
          },
          exampleCode: `import { relativeLuminance } from 'fastinorganicchemistry/themes';
return {
  white: relativeLuminance('#FFFFFF'),
  cobalt: relativeLuminance('#1D4ED8'),
  slateInk: relativeLuminance('#0F172A'),
};`,
        },
        {
          id: 'contrastRatio',
          groupId: 'themes-color-wcag',
          name: 'contrastRatio',
          title: 'contrastRatio(foregroundHex, backgroundHex)',
          kind: 'function',
          subpath: './themes',
          summary: 'Tính tỷ số tương phản WCAG 2.1 trong khoảng [1, 21] giữa hai mã màu hex.',
          definition: 'Công thức (L1 + 0.05) / (L2 + 0.05) làm tròn 2 chữ số thập phân.',
          modules: [{ name: 'fastinorganicchemistry/themes', purpose: 'WCAG contrast' }],
          relatedApis: [{ name: 'isWcagAA', targetId: 'isWcagAA', note: 'Vị từ kiểm tra WCAG AA' }],
          syntax: {
            signature: 'contrastRatio(foregroundHex: string, backgroundHex: string): number',
            parameters: [
              { name: 'foregroundHex', type: 'string', required: true, description: 'Màu chữ/nét vẽ.' },
              { name: 'backgroundHex', type: 'string', required: true, description: 'Màu nền.' },
            ],
            returnType: 'number',
          },
          exampleCode: `import { contrastRatio, getTheme } from 'fastinorganicchemistry/themes';
const t = getTheme('sgk-vietnam');
return {
  theme: t,
  inkOnCanvas: contrastRatio(t.slots.ink, t.slots.canvas),
  primaryOnCanvas: contrastRatio(t.slots.primary, t.slots.canvas),
  accentOnCanvas: contrastRatio(t.slots.accent, t.slots.canvas),
};`,
        },
        {
          id: 'isWcagAA',
          groupId: 'themes-color-wcag',
          name: 'isWcagAA',
          title: 'isWcagAA(foregroundHex, backgroundHex, largeText?)',
          kind: 'function',
          subpath: './themes',
          summary: 'Kiểm tra cặp màu có đạt chuẩn WCAG AA (>= 4.5 cho chữ thường, >= 3.0 cho chữ lớn) hay không.',
          definition: 'Vị từ boolean dùng trong kiểm thử tự động bộ theme và màu sắc.',
          modules: [{ name: 'fastinorganicchemistry/themes', purpose: 'WCAG validator' }],
          relatedApis: [{ name: 'contrastRatio', targetId: 'contrastRatio', note: 'Đọc giá trị tỷ số tương phản' }],
          syntax: {
            signature: 'isWcagAA(foregroundHex: string, backgroundHex: string, largeText?: boolean): boolean',
            parameters: [
              { name: 'foregroundHex', type: 'string', required: true, description: 'Mã màu chữ.' },
              { name: 'backgroundHex', type: 'string', required: true, description: 'Mã màu nền.' },
              { name: 'largeText', type: 'boolean', required: false, description: 'Chế độ chữ lớn (ngưỡng 3.0).' },
            ],
            returnType: 'boolean',
          },
          exampleCode: `import { isWcagAA, THEME_IDS, getTheme } from 'fastinorganicchemistry/themes';
const allPass = THEME_IDS.every((id) => {
  const t = getTheme(id);
  return isWcagAA(t.slots.ink, t.slots.canvas);
});
return { checkedThemes: THEME_IDS.length, allPassWcagAA: allPass };`,
        },
      ],
    },
  ],
};

export const PILLAR_5_GRAPHICS: JsMajorGroup = {
  id: 'pillar-5-graphics',
  scope: 'public',
  name: '5. Đồ họa, Bảng biểu & Tuần tự hóa',
  description: 'Lõi SceneIR tách lớp (./ir), 7 trình dựng sơ đồ hóa học vô cơ, drivers SVG/Canvas (./svg, ./canvas) và tuần tự hóa JSON/CSV/Table (./serialization).',
  groups: [
    {
      id: 'graphics-scene',
      name: 'Dựng hình SceneIR & Tiện ích IR',
      description: 'Tạo cảnh SceneIR tổng quát và 7 trình dựng hình vô cơ đa lớp hỗ trợ KaTeX.',
      items: [
        {
          id: 'buildCrystalLatticeScene',
          groupId: 'graphics-scene',
          name: 'buildCrystalLatticeScene',
          title: 'buildCrystalLatticeScene(lattice, options?)',
          kind: 'function',
          subpath: './ir',
          summary: 'Dựng SceneIR 5 lớp chiếu 3D ô mạng cơ sở kim loại (BCC / LPTK, FCC / LPTD, HCP / lục phương) kèm nhãn KaTeX.',
          definition: 'Tách rõ các lớp khung ô mạng, nguyên tử đáy, nguyên tử tâm khối/diện, nguyên tử mặt trước và bảng thông số.',
          modules: [
            { name: 'fastinorganicchemistry/ir', purpose: 'SceneIR builder' },
            { name: 'fastinorganicchemistry/svg', purpose: 'SVG renderer' },
          ],
          relatedApis: [{ name: 'analyzeCrystalLattice', targetId: 'analyzeCrystalLattice', note: 'Thông số tính toán mạng tinh thể' }],
          syntax: {
            signature: 'buildCrystalLatticeScene(lattice: "BCC" | "FCC" | "HCP", options?: { theme?: ThemeId; width?: number; height?: number }): SceneIR',
            parameters: [
              { name: 'lattice', type: "'BCC' | 'FCC' | 'HCP'", required: true, description: 'Kiểu mạng tinh thể cần dựng.' },
              { name: 'options', type: '{ theme?: ThemeId; width?: number; height?: number }', required: false, description: 'Theme và kích thước khung.' },
            ],
            returnType: 'SceneIR',
          },
          exampleCode: `import { buildCrystalLatticeScene } from 'fastinorganicchemistry/ir';
import { renderSvg } from 'fastinorganicchemistry/svg';
const scene = buildCrystalLatticeScene('FCC', { theme: 'sgk-vietnam', width: 600, height: 360 });
return { scene, svg: renderSvg(scene), layers: scene.layers.map((l) => l.id) };`,
        },
        {
          id: 'buildComplexGeometryScene',
          groupId: 'graphics-scene',
          name: 'buildComplexGeometryScene',
          title: 'buildComplexGeometryScene(complex, options?)',
          kind: 'function',
          subpath: './ir',
          summary: 'Dựng SceneIR 4 lớp chiếu 3D hình học phức chất (tuyến tính, tứ diện, vuông phẳng, bát diện) kèm mũi tên cho–nhận.',
          definition: 'Vẽ khung đa diện phối trí, mũi tên liên kết phối trí từ phối tử đến kim loại trung tâm và nhãn góc liên kết KaTeX.',
          modules: [{ name: 'fastinorganicchemistry/ir', purpose: 'SceneIR builder' }],
          relatedApis: [{ name: 'createCoordinationComplex', targetId: 'createCoordinationComplex', note: 'Khởi tạo phức chất' }],
          syntax: {
            signature: 'buildComplexGeometryScene(complex: CoordinationComplex, options?: { theme?: ThemeId; width?: number; height?: number }): SceneIR',
            parameters: [
              { name: 'complex', type: 'CoordinationComplex', required: true, description: 'Thực thể phức chất.' },
              { name: 'options', type: '{ theme?: ThemeId; width?: number; height?: number }', required: false, description: 'Theme và kích thước.' },
            ],
            returnType: 'SceneIR',
          },
          exampleCode: `import { createCoordinationComplex } from 'fastinorganicchemistry';
import { buildComplexGeometryScene } from 'fastinorganicchemistry/ir';
import { renderSvg } from 'fastinorganicchemistry/svg';
const cx = createCoordinationComplex('CuAmm', {
  formula: '[Cu(NH3)4(H2O)2]2+',
  centralMetal: 'Cu',
  oxidationState: 2,
  ligands: [
    { formula: 'NH3', count: 4 },
    { formula: 'H2O', count: 2 },
  ],
  geometry: 'octahedral',
});
const scene = buildComplexGeometryScene(cx, { theme: 'sgk-vietnam' });
return { scene, svg: renderSvg(scene) };`,
        },
        {
          id: 'buildElectrochemicalCorrosionScene',
          groupId: 'graphics-scene',
          name: 'buildElectrochemicalCorrosionScene',
          title: 'buildElectrochemicalCorrosionScene(options?)',
          kind: 'function',
          subpath: './ir',
          summary: 'Dựng sơ đồ ăn mòn điện hóa pin vi mô Fe–C trong không khí ẩm / dung dịch acid tách 4 lớp trình diễn.',
          definition: 'Minh họa nền hợp kim Fe–C, giọt chất điện li, dòng electron Fe → C, bán phản ứng anot/catot và tạo gỉ sắt.',
          modules: [{ name: 'fastinorganicchemistry/ir', purpose: 'SceneIR builder' }],
          relatedApis: [{ name: 'analyzeCorrosionAndProtection', targetId: 'analyzeCorrosionAndProtection', note: 'Phân tích ăn mòn & bảo vệ' }],
          syntax: {
            signature: 'buildElectrochemicalCorrosionScene(options?: { theme?: ThemeId; environment?: "moist-air" | "acid-solution" }): SceneIR',
            parameters: [{ name: 'options', type: '{ theme?: ThemeId; environment?: "moist-air" | "acid-solution" }', required: false, description: 'Môi trường điện li và theme.' }],
            returnType: 'SceneIR',
          },
          exampleCode: `import { buildElectrochemicalCorrosionScene } from 'fastinorganicchemistry/ir';
import { renderSvg } from 'fastinorganicchemistry/svg';
const scene = buildElectrochemicalCorrosionScene({ theme: 'sgk-vietnam', environment: 'moist-air' });
return { scene, svg: renderSvg(scene), latexCount: scene.latexLabels.length };`,
        },
        {
          id: 'buildMetalExtractionScene',
          groupId: 'graphics-scene',
          name: 'buildMetalExtractionScene',
          title: 'buildMetalExtractionScene(method, metal, options?)',
          kind: 'function',
          subpath: './ir',
          summary: 'Dựng sơ đồ quy trình điều chế/tách kim loại (điện phân nóng chảy, nhiệt luyện lò cao, thủy luyện).',
          definition: 'Tách lớp cấu tạo bể điện phân / khối công đoạn và lớp phương trình hóa học KaTeX.',
          modules: [{ name: 'fastinorganicchemistry/ir', purpose: 'SceneIR builder' }],
          relatedApis: [{ name: 'recommendMetalExtraction', targetId: 'recommendMetalExtraction', note: 'Chọn phương pháp tách kim loại' }],
          syntax: {
            signature: 'buildMetalExtractionScene(method: "pyrometallurgy" | "molten-electrolysis" | "hydrometallurgy", metal: string, options?): SceneIR',
            parameters: [
              { name: 'method', type: "'pyrometallurgy' | 'molten-electrolysis' | 'hydrometallurgy'", required: true, description: 'Phương pháp tách kim loại.' },
              { name: 'metal', type: 'string', required: true, description: 'Ký hiệu kim loại (Al, Fe, Ag...).' },
            ],
            returnType: 'SceneIR',
          },
          exampleCode: `import { buildMetalExtractionScene } from 'fastinorganicchemistry/ir';
import { renderSvg } from 'fastinorganicchemistry/svg';
const scene = buildMetalExtractionScene('molten-electrolysis', 'Al', { theme: 'sgk-vietnam' });
return { scene, svg: renderSvg(scene) };`,
        },
        {
          id: 'buildCo2PrecipitateScene',
          groupId: 'graphics-scene',
          name: 'buildCo2PrecipitateScene',
          title: 'buildCo2PrecipitateScene(input, options?)',
          kind: 'function',
          subpath: './ir',
          summary: 'Dựng đồ thị số mol kết tủa CaCO₃/BaCO₃ theo n(CO₂) (dạng tam giác cân hoặc hình thang cân) có đánh dấu điểm làm việc.',
          definition: 'Tự tính các đỉnh cực đại, đoạn bình nguyên (khi có thêm NaOH/KOH) và điểm kết tủa tan hết.',
          modules: [{ name: 'fastinorganicchemistry/ir', purpose: 'SceneIR chart builder' }],
          relatedApis: [{ name: 'solveCo2IntoAlkali', targetId: 'solveCo2IntoAlkali', note: 'Giải định lượng CO₂ vào kiềm' }],
          syntax: {
            signature: 'buildCo2PrecipitateScene(input: Co2IntoAlkaliInput, options?: { theme?: ThemeId }): SceneIR',
            parameters: [{ name: 'input', type: 'Co2IntoAlkaliInput', required: true, description: 'Số mol CO₂, Ca(OH)₂/Ba(OH)₂ và kiềm NaOH/KOH.' }],
            returnType: 'SceneIR',
          },
          exampleCode: `import { buildCo2PrecipitateScene } from 'fastinorganicchemistry/ir';
import { renderSvg } from 'fastinorganicchemistry/svg';
const scene = buildCo2PrecipitateScene(
  { co2Moles: 0.35, caOrBaOH2Moles: 0.2, naOrKOHMoles: 0.15, alkalineEarthCation: 'Ca2+' },
  { theme: 'sgk-vietnam' },
);
return { scene, svg: renderSvg(scene) };`,
        },
        {
          id: 'buildTitrationCurveScene',
          groupId: 'graphics-scene',
          name: 'buildTitrationCurveScene',
          title: 'buildTitrationCurveScene(input, options?)',
          kind: 'function',
          subpath: './ir',
          summary: 'Dựng đường cong chuẩn độ thế oxi hóa–khử E(V) theo thể tích KMnO₄ cho bài toán chuẩn độ Fe²⁺/H₂SO₄.',
          definition: 'Tính thế Nernst trước và sau điểm tương đương, đánh dấu bước nhảy thế và phương trình ion KaTeX.',
          modules: [{ name: 'fastinorganicchemistry/ir', purpose: 'SceneIR chart builder' }],
          relatedApis: [{ name: 'solvePermanganateTitration', targetId: 'solvePermanganateTitration', note: 'Tính nồng độ Fe²⁺ chuẩn độ' }],
          syntax: {
            signature: 'buildTitrationCurveScene(input: PermanganateTitrationInput, options?: { theme?: ThemeId }): SceneIR',
            parameters: [{ name: 'input', type: 'PermanganateTitrationInput', required: true, description: 'Thông số mẫu Fe²⁺ và KMnO₄.' }],
            returnType: 'SceneIR',
          },
          exampleCode: `import { buildTitrationCurveScene } from 'fastinorganicchemistry/ir';
import { renderSvg } from 'fastinorganicchemistry/svg';
const scene = buildTitrationCurveScene(
  { fe2VolumeMl: 25, kmno4Molarity: 0.02, kmno4VolumeMl: 20 },
  { theme: 'sgk-vietnam' },
);
return { scene, svg: renderSvg(scene) };`,
        },
        {
          id: 'buildConversionChainScene',
          groupId: 'graphics-scene',
          name: 'buildConversionChainScene',
          title: 'buildConversionChainScene(family, options?)',
          kind: 'function',
          subpath: './ir',
          summary: 'Dựng sơ đồ chuỗi chuyển hóa Nitrogen, Sulfur hoặc Halogen theo bậc số oxi hóa kèm tác nhân và nhãn KaTeX.',
          definition: 'Tách 3 lớp (mũi tên chuyển hóa, nút chất vô cơ, mức oxi hóa) phục vụ trình diễn từng bước.',
          modules: [{ name: 'fastinorganicchemistry/ir', purpose: 'SceneIR diagram builder' }],
          relatedApis: [{ name: 'getSceneLatexLabels', targetId: 'getSceneLatexLabels', note: 'Trích xuất danh sách nhãn KaTeX' }],
          syntax: {
            signature: 'buildConversionChainScene(family: "nitrogen" | "sulfur" | "halogen", options?: { theme?: ThemeId }): SceneIR',
            parameters: [{ name: 'family', type: "'nitrogen' | 'sulfur' | 'halogen'", required: true, description: 'Họ nguyên tố phi kim cần dựng chuỗi.' }],
            returnType: 'SceneIR',
          },
          exampleCode: `import { buildConversionChainScene } from 'fastinorganicchemistry/ir';
import { renderSvg } from 'fastinorganicchemistry/svg';
const scene = buildConversionChainScene('nitrogen', { theme: 'sgk-vietnam' });
return { scene, svg: renderSvg(scene) };`,
        },
        {
          id: 'createSceneBuilder',
          groupId: 'graphics-scene',
          name: 'createSceneBuilder',
          title: 'createSceneBuilder(options?)',
          kind: 'function',
          subpath: './ir',
          summary: 'Builder thuần chuỗi lệnh (fluent) để tự dựng SceneIR đa lớp tùy biến với lưới, trục và nhãn KaTeX.',
          definition: 'Hỗ trợ setViewport, addLayer, addLine, addPolyline, addPolygon, addCircle, addRect, addArrow, addText và build().',
          modules: [{ name: 'fastinorganicchemistry/ir', purpose: 'Fluent IR builder' }],
          relatedApis: [{ name: 'buildScene', targetId: 'buildScene', note: 'Lắp ghép SceneIR trực tiếp từ layers' }],
          syntax: {
            signature: 'createSceneBuilder(options?: SceneBuilderOptions): SceneBuilder',
            parameters: [{ name: 'options', type: 'SceneBuilderOptions', required: false, description: 'Kích thước, theme, lưới và nhãn trục.' }],
            returnType: 'SceneBuilder',
          },
          exampleCode: `import { createSceneBuilder } from 'fastinorganicchemistry/ir';
import { renderSvg } from 'fastinorganicchemistry/svg';
const scene = createSceneBuilder({
  width: 560,
  height: 320,
  theme: 'nordic-textbook',
  grid: true,
  showAxes: true,
  xLabel: 'Số hiệu Z (Halogen)',
  yLabel: 't° sôi (°C)',
})
  .setViewport({ x: [0, 60], y: [-220, 220] })
  .addPolyline({ id: 'bp-curve', points: [[9, -188.1], [17, -34], [35, 58.8], [53, 184.3]], stroke: '#0369A1', strokeWidth: 2.5 })
  .addCircle({ id: 'f2', center: [9, -188.1], radiusPx: 5, fill: '#0369A1' })
  .addCircle({ id: 'cl2', center: [17, -34], radiusPx: 5, fill: '#0369A1' })
  .addCircle({ id: 'br2', center: [35, 58.8], radiusPx: 5, fill: '#0369A1' })
  .addCircle({ id: 'i2', center: [53, 184.3], radiusPx: 5, fill: '#0369A1' })
  .addText({ id: 't-i2', at: [53, 184.3], text: 'I₂ (184.3°C)', latex: '\\text{I}_2', dxPx: -12, dyPx: -14, align: 'end', fontWeight: 'bold' })
  .build();
return { scene, svg: renderSvg(scene) };`,
        },
        {
          id: 'buildScene',
          groupId: 'graphics-scene',
          name: 'buildScene',
          title: 'buildScene(layers, options?)',
          kind: 'function',
          subpath: './ir',
          summary: 'Đóng gói mảng SceneLayer thành đối tượng SceneIR bất biến hoàn chỉnh kèm chỉ mục latexLabels.',
          definition: 'Tự động thu thập toàn bộ nhãn có thuộc tính latex trong mọi lớp và đóng băng sâu toàn cảnh.',
          modules: [{ name: 'fastinorganicchemistry/ir', purpose: 'IR assembler' }],
          relatedApis: [{ name: 'axesLayer', targetId: 'axesLayer', note: 'Sinh lớp hệ trục tọa độ' }],
          syntax: {
            signature: 'buildScene(layers: readonly SceneLayer[], options?): SceneIR',
            parameters: [
              { name: 'layers', type: 'readonly SceneLayer[]', required: true, description: 'Danh sách lớp vẽ.' },
              { name: 'options', type: 'BuildSceneOptions', required: false, description: 'Khung nhìn, theme và tiêu đề.' },
            ],
            returnType: 'SceneIR',
          },
          exampleCode: `import { fitViewport, axesLayer, legendLayer, buildScene } from 'fastinorganicchemistry/ir';
import { renderSvg } from 'fastinorganicchemistry/svg';
const vp = fitViewport({ x: [0, 5], y: [0, 4] }, { width: 520, height: 300 });
const scene = buildScene(
  [
    axesLayer(vp, 'sgk-vietnam', { grid: true, xLabel: 'n(CO₂)', yLabel: 'n(CaCO₃)' }),
    { id: 'curve', label: 'Đường kết tủa', primitives: [{ kind: 'polyline', id: 'tri', points: [[0, 0], [2, 2], [4, 0]], stroke: '#1D4ED8', strokeWidth: 2.4 }] },
    legendLayer([{ label: 'CaCO₃↓', color: '#1D4ED8', latex: '\\text{CaCO}_3\\downarrow' }], vp, 'sgk-vietnam'),
  ],
  { width: 520, height: 300, theme: 'sgk-vietnam', bounds: vp.bounds },
);
return { scene, svg: renderSvg(scene) };`,
        },
        {
          id: 'fitViewport',
          groupId: 'graphics-scene',
          name: 'fitViewport',
          title: 'fitViewport(bounds, options?)',
          kind: 'function',
          subpath: './ir',
          summary: 'Khởi tạo Viewport bất biến ánh xạ miền dữ liệu 2D (bounds) vào khung pixel (width, height, padding).',
          definition: 'Kiểm định x[1] > x[0] và y[1] > y[0] theo nguyên tắc fail-fast.',
          modules: [{ name: 'fastinorganicchemistry/ir', purpose: 'Viewport math' }],
          relatedApis: [{ name: 'toViewportPoint', targetId: 'toViewportPoint', note: 'Chiếu điểm sang pixel' }],
          syntax: {
            signature: 'fitViewport(bounds: Bounds2D, options?): Viewport',
            parameters: [{ name: 'bounds', type: '{ x: [number, number]; y: [number, number] }', required: true, description: 'Miền tọa độ thế giới.' }],
            returnType: 'Viewport',
          },
          exampleCode: `import { fitViewport } from 'fastinorganicchemistry/ir';
return fitViewport({ x: [0, 10], y: [-3.2, 1.8] }, { width: 600, height: 360 });`,
        },
        {
          id: 'toViewportPoint',
          groupId: 'graphics-scene',
          name: 'toViewportPoint',
          title: 'toViewportPoint(point, viewport)',
          kind: 'function',
          subpath: './ir',
          summary: 'Chuyển đổi tọa độ dữ liệu (x, y) sang tọa độ pixel (px, py) trên màn hình SVG/Canvas.',
          definition: 'Tự đảo chiều trục Oy hướng lên thành tọa độ pixel hướng xuống.',
          modules: [{ name: 'fastinorganicchemistry/ir', purpose: 'Coordinate projection' }],
          relatedApis: [{ name: 'fitViewport', targetId: 'fitViewport', note: 'Tạo Viewport' }],
          syntax: {
            signature: 'toViewportPoint(point: Point2D, viewport: Viewport): Point2D',
            parameters: [
              { name: 'point', type: '[number, number]', required: true, description: 'Điểm trong hệ tọa độ dữ liệu.' },
              { name: 'viewport', type: 'Viewport', required: true, description: 'Khung nhìn đích.' },
            ],
            returnType: 'Point2D',
          },
          exampleCode: `import { fitViewport, toViewportPoint } from 'fastinorganicchemistry/ir';
const vp = fitViewport({ x: [0, 10], y: [0, 10] }, { width: 600, height: 400 });
return { originPx: toViewportPoint([0, 0], vp), centerPx: toViewportPoint([5, 5], vp) };`,
        },
        {
          id: 'niceTicks',
          groupId: 'graphics-scene',
          name: 'niceTicks',
          title: 'niceTicks(min, max, targetCount?)',
          kind: 'function',
          subpath: './ir',
          summary: 'Sinh dãy vạch chia trục đẹp (bội số của 1, 2, 5 × 10ⁿ) trong đoạn [min, max].',
          definition: 'Dùng thuật toán chọn bước chuẩn để nhãn trục luôn gọn và dễ đọc.',
          modules: [{ name: 'fastinorganicchemistry/ir', purpose: 'Axis tick generator' }],
          relatedApis: [{ name: 'axesLayer', targetId: 'axesLayer', note: 'Sử dụng niceTicks vẽ lưới & trục' }],
          syntax: {
            signature: 'niceTicks(min: number, max: number, targetCount?: number): readonly number[]',
            parameters: [
              { name: 'min', type: 'number', required: true, description: 'Giá trị nhỏ nhất.' },
              { name: 'max', type: 'number', required: true, description: 'Giá trị lớn nhất.' },
              { name: 'targetCount', type: 'number', required: false, description: 'Số lượng vạch chia mục tiêu (mặc định 6).' },
            ],
            returnType: 'readonly number[]',
          },
          exampleCode: `import { niceTicks } from 'fastinorganicchemistry/ir';
return { ticksPotential: niceTicks(-3.1, 1.6, 6), ticksMoles: niceTicks(0, 0.85, 5) };`,
        },
        {
          id: 'axesLayer',
          groupId: 'graphics-scene',
          name: 'axesLayer',
          title: 'axesLayer(viewport, themeId?, options?)',
          kind: 'function',
          subpath: './ir',
          summary: 'Tạo lớp hệ trục tọa độ, lưới nền và nhãn trục chuẩn theo theme.',
          definition: 'Sinh các primitive line, arrow, text bất biến gắn nhãn trục X/Y.',
          modules: [{ name: 'fastinorganicchemistry/ir', purpose: 'Axes layer factory' }],
          relatedApis: [{ name: 'legendLayer', targetId: 'legendLayer', note: 'Tạo lớp chú giải' }],
          syntax: {
            signature: 'axesLayer(viewport: Viewport, themeId?: ThemeId, options?): SceneLayer',
            parameters: [
              { name: 'viewport', type: 'Viewport', required: true, description: 'Viewport đã căn chỉnh.' },
              { name: 'themeId', type: 'ThemeId', required: false, description: 'Theme áp dụng.' },
            ],
            returnType: 'SceneLayer',
          },
          exampleCode: `import { fitViewport, axesLayer, buildScene } from 'fastinorganicchemistry/ir';
import { renderSvg } from 'fastinorganicchemistry/svg';
const vp = fitViewport({ x: [0, 40], y: [0.4, 1.7] }, { width: 520, height: 280 });
const layer = axesLayer(vp, 'sgk-vietnam', { grid: true, xLabel: 'V(KMnO₄) mL', yLabel: 'E (V)' });
const scene = buildScene([layer], { width: 520, height: 280, bounds: vp.bounds });
return { primitiveCount: layer.primitives.length, scene, svg: renderSvg(scene) };`,
        },
        {
          id: 'legendLayer',
          groupId: 'graphics-scene',
          name: 'legendLayer',
          title: 'legendLayer(entries, viewport, themeId?)',
          kind: 'function',
          subpath: './ir',
          summary: 'Tạo lớp chú giải màu sắc & nhãn KaTeX đặt gọn ở góc trên phải khung đồ thị.',
          definition: 'Hiển thị chấm màu tương ứng từng chuỗi dữ liệu cùng văn bản mô tả.',
          modules: [{ name: 'fastinorganicchemistry/ir', purpose: 'Legend layer factory' }],
          relatedApis: [{ name: 'axesLayer', targetId: 'axesLayer', note: 'Tạo lớp trục' }],
          syntax: {
            signature: 'legendLayer(entries: readonly LegendEntry[], viewport: Viewport, themeId?: ThemeId): SceneLayer',
            parameters: [
              { name: 'entries', type: 'readonly { label: string; color: string; latex?: string }[]', required: true, description: 'Danh sách mục chú giải.' },
              { name: 'viewport', type: 'Viewport', required: true, description: 'Viewport hiện tại.' },
            ],
            returnType: 'SceneLayer',
          },
          exampleCode: `import { fitViewport, axesLayer, legendLayer, buildScene } from 'fastinorganicchemistry/ir';
import { renderSvg } from 'fastinorganicchemistry/svg';
const vp = fitViewport({ x: [0, 10], y: [0, 10] }, { width: 520, height: 280 });
const leg = legendLayer([
  { label: 'Fe²⁺ (lục nhạt)', color: '#16A34A', latex: '\\text{Fe}^{2+}' },
  { label: 'MnO₄⁻ (tím đậm)', color: '#7E22CE', latex: '\\text{MnO}_4^-' },
], vp, 'sgk-vietnam');
const scene = buildScene([axesLayer(vp), leg], { width: 520, height: 280, bounds: vp.bounds });
return { scene, svg: renderSvg(scene) };`,
        },
        {
          id: 'hitTestScene',
          groupId: 'graphics-scene',
          name: 'hitTestScene',
          title: 'hitTestScene(scene, pixelPoint, tolerancePx?)',
          kind: 'function',
          subpath: './ir',
          summary: 'Kiểm tra va chạm tọa độ chuột (px, py) với các hình học trong SceneIR để hỗ trợ tương tác chọn nguyên tử/điểm.',
          definition: 'Tìm primitive gần nhất trong bán kính tolerancePx và trả về layerId, primitiveId, kind và khoảng cách.',
          modules: [{ name: 'fastinorganicchemistry/ir', purpose: 'Interactive hit-testing' }],
          relatedApis: [{ name: 'toViewportPoint', targetId: 'toViewportPoint', note: 'Quy đổi tọa độ sang pixel' }],
          syntax: {
            signature: 'hitTestScene(scene: SceneIR, pixelPoint: Point2D, tolerancePx?: number): HitTestResult | null',
            parameters: [
              { name: 'scene', type: 'SceneIR', required: true, description: 'Cảnh SceneIR cần kiểm tra.' },
              { name: 'pixelPoint', type: '[number, number]', required: true, description: 'Tọa độ con trỏ theo pixel.' },
              { name: 'tolerancePx', type: 'number', required: false, description: 'Sai số chọn (mặc định 14px).' },
            ],
            returnType: 'HitTestResult | null',
          },
          exampleCode: `import { buildCrystalLatticeScene, hitTestScene, toViewportPoint } from 'fastinorganicchemistry/ir';
const scene = buildCrystalLatticeScene('BCC');
const centerPrim = scene.layers.find((l) => l.id === 'interior-atoms').primitives[0];
const px = toViewportPoint(centerPrim.center, scene.viewport);
const hit = hitTestScene(scene, px, 20);
return { testedPixel: px, hit };`,
        },
        {
          id: 'getSceneLatexLabels',
          groupId: 'graphics-scene',
          name: 'getSceneLatexLabels',
          title: 'getSceneLatexLabels(scene)',
          kind: 'function',
          subpath: './ir',
          summary: 'Trích xuất toàn bộ danh sách nhãn KaTeX (latexLabels) gắn trong SceneIR để render lớp toán/hóa sắc nét.',
          definition: 'Dùng bởi @webdocs/scene-renderer trên Slidekit-Studio, Remotion-Studio và MDX-Book-Studio.',
          modules: [{ name: 'fastinorganicchemistry/ir', purpose: 'KaTeX label extraction' }],
          relatedApis: [{ name: 'buildConversionChainScene', targetId: 'buildConversionChainScene', note: 'Sơ đồ chuỗi chuyển hóa có nhãn KaTeX' }],
          syntax: {
            signature: 'getSceneLatexLabels(scene: SceneIR): readonly LatexLabel[]',
            parameters: [{ name: 'scene', type: 'SceneIR', required: true, description: 'Cảnh SceneIR bất kỳ.' }],
            returnType: 'readonly LatexLabel[]',
          },
          exampleCode: `import { buildConversionChainScene, getSceneLatexLabels } from 'fastinorganicchemistry/ir';
import { toTable } from 'fastinorganicchemistry/serialization';
const scene = buildConversionChainScene('sulfur');
const labels = getSceneLatexLabels(scene);
return {
  count: labels.length,
  table: toTable(
    labels.map((l) => ({ id: l.id, layerId: l.layerId, text: l.text, latex: l.latex })),
    [
      { key: 'id', label: 'ID' },
      { key: 'layerId', label: 'Lớp' },
      { key: 'text', label: 'Nhãn văn bản' },
      { key: 'latex', label: 'Biểu thức KaTeX' },
    ],
    'Danh sách nhãn KaTeX trích xuất từ chuỗi Sulfur',
  ),
};`,
        },
      ],
    },
    {
      id: 'graphics-render',
      name: 'Drivers Xuất Đồ họa (SVG & Canvas)',
      description: 'Các driver độc lập nền tảng đọc SceneIR và kết xuất ra chuỗi SVG an toàn hoặc Canvas 2D.',
      items: [
        {
          id: 'renderSvg',
          groupId: 'graphics-render',
          name: 'renderSvg',
          title: 'renderSvg(scene, options?)',
          kind: 'function',
          subpath: './svg',
          summary: 'Kết xuất SceneIR thành chuỗi XML <svg> thuần không chứa script/inline event, kèm <g data-layer="...">.',
          definition: 'Hỗ trợ ghi đè theme lúc vẽ và lọc hiển thị theo danh sách visibleLayers.',
          modules: [{ name: 'fastinorganicchemistry/svg', purpose: 'SVG driver' }],
          relatedApis: [{ name: 'SvgDriver', targetId: 'SvgDriver', note: 'Đối tượng Driver chuẩn' }],
          syntax: {
            signature: 'renderSvg(scene: SceneIR, options?: RenderSvgOptions): string',
            parameters: [
              { name: 'scene', type: 'SceneIR', required: true, description: 'Cảnh SceneIR bất biến.' },
              { name: 'options', type: 'RenderSvgOptions', required: false, description: 'Theme ghi đè, bật/tắt nền, danh sách lớp hiển thị.' },
            ],
            returnType: 'string',
          },
          exampleCode: `import { buildConversionChainScene } from 'fastinorganicchemistry/ir';
import { renderSvg } from 'fastinorganicchemistry/svg';
const scene = buildConversionChainScene('halogen', { theme: 'blueprint-cad' });
const svg = renderSvg(scene);
return { scene, svg, byteLength: svg.length };`,
        },
        {
          id: 'SvgDriver',
          groupId: 'graphics-render',
          name: 'SvgDriver',
          title: 'SvgDriver',
          kind: 'driver',
          subpath: './svg',
          summary: 'Đối tượng Driver chuẩn đóng gói hàm renderSvg cho hệ thống kết xuất thống nhất.',
          definition: 'Bất biến với thuộc tính kind = "SvgDriver", name và phương thức render(scene, options?).',
          modules: [{ name: 'fastinorganicchemistry/svg', purpose: 'SVG driver object' }],
          relatedApis: [{ name: 'renderSvg', targetId: 'renderSvg', note: 'Hàm kết xuất SVG trực tiếp' }],
          syntax: { signature: 'const SvgDriver: { readonly kind: "SvgDriver"; readonly name: string; render: typeof renderSvg }', parameters: [], returnType: 'SvgDriver' },
          exampleCode: `import { buildCrystalLatticeScene } from 'fastinorganicchemistry/ir';
import { SvgDriver } from 'fastinorganicchemistry/svg';
const scene = buildCrystalLatticeScene('HCP', { theme: 'manuscript-parchment' });
const svg = SvgDriver.render(scene);
return { driver: SvgDriver.name, scene, svg };`,
        },
        {
          id: 'renderCanvas',
          groupId: 'graphics-render',
          name: 'renderCanvas',
          title: 'renderCanvas(scene, ctx, options?)',
          kind: 'function',
          subpath: './canvas',
          summary: 'Vẽ toàn bộ các lớp SceneIR lên CanvasRenderingContext2D hoặc bất kỳ Canvas2DContextLike nào.',
          definition: 'Không import DOM nên chạy sạch cả trên trình duyệt (tab Canvas) và trên mock context khi unit test.',
          modules: [{ name: 'fastinorganicchemistry/canvas', purpose: 'Canvas driver' }],
          relatedApis: [{ name: 'CanvasDriver', targetId: 'CanvasDriver', note: 'Đối tượng CanvasDriver chuẩn' }],
          syntax: {
            signature: 'renderCanvas(scene: SceneIR, ctx: Canvas2DContextLike, options?: RenderCanvasOptions): void',
            parameters: [
              { name: 'scene', type: 'SceneIR', required: true, description: 'Cảnh SceneIR bất biến.' },
              { name: 'ctx', type: 'Canvas2DContextLike', required: true, description: 'Ngữ cảnh vẽ 2D.' },
              { name: 'options', type: 'RenderCanvasOptions', required: false, description: 'Tùy chọn DPR, theme và lớp hiển thị.' },
            ],
            returnType: 'void',
          },
          exampleCode: `import { buildElectrochemicalCorrosionScene } from 'fastinorganicchemistry/ir';
import { renderCanvas } from 'fastinorganicchemistry/canvas';
const scene = buildElectrochemicalCorrosionScene({ theme: 'cinema-dark' });
let drawCalls = 0;
const noop = () => { drawCalls += 1; };
const mockCtx = {
  save: noop, restore: noop, scale: noop, clearRect: noop, fillRect: noop,
  strokeRect: noop, beginPath: noop, closePath: noop, moveTo: noop, lineTo: noop,
  arc: noop, ellipse: noop, fill: noop, stroke: noop, setLineDash: noop, fillText: noop,
  fillStyle: '', strokeStyle: '', lineWidth: 1, globalAlpha: 1, font: '', textAlign: 'left', textBaseline: 'alphabetic',
};
renderCanvas(scene, mockCtx);
return { scene, canvasDrawCallsVerified: drawCalls, hint: 'Mở tab Canvas để xem kết xuất trực tiếp trên <canvas> HTML5!' };`,
        },
        {
          id: 'CanvasDriver',
          groupId: 'graphics-render',
          name: 'CanvasDriver',
          title: 'CanvasDriver',
          kind: 'driver',
          subpath: './canvas',
          summary: 'Đối tượng Driver chuẩn đóng gói hàm renderCanvas cho kết xuất raster tốc độ cao.',
          definition: 'Bất biến với kind = "CanvasDriver", name và phương thức render(scene, ctx, options?).',
          modules: [{ name: 'fastinorganicchemistry/canvas', purpose: 'Canvas driver object' }],
          relatedApis: [{ name: 'renderCanvas', targetId: 'renderCanvas', note: 'Hàm vẽ Canvas trực tiếp' }],
          syntax: { signature: 'const CanvasDriver: { readonly kind: "CanvasDriver"; readonly name: string; render: typeof renderCanvas }', parameters: [], returnType: 'CanvasDriver' },
          exampleCode: `import { buildTitrationCurveScene } from 'fastinorganicchemistry/ir';
import { CanvasDriver } from 'fastinorganicchemistry/canvas';
const scene = buildTitrationCurveScene({ fe2VolumeMl: 25, kmno4Molarity: 0.02, kmno4VolumeMl: 20 });
return { driverName: CanvasDriver.name, kind: CanvasDriver.kind, scene };`,
        },
      ],
    },
    {
      id: 'graphics-tables-exports',
      name: 'Tuần tự hóa JSON, Bảng & CSV',
      description: 'Mã hóa/giải mã envelope schema 2.0 (bảo toàn BigInt, NaN, Infinity), tạo bảng DataTable và xuất CSV.',
      items: [
        {
          id: 'encodeJson',
          groupId: 'graphics-tables-exports',
          name: 'encodeJson',
          title: 'encodeJson(target)',
          kind: 'function',
          subpath: './serialization',
          summary: 'Đóng gói dữ liệu trong envelope chuẩn { schemaVersion: "2.0", package: "fastinorganicchemistry", data }, bảo toàn BigInt và số đặc biệt.',
          definition: 'Tự chuyển đổi bigint sang { __type: "bigint" } và NaN/Infinity sang { __type: "special-number" }.',
          modules: [{ name: 'fastinorganicchemistry/serialization', purpose: 'JSON encoder' }],
          relatedApis: [{ name: 'decodeJson', targetId: 'decodeJson', note: 'Khôi phục dữ liệu từ chuỗi JSON' }],
          syntax: {
            signature: 'encodeJson<T>(target: T): string',
            parameters: [{ name: 'target', type: 'T', required: true, description: 'Đối tượng dữ liệu cần tuần tự hóa.' }],
            returnType: 'string',
          },
          exampleCode: `import { encodeJson } from 'fastinorganicchemistry/serialization';
const encoded = encodeJson({
  stoichRatio: { num: 5n, den: 1n },
  infiniteRatio: Number.POSITIVE_INFINITY,
  species: 'KMnO4 / FeSO4',
});
return { encoded, length: encoded.length };`,
        },
        {
          id: 'decodeJson',
          groupId: 'graphics-tables-exports',
          name: 'decodeJson',
          title: 'decodeJson(json)',
          kind: 'function',
          subpath: './serialization',
          summary: 'Giải mã chuỗi JSON envelope v2.0, khôi phục chính xác kiểu BigInt, NaN/Infinity và đóng băng kết quả.',
          definition: 'Kiểm định schemaVersion và package; ném PARSE_ERROR nếu cấu trúc không hợp lệ.',
          modules: [{ name: 'fastinorganicchemistry/serialization', purpose: 'JSON decoder' }],
          relatedApis: [{ name: 'encodeJson', targetId: 'encodeJson', note: 'Đóng gói chuỗi JSON' }],
          syntax: {
            signature: 'decodeJson<T = unknown>(json: string): T',
            parameters: [{ name: 'json', type: 'string', required: true, description: 'Chuỗi JSON tạo bởi encodeJson.' }],
            returnType: 'T',
          },
          exampleCode: `import { encodeJson, decodeJson } from 'fastinorganicchemistry/serialization';
const raw = encodeJson({ ratio: { num: 3n, den: 2n }, limit: Number.POSITIVE_INFINITY });
const restored = decodeJson(raw);
return {
  restored,
  isBigIntRestored: typeof restored.ratio.num === 'bigint',
  isFrozen: Object.isFrozen(restored),
};`,
        },
        {
          id: 'toTable',
          groupId: 'graphics-tables-exports',
          name: 'toTable',
          title: 'toTable(rows, columns?, title?)',
          kind: 'function',
          subpath: './serialization',
          summary: 'Tạo đối tượng DataTable chuẩn bất biến để hiển thị trên tab Table hoặc xuất sang CSV.',
          definition: 'Tự suy luận danh sách cột và căn lề phải cho cột số học khi không truyền columns.',
          modules: [{ name: 'fastinorganicchemistry/serialization', purpose: 'Table builder' }],
          relatedApis: [{ name: 'toCsv', targetId: 'toCsv', note: 'Xuất bảng sang CSV' }],
          syntax: {
            signature: 'toTable(rows: readonly Record<string, unknown>[], columns?: readonly DataTableColumn[], title?: string): DataTable',
            parameters: [
              { name: 'rows', type: 'readonly Record<string, unknown>[]', required: true, description: 'Mảng bản ghi dòng.' },
              { name: 'columns', type: 'readonly DataTableColumn[]', required: false, description: 'Cấu hình tiêu đề & căn lề cột.' },
              { name: 'title', type: 'string', required: false, description: 'Tiêu đề bảng.' },
            ],
            returnType: 'DataTable',
          },
          exampleCode: `import { HALOGEN_DATA } from 'fastinorganicchemistry';
import { toTable } from 'fastinorganicchemistry/serialization';
return toTable(
  HALOGEN_DATA.map((h) => ({ formula: h.formula, Z: h.atomicNumber, EN: h.electronegativity, E0: h.standardPotentialV })),
  [
    { key: 'formula', label: 'Đơn chất' },
    { key: 'Z', label: 'Z', align: 'right' },
    { key: 'EN', label: 'Độ âm điện', align: 'right' },
    { key: 'E0', label: 'E° (V)', align: 'right' },
  ],
  'Bảng tóm tắt nhóm VIIA',
);`,
        },
        {
          id: 'toCsv',
          groupId: 'graphics-tables-exports',
          name: 'toCsv',
          title: 'toCsv(source)',
          kind: 'function',
          subpath: './serialization',
          summary: 'Xuất DataTable hoặc mảng đối tượng sang chuỗi CSV chuẩn RFC 4180.',
          definition: 'Tự động escape dấu ngoặc kép, dấu phẩy và ký tự xuống dòng trong ô dữ liệu.',
          modules: [{ name: 'fastinorganicchemistry/serialization', purpose: 'CSV exporter' }],
          relatedApis: [{ name: 'toTable', targetId: 'toTable', note: 'Tạo DataTable nguồn' }],
          syntax: {
            signature: 'toCsv(source: DataTable | readonly Record<string, unknown>[]): string',
            parameters: [{ name: 'source', type: 'DataTable | readonly Record<string, unknown>[]', required: true, description: 'Bảng dữ liệu nguồn.' }],
            returnType: 'string',
          },
          exampleCode: `import { FLAME_TEST_COLORS } from 'fastinorganicchemistry';
import { toCsv } from 'fastinorganicchemistry/serialization';
const csv = toCsv(FLAME_TEST_COLORS);
return { csv, lineCount: csv.split('\\n').length };`,
        },
      ],
    },
  ],
};

export const PILLAR_6_ERRORS: JsMajorGroup = {
  id: 'pillar-6-errors',
  scope: 'public',
  name: '6. Lỗi, Kiểm định & Chẩn đoán',
  description: 'Hệ thống 12 mã ErrorCode chuẩn fail-fast, lớp lỗi bất biến FastInorganicChemistryError và các type guard.',
  groups: [
    {
      id: 'errors-serialization',
      name: '12 Mã Lỗi Chuẩn & Type Guards',
      description: 'Cấu trúc lỗi chuẩn hóa [CODE] operation: message kèm đối tượng details bất biến.',
      items: [
        {
          id: 'FASTINORGANICCHEMISTRY_ERROR_CODES',
          groupId: 'errors-serialization',
          name: 'FASTINORGANICCHEMISTRY_ERROR_CODES',
          title: 'FASTINORGANICCHEMISTRY_ERROR_CODES',
          kind: 'const',
          subpath: './errors',
          summary: 'Danh sách bất biến gồm đúng 12 mã lỗi chuẩn hệ sinh thái js-compute-packages.',
          definition: 'INVALID_OPTION, INVALID_ID, MISSING_FIELD, NOT_FOUND, DUPLICATE_ID, WRONG_KIND, INVALID_INPUT, PARSE_ERROR, COMPUTATION_FAILED, LIMIT_EXCEEDED, ABORTED, IO_ERROR.',
          modules: [{ name: 'fastinorganicchemistry/errors', purpose: 'Error codes' }],
          relatedApis: [{ name: 'isFastInorganicChemistryErrorCode', targetId: 'isFastInorganicChemistryErrorCode', note: 'Kiểm tra mã lỗi hợp lệ' }],
          syntax: { signature: 'const FASTINORGANICCHEMISTRY_ERROR_CODES: readonly ErrorCode[]', parameters: [], returnType: 'readonly ErrorCode[]' },
          exampleCode: `import { FASTINORGANICCHEMISTRY_ERROR_CODES } from 'fastinorganicchemistry/errors';
return { totalCodes: FASTINORGANICCHEMISTRY_ERROR_CODES.length, codes: FASTINORGANICCHEMISTRY_ERROR_CODES };`,
        },
        {
          id: 'FastInorganicChemistryError',
          groupId: 'errors-serialization',
          name: 'FastInorganicChemistryError',
          title: 'new FastInorganicChemistryError(code, operation, message, details?)',
          kind: 'class',
          subpath: './errors',
          summary: 'Lớp lỗi chuyên biệt bất biến với thuộc tính code, operation và details.',
          definition: 'Định dạng thông báo thống nhất "[${code}] ${operation}: ${message}" và đóng băng ngay trong constructor.',
          modules: [{ name: 'fastinorganicchemistry/errors', purpose: 'Error class' }],
          relatedApis: [{ name: 'isFastInorganicChemistryError', targetId: 'isFastInorganicChemistryError', note: 'Type guard nhận diện lỗi gói' }],
          syntax: {
            signature: 'class FastInorganicChemistryError extends Error',
            parameters: [
              { name: 'code', type: 'ErrorCode', required: true, description: 'Một trong 12 ErrorCode chuẩn.' },
              { name: 'operation', type: 'string', required: true, description: 'Tên hàm phát sinh lỗi.' },
              { name: 'message', type: 'string', required: true, description: 'Thông điệp mô tả lỗi.' },
              { name: 'details', type: 'ErrorDetails', required: false, description: 'Thông tin chẩn đoán bổ sung.' },
            ],
            returnType: 'FastInorganicChemistryError',
          },
          exampleCode: `import { FastInorganicChemistryError } from 'fastinorganicchemistry/errors';
const err = new FastInorganicChemistryError('INVALID_INPUT', 'solveCo2IntoAlkali', 'Số mol CO2 không được âm.', { field: 'co2Moles', received: -0.2 });
return { name: err.name, code: err.code, operation: err.operation, message: err.message, details: err.details };`,
        },
        {
          id: 'isFastInorganicChemistryError',
          groupId: 'errors-serialization',
          name: 'isFastInorganicChemistryError',
          title: 'isFastInorganicChemistryError(value)',
          kind: 'function',
          subpath: './errors',
          summary: 'Type guard kiểm tra một ngoại lệ bắt được có phải là FastInorganicChemistryError hay không.',
          definition: 'Dùng trong khối catch để xử lý an toàn các mã lỗi có cấu trúc.',
          modules: [{ name: 'fastinorganicchemistry/errors', purpose: 'Error type guard' }],
          relatedApis: [{ name: 'FastInorganicChemistryError', targetId: 'FastInorganicChemistryError', note: 'Lớp lỗi nguồn' }],
          syntax: {
            signature: 'isFastInorganicChemistryError(value: unknown): value is FastInorganicChemistryError',
            parameters: [{ name: 'value', type: 'unknown', required: true, description: 'Giá trị cần kiểm tra trong catch.' }],
            returnType: 'boolean',
          },
          exampleCode: `import { lookupSubstance } from 'fastinorganicchemistry';
import { isFastInorganicChemistryError } from 'fastinorganicchemistry/errors';
try {
  lookupSubstance('Unobtainium999');
  return { caught: false };
} catch (err) {
  return {
    caught: isFastInorganicChemistryError(err),
    code: isFastInorganicChemistryError(err) ? err.code : null,
    message: err.message,
  };
}`,
        },
        {
          id: 'isFastInorganicChemistryErrorCode',
          groupId: 'errors-serialization',
          name: 'isFastInorganicChemistryErrorCode',
          title: 'isFastInorganicChemistryErrorCode(value)',
          kind: 'function',
          subpath: './errors',
          summary: 'Type guard kiểm tra một chuỗi có nằm trong 12 ErrorCode chuẩn hay không.',
          definition: 'Tra cứu O(1) qua tập Set nội bộ.',
          modules: [{ name: 'fastinorganicchemistry/errors', purpose: 'Error code guard' }],
          relatedApis: [{ name: 'FASTINORGANICCHEMISTRY_ERROR_CODES', targetId: 'FASTINORGANICCHEMISTRY_ERROR_CODES', note: '12 mã lỗi chuẩn' }],
          syntax: {
            signature: 'isFastInorganicChemistryErrorCode(value: unknown): value is ErrorCode',
            parameters: [{ name: 'value', type: 'unknown', required: true, description: 'Chuỗi cần kiểm tra.' }],
            returnType: 'boolean',
          },
          exampleCode: `import { isFastInorganicChemistryErrorCode } from 'fastinorganicchemistry/errors';
return {
  validCode: isFastInorganicChemistryErrorCode('COMPUTATION_FAILED'),
  invalidCode: isFastInorganicChemistryErrorCode('RANDOM_ERROR'),
};`,
        },
      ],
    },
  ],
};

export const PILLAR_7_TYPES: JsMajorGroup = {
  id: 'pillar-7-types',
  scope: 'public',
  name: '7. Hợp đồng TypeScript',
  description: 'Các interface và type bất biến (readonly) xuất qua subpath ./types phục vụ tích hợp TypeScript strict.',
  groups: [
    {
      id: 'types-models-results',
      name: 'Thực thể & Kết quả Tính toán',
      description: 'Hợp đồng kiểu dữ liệu cho chất vô cơ, kim loại, hợp kim, nước cứng và phức chất.',
      items: [
        {
          id: 'type-InorganicSubstance',
          groupId: 'types-models-results',
          name: 'InorganicSubstance',
          title: 'interface InorganicSubstance',
          kind: 'type',
          subpath: './types',
          summary: 'Hợp đồng BaseEntity<"InorganicSubstance"> mô tả một chất vô cơ bất biến.',
          definition: 'Bao gồm formula, name, category, state, color, colorHex, molarMass, solubility và note.',
          modules: [{ name: 'fastinorganicchemistry/types', purpose: 'Entity type contract' }],
          relatedApis: [{ name: 'createInorganicSubstance', targetId: 'createInorganicSubstance', note: 'Hàm khởi tạo thực thể' }],
          syntax: { signature: 'interface InorganicSubstance extends BaseEntity<"InorganicSubstance">', parameters: [], returnType: 'InorganicSubstance' },
          exampleCode: `import { createInorganicSubstance } from 'fastinorganicchemistry';
const entity = createInorganicSubstance('BaSO4Spec', { formula: 'BaSO4' });
return { kind: entity.kind, id: entity.id, formula: entity.formula, color: entity.color, molarMass: entity.molarMass };`,
        },
        {
          id: 'type-MetalSample',
          groupId: 'types-models-results',
          name: 'MetalSample',
          title: 'interface MetalSample',
          kind: 'type',
          subpath: './types',
          summary: 'Hợp đồng BaseEntity<"MetalSample"> biểu diễn mẫu kim loại với mạng tinh thể và tính khử.',
          definition: 'Lưu trữ symbol, atomicMass, valence, standardPotentialV, lattice, massGrams, moles và reducingRank.',
          modules: [{ name: 'fastinorganicchemistry/types', purpose: 'Metallurgy type contract' }],
          relatedApis: [{ name: 'createMetalSample', targetId: 'createMetalSample', note: 'Hàm khởi tạo mẫu kim loại' }],
          syntax: { signature: 'interface MetalSample extends BaseEntity<"MetalSample">', parameters: [], returnType: 'MetalSample' },
          exampleCode: `import { createMetalSample } from 'fastinorganicchemistry';
const m = createMetalSample('AlSample', { symbol: 'Al', massGrams: 5.4 });
return m;`,
        },
        {
          id: 'type-HardWaterSample',
          groupId: 'types-models-results',
          name: 'HardWaterSample',
          title: 'interface HardWaterSample',
          kind: 'type',
          subpath: './types',
          summary: 'Hợp đồng BaseEntity<"HardWaterSample"> biểu diễn mẫu nước chứa Ca²⁺, Mg²⁺ và các anion.',
          definition: 'Tích hợp sẵn totalHardnessMmolL và chargeBalanceDelta.',
          modules: [{ name: 'fastinorganicchemistry/types', purpose: 'Water chemistry contract' }],
          relatedApis: [{ name: 'createHardWaterSample', targetId: 'createHardWaterSample', note: 'Hàm khởi tạo mẫu nước cứng' }],
          syntax: { signature: 'interface HardWaterSample extends BaseEntity<"HardWaterSample">', parameters: [], returnType: 'HardWaterSample' },
          exampleCode: `import { createHardWaterSample } from 'fastinorganicchemistry';
return createHardWaterSample('TempHard', { volumeLiters: 2, caMolar: 0.002, mgMolar: 0.001, hco3Molar: 0.006 });`,
        },
        {
          id: 'type-CoordinationComplex',
          groupId: 'types-models-results',
          name: 'CoordinationComplex',
          title: 'interface CoordinationComplex',
          kind: 'type',
          subpath: './types',
          summary: 'Hợp đồng BaseEntity<"CoordinationComplex"> mô tả phức chất kim loại chuyển tiếp.',
          definition: 'Gồm centralMetal, oxidationState, ligands, coordinationNumber (2|4|6), geometry và netCharge.',
          modules: [{ name: 'fastinorganicchemistry/types', purpose: 'Complex chemistry contract' }],
          relatedApis: [{ name: 'createCoordinationComplex', targetId: 'createCoordinationComplex', note: 'Hàm khởi tạo phức chất' }],
          syntax: { signature: 'interface CoordinationComplex extends BaseEntity<"CoordinationComplex">', parameters: [], returnType: 'CoordinationComplex' },
          exampleCode: `import { createCoordinationComplex } from 'fastinorganicchemistry';
return createCoordinationComplex('CoCl4', {
  formula: '[CoCl4]2-',
  centralMetal: 'Co',
  oxidationState: 2,
  ligands: [{ formula: 'Cl-', count: 4 }],
  geometry: 'tetrahedral',
});`,
        },
      ],
    },
    {
      id: 'types-graphics-theme',
      name: 'Hợp đồng SceneIR, Theme & Lỗi',
      description: 'Các kiểu dữ liệu trung gian dùng chung giữa gói tính toán và tầng hiển thị @webdocs/scene-renderer.',
      items: [
        {
          id: 'type-SceneIR',
          groupId: 'types-graphics-theme',
          name: 'SceneIR',
          title: 'interface SceneIR',
          kind: 'type',
          subpath: './types',
          summary: 'Hợp đồng đồ họa trung gian phiên bản 2.0 gồm viewport, layers phân bước và latexLabels.',
          definition: 'Tách biệt hoàn toàn lõi tính toán khỏi SVG/Canvas driver và các Studio trình diễn.',
          modules: [{ name: 'fastinorganicchemistry/types', purpose: 'IR contract' }],
          relatedApis: [{ name: 'buildScene', targetId: 'buildScene', note: 'Khởi tạo SceneIR' }],
          syntax: { signature: 'interface SceneIR { readonly kind: "SceneIR"; readonly version: "2.0"; readonly layers: readonly SceneLayer[]; ... }', parameters: [], returnType: 'SceneIR' },
          exampleCode: `import { buildCrystalLatticeScene } from 'fastinorganicchemistry/ir';
const scene = buildCrystalLatticeScene('BCC');
return { kind: scene.kind, version: scene.version, width: scene.width, height: scene.height, layerCount: scene.layers.length, scene };`,
        },
        {
          id: 'type-ThemeSpec',
          groupId: 'types-graphics-theme',
          name: 'ThemeSpec',
          title: 'interface ThemeSpec',
          kind: 'type',
          subpath: './types',
          summary: 'Hợp đồng bảng màu ThemeSpec gồm id, meta (mode, printSafe, colorblindSafe) và 10 slots màu chuẩn.',
          definition: 'Đảm bảo độ tương phản WCAG AA >= 4.5 cho cặp ink/canvas.',
          modules: [{ name: 'fastinorganicchemistry/types', purpose: 'Theme contract' }],
          relatedApis: [{ name: 'getTheme', targetId: 'getTheme', note: 'Lấy ThemeSpec theo ThemeId' }],
          syntax: { signature: 'interface ThemeSpec { readonly id: ThemeId; readonly meta: ThemeMeta; readonly slots: ThemeSlots }', parameters: [], returnType: 'ThemeSpec' },
          exampleCode: `import { getTheme } from 'fastinorganicchemistry/themes';
return getTheme('nordic-textbook');`,
        },
        {
          id: 'type-DataTable',
          groupId: 'types-graphics-theme',
          name: 'DataTable',
          title: 'interface DataTable',
          kind: 'type',
          subpath: './types',
          summary: 'Hợp đồng bảng dữ liệu chuẩn hóa gồm title, columns và rows bất biến.',
          definition: 'Tương thích trực tiếp với tab Table trên JSAtlas và hàm toCsv.',
          modules: [{ name: 'fastinorganicchemistry/types', purpose: 'Table contract' }],
          relatedApis: [{ name: 'toTable', targetId: 'toTable', note: 'Hàm khởi tạo DataTable' }],
          syntax: { signature: 'interface DataTable { readonly kind: "DataTable"; readonly columns: readonly DataTableColumn[]; readonly rows: ... }', parameters: [], returnType: 'DataTable' },
          exampleCode: `import { toTable } from 'fastinorganicchemistry/serialization';
return toTable(
  [{ ion: 'Cu2+', color: 'Xanh lam' }, { ion: 'Fe3+', color: 'Vàng nâu' }, { ion: 'MnO4-', color: 'Tím đậm' }],
  [{ key: 'ion', label: 'Ion dung dịch' }, { key: 'color', label: 'Màu đặc trưng' }],
  'Mẫu đối tượng DataTable',
);`,
        },
        {
          id: 'type-ErrorCode',
          groupId: 'types-graphics-theme',
          name: 'ErrorCode',
          title: 'type ErrorCode',
          kind: 'type',
          subpath: './types',
          summary: 'Kiểu union gồm đúng 12 mã lỗi chuẩn dùng chung toàn bộ hệ sinh thái js-compute-packages.',
          definition: 'Dùng trong FastInorganicChemistryError và type guard isFastInorganicChemistryErrorCode.',
          modules: [{ name: 'fastinorganicchemistry/types', purpose: 'Error contract' }],
          relatedApis: [{ name: 'FASTINORGANICCHEMISTRY_ERROR_CODES', targetId: 'FASTINORGANICCHEMISTRY_ERROR_CODES', note: 'Mảng runtime 12 mã lỗi' }],
          syntax: { signature: 'type ErrorCode = "INVALID_OPTION" | "INVALID_ID" | ... | "IO_ERROR"', parameters: [], returnType: 'ErrorCode' },
          exampleCode: `import { FASTINORGANICCHEMISTRY_ERROR_CODES } from 'fastinorganicchemistry/errors';
return { count: FASTINORGANICCHEMISTRY_ERROR_CODES.length, errorCodes: FASTINORGANICCHEMISTRY_ERROR_CODES };`,
        },
      ],
    },
  ],
};
