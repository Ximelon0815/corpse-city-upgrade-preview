"use strict";

const items = {
  "machineParts": {
    "name": "机械零件",
    "icon": "machine_parts"
  },
  "scrapElectronics": {
    "name": "电子废料",
    "icon": "electric_scrap"
  },
  "insulatedCable": {
    "name": "绝缘电缆",
    "icon": "insulated_copper_wire"
  },
  "brassSheet": {
    "name": "黄铜板",
    "icon": "brass_sheet"
  },
  "generator": {
    "name": "发电机",
    "icon": "generator"
  },
  "press": {
    "name": "动力冲压机",
    "icon": "mechanical_press"
  },
  "basin": {
    "name": "搅拌盆",
    "icon": "basin"
  },
  "mixer": {
    "name": "动力搅拌器",
    "icon": "mechanical_mixer"
  },
  "depot": {
    "name": "置物台",
    "icon": "depot"
  },
  "kelp": {
    "name": "干海带",
    "icon": "dried_kelp"
  },
  "capacitor": {
    "name": "电容",
    "icon": "power_cell"
  },
  "medicineBox": {
    "name": "药盒",
    "icon": "generic_medicine_box"
  },
  "bandage": {
    "name": "消毒绷带",
    "icon": "bandage_sterilized"
  },
  "rottenFlesh": {
    "name": "腐肉",
    "icon": "rotten_flesh"
  },
  "water": {
    "name": "纯净水",
    "icon": "purified_water"
  },
  "goldenApple": {
    "name": "金苹果",
    "icon": "golden_apple"
  },
  "medkit": {
    "name": "医疗包",
    "icon": "medkit"
  },
  "totem": {
    "name": "不死图腾",
    "icon": "totem_of_undying"
  },
  "enchantedApple": {
    "name": "附魔金苹果",
    "icon": "enchanted_golden_apple"
  },
  "scrapBlock": {
    "name": "废铁块",
    "icon": "scrap_metal_block"
  },
  "plasticSheet": {
    "name": "塑料板",
    "icon": "plastic_plate"
  }
};

const choiceSets = {
  "ammunition": {
    "label": "指定一种子弹产线",
    "description": "机械二级指定其中一种产线，设施放在据点内。",
    "options": [
      {
        "name": "手枪子弹",
        "icon": "ammo-pistol"
      },
      {
        "name": "步枪子弹",
        "icon": "ammo-rifle"
      },
      {
        "name": "霰弹枪子弹",
        "icon": "ammo-shotgun"
      }
    ]
  },
  "medicalSupplies": {
    "label": "每日可选一项",
    "options": [
      {
        "name": "医疗包",
        "icon": "medkit",
        "quantity": 1
      },
      {
        "name": "消毒绷带",
        "icon": "bandage_sterilized",
        "quantity": 7
      },
      {
        "name": "肾上腺素",
        "icon": "adrenaline",
        "quantity": 3
      }
    ]
  },
  "loot": {
    "label": "指定一种战利品列表",
    "description": "生肉、水果等冷藏食物不可指定。",
    "options": [
      {
        "name": "食物",
        "icon": "wheat"
      },
      {
        "name": "可拆解物",
        "icon": "scrap_metal_block"
      },
      {
        "name": "工具",
        "icon": "iron_pickaxe"
      },
      {
        "name": "医疗",
        "icon": "medkit"
      },
      {
        "name": "杂物",
        "icon": "paper"
      }
    ]
  }
};

const branches = [
  {
    "key": "mechanical",
    "name": "机械",
    "icon": "mechanical_crafter",
    "description": "机械动力产线设施放置于据点内。",
    "upgrades": [
      {
        "tier": 1,
        "title": "5×4 动力合成器",
        "summary": "放置一组动力合成器",
        "icon": "mechanical_crafter",
        "description": "在据点放置一组 5×4 动力合成器。",
        "requirements": [
          [
            "machineParts",
            16
          ],
          [
            "scrapElectronics",
            16
          ],
          [
            "insulatedCable",
            16
          ],
          [
            "brassSheet",
            16
          ],
          [
            "generator",
            1
          ]
        ]
      },
      {
        "tier": 2,
        "title": "子弹产线",
        "summary": "三类子弹产线选一",
        "icon": "ammo-rifle",
        "choices": "ammunition",
        "description": "在据点放置一条指定的子弹产线，可选手枪子弹、步枪子弹或霰弹枪子弹。",
        "requirements": [
          [
            "press",
            4
          ],
          [
            "basin",
            4
          ],
          [
            "mixer",
            4
          ],
          [
            "depot",
            4
          ],
          [
            "kelp",
            16
          ],
          [
            "capacitor",
            16
          ],
          [
            "insulatedCable",
            16,
            "绝缘线缆"
          ],
          [
            "brassSheet",
            16
          ]
        ]
      }
    ]
  },
  {
    "key": "medical",
    "name": "救护",
    "icon": "medkit",
    "description": "为所属队伍恢复生命，救援在野外倒下的成员。",
    "upgrades": [
      {
        "tier": 1,
        "title": "每日医疗补给",
        "summary": "每日指定一种用品",
        "icon": "medkit",
        "choices": "medicalSupplies",
        "description": "据点所属队伍每日可指定领取下列医疗用品中的一项。",
        "requirements": [
          [
            "medicineBox",
            5
          ],
          [
            "bandage",
            15
          ],
          [
            "rottenFlesh",
            64
          ],
          [
            "water",
            16
          ]
        ]
      },
      {
        "tier": 2,
        "title": "队伍救援",
        "summary": "次日复活一名队员",
        "icon": "totem_of_undying",
        "description": "提交救援材料后，于次日复活队伍内一名玩家。",
        "requirements": [
          [
            "goldenApple",
            5
          ],
          [
            "medkit",
            5
          ],
          [
            "totem",
            1
          ]
        ],
        "rescue": [
          "enchantedApple",
          1
        ]
      }
    ]
  },
  {
    "key": "production",
    "name": "生产",
    "icon": "scrap_metal_block",
    "description": "稳定供应有大量需求的基础材料。",
    "upgrades": [
      {
        "tier": 1,
        "title": "战利品生产",
        "summary": "每日 15 个物品起",
        "icon": "scrap_metal_block",
        "choices": "loot",
        "description": "每天从指定类别的战利品列表随机产出 15 个物品，出货率沿用该战利品表。",
        "requirements": [
          [
            "scrapBlock",
            20
          ],
          [
            "plasticSheet",
            20
          ],
          [
            "machineParts",
            5
          ],
          [
            "scrapElectronics",
            5
          ]
        ],
        "expansion": {
          "cost": 5,
          "limit": 2,
          "base": 15,
          "amount": 10,
          "unit": "个 / 日",
          "description": "每 5 个机械零件增加 10 个每日战利品，最多两次。"
        }
      },
      {
        "tier": 2,
        "title": "自动收集器",
        "summary": "次日收集 7–14 份",
        "icon": "hopper",
        "description": "放入任意一种可拆解物，次日获得随机 7 到 14 份相同物品。",
        "requirements": [
          [
            "machineParts",
            10
          ],
          [
            "scrapElectronics",
            10
          ],
          [
            "scrapBlock",
            25
          ],
          [
            "plasticSheet",
            30
          ]
        ],
        "expansion": {
          "cost": 15,
          "limit": 2,
          "base": 1,
          "amount": 1,
          "unit": "个槽位",
          "description": "每 15 个机械零件增加 1 个可拆解物槽位，最多两次。"
        }
      }
    ]
  }
];

const tierNames = {
  "1": "一级",
  "2": "二级"
};
