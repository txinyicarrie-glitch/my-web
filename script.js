import * as THREE from 'three';
import {GLTFLoader} from './vendor/GLTFLoader.js';
// Only supplied project facts belong here. Missing case-study content stays empty.
export const projects=[
  {
    "title": "ONE BITE",
    "zh": "ONE BITE / 忆口",
    "category": "Bakery Brand Identity & Visual Design",
    "categoryZh": "烘焙品牌视觉识别与设计",
    "file": "cassette-one-bite.glb",
    "artwork": "cassette-one-bite-pencil.png",
    "posters": [
      {
        "src": "assets/one-bite/one-bite-vi-1.png",
        "en": "Brand identity & stationery",
        "zh": "品牌视觉与周边应用",
        "credit": "AI-assisted VI board with conceptual packaging and stationery mockups.",
        "creditZh": "AI 辅助 VI 展示板，包含包装与周边概念样机。"
      },
      {
        "src": "assets/one-bite/one-bite-vi-3.png",
        "en": "Colour palette & product posters",
        "zh": "品牌配色与产品海报",
        "credit": "AI-assisted VI board with generated product imagery and promotional layouts.",
        "creditZh": "AI 辅助 VI 展示板，包含生成的产品图与宣传版式。"
      },
      {
        "src": "assets/one-bite/one-bite-vi-5.png",
        "en": "Packaging & brand applications",
        "zh": "包装与品牌应用展示",
        "credit": "AI-assisted VI board with conceptual packaging and brand application mockups.",
        "creditZh": "AI 辅助 VI 展示板，包含包装与品牌应用概念样机。"
      }
    ],
    "description": "A warm bakery identity exploration, bringing a friendly dog mascot into AI-assisted product visuals, packaging concepts and promotional layouts.",
    "descriptionZh": "以亲切的小狗吉祥物为中心，通过 AI 辅助产品图、包装概念与宣传排版，探索温暖的烘焙品牌形象。",
    "sections": [
      {
        "en": "Project overview",
        "zh": "项目概述",
        "text": "ONE BITE / 忆口 is a bakery visual identity exploration centred on a friendly dog mascot. Product imagery, packaging mockups and promotional layouts bring the same warm visual direction to different brand touchpoints, from paper bags and wrapping paper to stickers and loyalty cards.",
        "textZh": "ONE BITE / 忆口是一项以亲切的小狗吉祥物为中心的烘焙品牌视觉探索。项目将产品图、包装样机与宣传版式结合，让纸袋、包装纸、贴纸和集点卡等不同品牌触点呈现一致、温暖的视觉气质。"
      },
      {
        "en": "Creative concept",
        "zh": "创意概念",
        "text": "The visual direction draws on the warmth and familiarity of a neighbourhood bakery. Brick red, cream, cocoa brown, warm beige and kraft-paper tones connect the existing dog logo with the brand applications. Bread motifs, paw prints and soft paper textures extend this friendly character across the final boards.",
        "textZh": "视觉方向来自社区烘焙店的温暖与熟悉感。砖红、奶白、可可棕、暖米与牛皮纸色，将既有小狗标志和不同品牌应用联系起来。面包图形、爪印与柔和的纸张质感进一步延续亲切的品牌性格。"
      },
      {
        "en": "My role & responsibilities",
        "zh": "我的职责与贡献",
        "text": "My contribution focused on defining visual requirements, selecting references, developing prompts, evaluating generated assets and refining the final layouts. I used ChatGPT to clarify ideas and image requirements, then organised the assets and explored compositions in Lovart. I developed applications around the existing dog logo, with attention to colour, hierarchy and consistency.",
        "textZh": "我的工作集中在梳理视觉需求、筛选参考、编写提示词、判断生成素材，以及整合和调整最终版式。我用 ChatGPT 明确想法与图像要求，再在 Lovart 中组织素材、探索构图。围绕既有小狗标志发展品牌应用时，我重点关注色彩、信息层级与整体一致性。"
      },
      {
        "en": "Design & production process",
        "zh": "设计与制作过程",
        "text": "The workflow brought together brand ideation and prompt writing in ChatGPT, visual reference collection through Lovart’s Xiaohongshu plugin, organisation of the existing identity elements, AI-assisted product and detail imagery, composition in Lovart, and final presentation. References helped inform poster hierarchy, product placement and material texture; generated images were selected for how well they supported the visual direction.",
        "textZh": "制作流程包括：通过 ChatGPT 梳理品牌方向与提示词；借助 Lovart 的小红书插件收集视觉参考；整理既有品牌元素；生成并筛选 AI 辅助产品图与细节素材；在 Lovart 中整合构图；完成最终展示。参考主要帮助我分析海报层级、产品位置和材质表达，生成结果则依据其与品牌方向的契合程度进行取舍。"
      },
      {
        "en": "Final VI & concept mockups",
        "zh": "最终 VI 与概念样机",
        "text": "The three final boards present the identity and stationery, colour palette and product posters, and packaging applications. These are AI-assisted visual concept presentations that include generated product imagery and packaging mockups. They demonstrate the proposed brand appearance rather than manufactured packaging, physical product photography or a completed retail installation.",
        "textZh": "三张最终展示板分别呈现品牌视觉与周边、配色与产品海报，以及包装应用。这些内容属于 AI 辅助的视觉概念展示，包含生成的产品图与包装样机，用于说明品牌外观方案；不代表已生产的包装、实物产品摄影或已经落地的门店。"
      },
      {
        "en": "Software & tools",
        "zh": "软件与工具",
        "text": "ChatGPT supported ideation, copy development and prompt writing. Lovart supported visual reference collection, asset organisation and layout exploration. Xiaohongshu was used as a source of visual references.",
        "textZh": "ChatGPT：梳理创意、文案与提示词。Lovart：收集视觉参考、组织素材与探索排版。小红书：视觉灵感与参考来源。"
      }
    ]
  },
  {
    "title": "What Does It Take to Be Twelve?",
    "zh": "What Does It Take to Be Twelve?",
    "category": "Experimental Animation / 3D Environment",
    "categoryZh": "实验动画 / 三维环境",
    "file": "cassette-twelve.glb",
    "artwork": "cassette-twelve-pencil.png",
    "description": "An experimental team film about growing up with responsibilities beyond childhood.\nMy focus: 3D scenes and effects.",
    "descriptionZh": "一部探讨过早承担照顾责任的实验团队短片。\n我的部分：三维场景与特效。",
    "video": {
      "src": "assets/twelve/twelve-final.mp4",
      "caption": "Final team film · 2:03 · 1280 × 720. My contribution: 3D modelling and scenes, scene animation, character effects and 3D camera adjustments.",
      "captionZh": "最终团队作品 · 2分03秒 · 1280 × 720。我的贡献：三维建模与场景、场景动画、角色特效及三维镜头调整。",
      "label": "What Does It Take to Be Twelve? — final team film",
      "labelZh": "What Does It Take to Be Twelve? 最终团队影片"
    },
    "sections": [
      {
        "en": "Growing up before you are ready",
        "zh": "在准备好之前长大",
        "text": "What Does It Take to Be Twelve? is an experimental team film about a twelve-year-old girl expected to care for her younger sister and mediate family emotions. Fragmented imagery and emotional montage explore the pressure of taking on adult responsibilities while still a child.",
        "textZh": "这是一部团队实验短片，围绕一位被期待照顾妹妹、调解家庭情绪的十二岁女孩展开。作品通过碎片化画面与情绪蒙太奇，探讨儿童过早承担成人责任的压力。"
      },
      {
        "en": "My contribution",
        "zh": "我的个人贡献",
        "text": "My documented role covers 3D modelling and scene construction, scene animation, character effects, music references and 3D camera adjustments. I modelled and animated the Galton board, developed plant-growth animation and chose an emissive treatment for the character. Character performance animation, compositing, final editing and sound are credited separately to the team.",
        "textZh": "我的分工包括三维建模与场景搭建、场景动画、角色特效、音乐制作参考与三维镜头调整。我制作了 Galton 板模型与动画、植物生长动画，并选择以自发光材质表现人物。角色表演动画、合成、最终剪辑与声音工作另列为团队分工。"
      },
      {
        "en": "Personal research and the shared theme",
        "zh": "个人访谈与共同主题",
        "text": "I contributed to the group questionnaire and interviewed family members and people around me about being an eldest daughter. Their memories included responsibility, affection and a sense of being trusted. These responses added nuance to the theme instead of reducing every experience to a single story of unfairness.",
        "textZh": "我参与小组问卷设计，并访谈家人及身边的人，了解她们作为长女的经历。回答中既有责任，也有亲情与被信任的感受。这些发现让主题保留复杂性，而不把所有经历简化为单一的不公平叙事。"
      },
      {
        "en": "From water and smoke to light",
        "zh": "从水流、烟雾到光",
        "text": "I first tested water flowing over desks as a metaphor for overwhelming emotion. In the supplied test, the setup worked with a stationary object, but transferring it to animated geometry caused difficulties. Smoke added substantial preview and rendering costs. I ultimately selected an emissive character treatment that supported the emotional narrative within the available production time.",
        "textZh": "我最初测试让水流漫过书桌，以表现情绪涌出的状态。测试在静止物体上可行，但切换到带动画数据的物体时遇到问题；烟雾方案又增加了预览与渲染负担。最终我采用人物自发光效果，在可用制作时间内支持情绪叙事。"
      },
      {
        "en": "Galton board and scene animation",
        "zh": "Galton 板与场景动画",
        "text": "I proposed the Galton board as an image connected to childhood play, built its 3D model and added rigid-body animation. I integrated it with the scene, developed plant-growth animation and adjusted 3D camera movement to reveal the effects and spatial relationships.",
        "textZh": "我提出用 Galton 板呼应童年游戏，完成其三维模型与刚体动画，并将它融入场景。同时制作植物生长动画，通过三维镜头运动展示特效与空间关系。"
      },
      {
        "en": "Working with tools and existing assets",
        "zh": "工具选择与现有素材",
        "text": "Early tests began in Maya before I moved to Blender. The short production schedule led me to use existing online materials and plant-generation plugins for scene building. My contribution lies in selecting, arranging, developing and animating the scene; I do not claim every visible asset or the imported character animation as original work.",
        "textZh": "早期测试从 Maya 开始，随后转向 Blender。面对有限制作周期，我使用网络现有素材与植物生成插件进行场景搭建。我的贡献在于素材选择、组织、场景开发及动画，不将每个可见资产或导入的角色动作都归为原创。"
      },
      {
        "en": "Reflection",
        "zh": "制作反思",
        "text": "This was my first project using Blender, building on my previous 3D experience. Tutorials and classmates helped me test unfamiliar methods. When an effect could not be made practical, I looked for another way to express the same intention. Supportive communication within the group made these changes possible while keeping the film’s emotional focus.",
        "textZh": "这是我第一次在项目中使用 Blender，我依靠此前的三维经验、教程及同学帮助尝试新方法。当一种效果难以实际落地时，我会寻找表达同一意图的其他方式。组内支持性的沟通，让这些调整能够在保留情绪重点的同时推进。"
      },
      {
        "en": "Team credits",
        "zh": "团队署名",
        "text": "Xinyi Tan — 3D modelling and scenes, scene animation, character effects, music references and 3D camera adjustments. Mingyuan Wang — coordination, filming, video production, TouchDesigner, Nuke VFX compositing, music and post-production. Yizhou Jin — filming, colour grading, post-production, character animation, shot-tone consistency and sound editing. The final film is the team’s combined work.",
        "textZh": "Xinyi Tan：三维建模与场景、场景动画、角色特效、音乐参考与三维镜头调整。Mingyuan Wang：统筹、拍摄、视频制作、TouchDesigner、Nuke 特效合成、音乐与后期。Yizhou Jin：拍摄、调色、后期、角色动画、镜头色调统一与音效剪辑。最终影片为团队共同成果。"
      }
    ],
    "gallery": [
      {
        "src": "assets/twelve/effects-test.png",
        "en": "Effects test from my contribution summary; an early experiment rather than final footage.",
        "zh": "个人贡献总结中的特效测试，属于早期实验而非最终片段。"
      },
      {
        "src": "assets/twelve/light-test.png",
        "en": "Emission/light-effect test in Blender.",
        "zh": "Blender 中的自发光效果测试。"
      },
      {
        "src": "assets/twelve/galton-board.png",
        "en": "Galton board model developed for the project.",
        "zh": "为项目制作的 Galton 板模型。"
      },
      {
        "src": "assets/twelve/scene-study.png",
        "en": "Scene-development image showing the emissive character and vegetation. Existing assets and plugins were part of this workflow.",
        "zh": "展示发光人物与植被的场景开发图；该工作流包含现有素材与插件。"
      }
    ]
  },
  {
    "title": "Rush Hour",
    "zh": "Rush Hour",
    "category": "3D Environment / Animation",
    "categoryZh": "三维环境 / 动画",
    "file": "cassette-rush-hour.glb",
    "artwork": "cassette-rush-hour-pencil.png",
    "description": "A time-travelling subway adventure.\nMy focus: the Jungle Wagon and pocket-watch modelling.",
    "descriptionZh": "一场穿越时空的地铁冒险。\n我的部分：丛林车厢与怀表三维建模。",
    "video": {
      "src": "assets/rush-hour/rush-hour-final.mp4",
      "poster": "assets/rush-hour/jungle-wip-wide.png",
      "caption": "Full team film · 1:21 · 1920 × 1080. My contribution: Jungle Wagon scene design and animation, plus pocket-watch 3D modelling. Poster: a Jungle Wagon work-in-progress image.",
      "captionZh": "完整团队影片 · 1分21秒 · 1920 × 1080。我的贡献：丛林车厢场景设计与动画，以及怀表三维建模。封面为丛林车厢制作过程图。"
    },
    "sections": [
      {
        "en": "The story",
        "zh": "项目故事",
        "text": "A girl discovers a mysterious relic on her subway ride home. Trying to return it, she accidentally activates it and races through carriages from different times and worlds. Rush Hour is a collaborative sci-fi comedy combining 2D and 3D animation, with themes of exploration, adventure and inheritance.",
        "textZh": "女孩在下班高峰的地铁中发现了一件神秘遗物。寻找失主时，她意外启动机关，穿梭于不同时空的车厢。Rush Hour 是结合二维与三维动画的团队科幻喜剧，围绕探索、冒险与传承展开。"
      },
      {
        "en": "My role — 3D Asset Modeller & Animator",
        "zh": "我的职责 — 三维资产建模与动画",
        "text": "I was responsible for the Jungle Wagon’s 3D scene design and animation, vegetation and prop placement, atmospheric fog and background-object animation. I also modelled the pocket watch from Cassandra’s concept design, assembled supplied character action clips and delivered my scene’s rendered sequence to Lui for integration.",
        "textZh": "我负责丛林车厢的三维场景设计与动画，包括植被与道具布置、雾效和背景物件动画；根据 Cassandra 的概念设计制作怀表三维模型，拼接已有角色动作片段，并将自己场景的渲染序列交给 Lui 衔接整片。"
      },
      {
        "en": "Building the Jungle Wagon",
        "zh": "构建丛林车厢",
        "text": "I filled a familiar train interior with vegetation and fog, then placed skeletons, treasure chests and pirate flags to create a more mysterious, story-driven environment. Animating these background props gave the carriage activity beyond the protagonist’s movement. The work combined scene assembly with animation rather than claiming every visible asset as an original model.",
        "textZh": "我用植被和雾气改造熟悉的列车内部，并加入骷髅、宝箱和海盗旗，让场景具有神秘感与叙事线索。背景道具动画让车厢在主角运动之外也有活动。这部分包含场景搭建与动画，并不将每个可见资产都视为我原创建模。"
      },
      {
        "en": "Pocket watch — a shared design pipeline",
        "zh": "怀表 — 协作设计流程",
        "text": "The pocket watch was a shared asset: Cassandra developed the 2D concept, I built the 3D model, and Lui handled its textures. The coloured modelling screenshots below are work-in-progress previews, not a claim to the final texture work.",
        "textZh": "怀表由团队共同完成：Cassandra 负责二维概念设计，我负责三维建模，Lui 负责贴图。下方带颜色的模型截图属于建模过程预览，不代表最终贴图也由我完成。"
      },
      {
        "en": "Iteration — make each obstacle tell the story",
        "zh": "迭代 — 让障碍物服务于叙事",
        "text": "The first diving obstacle evolved from a tree to a treasure chest, then to a treasure-chest throne with a skeleton pirate after team feedback. That change connected the first obstacle to the pirates appearing later. We also tested several elbow-strike interactions before settling on a skeleton-pirate collision to preserve the action’s impact within the jungle setting.",
        "textZh": "第一次俯冲的障碍物从树木改为宝箱，再根据组员反馈调整为带骷髅海盗的宝箱王座，让前面的动作与后续海盗情节建立联系。肘击互动也经历多次讨论和测试，最终采用撞击骷髅海盗的方案，在丛林语境中保留动作的冲击力。"
      },
      {
        "en": "Animation workflow & problem solving",
        "zh": "动画流程与问题解决",
        "text": "I worked on joining the supplied action clips into a continuous sequence. After struggling with the method, I asked Lui for targeted guidance and completed the action-joining task. Lui applied the actions to the main character’s skeleton and returned the result for my scene work. I then exported my scene’s render sequence for the next hand-off.",
        "textZh": "我尝试将已有动作片段连接为连续序列。遇到方法上的困难后，我向 Lui 请教并完成了动作拼接；Lui 将动作应用到主角骨架后返回给我，用于继续制作自己的场景，最后再导出渲染序列进行交接。"
      },
      {
        "en": "What I took from the collaboration",
        "zh": "协作带来的收获",
        "text": "Team feedback helped me make individual scene decisions support the wider film. I learned to communicate work in progress, ask focused technical questions and treat iteration as part of production. Translating Cassandra’s watch concept into a 3D model was also a rewarding example of how one person’s work could build on another’s.",
        "textZh": "团队反馈帮助我让单个场景的设计服务于整部影片。我学会展示制作进度、提出更具体的技术问题，并把迭代视为制作流程的一部分。将 Cassandra 的怀表概念转化为三维模型，也让我体会到不同成员的工作如何相互衔接。"
      },
      {
        "en": "Team credits",
        "zh": "团队署名",
        "text": "Xinyi (Carrie) Tan — Jungle Wagon, 3D asset modelling and animation. Hanzhen Gao — 2D animation, backgrounds and colour. Cassandra Karam — comic intro/outro, motion design, compositing and 2D concept art. Yupeng (Lui) Liu — Sci-fi Wagon, character modelling, texturing, rigging and animation. The full film above is the team’s combined work.",
        "textZh": "Xinyi（Carrie）Tan：丛林车厢、三维资产建模与动画。Hanzhen Gao：二维动画、背景与上色。Cassandra Karam：片头片尾漫画、动态设计、合成与二维概念设计。Yupeng（Lui）Liu：科幻车厢、角色建模、贴图、绑定与动画。上方完整影片为团队共同成果。"
      },
      {
        "en": "Tools & working method",
        "zh": "工具与工作方法",
        "text": "Blender for modelling, scene development and rendering. The production included vegetation-workflow research, scene tests, animation-clip assembly, feedback cycles and rendered-sequence hand-offs.",
        "textZh": "使用 Blender 进行建模、场景开发与渲染；制作中包含植被工作流研究、场景测试、动作片段拼接、反馈迭代与渲染序列交接。"
      }
    ],
    "gallery": [
      {
        "src": "assets/rush-hour/pocket-watch-model.png",
        "en": "Pocket-watch model preview with temporary colours. 3D model: Carrie; concept: Cassandra; final textures: Lui.",
        "zh": "怀表建模预览，使用临时颜色。模型：Carrie；概念：Cassandra；最终贴图：Lui。"
      },
      {
        "src": "assets/rush-hour/pocket-watch-wip.png",
        "en": "Pocket-watch modelling work in progress — from Carrie’s presentation section.",
        "zh": "怀表建模过程图，来自 PPT 中 Carrie 的部分。"
      },
      {
        "src": "assets/rush-hour/jungle-early-test.jpeg",
        "en": "Early Jungle Wagon test render. Placeholder characters and materials were still being developed.",
        "zh": "丛林车厢早期测试渲染，角色占位与材质仍在调整。"
      },
      {
        "src": "assets/rush-hour/jungle-wip-obstacle.png",
        "en": "Jungle Wagon WIP — testing the diving obstacle, vegetation and carriage atmosphere.",
        "zh": "丛林车厢制作过程：俯冲障碍物、植被与车厢氛围测试。"
      },
      {
        "src": "assets/rush-hour/jungle-wip-pirate.png",
        "en": "Jungle Wagon WIP — developing the skeleton-pirate interaction within the shared character pipeline.",
        "zh": "丛林车厢制作过程：在团队角色流程基础上推进骷髅海盗互动。"
      },
      {
        "src": "assets/rush-hour/jungle-wip-wide.png",
        "en": "Jungle Wagon scene-development image from Carrie’s section of the team presentation.",
        "zh": "来自小组 PPT 中 Carrie 部分的丛林车厢场景制作图。"
      }
    ]
  },
  {
    "title": "After Effects Showreel",
    "zh": "After Effects 作品集",
    "category": "Motion Design / Showreel",
    "categoryZh": "动态设计 / 作品集",
    "file": "cassette-aftereffect-showreel.glb",
    "artwork": "cassette-aftereffects-pencil.png",
    "video": {
      "src": "assets/ae-showreel/ae-showreel.mp4",
      "caption": "After Effects Showreel",
      "captionZh": "After Effects 作品集视频",
      "label": "After Effects Showreel video",
      "labelZh": "After Effects 作品集视频",
      "poster": "assets/ae-showreel/image1.png"
    },
    "description": "Typography, line animation, graphic motion and character rigging in After Effects.",
    "descriptionZh": "在 After Effects 中探索文字、线条、动态图形与人物绑定动画。",
    "sections": [
      {
        "en": "A collection of motion studies",
        "zh": "动态设计练习合集",
        "text": "This showreel brings together typography, line-based scene transitions, graphic motion, UI animation and 2D character rigging. The five documented sections explore different ways to turn layered artwork into moving images in After Effects.",
        "textZh": "这部 Showreel 汇集文字、线条场景转场、动态图形、UI 动效与二维人物绑定。现有资料记录了五个片段，围绕如何在 After Effects 中将分层视觉素材转化为动态画面展开。"
      },
      {
        "en": "My contribution",
        "zh": "我的制作内容",
        "text": "The documented work includes the retro opening, Trim Paths line animation, Illustrator-to-After Effects graphic workflows, book/UI pseudo-3D animation, and preparing supplied character artwork for rigging, posing and animation. Character animation work begins with separating the supplied illustration in Illustrator; the source artwork is not presented here as my original character design.",
        "textZh": "资料记录的制作内容包括复古文字开场、Trim Paths 线条动画、Illustrator 到 After Effects 的图形制作流程、书本与 UI 伪三维动画，以及对已有角色素材进行拆分、绑定、姿势调整和动画制作。人物部分从在 Illustrator 中拆分收到的插画开始，不将该角色素材表述为我的原创角色设计。"
      },
      {
        "en": "Retro typography opening",
        "zh": "复古文字开场",
        "text": "The opening establishes an 80s-inspired atmosphere through expressive typography. The supplied frame combines a showreel title, star motifs and a distressed monochrome treatment to introduce the collection.",
        "textZh": "开场以富有表现力的文字建立 80 年代复古氛围。资料中的画面通过 Showreel 标题、星形装饰和黑白做旧处理，为后续片段引入视觉基调。"
      },
      {
        "en": "Line drawing — a continuous scene change",
        "zh": "线条绘制 — 连续的场景变化",
        "text": "Trim Paths controls the gradual drawing and extension of paths. The planned visual progression moves from water to a city and then to a green landscape, using the line itself to connect changes in the scene.",
        "textZh": "通过 Trim Paths 控制路径逐步绘制与延展，画面由水面发展到城市，再进入绿色场景，用线条本身连接不同场景的变化。"
      },
      {
        "en": "Milk-tea graphic motion",
        "zh": "奶茶动态图形",
        "text": "The milk-tea segment combines animated graphic elements and typography. Illustrator assets are imported into After Effects for animation, linking illustration layers with the graphic composition.",
        "textZh": "奶茶片段结合图形元素动画与文字排版，将 Illustrator 素材导入 After Effects 继续制作，把插画图层与动态图形构图连接起来。"
      },
      {
        "en": "Book and UI — building depth in After Effects",
        "zh": "书本与 UI — 在 AE 中建立空间感",
        "text": "The book segment explores UI motion and pseudo-3D presentation within After Effects. The process images show layered interface graphics and a scene viewed in 3D space, demonstrating how flat elements can be arranged to suggest depth.",
        "textZh": "书本片段探索 UI 动效与 After Effects 伪三维表现。过程图展示分层界面图形与三维空间中的场景视角，呈现如何通过平面元素的空间组织建立纵深感。"
      },
      {
        "en": "Character preparation, rigging and posing",
        "zh": "人物素材准备、绑定与姿势",
        "text": "I separated the supplied character artwork into animatable parts in Adobe Illustrator, imported the layers into After Effects, and used Duik for the skeleton and rig. Character posing and movement then build on that prepared layer structure.",
        "textZh": "我先在 Adobe Illustrator 中将收到的人物素材拆分为可动画的部件，再导入 After Effects，并使用 Duik 建立骨骼与绑定，随后在这套图层结构上进行角色姿势调整与动画制作。"
      },
      {
        "en": "Reflection — connecting different motion techniques",
        "zh": "制作梳理 — 串联不同动效方法",
        "text": "These studies connect graphic design and animation through a workflow that changes with the visual task: paths for continuous reveals, layered graphics for depth, and separated character parts for rigged movement. Preparing the artwork and choosing the animation method are closely connected throughout the reel.",
        "textZh": "这些练习通过随画面任务调整的流程，连接平面设计与动画：用路径完成连续显现，用分层图形建立纵深，用拆分的角色部件实现绑定动作。素材准备与动画方法的选择，在整部 Showreel 中相互衔接。"
      },
      {
        "en": "Tools",
        "zh": "制作工具",
        "text": "Adobe After Effects, Adobe Illustrator and Duik.",
        "textZh": "Adobe After Effects、Adobe Illustrator、Duik。"
      }
    ],
    "gallery": [
      {
        "src": "assets/ae-showreel/image1.png",
        "en": "Retro typography opening — title frame from the supplied outline.",
        "zh": "复古文字开场，来自提供的制作提纲。"
      },
      {
        "src": "assets/ae-showreel/image2.png",
        "en": "Line-drawing process — water scene and path structure.",
        "zh": "线条绘制过程：水面场景与路径结构。"
      },
      {
        "src": "assets/ae-showreel/image3.png",
        "en": "Milk-tea graphic motion — layout and typography in progress.",
        "zh": "奶茶动态图形：构图与文字排版过程。"
      },
      {
        "src": "assets/ae-showreel/book-page-turn.png",
        "en": "Pseudo-3D book page-turn animation created in After Effects.",
        "zh": "在AE中制作的伪3D书本翻页动画"
      },
      {
        "src": "assets/ae-showreel/image4.png",
        "en": "Book animation — layered graphic elements in After Effects.",
        "zh": "书本动画：After Effects 中的分层图形元素。"
      },
      {
        "src": "assets/ae-showreel/image5.png",
        "en": "UI motion — interface layers and spatial controls.",
        "zh": "UI 动效：界面图层与空间控制。"
      },
      {
        "src": "assets/ae-showreel/image6.png",
        "en": "Pseudo-3D scene — composition and 3D view shown side by side.",
        "zh": "伪三维场景：构图视角与三维视角对照。"
      },
      {
        "src": "assets/ae-showreel/image7.png",
        "en": "Character animation workflow — prepared artwork, controls and timing. Source illustration is supplied artwork.",
        "zh": "人物动画流程：拆分素材、控制器与时间调整。角色原画属于接收的素材。"
      }
    ]
  },
  {
    "title": "Vibe Coding",
    "zh": "Vibe Coding",
    "category": "Creative Coding / Web Design",
    "categoryZh": "创意编程 / 网页设计",
    "file": "cassette-one-bite.glb",
    "artwork": "cassette-vibe-coding-pencil.png",
    "description": "Designing Carrie’s Web through visual research, clear creative direction and iterative collaboration with Codex.",
    "descriptionZh": "从视觉研究与需求梳理出发，通过与 Codex 反复沟通、预览和调整，逐步制作 Carrie’s Web。",
    "sections": [
      {
        "en": "Project overview",
        "zh": "项目概述",
        "text": "Carrie’s Web is my personal portfolio and an exploration of designing a website through conversation with Codex. I wanted visitors to enter a small, nostalgic creative world: a folder introduces me, a collage presents my personality, cassette tapes lead to my projects, and a spinning CD accompanies the contact area. Visual storytelling, clear project information and the experience of browsing on a phone developed together throughout the process.",
        "textZh": "Carrie’s Web 是我的个人作品集，也是一次通过与 Codex 对话来推进网页设计的实践。我希望访客像进入一个怀旧、有趣的创作小世界：从文件夹认识我，通过拼贴感受我的个性，点击磁带浏览作品，再来到伴随光碟旋转的联系区域。视觉叙事、作品信息的清晰呈现，以及手机上的浏览体验，都是制作过程中持续调整的重点。"
      },
      {
        "en": "Research — visual style, interaction & experience",
        "zh": "灵感研究：风格、交互与体验",
        "text": "I begin by browsing websites and observing three things: their visual language, how interactions unfold, and how easily visitors can find and read the content. My reference sources include template and inspiration sites such as Motionsites, alongside interaction examples from React Bits. I look at details such as spacing, navigation, motion timing and the relationship between decorative elements and readable information, then bring useful ideas into my own design direction.",
        "textZh": "我通常从浏览网站开始，重点观察美术风格、交互如何发生，以及访客能否顺利找到并阅读内容。参考来源包括 Motionsites 等模板与灵感网站，以及 React Bits 中的交互示例。我会留意版面留白、导航方式、动画节奏，以及装饰元素与信息阅读之间的关系，再把适合这个项目的线索整理成自己的设计方向。"
      },
      {
        "en": "Define the content & priorities",
        "zh": "梳理需求与内容层级",
        "text": "Before refining individual effects, I organise the essential content into Welcome, About, Work and Contact. Each section has a purpose: introduce myself, show my personality, explain the work and make it easy to get in touch. I then decide which interactions support those purposes and describe their key states: when an element appears, how it responds, and what happens when the visitor scrolls away. These requirements become more specific as the prototype develops.",
        "textZh": "在细化单个效果之前，我先把必要内容整理为 Welcome、About、Work 与 Contact：分别承担自我介绍、个性呈现、作品说明与联系方式的功能。之后再确定哪些交互适合这些内容，并把关键状态说清楚，例如元素何时出现、如何响应操作，以及滚动离开时如何收回。随着原型逐渐成形，需求也会继续补充和调整。"
      },
      {
        "en": "Build a consistent visual world",
        "zh": "建立统一的视觉世界",
        "text": "Pinterest, Xiaohongshu and supplied image references help me develop the mood, materials and composition. The direction combines Y2K digital objects, vintage stickers and coloured-pencil marks with cream grid paper, pink and lavender windows, butter-yellow accents and rose-coloured lettering. Through iteration, I refined the folder’s surface, warmed the About paper, introduced torn edges, punched holes and overlapping sheets, and coordinated the cassette, CD and phone artwork with the rest of the site.",
        "textZh": "我会结合 Pinterest、小红书和图片参考，细化氛围、材质与构图。整体方向围绕 Y2K 数码物件、复古贴纸与彩铅笔触展开，以奶油色网格纸、粉色与淡紫色窗口、浅黄色点缀和玫红色文字建立联系。实际迭代中，我逐步调整文件夹的表面质感，让 About 的纸张更泛黄，并加入撕边、打孔和叠纸，再协调磁带、光碟、手机与整个网页的画风。"
      },
      {
        "en": "Turn intentions into specific feedback",
        "zh": "把想法转化为具体反馈",
        "text": "Working with Codex is an ongoing exchange. I use reference images, hand-drawn layouts, screenshots and comments on selected page elements to explain what I want. Feedback becomes actionable when it describes position, scale, colour, overlap and behaviour. For example, I specified that tapes should stand together before the Work section arrives, spread out at the right scroll position and gather again on exit. For the two-state phone, I asked for the keyboard and lower body to stay aligned as the lid opens.",
        "textZh": "与 Codex 的协作是持续往返的沟通。我会用参考图、手绘布局、截图，以及针对页面具体元素的标注来表达想法，把反馈细化到位置、比例、颜色、遮挡关系与交互行为。例如，我明确描述磁带在 Work 区域到来前竖着并排摆放，到合适位置再散开，离开时重新收拢；在手机开合效果中，则要求两张图片的键盘与下半部保持对齐，形成连续的翻盖感。"
      },
      {
        "en": "Interaction as part of the story",
        "zh": "让交互成为叙事的一部分",
        "text": "The interactions grew from the objects themselves. The Welcome folder opens and releases five identity tags; the About portraits and stickers can be rearranged; the Work cassette collection unfolds with scrolling; and the Contact CD can be rotated by dragging before continuing its steady spin. The phone switches between closed and open artwork, while decorative tapes extend and retract with the page. Small star effects connect mouse movement, clicks and touch gestures to the same visual language.",
        "textZh": "交互从物件本身的使用方式延伸出来：Welcome 文件夹打开后依次飞出五个个性标签；About 的人物与贴画可以自由拖动；Work 的磁带随页面滚动展开与收拢；Contact 的光碟可以拖拽旋转，松手后继续匀速转动。手机通过开合图样响应操作，装饰胶带则随页面延伸与收回。鼠标移动、点击和触摸时出现的小星星，也延续了同一套视觉语言。"
      },
      {
        "en": "Preview on desktop & a real phone",
        "zh": "从电脑预览到手机实测",
        "text": "I review the site on desktop and through a local preview on my phone, then use the results to guide the next changes. The mobile version needed its own decisions about the first screen, tag spacing, collage composition, readable text, controls and artwork that could cover the content. We also worked through horizontal overflow, focus outlines left after closing a project, touch dragging and the difference between scrolling the page and interacting with an object. Each round of feedback made the next requirement more precise.",
        "textZh": "我会在电脑上预览，也通过局域网地址在手机上实际打开网页，再根据使用感受继续修改。移动端需要重新考虑首屏展示、标签间距、拼贴构图、字体阅读、按钮操作，以及装饰物是否遮挡内容。过程中还逐步处理了横向溢出、退出项目后的焦点框、手指拖拽，以及页面滚动和物件交互之间的关系。每一轮反馈，都会让下一轮需求变得更明确。"
      },
      {
        "en": "My role & collaboration with Codex",
        "zh": "我的角色与协作方式",
        "text": "My role is to research references, set the art direction, organise the portfolio content and make decisions about composition and interaction. I communicate the intended result, judge the previews and keep refining the details. Codex helps translate that direction into the website’s structure, styling and interactive behaviour, and assists with revisions and technical fixes. The final decisions develop through this repeated exchange between design intent and a working page.",
        "textZh": "我主要负责参考研究、美术方向、作品内容组织，以及构图与交互形式的判断。我通过描述预期效果、检查预览和提出细节反馈来推进设计；Codex 则协助把这些方向转化为网页结构、样式与交互行为，并配合修改和技术问题的排查。最终的选择是在设计意图与实际页面之间，通过反复沟通逐步确定的。"
      },
      {
        "en": "Reflections — a flexible design loop",
        "zh": "过程反思：可以往返的设计循环",
        "text": "This workflow is flexible: reference research, requirements, visual experiments and testing often overlap. A preview can reveal that the material feels too realistic, an animation interrupts browsing or a composition needs a different arrangement on a small screen. Those discoveries send the project back to earlier decisions. For me, the process is about making an idea increasingly specific, comparing the result with the intention and refining the relationship between visual character and ease of use.",
        "textZh": "这套工作流并不是固定顺序，参考研究、需求整理、视觉实验和测试经常交错进行。预览可能让我发现材质过于写实、动画影响浏览，或同一构图在小屏幕上需要另一种安排，于是再回到前面的步骤继续调整。对我而言，这个过程是在不断把想法说得更具体、比较实际效果与预期，并逐步协调视觉个性与使用体验之间的关系。"
      },
      {
        "en": "Tools & reference sources",
        "zh": "制作工具与参考来源",
        "text": "Codex for conversational implementation and iteration; HTML, CSS, JavaScript and Three.js for the website. Motionsites and React Bits informed website and interaction research; Pinterest and Xiaohongshu supported visual reference gathering. Reference images, hand-drawn sketches, browser annotations and desktop/phone previews helped communicate and review the design.",
        "textZh": "使用 Codex 进行对话式实现与迭代，网页采用 HTML、CSS、JavaScript 与 Three.js。通过 Motionsites、React Bits 研究网页与交互，结合 Pinterest、小红书收集视觉参考，并借助参考图、手绘草图、浏览器标注，以及电脑和手机预览来沟通与检查设计。"
      }
    ],
    "workflow": [
      {
        "en": "Explore",
        "zh": "浏览与观察",
        "text": "Study visual styles, interactions and the experience of moving through a website.",
        "textZh": "浏览网站，观察美术风格、交互节奏与浏览体验。"
      },
      {
        "en": "Define",
        "zh": "整理需求",
        "text": "Decide what visitors need, how the content is organised and what the design should feel like.",
        "textZh": "整理必要内容、信息层级、视觉方向与交互要点。"
      },
      {
        "en": "Gather references",
        "zh": "收集参考",
        "text": "Build a visual direction with references, material details and layout sketches.",
        "textZh": "用图片参考、材质细节与手绘草图细化设计方向。"
      },
      {
        "en": "Build with Codex",
        "zh": "沟通与实现",
        "text": "Describe the intended result, then refine it through screenshots and specific feedback.",
        "textZh": "向 Codex 描述效果，再通过截图标注与具体反馈逐步实现。"
      },
      {
        "en": "Preview & refine",
        "zh": "测试与调整",
        "text": "Try the site on desktop and phone, then return to the design decisions that need work.",
        "textZh": "在电脑与手机上预览，带着发现的问题回到前面的步骤。"
      }
    ],
    "workflowNote": "This is a flexible loop. New references, prototypes and feedback can change the direction at any stage.",
    "workflowNoteZh": "这是一套可以往返的工作流。新的参考、预览结果与使用反馈，都可能让设计回到前面的步骤继续调整。"
  }
];
const $=s=>document.querySelector(s),stage=$('#stage'),reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
const t = (en, cn) => window.radioI18n.text(en, cn);
let active=1,models=[],hover=-1,down=null,dragOffset=0,last=performance.now();
const detail=$('#detail');
function update(){const p=projects[active];window.radioSoftware?.render($('#project-software'),p.title);$('#project-title').textContent=t(p.title,p.zh);$('#category').textContent=t(p.category,p.categoryZh);$('#description').textContent=t(p.description||'Project overview coming soon. Select the active tape to explore.',p.descriptionZh||'项目介绍待补充。点击选中磁带查看项目。');document.querySelectorAll('#pagination button').forEach((b,i)=>{b.classList.toggle('active',i===active);b.setAttribute('aria-current',i===active?'true':'false')});document.querySelectorAll('#model-controls button').forEach((b,i)=>b.setAttribute('aria-label',`${projects[i].title}${i===active?' — open project':' — select project'}`));}
function select(i){active=((i%projects.length)+projects.length)%projects.length;update()}
projects.forEach((p,i)=>{let b=document.createElement('button');b.setAttribute('aria-label',p.title);b.addEventListener('click',()=>select(i));$('#pagination').append(b);let c=document.createElement('button');c.textContent=p.title;c.addEventListener('click',()=>i===active?openDetail():select(i));$('#model-controls').append(c)});
$('#previous').onclick=()=>select(active-1);$('#next').onclick=()=>select(active+1);$('#open-project').onclick=openDetail;$('#view-project').onclick=openDetail;
// ONE BITE final artwork: originals are shared by the stack and full-size viewer.
let posterIndex = 0, posterItems = [], posterCards = [], posterReturnFocus = null;
let posterLabel, posterCredit, posterDots = [], posterExpanded = false;
let posterLayerTimer;
const posterViewer = $('#poster-lightbox');
const posterText = t;
function makePosterButton(text, label, action) {
  const button = document.createElement('button');
  button.type = 'button';
  button.textContent = text;
  button.setAttribute('aria-label', label);
  button.addEventListener('click', action);
  return button;
}
function setPosterArrow(button, direction) {
  const ns = 'http://www.w3.org/2000/svg';
  const icon = document.createElementNS(ns, 'svg'), path = document.createElementNS(ns, 'path');
  icon.setAttribute('viewBox', '0 0 24 24');
  icon.setAttribute('aria-hidden', 'true');
  icon.setAttribute('focusable', 'false');
  path.setAttribute('d', direction === 'left' ? 'M19 12H5M12 5l-7 7 7 7' : 'M5 12h14M12 5l7 7-7 7');
  icon.append(path);button.replaceChildren(icon);
}
function makePosterArrow(direction, label, action) {
  const button = makePosterButton('', label, action);
  setPosterArrow(button, direction);
  return button;
}
function resetPosterLayers() {
  clearTimeout(posterLayerTimer);
  posterCards.forEach(card => {card.dataset.wrap = ''});
}
function selectPoster(index) {
  resetPosterLayers();
  posterIndex = (index % posterItems.length + posterItems.length) % posterItems.length;
  let wrapsRight = false;
  posterCards.forEach((card, i) => {
    const slot = ((i - posterIndex + posterItems.length + 1) % posterItems.length) - 1;
    // Keep the left-to-right return behind both other boards for the full move.
    // The right-to-left (previous arrow) layering and transforms stay unchanged.
    if (!reduced && card.dataset.slot === '-1' && slot === 1) {
      card.dataset.wrap = 'right';
      wrapsRight = true;
    }
    card.dataset.slot = String(slot);
    card.setAttribute('aria-current', i === posterIndex ? 'true' : 'false');
    card.setAttribute('aria-label', `${posterText(posterItems[i].en, posterItems[i].zh)} — ${i === posterIndex ? posterText('Enlarge poster', '放大海报') : posterText('Bring to front', '移到前方')}`);
    posterDots[i].setAttribute('aria-current', i === posterIndex ? 'true' : 'false');
  });
  if (wrapsRight) posterLayerTimer = setTimeout(resetPosterLayers, 600);
  posterLabel.textContent = `${String(posterIndex + 1).padStart(2, '0')} / ${String(posterItems.length).padStart(2, '0')} · ${posterText(posterItems[posterIndex].en, posterItems[posterIndex].zh)}`;
  posterCredit.textContent = posterText(posterItems[posterIndex].credit, posterItems[posterIndex].creditZh) || '';
  if (posterViewer.open) updatePosterViewer();
}
function renderPosterStack(container, items) {
  resetPosterLayers();
  posterItems = items;
  posterCards = [];
  posterDots = [];
  const section = document.createElement('section');
  section.className = 'poster-showcase';
  section.setAttribute('aria-label', posterText('ONE BITE final VI posters', 'ONE BITE 最终 VI 海报'));
  const title = document.createElement('h3');
  title.textContent = posterText('Final VI / brand applications', '最终 VI / 品牌应用');
  const stage = document.createElement('div');
  stage.className = 'poster-stage';
  items.forEach((item, i) => {
    const card = makePosterButton('', '', () => i === posterIndex ? openPosterViewer(card) : selectPoster(i));
    card.className = 'poster-card';
    const paper = document.createElement('span'), image = document.createElement('img');
    paper.className = 'poster-paper';
    image.src = item.src;
    image.alt = posterText(item.en, item.zh);
    image.decoding = 'async';
    image.draggable = false;
    paper.append(image);card.append(paper);stage.append(card);posterCards.push(card);
  });
  const controls = document.createElement('div');
  controls.className = 'poster-controls';
  const prev = makePosterArrow('left', posterText('Previous poster', '上一张海报'), () => selectPoster(posterIndex - 1));
  const next = makePosterArrow('right', posterText('Next poster', '下一张海报'), () => selectPoster(posterIndex + 1));
  const dots = document.createElement('div');dots.className = 'poster-dots';
  items.forEach((item, i) => {
    const dot = makePosterButton('', posterText(`Select poster ${i + 1}: ${item.en}`, `选择海报 ${i + 1}：${item.zh}`), () => selectPoster(i));
    dots.append(dot);posterDots.push(dot);
  });
  controls.append(prev, dots, next);
  posterLabel = document.createElement('p');posterLabel.className = 'poster-caption';posterLabel.setAttribute('aria-live','polite');
  posterCredit = document.createElement('p');posterCredit.className = 'poster-credit';
  const enlarge = makePosterButton(posterText('View full poster ↗', '放大查看海报 ↗'), posterText('Enlarge selected poster', '放大当前海报'), () => openPosterViewer(enlarge));
  enlarge.className = 'button poster-enlarge';
  const hint = document.createElement('p');hint.className = 'poster-hint';
  hint.textContent = posterText('Select a side poster to bring it forward · Click the front poster to enlarge', '点击两侧海报切换到前方 · 点击正面海报放大查看');
  section.append(title, stage, controls, posterLabel, enlarge, hint, posterCredit);container.append(section);
  section.addEventListener('keydown', e => {
    if (e.altKey || e.ctrlKey || e.metaKey) return;
    if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
      e.preventDefault();selectPoster(posterIndex + (e.key === 'ArrowLeft' ? -1 : 1));
    }
  });
  selectPoster(posterIndex);
}
function updatePosterViewer() {
  const item = posterItems[posterIndex], img = $('#poster-full-image');
  img.src = item.src;img.alt = posterText(item.en, item.zh);
  $('#poster-viewer-title').textContent = `ONE BITE — ${posterText(item.en, item.zh)}`;
  $('#poster-viewer-credit').textContent = posterText(item.credit, item.creditZh) || '';
  $('#poster-viewer-count').textContent = `${posterIndex + 1} / ${posterItems.length}`;
  $('#poster-close').textContent = posterText('Close ×', '关闭 ×');
  $('#poster-zoom').textContent = posterExpanded ? posterText('Fit to screen', '适应屏幕') : posterText('View details +', '查看细节 +');
  $('#poster-viewer-prev').setAttribute('aria-label', posterText('Previous poster', '上一张海报'));
  $('#poster-viewer-next').setAttribute('aria-label', posterText('Next poster', '下一张海报'));
  const scroll = $('#poster-viewer-scroll');
  scroll.classList.toggle('expanded', posterExpanded);
  scroll.scrollTop = 0;scroll.scrollLeft = 0;
}
function openPosterViewer(trigger) {
  posterReturnFocus = trigger;posterExpanded = false;
  updatePosterViewer();posterViewer.showModal();$('#poster-close').focus({preventScroll:true});
}
$('#poster-close').onclick = () => posterViewer.close();
$('#poster-viewer-prev').onclick = () => selectPoster(posterIndex - 1);
$('#poster-viewer-next').onclick = () => selectPoster(posterIndex + 1);
setPosterArrow($('#previous'), 'left');
setPosterArrow($('#next'), 'right');
setPosterArrow($('#poster-viewer-prev'), 'left');
setPosterArrow($('#poster-viewer-next'), 'right');
$('#poster-zoom').onclick = () => {posterExpanded = !posterExpanded;updatePosterViewer()};
posterViewer.addEventListener('keydown', e => {
  if (e.altKey || e.ctrlKey || e.metaKey) return;
  if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
    e.preventDefault();selectPoster(posterIndex + (e.key === 'ArrowLeft' ? -1 : 1));
  }
});
posterViewer.addEventListener('close', () => { if (detail.open && posterReturnFocus?.isConnected) posterReturnFocus.focus({preventScroll:true}) });
detail.addEventListener('close', () => {if(posterViewer.open) posterViewer.close()});

