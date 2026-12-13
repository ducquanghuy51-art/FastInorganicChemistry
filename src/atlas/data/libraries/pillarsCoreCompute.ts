import type { JsMajorGroup } from '../../types/atlas';

export const PILLAR_1_CONFIG: JsMajorGroup = {
  id: 'pillar-1-config',
  scope: 'public',
  name: '1. Cấu hình, Phiên bản & Ngữ cảnh',
  description: 'Quản lý phiên bản semver, cấu hình toàn cục và ngữ cảnh thực thi bất biến FastInorganicChemistryContext.',
  groups: [
    {
      id: 'config-context',
      name: 'Phiên bản & Ngữ cảnh',
      description: 'Hằng số phiên bản, hàm kiểm định semver và khởi tạo context cục bộ.',
      items: [
        {
          id: 'VERSION',
          groupId: 'config-context',
          name: 'VERSION',
          title: 'VERSION',
          kind: 'const',
          subpath: '.',
          summary: 'Chuỗi phiên bản ngữ nghĩa hiện tại của gói fastinorganicchemistry ("2.0.0").',
          definition: 'Hằng số bất biến xác định phiên bản phát hành hiện tại tuân thủ chuẩn js-compute-packages v2.',
          modules: [{ name: 'fastinorganicchemistry', purpose: 'Core entrypoint' }],
          relatedApis: [
            { name: 'VERSION_DATE', targetId: 'VERSION_DATE', note: 'Ngày phát hành phiên bản' },
            { name: 'requireVersion', targetId: 'requireVersion', note: 'Kiểm định phiên bản tối thiểu' },
          ],
          syntax: { signature: 'const VERSION: "2.0.0"', parameters: [], returnType: '"2.0.0"' },
          exampleCode: `import { VERSION, VERSION_DATE } from 'fastinorganicchemistry';
return { version: VERSION, releaseDate: VERSION_DATE };`,
          exampleCaption: 'Đọc hằng số phiên bản và ngày phát hành.',
        },
        {
          id: 'VERSION_DATE',
          groupId: 'config-context',
          name: 'VERSION_DATE',
          title: 'VERSION_DATE',
          kind: 'const',
          subpath: '.',
          summary: 'Ngày phát hành chuẩn ISO (YYYY-MM-DD) của bản build hiện tại.',
          definition: 'Hằng số chuỗi ngày phát hành dùng cho kiểm soát đồng bộ giữa gói và JSAtlas.',
          modules: [{ name: 'fastinorganicchemistry', purpose: 'Core entrypoint' }],
          relatedApis: [{ name: 'VERSION', targetId: 'VERSION', note: 'Phiên bản semver' }],
          syntax: { signature: 'const VERSION_DATE: "2026-12-12"', parameters: [], returnType: '"2026-12-12"' },
          exampleCode: `import { VERSION_DATE } from 'fastinorganicchemistry';
return { versionDate: VERSION_DATE };`,
        },
        {
          id: 'requireVersion',
          groupId: 'config-context',
          name: 'requireVersion',
          title: 'requireVersion(minVersion)',
          kind: 'function',
          subpath: '.',
          summary: 'Kiểm định phiên bản hiện tại đạt ít nhất minVersion; ném lỗi chuẩn nếu không đạt.',
          definition: 'Phân tích chuỗi MAJOR.MINOR.PATCH và so sánh với VERSION hiện hành.',
          modules: [{ name: 'fastinorganicchemistry', purpose: 'Core version guard' }],
          relatedApis: [{ name: 'FastInorganicChemistryError', targetId: 'FastInorganicChemistryError', note: 'Lỗi ném ra khi thiếu phiên bản' }],
          syntax: {
            signature: 'requireVersion(minVersion: string): boolean',
            parameters: [{ name: 'minVersion', type: 'string', required: true, description: 'Chuỗi phiên bản tối thiểu dạng "2.0.0".' }],
            returnType: 'boolean',
          },
          exampleCode: `import { requireVersion, VERSION } from 'fastinorganicchemistry';
const compatible = requireVersion('2.0.0');
return { currentVersion: VERSION, minRequired: '2.0.0', compatible };`,
        },
        {
          id: 'configureGlobal',
          groupId: 'config-context',
          name: 'configureGlobal',
          title: 'configureGlobal(options)',
          kind: 'function',
          subpath: '.',
          summary: 'Thiết lập cấu hình mặc định toàn cục (locale, theme, tolerance, precision).',
          definition: 'Kiểm định nghiêm ngặt các khóa tùy chọn và trả về bản sao đóng băng mới của cấu hình toàn cục.',
          modules: [{ name: 'fastinorganicchemistry', purpose: 'Global configuration' }],
          relatedApis: [{ name: 'getGlobalSetup', targetId: 'getGlobalSetup', note: 'Đọc cấu hình hiện tại' }],
          syntax: {
            signature: 'configureGlobal(options: GlobalSetupOptions): Readonly<GlobalSetup>',
            parameters: [{ name: 'options', type: 'GlobalSetupOptions', required: true, description: 'Tùy chọn ngôn ngữ, theme mặc định, độ chính xác.' }],
            returnType: 'Readonly<GlobalSetup>',
          },
          exampleCode: `import { configureGlobal } from 'fastinorganicchemistry';
const setup = configureGlobal({ locale: 'vi', theme: 'sgk-vietnam', precision: 4 });
return setup;`,
        },
        {
          id: 'getGlobalSetup',
          groupId: 'config-context',
          name: 'getGlobalSetup',
          title: 'getGlobalSetup()',
          kind: 'function',
          subpath: '.',
          summary: 'Trả về bản chụp bất biến của cấu hình toàn cục hiện hành.',
          definition: 'Đọc các tham số mặc định đang áp dụng cho mọi ngữ cảnh mới tạo.',
          modules: [{ name: 'fastinorganicchemistry', purpose: 'Global configuration' }],
          relatedApis: [{ name: 'configureGlobal', targetId: 'configureGlobal', note: 'Cập nhật cấu hình toàn cục' }],
          syntax: { signature: 'getGlobalSetup(): Readonly<GlobalSetup>', parameters: [], returnType: 'Readonly<GlobalSetup>' },
          exampleCode: `import { getGlobalSetup } from 'fastinorganicchemistry';
return getGlobalSetup();`,
        },
        {
          id: 'createContext',
          groupId: 'config-context',
          name: 'createContext',
          title: 'createContext(options?)',
          kind: 'function',
          subpath: '.',
          summary: 'Khởi tạo đối tượng ngữ cảnh cục bộ bất biến FastInorganicChemistryContext.',
          definition: 'Cho phép chạy tính toán với theme/precision/locale riêng biệt mà không ảnh hưởng trạng thái toàn cục.',
          modules: [{ name: 'fastinorganicchemistry', purpose: 'Execution context' }],
          relatedApis: [{ name: 'defaultContext', targetId: 'defaultContext', note: 'Ngữ cảnh mặc định sẵn dùng' }],
          syntax: {
            signature: 'createContext(options?: GlobalSetupOptions): FastInorganicChemistryContext',
            parameters: [{ name: 'options', type: 'GlobalSetupOptions', required: false, description: 'Các thuộc tính ghi đè từ cấu hình toàn cục.' }],
            returnType: 'FastInorganicChemistryContext',
          },
          exampleCode: `import { createContext } from 'fastinorganicchemistry';
const ctx = createContext({ locale: 'vi', theme: 'nordic-textbook', precision: 5 });
return { ctx, isFrozen: Object.isFrozen(ctx) };`,
        },
        {
          id: 'defaultContext',
          groupId: 'config-context',
          name: 'defaultContext',
          title: 'defaultContext',
          kind: 'const',
          subpath: '.',
          summary: 'Ngữ cảnh mặc định đóng băng sẵn dùng cho các phép tính chuẩn.',
          definition: 'Thể hiện FastInorganicChemistryContext được tạo sẵn với locale "vi", theme "sgk-vietnam".',
          modules: [{ name: 'fastinorganicchemistry', purpose: 'Execution context' }],
          relatedApis: [{ name: 'createContext', targetId: 'createContext', note: 'Tạo ngữ cảnh tùy chỉnh' }],
          syntax: { signature: 'const defaultContext: FastInorganicChemistryContext', parameters: [], returnType: 'FastInorganicChemistryContext' },
          exampleCode: `import { defaultContext } from 'fastinorganicchemistry';
return defaultContext;`,
        },
      ],
    },
  ],
};

