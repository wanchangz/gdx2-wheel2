export const groups = [
  {
    "key": "axle",
    "id": "E04",
    "roles": [
      "shaft",
      "end"
    ],
    "label": "主轴",
    "color": "#9daebc",
    "count": "1 根",
    "note": "沿侧视方向展开，观察主轴穿过轮毂内孔的关系。"
  },
  {
    "key": "hub",
    "id": "E04",
    "roles": [
      "hub",
      "collar"
    ],
    "label": "轮毂与轴环",
    "color": "#485361",
    "count": "1 组",
    "note": "深色轮毂两端的轴环随轮毂一起后移，露出主轴。"
  },
  {
    "key": "plates",
    "id": "E05",
    "roles": [
      "plate",
      "trim",
      "studs"
    ],
    "label": "前后轮板",
    "color": "#567E9D",
    "count": "2 片",
    "note": "两片轮板沿轴线分开。透过观察窗可辨认模盒中线和两边的隔板。"
  },
  {
    "key": "dividers",
    "id": "E05",
    "roles": [
      "divider"
    ],
    "label": "工位隔板",
    "color": "#2b646b",
    "count": "8 块",
    "note": "隔板均分相邻工位的 45° 夹角，与两侧的模盒中线各相差 22.5°。"
  },
  {
    "key": "pockets",
    "id": "E35",
    "roles": [
      "pocket",
      "caps"
    ],
    "label": "模盒",
    "color": "#b8c7d0",
    "count": "8 组",
    "note": "两侧壁和底座形成开口朝外的凹槽。选一个工位单独查看，旋转到背面观察支脚。"
  },
  {
    "key": "tool",
    "id": "E06",
    "roles": [
      "blade"
    ],
    "label": "折叠铲板",
    "color": "#D16A39",
    "count": "4 件",
    "note": "四块铲板停在不同的圆周角度，铲板与导轨沿轴向错开。"
  },
  {
    "key": "fixture",
    "id": "E47",
    "roles": [
      "guide"
    ],
    "label": "弧形导轨",
    "color": "#596a79",
    "count": "2 条",
    "note": "导轨环抱上半圈，沿主轴方向分开后可以看到铲板通过的空隙。"
  },
  {
    "key": "load",
    "id": "E36",
    "roles": [
      "sample",
      "strip"
    ],
    "label": "铝箔包",
    "color": "#bfcfdf",
    "count": "5 件",
    "note": "E37 为包体表面的窄条标记。五件铝箔包位于上半圈，窄条贴在外表面，随包体一同移出。",
    "related": [
      "E37"
    ]
  }
];

const phases = ["接料", "初折", "上弧", "整边", "出包", "回程", "回程", "返回"];
const loaded = new Set([1, 2, 3, 4, 5]);
export function stationInfo(n) {
  const angle = (180 - 45 * (n - 1) + 360) % 360;
  const rest = loaded.has(n) ? '示例中，这个模盒内放有物料。' : '示例中，这个模盒为空。';
  return {
    label:String(n).padStart(2,'0') + ' · ' + phases[n-1],
    angle, note:rest + '工位编号表示固定方向。模盒随轮顺时针转过 45° 后到达下一工位。',
  };
}
