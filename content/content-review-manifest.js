(function installContentReviewManifest(root, factory) {
  const api = factory();
  root.BrainBiteContentReviewManifest = api;
  if (typeof module === "object" && module.exports) module.exports = api;
})(typeof globalThis === "object" ? globalThis : this, function createContentReviewManifest() {
  "use strict";

  const rows = [
  [
    "registry-mission:1",
    "registry-mission",
    {
      "file": "content/experience-registry.js",
      "export": "missions",
      "path": "$.missions[0]",
      "sourceId": "1"
    },
    {
      "authority": "experience-registry.js",
      "declaration": "canonical missions export",
      "exactSource": "missions[0]"
    },
    "7df0b4734d4191abe6ef85e655eba76d30060661b0f80081739b94f160f1f1fd",
    [
      "experience-registry.validateRegistry",
      "mission-shape-and-answer-partition"
    ],
    null,
    [],
    "internal-review"
  ],
  [
    "registry-mission:2",
    "registry-mission",
    {
      "file": "content/experience-registry.js",
      "export": "missions",
      "path": "$.missions[1]",
      "sourceId": "2"
    },
    {
      "authority": "experience-registry.js",
      "declaration": "canonical missions export",
      "exactSource": "missions[1]"
    },
    "ef1272e0b8384761610f6ca99b15c4437a3461614fea2218f7c7de8aeb4d6bca",
    [
      "experience-registry.validateRegistry",
      "mission-shape-and-answer-partition"
    ],
    null,
    [],
    "internal-review"
  ],
  [
    "registry-mission:3",
    "registry-mission",
    {
      "file": "content/experience-registry.js",
      "export": "missions",
      "path": "$.missions[2]",
      "sourceId": "3"
    },
    {
      "authority": "experience-registry.js",
      "declaration": "canonical missions export",
      "exactSource": "missions[2]"
    },
    "52f608c54a6f53a6dbef53c6b7ac0918d5cfde4cb7607372037130dce690312f",
    [
      "experience-registry.validateRegistry",
      "mission-shape-and-answer-partition"
    ],
    null,
    [],
    "internal-review"
  ],
  [
    "registry-mission:4",
    "registry-mission",
    {
      "file": "content/experience-registry.js",
      "export": "missions",
      "path": "$.missions[3]",
      "sourceId": "4"
    },
    {
      "authority": "experience-registry.js",
      "declaration": "canonical missions export",
      "exactSource": "missions[3]"
    },
    "d0908d9aa12ce596d21644809cf89b172a019daca66f0b62ed26efd385c251df",
    [
      "experience-registry.validateRegistry",
      "mission-shape-and-answer-partition"
    ],
    null,
    [],
    "internal-review"
  ],
  [
    "registry-mission:5",
    "registry-mission",
    {
      "file": "content/experience-registry.js",
      "export": "missions",
      "path": "$.missions[4]",
      "sourceId": "5"
    },
    {
      "authority": "experience-registry.js",
      "declaration": "canonical missions export",
      "exactSource": "missions[4]"
    },
    "b3e3c339517ba2159d98128cbc32cacac4f7276a635d09cf86f2cdb4d95886c0",
    [
      "experience-registry.validateRegistry",
      "mission-shape-and-answer-partition"
    ],
    null,
    [],
    "internal-review"
  ],
  [
    "registry-mission:6",
    "registry-mission",
    {
      "file": "content/experience-registry.js",
      "export": "missions",
      "path": "$.missions[5]",
      "sourceId": "6"
    },
    {
      "authority": "experience-registry.js",
      "declaration": "canonical missions export",
      "exactSource": "missions[5]"
    },
    "e80a2b009499ee5cc8d894d6ad341dbffed6540c6c9f7f74cc499d56e7e79a07",
    [
      "experience-registry.validateRegistry",
      "mission-shape-and-answer-partition"
    ],
    null,
    [],
    "internal-review"
  ],
  [
    "registry-mission:7",
    "registry-mission",
    {
      "file": "content/experience-registry.js",
      "export": "missions",
      "path": "$.missions[6]",
      "sourceId": "7"
    },
    {
      "authority": "experience-registry.js",
      "declaration": "canonical missions export",
      "exactSource": "missions[6]"
    },
    "a976009df06e500245f3410fc70501bb6d3b6645af7ebca35c0f975e2b984e1f",
    [
      "experience-registry.validateRegistry",
      "mission-shape-and-answer-partition"
    ],
    null,
    [],
    "internal-review"
  ],
  [
    "registry-mission:8",
    "registry-mission",
    {
      "file": "content/experience-registry.js",
      "export": "missions",
      "path": "$.missions[7]",
      "sourceId": "8"
    },
    {
      "authority": "experience-registry.js",
      "declaration": "canonical missions export",
      "exactSource": "missions[7]"
    },
    "d12efa1fc345b2b816b72d6047a69f6c15bf90b83a35736f407cd75297001fab",
    [
      "experience-registry.validateRegistry",
      "mission-shape-and-answer-partition"
    ],
    null,
    [],
    "internal-review"
  ],
  [
    "registry-mission:9",
    "registry-mission",
    {
      "file": "content/experience-registry.js",
      "export": "missions",
      "path": "$.missions[8]",
      "sourceId": "9"
    },
    {
      "authority": "experience-registry.js",
      "declaration": "canonical missions export",
      "exactSource": "missions[8]"
    },
    "a7148f3ab97bd784d1241ff2892cbde0c674735f0e3036fa6088ea32fed27648",
    [
      "experience-registry.validateRegistry",
      "mission-shape-and-answer-partition"
    ],
    null,
    [],
    "internal-review"
  ],
  [
    "registry-mission:10",
    "registry-mission",
    {
      "file": "content/experience-registry.js",
      "export": "missions",
      "path": "$.missions[9]",
      "sourceId": "10"
    },
    {
      "authority": "experience-registry.js",
      "declaration": "canonical missions export",
      "exactSource": "missions[9]"
    },
    "179078295c2cb6c6bb9591e34a0d060613b7458852f3022917f0cfb0fd825913",
    [
      "experience-registry.validateRegistry",
      "mission-shape-and-answer-partition"
    ],
    null,
    [],
    "internal-review"
  ],
  [
    "registry-mission:11",
    "registry-mission",
    {
      "file": "content/experience-registry.js",
      "export": "missions",
      "path": "$.missions[10]",
      "sourceId": "11"
    },
    {
      "authority": "experience-registry.js",
      "declaration": "canonical missions export",
      "exactSource": "missions[10]"
    },
    "a202fb924afb466b1b6667654d2ab772bc06fb9491d5b3dcc611f573fc4c33d2",
    [
      "experience-registry.validateRegistry",
      "mission-shape-and-answer-partition"
    ],
    null,
    [],
    "internal-review"
  ],
  [
    "registry-mission:12",
    "registry-mission",
    {
      "file": "content/experience-registry.js",
      "export": "missions",
      "path": "$.missions[11]",
      "sourceId": "12"
    },
    {
      "authority": "experience-registry.js",
      "declaration": "canonical missions export",
      "exactSource": "missions[11]"
    },
    "00e4af4bf8cae6543b288fcb34f03c518b5ed9c4bfab2f50e8a8dcc5ff2d8021",
    [
      "experience-registry.validateRegistry",
      "mission-shape-and-answer-partition"
    ],
    null,
    [],
    "internal-review"
  ],
  [
    "registry-mission:13",
    "registry-mission",
    {
      "file": "content/experience-registry.js",
      "export": "missions",
      "path": "$.missions[12]",
      "sourceId": "13"
    },
    {
      "authority": "experience-registry.js",
      "declaration": "canonical missions export",
      "exactSource": "missions[12]"
    },
    "c145f21854a0fffb34e459d699787666ba65c28ef87667d4527b5baa18f212d7",
    [
      "experience-registry.validateRegistry",
      "mission-shape-and-answer-partition"
    ],
    null,
    [],
    "internal-review"
  ],
  [
    "registry-mission:14",
    "registry-mission",
    {
      "file": "content/experience-registry.js",
      "export": "missions",
      "path": "$.missions[13]",
      "sourceId": "14"
    },
    {
      "authority": "experience-registry.js",
      "declaration": "canonical missions export",
      "exactSource": "missions[13]"
    },
    "4de0f8325904a7f023efca65fe736bf488d1f9ee5d17ef5c8e7a875e00d79579",
    [
      "experience-registry.validateRegistry",
      "mission-shape-and-answer-partition"
    ],
    null,
    [],
    "internal-review"
  ],
  [
    "registry-mission:15",
    "registry-mission",
    {
      "file": "content/experience-registry.js",
      "export": "missions",
      "path": "$.missions[14]",
      "sourceId": "15"
    },
    {
      "authority": "experience-registry.js",
      "declaration": "canonical missions export",
      "exactSource": "missions[14]"
    },
    "9de11fa60f12bc3520b5decea169c10e20e29893e5c18a9233f58b10025a4680",
    [
      "experience-registry.validateRegistry",
      "mission-shape-and-answer-partition"
    ],
    null,
    [],
    "internal-review"
  ],
  [
    "registry-mission:16",
    "registry-mission",
    {
      "file": "content/experience-registry.js",
      "export": "missions",
      "path": "$.missions[15]",
      "sourceId": "16"
    },
    {
      "authority": "experience-registry.js",
      "declaration": "canonical missions export",
      "exactSource": "missions[15]"
    },
    "ffb1c7744b597d454ccbaf3c53f27335f61d25697e46df1c89de4b637804cda9",
    [
      "experience-registry.validateRegistry",
      "mission-shape-and-answer-partition"
    ],
    null,
    [],
    "internal-review"
  ],
  [
    "registry-mission:17",
    "registry-mission",
    {
      "file": "content/experience-registry.js",
      "export": "missions",
      "path": "$.missions[16]",
      "sourceId": "17"
    },
    {
      "authority": "experience-registry.js",
      "declaration": "canonical missions export",
      "exactSource": "missions[16]"
    },
    "2c09a8f54481d44db1b10f44802f0488e3d036b22a28a7602fecd0c6a7edcc57",
    [
      "experience-registry.validateRegistry",
      "mission-shape-and-answer-partition"
    ],
    null,
    [],
    "internal-review"
  ],
  [
    "registry-mission:18",
    "registry-mission",
    {
      "file": "content/experience-registry.js",
      "export": "missions",
      "path": "$.missions[17]",
      "sourceId": "18"
    },
    {
      "authority": "experience-registry.js",
      "declaration": "canonical missions export",
      "exactSource": "missions[17]"
    },
    "ab90fcbd480f01cc07360eb4ebbadabde7d3be6754ae40e36173e631d9bcb5ab",
    [
      "experience-registry.validateRegistry",
      "mission-shape-and-answer-partition"
    ],
    null,
    [],
    "internal-review"
  ],
  [
    "registry-mission:19",
    "registry-mission",
    {
      "file": "content/experience-registry.js",
      "export": "missions",
      "path": "$.missions[18]",
      "sourceId": "19"
    },
    {
      "authority": "experience-registry.js",
      "declaration": "canonical missions export",
      "exactSource": "missions[18]"
    },
    "eb55321ed487e949f5e815d942d32e082ff6257b382a63242865ebb600b042d1",
    [
      "experience-registry.validateRegistry",
      "mission-shape-and-answer-partition"
    ],
    null,
    [],
    "internal-review"
  ],
  [
    "registry-mission:20",
    "registry-mission",
    {
      "file": "content/experience-registry.js",
      "export": "missions",
      "path": "$.missions[19]",
      "sourceId": "20"
    },
    {
      "authority": "experience-registry.js",
      "declaration": "canonical missions export",
      "exactSource": "missions[19]"
    },
    "6bdcd415105f5f7dc934254d08625c99751a2b537cda3fb247e85aa39e5a1619",
    [
      "experience-registry.validateRegistry",
      "mission-shape-and-answer-partition"
    ],
    null,
    [],
    "internal-review"
  ],
  [
    "registry-mission:21",
    "registry-mission",
    {
      "file": "content/experience-registry.js",
      "export": "missions",
      "path": "$.missions[20]",
      "sourceId": "21"
    },
    {
      "authority": "experience-registry.js",
      "declaration": "canonical missions export",
      "exactSource": "missions[20]"
    },
    "c227fc0f5eeb8e3248f729b00bc87b0b5fb75cbf9c70607560f23a5b4e47a145",
    [
      "experience-registry.validateRegistry",
      "mission-shape-and-answer-partition"
    ],
    null,
    [],
    "internal-review"
  ],
  [
    "registry-mission:22",
    "registry-mission",
    {
      "file": "content/experience-registry.js",
      "export": "missions",
      "path": "$.missions[21]",
      "sourceId": "22"
    },
    {
      "authority": "experience-registry.js",
      "declaration": "canonical missions export",
      "exactSource": "missions[21]"
    },
    "71eeecbe1b3666326f68138e0a441873768da8cf7e4abcb92e27d45ab1315efe",
    [
      "experience-registry.validateRegistry",
      "mission-shape-and-answer-partition"
    ],
    null,
    [],
    "internal-review"
  ],
  [
    "registry-mission:23",
    "registry-mission",
    {
      "file": "content/experience-registry.js",
      "export": "missions",
      "path": "$.missions[22]",
      "sourceId": "23"
    },
    {
      "authority": "experience-registry.js",
      "declaration": "canonical missions export",
      "exactSource": "missions[22]"
    },
    "9cd9317dd49140bb99bc651b4e2d00a6e62dc4597e47b6be2d16c347db610c8f",
    [
      "experience-registry.validateRegistry",
      "mission-shape-and-answer-partition"
    ],
    null,
    [],
    "internal-review"
  ],
  [
    "registry-mission:24",
    "registry-mission",
    {
      "file": "content/experience-registry.js",
      "export": "missions",
      "path": "$.missions[23]",
      "sourceId": "24"
    },
    {
      "authority": "experience-registry.js",
      "declaration": "canonical missions export",
      "exactSource": "missions[23]"
    },
    "f689c7ef69a6d3ec1d79639237d52c37d2c9fd5b959e81fe7ed3fe9bf5573115",
    [
      "experience-registry.validateRegistry",
      "mission-shape-and-answer-partition"
    ],
    null,
    [],
    "internal-review"
  ],
  [
    "registry-mission:25",
    "registry-mission",
    {
      "file": "content/experience-registry.js",
      "export": "missions",
      "path": "$.missions[24]",
      "sourceId": "25"
    },
    {
      "authority": "experience-registry.js",
      "declaration": "canonical missions export",
      "exactSource": "missions[24]"
    },
    "2caa507502498c754fb00ad90edca67e27a57a115157fe630ef673c6e3abbe64",
    [
      "experience-registry.validateRegistry",
      "mission-shape-and-answer-partition"
    ],
    null,
    [],
    "internal-review"
  ],
  [
    "registry-mission:26",
    "registry-mission",
    {
      "file": "content/experience-registry.js",
      "export": "missions",
      "path": "$.missions[25]",
      "sourceId": "26"
    },
    {
      "authority": "experience-registry.js",
      "declaration": "canonical missions export",
      "exactSource": "missions[25]"
    },
    "d2afa37cfb714e18d5cd289221b69aac4d53b2229bb31b14e92537eb6a32d42b",
    [
      "experience-registry.validateRegistry",
      "mission-shape-and-answer-partition"
    ],
    null,
    [],
    "internal-review"
  ],
  [
    "registry-mission:27",
    "registry-mission",
    {
      "file": "content/experience-registry.js",
      "export": "missions",
      "path": "$.missions[26]",
      "sourceId": "27"
    },
    {
      "authority": "experience-registry.js",
      "declaration": "canonical missions export",
      "exactSource": "missions[26]"
    },
    "4ee1d5fd9c0839f3634a645dffa317d4691a5ba057d6ca91c09064290a4a9a00",
    [
      "experience-registry.validateRegistry",
      "mission-shape-and-answer-partition"
    ],
    null,
    [],
    "internal-review"
  ],
  [
    "registry-mission:28",
    "registry-mission",
    {
      "file": "content/experience-registry.js",
      "export": "missions",
      "path": "$.missions[27]",
      "sourceId": "28"
    },
    {
      "authority": "experience-registry.js",
      "declaration": "canonical missions export",
      "exactSource": "missions[27]"
    },
    "514ab2000237db61a34d1658c35b99376b06768346bea12fc5ab65d705078e96",
    [
      "experience-registry.validateRegistry",
      "mission-shape-and-answer-partition"
    ],
    null,
    [],
    "internal-review"
  ],
  [
    "registry-mission:29",
    "registry-mission",
    {
      "file": "content/experience-registry.js",
      "export": "missions",
      "path": "$.missions[28]",
      "sourceId": "29"
    },
    {
      "authority": "experience-registry.js",
      "declaration": "canonical missions export",
      "exactSource": "missions[28]"
    },
    "431e1c39f66d41c147ed05724c2a6f18620d1dbb96406930536ff40cec5648d3",
    [
      "experience-registry.validateRegistry",
      "mission-shape-and-answer-partition"
    ],
    null,
    [],
    "internal-review"
  ],
  [
    "registry-mission:30",
    "registry-mission",
    {
      "file": "content/experience-registry.js",
      "export": "missions",
      "path": "$.missions[29]",
      "sourceId": "30"
    },
    {
      "authority": "experience-registry.js",
      "declaration": "canonical missions export",
      "exactSource": "missions[29]"
    },
    "fe5a587e114a73c6f8506c2797f35011be03a1450010d28f00ddec953487898f",
    [
      "experience-registry.validateRegistry",
      "mission-shape-and-answer-partition"
    ],
    null,
    [],
    "internal-review"
  ],
  [
    "generated-template:math-k-counting",
    "generated-template",
    {
      "file": "brainbite-core.mjs",
      "export": "CURRICULUM_ITEM_TEMPLATES",
      "path": "$.CURRICULUM_ITEM_TEMPLATES[\"math-k-counting\"]",
      "sourceId": "math-k-counting"
    },
    {
      "authority": "brainbite-core.mjs",
      "declaration": "canonical generated curriculum template",
      "exactSource": "CURRICULUM_ITEM_TEMPLATES[\"math-k-counting\"]"
    },
    "b9eca70aa24d564475d568bec1954dae389d6901995d294a7c0e93917d37b49c",
    [
      "brainbite-core.validateGeneratedChallenge",
      "brainbite-core.verifyCurriculumAnswer",
      "template-semantic-verification"
    ],
    {
      "version": "2.0",
      "skillId": "math-k-counting",
      "subject": "math",
      "grade": "K",
      "domain": "number-sense"
    },
    [],
    "internal-review"
  ],
  [
    "generated-template:math-1-addition",
    "generated-template",
    {
      "file": "brainbite-core.mjs",
      "export": "CURRICULUM_ITEM_TEMPLATES",
      "path": "$.CURRICULUM_ITEM_TEMPLATES[\"math-1-addition\"]",
      "sourceId": "math-1-addition"
    },
    {
      "authority": "brainbite-core.mjs",
      "declaration": "canonical generated curriculum template",
      "exactSource": "CURRICULUM_ITEM_TEMPLATES[\"math-1-addition\"]"
    },
    "73b038a358be831272be449cb4bbb5f71fa19f3de801043f8833a7d174aab333",
    [
      "brainbite-core.validateGeneratedChallenge",
      "brainbite-core.verifyCurriculumAnswer",
      "template-semantic-verification"
    ],
    {
      "version": "2.0",
      "skillId": "math-1-addition",
      "subject": "math",
      "grade": "1",
      "domain": "operations"
    },
    [],
    "internal-review"
  ],
  [
    "generated-template:math-2-place-value",
    "generated-template",
    {
      "file": "brainbite-core.mjs",
      "export": "CURRICULUM_ITEM_TEMPLATES",
      "path": "$.CURRICULUM_ITEM_TEMPLATES[\"math-2-place-value\"]",
      "sourceId": "math-2-place-value"
    },
    {
      "authority": "brainbite-core.mjs",
      "declaration": "canonical generated curriculum template",
      "exactSource": "CURRICULUM_ITEM_TEMPLATES[\"math-2-place-value\"]"
    },
    "976dd70b99ad8b2c3c9046b430a85d9ccbe73a4fbf1d57b6856ffb5dff6c72d2",
    [
      "brainbite-core.validateGeneratedChallenge",
      "brainbite-core.verifyCurriculumAnswer",
      "template-semantic-verification"
    ],
    {
      "version": "2.0",
      "skillId": "math-2-place-value",
      "subject": "math",
      "grade": "2",
      "domain": "number-sense"
    },
    [],
    "internal-review"
  ],
  [
    "generated-template:math-3-multiplication",
    "generated-template",
    {
      "file": "brainbite-core.mjs",
      "export": "CURRICULUM_ITEM_TEMPLATES",
      "path": "$.CURRICULUM_ITEM_TEMPLATES[\"math-3-multiplication\"]",
      "sourceId": "math-3-multiplication"
    },
    {
      "authority": "brainbite-core.mjs",
      "declaration": "canonical generated curriculum template",
      "exactSource": "CURRICULUM_ITEM_TEMPLATES[\"math-3-multiplication\"]"
    },
    "1e47a2952eb6fa41fdb81696d5027217c34d53db801f9e729a12f70579c56b2a",
    [
      "brainbite-core.validateGeneratedChallenge",
      "brainbite-core.verifyCurriculumAnswer",
      "template-semantic-verification"
    ],
    {
      "version": "2.0",
      "skillId": "math-3-multiplication",
      "subject": "math",
      "grade": "3",
      "domain": "operations"
    },
    [],
    "internal-review"
  ],
  [
    "generated-template:math-4-fractions",
    "generated-template",
    {
      "file": "brainbite-core.mjs",
      "export": "CURRICULUM_ITEM_TEMPLATES",
      "path": "$.CURRICULUM_ITEM_TEMPLATES[\"math-4-fractions\"]",
      "sourceId": "math-4-fractions"
    },
    {
      "authority": "brainbite-core.mjs",
      "declaration": "canonical generated curriculum template",
      "exactSource": "CURRICULUM_ITEM_TEMPLATES[\"math-4-fractions\"]"
    },
    "81f2bfc9ed917e7a5848a5d30f4f83c2b6009f5a2fe08c9b1078bffafa335cff",
    [
      "brainbite-core.validateGeneratedChallenge",
      "brainbite-core.verifyCurriculumAnswer",
      "template-semantic-verification"
    ],
    {
      "version": "2.0",
      "skillId": "math-4-fractions",
      "subject": "math",
      "grade": "4",
      "domain": "fractions"
    },
    [],
    "internal-review"
  ],
  [
    "generated-template:math-5-decimals",
    "generated-template",
    {
      "file": "brainbite-core.mjs",
      "export": "CURRICULUM_ITEM_TEMPLATES",
      "path": "$.CURRICULUM_ITEM_TEMPLATES[\"math-5-decimals\"]",
      "sourceId": "math-5-decimals"
    },
    {
      "authority": "brainbite-core.mjs",
      "declaration": "canonical generated curriculum template",
      "exactSource": "CURRICULUM_ITEM_TEMPLATES[\"math-5-decimals\"]"
    },
    "03e4e958f2a8b57877182cdbd0fb4f2110318f61bf0b0a15e97a2d8adac244f0",
    [
      "brainbite-core.validateGeneratedChallenge",
      "brainbite-core.verifyCurriculumAnswer",
      "template-semantic-verification"
    ],
    {
      "version": "2.0",
      "skillId": "math-5-decimals",
      "subject": "math",
      "grade": "5",
      "domain": "decimals"
    },
    [],
    "internal-review"
  ],
  [
    "generated-template:math-6-ratios",
    "generated-template",
    {
      "file": "brainbite-core.mjs",
      "export": "CURRICULUM_ITEM_TEMPLATES",
      "path": "$.CURRICULUM_ITEM_TEMPLATES[\"math-6-ratios\"]",
      "sourceId": "math-6-ratios"
    },
    {
      "authority": "brainbite-core.mjs",
      "declaration": "canonical generated curriculum template",
      "exactSource": "CURRICULUM_ITEM_TEMPLATES[\"math-6-ratios\"]"
    },
    "7009a1a5489bc19190fe9d21d303f06d3121b6ddac8a9c859d9b60fda8d3762c",
    [
      "brainbite-core.validateGeneratedChallenge",
      "brainbite-core.verifyCurriculumAnswer",
      "template-semantic-verification"
    ],
    {
      "version": "2.0",
      "skillId": "math-6-ratios",
      "subject": "math",
      "grade": "6",
      "domain": "ratios"
    },
    [],
    "internal-review"
  ],
  [
    "generated-template:reading-k-phonological",
    "generated-template",
    {
      "file": "brainbite-core.mjs",
      "export": "CURRICULUM_ITEM_TEMPLATES",
      "path": "$.CURRICULUM_ITEM_TEMPLATES[\"reading-k-phonological\"]",
      "sourceId": "reading-k-phonological"
    },
    {
      "authority": "brainbite-core.mjs",
      "declaration": "canonical generated curriculum template",
      "exactSource": "CURRICULUM_ITEM_TEMPLATES[\"reading-k-phonological\"]"
    },
    "4170f01dcd44a288e64d2fc5de763aebd1de19445ed3f1beedf5e53f4dede831",
    [
      "brainbite-core.validateGeneratedChallenge",
      "brainbite-core.verifyCurriculumAnswer",
      "template-semantic-verification"
    ],
    {
      "version": "2.0",
      "skillId": "reading-k-phonological",
      "subject": "reading",
      "grade": "K",
      "domain": "phonological-awareness"
    },
    [],
    "internal-review"
  ],
  [
    "generated-template:reading-1-decoding",
    "generated-template",
    {
      "file": "brainbite-core.mjs",
      "export": "CURRICULUM_ITEM_TEMPLATES",
      "path": "$.CURRICULUM_ITEM_TEMPLATES[\"reading-1-decoding\"]",
      "sourceId": "reading-1-decoding"
    },
    {
      "authority": "brainbite-core.mjs",
      "declaration": "canonical generated curriculum template",
      "exactSource": "CURRICULUM_ITEM_TEMPLATES[\"reading-1-decoding\"]"
    },
    "810835255200e8c57e0d8cdc4a8d0956296ddba97ab174f6acdac0c7e9730a4f",
    [
      "brainbite-core.validateGeneratedChallenge",
      "brainbite-core.verifyCurriculumAnswer",
      "template-semantic-verification"
    ],
    {
      "version": "2.0",
      "skillId": "reading-1-decoding",
      "subject": "reading",
      "grade": "1",
      "domain": "decoding"
    },
    [],
    "internal-review"
  ],
  [
    "generated-template:reading-2-fluency",
    "generated-template",
    {
      "file": "brainbite-core.mjs",
      "export": "CURRICULUM_ITEM_TEMPLATES",
      "path": "$.CURRICULUM_ITEM_TEMPLATES[\"reading-2-fluency\"]",
      "sourceId": "reading-2-fluency"
    },
    {
      "authority": "brainbite-core.mjs",
      "declaration": "canonical generated curriculum template",
      "exactSource": "CURRICULUM_ITEM_TEMPLATES[\"reading-2-fluency\"]"
    },
    "e3d15136127c621e6caf79f0d7fd1fe86720e186600870a2c4484ec8f152dc29",
    [
      "brainbite-core.validateGeneratedChallenge",
      "brainbite-core.verifyCurriculumAnswer",
      "template-semantic-verification"
    ],
    {
      "version": "2.0",
      "skillId": "reading-2-fluency",
      "subject": "reading",
      "grade": "2",
      "domain": "fluency"
    },
    [],
    "internal-review"
  ],
  [
    "generated-template:reading-3-main-idea",
    "generated-template",
    {
      "file": "brainbite-core.mjs",
      "export": "CURRICULUM_ITEM_TEMPLATES",
      "path": "$.CURRICULUM_ITEM_TEMPLATES[\"reading-3-main-idea\"]",
      "sourceId": "reading-3-main-idea"
    },
    {
      "authority": "brainbite-core.mjs",
      "declaration": "canonical generated curriculum template",
      "exactSource": "CURRICULUM_ITEM_TEMPLATES[\"reading-3-main-idea\"]"
    },
    "605e3b826bd77a8a0441742b21803596f0e397359d09130e1bf4a9a017f16e8c",
    [
      "brainbite-core.validateGeneratedChallenge",
      "brainbite-core.verifyCurriculumAnswer",
      "template-semantic-verification"
    ],
    {
      "version": "2.0",
      "skillId": "reading-3-main-idea",
      "subject": "reading",
      "grade": "3",
      "domain": "comprehension"
    },
    [],
    "internal-review"
  ],
  [
    "generated-template:reading-4-inference",
    "generated-template",
    {
      "file": "brainbite-core.mjs",
      "export": "CURRICULUM_ITEM_TEMPLATES",
      "path": "$.CURRICULUM_ITEM_TEMPLATES[\"reading-4-inference\"]",
      "sourceId": "reading-4-inference"
    },
    {
      "authority": "brainbite-core.mjs",
      "declaration": "canonical generated curriculum template",
      "exactSource": "CURRICULUM_ITEM_TEMPLATES[\"reading-4-inference\"]"
    },
    "f058e049c0643699faf528b8431b9a37f4f0ca50d8b50d4e2a98dd0f66d23967",
    [
      "brainbite-core.validateGeneratedChallenge",
      "brainbite-core.verifyCurriculumAnswer",
      "template-semantic-verification"
    ],
    {
      "version": "2.0",
      "skillId": "reading-4-inference",
      "subject": "reading",
      "grade": "4",
      "domain": "comprehension"
    },
    [],
    "internal-review"
  ],
  [
    "generated-template:reading-5-evidence",
    "generated-template",
    {
      "file": "brainbite-core.mjs",
      "export": "CURRICULUM_ITEM_TEMPLATES",
      "path": "$.CURRICULUM_ITEM_TEMPLATES[\"reading-5-evidence\"]",
      "sourceId": "reading-5-evidence"
    },
    {
      "authority": "brainbite-core.mjs",
      "declaration": "canonical generated curriculum template",
      "exactSource": "CURRICULUM_ITEM_TEMPLATES[\"reading-5-evidence\"]"
    },
    "d9f01aacc087254fe277ab6bfd3410e95c86f2d493b9b45ce8c2f0efc9cbd634",
    [
      "brainbite-core.validateGeneratedChallenge",
      "brainbite-core.verifyCurriculumAnswer",
      "template-semantic-verification"
    ],
    {
      "version": "2.0",
      "skillId": "reading-5-evidence",
      "subject": "reading",
      "grade": "5",
      "domain": "text-evidence"
    },
    [],
    "internal-review"
  ],
  [
    "generated-template:reading-6-argument",
    "generated-template",
    {
      "file": "brainbite-core.mjs",
      "export": "CURRICULUM_ITEM_TEMPLATES",
      "path": "$.CURRICULUM_ITEM_TEMPLATES[\"reading-6-argument\"]",
      "sourceId": "reading-6-argument"
    },
    {
      "authority": "brainbite-core.mjs",
      "declaration": "canonical generated curriculum template",
      "exactSource": "CURRICULUM_ITEM_TEMPLATES[\"reading-6-argument\"]"
    },
    "c7228c64dedf7062b741faa5d6ee21eb3b9a2c1a78903f377c7f26ea64e70bef",
    [
      "brainbite-core.validateGeneratedChallenge",
      "brainbite-core.verifyCurriculumAnswer",
      "template-semantic-verification"
    ],
    {
      "version": "2.0",
      "skillId": "reading-6-argument",
      "subject": "reading",
      "grade": "6",
      "domain": "argument"
    },
    [],
    "internal-review"
  ],
  [
    "generated-template:spelling-k-sight",
    "generated-template",
    {
      "file": "brainbite-core.mjs",
      "export": "CURRICULUM_ITEM_TEMPLATES",
      "path": "$.CURRICULUM_ITEM_TEMPLATES[\"spelling-k-sight\"]",
      "sourceId": "spelling-k-sight"
    },
    {
      "authority": "brainbite-core.mjs",
      "declaration": "canonical generated curriculum template",
      "exactSource": "CURRICULUM_ITEM_TEMPLATES[\"spelling-k-sight\"]"
    },
    "9a6f2c05473b95957b5cf3edbdaf5122a05a8dfc28193fdd073f643485a89de6",
    [
      "brainbite-core.validateGeneratedChallenge",
      "brainbite-core.verifyCurriculumAnswer",
      "template-semantic-verification"
    ],
    {
      "version": "2.0",
      "skillId": "spelling-k-sight",
      "subject": "spelling",
      "grade": "K",
      "domain": "high-frequency"
    },
    [],
    "internal-review"
  ],
  [
    "generated-template:spelling-1-cvc",
    "generated-template",
    {
      "file": "brainbite-core.mjs",
      "export": "CURRICULUM_ITEM_TEMPLATES",
      "path": "$.CURRICULUM_ITEM_TEMPLATES[\"spelling-1-cvc\"]",
      "sourceId": "spelling-1-cvc"
    },
    {
      "authority": "brainbite-core.mjs",
      "declaration": "canonical generated curriculum template",
      "exactSource": "CURRICULUM_ITEM_TEMPLATES[\"spelling-1-cvc\"]"
    },
    "076d121255f6979ea6115c33b18f796090e0976f491c0969a0c928d55d494700",
    [
      "brainbite-core.validateGeneratedChallenge",
      "brainbite-core.verifyCurriculumAnswer",
      "template-semantic-verification"
    ],
    {
      "version": "2.0",
      "skillId": "spelling-1-cvc",
      "subject": "spelling",
      "grade": "1",
      "domain": "phonics"
    },
    [],
    "internal-review"
  ],
  [
    "generated-template:spelling-2-digraphs",
    "generated-template",
    {
      "file": "brainbite-core.mjs",
      "export": "CURRICULUM_ITEM_TEMPLATES",
      "path": "$.CURRICULUM_ITEM_TEMPLATES[\"spelling-2-digraphs\"]",
      "sourceId": "spelling-2-digraphs"
    },
    {
      "authority": "brainbite-core.mjs",
      "declaration": "canonical generated curriculum template",
      "exactSource": "CURRICULUM_ITEM_TEMPLATES[\"spelling-2-digraphs\"]"
    },
    "c565f438d26ae3336dd975dd61e4168b497c07973c241429ddec188dcd76f386",
    [
      "brainbite-core.validateGeneratedChallenge",
      "brainbite-core.verifyCurriculumAnswer",
      "template-semantic-verification"
    ],
    {
      "version": "2.0",
      "skillId": "spelling-2-digraphs",
      "subject": "spelling",
      "grade": "2",
      "domain": "phonics"
    },
    [],
    "internal-review"
  ],
  [
    "generated-template:spelling-3-prefixes",
    "generated-template",
    {
      "file": "brainbite-core.mjs",
      "export": "CURRICULUM_ITEM_TEMPLATES",
      "path": "$.CURRICULUM_ITEM_TEMPLATES[\"spelling-3-prefixes\"]",
      "sourceId": "spelling-3-prefixes"
    },
    {
      "authority": "brainbite-core.mjs",
      "declaration": "canonical generated curriculum template",
      "exactSource": "CURRICULUM_ITEM_TEMPLATES[\"spelling-3-prefixes\"]"
    },
    "4f072523dd4a352ea99b5f5e40a752680458127e35046f4393c7cd864b3130f2",
    [
      "brainbite-core.validateGeneratedChallenge",
      "brainbite-core.verifyCurriculumAnswer",
      "template-semantic-verification"
    ],
    {
      "version": "2.0",
      "skillId": "spelling-3-prefixes",
      "subject": "spelling",
      "grade": "3",
      "domain": "morphology"
    },
    [],
    "internal-review"
  ],
  [
    "generated-template:spelling-4-suffixes",
    "generated-template",
    {
      "file": "brainbite-core.mjs",
      "export": "CURRICULUM_ITEM_TEMPLATES",
      "path": "$.CURRICULUM_ITEM_TEMPLATES[\"spelling-4-suffixes\"]",
      "sourceId": "spelling-4-suffixes"
    },
    {
      "authority": "brainbite-core.mjs",
      "declaration": "canonical generated curriculum template",
      "exactSource": "CURRICULUM_ITEM_TEMPLATES[\"spelling-4-suffixes\"]"
    },
    "e94a87e23a4fb4d92ba85e048d07d6bdae74994985dbd7e9622cae69d57dac1c",
    [
      "brainbite-core.validateGeneratedChallenge",
      "brainbite-core.verifyCurriculumAnswer",
      "template-semantic-verification"
    ],
    {
      "version": "2.0",
      "skillId": "spelling-4-suffixes",
      "subject": "spelling",
      "grade": "4",
      "domain": "morphology"
    },
    [],
    "internal-review"
  ],
  [
    "generated-template:spelling-5-patterns",
    "generated-template",
    {
      "file": "brainbite-core.mjs",
      "export": "CURRICULUM_ITEM_TEMPLATES",
      "path": "$.CURRICULUM_ITEM_TEMPLATES[\"spelling-5-patterns\"]",
      "sourceId": "spelling-5-patterns"
    },
    {
      "authority": "brainbite-core.mjs",
      "declaration": "canonical generated curriculum template",
      "exactSource": "CURRICULUM_ITEM_TEMPLATES[\"spelling-5-patterns\"]"
    },
    "7b721d620fed2cc95e6cf2b8eba7d7398292a9903733fc004b38a4ff25e85db0",
    [
      "brainbite-core.validateGeneratedChallenge",
      "brainbite-core.verifyCurriculumAnswer",
      "template-semantic-verification"
    ],
    {
      "version": "2.0",
      "skillId": "spelling-5-patterns",
      "subject": "spelling",
      "grade": "5",
      "domain": "orthography"
    },
    [],
    "internal-review"
  ],
  [
    "generated-template:spelling-6-academic",
    "generated-template",
    {
      "file": "brainbite-core.mjs",
      "export": "CURRICULUM_ITEM_TEMPLATES",
      "path": "$.CURRICULUM_ITEM_TEMPLATES[\"spelling-6-academic\"]",
      "sourceId": "spelling-6-academic"
    },
    {
      "authority": "brainbite-core.mjs",
      "declaration": "canonical generated curriculum template",
      "exactSource": "CURRICULUM_ITEM_TEMPLATES[\"spelling-6-academic\"]"
    },
    "b78d0d0520e745ddfad1ae5b797efe3eaa5203116e226b65f6db755ae4809626",
    [
      "brainbite-core.validateGeneratedChallenge",
      "brainbite-core.verifyCurriculumAnswer",
      "template-semantic-verification"
    ],
    {
      "version": "2.0",
      "skillId": "spelling-6-academic",
      "subject": "spelling",
      "grade": "6",
      "domain": "orthography"
    },
    [],
    "internal-review"
  ],
  [
    "generated-template:vocabulary-k-categories",
    "generated-template",
    {
      "file": "brainbite-core.mjs",
      "export": "CURRICULUM_ITEM_TEMPLATES",
      "path": "$.CURRICULUM_ITEM_TEMPLATES[\"vocabulary-k-categories\"]",
      "sourceId": "vocabulary-k-categories"
    },
    {
      "authority": "brainbite-core.mjs",
      "declaration": "canonical generated curriculum template",
      "exactSource": "CURRICULUM_ITEM_TEMPLATES[\"vocabulary-k-categories\"]"
    },
    "7c7d88db49502fdc1e94480484f80f6909d21517b395e44342ca5cf602fefe75",
    [
      "brainbite-core.validateGeneratedChallenge",
      "brainbite-core.verifyCurriculumAnswer",
      "template-semantic-verification"
    ],
    {
      "version": "2.0",
      "skillId": "vocabulary-k-categories",
      "subject": "vocabulary",
      "grade": "K",
      "domain": "categories"
    },
    [],
    "internal-review"
  ],
  [
    "generated-template:vocabulary-1-meaning",
    "generated-template",
    {
      "file": "brainbite-core.mjs",
      "export": "CURRICULUM_ITEM_TEMPLATES",
      "path": "$.CURRICULUM_ITEM_TEMPLATES[\"vocabulary-1-meaning\"]",
      "sourceId": "vocabulary-1-meaning"
    },
    {
      "authority": "brainbite-core.mjs",
      "declaration": "canonical generated curriculum template",
      "exactSource": "CURRICULUM_ITEM_TEMPLATES[\"vocabulary-1-meaning\"]"
    },
    "0ed80ab98bbece09ab14cd3608c34dd36fc2a414d8cd301c627c0df8497102ce",
    [
      "brainbite-core.validateGeneratedChallenge",
      "brainbite-core.verifyCurriculumAnswer",
      "template-semantic-verification"
    ],
    {
      "version": "2.0",
      "skillId": "vocabulary-1-meaning",
      "subject": "vocabulary",
      "grade": "1",
      "domain": "word-meaning"
    },
    [],
    "internal-review"
  ],
  [
    "generated-template:vocabulary-2-synonyms",
    "generated-template",
    {
      "file": "brainbite-core.mjs",
      "export": "CURRICULUM_ITEM_TEMPLATES",
      "path": "$.CURRICULUM_ITEM_TEMPLATES[\"vocabulary-2-synonyms\"]",
      "sourceId": "vocabulary-2-synonyms"
    },
    {
      "authority": "brainbite-core.mjs",
      "declaration": "canonical generated curriculum template",
      "exactSource": "CURRICULUM_ITEM_TEMPLATES[\"vocabulary-2-synonyms\"]"
    },
    "1d6c4536937ef5e24bca1852fe56f7e24dff5cea8dc98dc216b5cf50dbaece59",
    [
      "brainbite-core.validateGeneratedChallenge",
      "brainbite-core.verifyCurriculumAnswer",
      "template-semantic-verification"
    ],
    {
      "version": "2.0",
      "skillId": "vocabulary-2-synonyms",
      "subject": "vocabulary",
      "grade": "2",
      "domain": "relationships"
    },
    [],
    "internal-review"
  ],
  [
    "generated-template:vocabulary-3-context",
    "generated-template",
    {
      "file": "brainbite-core.mjs",
      "export": "CURRICULUM_ITEM_TEMPLATES",
      "path": "$.CURRICULUM_ITEM_TEMPLATES[\"vocabulary-3-context\"]",
      "sourceId": "vocabulary-3-context"
    },
    {
      "authority": "brainbite-core.mjs",
      "declaration": "canonical generated curriculum template",
      "exactSource": "CURRICULUM_ITEM_TEMPLATES[\"vocabulary-3-context\"]"
    },
    "1abc95ccc27b8ad5b62d06f7b5f305fc2c69f72b42171a38ee7f55a47bab028c",
    [
      "brainbite-core.validateGeneratedChallenge",
      "brainbite-core.verifyCurriculumAnswer",
      "template-semantic-verification"
    ],
    {
      "version": "2.0",
      "skillId": "vocabulary-3-context",
      "subject": "vocabulary",
      "grade": "3",
      "domain": "context"
    },
    [],
    "internal-review"
  ],
  [
    "generated-template:vocabulary-4-multiple",
    "generated-template",
    {
      "file": "brainbite-core.mjs",
      "export": "CURRICULUM_ITEM_TEMPLATES",
      "path": "$.CURRICULUM_ITEM_TEMPLATES[\"vocabulary-4-multiple\"]",
      "sourceId": "vocabulary-4-multiple"
    },
    {
      "authority": "brainbite-core.mjs",
      "declaration": "canonical generated curriculum template",
      "exactSource": "CURRICULUM_ITEM_TEMPLATES[\"vocabulary-4-multiple\"]"
    },
    "69799b095227a0a6a2527534027abd64e2fa8d49399222ef0b62a70be4777637",
    [
      "brainbite-core.validateGeneratedChallenge",
      "brainbite-core.verifyCurriculumAnswer",
      "template-semantic-verification"
    ],
    {
      "version": "2.0",
      "skillId": "vocabulary-4-multiple",
      "subject": "vocabulary",
      "grade": "4",
      "domain": "polysemy"
    },
    [],
    "internal-review"
  ],
  [
    "generated-template:vocabulary-5-roots",
    "generated-template",
    {
      "file": "brainbite-core.mjs",
      "export": "CURRICULUM_ITEM_TEMPLATES",
      "path": "$.CURRICULUM_ITEM_TEMPLATES[\"vocabulary-5-roots\"]",
      "sourceId": "vocabulary-5-roots"
    },
    {
      "authority": "brainbite-core.mjs",
      "declaration": "canonical generated curriculum template",
      "exactSource": "CURRICULUM_ITEM_TEMPLATES[\"vocabulary-5-roots\"]"
    },
    "44e2a874d3b7ffe77d4e0a265ba1c88c4f4e4f31f228c1e7bd467448f46d3a48",
    [
      "brainbite-core.validateGeneratedChallenge",
      "brainbite-core.verifyCurriculumAnswer",
      "template-semantic-verification"
    ],
    {
      "version": "2.0",
      "skillId": "vocabulary-5-roots",
      "subject": "vocabulary",
      "grade": "5",
      "domain": "morphology"
    },
    [],
    "internal-review"
  ],
  [
    "generated-template:vocabulary-6-academic",
    "generated-template",
    {
      "file": "brainbite-core.mjs",
      "export": "CURRICULUM_ITEM_TEMPLATES",
      "path": "$.CURRICULUM_ITEM_TEMPLATES[\"vocabulary-6-academic\"]",
      "sourceId": "vocabulary-6-academic"
    },
    {
      "authority": "brainbite-core.mjs",
      "declaration": "canonical generated curriculum template",
      "exactSource": "CURRICULUM_ITEM_TEMPLATES[\"vocabulary-6-academic\"]"
    },
    "d272447322f213bfe574db697c7d4fde436b20e90c459c39057d03dbc4bd1cd1",
    [
      "brainbite-core.validateGeneratedChallenge",
      "brainbite-core.verifyCurriculumAnswer",
      "template-semantic-verification"
    ],
    {
      "version": "2.0",
      "skillId": "vocabulary-6-academic",
      "subject": "vocabulary",
      "grade": "6",
      "domain": "academic-language"
    },
    [],
    "internal-review"
  ],
  [
    "generated-template:grammar-k-sentence",
    "generated-template",
    {
      "file": "brainbite-core.mjs",
      "export": "CURRICULUM_ITEM_TEMPLATES",
      "path": "$.CURRICULUM_ITEM_TEMPLATES[\"grammar-k-sentence\"]",
      "sourceId": "grammar-k-sentence"
    },
    {
      "authority": "brainbite-core.mjs",
      "declaration": "canonical generated curriculum template",
      "exactSource": "CURRICULUM_ITEM_TEMPLATES[\"grammar-k-sentence\"]"
    },
    "913acfe7e8c1e7471370345a7ffc9a474cd3979f8bf05b1c4d6630f14c4febbc",
    [
      "brainbite-core.validateGeneratedChallenge",
      "brainbite-core.verifyCurriculumAnswer",
      "template-semantic-verification"
    ],
    {
      "version": "2.0",
      "skillId": "grammar-k-sentence",
      "subject": "grammar",
      "grade": "K",
      "domain": "sentence-awareness"
    },
    [],
    "internal-review"
  ],
  [
    "generated-template:grammar-1-capitalization",
    "generated-template",
    {
      "file": "brainbite-core.mjs",
      "export": "CURRICULUM_ITEM_TEMPLATES",
      "path": "$.CURRICULUM_ITEM_TEMPLATES[\"grammar-1-capitalization\"]",
      "sourceId": "grammar-1-capitalization"
    },
    {
      "authority": "brainbite-core.mjs",
      "declaration": "canonical generated curriculum template",
      "exactSource": "CURRICULUM_ITEM_TEMPLATES[\"grammar-1-capitalization\"]"
    },
    "96590aaccfd7e8003724ef83534e37825a38c46029c169fe378b8dd732886fa6",
    [
      "brainbite-core.validateGeneratedChallenge",
      "brainbite-core.verifyCurriculumAnswer",
      "template-semantic-verification"
    ],
    {
      "version": "2.0",
      "skillId": "grammar-1-capitalization",
      "subject": "grammar",
      "grade": "1",
      "domain": "conventions"
    },
    [],
    "internal-review"
  ],
  [
    "generated-template:grammar-2-punctuation",
    "generated-template",
    {
      "file": "brainbite-core.mjs",
      "export": "CURRICULUM_ITEM_TEMPLATES",
      "path": "$.CURRICULUM_ITEM_TEMPLATES[\"grammar-2-punctuation\"]",
      "sourceId": "grammar-2-punctuation"
    },
    {
      "authority": "brainbite-core.mjs",
      "declaration": "canonical generated curriculum template",
      "exactSource": "CURRICULUM_ITEM_TEMPLATES[\"grammar-2-punctuation\"]"
    },
    "27609644773fb57b55724cccac9f239d97949a44f6697505d2711c99e072c623",
    [
      "brainbite-core.validateGeneratedChallenge",
      "brainbite-core.verifyCurriculumAnswer",
      "template-semantic-verification"
    ],
    {
      "version": "2.0",
      "skillId": "grammar-2-punctuation",
      "subject": "grammar",
      "grade": "2",
      "domain": "conventions"
    },
    [],
    "internal-review"
  ],
  [
    "generated-template:grammar-3-parts",
    "generated-template",
    {
      "file": "brainbite-core.mjs",
      "export": "CURRICULUM_ITEM_TEMPLATES",
      "path": "$.CURRICULUM_ITEM_TEMPLATES[\"grammar-3-parts\"]",
      "sourceId": "grammar-3-parts"
    },
    {
      "authority": "brainbite-core.mjs",
      "declaration": "canonical generated curriculum template",
      "exactSource": "CURRICULUM_ITEM_TEMPLATES[\"grammar-3-parts\"]"
    },
    "bde3622db1b6fcd0115c95798e52ebc890ae5a52df9d3d943397f10c8f4548ed",
    [
      "brainbite-core.validateGeneratedChallenge",
      "brainbite-core.verifyCurriculumAnswer",
      "template-semantic-verification"
    ],
    {
      "version": "2.0",
      "skillId": "grammar-3-parts",
      "subject": "grammar",
      "grade": "3",
      "domain": "syntax"
    },
    [],
    "internal-review"
  ],
  [
    "generated-template:grammar-4-agreement",
    "generated-template",
    {
      "file": "brainbite-core.mjs",
      "export": "CURRICULUM_ITEM_TEMPLATES",
      "path": "$.CURRICULUM_ITEM_TEMPLATES[\"grammar-4-agreement\"]",
      "sourceId": "grammar-4-agreement"
    },
    {
      "authority": "brainbite-core.mjs",
      "declaration": "canonical generated curriculum template",
      "exactSource": "CURRICULUM_ITEM_TEMPLATES[\"grammar-4-agreement\"]"
    },
    "18c8358a04050fed902fe70aff3175ce2d99d19210fed77658c10d1e4d6c9ec5",
    [
      "brainbite-core.validateGeneratedChallenge",
      "brainbite-core.verifyCurriculumAnswer",
      "template-semantic-verification"
    ],
    {
      "version": "2.0",
      "skillId": "grammar-4-agreement",
      "subject": "grammar",
      "grade": "4",
      "domain": "syntax"
    },
    [],
    "internal-review"
  ],
  [
    "generated-template:grammar-5-combining",
    "generated-template",
    {
      "file": "brainbite-core.mjs",
      "export": "CURRICULUM_ITEM_TEMPLATES",
      "path": "$.CURRICULUM_ITEM_TEMPLATES[\"grammar-5-combining\"]",
      "sourceId": "grammar-5-combining"
    },
    {
      "authority": "brainbite-core.mjs",
      "declaration": "canonical generated curriculum template",
      "exactSource": "CURRICULUM_ITEM_TEMPLATES[\"grammar-5-combining\"]"
    },
    "c8e6d3fa9cb668131e530d5f167e6e1ef094f58b0f96410baef9d9620fb6c731",
    [
      "brainbite-core.validateGeneratedChallenge",
      "brainbite-core.verifyCurriculumAnswer",
      "template-semantic-verification"
    ],
    {
      "version": "2.0",
      "skillId": "grammar-5-combining",
      "subject": "grammar",
      "grade": "5",
      "domain": "sentence-structure"
    },
    [],
    "internal-review"
  ],
  [
    "generated-template:grammar-6-clauses",
    "generated-template",
    {
      "file": "brainbite-core.mjs",
      "export": "CURRICULUM_ITEM_TEMPLATES",
      "path": "$.CURRICULUM_ITEM_TEMPLATES[\"grammar-6-clauses\"]",
      "sourceId": "grammar-6-clauses"
    },
    {
      "authority": "brainbite-core.mjs",
      "declaration": "canonical generated curriculum template",
      "exactSource": "CURRICULUM_ITEM_TEMPLATES[\"grammar-6-clauses\"]"
    },
    "2e5eba1967f87264a2c75e61dc1afe4f0eccea2cc6d0271f80aa305c6ad2c458",
    [
      "brainbite-core.validateGeneratedChallenge",
      "brainbite-core.verifyCurriculumAnswer",
      "template-semantic-verification"
    ],
    {
      "version": "2.0",
      "skillId": "grammar-6-clauses",
      "subject": "grammar",
      "grade": "6",
      "domain": "sentence-structure"
    },
    [],
    "internal-review"
  ],
  [
    "json-pack-item:language-question-bank-v1.7.json::$.sets[0]",
    "json-pack-item",
    {
      "file": "content/language-question-bank-v1.7.json",
      "sidecar": "content/skill-links.v1.json",
      "path": "$.sets[0]",
      "sourceId": "language-question-bank-v1.7.json::$.sets[0]"
    },
    {
      "authority": "content/skill-links.v1.json",
      "declaration": "answer-bearing pack item classification",
      "exactSource": "language-question-bank-v1.7.json$.sets[0]"
    },
    "b05080ea5afd72102b923ecdccbac5f8d8b70b6c1a41190c7fff9eccf5acbcba",
    [
      "scripts/validate-content.mjs:answer-shape",
      "skill-links.v1:quarantine-reason"
    ],
    null,
    [
      "no-canonical-language-skill"
    ],
    "quarantined"
  ],
  [
    "json-pack-item:language-question-bank-v1.7.json::$.sets[1]",
    "json-pack-item",
    {
      "file": "content/language-question-bank-v1.7.json",
      "sidecar": "content/skill-links.v1.json",
      "path": "$.sets[1]",
      "sourceId": "language-question-bank-v1.7.json::$.sets[1]"
    },
    {
      "authority": "content/skill-links.v1.json",
      "declaration": "answer-bearing pack item classification",
      "exactSource": "language-question-bank-v1.7.json$.sets[1]"
    },
    "54c0c01f50940a0d05466f6c0ac81afc6dac053d1595922bb3c11e5138459392",
    [
      "scripts/validate-content.mjs:answer-shape",
      "skill-links.v1:quarantine-reason"
    ],
    null,
    [
      "no-canonical-language-skill"
    ],
    "quarantined"
  ],
  [
    "json-pack-item:language-question-bank-v1.7.json::$.sets[2]",
    "json-pack-item",
    {
      "file": "content/language-question-bank-v1.7.json",
      "sidecar": "content/skill-links.v1.json",
      "path": "$.sets[2]",
      "sourceId": "language-question-bank-v1.7.json::$.sets[2]"
    },
    {
      "authority": "content/skill-links.v1.json",
      "declaration": "answer-bearing pack item classification",
      "exactSource": "language-question-bank-v1.7.json$.sets[2]"
    },
    "a6b7c82b08e69d20de9d38869a82db1a52d68e141fd10b24a13007cf80ca08b5",
    [
      "scripts/validate-content.mjs:answer-shape",
      "skill-links.v1:quarantine-reason"
    ],
    null,
    [
      "no-canonical-language-skill"
    ],
    "quarantined"
  ],
  [
    "json-pack-item:language-question-bank-v1.7.json::$.sets[3]",
    "json-pack-item",
    {
      "file": "content/language-question-bank-v1.7.json",
      "sidecar": "content/skill-links.v1.json",
      "path": "$.sets[3]",
      "sourceId": "language-question-bank-v1.7.json::$.sets[3]"
    },
    {
      "authority": "content/skill-links.v1.json",
      "declaration": "answer-bearing pack item classification",
      "exactSource": "language-question-bank-v1.7.json$.sets[3]"
    },
    "0495e80eb809672f89f23e7759c2c4034a8d7c81140876f6866216a0f0bc583f",
    [
      "scripts/validate-content.mjs:answer-shape",
      "skill-links.v1:quarantine-reason"
    ],
    null,
    [
      "no-canonical-language-skill"
    ],
    "quarantined"
  ],
  [
    "json-pack-item:language-question-bank-v1.7.json::$.sets[4]",
    "json-pack-item",
    {
      "file": "content/language-question-bank-v1.7.json",
      "sidecar": "content/skill-links.v1.json",
      "path": "$.sets[4]",
      "sourceId": "language-question-bank-v1.7.json::$.sets[4]"
    },
    {
      "authority": "content/skill-links.v1.json",
      "declaration": "answer-bearing pack item classification",
      "exactSource": "language-question-bank-v1.7.json$.sets[4]"
    },
    "2698e413154f82b0cfe184c756cf71bcae8a387b62634ca117f32c54b7f7d5e8",
    [
      "scripts/validate-content.mjs:answer-shape",
      "skill-links.v1:quarantine-reason"
    ],
    null,
    [
      "no-canonical-language-skill"
    ],
    "quarantined"
  ],
  [
    "json-pack-item:language-question-bank-v1.9.json::$.sets[0]",
    "json-pack-item",
    {
      "file": "content/language-question-bank-v1.9.json",
      "sidecar": "content/skill-links.v1.json",
      "path": "$.sets[0]",
      "sourceId": "language-question-bank-v1.9.json::$.sets[0]"
    },
    {
      "authority": "content/skill-links.v1.json",
      "declaration": "answer-bearing pack item classification",
      "exactSource": "language-question-bank-v1.9.json$.sets[0]"
    },
    "5fbd71fea99c6feb662ba7c2512fdb3aa82514a823e5fd4e49f35886e7af4530",
    [
      "scripts/validate-content.mjs:answer-shape",
      "skill-links.v1:quarantine-reason"
    ],
    null,
    [
      "no-canonical-language-skill"
    ],
    "quarantined"
  ],
  [
    "json-pack-item:language-question-bank-v1.9.json::$.sets[1]",
    "json-pack-item",
    {
      "file": "content/language-question-bank-v1.9.json",
      "sidecar": "content/skill-links.v1.json",
      "path": "$.sets[1]",
      "sourceId": "language-question-bank-v1.9.json::$.sets[1]"
    },
    {
      "authority": "content/skill-links.v1.json",
      "declaration": "answer-bearing pack item classification",
      "exactSource": "language-question-bank-v1.9.json$.sets[1]"
    },
    "29d174797c54c0070a220155754beb3739a2fd4c2aa4a31415a9057164a2dc3b",
    [
      "scripts/validate-content.mjs:answer-shape",
      "skill-links.v1:quarantine-reason"
    ],
    null,
    [
      "no-canonical-language-skill"
    ],
    "quarantined"
  ],
  [
    "json-pack-item:language-question-bank-v1.9.json::$.sets[2]",
    "json-pack-item",
    {
      "file": "content/language-question-bank-v1.9.json",
      "sidecar": "content/skill-links.v1.json",
      "path": "$.sets[2]",
      "sourceId": "language-question-bank-v1.9.json::$.sets[2]"
    },
    {
      "authority": "content/skill-links.v1.json",
      "declaration": "answer-bearing pack item classification",
      "exactSource": "language-question-bank-v1.9.json$.sets[2]"
    },
    "02816acc7c8951b7639bb0bf16981306acf36fec316d54a7761de7a17608fa22",
    [
      "scripts/validate-content.mjs:answer-shape",
      "skill-links.v1:quarantine-reason"
    ],
    null,
    [
      "no-canonical-language-skill"
    ],
    "quarantined"
  ],
  [
    "json-pack-item:language-question-bank-v1.9.json::$.sets[3]",
    "json-pack-item",
    {
      "file": "content/language-question-bank-v1.9.json",
      "sidecar": "content/skill-links.v1.json",
      "path": "$.sets[3]",
      "sourceId": "language-question-bank-v1.9.json::$.sets[3]"
    },
    {
      "authority": "content/skill-links.v1.json",
      "declaration": "answer-bearing pack item classification",
      "exactSource": "language-question-bank-v1.9.json$.sets[3]"
    },
    "2295dce08939ef9f6907075066fb2fb05479e52ef68787c30b94dffa3d8c698b",
    [
      "scripts/validate-content.mjs:answer-shape",
      "skill-links.v1:quarantine-reason"
    ],
    null,
    [
      "no-canonical-language-skill"
    ],
    "quarantined"
  ],
  [
    "json-pack-item:language-question-bank-v1.9.json::$.sets[4]",
    "json-pack-item",
    {
      "file": "content/language-question-bank-v1.9.json",
      "sidecar": "content/skill-links.v1.json",
      "path": "$.sets[4]",
      "sourceId": "language-question-bank-v1.9.json::$.sets[4]"
    },
    {
      "authority": "content/skill-links.v1.json",
      "declaration": "answer-bearing pack item classification",
      "exactSource": "language-question-bank-v1.9.json$.sets[4]"
    },
    "967faa1a8099f5e4ddeb3a4943a9c57ae3ce09d91f79a8020c875cdd07858be1",
    [
      "scripts/validate-content.mjs:answer-shape",
      "skill-links.v1:quarantine-reason"
    ],
    null,
    [
      "no-canonical-language-skill"
    ],
    "quarantined"
  ],
  [
    "json-pack-item:math-curated-v3.json::$.skills.fractions_half[0]",
    "json-pack-item",
    {
      "file": "content/math-curated-v3.json",
      "sidecar": "content/skill-links.v1.json",
      "path": "$.skills.fractions_half[0]",
      "sourceId": "math-curated-v3.json::$.skills.fractions_half[0]"
    },
    {
      "authority": "content/skill-links.v1.json",
      "declaration": "answer-bearing pack item classification",
      "exactSource": "math-curated-v3.json$.skills.fractions_half[0]"
    },
    "3ccec09b5939783bbaf6d00de427bde6eed965b8617d3572ed8e5f0733cf552f",
    [
      "scripts/validate-content.mjs:answer-shape",
      "skill-links.v1:linked-taxonomy-metadata"
    ],
    {
      "version": "2.0",
      "skillId": "math-4-fractions",
      "sourceSkillId": "fractions_half",
      "subject": "math",
      "linkage": "linked"
    },
    [],
    "non-production"
  ],
  [
    "json-pack-item:math-curated-v3.json::$.skills.fractions_half[1]",
    "json-pack-item",
    {
      "file": "content/math-curated-v3.json",
      "sidecar": "content/skill-links.v1.json",
      "path": "$.skills.fractions_half[1]",
      "sourceId": "math-curated-v3.json::$.skills.fractions_half[1]"
    },
    {
      "authority": "content/skill-links.v1.json",
      "declaration": "answer-bearing pack item classification",
      "exactSource": "math-curated-v3.json$.skills.fractions_half[1]"
    },
    "5e0a4001e7554c5b086c8945622ba984b88064b9d1a95aa4b94d3e1a34b2f188",
    [
      "scripts/validate-content.mjs:answer-shape",
      "skill-links.v1:linked-taxonomy-metadata"
    ],
    {
      "version": "2.0",
      "skillId": "math-4-fractions",
      "sourceSkillId": "fractions_half",
      "subject": "math",
      "linkage": "linked"
    },
    [],
    "non-production"
  ],
  [
    "json-pack-item:math-curated-v3.json::$.skills.addition_20[0]",
    "json-pack-item",
    {
      "file": "content/math-curated-v3.json",
      "sidecar": "content/skill-links.v1.json",
      "path": "$.skills.addition_20[0]",
      "sourceId": "math-curated-v3.json::$.skills.addition_20[0]"
    },
    {
      "authority": "content/skill-links.v1.json",
      "declaration": "answer-bearing pack item classification",
      "exactSource": "math-curated-v3.json$.skills.addition_20[0]"
    },
    "734b3509799665f5bb0ab8261fe65dc153517c53d0530029b9f5c2402b96afa4",
    [
      "scripts/validate-content.mjs:answer-shape",
      "skill-links.v1:linked-taxonomy-metadata"
    ],
    {
      "version": "2.0",
      "skillId": "math-1-addition",
      "sourceSkillId": "addition_20",
      "subject": "math",
      "linkage": "linked"
    },
    [],
    "non-production"
  ],
  [
    "json-pack-item:math-expanded-v2.json::$.questionSets.addition_20[0]",
    "json-pack-item",
    {
      "file": "content/math-expanded-v2.json",
      "sidecar": "content/skill-links.v1.json",
      "path": "$.questionSets.addition_20[0]",
      "sourceId": "math-expanded-v2.json::$.questionSets.addition_20[0]"
    },
    {
      "authority": "content/skill-links.v1.json",
      "declaration": "answer-bearing pack item classification",
      "exactSource": "math-expanded-v2.json$.questionSets.addition_20[0]"
    },
    "35a71fcc3c4fddeee5d5ddb7ceeb852912f8a82d0eb9832cb4a4a89ac533e09c",
    [
      "scripts/validate-content.mjs:answer-shape",
      "skill-links.v1:linked-taxonomy-metadata"
    ],
    {
      "version": "2.0",
      "skillId": "math-1-addition",
      "sourceSkillId": "addition_20",
      "subject": "math",
      "linkage": "linked"
    },
    [],
    "non-production"
  ],
  [
    "json-pack-item:math-expanded-v2.json::$.questionSets.addition_20[1]",
    "json-pack-item",
    {
      "file": "content/math-expanded-v2.json",
      "sidecar": "content/skill-links.v1.json",
      "path": "$.questionSets.addition_20[1]",
      "sourceId": "math-expanded-v2.json::$.questionSets.addition_20[1]"
    },
    {
      "authority": "content/skill-links.v1.json",
      "declaration": "answer-bearing pack item classification",
      "exactSource": "math-expanded-v2.json$.questionSets.addition_20[1]"
    },
    "c3a3730582d367a3b36ec2c76933e56205ab2fc8043bee9af524969b1f85d6e8",
    [
      "scripts/validate-content.mjs:answer-shape",
      "skill-links.v1:linked-taxonomy-metadata"
    ],
    {
      "version": "2.0",
      "skillId": "math-1-addition",
      "sourceSkillId": "addition_20",
      "subject": "math",
      "linkage": "linked"
    },
    [],
    "non-production"
  ],
  [
    "json-pack-item:math-expanded-v2.json::$.questionSets.fractions_half[0]",
    "json-pack-item",
    {
      "file": "content/math-expanded-v2.json",
      "sidecar": "content/skill-links.v1.json",
      "path": "$.questionSets.fractions_half[0]",
      "sourceId": "math-expanded-v2.json::$.questionSets.fractions_half[0]"
    },
    {
      "authority": "content/skill-links.v1.json",
      "declaration": "answer-bearing pack item classification",
      "exactSource": "math-expanded-v2.json$.questionSets.fractions_half[0]"
    },
    "47f3c57cdb871eb982d159eb0208ad4f287adb8ddc946487b4b08755cf97d4b7",
    [
      "scripts/validate-content.mjs:answer-shape",
      "skill-links.v1:linked-taxonomy-metadata"
    ],
    {
      "version": "2.0",
      "skillId": "math-4-fractions",
      "sourceSkillId": "fractions_half",
      "subject": "math",
      "linkage": "linked"
    },
    [],
    "non-production"
  ],
  [
    "json-pack-item:math-question-bank-v1.7.json::$.sets[0]",
    "json-pack-item",
    {
      "file": "content/math-question-bank-v1.7.json",
      "sidecar": "content/skill-links.v1.json",
      "path": "$.sets[0]",
      "sourceId": "math-question-bank-v1.7.json::$.sets[0]"
    },
    {
      "authority": "content/skill-links.v1.json",
      "declaration": "answer-bearing pack item classification",
      "exactSource": "math-question-bank-v1.7.json$.sets[0]"
    },
    "4193a7e238229fbd541986794e5e5792c294f775e6488bd2afb9ef7ba99a184e",
    [
      "scripts/validate-content.mjs:answer-shape",
      "skill-links.v1:linked-taxonomy-metadata"
    ],
    {
      "version": "2.0",
      "skillId": "math-1-addition",
      "sourceSkillId": "addition_20",
      "subject": "math",
      "linkage": "linked"
    },
    [],
    "non-production"
  ],
  [
    "json-pack-item:math-question-bank-v1.7.json::$.sets[1]",
    "json-pack-item",
    {
      "file": "content/math-question-bank-v1.7.json",
      "sidecar": "content/skill-links.v1.json",
      "path": "$.sets[1]",
      "sourceId": "math-question-bank-v1.7.json::$.sets[1]"
    },
    {
      "authority": "content/skill-links.v1.json",
      "declaration": "answer-bearing pack item classification",
      "exactSource": "math-question-bank-v1.7.json$.sets[1]"
    },
    "1b068bf016c7962358666f54210430367a86bc0e3e8c05199f4c6f4afb6129e8",
    [
      "scripts/validate-content.mjs:answer-shape",
      "skill-links.v1:linked-taxonomy-metadata"
    ],
    {
      "version": "2.0",
      "skillId": "math-3-multiplication",
      "sourceSkillId": "multiplication",
      "subject": "math",
      "linkage": "linked"
    },
    [],
    "non-production"
  ],
  [
    "json-pack-item:math-question-bank-v1.7.json::$.sets[2]",
    "json-pack-item",
    {
      "file": "content/math-question-bank-v1.7.json",
      "sidecar": "content/skill-links.v1.json",
      "path": "$.sets[2]",
      "sourceId": "math-question-bank-v1.7.json::$.sets[2]"
    },
    {
      "authority": "content/skill-links.v1.json",
      "declaration": "answer-bearing pack item classification",
      "exactSource": "math-question-bank-v1.7.json$.sets[2]"
    },
    "24f9a76b11d7e865a1d0c464e17644e202bd2c39e34be368590eeba94ee60420",
    [
      "scripts/validate-content.mjs:answer-shape",
      "skill-links.v1:quarantine-reason"
    ],
    null,
    [
      "no-canonical-division-skill"
    ],
    "quarantined"
  ],
  [
    "json-pack-item:math-question-bank-v1.7.json::$.sets[3]",
    "json-pack-item",
    {
      "file": "content/math-question-bank-v1.7.json",
      "sidecar": "content/skill-links.v1.json",
      "path": "$.sets[3]",
      "sourceId": "math-question-bank-v1.7.json::$.sets[3]"
    },
    {
      "authority": "content/skill-links.v1.json",
      "declaration": "answer-bearing pack item classification",
      "exactSource": "math-question-bank-v1.7.json$.sets[3]"
    },
    "6830641c0daa1ca4ae923f16b35d5bac5edc96b18ec9b5d087b809bb97a84134",
    [
      "scripts/validate-content.mjs:answer-shape",
      "skill-links.v1:linked-taxonomy-metadata"
    ],
    {
      "version": "2.0",
      "skillId": "math-4-fractions",
      "sourceSkillId": "fractions_half",
      "subject": "math",
      "linkage": "linked"
    },
    [],
    "non-production"
  ],
  [
    "json-pack-item:math-question-bank-v1.7.json::$.sets[4]",
    "json-pack-item",
    {
      "file": "content/math-question-bank-v1.7.json",
      "sidecar": "content/skill-links.v1.json",
      "path": "$.sets[4]",
      "sourceId": "math-question-bank-v1.7.json::$.sets[4]"
    },
    {
      "authority": "content/skill-links.v1.json",
      "declaration": "answer-bearing pack item classification",
      "exactSource": "math-question-bank-v1.7.json$.sets[4]"
    },
    "a574ea2f5b2c66e14c6b25a514631245d24fe3c2a6f90c2cbd54f19b4a291cd1",
    [
      "scripts/validate-content.mjs:answer-shape",
      "skill-links.v1:linked-taxonomy-metadata"
    ],
    {
      "version": "2.0",
      "skillId": "math-5-decimals",
      "sourceSkillId": "decimals",
      "subject": "math",
      "linkage": "linked"
    },
    [],
    "non-production"
  ],
  [
    "json-pack-item:math-question-bank-v1.7.json::$.sets[5]",
    "json-pack-item",
    {
      "file": "content/math-question-bank-v1.7.json",
      "sidecar": "content/skill-links.v1.json",
      "path": "$.sets[5]",
      "sourceId": "math-question-bank-v1.7.json::$.sets[5]"
    },
    {
      "authority": "content/skill-links.v1.json",
      "declaration": "answer-bearing pack item classification",
      "exactSource": "math-question-bank-v1.7.json$.sets[5]"
    },
    "b6a83ef16e8b1acf85476b7c01a4abb18bc6ef0a829be39e6d4977f7f602a3bb",
    [
      "scripts/validate-content.mjs:answer-shape",
      "skill-links.v1:linked-taxonomy-metadata"
    ],
    {
      "version": "2.0",
      "skillId": "math-6-ratios",
      "sourceSkillId": "ratios",
      "subject": "math",
      "linkage": "linked"
    },
    [],
    "non-production"
  ],
  [
    "json-pack-item:math-question-bank-v1.9.json::$.sets[0]",
    "json-pack-item",
    {
      "file": "content/math-question-bank-v1.9.json",
      "sidecar": "content/skill-links.v1.json",
      "path": "$.sets[0]",
      "sourceId": "math-question-bank-v1.9.json::$.sets[0]"
    },
    {
      "authority": "content/skill-links.v1.json",
      "declaration": "answer-bearing pack item classification",
      "exactSource": "math-question-bank-v1.9.json$.sets[0]"
    },
    "efa41793e1f21e16a045d5d543302675f15d21889f70d1b0689d49f3f2f2242a",
    [
      "scripts/validate-content.mjs:answer-shape",
      "skill-links.v1:linked-taxonomy-metadata"
    ],
    {
      "version": "2.0",
      "skillId": "math-3-multiplication",
      "sourceSkillId": "multiplication",
      "subject": "math",
      "linkage": "linked"
    },
    [],
    "non-production"
  ],
  [
    "json-pack-item:math-question-bank-v1.9.json::$.sets[1]",
    "json-pack-item",
    {
      "file": "content/math-question-bank-v1.9.json",
      "sidecar": "content/skill-links.v1.json",
      "path": "$.sets[1]",
      "sourceId": "math-question-bank-v1.9.json::$.sets[1]"
    },
    {
      "authority": "content/skill-links.v1.json",
      "declaration": "answer-bearing pack item classification",
      "exactSource": "math-question-bank-v1.9.json$.sets[1]"
    },
    "bf94b47d36a424c2ecc8da07bf14839e98e2aaf674d52de69a6334954a303c4a",
    [
      "scripts/validate-content.mjs:answer-shape",
      "skill-links.v1:quarantine-reason"
    ],
    null,
    [
      "no-canonical-division-skill"
    ],
    "quarantined"
  ],
  [
    "json-pack-item:math-question-bank-v1.9.json::$.sets[2]",
    "json-pack-item",
    {
      "file": "content/math-question-bank-v1.9.json",
      "sidecar": "content/skill-links.v1.json",
      "path": "$.sets[2]",
      "sourceId": "math-question-bank-v1.9.json::$.sets[2]"
    },
    {
      "authority": "content/skill-links.v1.json",
      "declaration": "answer-bearing pack item classification",
      "exactSource": "math-question-bank-v1.9.json$.sets[2]"
    },
    "1e991bde573adb9533e175f010472c869649aeb56210df74e0b21133fe416dbe",
    [
      "scripts/validate-content.mjs:answer-shape",
      "skill-links.v1:linked-taxonomy-metadata"
    ],
    {
      "version": "2.0",
      "skillId": "math-4-fractions",
      "sourceSkillId": "fractions",
      "subject": "math",
      "linkage": "linked"
    },
    [],
    "non-production"
  ],
  [
    "json-pack-item:math-question-bank-v1.9.json::$.sets[3]",
    "json-pack-item",
    {
      "file": "content/math-question-bank-v1.9.json",
      "sidecar": "content/skill-links.v1.json",
      "path": "$.sets[3]",
      "sourceId": "math-question-bank-v1.9.json::$.sets[3]"
    },
    {
      "authority": "content/skill-links.v1.json",
      "declaration": "answer-bearing pack item classification",
      "exactSource": "math-question-bank-v1.9.json$.sets[3]"
    },
    "8e56c060a42d33bc436822178814402af127d09af1ad291bfc283e030d027297",
    [
      "scripts/validate-content.mjs:answer-shape",
      "skill-links.v1:linked-taxonomy-metadata"
    ],
    {
      "version": "2.0",
      "skillId": "math-5-decimals",
      "sourceSkillId": "decimals",
      "subject": "math",
      "linkage": "linked"
    },
    [],
    "non-production"
  ],
  [
    "json-pack-item:math-question-bank-v1.9.json::$.sets[4]",
    "json-pack-item",
    {
      "file": "content/math-question-bank-v1.9.json",
      "sidecar": "content/skill-links.v1.json",
      "path": "$.sets[4]",
      "sourceId": "math-question-bank-v1.9.json::$.sets[4]"
    },
    {
      "authority": "content/skill-links.v1.json",
      "declaration": "answer-bearing pack item classification",
      "exactSource": "math-question-bank-v1.9.json$.sets[4]"
    },
    "fe7d9ba4c2876e3e47a4380cca93883e4496b2b0e373ee5f9b67332db9cc60ed",
    [
      "scripts/validate-content.mjs:answer-shape",
      "skill-links.v1:quarantine-reason"
    ],
    null,
    [
      "no-canonical-integer-skill"
    ],
    "quarantined"
  ],
  [
    "json-pack-item:words-curated-v3.json::$.skills.context_clues[0]",
    "json-pack-item",
    {
      "file": "content/words-curated-v3.json",
      "sidecar": "content/skill-links.v1.json",
      "path": "$.skills.context_clues[0]",
      "sourceId": "words-curated-v3.json::$.skills.context_clues[0]"
    },
    {
      "authority": "content/skill-links.v1.json",
      "declaration": "answer-bearing pack item classification",
      "exactSource": "words-curated-v3.json$.skills.context_clues[0]"
    },
    "fe259d8e3da14230561b39ca8c99b55b5bdde31ca6755c86b1ef23026181b366",
    [
      "scripts/validate-content.mjs:answer-shape",
      "skill-links.v1:quarantine-reason"
    ],
    null,
    [
      "source-skill-content-mismatch-needs-review"
    ],
    "quarantined"
  ],
  [
    "json-pack-item:words-curated-v3.json::$.skills.context_clues[1]",
    "json-pack-item",
    {
      "file": "content/words-curated-v3.json",
      "sidecar": "content/skill-links.v1.json",
      "path": "$.skills.context_clues[1]",
      "sourceId": "words-curated-v3.json::$.skills.context_clues[1]"
    },
    {
      "authority": "content/skill-links.v1.json",
      "declaration": "answer-bearing pack item classification",
      "exactSource": "words-curated-v3.json$.skills.context_clues[1]"
    },
    "829aa6048482630eb27f25ef73f7f21da8c1a6e7f0fee153ad98b5908e72a78f",
    [
      "scripts/validate-content.mjs:answer-shape",
      "skill-links.v1:quarantine-reason"
    ],
    null,
    [
      "source-skill-content-mismatch-needs-review"
    ],
    "quarantined"
  ],
  [
    "json-pack-item:words-curated-v3.json::$.skills.homophones[0]",
    "json-pack-item",
    {
      "file": "content/words-curated-v3.json",
      "sidecar": "content/skill-links.v1.json",
      "path": "$.skills.homophones[0]",
      "sourceId": "words-curated-v3.json::$.skills.homophones[0]"
    },
    {
      "authority": "content/skill-links.v1.json",
      "declaration": "answer-bearing pack item classification",
      "exactSource": "words-curated-v3.json$.skills.homophones[0]"
    },
    "1a8c0e83557fc774bb42ad41ebdb1040cb7db8385e2e4f7604e2a01a0762a9ca",
    [
      "scripts/validate-content.mjs:answer-shape",
      "skill-links.v1:quarantine-reason"
    ],
    null,
    [
      "no-canonical-homophone-skill"
    ],
    "quarantined"
  ],
  [
    "json-pack-item:words-expanded-v2.json::$.questionSets.context_clues[0]",
    "json-pack-item",
    {
      "file": "content/words-expanded-v2.json",
      "sidecar": "content/skill-links.v1.json",
      "path": "$.questionSets.context_clues[0]",
      "sourceId": "words-expanded-v2.json::$.questionSets.context_clues[0]"
    },
    {
      "authority": "content/skill-links.v1.json",
      "declaration": "answer-bearing pack item classification",
      "exactSource": "words-expanded-v2.json$.questionSets.context_clues[0]"
    },
    "7f5a9e60e2bf913f26cd8c08269e21e128bf1b14fbc58cac13f0362c92e0f616",
    [
      "scripts/validate-content.mjs:answer-shape",
      "skill-links.v1:quarantine-reason"
    ],
    null,
    [
      "source-skill-content-mismatch-needs-review"
    ],
    "quarantined"
  ],
  [
    "json-pack-item:words-expanded-v2.json::$.questionSets.homophones[0]",
    "json-pack-item",
    {
      "file": "content/words-expanded-v2.json",
      "sidecar": "content/skill-links.v1.json",
      "path": "$.questionSets.homophones[0]",
      "sourceId": "words-expanded-v2.json::$.questionSets.homophones[0]"
    },
    {
      "authority": "content/skill-links.v1.json",
      "declaration": "answer-bearing pack item classification",
      "exactSource": "words-expanded-v2.json$.questionSets.homophones[0]"
    },
    "b1fee433ef21eecd9f711d1c51ca150de3260833e66bc6c9904dab4bb24fcddd",
    [
      "scripts/validate-content.mjs:answer-shape",
      "skill-links.v1:quarantine-reason"
    ],
    null,
    [
      "no-canonical-homophone-skill"
    ],
    "quarantined"
  ],
  [
    "json-pack-item:words-question-bank-v1.7.json::$.sets[0]",
    "json-pack-item",
    {
      "file": "content/words-question-bank-v1.7.json",
      "sidecar": "content/skill-links.v1.json",
      "path": "$.sets[0]",
      "sourceId": "words-question-bank-v1.7.json::$.sets[0]"
    },
    {
      "authority": "content/skill-links.v1.json",
      "declaration": "answer-bearing pack item classification",
      "exactSource": "words-question-bank-v1.7.json$.sets[0]"
    },
    "b13fa18dfd4807c0a16362dca6c1b2ae9105907f97da5dfef00cad0e92fdc1f6",
    [
      "scripts/validate-content.mjs:answer-shape",
      "skill-links.v1:linked-taxonomy-metadata"
    ],
    {
      "version": "2.0",
      "skillId": "vocabulary-2-synonyms",
      "sourceSkillId": "synonyms",
      "subject": "vocabulary",
      "linkage": "linked"
    },
    [],
    "non-production"
  ],
  [
    "json-pack-item:words-question-bank-v1.7.json::$.sets[1]",
    "json-pack-item",
    {
      "file": "content/words-question-bank-v1.7.json",
      "sidecar": "content/skill-links.v1.json",
      "path": "$.sets[1]",
      "sourceId": "words-question-bank-v1.7.json::$.sets[1]"
    },
    {
      "authority": "content/skill-links.v1.json",
      "declaration": "answer-bearing pack item classification",
      "exactSource": "words-question-bank-v1.7.json$.sets[1]"
    },
    "17741a5df2794ae92d638812715b759c45b0e35c87951bbd9b3420c6cb8fcf05",
    [
      "scripts/validate-content.mjs:answer-shape",
      "skill-links.v1:quarantine-reason"
    ],
    null,
    [
      "no-canonical-antonym-skill"
    ],
    "quarantined"
  ],
  [
    "json-pack-item:words-question-bank-v1.7.json::$.sets[2]",
    "json-pack-item",
    {
      "file": "content/words-question-bank-v1.7.json",
      "sidecar": "content/skill-links.v1.json",
      "path": "$.sets[2]",
      "sourceId": "words-question-bank-v1.7.json::$.sets[2]"
    },
    {
      "authority": "content/skill-links.v1.json",
      "declaration": "answer-bearing pack item classification",
      "exactSource": "words-question-bank-v1.7.json$.sets[2]"
    },
    "1d138510393c265293160e27464aba71600e140bf99fa7c0860f6aeff223d2c5",
    [
      "scripts/validate-content.mjs:answer-shape",
      "skill-links.v1:quarantine-reason"
    ],
    null,
    [
      "source-skill-content-mismatch-needs-review"
    ],
    "quarantined"
  ],
  [
    "json-pack-item:words-question-bank-v1.7.json::$.sets[3]",
    "json-pack-item",
    {
      "file": "content/words-question-bank-v1.7.json",
      "sidecar": "content/skill-links.v1.json",
      "path": "$.sets[3]",
      "sourceId": "words-question-bank-v1.7.json::$.sets[3]"
    },
    {
      "authority": "content/skill-links.v1.json",
      "declaration": "answer-bearing pack item classification",
      "exactSource": "words-question-bank-v1.7.json$.sets[3]"
    },
    "b3e840481e6fe8a2af2ef4a87590fdd1af0fbc8575b4b38315196121add1275a",
    [
      "scripts/validate-content.mjs:answer-shape",
      "skill-links.v1:quarantine-reason"
    ],
    null,
    [
      "no-canonical-homophone-skill"
    ],
    "quarantined"
  ],
  [
    "json-pack-item:words-question-bank-v1.7.json::$.sets[4]",
    "json-pack-item",
    {
      "file": "content/words-question-bank-v1.7.json",
      "sidecar": "content/skill-links.v1.json",
      "path": "$.sets[4]",
      "sourceId": "words-question-bank-v1.7.json::$.sets[4]"
    },
    {
      "authority": "content/skill-links.v1.json",
      "declaration": "answer-bearing pack item classification",
      "exactSource": "words-question-bank-v1.7.json$.sets[4]"
    },
    "e944b92374b2b725ef97c8a16d2bf2ef67e9e5034dc34f36ec74186e5c4e3c73",
    [
      "scripts/validate-content.mjs:answer-shape",
      "skill-links.v1:linked-taxonomy-metadata"
    ],
    {
      "version": "2.0",
      "skillId": "vocabulary-5-roots",
      "sourceSkillId": "roots",
      "subject": "vocabulary",
      "linkage": "linked"
    },
    [],
    "non-production"
  ],
  [
    "json-pack-item:words-question-bank-v1.9.json::$.sets[0]",
    "json-pack-item",
    {
      "file": "content/words-question-bank-v1.9.json",
      "sidecar": "content/skill-links.v1.json",
      "path": "$.sets[0]",
      "sourceId": "words-question-bank-v1.9.json::$.sets[0]"
    },
    {
      "authority": "content/skill-links.v1.json",
      "declaration": "answer-bearing pack item classification",
      "exactSource": "words-question-bank-v1.9.json$.sets[0]"
    },
    "00a293f6eb0b5230d8021786295ce8b9df596ff8652955b16efab8c85ee8deb8",
    [
      "scripts/validate-content.mjs:answer-shape",
      "skill-links.v1:linked-taxonomy-metadata"
    ],
    {
      "version": "2.0",
      "skillId": "vocabulary-5-roots",
      "sourceSkillId": "roots",
      "subject": "vocabulary",
      "linkage": "linked"
    },
    [],
    "non-production"
  ],
  [
    "json-pack-item:words-question-bank-v1.9.json::$.sets[1]",
    "json-pack-item",
    {
      "file": "content/words-question-bank-v1.9.json",
      "sidecar": "content/skill-links.v1.json",
      "path": "$.sets[1]",
      "sourceId": "words-question-bank-v1.9.json::$.sets[1]"
    },
    {
      "authority": "content/skill-links.v1.json",
      "declaration": "answer-bearing pack item classification",
      "exactSource": "words-question-bank-v1.9.json$.sets[1]"
    },
    "3ffd00729bf82fd2bb7c0d60fa9d748cdcc522aefae863e225a240f2ce3cf290",
    [
      "scripts/validate-content.mjs:answer-shape",
      "skill-links.v1:quarantine-reason"
    ],
    null,
    [
      "no-canonical-figurative-language-skill"
    ],
    "quarantined"
  ],
  [
    "json-pack-item:words-question-bank-v1.9.json::$.sets[2]",
    "json-pack-item",
    {
      "file": "content/words-question-bank-v1.9.json",
      "sidecar": "content/skill-links.v1.json",
      "path": "$.sets[2]",
      "sourceId": "words-question-bank-v1.9.json::$.sets[2]"
    },
    {
      "authority": "content/skill-links.v1.json",
      "declaration": "answer-bearing pack item classification",
      "exactSource": "words-question-bank-v1.9.json$.sets[2]"
    },
    "e1725ad0d715a349e1954c44d8152340995411bf878b9196ea12c9abb7d4efb4",
    [
      "scripts/validate-content.mjs:answer-shape",
      "skill-links.v1:quarantine-reason"
    ],
    null,
    [
      "source-skill-content-mismatch-needs-review"
    ],
    "quarantined"
  ]
];

  function deepFreeze(value) {
    if (!value || typeof value !== "object" || Object.isFrozen(value)) return value;
    Object.freeze(value);
    Object.values(value).forEach(deepFreeze);
    return value;
  }

  // Educator approvals retain their own reviewedDigest. Regenerating a source row cannot
  // carry an approval forward: it stays in the data for validation but is not eligible
  // until a reviewer signs the new digest.
  // Populate with: node scripts/review-content.mjs --reviewer <id> --role <role> --ids <file>
  const EDUCATOR_APPROVALS = {
  };

  // Reviewer findings are the negative half of the review, and they are data for the same
  // reason approvals are. A record an educator rejected must not be approvable and must
  // never become production-eligible, so a finding quarantines the record and blocks any
  // approval recorded earlier.
  // Written with: node scripts/review-content.mjs --reject --reason "<finding>" ...
  const REVIEWER_FINDINGS = {
  };

  function recordFromRow(row) {
    const [identity, kind, source, provenance, digest, evidence, taxonomy, quarantineReasons, runtimeStatus] = row;
    const finding = REVIEWER_FINDINGS[identity] || null;
    // A finding quarantines the record through the same path as an automated reason, so
    // every downstream rule (no approval, never production-eligible) applies unchanged.
    const rejectionReasons = finding ? [`reviewer-rejected: ${finding.reason}`] : [];
    const allQuarantineReasons = [...quarantineReasons, ...rejectionReasons];
    const quarantined = allQuarantineReasons.length > 0;
    const productionRegistry = kind === "registry-mission" && !quarantined;
    const recordedApproval = EDUCATOR_APPROVALS[identity] || null;
    const approval = !quarantined && recordedApproval?.reviewedDigest === digest ? recordedApproval : null;
    const productionEligible = productionRegistry || Boolean(approval);
    return {
      identity,
      kind,
      source,
      provenance,
      digest: {
        algorithm: "sha256",
        encoding: "hex",
        input: "canonical-json-source-value",
        value: digest,
      },
      verification: {
        status: "validated",
        mode: "programmatic",
        evidence,
      },
      taxonomy,
      educatorReview: approval
        ? { status: "approved", reviewer: approval.reviewer, reviewedAt: approval.reviewedAt, reviewedDigest: approval.reviewedDigest }
        : finding
          ? { status: "rejected", reviewer: finding.reviewer, reviewedAt: finding.rejectedAt }
          : { status: "pending-educator", reviewer: null, reviewedAt: null },
      reviewerFinding: finding
        ? { reviewer: finding.reviewer, rejectedAt: finding.rejectedAt, reason: finding.reason }
        : null,
      quarantine: {
        status: quarantined ? "quarantined" : "clear",
        reasons: allQuarantineReasons,
      },
      runtime: {
        status: productionEligible ? "production-reviewed" : runtimeStatus,
        prototype: !productionEligible,
        production: productionEligible,
      },
      promotion: {
        status: quarantined ? "quarantined" : productionEligible ? "production-reviewed" : "pending-educator",
        reasons: quarantined ? ["quarantine-active"] : productionEligible ? [] : ["educator-review-pending"],
      },
    };
  }

  const records = rows.map(recordFromRow);
  const recordByIdentity = new Map(records.map(record => [record.identity, record]));

  const manifest = deepFreeze({
    version: "3.3.0",
    manifestVersion: "3.3.0",
    schemaVersion: 1,
    digestContract: {
      algorithm: "sha256",
      encoding: "hex",
      input: "canonical-json-source-value",
      canonicalization: "JSON objects use lexicographically sorted keys; arrays preserve order.",
    },
    educatorReviewPolicy: {
      requiredForProduction: true,
      currentState: "pending-educator",
      approvalMetadata: ["reviewer.id", "reviewer.role", "reviewedAt", "reviewedDigest"],
    },
    coverage: {
      registryMissions: 30,
      generatedTemplates: 35,
      jsonPackItems: 40,
      linkedJsonPackItems: 17,
      quarantinedJsonPackItems: 23,
      totalRecords: 105,
    },
    records,
    approvals: EDUCATOR_APPROVALS,
    reviewerFindings: REVIEWER_FINDINGS,
  });

  function isObject(value) {
    return !!value && typeof value === "object" && !Array.isArray(value);
  }

  function nonEmpty(value) {
    return typeof value === "string" && value.trim().length > 0;
  }

  const SHA256_HEX = /^[0-9a-f]{64}$/;

  function resolveRecord(input) {
    return typeof input === "string" ? recordByIdentity.get(input) || null : input;
  }

  function suppliedDigest(options) {
    if (!isObject(options)) return null;
    return options.currentDigest ?? options.sourceDigest ?? options.digest ?? null;
  }

  function educatorReviewIssues(review, recordDigest) {
    if (!isObject(review)) return ["educator-review-metadata-invalid"];
    if (review.status === "approved") {
      const reviewer = isObject(review.reviewer) ? review.reviewer : review;
      const reviewerId = reviewer.id ?? review.reviewerId;
      const reviewerRole = reviewer.role ?? review.reviewerRole;
      const reviewedAt = reviewer.reviewedAt ?? review.reviewedAt;
      const metadataIssues = nonEmpty(reviewerId) && nonEmpty(reviewerRole) && nonEmpty(reviewedAt)
        ? []
        : ["educator-review-metadata-invalid"];
      if (metadataIssues.length > 0) return metadataIssues;
      if (!SHA256_HEX.test(review.reviewedDigest || "")) return ["educator-review-digest-invalid"];
      return review.reviewedDigest === recordDigest ? [] : ["educator-review-digest-mismatch"];
    }
    if (review.status === "pending-educator") {
      return review.reviewer === null && review.reviewedAt === null
        ? []
        : ["educator-review-metadata-invalid"];
    }
    return ["educator-review-state-invalid"];
  }

  function uniqueReasons(reasons) {
    return [...new Set(reasons)];
  }

  function evaluateReview(input, options = {}, gate = "production") {
    const record = resolveRecord(input);
    if (!record) {
      return { gate, recordIdentity: null, eligible: false, reasons: ["record-not-found"] };
    }

    const reasons = [];
    const actualDigest = suppliedDigest(options);
    if (record.digest?.algorithm !== "sha256" || record.digest?.encoding !== "hex" || !/^[0-9a-f]{64}$/.test(record.digest?.value || "")) {
      reasons.push("digest-contract-invalid");
    }
    if (!nonEmpty(actualDigest)) reasons.push("source-digest-not-supplied");
    else if (actualDigest !== record.digest?.value) reasons.push("source-digest-mismatch");

    if (!isObject(record.source) || !nonEmpty(record.source.file) || !nonEmpty(record.source.path)) {
      reasons.push("provenance-source-missing");
    }
    if (!isObject(record.provenance) || !nonEmpty(record.provenance.authority) || !nonEmpty(record.provenance.exactSource)) {
      reasons.push("provenance-metadata-missing");
    }
    if (record.verification?.status !== "validated" || record.verification?.mode !== "programmatic") {
      reasons.push("programmatic-verification-missing");
    }
    if (!Array.isArray(record.verification?.evidence) || record.verification.evidence.length === 0) {
      reasons.push("verification-evidence-missing");
    }
    if (record.quarantine?.status !== "clear" || !Array.isArray(record.quarantine?.reasons) || record.quarantine.reasons.length !== 0) {
      reasons.push("quarantine-active");
    }
    reasons.push(...educatorReviewIssues(record.educatorReview, record.digest?.value));

    const productionRegistry = record.kind === "registry-mission"
      && record.runtime?.status === "production-reviewed"
      && record.runtime?.prototype === false
      && record.runtime?.production === true
      && record.promotion?.status === "production-reviewed";
    if (gate === "internal-review") {
      if (!productionRegistry) {
        if (record.runtime?.prototype !== true) reasons.push("record-is-not-a-prototype");
        if (!["internal-review", "non-production"].includes(record.runtime?.status)) reasons.push("runtime-not-internal-review");
        if (record.runtime?.production === true) reasons.push("prototype-marked-production");
      }
    } else {
      if (!productionRegistry && record.educatorReview?.status !== "approved") reasons.push("educator-review-required");
    }

    return {
      gate,
      recordIdentity: record.identity || null,
      eligible: uniqueReasons(reasons).length === 0,
      reasons: uniqueReasons(reasons),
    };
  }

  function getReviewManifest() {
    return manifest;
  }

  function getReviewRecord(identity) {
    return recordByIdentity.get(String(identity)) || null;
  }

  function evaluateReviewRecord(input, options = {}) {
    return evaluateReview(input, options, "production");
  }

  function evaluateInternalReviewGate(input, options = {}) {
    return evaluateReview(input, options, "internal-review");
  }

  function evaluateProductionGate(input, options = {}) {
    return evaluateReview(input, options, "production");
  }

  function evaluatePromotionGate(input, options = {}) {
    const gate = options && options.gate === "internal-review" ? "internal-review" : "production";
    return evaluateReview(input, options, gate);
  }

  return Object.freeze({
    manifest,
    records: manifest.records,
    approvals: EDUCATOR_APPROVALS,
    reviewerFindings: REVIEWER_FINDINGS,
    getReviewManifest,
    getReviewRecord,
    evaluateReview,
    evaluateReviewRecord,
    evaluateInternalReviewGate,
    evaluateProductionGate,
    evaluatePromotionGate,
  });
});