export const PILLAR_2_DATA: JsMajorGroup = {
  id: 'pillar-2-data',
  scope: 'public',
  name: '2. Khởi tạo & Biến đổi Dữ liệu',
  description: 'Các hàm khởi tạo thực thể vô cơ bất biến (deepFreeze) và 7 bộ bảng dữ liệu chuẩn hóa vô cơ.',
  groups: [
    {
      id: 'data-create',
      name: 'Khởi tạo Thực thể Chuyên ngành',
      description: '5 thực thể cốt lõi: chất vô cơ, mẫu kim loại, hợp kim, mẫu nước cứng và phức chất.',
      items: [
        {
          id: 'createInorganicSubstance',
          groupId: 'data-create',
          name: 'createInorganicSubstance',
          title: 'createInorganicSubstance(id, input)',
          kind: 'function',
          subpath: '.',
          summary: 'Khởi tạo thực thể chất vô cơ bất biến (tự động nạp màu sắc, khối lượng mol, độ tan từ kho chuẩn).',
          definition: 'Xác thực định danh Identifier, tra cứu dữ liệu gốc hoặc dùng giá trị tùy chỉnh và đóng băng sâu.',
          modules: [{ name: 'fastinorganicchemistry', purpose: 'Entity factory' }],
          relatedApis: [{ name: 'lookupSubstance', targetId: 'lookupSubstance', note: 'Tra cứu chất trong kho chuẩn' }],
          syntax: {
            signature: 'createInorganicSubstance(id: Identifier, input: CreateInorganicSubstanceInput): InorganicSubstance',
            parameters: [
              { name: 'id', type: 'Identifier', required: true, description: 'Mã định danh hợp lệ (/^[A-Za-z][A-Za-z0-9_-]*$/).' },
              { name: 'input', type: 'CreateInorganicSubstanceInput', required: true, description: 'Công thức và thuộc tính bổ sung.' },
            ],
            returnType: 'InorganicSubstance',
          },
          exampleCode: `import { createInorganicSubstance } from 'fastinorganicchemistry';
const ppt = createInorganicSubstance('PptCuOH2', { formula: 'Cu(OH)2' });
return ppt;`,
        },
        {
          id: 'createMetalSample',
          groupId: 'data-create',
          name: 'createMetalSample',
          title: 'createMetalSample(id, input)',
          kind: 'function',
          subpath: '.',
          summary: 'Tạo mẫu kim loại bất biến kèm kiểu mạng tinh thể, số mol, thế điện cực chuẩn và thứ hạng tính khử.',
          definition: 'Tự động tính số mol từ khối lượng và nguyên tử khối, gắn loại mạng BCC/FCC/HCP mặc định của kim loại.',
          modules: [{ name: 'fastinorganicchemistry', purpose: 'Entity factory' }],
          relatedApis: [{ name: 'solveMetalAcidReaction', targetId: 'solveMetalAcidReaction', note: 'Tính phản ứng với acid' }],
          syntax: {
            signature: 'createMetalSample(id: Identifier, input: CreateMetalSampleInput): MetalSample',
            parameters: [
              { name: 'id', type: 'Identifier', required: true, description: 'Mã định danh mẫu kim loại.' },
              { name: 'input', type: '{ symbol: string; massGrams: number; lattice?: CrystalLatticeType }', required: true, description: 'Ký hiệu nguyên tố và khối lượng (gam).' },
            ],
            returnType: 'MetalSample',
          },
          exampleCode: `import { createMetalSample } from 'fastinorganicchemistry';
const fe = createMetalSample('IronBar', { symbol: 'Fe', massGrams: 11.169 });
return fe;`,
        },
        {
          id: 'createAlloySpec',
          groupId: 'data-create',
          name: 'createAlloySpec',
          title: 'createAlloySpec(id, input)',
          kind: 'function',
          subpath: '.',
          summary: 'Khởi tạo đặc tả hợp kim bất biến (gang, thép, inox, duralumin...) và kiểm định tổng % khối lượng = 100%.',
          definition: 'Kiểm tra tối thiểu 2 thành phần, xác nhận tổng tỷ lệ khối lượng và tự trích xuất hàm lượng Carbon.',
          modules: [{ name: 'fastinorganicchemistry', purpose: 'Entity factory' }],
          relatedApis: [{ name: 'analyzeAlloy', targetId: 'analyzeAlloy', note: 'Phân loại gang/thép/hợp kim nhẹ' }],
          syntax: {
            signature: 'createAlloySpec(id: Identifier, input: CreateAlloySpecInput): AlloySpec',
            parameters: [
              { name: 'id', type: 'Identifier', required: true, description: 'Mã định danh hợp kim.' },
              { name: 'input', type: 'CreateAlloySpecInput', required: true, description: 'Tên, loại hợp kim và danh sách thành phần %.' },
            ],
            returnType: 'AlloySpec',
          },
          exampleCode: `import { createAlloySpec } from 'fastinorganicchemistry';
const duralumin = createAlloySpec('Duralumin2024', {
  name: 'Hợp kim nhẹ Duralumin',
  alloyType: 'light',
  components: [
    { symbol: 'Al', massPercent: 93.5 },
    { symbol: 'Cu', massPercent: 4.4 },
    { symbol: 'Mg', massPercent: 1.5 },
    { symbol: 'Mn', massPercent: 0.6 },
  ],
  properties: ['Nhẹ, bền cơ học cao', 'Chống ăn mòn tốt khi mạ nhôm'],
  applications: ['Vỏ máy bay, tên lửa, khung tàu vũ trụ'],
});
return duralumin;`,
        },
        {
          id: 'createHardWaterSample',
          groupId: 'data-create',
          name: 'createHardWaterSample',
          title: 'createHardWaterSample(id, input)',
          kind: 'function',
          subpath: '.',
          summary: 'Khởi tạo mẫu nước cứng theo nồng độ mol/L của Ca²⁺, Mg²⁺, HCO₃⁻, Cl⁻, SO₄²⁻ và kiểm tra cân bằng điện tích.',
          definition: 'Tính tổng độ cứng (mmol/L) và độ lệch bảo toàn điện tích giữa cation và anion.',
          modules: [{ name: 'fastinorganicchemistry', purpose: 'Entity factory' }],
          relatedApis: [
            { name: 'classifyHardWater', targetId: 'classifyHardWater', note: 'Phân loại nước cứng' },
            { name: 'computeWaterSoftening', targetId: 'computeWaterSoftening', note: 'Tính lượng hóa chất làm mềm' },
          ],
          syntax: {
            signature: 'createHardWaterSample(id: Identifier, input: CreateHardWaterSampleInput): HardWaterSample',
            parameters: [
              { name: 'id', type: 'Identifier', required: true, description: 'Mã định danh mẫu nước.' },
              { name: 'input', type: 'CreateHardWaterSampleInput', required: true, description: 'Thể tích (L) và nồng độ mol/L từng ion.' },
            ],
            returnType: 'HardWaterSample',
          },
          exampleCode: `import { createHardWaterSample } from 'fastinorganicchemistry';
const sample = createHardWaterSample('WellWater01', {
  volumeLiters: 5,
  caMolar: 0.0025,
  mgMolar: 0.0015,
  hco3Molar: 0.005,
  clMolar: 0.001,
  so4Molar: 0.001,
});
return sample;`,
        },
        {
          id: 'createCoordinationComplex',
          groupId: 'data-create',
          name: 'createCoordinationComplex',
          title: 'createCoordinationComplex(id, input)',
          kind: 'function',
          subpath: '.',
          summary: 'Khởi tạo thực thể phức chất bất biến với nguyên tử trung tâm, phối tử, số phối trí (2/4/6) và dạng hình học.',
          definition: 'Tự tính tổng số phối trí, điện tích cầu nội, dự đoán hình học và màu đặc trưng nếu không chỉ định.',
          modules: [{ name: 'fastinorganicchemistry', purpose: 'Entity factory' }],
          relatedApis: [
            { name: 'analyzeCoordinationComplex', targetId: 'analyzeCoordinationComplex', note: 'Phân tích góc liên kết & phối tử' },
            { name: 'buildComplexGeometryScene', targetId: 'buildComplexGeometryScene', note: 'Dựng hình 3D chiếu phức chất' },
          ],
          syntax: {
            signature: 'createCoordinationComplex(id: Identifier, input: CreateCoordinationComplexInput): CoordinationComplex',
            parameters: [
              { name: 'id', type: 'Identifier', required: true, description: 'Mã định danh phức chất.' },
              { name: 'input', type: 'CreateCoordinationComplexInput', required: true, description: 'Kim loại trung tâm, số oxi hóa và mảng phối tử.' },
            ],
            returnType: 'CoordinationComplex',
          },
          exampleCode: `import { createCoordinationComplex } from 'fastinorganicchemistry';
const cx = createCoordinationComplex('CuTetraAmmine', {
  formula: '[Cu(NH3)4(H2O)2]2+',
  centralMetal: 'Cu',
  oxidationState: 2,
  ligands: [
    { formula: 'NH3', count: 4 },
    { formula: 'H2O', count: 2 },
  ],
  geometry: 'octahedral',
});
return cx;`,
        },
      ],
    },
    {
      id: 'data-special',
      name: 'Kho Dữ liệu Chuẩn Hóa học Vô cơ',
      description: 'Bảng màu chất/kết tủa/ion, màu ngọn lửa, thế điện cực chuẩn, cơ sở dữ liệu kim loại, halogen, dãy 3d và ma trận tính tan.',
      items: [
        {
          id: 'INORGANIC_SUBSTANCES',
          groupId: 'data-special',
          name: 'INORGANIC_SUBSTANCES',
          title: 'INORGANIC_SUBSTANCES',
          kind: 'const',
          subpath: '.',
          summary: 'Danh mục chuẩn các đơn chất, khí, kết tủa, ion dung dịch và hợp chất vô cơ kèm màu sắc và khối lượng mol.',
          definition: 'Mảng bất biến chứa hơn 35 chất vô cơ trọng tâm chương trình THPT & HSG.',
          modules: [{ name: 'fastinorganicchemistry', purpose: 'Reference catalog' }],
          relatedApis: [{ name: 'toTable', targetId: 'toTable', note: 'Xuất thành bảng DataTable' }],
          syntax: { signature: 'const INORGANIC_SUBSTANCES: readonly SubstanceReferenceRecord[]', parameters: [], returnType: 'readonly SubstanceReferenceRecord[]' },
          exampleCode: `import { INORGANIC_SUBSTANCES } from 'fastinorganicchemistry';
import { toTable } from 'fastinorganicchemistry/serialization';
const precipitates = INORGANIC_SUBSTANCES.filter((s) => s.category === 'precipitate');
return {
  totalSubstances: INORGANIC_SUBSTANCES.length,
  table: toTable(
    precipitates.map((p) => ({ formula: p.formula, name: p.name, color: p.color, M: p.molarMass })),
    [
      { key: 'formula', label: 'Công thức' },
      { key: 'name', label: 'Tên gọi' },
      { key: 'color', label: 'Màu sắc' },
      { key: 'M', label: 'M (g/mol)', align: 'right' },
    ],
    'Danh mục kết tủa vô cơ chuẩn',
  ),
};`,
        },
        {
          id: 'FLAME_TEST_COLORS',
          groupId: 'data-special',
          name: 'FLAME_TEST_COLORS',
          title: 'FLAME_TEST_COLORS',
          kind: 'const',
          subpath: '.',
          summary: 'Bảng màu ngọn lửa đặc trưng khi đốt muối kim loại kiềm, kiềm thổ và đồng.',
          definition: 'Gồm Li (đỏ tía), Na (vàng tươi), K (tím nhạt), Ca (đỏ cam), Sr (đỏ son), Ba (lục vàng), Cu (xanh lục lam).',
          modules: [{ name: 'fastinorganicchemistry', purpose: 'Reference catalog' }],
          relatedApis: [{ name: 'getFlameColor', targetId: 'getFlameColor', note: 'Tra cứu màu ngọn lửa theo nguyên tố' }],
          syntax: { signature: 'const FLAME_TEST_COLORS: readonly FlameColorRecord[]', parameters: [], returnType: 'readonly FlameColorRecord[]' },
          exampleCode: `import { FLAME_TEST_COLORS } from 'fastinorganicchemistry';
import { toTable } from 'fastinorganicchemistry/serialization';
return {
  count: FLAME_TEST_COLORS.length,
  table: toTable(FLAME_TEST_COLORS, [
    { key: 'symbol', label: 'Kim loại' },
    { key: 'ion', label: 'Ion' },
    { key: 'colorVi', label: 'Màu ngọn lửa' },
    { key: 'wavelengthNm', label: 'λ (nm)', align: 'right' },
    { key: 'colorHex', label: 'Mã Hex' },
  ], 'Màu ngọn lửa kim loại kiềm & kiềm thổ'),
};`,
        },
        {
          id: 'STANDARD_ELECTRODE_POTENTIALS',
          groupId: 'data-special',
          name: 'STANDARD_ELECTRODE_POTENTIALS',
          title: 'STANDARD_ELECTRODE_POTENTIALS',
          kind: 'const',
          subpath: '.',
          summary: 'Dãy thế điện cực chuẩn E° (V) sắp xếp tăng dần từ Li⁺/Li (-3.04 V) đến Au³⁺/Au (+1.50 V).',
          definition: 'Cơ sở định lượng cho quy tắc alpha, tính khử kim loại và phương pháp tách kim loại.',
          modules: [{ name: 'fastinorganicchemistry', purpose: 'Electrochemical series' }],
          relatedApis: [{ name: 'predictRedoxSpontaneity', targetId: 'predictRedoxSpontaneity', note: 'Dự đoán chiều phản ứng oxi hóa–khử' }],
          syntax: { signature: 'const STANDARD_ELECTRODE_POTENTIALS: readonly ElectrodePotentialRecord[]', parameters: [], returnType: 'readonly ElectrodePotentialRecord[]' },
          exampleCode: `import { STANDARD_ELECTRODE_POTENTIALS } from 'fastinorganicchemistry';
import { toTable } from 'fastinorganicchemistry/serialization';
return {
  couples: STANDARD_ELECTRODE_POTENTIALS.length,
  table: toTable(STANDARD_ELECTRODE_POTENTIALS, [
    { key: 'couple', label: 'Cặp oxi hóa–khử' },
    { key: 'potentialV', label: 'E° (V)', align: 'right' },
    { key: 'electrons', label: 'Số e', align: 'right' },
    { key: 'group', label: 'Nhóm hoạt động' },
  ], 'Dãy thế điện cực chuẩn kim loại'),
};`,
        },
        {
          id: 'METALS_DATABASE',
          groupId: 'data-special',
          name: 'METALS_DATABASE',
          title: 'METALS_DATABASE',
          kind: 'const',
          subpath: '.',
          summary: 'Cơ sở dữ liệu 18 kim loại phổ biến (nguyên tử khối, hóa trị, kiểu mạng tinh thể, mật độ, thụ động hóa, phương pháp tách).',
          definition: 'Từ điển bất biến tra cứu nhanh theo ký hiệu hóa học.',
          modules: [{ name: 'fastinorganicchemistry', purpose: 'Metallurgy reference' }],
          relatedApis: [{ name: 'createMetalSample', targetId: 'createMetalSample', note: 'Tạo mẫu kim loại từ DB' }],
          syntax: { signature: 'const METALS_DATABASE: Readonly<Record<string, MetalDatabaseEntry>>', parameters: [], returnType: 'Readonly<Record<string, MetalDatabaseEntry>>' },
          exampleCode: `import { METALS_DATABASE } from 'fastinorganicchemistry';
import { toTable } from 'fastinorganicchemistry/serialization';
const rows = Object.values(METALS_DATABASE);
return {
  metalCount: rows.length,
  table: toTable(rows, [
    { key: 'symbol', label: 'Ký hiệu' },
    { key: 'atomicMass', label: 'M (g/mol)', align: 'right' },
    { key: 'lattice', label: 'Mạng tinh thể' },
    { key: 'densityGcm3', label: 'D (g/cm³)', align: 'right' },
    { key: 'extractionMethod', label: 'Phương pháp tách' },
  ], 'Cơ sở dữ liệu kim loại'),
};`,
        },
        {
          id: 'HALOGEN_DATA',
          groupId: 'data-special',
          name: 'HALOGEN_DATA',
          title: 'HALOGEN_DATA',
          kind: 'const',
          subpath: '.',
          summary: 'Dữ liệu chuẩn 4 đơn chất nhóm VIIA (F₂, Cl₂, Br₂, I₂): trạng thái, màu sắc, nhiệt độ sôi, độ âm điện, thế điện cực.',
          definition: 'Mảng bất biến dùng cho phân tích quy luật biến đổi nhóm Halogen.',
          modules: [{ name: 'fastinorganicchemistry', purpose: 'Group VIIA data' }],
          relatedApis: [{ name: 'analyzeHalogenTrends', targetId: 'analyzeHalogenTrends', note: 'Phân tích quy luật nhóm VIIA' }],
          syntax: { signature: 'const HALOGEN_DATA: readonly HalogenElementRecord[]', parameters: [], returnType: 'readonly HalogenElementRecord[]' },
          exampleCode: `import { HALOGEN_DATA } from 'fastinorganicchemistry';
import { toTable } from 'fastinorganicchemistry/serialization';
return {
  table: toTable(HALOGEN_DATA, [
    { key: 'formula', label: 'Đơn chất' },
    { key: 'stateAt25C', label: 'Trạng thái (25°C)' },
    { key: 'colorVi', label: 'Màu sắc' },
    { key: 'boilingPointC', label: 't° sôi (°C)', align: 'right' },
    { key: 'standardPotentialV', label: 'E° (V)', align: 'right' },
  ], 'Thông số đơn chất nhóm VIIA'),
};`,
        },
        {
          id: 'TRANSITION_METALS_3D',
          groupId: 'data-special',
          name: 'TRANSITION_METALS_3D',
          title: 'TRANSITION_METALS_3D',
          kind: 'const',
          subpath: '.',
          summary: 'Dữ liệu 10 nguyên tố dãy chuyển tiếp thứ nhất từ Sc (Z=21) đến Zn (Z=30) kèm cấu hình electron và màu ion.',
          definition: 'Bao gồm đánh dấu hai ngoại lệ điền electron bán bão hòa/bão hòa (Cr: 3d⁵4s¹, Cu: 3d¹⁰4s¹).',
          modules: [{ name: 'fastinorganicchemistry', purpose: '3d series data' }],
          relatedApis: [{ name: 'analyzeTransitionMetal', targetId: 'analyzeTransitionMetal', note: 'Phân tích chi tiết nguyên tố 3d' }],
          syntax: { signature: 'const TRANSITION_METALS_3D: readonly TransitionMetalRecord[]', parameters: [], returnType: 'readonly TransitionMetalRecord[]' },
          exampleCode: `import { TRANSITION_METALS_3D } from 'fastinorganicchemistry';
import { toTable } from 'fastinorganicchemistry/serialization';
return {
  table: toTable(
    TRANSITION_METALS_3D.map((m) => ({
      Z: m.atomicNumber,
      symbol: m.symbol,
      shortConfig: m.shortConfig,
      isException: m.isException ? 'Có' : 'Không',
      oxidationStates: m.oxidationStates.map((s) => '+' + s).join(', '),
    })),
    [
      { key: 'Z', label: 'Z', align: 'right' },
      { key: 'symbol', label: 'Nguyên tố' },
      { key: 'shortConfig', label: 'Cấu hình thu gọn' },
      { key: 'isException', label: 'Ngoại lệ' },
      { key: 'oxidationStates', label: 'Số oxi hóa phổ biến' },
    ],
    'Kim loại chuyển tiếp dãy thứ nhất (Sc – Zn)',
  ),
};`,
        },
        {
          id: 'SOLUBILITY_MATRIX',
          groupId: 'data-special',
          name: 'SOLUBILITY_MATRIX',
          title: 'SOLUBILITY_MATRIX',
          kind: 'const',
          subpath: '.',
          summary: 'Bảng tính tan hai chiều giữa 13 cation và 9 anion vô cơ phổ biến.',
          definition: 'Phân loại rõ soluble, slightly-soluble, insoluble và decomposes.',
          modules: [{ name: 'fastinorganicchemistry', purpose: 'Solubility data' }],
          relatedApis: [{ name: 'checkSolubility', targetId: 'checkSolubility', note: 'Tra cứu tính tan theo cặp ion' }],
          syntax: { signature: 'const SOLUBILITY_MATRIX: Readonly<Record<string, Readonly<Record<string, SolubilityClass>>>>', parameters: [], returnType: 'SolubilityMatrix' },
          exampleCode: `import { SOLUBILITY_MATRIX } from 'fastinorganicchemistry';
import { toTable } from 'fastinorganicchemistry/serialization';
const rows = Object.entries(SOLUBILITY_MATRIX).map(([cation, map]) => ({
  cation,
  'Cl-': map['Cl-'],
  'SO4^2-': map['SO4^2-'],
  'CO3^2-': map['CO3^2-'],
  'OH-': map['OH-'],
}));
return {
  cationsCount: rows.length,
  table: toTable(rows, [
    { key: 'cation', label: 'Cation' },
    { key: 'Cl-', label: 'Cl⁻' },
    { key: 'SO4^2-', label: 'SO₄²⁻' },
    { key: 'CO3^2-', label: 'CO₃²⁻' },
    { key: 'OH-', label: 'OH⁻' },
  ], 'Trích lục Bảng tính tan Vô cơ'),
};`,
        },
      ],
    },
  ],
};

