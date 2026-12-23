export const site = "https://ruankao.eu.org";
export const siteName = "软考通关宝典";
export const homeTitle = "2027 年上半年软考报名入口、科目选择与备考指南";
export const homeDescription = "准备参加 2027 年上半年软考？查看初级、中级、高级资格介绍，对照网络工程师、信息系统项目管理师等科目的备考指南、历年试题和视频教程。通过官方入口核对报名通知、打印准考证、查询成绩和证书，并按个人考试时间设置倒计时。";

export const official = {
  site: "https://www.ruankao.org.cn/",
  plan: "https://www.ruankao.org.cn/exam/plan.html",
  registration: "https://bm.ruankao.org.cn/sign/welcome",
  ticket: "https://bm.ruankao.org.cn/shortCut/searchCard",
  results: "https://bm.ruankao.org.cn/index.php/query/score",
  certificate: "https://bm.ruankao.org.cn/index.php/query/certificate",
};

export const subjects = [
  {
    level: "中级", name: "网络工程师", href: "/docs/mid-level/wlgcs",
    practice: "拿一张网络拓扑图，标明每个子网的地址范围、默认网关和路由。遇到两台主机不通，先判断是否跨网段，再逐跳检查路径。",
  },
  {
    level: "中级", name: "系统集成项目管理工程师", href: "/docs/mid-level/xxxtxmgls",
    practice: "用一次客户临时增加需求的场景练习变更管理。列出受影响的交付物，估算工期和成本，再写清审批与跟踪步骤。",
  },
  {
    level: "高级", name: "信息系统项目管理师", href: "/docs/high-level/xxxtxmgls",
    practice: "从自己参与的项目中选一项具体风险。用项目背景、判断依据、应对措施和实际结果写一段论文素材，再检查它是否回应题目。",
  },
  {
    level: "高级", name: "网络规划设计师", href: "/docs/high-level/wlghsjs",
    practice: "以两栋办公楼互联为例，先写清带宽、故障恢复时间和预算要求。画出两种可行拓扑，再说明单条链路故障时流量如何切换。",
  },
];

export const questions = [
  {
    id: "registration",
    question: "2027 年上半年软考什么时候报名，在哪里报名？",
    answer: "各考区分别公布报名和缴费时间。先在中国计算机技术职业资格网查看当期考试安排，再进入报名系统选择考区，核对当地简章中的报考条件、审核方式和缴费截止时间。提交信息后还要确认报名状态。",
    links: [["考试通知", official.site], ["全国报名入口", official.registration]],
  },
  {
    id: "exam-time",
    question: "怎样确认自己的考试日期和场次？",
    answer: "全国考试安排给出考试时间范围。同一资格可能分批考试，个人的考试日期、开考时间、考点和入场要求以准考证及考区最新通知为准。拿到准考证后，可以用北京时间设置个人倒计时。",
    links: [["准考证打印", official.ticket], ["查看倒计时", "/countdown"]],
  },
  {
    id: "qualifications",
    question: "第一次备考，如何选择级别和科目？",
    answer: "软考是计算机技术与软件专业技术资格（水平）考试，分初级、中级和高级。先确认本期考区开考的资格，再结合工作方向和大纲选科。例如，做网络运维可以对照网络工程师大纲，负责项目管理可以比较系统集成项目管理工程师与信息系统项目管理师的考试要求。",
    links: [["初级", "/docs/low-level"], ["中级", "/docs/mid-level"], ["高级", "/docs/high-level"]],
  },
  {
    id: "past-papers",
    question: "往年的题目和视频在 2027 年还能用吗？",
    answer: "先把历年考点与现行大纲逐项对照。保留仍然适用的基础知识和解题练习，单独复核变动过的标准、教材版本、考试方式和科目时长。报名费、考试日期和合格标准请查当期官方公告。",
    links: [["备考指南", "/guides/Exam-Preparation-Guide"], ["历年视频", "/videos"]],
  },
  {
    id: "results",
    question: "软考成绩和证书去哪里查？",
    answer: "中国计算机技术职业资格网分别提供成绩查询和证书查询。两项服务的开放时间可能不同，成绩公布后若暂时没有证书信息，可再查看考区的证书办理通知。只在官方网站输入身份信息。",
    links: [["成绩查询", official.results], ["证书查询", official.certificate]],
  },
];