function renderWorkflow(media,p){const title=document.createElement('h3');title.className='workflow-title';title.textContent=t('My workflow','我的工作流');const list=document.createElement('ol');list.className='workflow-steps';p.workflow.forEach((step,i)=>{const item=document.createElement('li'),number=document.createElement('span'),heading=document.createElement('h4'),body=document.createElement('p');item.className='workflow-step';number.className='workflow-number';number.textContent=String(i+1).padStart(2,'0');heading.textContent=t(step.en,step.zh);body.textContent=t(step.text,step.textZh);item.append(number,heading,body);list.append(item)});const note=document.createElement('p');note.className='workflow-note';note.textContent=t(p.workflowNote,p.workflowNoteZh);media.append(title,list,note)}
function renderProjectMedia(p){const media=$('#detail-media');media.replaceChildren();media.classList.toggle('has-workflow',Boolean(p.workflow?.length));media.classList.toggle('has-media',Boolean(p.video || p.posters?.length));if(p.video){const video=document.createElement('video');video.controls=true;video.playsInline=true;video.preload='none';if(p.video.poster)video.poster=p.video.poster;video.setAttribute('aria-label',t(p.video.label||p.title+' — project video',p.video.labelZh||p.zh+' 项目视频'));const source=document.createElement('source');source.src=p.video.src;source.type='video/mp4';const fallback=document.createElement('a');fallback.href=p.video.src;fallback.textContent=t('Open video file','打开视频文件');video.append(source,fallback);const caption=document.createElement('p');caption.className='film-credit';caption.textContent=t(p.video.caption,p.video.captionZh);media.append(video,caption)}else if(p.posters?.length)renderPosterStack(media,p.posters);else if(p.workflow?.length)renderWorkflow(media,p);else media.textContent=t('Project images & video — to be supplied','项目图片与视频 — 待补充');const gallery=$('#detail-gallery');gallery.replaceChildren();gallery.hidden=!p.gallery?.length;if(p.gallery?.length){const title=document.createElement('h3');title.textContent=t('My process / work in progress','我的制作过程 / WIP');gallery.append(title);const grid=document.createElement('div');grid.className='case-gallery';p.gallery.forEach(item=>{const figure=document.createElement('figure'),img=document.createElement('img'),caption=document.createElement('figcaption');img.src=item.src;img.alt=t(item.en,item.zh);img.loading='lazy';img.decoding='async';caption.textContent=img.alt;figure.append(img,caption);grid.append(figure)});gallery.append(grid)}}
function openDetail(){const p=projects[active];renderProjectMedia(p);window.radioSoftware?.render($('#detail-software'),p.title);$('#detail-title').textContent=t(p.title,p.zh);$('#detail-category').textContent=t(p.category,p.categoryZh);$('#detail-content').replaceChildren();const headings=['Project overview','Creative concept','My role & responsibilities','Design & production process','Final images & video','Software & tools'];const chineseHeadings=['项目概述','创意概念','职责与分工','设计与制作过程','最终图片与视频','软件与工具'];const entries=p.sections||headings.map((title,i)=>({en:title,zh:chineseHeadings[i],text:'To be supplied — this section is reserved for original project material.',textZh:'待补充：此部分将使用项目原始资料。'}));entries.forEach(entry=>{const section=document.createElement('section'),h=document.createElement('h3'),body=document.createElement('p');h.textContent=t(entry.en,entry.zh);body.textContent=t(entry.text,entry.textZh);section.append(h,body);$('#detail-content').append(section)});if(!detail.open)detail.showModal();$('#detail-scroll').scrollTop=0;document.body.style.overflow='hidden'}
$('#close-detail').onclick=()=>detail.close();detail.addEventListener('close',()=>{detail.querySelectorAll('video').forEach(video=>video.pause());document.body.style.overflow='';$('#open-project').focus({preventScroll:true})});
window.addEventListener('languagechange',()=>{update();if(detail.open)openDetail()});
let noticeTimer;document.querySelectorAll('a[href="#playground"]').forEach(a=>a.onclick=e=>{e.preventDefault();$('#notice').hidden=false;$('#notice').textContent=t('This section is reserved for future content.','此部分已留空，等待后续内容。');clearTimeout(noticeTimer);noticeTimer=setTimeout(()=>$('#notice').hidden=true,3000)});
window.addEventListener('keydown',e=>{if(detail.open||e.altKey||e.ctrlKey||e.metaKey||/INPUT|TEXTAREA|SELECT/.test(e.target.tagName)||!$('#work').getBoundingClientRect().height)return;const r=$('#work').getBoundingClientRect();if(r.bottom<0||r.top>innerHeight)return;if(e.key==='ArrowLeft'){e.preventDefault();select(active-1)}if(e.key==='ArrowRight'){e.preventDefault();select(active+1)}if(e.key==='Enter'&&(e.target===stage||e.target===document.body)){e.preventDefault();openDetail()}});
const backTop=$('#back-top');const footer=document.querySelector('footer');new IntersectionObserver(entries=>{backTop.classList.toggle('visible',entries[0].isIntersecting)},{rootMargin:'100px'}).observe(footer);
const sections=[...document.querySelectorAll('main>section[id]:not([hidden])')];new IntersectionObserver(entries=>{for(const entry of entries)if(entry.isIntersecting)document.querySelectorAll('nav a').forEach(a=>a.classList.toggle('current',a.hash==='#'+entry.target.id))},{rootMargin:'-15% 0px -55% 0px'}).observe($('#home'));sections.filter(s=>s.id!=='home').forEach(s=>new IntersectionObserver(entries=>{if(entries[0].isIntersecting)document.querySelectorAll('nav a').forEach(a=>a.classList.toggle('current',a.hash==='#'+s.id))},{rootMargin:'-15% 0px -55% 0px'}).observe(s));
update();
try{
const renderer=new THREE.WebGLRenderer({antialias:true,alpha:true,powerPreference:'high-performance'});renderer.setPixelRatio(Math.min(devicePixelRatio,2));renderer.setClearColor(0,0);renderer.outputColorSpace=THREE.SRGBColorSpace;renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=1.35;renderer.shadowMap.enabled=false;renderer.shadowMap.type=THREE.PCFSoftShadowMap;stage.prepend(renderer.domElement);
const scene=new THREE.Scene(),camera=new THREE.PerspectiveCamera(32,1,.1,100);camera.position.set(0,.25,13);camera.lookAt(0,0,0);
scene.add(new THREE.HemisphereLight(0xffeed8,0x74735b,2.8));const sun=new THREE.DirectionalLight(0xffd7a2,4);sun.position.set(-6,8,7);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);sun.shadow.camera.left=-9;sun.shadow.camera.right=9;sun.shadow.camera.top=5;sun.shadow.camera.bottom=-5;sun.shadow.normalBias=.025;sun.shadow.bias=-.0002;sun.shadow.radius=5;scene.add(sun);const fill=new THREE.DirectionalLight(0xd8e4ff,1.3);fill.position.set(6,3,5);scene.add(fill);
// A feathered warm contact shadow avoids the hard polygon shadow of the old model.
const shadowCanvas=document.createElement('canvas');shadowCanvas.width=256;shadowCanvas.height=256;const ctx=shadowCanvas.getContext('2d');const gradient=ctx.createRadialGradient(128,128,12,128,128,125);gradient.addColorStop(0,'rgba(130,94,81,.22)');gradient.addColorStop(.35,'rgba(130,94,81,.12)');gradient.addColorStop(.7,'rgba(130,94,81,.035)');gradient.addColorStop(1,'rgba(130,94,81,0)');ctx.fillStyle=gradient;ctx.fillRect(0,0,256,256);const shadowTexture=new THREE.CanvasTexture(shadowCanvas);
const shadows=[];const textureLoader=new THREE.TextureLoader();const loader=new GLTFLoader();const modelLoads=new Map();function loadModel(file){if(!modelLoads.has(file))modelLoads.set(file,loader.loadAsync(file));return modelLoads.get(file)}let sharedGeometry;
await Promise.all(projects.map(async(p,i)=>{const [gltf,art]=await Promise.all([loadModel('assets/'+p.file).then(v=>{window.radioIntro?.settle('model-'+i);return v},e=>{window.radioIntro?.settle('model-'+i,false);throw e}),textureLoader.loadAsync('assets/'+p.artwork).then(v=>{window.radioIntro?.settle('art-'+i);return v},e=>{window.radioIntro?.settle('art-'+i,false);throw e})]);art.colorSpace=THREE.SRGBColorSpace;art.anisotropy=Math.min(8,renderer.capabilities.getMaxAnisotropy());
// Project the full front artwork in model space; the original files and UVs stay intact.
art.offset.set(.049,.078);art.repeat.set(.903,.845);art.wrapS=art.wrapT=THREE.ClampToEdgeWrapping;
const faceMaterial=new THREE.MeshBasicMaterial({map:art,toneMapped:false,side:THREE.DoubleSide});const edgeMaterial=new THREE.MeshStandardMaterial({color:0xead9c1,roughness:1,metalness:0});
const root=gltf.scene;root.updateMatrixWorld(true);const group=new THREE.Group();root.traverse(obj=>{if(!obj.isMesh)return;const mesh=obj.clone();if(!sharedGeometry){sharedGeometry=obj.geometry.clone();sharedGeometry.applyMatrix4(obj.matrixWorld);const box=new THREE.Box3().setFromBufferAttribute(sharedGeometry.attributes.position),center=box.getCenter(new THREE.Vector3()),size=box.getSize(new THREE.Vector3());sharedGeometry.translate(-center.x,-center.y,-center.z);sharedGeometry.scale(2.85/size.x,2.85/size.x,2.85/size.x);sharedGeometry=sharedGeometry.toNonIndexed();const positions=sharedGeometry.attributes.position;const uv=new Float32Array(positions.count*2);for(let j=0;j<positions.count;j++){uv[j*2]=positions.getX(j)/2.85+.5;uv[j*2+1]=positions.getY(j)/(2.85*size.y/size.x)+.5}sharedGeometry.setAttribute('uv',new THREE.BufferAttribute(uv,2));sharedGeometry.clearGroups();const front=[],edge=[];const a=new THREE.Vector3(),b=new THREE.Vector3(),c=new THREE.Vector3();for(let j=0;j<positions.count;j+=3){a.fromBufferAttribute(positions,j);b.fromBufferAttribute(positions,j+1);c.fromBufferAttribute(positions,j+2);const normal=b.sub(a).cross(c.sub(a)).normalize();(Math.abs(normal.z)>.6?front:edge).push(j,j+1,j+2)}sharedGeometry.setIndex([...front,...edge]);sharedGeometry.addGroup(0,front.length,0);sharedGeometry.addGroup(front.length,edge.length,1)}mesh.geometry=sharedGeometry;mesh.material=[faceMaterial,edgeMaterial];mesh.position.set(0,0,0);mesh.quaternion.identity();mesh.scale.set(1,1,1);mesh.castShadow=false;mesh.receiveShadow=false;mesh.userData.index=i;group.add(mesh)});scene.add(group);models[i]=group;group.userData.index=i;group.position.set((i-1)*3,0,0);const shadow=new THREE.Mesh(new THREE.PlaneGeometry(4.5,2.4),new THREE.MeshBasicMaterial({map:shadowTexture,transparent:true,depthWrite:false,toneMapped:false,opacity:.8}));shadow.rotation.x=-Math.PI/2;shadow.position.set(group.position.x,-1.18,0);shadows[i]=shadow;scene.add(shadow)}));
sharedGeometry.computeBoundingBox();
const cassetteHalf=sharedGeometry.boundingBox.getSize(new THREE.Vector3()).multiplyScalar(.5);
$('#loading').hidden=true;
let archiveSpread=reduced?1:0,archiveCameraZ=13;
function resize(){const w=stage.clientWidth,h=stage.clientHeight;renderer.setSize(w,h);camera.aspect=w/h;camera.fov=w<650?36:32;camera.position.z=w<650?7.5:Math.max(6.1,15.5/(camera.aspect*2*Math.tan(THREE.MathUtils.degToRad(16))));archiveCameraZ=camera.position.z;camera.updateProjectionMatrix()}
new ResizeObserver(resize).observe(stage);resize();
const raycaster=new THREE.Raycaster(),pointer=new THREE.Vector2();function hit(e){const r=stage.getBoundingClientRect();pointer.set((e.clientX-r.left)/r.width*2-1,-(e.clientY-r.top)/r.height*2+1);raycaster.setFromCamera(pointer,camera);return raycaster.intersectObjects(models,true)[0]?.object.userData.index}
stage.addEventListener('pointerdown',e=>{if(e.target.closest('button'))return;down={x:e.clientX,y:e.clientY,id:e.pointerId};stage.setPointerCapture(e.pointerId)});
stage.addEventListener('pointermove',e=>{hover=hit(e)??-1;if(down)dragOffset=Math.max(-.9,Math.min(.9,(e.clientX-down.x)/260));stage.style.cursor=down?'var(--carrie-cursor-grip, grabbing)':hover>=0?'var(--carrie-cursor-hand, pointer)':'var(--carrie-cursor-arrow, grab)'});
stage.addEventListener('pointerup',e=>{if(!down)return;const dx=e.clientX-down.x,dy=e.clientY-down.y;down=null;dragOffset=0;if(Math.abs(dx)>45&&Math.abs(dx)>Math.abs(dy))select(active+(dx<0?1:-1));else if(Math.abs(dx)<10&&Math.abs(dy)<10){const i=hit(e);if(i!==undefined)i===active?openDetail():select(i)}});stage.addEventListener('pointercancel',()=>{down=null;dragOffset=0});stage.addEventListener('pointerleave',()=>hover=-1);
function animate(t){
 const dt=Math.min((t-last)/1000,.05);last=t;const k=reduced?1:1-Math.exp(-9*dt),mobile=stage.clientWidth<650;
 const motion=window.radioArchiveMotion,rect=stage.getBoundingClientRect(),header=document.querySelector('header')?.getBoundingClientRect().height||100;
 const target=reduced?1:down?archiveSpread:motion.progress(rect,innerHeight,header);
 archiveSpread+=(target-archiveSpread)*(reduced?1:1-Math.exp(-8*dt));
 if(Math.abs(target-archiveSpread)<.0005)archiveSpread=target;
 const foldedCamera=Math.max(archiveCameraZ,4.1/(2*Math.tan(THREE.MathUtils.degToRad(camera.fov/2))));
 const cameraTarget=foldedCamera+(archiveCameraZ-foldedCamera)*archiveSpread;
 camera.position.z+=(cameraTarget-camera.position.z)*k;
 models.forEach((m,i)=>{
  const half=Math.floor(projects.length/2),d=((i-active+projects.length+half)%projects.length)-half;
  const p=motion.pose(d,i===active,hover===i,dragOffset,mobile,archiveSpread);
  m.position.x+=(p.x-m.position.x)*k;m.position.y+=(p.y-m.position.y)*k;m.position.z+=(p.z-m.position.z)*k;
  m.rotation.y+=(p.ry-m.rotation.y)*k;m.rotation.z+=(p.tilt-m.rotation.z)*k;
  m.scale.lerp(new THREE.Vector3(p.scale,p.scale,p.scale),k);
  shadows[i].userData.floor=p.floor;
 });
 const actual=models.map((m,i)=>{const half=Math.floor(projects.length/2),d=((i-active+projects.length+half)%projects.length)-half;return {index:i,rank:Math.abs(d)*2+(d>0?1:0),x:m.position.x,y:m.position.y,z:m.position.z,ry:m.rotation.y,tilt:m.rotation.z,scale:m.scale.x}});
 motion.separate(actual,[cassetteHalf.x,cassetteHalf.y,cassetteHalf.z]);
 actual.forEach(p=>{const m=models[p.index],shadow=shadows[p.index];m.position.z=p.z;shadow.position.set(m.position.x,shadow.userData.floor,m.position.z);shadow.scale.setScalar(m.scale.x)});
 renderer.render(scene,camera);requestAnimationFrame(animate)
}requestAnimationFrame(animate);
window.__archive={get active(){return active},get models(){return models.length},renderer,scene,camera,select};
}catch(e){window.radioIntro?.archiveFailed();console.error(e);$('#loading').textContent=t('3D could not load. Open through the local server; project controls remain available.','3D 加载失败。请通过本地服务器打开；仍可使用下方按钮浏览项目。')}