export const PILLAR_3_COMPUTE: JsMajorGroup = {
  id: 'pillar-3-compute',
  scope: 'public',
  name: '3. Tính toán, Giải thuật & Kiểm tra',
  description: 'Toàn bộ thuật toán tính toán định lượng, dự đoán phản ứng và vị từ kiểm tra cho 6 chuyên đề Hóa học Vô cơ.',
  groups: [
    {
      id: 'compute-predicates',
      name: 'Tra cứu, Độ tan & Dãy Điện hóa',
      description: 'Tra cứu chất, kiểm tra kết tủa, màu ngọn lửa và quy tắc alpha oxi hóa – khử.',
      items: [
        {
          id: 'lookupSubstance',
          groupId: 'compute-predicates',
          name: 'lookupSubstance',
          title: 'lookupSubstance(formulaOrName)',
          kind: 'function',
          subpath: '.',
          summary: 'Tra cứu thông tin chuẩn của đơn chất, khí, kết tủa hoặc ion theo công thức/tên.',
          definition: 'Tìm kiếm không phân biệt hoa thường trong INORGANIC_SUBSTANCES; ném lỗi NOT_FOUND nếu không tồn tại.',
          modules: [{ name: 'fastinorganicchemistry', purpose: 'Data query' }],
          relatedApis: [{ name: 'INORGANIC_SUBSTANCES', targetId: 'INORGANIC_SUBSTANCES', note: 'Kho dữ liệu nguồn' }],
          syntax: {
            signature: 'lookupSubstance(formulaOrName: string): SubstanceLookupResult',
            parameters: [{ name: 'formulaOrName', type: 'string', required: true, description: 'Công thức (vd "Fe(OH)3", "MnO4-") hoặc tên.' }],
            returnType: 'SubstanceLookupResult',
          },
          exampleCode: `import { lookupSubstance } from 'fastinorganicchemistry';
return lookupSubstance('Fe(OH)3');`,
        },
        {
          id: 'checkSolubility',
          groupId: 'compute-predicates',
          name: 'checkSolubility',
          title: 'checkSolubility(cation, anion)',
          kind: 'function',
          subpath: '.',
          summary: 'Kiểm tra tính tan, khả năng tạo kết tủa, công thức muối và màu kết tủa cho cặp cation – anion.',
          definition: 'Tra cứu SOLUBILITY_MATRIX và tự cân bằng chỉ số nguyên tử công thức muối.',
          modules: [{ name: 'fastinorganicchemistry', purpose: 'Solubility predicate' }],
          relatedApis: [{ name: 'SOLUBILITY_MATRIX', targetId: 'SOLUBILITY_MATRIX', note: 'Ma trận độ tan' }],
          syntax: {
            signature: 'checkSolubility(cation: string, anion: string): SolubilityResult',
            parameters: [
              { name: 'cation', type: 'string', required: true, description: 'Cation (vd "Ba2+", "Ag+", "Fe3+").' },
              { name: 'anion', type: 'string', required: true, description: 'Anion (vd "SO4^2-", "Cl-", "OH-").' },
            ],
            returnType: 'SolubilityResult',
          },
          exampleCode: `import { checkSolubility } from 'fastinorganicchemistry';
return {
  baSo4: checkSolubility('Ba2+', 'SO4^2-'),
  agCl: checkSolubility('Ag+', 'Cl-'),
  naCl: checkSolubility('Na+', 'Cl-'),
};`,
        },
        {
          id: 'getFlameColor',
          groupId: 'compute-predicates',
          name: 'getFlameColor',
          title: 'getFlameColor(elementOrIon)',
          kind: 'function',
          subpath: '.',
          summary: 'Nhận diện màu ngọn lửa và bước sóng phát xạ (nm) của kim loại kiềm / kiềm thổ.',
          definition: 'Hỗ trợ truyền ký hiệu nguyên tố ("Na"), ion ("Ca2+") hoặc tên ("Strontium").',
          modules: [{ name: 'fastinorganicchemistry', purpose: 'Flame test query' }],
          relatedApis: [{ name: 'FLAME_TEST_COLORS', targetId: 'FLAME_TEST_COLORS', note: 'Bảng dữ liệu màu ngọn lửa' }],
          syntax: {
            signature: 'getFlameColor(elementOrIon: string): FlameColorResult',
            parameters: [{ name: 'elementOrIon', type: 'string', required: true, description: 'Ký hiệu nguyên tố hoặc ion kim loại.' }],
            returnType: 'FlameColorResult',
          },
          exampleCode: `import { getFlameColor } from 'fastinorganicchemistry';
return {
  Na: getFlameColor('Na').record,
  K: getFlameColor('K+').record,
  Ba: getFlameColor('Ba2+').record,
};`,
        },
        {
          id: 'compareReducingPower',
          groupId: 'compute-predicates',
          name: 'compareReducingPower',
          title: 'compareReducingPower(metals)',
          kind: 'function',
          subpath: '.',
          summary: 'Sắp xếp một nhóm kim loại theo thứ tự tính khử giảm dần dựa trên thế điện cực chuẩn E°.',
          definition: 'Xác định chất khử mạnh nhất và ion kim loại có tính oxi hóa mạnh nhất trong tập đầu vào.',
          modules: [{ name: 'fastinorganicchemistry', purpose: 'Electrochemistry comparison' }],
          relatedApis: [{ name: 'STANDARD_ELECTRODE_POTENTIALS', targetId: 'STANDARD_ELECTRODE_POTENTIALS', note: 'Dãy thế điện cực chuẩn' }],
          syntax: {
            signature: 'compareReducingPower(metals: readonly string[]): ReducingPowerComparison',
            parameters: [{ name: 'metals', type: 'readonly string[]', required: true, description: 'Mảng ≥ 2 ký hiệu kim loại hoặc cặp oxi hóa–khử.' }],
            returnType: 'ReducingPowerComparison',
          },
          exampleCode: `import { compareReducingPower } from 'fastinorganicchemistry';
return compareReducingPower(['Cu', 'Zn', 'Ag', 'Mg', 'Fe']);`,
        },
        {
          id: 'predictRedoxSpontaneity',
          groupId: 'compute-predicates',
          name: 'predictRedoxSpontaneity',
          title: 'predictRedoxSpontaneity(oxidizer, reducer)',
          kind: 'function',
          subpath: '.',
          summary: 'Áp dụng quy tắc alpha tính E°(pin) và dự đoán phản ứng oxi hóa – khử có tự diễn biến không.',
          definition: 'Tính E°(pin) = E°(oxi hóa) - E°(khử); phản ứng tự diễn biến khi E°(pin) > 0.',
          modules: [{ name: 'fastinorganicchemistry', purpose: 'Redox predicate' }],
          relatedApis: [{ name: 'compareReducingPower', targetId: 'compareReducingPower', note: 'So sánh tính khử' }],
          syntax: {
            signature: 'predictRedoxSpontaneity(oxidizerMetalOrCouple: string, reducerMetalOrCouple: string): RedoxSpontaneityResult',
            parameters: [
              { name: 'oxidizerMetalOrCouple', type: 'string', required: true, description: 'Cặp chứa chất oxi hóa (vd "Ag+", "Cu2+/Cu").' },
              { name: 'reducerMetalOrCouple', type: 'string', required: true, description: 'Cặp chứa chất khử (vd "Cu", "Fe").' },
            ],
            returnType: 'RedoxSpontaneityResult',
          },
          exampleCode: `import { predictRedoxSpontaneity } from 'fastinorganicchemistry';
return {
  cuWithAgPlus: predictRedoxSpontaneity('Ag+', 'Cu'),
  agWithFe2Plus: predictRedoxSpontaneity('Fe2+/Fe', 'Ag'),
};`,
        },
      ],
    },
    {
      id: 'compute-halogens-va-via',
      name: 'Halogen (VIIA), Nitrogen (VA) & Sulfur (VIA)',
      description: 'Quy luật đơn chất, acid HX, nhận biết halide/sulfate, cân bằng Haber–Bosch, HNO₃, H₂SO₄ và tác động môi trường.',
      items: [
        {
          id: 'analyzeHalogenTrends',
          groupId: 'compute-halogens-va-via',
          name: 'analyzeHalogenTrends',
          title: 'analyzeHalogenTrends()',
          kind: 'function',
          subpath: '.',
          summary: 'Phân tích toàn diện quy luật biến đổi trạng thái, màu sắc, nhiệt độ sôi và tính oxi hóa của F₂ → I₂.',
          definition: 'Trả về bảng dữ liệu cùng giải thích bản chất tương tác van der Waals và độ âm điện.',
          modules: [{ name: 'fastinorganicchemistry', purpose: 'Group VIIA compute' }],
          relatedApis: [{ name: 'HALOGEN_DATA', targetId: 'HALOGEN_DATA', note: 'Dữ liệu gốc Halogen' }],
          syntax: { signature: 'analyzeHalogenTrends(): HalogenTrendsResult', parameters: [], returnType: 'HalogenTrendsResult' },
          exampleCode: `import { analyzeHalogenTrends } from 'fastinorganicchemistry';
return analyzeHalogenTrends();`,
        },
        {
          id: 'evaluateHalogenReaction',
          groupId: 'compute-halogens-va-via',
          name: 'evaluateHalogenReaction',
          title: 'evaluateHalogenReaction(halogen, target)',
          kind: 'function',
          subpath: '.',
          summary: 'Xác định phương trình, điều kiện và bản chất phản ứng của halogen với H₂, H₂O, NaOH nguội/nóng và Ca(OH)₂.',
          definition: 'Bao gồm điều chế nước Javel (NaCl + NaClO), clorua vôi (CaOCl₂) và trường hợp đặc biệt của F₂.',
          modules: [{ name: 'fastinorganicchemistry', purpose: 'Group VIIA reactions' }],
          relatedApis: [{ name: 'predictHalogenDisplacement', targetId: 'predictHalogenDisplacement', note: 'Phản ứng đẩy halogen' }],
          syntax: {
            signature: 'evaluateHalogenReaction(halogen: HalogenSymbol, target: HalogenReactionTarget): HalogenReactionResult',
            parameters: [
              { name: 'halogen', type: "'F2' | 'Cl2' | 'Br2' | 'I2'", required: true, description: 'Đơn chất halogen.' },
              { name: 'target', type: "'H2' | 'H2O' | 'NaOH_cold' | 'NaOH_hot' | 'Ca(OH)2'", required: true, description: 'Chất phản ứng.' },
            ],
            returnType: 'HalogenReactionResult',
          },
          exampleCode: `import { evaluateHalogenReaction } from 'fastinorganicchemistry';
return {
  javel: evaluateHalogenReaction('Cl2', 'NaOH_cold'),
  bleachingPowder: evaluateHalogenReaction('Cl2', 'Ca(OH)2'),
  fluorineWater: evaluateHalogenReaction('F2', 'H2O'),
};`,
        },
        {
          id: 'predictHalogenDisplacement',
          groupId: 'compute-halogens-va-via',
          name: 'predictHalogenDisplacement',
          title: 'predictHalogenDisplacement(halogen, halideIon)',
          kind: 'function',
          subpath: '.',
          summary: 'Dự đoán phản ứng halogen mạnh đẩy halogen yếu ra khỏi dung dịch muối halide (kèm ngoại lệ F₂).',
          definition: 'Tính hiệu thế điện cực ΔE° và mô tả hiện tượng đổi màu dung dịch.',
          modules: [{ name: 'fastinorganicchemistry', purpose: 'Group VIIA displacement' }],
          relatedApis: [{ name: 'evaluateHalogenReaction', targetId: 'evaluateHalogenReaction', note: 'Phản ứng đơn chất halogen' }],
          syntax: {
            signature: 'predictHalogenDisplacement(halogen: HalogenSymbol, halideIon: HalideIon): HalogenDisplacementResult',
            parameters: [
              { name: 'halogen', type: 'HalogenSymbol', required: true, description: 'Halogen tác nhân.' },
              { name: 'halideIon', type: 'HalideIon', required: true, description: 'Ion halide trong dung dịch muối.' },
            ],
            returnType: 'HalogenDisplacementResult',
          },
          exampleCode: `import { predictHalogenDisplacement } from 'fastinorganicchemistry';
return {
  cl2PlusBr: predictHalogenDisplacement('Cl2', 'Br-'),
  f2PlusCl: predictHalogenDisplacement('F2', 'Cl-'),
};`,
        },
        {
          id: 'analyzeHydrogenHalides',
          groupId: 'compute-halogens-va-via',
          name: 'analyzeHydrogenHalides',
          title: 'analyzeHydrogenHalides()',
          kind: 'function',
          subpath: '.',
          summary: 'So sánh dãy HF, HCl, HBr, HI về nhiệt độ sôi bất thường của HF, tính acid tăng dần và phản ứng ăn mòn thủy tinh.',
          definition: 'Cung cấp pKa, năng lượng liên kết H–X và phương trình SiO₂ + 4HF → SiF₄ + 2H₂O.',
          modules: [{ name: 'fastinorganicchemistry', purpose: 'HX acid analysis' }],
          relatedApis: [{ name: 'evaluateHalideWithConcH2SO4', targetId: 'evaluateHalideWithConcH2SO4', note: 'Tính khử của ion X⁻' }],
          syntax: { signature: 'analyzeHydrogenHalides(): HydrogenHalidesAnalysis', parameters: [], returnType: 'HydrogenHalidesAnalysis' },
          exampleCode: `import { analyzeHydrogenHalides } from 'fastinorganicchemistry';
import { toTable } from 'fastinorganicchemistry/serialization';
const res = analyzeHydrogenHalides();
return {
  ...res,
  table: toTable(res.acids, [
    { key: 'formula', label: 'Acid' },
    { key: 'boilingPointC', label: 't° sôi (°C)', align: 'right' },
    { key: 'pKa', label: 'pKa', align: 'right' },
    { key: 'bondEnergyKJmol', label: 'Eb (kJ/mol)', align: 'right' },
    { key: 'acidStrengthVi', label: 'Độ mạnh acid' },
  ], 'Quy luật biến đổi dãy Hydrogen Halide (HX)'),
};`,
        },
        {
          id: 'evaluateHalideWithConcH2SO4',
          groupId: 'compute-halogens-va-via',
          name: 'evaluateHalideWithConcH2SO4',
          title: 'evaluateHalideWithConcH2SO4(halideIon)',
          kind: 'function',
          subpath: '.',
          summary: 'Đánh giá tính khử tăng dần của F⁻, Cl⁻, Br⁻, I⁻ khi tác dụng với H₂SO₄ đặc.',
          definition: 'Phân biệt phản ứng trao đổi (F⁻, Cl⁻) và phản ứng oxi hóa–khử tạo SO₂ (Br⁻) hay H₂S (I⁻).',
          modules: [{ name: 'fastinorganicchemistry', purpose: 'Halide redox' }],
          relatedApis: [{ name: 'identifyHalideWithAgNO3', targetId: 'identifyHalideWithAgNO3', note: 'Nhận biết bằng AgNO₃' }],
          syntax: {
            signature: 'evaluateHalideWithConcH2SO4(halideIon: HalideIon): HalideConcH2SO4Result',
            parameters: [{ name: 'halideIon', type: "'F-' | 'Cl-' | 'Br-' | 'I-'", required: true, description: 'Ion halide cần kiểm tra.' }],
            returnType: 'HalideConcH2SO4Result',
          },
          exampleCode: `import { evaluateHalideWithConcH2SO4 } from 'fastinorganicchemistry';
return {
  cl: evaluateHalideWithConcH2SO4('Cl-'),
  br: evaluateHalideWithConcH2SO4('Br-'),
  iodide: evaluateHalideWithConcH2SO4('I-'),
};`,
        },
        {
          id: 'identifyHalideWithAgNO3',
          groupId: 'compute-halogens-va-via',
          name: 'identifyHalideWithAgNO3',
          title: 'identifyHalideWithAgNO3(halideIon)',
          kind: 'function',
          subpath: '.',
          summary: 'Nhận biết các ion F⁻, Cl⁻, Br⁻, I⁻ bằng dung dịch AgNO₃ (màu kết tủa và độ tan trong NH₃).',
          definition: 'Trả về công thức kết tủa, mã màu Hex, phương trình ion rút gọn và khả năng tạo phức với NH₃.',
          modules: [{ name: 'fastinorganicchemistry', purpose: 'Qualitative test' }],
          relatedApis: [{ name: 'checkSolubility', targetId: 'checkSolubility', note: 'Kiểm tra độ tan' }],
          syntax: {
            signature: 'identifyHalideWithAgNO3(halideIon: HalideIon): HalideAgNO3Result',
            parameters: [{ name: 'halideIon', type: "'F-' | 'Cl-' | 'Br-' | 'I-'", required: true, description: 'Ion halide.' }],
            returnType: 'HalideAgNO3Result',
          },
          exampleCode: `import { identifyHalideWithAgNO3 } from 'fastinorganicchemistry';
return {
  F: identifyHalideWithAgNO3('F-'),
  Cl: identifyHalideWithAgNO3('Cl-'),
  Br: identifyHalideWithAgNO3('Br-'),
  I: identifyHalideWithAgNO3('I-'),
};`,
        },
        {
          id: 'analyzeNitrogenMolecule',
          groupId: 'compute-halogens-va-via',
          name: 'analyzeNitrogenMolecule',
          title: 'analyzeNitrogenMolecule()',
          kind: 'function',
          subpath: '.',
          summary: 'Phân tích cấu tạo liên kết ba N≡N (Eb = 945 kJ/mol) và tính trơ hóa học ở nhiệt độ thường.',
          definition: 'Liệt kê các phản ứng ở nhiệt độ cao thể hiện cả tính oxi hóa lẫn tính khử của N₂.',
          modules: [{ name: 'fastinorganicchemistry', purpose: 'Group VA Nitrogen' }],
          relatedApis: [{ name: 'computeHaberBoschEquilibrium', targetId: 'computeHaberBoschEquilibrium', note: 'Tổng hợp NH₃ Haber–Bosch' }],
          syntax: { signature: 'analyzeNitrogenMolecule(): NitrogenMoleculeAnalysis', parameters: [], returnType: 'NitrogenMoleculeAnalysis' },
          exampleCode: `import { analyzeNitrogenMolecule } from 'fastinorganicchemistry';
return analyzeNitrogenMolecule();`,
        },
        {
          id: 'computeHaberBoschEquilibrium',
          groupId: 'compute-halogens-va-via',
          name: 'computeHaberBoschEquilibrium',
          title: 'computeHaberBoschEquilibrium(input)',
          kind: 'function',
          subpath: '.',
          summary: 'Tính hiệu suất, lượng NH₃ thu được, lượng N₂/H₂ dư và nhiệt lượng tỏa ra trong tổng hợp Haber–Bosch.',
          definition: 'Tự xác định chất hết trước theo tỉ lệ 1:3 và đưa ra phân tích chuyển dịch cân bằng Le Chatelier.',
          modules: [{ name: 'fastinorganicchemistry', purpose: 'Haber-Bosch stoichiometry' }],
          relatedApis: [{ name: 'analyzeAmmoniaAndAmmonium', targetId: 'analyzeAmmoniaAndAmmonium', note: 'Tính chất NH₃ và NH₄⁺' }],
          syntax: {
            signature: 'computeHaberBoschEquilibrium(input: HaberBoschInput): HaberBoschResult',
            parameters: [{ name: 'input', type: '{ n2Moles: number; h2Moles: number; conversionEfficiencyPercent: number; temperatureC?: number; pressureBar?: number }', required: true, description: 'Số mol N₂, H₂ ban đầu và hiệu suất (%).' }],
            returnType: 'HaberBoschResult',
          },
          exampleCode: `import { computeHaberBoschEquilibrium } from 'fastinorganicchemistry';
return computeHaberBoschEquilibrium({
  n2Moles: 2,
  h2Moles: 8,
  conversionEfficiencyPercent: 30,
  temperatureC: 450,
  pressureBar: 200,
});`,
        },
        {
          id: 'analyzeAmmoniaAndAmmonium',
          groupId: 'compute-halogens-va-via',
          name: 'analyzeAmmoniaAndAmmonium',
          title: 'analyzeAmmoniaAndAmmonium()',
          kind: 'function',
          subpath: '.',
          summary: 'Tổng hợp cấu tạo chóp tam giác, tính base yếu, tính khử của NH₃ và phản ứng nhận biết/nhiệt phân muối NH₄⁺.',
          definition: 'Trả về các phương trình đặc trưng của ammonia và muối ammonium.',
          modules: [{ name: 'fastinorganicchemistry', purpose: 'Ammonia & ammonium' }],
          relatedApis: [{ name: 'analyzeNitricAcidReaction', targetId: 'analyzeNitricAcidReaction', note: 'Phản ứng của HNO₃' }],
          syntax: { signature: 'analyzeAmmoniaAndAmmonium(): AmmoniaAmmoniumAnalysis', parameters: [], returnType: 'AmmoniaAmmoniumAnalysis' },
          exampleCode: `import { analyzeAmmoniaAndAmmonium } from 'fastinorganicchemistry';
return analyzeAmmoniaAndAmmonium();`,
        },
        {
          id: 'analyzeNitricAcidReaction',
          groupId: 'compute-halogens-va-via',
          name: 'analyzeNitricAcidReaction',
          title: 'analyzeNitricAcidReaction(reactant, condition)',
          kind: 'function',
          subpath: '.',
          summary: 'Dự đoán phản ứng của HNO₃ loãng / đặc nguội / đặc nóng với kim loại (gồm thụ động hóa Fe, Al, Cr) và phi kim C, S, P.',
          definition: 'Xác định sản phẩm khử chủ yếu (NO, NO₂) và xử lý các kim loại quý Au, Pt.',
          modules: [{ name: 'fastinorganicchemistry', purpose: 'Nitric acid oxidation' }],
          relatedApis: [{ name: 'solveElectronConservation', targetId: 'solveElectronConservation', note: 'Giải bài toán bảo toàn e với HNO₃' }],
          syntax: {
            signature: 'analyzeNitricAcidReaction(reactant: string, condition: Hno3Condition): NitricAcidReactionResult',
            parameters: [
              { name: 'reactant', type: 'string', required: true, description: 'Kim loại (Fe, Cu, Al, Au...) hoặc phi kim (C, S, P).' },
              { name: 'condition', type: "'dilute' | 'concentrated-cold' | 'concentrated-hot'", required: true, description: 'Điều kiện nồng độ và nhiệt độ.' },
            ],
            returnType: 'NitricAcidReactionResult',
          },
          exampleCode: `import { analyzeNitricAcidReaction } from 'fastinorganicchemistry';
return {
  feColdConc: analyzeNitricAcidReaction('Fe', 'concentrated-cold'),
  cuHotConc: analyzeNitricAcidReaction('Cu', 'concentrated-hot'),
  carbonConc: analyzeNitricAcidReaction('C', 'concentrated-hot'),
};`,
        },
        {
          id: 'analyzeEnvironmentalImpact',
          groupId: 'compute-halogens-va-via',
          name: 'analyzeEnvironmentalImpact',
          title: 'analyzeEnvironmentalImpact(phenomenon)',
          kind: 'function',
          subpath: '.',
          summary: 'Phân tích cơ chế hóa học, ngưỡng chỉ thị và giải pháp giảm thiểu mưa acid (pH < 5.6) và hiện tượng phú dưỡng.',
          definition: 'Tập trung vào vai trò của SO₂, NOx trong mưa acid và NO₃⁻, NH₄⁺, PO₄³⁻ trong phú dưỡng.',
          modules: [{ name: 'fastinorganicchemistry', purpose: 'Environmental chemistry' }],
          relatedApis: [{ name: 'analyzeSulfurRedox', targetId: 'analyzeSulfurRedox', note: 'Tính chất SO₂' }],
          syntax: {
            signature: 'analyzeEnvironmentalImpact(phenomenon: "acid-rain" | "eutrophication"): EnvironmentalImpactAnalysis',
            parameters: [{ name: 'phenomenon', type: "'acid-rain' | 'eutrophication'", required: true, description: 'Hiện tượng môi trường.' }],
            returnType: 'EnvironmentalImpactAnalysis',
          },
          exampleCode: `import { analyzeEnvironmentalImpact } from 'fastinorganicchemistry';
return {
  acidRain: analyzeEnvironmentalImpact('acid-rain'),
  eutrophication: analyzeEnvironmentalImpact('eutrophication'),
};`,
        },
        {
          id: 'analyzeSulfurRedox',
          groupId: 'compute-halogens-va-via',
          name: 'analyzeSulfurRedox',
          title: 'analyzeSulfurRedox(species)',
          kind: 'function',
          subpath: '.',
          summary: 'Phân tích đồng thời tính oxi hóa và tính khử của đơn chất S (0) và sulfur dioxide SO₂ (+4).',
          definition: 'Liệt kê phương trình minh họa số oxi hóa tăng/giảm của S và SO₂.',
          modules: [{ name: 'fastinorganicchemistry', purpose: 'Group VIA Sulfur' }],
          relatedApis: [{ name: 'analyzeSulfuricAcidReaction', targetId: 'analyzeSulfuricAcidReaction', note: 'Phản ứng của H₂SO₄' }],
          syntax: {
            signature: 'analyzeSulfurRedox(species: "S" | "SO2"): SulfurRedoxResult',
            parameters: [{ name: 'species', type: "'S' | 'SO2'", required: true, description: 'Chất chứa lưu huỳnh trung gian.' }],
            returnType: 'SulfurRedoxResult',
          },
          exampleCode: `import { analyzeSulfurRedox } from 'fastinorganicchemistry';
return analyzeSulfurRedox('SO2');`,
        },
        {
          id: 'analyzeSulfuricAcidReaction',
          groupId: 'compute-halogens-va-via',
          name: 'analyzeSulfuricAcidReaction',
          title: 'analyzeSulfuricAcidReaction(reactant, mode)',
          kind: 'function',
          subpath: '.',
          summary: 'So sánh H₂SO₄ loãng vs đặc nguội vs đặc nóng, tính háo nước (than hóa đường) và quy tắc an toàn pha loãng.',
          definition: 'Phân biệt vai trò oxi hóa của H⁺ (loãng) và S(+6) (đặc nóng), kể cả thụ động hóa Fe/Al/Cr.',
          modules: [{ name: 'fastinorganicchemistry', purpose: 'Sulfuric acid analysis' }],
          relatedApis: [{ name: 'identifySulfateWithBa2', targetId: 'identifySulfateWithBa2', note: 'Nhận biết ion SO₄²⁻' }],
          syntax: {
            signature: 'analyzeSulfuricAcidReaction(reactant: string, mode: SulfuricAcidMode): SulfuricAcidReactionResult',
            parameters: [
              { name: 'reactant', type: 'string', required: true, description: 'Kim loại hoặc saccharose.' },
              { name: 'mode', type: "'dilute' | 'concentrated-cold' | 'concentrated-hot' | 'dehydration' | 'dilution-safety'", required: true, description: 'Chế độ phản ứng.' },
            ],
            returnType: 'SulfuricAcidReactionResult',
          },
          exampleCode: `import { analyzeSulfuricAcidReaction } from 'fastinorganicchemistry';
return {
  cuDilute: analyzeSulfuricAcidReaction('Cu', 'dilute'),
  cuConcHot: analyzeSulfuricAcidReaction('Cu', 'concentrated-hot'),
  safety: analyzeSulfuricAcidReaction('H2SO4', 'dilution-safety'),
};`,
        },
        {
          id: 'identifySulfateWithBa2',
          groupId: 'compute-halogens-va-via',
          name: 'identifySulfateWithBa2',
          title: 'identifySulfateWithBa2(sulfateMoles)',
          kind: 'function',
          subpath: '.',
          summary: 'Nhận biết định tính và tính khối lượng kết tủa trắng BaSO₄ không tan trong acid mạnh.',
          definition: 'Tính m(BaSO₄) = n(SO₄²⁻) × 233.39 g và giải thích phân biệt với BaCO₃/BaSO₃.',
          modules: [{ name: 'fastinorganicchemistry', purpose: 'Sulfate identification' }],
          relatedApis: [{ name: 'checkSolubility', targetId: 'checkSolubility', note: 'Kiểm tra độ tan muối Ba²⁺' }],
          syntax: {
            signature: 'identifySulfateWithBa2(sulfateMoles: number): SulfateIdentificationResult',
            parameters: [{ name: 'sulfateMoles', type: 'number', required: true, description: 'Số mol ion SO₄²⁻ (mol > 0).' }],
            returnType: 'SulfateIdentificationResult',
          },
          exampleCode: `import { identifySulfateWithBa2 } from 'fastinorganicchemistry';
return identifySulfateWithBa2(0.05);`,
        },
      ],
    },
    {
      id: 'compute-algorithms',
      name: 'Kim loại, IA–IIA, Nước cứng & Chuyển tiếp 3d',
      description: 'Mạng tinh thể, bảo toàn e, đẩy muối, ăn mòn, quy trình Solvay, bài toán CO₂ vào kiềm, nước cứng, chuẩn độ KMnO₄ và phức chất.',
      items: [
        {
          id: 'analyzeCrystalLattice',
          groupId: 'compute-algorithms',
          name: 'analyzeCrystalLattice',
          title: 'analyzeCrystalLattice(lattice)',
          kind: 'function',
          subpath: '.',
          summary: 'Phân tích thông số mạng tinh thể kim loại LPTK (BCC), LPTD (FCC) và Lục phương chặt khít (HCP).',
          definition: 'Trả về số nguyên tử/ô cơ sở, số phối trí, độ đặc khít (%), hệ thức cạnh–bán kính và ví dụ kim loại.',
          modules: [{ name: 'fastinorganicchemistry', purpose: 'Metallurgy lattice' }],
          relatedApis: [{ name: 'buildCrystalLatticeScene', targetId: 'buildCrystalLatticeScene', note: 'Vẽ ô mạng tinh thể 3D chiếu' }],
          syntax: {
            signature: 'analyzeCrystalLattice(lattice: "BCC" | "FCC" | "HCP"): CrystalLatticeAnalysis',
            parameters: [{ name: 'lattice', type: "'BCC' | 'FCC' | 'HCP'", required: true, description: 'Kiểu mạng tinh thể.' }],
            returnType: 'CrystalLatticeAnalysis',
          },
          exampleCode: `import { analyzeCrystalLattice } from 'fastinorganicchemistry';
return {
  BCC: analyzeCrystalLattice('BCC'),
  FCC: analyzeCrystalLattice('FCC'),
  HCP: analyzeCrystalLattice('HCP'),
};`,
        },
        {
          id: 'solveMetalAcidReaction',
          groupId: 'compute-algorithms',
          name: 'solveMetalAcidReaction',
          title: 'solveMetalAcidReaction(sample, acid)',
          kind: 'function',
          subpath: '.',
          summary: 'Tính số mol electron trao đổi, thể tích khí (H₂, NO, NO₂, SO₂ ở 25°C, 1 bar) và khối lượng muối tạo thành.',
          definition: 'Tự động phân biệt hóa trị thấp với HCl/H₂SO₄ loãng và hóa trị cao nhất với HNO₃/H₂SO₄ đặc nóng.',
          modules: [{ name: 'fastinorganicchemistry', purpose: 'Stoichiometry solver' }],
          relatedApis: [{ name: 'createMetalSample', targetId: 'createMetalSample', note: 'Khởi tạo mẫu kim loại' }],
          syntax: {
            signature: 'solveMetalAcidReaction(sample: MetalSample, acid: AcidKind): MetalAcidReactionResult',
            parameters: [
              { name: 'sample', type: 'MetalSample', required: true, description: 'Mẫu kim loại bất biến.' },
              { name: 'acid', type: 'AcidKind', required: true, description: 'Loại acid tác dụng.' },
            ],
            returnType: 'MetalAcidReactionResult',
          },
          exampleCode: `import { createMetalSample, solveMetalAcidReaction } from 'fastinorganicchemistry';
const fe = createMetalSample('Fe56', { symbol: 'Fe', massGrams: 5.5845 });
return {
  withHCl: solveMetalAcidReaction(fe, 'HCl'),
  withHNO3Dilute: solveMetalAcidReaction(fe, 'HNO3_dilute_NO'),
};`,
        },
        {
          id: 'solveMetalSaltDisplacement',
          groupId: 'compute-algorithms',
          name: 'solveMetalSaltDisplacement',
          title: 'solveMetalSaltDisplacement(input)',
          kind: 'function',
          subpath: '.',
          summary: 'Giải bài toán nhúng thanh kim loại vào dung dịch muối: tính độ tăng/giảm khối lượng thanh kim loại Δm.',
          definition: 'Kiểm tra thế điện cực chuẩn, loại trừ kim loại tác dụng nước trước (IA/Ca/Ba) và tính chính xác lượng bám.',
          modules: [{ name: 'fastinorganicchemistry', purpose: 'Displacement solver' }],
          relatedApis: [{ name: 'predictRedoxSpontaneity', targetId: 'predictRedoxSpontaneity', note: 'Kiểm tra chiều phản ứng' }],
          syntax: {
            signature: 'solveMetalSaltDisplacement(input: MetalSaltDisplacementInput): MetalSaltDisplacementResult',
            parameters: [{ name: 'input', type: 'MetalSaltDisplacementInput', required: true, description: 'Thanh kim loại, khối lượng ban đầu và muối.' }],
            returnType: 'MetalSaltDisplacementResult',
          },
          exampleCode: `import { solveMetalSaltDisplacement } from 'fastinorganicchemistry';
return solveMetalSaltDisplacement({
  stripMetal: 'Fe',
  stripInitialMassGrams: 20,
  saltCationMetal: 'Cu',
  saltMoles: 0.15,
});`,
        },
        {
          id: 'solveElectronConservation',
          groupId: 'compute-algorithms',
          name: 'solveElectronConservation',
          title: 'solveElectronConservation(input)',
          kind: 'function',
          subpath: '.',
          summary: 'Áp dụng định luật bảo toàn electron cho hỗn hợp nhiều kim loại/oxide tác dụng với acid oxi hóa mạnh.',
          definition: 'Cân bằng tổng số mol electron nhường với số mol e nhận bởi O (trong oxide) và sản phẩm khử khí.',
          modules: [{ name: 'fastinorganicchemistry', purpose: 'Electron conservation' }],
          relatedApis: [{ name: 'solveMetalAcidReaction', targetId: 'solveMetalAcidReaction', note: 'Phản ứng đơn kim loại' }],
          syntax: {
            signature: 'solveElectronConservation(input: ElectronConservationInput): ElectronConservationResult',
            parameters: [{ name: 'input', type: 'ElectronConservationInput', required: true, description: 'Hỗn hợp kim loại, số mol O quy đổi và sản phẩm khử.' }],
            returnType: 'ElectronConservationResult',
          },
          exampleCode: `import { solveElectronConservation } from 'fastinorganicchemistry';
return solveElectronConservation({
  metals: [
    { symbol: 'Fe', moles: 0.15 },
    { symbol: 'Cu', moles: 0.1 },
  ],
  oxygenMolesInOxide: 0.12,
  reductionProduct: 'NO',
});`,
        },
        {
          id: 'recommendMetalExtraction',
          groupId: 'compute-algorithms',
          name: 'recommendMetalExtraction',
          title: 'recommendMetalExtraction(metalSymbol)',
          kind: 'function',
          subpath: '.',
          summary: 'Đề xuất phương pháp điều chế kim loại chuẩn công nghiệp (điện phân nóng chảy, nhiệt luyện, thủy luyện).',
          definition: 'Căn cứ vị trí kim loại trong dãy hoạt động hóa học để chọn quy trình và phương trình tiêu biểu.',
          modules: [{ name: 'fastinorganicchemistry', purpose: 'Extraction strategy' }],
          relatedApis: [{ name: 'buildMetalExtractionScene', targetId: 'buildMetalExtractionScene', note: 'Vẽ sơ đồ tách kim loại' }],
          syntax: {
            signature: 'recommendMetalExtraction(metalSymbol: string): MetalExtractionRecommendation',
            parameters: [{ name: 'metalSymbol', type: 'string', required: true, description: 'Ký hiệu kim loại (Al, Fe, Cu, Ag, Na...).' }],
            returnType: 'MetalExtractionRecommendation',
          },
          exampleCode: `import { recommendMetalExtraction } from 'fastinorganicchemistry';
return {
  Al: recommendMetalExtraction('Al'),
  Fe: recommendMetalExtraction('Fe'),
  Ag: recommendMetalExtraction('Ag'),
};`,
        },
        {
          id: 'analyzeAlloy',
          groupId: 'compute-algorithms',
          name: 'analyzeAlloy',
          title: 'analyzeAlloy(alloy)',
          kind: 'function',
          subpath: '.',
          summary: 'Phân loại hợp kim (gang, thép carbon, thép không gỉ inox, hợp kim nhẹ, hợp kim đồng) từ đối tượng AlloySpec.',
          definition: 'Xác định kim loại nền, ngưỡng % Carbon phân biệt gang (2–5% C) và thép (< 2% C).',
          modules: [{ name: 'fastinorganicchemistry', purpose: 'Alloy classifier' }],
          relatedApis: [{ name: 'createAlloySpec', targetId: 'createAlloySpec', note: 'Khởi tạo đặc tả hợp kim' }],
          syntax: {
            signature: 'analyzeAlloy(alloy: AlloySpec): AlloyAnalysisResult',
            parameters: [{ name: 'alloy', type: 'AlloySpec', required: true, description: 'Đối tượng hợp kim bất biến.' }],
            returnType: 'AlloyAnalysisResult',
          },
          exampleCode: `import { createAlloySpec, analyzeAlloy } from 'fastinorganicchemistry';
const castIron = createAlloySpec('CastIron', {
  name: 'Gang xám',
  alloyType: 'ferrous',
  components: [
    { symbol: 'Fe', massPercent: 95.5 },
    { symbol: 'C', massPercent: 3.5 },
    { symbol: 'Si', massPercent: 1.0 },
  ],
});
return analyzeAlloy(castIron);`,
        },
        {
          id: 'analyzeCorrosionAndProtection',
          groupId: 'compute-algorithms',
          name: 'analyzeCorrosionAndProtection',
          title: 'analyzeCorrosionAndProtection(input)',
          kind: 'function',
          subpath: '.',
          summary: 'Phân biệt ăn mòn hóa học vs điện hóa, xác định cực anot/catot và đánh giá hiệu quả bảo vệ catot (vật hy sinh).',
          definition: 'Kiểm tra thế điện cực chuẩn để kết luận kim loại nào bị ăn mòn trước và vật hy sinh có bảo vệ được hay không.',
          modules: [{ name: 'fastinorganicchemistry', purpose: 'Corrosion solver' }],
          relatedApis: [{ name: 'buildElectrochemicalCorrosionScene', targetId: 'buildElectrochemicalCorrosionScene', note: 'Sơ đồ pin ăn mòn Fe–C' }],
          syntax: {
            signature: 'analyzeCorrosionAndProtection(input: CorrosionAnalysisInput): CorrosionAnalysisResult',
            parameters: [{ name: 'input', type: 'CorrosionAnalysisInput', required: true, description: 'Kim loại chính, vật tiếp xúc, môi trường và vật hy sinh.' }],
            returnType: 'CorrosionAnalysisResult',
          },
          exampleCode: `import { analyzeCorrosionAndProtection } from 'fastinorganicchemistry';
return {
  shipHullZn: analyzeCorrosionAndProtection({
    primaryMetal: 'Fe',
    secondaryConductiveMaterial: 'C',
    environment: 'seawater',
    protectorMetal: 'Zn',
  }),
  wrongProtectorCu: analyzeCorrosionAndProtection({
    primaryMetal: 'Fe',
    secondaryConductiveMaterial: 'C',
    environment: 'seawater',
    protectorMetal: 'Cu',
  }),
};`,
        },
        {
          id: 'analyzeGroupIA_IIATrends',
          groupId: 'compute-algorithms',
          name: 'analyzeGroupIA_IIATrends',
          title: 'analyzeGroupIA_IIATrends(group)',
          kind: 'function',
          subpath: '.',
          summary: 'Phân tích quy luật biến đổi tính chất vật lý, phản ứng với nước và màu ngọn lửa của nhóm IA hoặc IIA.',
          definition: 'Tổng hợp Li, Na, K (nhóm IA) hoặc Be, Mg, Ca, Sr, Ba (nhóm IIA) thành dữ liệu có cấu trúc.',
          modules: [{ name: 'fastinorganicchemistry', purpose: 'Group IA/IIA analysis' }],
          relatedApis: [{ name: 'getFlameColor', targetId: 'getFlameColor', note: 'Tra cứu màu ngọn lửa' }],
          syntax: {
            signature: 'analyzeGroupIA_IIATrends(group: "IA" | "IIA"): GroupIAIIATrendsResult',
            parameters: [{ name: 'group', type: "'IA' | 'IIA'", required: true, description: 'Nhóm kim loại kiềm hoặc kiềm thổ.' }],
            returnType: 'GroupIAIIATrendsResult',
          },
          exampleCode: `import { analyzeGroupIA_IIATrends } from 'fastinorganicchemistry';
import { toTable } from 'fastinorganicchemistry/serialization';
const res = analyzeGroupIA_IIATrends('IIA');
return {
  keyTrendsVi: res.keyTrendsVi,
  table: toTable(res.elements, [
    { key: 'symbol', label: 'Kim loại' },
    { key: 'meltingPointC', label: 't° nc (°C)', align: 'right' },
    { key: 'densityGcm3', label: 'D (g/cm³)', align: 'right' },
    { key: 'flameColorVi', label: 'Màu ngọn lửa' },
  ], 'Quy luật biến đổi Kim loại Kiềm thổ (Nhóm IIA)'),
};`,
        },
        {
          id: 'analyzeSolvayProcess',
          groupId: 'compute-algorithms',
          name: 'analyzeSolvayProcess',
          title: 'analyzeSolvayProcess(targetNa2CO3MassKg, efficiencyPercent?)',
          kind: 'function',
          subpath: '.',
          summary: 'Mô phỏng quy trình Solvay sản xuất soda Na₂CO₃ và tính lượng NaCl, đá vôi CaCO₃ cần dùng theo hiệu suất.',
          definition: 'Liệt kê 4 công đoạn tuần hoàn NH₃/CO₂ và tính toán định lượng nguyên liệu đầu vào (kg).',
          modules: [{ name: 'fastinorganicchemistry', purpose: 'Solvay process' }],
          relatedApis: [{ name: 'solveCarbonateThermolysis', targetId: 'solveCarbonateThermolysis', note: 'Nhiệt phân NaHCO₃/CaCO₃' }],
          syntax: {
            signature: 'analyzeSolvayProcess(targetNa2CO3MassKg: number, efficiencyPercent?: number): SolvayProcessResult',
            parameters: [
              { name: 'targetNa2CO3MassKg', type: 'number', required: true, description: 'Khối lượng Na₂CO₃ mục tiêu (kg).' },
              { name: 'efficiencyPercent', type: 'number', required: false, description: 'Hiệu suất toàn quy trình (1–100%, mặc định 100).' },
            ],
            returnType: 'SolvayProcessResult',
          },
          exampleCode: `import { analyzeSolvayProcess } from 'fastinorganicchemistry';
return analyzeSolvayProcess(1000, 85);`,
        },
        {
          id: 'solveCo2IntoAlkali',
          groupId: 'compute-algorithms',
          name: 'solveCo2IntoAlkali',
          title: 'solveCo2IntoAlkali(input)',
          kind: 'function',
          subpath: '.',
          summary: 'Giải bài toán định lượng sục CO₂ vào dung dịch kiềm OH⁻ và kiềm thổ Ca(OH)₂/Ba(OH)₂ kèm các đỉnh đồ thị.',
          definition: 'Tính tỉ lệ T = n(OH⁻)/n(CO₂), số mol CO₃²⁻, HCO₃⁻, khối lượng kết tủa và tọa độ hình thang/tam giác đồ thị.',
          modules: [{ name: 'fastinorganicchemistry', purpose: 'CO2-alkali solver' }],
          relatedApis: [{ name: 'buildCo2PrecipitateScene', targetId: 'buildCo2PrecipitateScene', note: 'Vẽ đồ thị n(↓) theo n(CO₂)' }],
          syntax: {
            signature: 'solveCo2IntoAlkali(input: Co2IntoAlkaliInput): Co2IntoAlkaliResult',
            parameters: [{ name: 'input', type: 'Co2IntoAlkaliInput', required: true, description: 'Số mol CO₂ và dung dịch kiềm.' }],
            returnType: 'Co2IntoAlkaliResult',
          },
          exampleCode: `import { solveCo2IntoAlkali } from 'fastinorganicchemistry';
return solveCo2IntoAlkali({
  co2Moles: 0.35,
  caOrBaOH2Moles: 0.2,
  naOrKOHMoles: 0.1,
  alkalineEarthCation: 'Ca2+',
});`,
        },
        {
          id: 'solveCarbonateThermolysis',
          groupId: 'compute-algorithms',
          name: 'solveCarbonateThermolysis',
          title: 'solveCarbonateThermolysis(salt, massGrams)',
          kind: 'function',
          subpath: '.',
          summary: 'Tính toán phản ứng nhiệt phân muối carbonate & hydrogencarbonate (chất rắn còn lại, thể tích CO₂, độ giảm khối lượng).',
          definition: 'Phân biệt muối bền nhiệt (Na₂CO₃, K₂CO₃) và muối bị nhiệt phân (NaHCO₃, CaCO₃, MgCO₃, Ca(HCO₃)₂).',
          modules: [{ name: 'fastinorganicchemistry', purpose: 'Thermolysis solver' }],
          relatedApis: [{ name: 'analyzeSolvayProcess', targetId: 'analyzeSolvayProcess', note: 'Ứng dụng trong Solvay' }],
          syntax: {
            signature: 'solveCarbonateThermolysis(salt: CarbonateSaltFormula, massGrams: number): CarbonateThermolysisResult',
            parameters: [
              { name: 'salt', type: 'CarbonateSaltFormula', required: true, description: 'Công thức muối carbonate.' },
              { name: 'massGrams', type: 'number', required: true, description: 'Khối lượng muối ban đầu (g).' },
            ],
            returnType: 'CarbonateThermolysisResult',
          },
          exampleCode: `import { solveCarbonateThermolysis } from 'fastinorganicchemistry';
return {
  limestone: solveCarbonateThermolysis('CaCO3', 50),
  bakingSoda: solveCarbonateThermolysis('NaHCO3', 16.8),
  soda: solveCarbonateThermolysis('Na2CO3', 21.2),
};`,
        },
        {
          id: 'classifyHardWater',
          groupId: 'compute-algorithms',
          name: 'classifyHardWater',
          title: 'classifyHardWater(sample)',
          kind: 'function',
          subpath: '.',
          summary: 'Phân loại nước mềm, nước cứng tạm thời, vĩnh cửu hoặc toàn phần và tách phần độ cứng tạm thời / vĩnh cửu.',
          definition: 'Kiểm tra thành phần anion HCO₃⁻ so với Cl⁻/SO₄²⁻ và xác minh bảo toàn điện tích.',
          modules: [{ name: 'fastinorganicchemistry', purpose: 'Hard water classifier' }],
          relatedApis: [{ name: 'computeWaterSoftening', targetId: 'computeWaterSoftening', note: 'Tính lượng hóa chất làm mềm' }],
          syntax: {
            signature: 'classifyHardWater(sample: HardWaterSample): HardWaterClassification',
            parameters: [{ name: 'sample', type: 'HardWaterSample', required: true, description: 'Mẫu nước cứng.' }],
            returnType: 'HardWaterClassification',
          },
          exampleCode: `import { createHardWaterSample, classifyHardWater } from 'fastinorganicchemistry';
const water = createHardWaterSample('RiverWater', {
  volumeLiters: 20,
  caMolar: 0.003,
  mgMolar: 0.001,
  hco3Molar: 0.005,
  clMolar: 0.003,
});
return classifyHardWater(water);`,
        },
        {
          id: 'computeWaterSoftening',
          groupId: 'compute-algorithms',
          name: 'computeWaterSoftening',
          title: 'computeWaterSoftening(sample, method)',
          kind: 'function',
          subpath: '.',
          summary: 'Đánh giá hiệu quả và tính chính xác số mol/khối lượng hóa chất làm mềm nước cứng (đun sôi, Na₂CO₃, Na₃PO₄, Ca(OH)₂, trao đổi ion).',
          definition: 'Kiểm tra sự tương thích giữa phương pháp làm mềm và loại nước cứng của mẫu.',
          modules: [{ name: 'fastinorganicchemistry', purpose: 'Water softening solver' }],
          relatedApis: [{ name: 'classifyHardWater', targetId: 'classifyHardWater', note: 'Phân loại nước cứng' }],
          syntax: {
            signature: 'computeWaterSoftening(sample: HardWaterSample, method: WaterSofteningMethod): WaterSofteningResult',
            parameters: [
              { name: 'sample', type: 'HardWaterSample', required: true, description: 'Mẫu nước cứng.' },
              { name: 'method', type: "'boiling' | 'Na2CO3' | 'Na3PO4' | 'Ca(OH)2' | 'ion-exchange'", required: true, description: 'Phương pháp làm mềm.' },
            ],
            returnType: 'WaterSofteningResult',
          },
          exampleCode: `import { createHardWaterSample, computeWaterSoftening } from 'fastinorganicchemistry';
const water = createHardWaterSample('BoilerFeed', {
  volumeLiters: 100,
  caMolar: 0.002,
  mgMolar: 0.001,
  hco3Molar: 0.004,
  so4Molar: 0.001,
});
return {
  boiling: computeWaterSoftening(water, 'boiling'),
  soda: computeWaterSoftening(water, 'Na2CO3'),
  phosphate: computeWaterSoftening(water, 'Na3PO4'),
};`,
        },
        {
          id: 'analyzeTransitionMetal',
          groupId: 'compute-algorithms',
          name: 'analyzeTransitionMetal',
          title: 'analyzeTransitionMetal(symbolOrZ)',
          kind: 'function',
          subpath: '.',
          summary: 'Phân tích cấu hình electron (kể cả ngoại lệ Cr, Cu), số electron độc thân, số oxi hóa và màu ion dãy chuyển tiếp 3d.',
          definition: 'Hỗ trợ tìm theo ký hiệu nguyên tố ("Cr", "Fe", "Cu") hoặc số hiệu nguyên tử Z (21–30).',
          modules: [{ name: 'fastinorganicchemistry', purpose: '3d transition analysis' }],
          relatedApis: [{ name: 'TRANSITION_METALS_3D', targetId: 'TRANSITION_METALS_3D', note: 'Bảng dữ liệu 10 kim loại 3d' }],
          syntax: {
            signature: 'analyzeTransitionMetal(symbolOrZ: string | number): TransitionMetalAnalysis',
            parameters: [{ name: 'symbolOrZ', type: 'string | number', required: true, description: 'Ký hiệu Sc..Zn hoặc Z từ 21 đến 30.' }],
            returnType: 'TransitionMetalAnalysis',
          },
          exampleCode: `import { analyzeTransitionMetal } from 'fastinorganicchemistry';
return {
  Cr: analyzeTransitionMetal('Cr'),
  Mn: analyzeTransitionMetal(25),
  Cu: analyzeTransitionMetal('Cu'),
};`,
        },
        {
          id: 'solvePermanganateTitration',
          groupId: 'compute-algorithms',
          name: 'solvePermanganateTitration',
          title: 'solvePermanganateTitration(input)',
          kind: 'function',
          subpath: '.',
          summary: 'Giải bài toán chuẩn độ dung dịch Fe²⁺ bằng KMnO₄ trong môi trường H₂SO₄ loãng.',
          definition: 'Áp dụng tỉ lệ 5Fe²⁺ : 1MnO₄⁻ : 8H⁺ để tính nồng độ Fe²⁺, khối lượng FeSO₄ và lượng H⁺ tối thiểu.',
          modules: [{ name: 'fastinorganicchemistry', purpose: 'Redox titration' }],
          relatedApis: [{ name: 'buildTitrationCurveScene', targetId: 'buildTitrationCurveScene', note: 'Vẽ đường cong chuẩn độ' }],
          syntax: {
            signature: 'solvePermanganateTitration(input: PermanganateTitrationInput): PermanganateTitrationResult',
            parameters: [{ name: 'input', type: '{ fe2VolumeMl: number; kmno4Molarity: number; kmno4VolumeMl: number }', required: true, description: 'Thể tích mẫu Fe²⁺ và nồng độ/thể tích KMnO₄ tiêu tốn.' }],
            returnType: 'PermanganateTitrationResult',
          },
          exampleCode: `import { solvePermanganateTitration } from 'fastinorganicchemistry';
return solvePermanganateTitration({
  fe2VolumeMl: 25,
  kmno4Molarity: 0.02,
  kmno4VolumeMl: 18.5,
});`,
        },
        {
          id: 'analyzeCoordinationComplex',
          groupId: 'compute-algorithms',
          name: 'analyzeCoordinationComplex',
          title: 'analyzeCoordinationComplex(complex)',
          kind: 'function',
          subpath: '.',
          summary: 'Phân tích nguyên tử trung tâm, phối tử, số phối trí, dạng hình học và góc liên kết chuẩn của phức chất.',
          definition: 'Chuyển đổi thực thể CoordinationComplex thành bản phân tích đầy đủ cho giảng dạy và hiển thị.',
          modules: [{ name: 'fastinorganicchemistry', purpose: 'Complex chemistry' }],
          relatedApis: [{ name: 'buildComplexGeometryScene', targetId: 'buildComplexGeometryScene', note: 'Dựng hình phức chất' }],
          syntax: {
            signature: 'analyzeCoordinationComplex(complex: CoordinationComplex): CoordinationComplexAnalysis',
            parameters: [{ name: 'complex', type: 'CoordinationComplex', required: true, description: 'Thực thể phức chất bất biến.' }],
            returnType: 'CoordinationComplexAnalysis',
          },
          exampleCode: `import { createCoordinationComplex, analyzeCoordinationComplex } from 'fastinorganicchemistry';
const pt = createCoordinationComplex('CisplatinLike', {
  formula: '[Pt(NH3)2Cl2]',
  centralMetal: 'Pt',
  oxidationState: 2,
  ligands: [
    { formula: 'NH3', count: 2 },
    { formula: 'Cl-', count: 2 },
  ],
  geometry: 'square-planar',
});
return analyzeCoordinationComplex(pt);`,
        },
        {
          id: 'predictLigandSubstitution',
          groupId: 'compute-algorithms',
          name: 'predictLigandSubstitution',
          title: 'predictLigandSubstitution(preset)',
          kind: 'function',
          subpath: '.',
          summary: 'Mô phỏng các phản ứng thế phối tử đổi màu đặc trưng như [Cu(H₂O)₆]²⁺ → [Cu(NH₃)₄(H₂O)₂]²⁺ hay [Co(H₂O)₆]²⁺ → [CoCl₄]²⁻.',
          definition: 'Trả về cả hai thực thể phức chất trước–sau phản ứng, phương trình cân bằng và mã màu chuyển đổi.',
          modules: [{ name: 'fastinorganicchemistry', purpose: 'Ligand substitution' }],
          relatedApis: [{ name: 'buildComplexGeometryScene', targetId: 'buildComplexGeometryScene', note: 'Dựng hình phức sản phẩm' }],
          syntax: {
            signature: 'predictLigandSubstitution(preset: LigandSubstitutionPreset): LigandSubstitutionResult',
            parameters: [{ name: 'preset', type: "'Cu_H2O_to_NH3' | 'Cu_H2O_to_Cl' | 'Co_H2O_to_Cl' | 'AgCl_to_NH3' | 'Fe_H2O_to_SCN'", required: true, description: 'Phản ứng thế phối tử tiêu chuẩn.' }],
            returnType: 'LigandSubstitutionResult',
          },
          exampleCode: `import { predictLigandSubstitution } from 'fastinorganicchemistry';
return predictLigandSubstitution('Cu_H2O_to_NH3');`,
        },
      ],
    },
  ],
};
