window.PORTFOLIO_SITE = {
  profile: {
    name: "莫德权",
    enName: "MO DEQUAN",
    tagline: "3D 游戏建模 · 角色与道具 · UE5 实时渲染 & 技术美术 / 特效",
    subtitle: "3D GAME ART · CHARACTER & PROP · UNREAL ENGINE 5 REAL-TIME RENDERING & VFX",
    school: "广州南方学院 · 数字媒体艺术专业（大学本科）",
    birth: "2003年10月",
    status: "随时入职 · 寻求 3D 角色建模 / 游戏道具 / UE5 技术美术与特效岗位",
    phone: "15015881485",
    email: "Aske1688@outlook.com",
    vfxSiteUrl: "https://aske1688.github.io/ue5-vfx-portfolio/",
    bio: "熟悉游戏美术 PBR 与二次元 NPR 全流程，能够独立完成高模雕刻、低模拓扑、UV 拆分、法线烘焙，并熟练使用 Substance 3D Painter、Substance 3D Designer、Marmoset Toolbag 与 Unreal Engine 5 完成角色、武器道具的材质制作、自定义 Shader 节点、Niagara 特效与引擎实时光照渲染。同时深入探索 AI 辅助建模（概念三视图 → 粗模生成 → 拓扑重建 → 骨骼绑定与动画）的高效生产管线。",
    software: [
      { name: "Maya", role: "低模布线 · 拓扑 · UV · 绑定动画", level: 92 },
      { name: "Unreal Engine 5", role: "实时渲染 · 材质节点 · Niagara特效 · PCG · 蓝图", level: 90 },
      { name: "ZBrush", role: "角色与硬表面高模雕刻 · AI粗模重塑", level: 88 },
      { name: "Substance 3D Painter", role: "PBR / 风格化次时代贴图绘制与烘焙", level: 90 },
      { name: "Substance 3D Designer", role: "程序化特效贴图与 .sbsar 参数化资产", level: 82 },
      { name: "Marmoset Toolbag", role: "贴图烘焙 · 写实三视图打光渲染", level: 88 },
      { name: "Blender / C4D / PS / AE / PR", role: "多软件协同 · 后期剪辑与演示包装", level: 84 }
    ],
    honors: [
      { year: "2023", title: "米兰设计周 · 中国高校设计学科师生优秀作品展", award: "广东省一等奖 / 全国三等奖" },
      { year: "2023", title: "全国大学生广告艺术大赛", award: "广东省三等奖（带队参赛）" },
      { year: "2023", title: "校优秀学生奖学金 & 青马工程培训班", award: "荣誉表彰" }
    ],
    experience: [
      { period: "2025.04 — 2025.06", org: "侨梁出入境服务有限公司", role: "运营部实习生", desc: "负责视频剪辑、视觉包装以及直播后台全流程技术支持。" },
      { period: "2024.08 — 2024.09", org: "广东展说文化有限公司", role: "设计部实习生", desc: "负责书籍封面与内页视觉设计，参与公司新项目视觉提案与活动落地。" },
      { period: "2022.09 — 2025.06", org: "广东省外语艺术职业学院 → 广州南方学院", role: "数字媒体艺术专业", desc: "系统修习 Maya、ZBrush、Blender、UE5、Unity、C4D 及视听后期，带队斩获多项国家级/省级设计奖项。" }
    ]
  },

  categories: [
    { id: "all", label: "全部精选", count: 10 },
    { id: "character", label: "角色与AI管线", count: 4 },
    { id: "weapon", label: "武器与道具", count: 4 },
    { id: "ue5", label: "UE5 交互与材质", count: 2 }
  ],

  // Interactive Comparison Sliders (Featured Highlights on Main Page)
  comparisons: [
    {
      id: "cmp_npr_wire",
      badge: "INTERACTIVE COMPARE · 01",
      title: "NPR 二次元角色 · 材质成品 ⟷ 低模布线",
      desc: "拖动中间金色滑杆，实时对照二次元角色的风格化着色效果与 Maya 规整四边面低模拓扑结构。",
      leftLabel: "NPR 材质渲染",
      rightLabel: "Maya 低模布线",
      leftImg: "assets/03_npr_girl/shaded_front.jpg",
      rightImg: "assets/03_npr_girl/wire_front.jpg"
    },
    {
      id: "cmp_pickaxe_style",
      badge: "INTERACTIVE COMPARE · 02",
      title: "科技战镐 · UE5 风格化 ⟷ 写实 PBR 双风格",
      desc: "同一套高模烘焙与 UV 资产，通过不同材质管线与光照策略实现卡通风格化与硬核写实金属两种视觉呈现。",
      leftLabel: "UE5 风格化渲染",
      rightLabel: "写实 PBR 渲染",
      leftImg: "assets/05_scifi_pickaxe/stylized_1.jpg",
      rightImg: "assets/05_scifi_pickaxe/real_1.jpg"
    }
  ],

  works: [
    {
      id: "01_anime_char",
      index: "01",
      category: "character",
      categoryLabel: "PBR + NPR 二次元角色",
      title: "赛博机能二次元角色（全流程 + UE5 材质节点）",
      enTitle: "Stylized Techwear Character · Full PBR+NPR Pipeline",
      tools: ["Maya", "ZBrush", "Substance 3D Painter", "UE5"],
      cover: "assets/01_anime_char/hero.jpg",
      video: "assets/01_anime_char/turntable.mp4",
      featured: true,
      summary: "完整覆盖 ZBrush 高模雕刻、Maya 低模布线、规范 UV 展开、SP 贴图绘制到 UE5 实时风格化渲染的代表作。自主搭建衣服/面部/头发/眼睛四套 UE5 风格化材质节点（含 Matcap、兰伯特光照与 Kajiya-Kay 头发高光），并融合 AI 辅助建模重建机能战靴。",
      highlights: [
        "完整 PBR + NPR 混合流程：保留服饰布料、金属扣件的细腻 PBR 质感，同时在面部与发丝引入二次元卡通明暗与 Kajiya-Kay 天使环高光",
        "UE5 实时着色器架构：独立拆分 衣服 / 脸 / 头发 / 眼睛 四套主材质节点，封装 Matcap、半兰伯特平滑阴影与边缘光参数，支持一键换色变体",
        "AI 辅助鞋靴资产管线：通过 AI 生成多视角概念图 → 粗模生成 → ZBrush/Maya 材质分组与布线重建，显著提升复杂配件制作效率",
        "附带 UE5 实机 360° 旋转渲染视频，直接在网页内实时播放检视"
      ],
      tabs: [
        {
          name: "成品与细节",
          items: [
            { img: "assets/01_anime_char/hero.jpg", caption: "01 · 完整 3/4 主视觉渲染" },
            { img: "assets/01_anime_char/turnaround.jpg", caption: "02 · 角色正 / 侧 / 背三视图" },
            { img: "assets/01_anime_char/face_front.jpg", caption: "03 · 面部与五官特写（正视）" },
            { img: "assets/01_anime_char/face_side.jpg", caption: "04 · 面部轮廓与发丝层次（侧视）" },
            { img: "assets/01_anime_char/detail_1.jpg", caption: "05 · 上衣机能拼接与肩带细节" },
            { img: "assets/01_anime_char/detail_2.jpg", caption: "06 · 裤装褶皱与拉链金属细节" },
            { img: "assets/01_anime_char/detail_3.jpg", caption: "07 · 鞋靴与下肢结构特写" }
          ]
        },
        {
          name: "高低模与UV",
          items: [
            { img: "assets/01_anime_char/zbrush_sculpt.jpg", caption: "ZBrush 高模雕刻阶段" },
            { img: "assets/01_anime_char/wire_1.jpg", caption: "Maya 低模拓扑布线（整体）" },
            { img: "assets/01_anime_char/wire_2.jpg", caption: "Maya 低模拓扑布线（面部与躯干）" },
            { img: "assets/01_anime_char/wire_3.jpg", caption: "Maya 低模拓扑布线（局部结构）" },
            { img: "assets/01_anime_char/uv_cloth.jpg", caption: "UV 规范拆分 · 服装主象限" },
            { img: "assets/01_anime_char/uv_face.jpg", caption: "UV 规范拆分 · 脸部象限" },
            { img: "assets/01_anime_char/uv_hair.jpg", caption: "UV 规范拆分 · 头发象限" }
          ]
        },
        {
          name: "UE5 风格化材质节点",
          items: [
            { img: "assets/01_anime_char/ue5_render.jpg", caption: "UE5 实时渲染视口与材质实例调试" },
            { img: "assets/01_anime_char/sp_material.jpg", caption: "Substance 3D Painter 贴图绘制界面" },
            { img: "assets/01_anime_char/node_cloth.jpg", caption: "UE5 衣服主材质节点图" },
            { img: "assets/01_anime_char/node_face.jpg", caption: "UE5 脸部阴影控制材质节点图" },
            { img: "assets/01_anime_char/node_hair.jpg", caption: "UE5 头发高光材质节点图" },
            { img: "assets/01_anime_char/node_eye.jpg", caption: "UE5 眼睛视差与高光材质节点图" },
            { img: "assets/01_anime_char/node_matcap.jpg", caption: "核心模块 · Matcap 环境反射" },
            { img: "assets/01_anime_char/node_lambert.jpg", caption: "核心模块 · 兰伯特光照映射" },
            { img: "assets/01_anime_char/node_kk.jpg", caption: "核心模块 · Kajiya-Kay 各向异性高光" }
          ]
        },
        {
          name: "AI 辅助建模",
          items: [
            { img: "assets/01_anime_char/ai_shoe_1.jpg", caption: "Step 1 · AI 生成多视角战靴三视图" },
            { img: "assets/01_anime_char/ai_shoe_2.jpg", caption: "Step 2 · 重建可编辑高模并按材质区域分组" }
          ]
        }
      ]
    },
    {
      id: "02_ai_monster",
      index: "02",
      category: "character",
      categoryLabel: "AI 辅助角色全管线",
      title: "异化灵体小怪（AI 拓扑 + 骨骼绑定 + UE5 特效）",
      enTitle: "AI-Assisted Creature Pipeline · Rigging, Anim & UE5 FX",
      tools: ["AI 3D", "ZBrush", "Maya", "Substance 3D Painter", "UE5"],
      cover: "assets/02_ai_monster/hero.jpg",
      featured: true,
      summary: "面向真实工业化提效场景验证的 11 步 AI 辅助怪物生产全管线：从 AI 生成基础概念模型起步，经历人工雕刻修型、AI 辅助拓扑与手动布线优化、UV 烘焙、腿部结构补全、Maya 骨骼绑定与控制器搭建、待机动画制作，最终导入 UE5 调优材质并叠加能量光柱特效。",
      highlights: [
        "端到端可落地实机资产：并非停留在 AI 白模，而是完整走完拓扑修线 → 法线烘焙 → 骨骼控制器绑定 → Idle 待机动画 → UE5 实时渲染与特效融合",
        "生物与能量视觉反差：苍白骨骼肌理与胸腔/面部深蓝发光晶裂形成强烈视觉记忆点，头顶升腾光柱强化 Boss/精英怪气场",
        "清晰展示 11 个关键工序节点截图，体现工程化解决 AI 模型烂布线问题的实操能力"
      ],
      tabs: [
        {
          name: "主视觉与细节",
          items: [
            { img: "assets/02_ai_monster/hero.jpg", caption: "01 · UE5 主视觉渲染（含蓝色能量光柱）" },
            { img: "assets/02_ai_monster/render_2.jpg", caption: "02 · 半身动态姿势与发光肌理渲染" },
            { img: "assets/02_ai_monster/render_3.jpg", caption: "03 · 全身能量释放光束效果" },
            { img: "assets/02_ai_monster/detail_1.jpg", caption: "04 · 头部蓝晶裂隙材质特写" },
            { img: "assets/02_ai_monster/detail_2.jpg", caption: "05 · 胸腔肋骨与深蓝能量脉络特写" },
            { img: "assets/02_ai_monster/view_front.jpg", caption: "06 · 多角度展示（正视）" },
            { img: "assets/02_ai_monster/view_side.jpg", caption: "07 · 多角度展示（侧视）" },
            { img: "assets/02_ai_monster/view_back.jpg", caption: "08 · 多角度展示（背视）" }
          ]
        },
        {
          name: "11 步工业管线拆解",
          items: [
            { img: "assets/02_ai_monster/pipe_01.jpg", caption: "Step 01 · AI 生成初始概念粗模" },
            { img: "assets/02_ai_monster/pipe_03.jpg", caption: "Step 03 · AI 初步自动拓扑" },
            { img: "assets/02_ai_monster/pipe_04.jpg", caption: "Step 04 · Maya 人工优化关节拓扑与循环边" },
            { img: "assets/02_ai_monster/pipe_06.jpg", caption: "Step 06 · 拆 UV 与高模法线/AO 烘焙" },
            { img: "assets/02_ai_monster/pipe_08.jpg", caption: "Step 08 · Maya 骨骼绑定与控制器搭建" },
            { img: "assets/02_ai_monster/pipe_09.jpg", caption: "Step 09 · 角色待机动画（Idle）K帧制作" },
            { img: "assets/02_ai_monster/pipe_10.jpg", caption: "Step 10 · Substance 3D Painter 分层材质绘制" },
            { img: "assets/02_ai_monster/pipe_11.jpg", caption: "Step 11 · UE5 引擎材质调优与光柱特效叠加" }
          ]
        }
      ]
    },
    {
      id: "03_npr_girl",
      index: "03",
      category: "character",
      categoryLabel: "二次元 NPR 角色",
      title: "国风玄金 NPR 二次元女角色（材质 & 规整拓扑）",
      enTitle: "Oriental Dark-Gold NPR Anime Character",
      tools: ["Maya", "Substance 3D Painter"],
      cover: "assets/03_npr_girl/shaded_front.jpg",
      summary: "独立完成的新中式暗黑鎏金风格二次元女性角色，兼顾精细国风祥云金纹手绘/材质表现与高度规整的 Maya 四边面游戏低模布线，袖摆、裙片与长发循环边走向清晰，适合直接进入骨骼蒙皮与布料解算。",
      highlights: [
        "精致新中式玄黑描金配色：裙摆金色祥云纹样、领口盘扣与宽袖滚边层次分明",
        "干净利落的游戏级拓扑：全四边面合理分布，面部五官环线与肩肘关节布线符合形变规范",
        "支持页面上方的交互式「材质成品 ⟷ 低模布线」滑杆实时对照"
      ],
      tabs: [
        {
          name: "材质效果三视图",
          items: [
            { img: "assets/03_npr_girl/shaded_front.jpg", caption: "01 · 正视图材质效果" },
            { img: "assets/03_npr_girl/shaded_angle.jpg", caption: "02 · 正 45° 与侧视图材质效果" },
            { img: "assets/03_npr_girl/shaded_back.jpg", caption: "03 · 背 45° 与后视图材质效果" }
          ]
        },
        {
          name: "低模布线拓扑",
          items: [
            { img: "assets/03_npr_girl/wire_front.jpg", caption: "04 · 正视图低模拓扑布线" },
            { img: "assets/03_npr_girl/wire_angle.jpg", caption: "05 · 正 45° 与侧视图布线" },
            { img: "assets/03_npr_girl/wire_back.jpg", caption: "06 · 背面与后视图布线" }
          ]
        }
      ]
    },
    {
      id: "04_stylized_chars",
      index: "04",
      category: "character",
      categoryLabel: "风格化角色与头像",
      title: "卡通小巫师 & 欧美风格化头像雕刻",
      enTitle: "Stylized Witch Character & Character Bust (AI + ZBrush)",
      tools: ["ZBrush", "Maya", "Substance 3D Painter", "Tripo AI"],
      cover: "assets/04_stylized_chars/head_hero.jpg",
      summary: "涵盖手绘暖色调卡通小巫师全身角色三视图，以及结合 GPT 概念规划 → Tripo 粗模生成 → ZBrush 人工精细重塑的欧美卡通风格化头像，展示跨越日系二次元与欧美卡通的多元角色造型把控力。",
      highlights: [
        "跨美术风格适应力：同时驾驭欧美夸张块面体块感（头像）与 Q 版温暖手绘风格（小巫师）",
        "AI 起形 + 人工精雕协同：用 AI 快速验证三视图与体块比例，再用 ZBrush 人工重构五官结构、胡须体块与规整线框",
        "完整展示多角度彩色成品、白模拓扑线框与前后期流程对比"
      ],
      tabs: [
        {
          name: "风格化头像与流程",
          items: [
            { img: "assets/04_stylized_chars/head_hero.jpg", caption: "01 · 风格化头像正面成品渲染" },
            { img: "assets/04_stylized_chars/head_multi.jpg", caption: "02 · 多角度成品与白模线框对比" },
            { img: "assets/04_stylized_chars/head_ai_pipe.jpg", caption: "03 · GPT 规划 → Tripo 粗模 → ZBrush 精雕全流程" }
          ]
        },
        {
          name: "卡通小巫师三视图",
          items: [
            { img: "assets/04_stylized_chars/wizard_turnaround.jpg", caption: "04 · 卡通小巫师全身三视图渲染" }
          ]
        }
      ]
    },
    {
      id: "05_scifi_pickaxe",
      index: "05",
      category: "weapon",
      categoryLabel: "双风格硬表面武器",
      title: "工业科幻战镐（UE5 风格化 + 写实 PBR 双版本）",
      enTitle: "Sci-Fi Tactical Pickaxe · Dual Style (Stylized & Realistic)",
      tools: ["Maya", "ZBrush", "Substance 3D Painter", "Marmoset", "UE5"],
      cover: "assets/05_scifi_pickaxe/stylized_1.jpg",
      featured: true,
      summary: "一套硬表面模型输出两套截然不同的渲染成品：UE5 干净明快的风格化渲染版 + Marmoset 细腻做旧划痕的写实 PBR 版。完整保留 1 张 2048×2048 贴图集（BaseColor / Normal / ORM）规范展开与高低模烘焙展示。",
      highlights: [
        "一模双风格转译：精准控制边缘磨损、粗糙度对比与 UE5 后处理参数，实现同模型在卡通与写实项目间的无缝适配",
        "高利用率 UV 与单套 ORM 通道打包：1 张 2048 贴图集打包 Occlusion / Roughness / Metallic，严格遵循次时代游戏性能标准",
        "完整呈现高模卡线、低模线框、UV 布局、SP 材质层及 UE5 实时材质参数面板"
      ],
      tabs: [
        {
          name: "UE5 风格化版本",
          items: [
            { img: "assets/05_scifi_pickaxe/stylized_1.jpg", caption: "UE5 风格化主视图 A" },
            { img: "assets/05_scifi_pickaxe/stylized_2.jpg", caption: "UE5 风格化主视图 B" },
            { img: "assets/05_scifi_pickaxe/stylized_3.jpg", caption: "镐头硬表面倒角细节 A" },
            { img: "assets/05_scifi_pickaxe/stylized_4.jpg", caption: "镐头硬表面倒角细节 B" },
            { img: "assets/05_scifi_pickaxe/ue5_viewport.jpg", caption: "UE5 实时渲染视口" },
            { img: "assets/05_scifi_pickaxe/ue5_mat_params.jpg", caption: "UE5 材质实例数值调节面板" }
          ]
        },
        {
          name: "写实 PBR 版本",
          items: [
            { img: "assets/05_scifi_pickaxe/real_1.jpg", caption: "写实 PBR 渲染主图 A" },
            { img: "assets/05_scifi_pickaxe/real_2.jpg", caption: "写实 PBR 渲染主图 B" },
            { img: "assets/05_scifi_pickaxe/real_3.jpg", caption: "写实金属划痕与做旧细节 A" },
            { img: "assets/05_scifi_pickaxe/real_4.jpg", caption: "写实金属划痕与做旧细节 B" }
          ]
        },
        {
          name: "模型 · UV · SP 材质",
          items: [
            { img: "assets/05_scifi_pickaxe/highpoly.jpg", caption: "ZBrush / Maya 高模展示" },
            { img: "assets/05_scifi_pickaxe/wireframe.jpg", caption: "游戏低模线框拓扑" },
            { img: "assets/05_scifi_pickaxe/uv.jpg", caption: "2048×2048 高利用率 UV 排布" },
            { img: "assets/05_scifi_pickaxe/sp_material.jpg", caption: "Substance 3D Painter 材质分层制作" }
          ]
        }
      ]
    },
    {
      id: "06_medgun",
      index: "06",
      category: "weapon",
      categoryLabel: "风格化硬表面",
      title: "风格化医疗能量手枪",
      enTitle: "Stylized Bio-Medic Pistol (UE5 Render)",
      tools: ["Maya", "Substance 3D Painter", "UE5"],
      cover: "assets/06_weapons_props/medgun_1.jpg",
      summary: "面向英雄射击/二次元动作游戏风格的医疗能量手枪。融合白陶瓷外壳、鎏金机械骨架与半透明绿色药剂容器，在 UE5 中呈现清透鲜明的色彩对比与硬朗体块轮廓。",
      highlights: [
        "材质质感对比丰富：哑光白漆、拉丝鎏金、透明玻璃瓶与发光绿色药液层次分明",
        "色彩明快辨识度极高，第一人称/第三人称视角下机械剪影特征清晰"
      ],
      tabs: [
        {
          name: "UE5 多角度渲染",
          items: [
            { img: "assets/06_weapons_props/medgun_1.jpg", caption: "主视觉 3/4 渲染" },
            { img: "assets/06_weapons_props/medgun_2.jpg", caption: "侧视与药剂罐结构展示" },
            { img: "assets/06_weapons_props/medgun_3.jpg", caption: "枪身机械细节特写" }
          ]
        }
      ]
    },
    {
      id: "07_medieval_fantasy",
      index: "07",
      category: "weapon",
      categoryLabel: "冷兵器写实 PBR",
      title: "中世纪短剑 & 翡翠金雕玄幻长剑",
      enTitle: "Medieval Dagger & Emerald Fantasy Longsword",
      tools: ["Maya", "ZBrush", "Substance 3D Painter", "Marmoset"],
      cover: "assets/06_weapons_props/dagger_1.jpg",
      summary: "两组风格迥异的冷兵器 PBR 作品：一把强调暗铁冷钢锻造纹理与旧皮革缠柄的中世纪短剑，以及一把融合精雕浮雕金护手与深翠玉质剑身的国风玄幻长剑。",
      highlights: [
        "中世纪短剑：细腻呈现钢刃微划痕、护手氧化做旧与皮质握柄磨损质感",
        "玄幻长剑：繁复对称的浮雕金饰雕刻与半透翡翠剑身形成华丽视觉焦点"
      ],
      tabs: [
        {
          name: "中世纪短剑",
          items: [
            { img: "assets/06_weapons_props/dagger_1.jpg", caption: "中世纪短剑主视觉渲染" },
            { img: "assets/06_weapons_props/dagger_2.jpg", caption: "剑格与握柄材质特写" },
            { img: "assets/06_weapons_props/dagger_3.jpg", caption: "刃面冷钢反光细节" },
            { img: "assets/06_weapons_props/dagger_turnaround.jpg", caption: "正 / 侧 / 背三视图合集" }
          ]
        },
        {
          name: "玄幻翡翠长剑",
          items: [
            { img: "assets/06_weapons_props/sword_1.jpg", caption: "玄幻长剑全景展示" },
            { img: "assets/06_weapons_props/sword_2.jpg", caption: "雕花金护手浮雕特写" },
            { img: "assets/06_weapons_props/sword_3.jpg", caption: "三角度立面展示" }
          ]
        }
      ]
    },
    {
      id: "08_props_diorama",
      index: "08",
      category: "weapon",
      categoryLabel: "场景小品与组合道具",
      title: "风格化战术桌面 & 卡通披萨屋小场景",
      enTitle: "Stylized Tactical Props & Pizzeria Diorama",
      tools: ["Maya", "Substance 3D Painter", "Marmoset"],
      cover: "assets/06_weapons_props/table_1.jpg",
      summary: "展示完整场景小品构图与道具组合能力：一组包含双风格化枪械、羊皮卷轴、魔导书与羽毛笔的桌景静物，以及一座色彩温馨、体块圆润的 Q 版卡通披萨小屋微缩场景。",
      highlights: [
        "多道具材质协调：帆布桌垫、旧羊皮纸、金属枪身与皮革精装书在同一光影下质感统一",
        "微缩场景节奏活泼：披萨招牌、奶酪屋顶、霓虹月牙与小树营造出极强故事感"
      ],
      tabs: [
        {
          name: "场景与静物展示",
          items: [
            { img: "assets/06_weapons_props/table_1.jpg", caption: "风格化战术桌面组合渲染 A" },
            { img: "assets/06_weapons_props/table_2.jpg", caption: "风格化战术桌面组合渲染 B" },
            { img: "assets/06_weapons_props/pizzeria.jpg", caption: "卡通披萨屋微缩场景渲染" }
          ]
        }
      ]
    },
    {
      id: "09_qinghua_museum",
      index: "09",
      category: "ue5",
      categoryLabel: "UE5 交互项目开发",
      title: "UE5 青花瓷数字博物馆（场景搭建 + 交互蓝图）",
      enTitle: "UE5 Blue-and-White Porcelain Digital Museum",
      tools: ["Unreal Engine 5", "Blueprint", "Lighting", "Material"],
      cover: "assets/07_ue5_tech/qinghua_cover.jpg",
      featured: true,
      bilibiliUrl: "https://bilibili.com/video/BV1jGn26VELW",
      summary: "基于 Unreal Engine 5 开发的沉浸式青花瓷数字展馆交互体验项目。个人负责展馆空间场景搭建、场景材质贴图制作、第三人称漫游与展品触发交互逻辑的完整蓝图实现（如《鬼谷子下山图罐》360° 检视与文物图文讲解）。",
      highlights: [
        "完整 UE5 交互闭环：开始界面 → 第三人称展厅自由漫游 → 展台靠近触发交互提示 → 进入展品特写旋转与图文详解",
        "高雅美术馆光影氛围：穹顶巨幅青花纹饰顶光与柔和点光突出瓷器釉面质感",
        "可跳转 B 站直接观看 59 秒完整实机交互演示视频（BV1jGn26VELW）"
      ],
      tabs: [
        {
          name: "实机交互界面",
          items: [
            { img: "assets/07_ue5_tech/qinghua_cover.jpg", caption: "01 · 青花瓷数字博物馆启动界面" },
            { img: "assets/07_ue5_tech/qinghua_gallery.jpg", caption: "02–05 · 展馆大厅漫游与展台交互触发" },
            { img: "assets/07_ue5_tech/qinghua_detail.jpg", caption: "06 · 《鬼谷子下山图罐》高清检视与文物介绍" }
          ]
        }
      ]
    },
    {
      id: "10_ue5_crystal_terrain",
      index: "10",
      category: "ue5",
      categoryLabel: "UE5 技术美术 · Shader & PCG",
      title: "UE5 无缝水晶母材质 · PCG 样条墙面 & 自然地形",
      enTitle: "UE5 Seamless Crystal Shader, PCG Spline & Landscape",
      tools: ["Unreal Engine 5", "Material Graph", "PCG", "Landscape"],
      cover: "assets/07_ue5_tech/crystal_mat.jpg",
      summary: "面向游戏关卡地编与技术美术（TA）方向的引擎实践：编写结合 Matcap 晶面反光与动态上升遮罩的无缝水晶母材质，搭配 UE5 PCG 样条实例化自动生成连续水晶墙面；另附大尺度 UE5 自然地貌光照渲染探索。",
      highlights: [
        "程序化水晶母材质：融合 Matcap 折射高光与可调上升遮罩参数，无需高昂光追开销即可获得通透晶体层次",
        "PCG 样条实例化：通过样条曲线驱动 PCG 自动沿路径无缝排布水晶墙体，极大提升关卡搭建效率",
        "UE5 大世界地形雕刻、多层材质混合与大气光照氛围渲染"
      ],
      tabs: [
        {
          name: "水晶材质与 PCG",
          items: [
            { img: "assets/07_ue5_tech/crystal_mat.jpg", caption: "01 · UE5 无缝水晶母材质：Matcap 反光 + 上升遮罩参数" },
            { img: "assets/07_ue5_tech/crystal_spline.jpg", caption: "02 · PCG 样条曲线实例化无缝水晶墙面" }
          ]
        },
        {
          name: "UE5 地形渲染",
          items: [
            { img: "assets/07_ue5_tech/terrain_1.jpg", caption: "UE5 大场景地形渲染 A" },
            { img: "assets/07_ue5_tech/terrain_2.jpg", caption: "UE5 大场景地形渲染 B" },
            { img: "assets/07_ue5_tech/terrain_3.jpg", caption: "UE5 大场景地形渲染 C" }
          ]
        }
      ]
    }
  ],

  vfxShowcase: [
    { img: "assets/08_vfx_preview/vfx_lightning.jpg", label: "01 · 雷电重击（角色战锤动作联动）" },
    { img: "assets/08_vfx_preview/vfx_water.jpg", label: "02 · 风格化水元素（25发射器）" },
    { img: "assets/08_vfx_preview/vfx_blackhole.jpg", label: "04 · 黑洞吸力折射爆炸" },
    { img: "assets/08_vfx_preview/vfx_magic.jpg", label: "06 · 神圣立体魔法阵（24发射器）" },
    { img: "assets/08_vfx_preview/vfx_orbs.jpg", label: "07–10 · 四元素属性球对比矩阵" },
    { img: "assets/08_vfx_preview/sd_wave.jpg", label: "SD · 程序化 .sbsar 特效贴图" }
  ]
};
