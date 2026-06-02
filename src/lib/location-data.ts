// ============================================================
// 中国省份 / 城市数据（用于级联选择器）
// ============================================================

export interface City {
  name: string;
  /** 常见 / 知名区域（可选，用于更精确的定位） */
  districts?: string[];
}

export interface Province {
  name: string;
  cities: City[];
}

export const PROVINCES: Province[] = [
  {
    name: "北京",
    cities: [
      { name: "东城区" },
      { name: "西城区" },
      { name: "朝阳区" },
      { name: "海淀区" },
      { name: "丰台区" },
      { name: "石景山区" },
      { name: "通州区" },
      { name: "大兴区" },
      { name: "昌平区" },
      { name: "顺义区" },
    ],
  },
  {
    name: "上海",
    cities: [
      { name: "黄浦区" },
      { name: "徐汇区" },
      { name: "长宁区" },
      { name: "静安区" },
      { name: "普陀区" },
      { name: "虹口区" },
      { name: "杨浦区" },
      { name: "浦东新区" },
      { name: "闵行区" },
      { name: "宝山区" },
    ],
  },
  {
    name: "天津",
    cities: [
      { name: "和平区" },
      { name: "河东区" },
      { name: "河西区" },
      { name: "南开区" },
      { name: "河北区" },
      { name: "滨海新区" },
    ],
  },
  {
    name: "重庆",
    cities: [
      { name: "渝中区" },
      { name: "江北区" },
      { name: "沙坪坝区" },
      { name: "九龙坡区" },
      { name: "南岸区" },
      { name: "渝北区" },
      { name: "万州区" },
      { name: "涪陵区" },
    ],
  },
  {
    name: "广东",
    cities: [
      { name: "广州" },
      { name: "深圳" },
      { name: "东莞" },
      { name: "佛山" },
      { name: "珠海" },
      { name: "中山" },
      { name: "惠州" },
      { name: "汕头" },
      { name: "湛江" },
      { name: "江门" },
      { name: "茂名" },
      { name: "肇庆" },
    ],
  },
  {
    name: "浙江",
    cities: [
      { name: "杭州" },
      { name: "宁波" },
      { name: "温州" },
      { name: "绍兴" },
      { name: "嘉兴" },
      { name: "金华" },
      { name: "台州" },
      { name: "湖州" },
      { name: "义乌" },
    ],
  },
  {
    name: "江苏",
    cities: [
      { name: "南京" },
      { name: "苏州" },
      { name: "无锡" },
      { name: "常州" },
      { name: "南通" },
      { name: "徐州" },
      { name: "扬州" },
      { name: "镇江" },
      { name: "盐城" },
      { name: "淮安" },
    ],
  },
  {
    name: "福建",
    cities: [
      { name: "福州" },
      { name: "厦门" },
      { name: "泉州" },
      { name: "漳州" },
      { name: "莆田" },
      { name: "龙岩" },
    ],
  },
  {
    name: "四川",
    cities: [
      { name: "成都" },
      { name: "绵阳" },
      { name: "德阳" },
      { name: "宜宾" },
      { name: "南充" },
      { name: "泸州" },
      { name: "乐山" },
      { name: "自贡" },
    ],
  },
  {
    name: "湖北",
    cities: [
      { name: "武汉" },
      { name: "襄阳" },
      { name: "宜昌" },
      { name: "荆州" },
      { name: "黄石" },
      { name: "十堰" },
    ],
  },
  {
    name: "湖南",
    cities: [
      { name: "长沙" },
      { name: "株洲" },
      { name: "湘潭" },
      { name: "衡阳" },
      { name: "岳阳" },
      { name: "常德" },
    ],
  },
  {
    name: "山东",
    cities: [
      { name: "济南" },
      { name: "青岛" },
      { name: "烟台" },
      { name: "潍坊" },
      { name: "临沂" },
      { name: "淄博" },
      { name: "济宁" },
    ],
  },
  {
    name: "河南",
    cities: [
      { name: "郑州" },
      { name: "洛阳" },
      { name: "开封" },
      { name: "南阳" },
      { name: "新乡" },
      { name: "安阳" },
    ],
  },
  {
    name: "河北",
    cities: [
      { name: "石家庄" },
      { name: "唐山" },
      { name: "保定" },
      { name: "邯郸" },
      { name: "廊坊" },
      { name: "秦皇岛" },
    ],
  },
  {
    name: "安徽",
    cities: [
      { name: "合肥" },
      { name: "芜湖" },
      { name: "蚌埠" },
      { name: "马鞍山" },
      { name: "安庆" },
      { name: "黄山" },
    ],
  },
  {
    name: "江西",
    cities: [
      { name: "南昌" },
      { name: "九江" },
      { name: "赣州" },
      { name: "景德镇" },
      { name: "上饶" },
    ],
  },
  {
    name: "陕西",
    cities: [
      { name: "西安" },
      { name: "咸阳" },
      { name: "宝鸡" },
      { name: "渭南" },
      { name: "延安" },
    ],
  },
  {
    name: "辽宁",
    cities: [
      { name: "沈阳" },
      { name: "大连" },
      { name: "鞍山" },
      { name: "锦州" },
      { name: "抚顺" },
    ],
  },
  {
    name: "广西",
    cities: [
      { name: "南宁" },
      { name: "桂林" },
      { name: "柳州" },
      { name: "北海" },
      { name: "梧州" },
    ],
  },
  {
    name: "云南",
    cities: [
      { name: "昆明" },
      { name: "大理" },
      { name: "丽江" },
      { name: "曲靖" },
      { name: "红河" },
    ],
  },
  {
    name: "贵州",
    cities: [
      { name: "贵阳" },
      { name: "遵义" },
      { name: "安顺" },
      { name: "黔东南" },
    ],
  },
  {
    name: "山西",
    cities: [
      { name: "太原" },
      { name: "大同" },
      { name: "临汾" },
      { name: "运城" },
    ],
  },
  {
    name: "吉林",
    cities: [
      { name: "长春" },
      { name: "吉林" },
      { name: "延吉" },
    ],
  },
  {
    name: "黑龙江",
    cities: [
      { name: "哈尔滨" },
      { name: "大庆" },
      { name: "齐齐哈尔" },
      { name: "牡丹江" },
    ],
  },
  {
    name: "甘肃",
    cities: [
      { name: "兰州" },
      { name: "敦煌" },
      { name: "天水" },
    ],
  },
  {
    name: "海南",
    cities: [
      { name: "海口" },
      { name: "三亚" },
      { name: "万宁" },
    ],
  },
  {
    name: "内蒙古",
    cities: [
      { name: "呼和浩特" },
      { name: "包头" },
      { name: "赤峰" },
    ],
  },
  {
    name: "新疆",
    cities: [
      { name: "乌鲁木齐" },
      { name: "喀什" },
      { name: "伊犁" },
    ],
  },
  {
    name: "西藏",
    cities: [
      { name: "拉萨" },
      { name: "日喀则" },
    ],
  },
  {
    name: "宁夏",
    cities: [
      { name: "银川" },
      { name: "中卫" },
    ],
  },
  {
    name: "青海",
    cities: [
      { name: "西宁" },
      { name: "格尔木" },
    ],
  },
  {
    name: "香港",
    cities: [{ name: "香港岛" }, { name: "九龙" }, { name: "新界" }],
  },
  {
    name: "澳门",
    cities: [{ name: "澳门半岛" }, { name: "氹仔" }],
  },
  {
    name: "台湾",
    cities: [
      { name: "台北" },
      { name: "高雄" },
      { name: "台中" },
      { name: "台南" },
    ],
  },
];

/** 根据省份名获取城市列表 */
export function getCitiesByProvince(provinceName: string): City[] {
  const province = PROVINCES.find((p) => p.name === provinceName);
  return province?.cities ?? [];
}
