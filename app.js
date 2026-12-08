const content = document.querySelector('#content');
const toast = document.querySelector('#toast');
const state = { reviewPage: 1, aftersalesPage: 1 };

const reviewData = [
  [1288,'测试1231','售后问卷','满意度'], [1284,'测试202609141050','销售问卷','满意度'],
  [1283,'测试202609141050','销售问卷','满意度'], [1282,'测试202609141050','销售问卷','满意度'],
  [1281,'测试202609141050','销售问卷','满意度'], [1280,'测试202609140937','售后问卷','满意度'],
  [1279,'专营店点评内容测试问卷6','售后问卷','满意度'], [1278,'专营店点评内容测试问卷5','售后问卷','满意度'],
  [1277,'专营店点评内容测试问卷4','售后问卷','满意度'], [1276,'售后问卷测试2026年6月18日10:16:32','售后问卷','满意度'],
  [1275,'售后问卷测试2026年6月18日10:16:32','售后问卷','满意度'], [1274,'测试','销售问卷','满意度'],
  [1273,'售后问卷测试2026年5月28日09:05:55','售后问卷','满意度'], [1270,'测试','销售问卷','满意度'],
  [1266,'示例服务体验B卷','售后问卷','满意度'], [1264,'示例售后A卷','售后问卷','满意度'],
  [1263,'示例服务体验A卷','售后问卷','满意度'], [1260,'示例交车满意度A卷','交车','满意度'],
  [1259,'示例交车满意度B卷','交车','满意度'], [1257,'示例试驾服务满意度','试乘试驾','满意度'],
  [1256,'专营店服务满意度调查','售后问卷','满意度'], [1255,'新车交付体验调查','交车','满意度']
];

const aftersalesData = [
  [2536,'测试1231','测试1231','售后问卷','首次推送','-','开启中'],
  [2530,'测试6','专营店点评内容测试问卷5','售后问卷','首次推送','-','未开启'],
  [2529,'测试5','专营店点评内容测试问卷5','售后问卷','首次推送','-','未开启'],
  [2528,'测试4','专营店点评内容测试问卷5','售后问卷','首次推送','2026-08-25 15:16:00','已完成'],
  [2527,'测试3','专营店点评内容测试问卷4','售后问卷','首次推送','-','已完成'],
  [2526,'测试2','专营店点评内容测试问卷4','售后问卷','首次推送','-','已完成'],
  [2525,'点评数据1','专营店点评内容测试问卷4','售后问卷','首次推送','-','已完成'],
  [2524,'测试','售后问卷测试2026年6月18日10:16:32','售后问卷','首次推送','-','未开启'],
  [2523,'售后问卷测试2026年5月28日09:50:54','售后问卷测试2026年5月28日09:05:55','售后问卷','首次推送','2026-05-28 09:00:00','未开启'],
  [2522,'售后问卷测试2026年5月28日09:24:53','售后问卷测试2026年5月28日09:05:55','售后问卷','首次推送','2026-05-28 09:00:00','未开启'],
  [2521,'售后问卷测试2026年5月28日09:05:55','售后问卷测试2026年5月28日09:05:55','售后问卷','首次推送','2026-05-28 09:00:00','未开启'],
  [2512,'示例服务体验B卷测试1','示例服务体验B卷','售后问卷','首次推送','-','未开启'],
  [2505,'示例服务回访','示例服务体验A卷','售后问卷','首次推送','2026-01-01 09:00:00','开启中'],
  [2504,'示例售后A卷','示例售后A卷','售后问卷','首次推送','2026-01-01 19:00:00','开启中'],
  [2503,'测试2','测试2','售后问卷','首次推送','-','未开启'],
  [2497,'26年售后满意度调查问卷B卷','服务体验反馈B卷（勿动）','售后问卷','首次推送','2026-01-01 09:00:00','开启中'],
  [2495,'服务体验反馈B卷(勿动)2','服务体验反馈B卷（勿动）','售后问卷','首次推送','-','已完成'],
  [2494,'服务体验反馈B卷（勿动）','服务体验反馈B卷（勿动）','售后问卷','首次推送','-','已完成'],
  [2489,'售后问卷有效期测试2','售后问卷有效期测试2','售后问卷','首次推送','-','已完成'],
  [2483,'测试2602090839','测试2602090839','售后问卷','首次推送','-','未开启'],
  [2481,'客户回访测试','服务体验问卷','售后问卷','再次推送','-','未开启']
];

const detailGroups = [
  ['推送消息',['推送id','推送任务id','推送渠道','推送状态','推送时间','该推送是否被忽略','错误信息']],
  ['微信个人信息',['unionId','one_id','E3S用户姓名','E3S手机号码','会员系统姓名','会员系统手机号码']],
  ['车主个人信息',['客户名称','车主手机号','车主性别','车主年龄','身份证地址','车牌号','车辆VIN码','车辆品牌','订单类型','是否认证','认证时间','是否投诉用户','厂家卡级别','厂家卡级别','是否勾选感心服务','是否与车联网用户','回厂时间']],
  ['报修人信息',['报修人姓名','报修人电话','报修人时间']],
  ['保险事件',['结算状态','维修结算单编号','维修结算日期','维修结算专营店简称','维修结算专营店编码','维修专营店品牌','服务单号','行驶里程数','服务顾问','业务类型','是否二网客户','上门取送车','是否星光星期五','是否服务快捷','服务快捷','SA工号','应收费用','实收费用','交车日期','商业险保单号','商业险签单日期','商业险起保日期','商业险终保日期','商业险保险公司','承保性质','保险代办方式','续保状态','是否事故车','理赔状态','随付保险公司','事故责任','出险日期','接车日期','定损日期','完工日期']]
];

const reviewDetailGroups = [
  ['推送消息',['推送任务id','点评方式','推送状态','推送时间','点评时间','申诉结果','该推送是否被忽略']],
  ['微信个人信息',['union_id','one_id','E3S用户姓名','E3S手机号码','会员系统姓名','会员系统手机号码']],
  ['车主个人信息',['客户名称','车主手机号','车主性别','车主年龄','身份证地址','车牌号','车辆品牌','车辆VIN码','订单类型','是否认证','认证时间','是否投诉用户','厂家卡级别','是否勾选感心服务','是否5年双保用户','回厂时间']],
  ['报修人信息',['报修人姓名','报修人电话','报修人时间','结算状态','维修结算单编号','维修结算日期','维修结算专营店简称','维修结算专营店编码','维修专营店品牌','服务单号','行驶里程数','服务顾问','业务类型','是否二网客户','上门取送车','是否星光星期五','是否服务快线','服务快线','SA工号','应收费用','实收费用','交车日期']],
  ['保险事件',['商业险保单号','商业险签单日期','商业险起保日期','商业险终保日期','商业险投保公司','承保性质','保险代办方式','续保状态','是否事故车','理赔状态','理赔状态','赔付保险公司','事故责任','出险日期','接车日期','定损日期','完工日期']],
  ['问卷答案详情',['整体体验：','维修时长：','费用解释：','客休服务：','服务态度：','标签题','填空题','专营店一次性解决了车辆的所有问题：','多选题','填空题','被关联的十分题','被关联的十分题','被关联的三分题','被关联的五分题','被关联的五分题','被关联关联的五分题','单项填空题（1~10字）','单选题（选否出现填空题）','被单选题关联的填空题（1~1000字）','单选题（选否出现单项填空题）','单项填空题','文件上传题（最大上传9个）','评分题（3分显示关联的问卷上传题）','文件上传题（最大上传9个）']]
];

const detailRows = [1, 2, 3, 4].map(n => ({
  推送id: String(910000 + n),
  推送任务id: '2536',
  推送渠道: '微信',
  推送状态: '未推送',
  该推送是否被忽略: '否',
  unionId: `demo-union-${n}`,
  one_id: `demo-one-${n}`,
  会员系统手机号码: `000****000${n}`,
  客户名称: `示例客户 ${n}`,
  车牌号: `示例牌照-${n}`,
  车辆VIN码: `DEMO-VIN-${n}`,
  车辆品牌: '示例车型',
  报修人姓名: `示例客户 ${n}`,
  维修结算单编号: `DEMO-ORDER-${n}`,
  维修结算专营店简称: '演示专营店',
  应收费用: '0.00',
  实收费用: '0.00'
}));

const reviewDetailRow = {
  ...detailRows[0],
  推送任务id: '2537',
  union_id: 'demo-union-review',
  one_id: 'demo-one-review',
  点评方式: '小程序',
  推送状态: '推送成功',
  推送时间: '2026-12-08 16:07:13',
  点评时间: '2026-12-08 16:09:27',
  申诉结果: '有效点评',
  该推送是否被忽略: '0',
  answers: [
    '5','4','3','2','1','休息区体验','希望增加座椅','否','主动沟通、交车说明','维修进度提醒',
    '10','9','3','4','4','4','服务满意','是','希望缩短等待时间','否','建议增加提醒','__IMAGE__','5','__IMAGE__'
  ]
};

function showToast(message) {
  toast.textContent = message; toast.classList.add('show');
  clearTimeout(showToast.timer); showToast.timer = setTimeout(() => toast.classList.remove('show'), 1800);
}

function pageTemplate(name) {
  const template = document.querySelector(`#${name}-template`);
  content.replaceChildren(template.content.cloneNode(true));
}

function setActiveNav(page) {
  document.querySelectorAll('.nav-item').forEach(btn => btn.classList.toggle('active', btn.dataset.page === page));
}

function pagination(container, total, page, onChange) {
  const perPage = 20, pages = Math.max(1, Math.ceil(total / perPage));
  const shown = Array.from({length: Math.min(5,pages)}, (_,i)=>i+1);
  const range = total ? `第 ${(page - 1) * perPage + 1}-${Math.min(page * perPage, total)} 条/总共 ${total} 条` : '总共 0 条';
  container.innerHTML = `<span>${range}</span><button aria-label="上一页" data-p="${page - 1}" ${page === 1 ? 'disabled' : ''}>‹</button>${shown.map(p=>`<button class="${p===page?'active':''}" data-p="${p}">${p}</button>`).join('')}${pages>5?`<span>…</span><button data-p="${pages}">${pages}</button>`:''}<button aria-label="下一页" data-p="${page + 1}" ${page === pages ? 'disabled' : ''}>›</button><select aria-label="每页条数"><option>20 条/页</option></select>`;
  container.querySelectorAll('[data-p]').forEach(btn => btn.addEventListener('click', () => onChange(Number(btn.dataset.p))));
}

function renderReview() {
  pageTemplate('review'); setActiveNav('review');
  const tbody = document.querySelector('#reviewRows');
  const draw = () => {
    const title = document.querySelector('#reviewTitle').value.trim().toLowerCase();
    const id = document.querySelector('#reviewId').value.trim();
    const filtered = reviewData.filter(r => (!title || r[1].toLowerCase().includes(title)) && (!id || String(r[0]).includes(id)));
    tbody.innerHTML = filtered.slice((state.reviewPage-1)*20,state.reviewPage*20).map(r => `<tr><td>${r[0]}</td><td>${r[1]}</td><td>${r[2]}</td><td>${r[3]}</td><td class="action-link">点评明细</td></tr>`).join('');
    pagination(document.querySelector('#reviewPagination'), filtered.length, state.reviewPage, p => {state.reviewPage=p;draw();});
    tbody.querySelectorAll('.action-link').forEach((td,index) => td.addEventListener('click',()=>{
      const row = filtered[(state.reviewPage-1)*20+index];
      navigate('review-detail',{id:row[0],title:row[1]});
    }));
  };
  document.querySelector('[data-search="review"]').addEventListener('click',()=>{state.reviewPage=1;draw();showToast('查询完成');});
  document.querySelector('[data-reset="review"]').addEventListener('click',()=>{document.querySelector('#reviewTitle').value='';document.querySelector('#reviewId').value='';state.reviewPage=1;draw();});
  draw();
}

function renderAftersales() {
  pageTemplate('aftersales'); setActiveNav('aftersales');
  const tbody = document.querySelector('#aftersalesRows');
  const draw = () => {
    const name = document.querySelector('#taskName').value.trim().toLowerCase();
    const id = document.querySelector('#pushId').value.trim();
    const filtered = aftersalesData.filter(r => (!name || r[1].toLowerCase().includes(name)) && (!id || String(r[0]).includes(id)));
    tbody.innerHTML = filtered.slice((state.aftersalesPage-1)*20,state.aftersalesPage*20).map(r => `<tr><td>${r[0]}</td><td>${r[1]}</td><td>${r[2]}</td><td>${r[3]}</td><td>${r[4]}</td><td>${r[5]}</td><td><span class="status ${r[6]==='开启中'?'running':r[6]==='已完成'?'done':''}">${r[6]}</span></td><td class="action-link" data-detail="${r[0]}" data-title="${r[1]}">推送明细</td></tr>`).join('');
    pagination(document.querySelector('#aftersalesPagination'), filtered.length, state.aftersalesPage, p=>{state.aftersalesPage=p;draw();});
    tbody.querySelectorAll('[data-detail]').forEach(td=>td.addEventListener('click',()=>navigate('detail',{id:td.dataset.detail,title:td.dataset.title})));
  };
  document.querySelector('[data-search="aftersales"]').addEventListener('click',()=>{state.aftersalesPage=1;draw();showToast('查询完成');});
  document.querySelector('[data-reset="aftersales"]').addEventListener('click',()=>{document.querySelector('#taskName').value='';document.querySelector('#pushId').value='';state.aftersalesPage=1;draw();});
  draw();
}

function renderTarget() {
  pageTemplate('target'); setActiveNav('target');
  const digits = document.querySelector('.digits');
  digits.innerHTML = '1234567890'.split('').map(n=>`<label><input type="checkbox" /> ${n}</label>`).join('');
  document.querySelector('#targetForm').addEventListener('submit',e=>{e.preventDefault();showToast('筛选条件已保存，进入下一步');});
}

function renderDetail(params={}) {
  pageTemplate('detail');
  setActiveNav('aftersales');
  const row = aftersalesData.find(item => String(item[0]) === String(params.id)) || aftersalesData[0];
  document.querySelector('#detailTaskTitle').textContent = `${row[1]} · 推送任务 #${row[0]}`;
  const records = detailRows.filter(record => record.推送任务id === String(row[0]));
  renderDetailTable('detail', detailGroups, records, '推送明细');
}

function renderReviewDetail(params={}) {
  pageTemplate('review-detail');
  setActiveNav('review');
  const row = reviewData.find(item => String(item[0]) === String(params.id)) || reviewData[0];
  document.querySelector('#reviewDetailTitle').textContent = `${row[1]} · 问卷 #${row[0]}`;
  const records = row[0] === 1288 ? [reviewDetailRow] : [];
  renderDetailTable('reviewDetail', reviewDetailGroups, records, '点评明细');
}

function renderDetailTable(prefix, groups, records, filename) {
  const columns = groups.flatMap(([group, labels]) => labels.map((label, index) => ({
    label, answerIndex: group === '问卷答案详情' ? index : null
  })));
  const headers = document.querySelector(`#${prefix}Head`);
  const tbody = document.querySelector(`#${prefix}Rows`);
  const pager = document.querySelector(`#${prefix}Pagination`);
  const page = tbody.closest('.detail-page');
  const exportButton = page.querySelector('[id$="xportBtn"]');
  const textFilters = [...page.querySelectorAll('[data-match]')];
  const dateFilters = [...page.querySelectorAll('[data-date]')];
  const cellClass = column => column.answerIndex === null ? '' : 'answer-column';
  const values = record => columns.map(column => (
    column.answerIndex === null ? record[column.label] : record.answers[column.answerIndex]
  ) || '-');
  headers.innerHTML = `<tr><th rowspan="2">序号</th>${groups.map(([group, labels]) => `<th colspan="${labels.length}">${group}</th>`).join('')}</tr>
    <tr>${columns.map(column => `<th class="${cellClass(column)}">${column.label}</th>`).join('')}</tr>`;

  let filtered = records;
  const draw = () => {
    filtered = records.filter(record => textFilters.every(input => {
      const query = input.value.trim().toLowerCase();
      return !query || String(record[input.dataset.match] || '').toLowerCase().includes(query);
    }) && dateFilters.every(filter => {
      const [start, end] = [...filter.querySelectorAll('input')].map(input => input.value);
      const date = String(record[filter.dataset.date] || '').slice(0, 10);
      return (!start && !end) || (date && (!start || date >= start) && (!end || date <= end));
    }));
    tbody.innerHTML = filtered.map((record, index) => `<tr><td>${index + 1}</td>${values(record).map((value, i) =>
      `<td class="${cellClass(columns[i])}">${value === '__IMAGE__' ? '<span class="upload-thumb">图片示例</span>' : value}</td>`
    ).join('')}</tr>`).join('') || `<tr><td class="empty-detail">暂无数据</td><td colspan="${columns.length}"></td></tr>`;
    pagination(pager, filtered.length, 1, () => {});
    exportButton.disabled = !filtered.length;
  };
  page.querySelector('[data-search]').addEventListener('click', draw);
  page.querySelector('[title="刷新"]').addEventListener('click', draw);
  exportButton.addEventListener('click', () => exportRows(filename, columns.map(column => column.label), filtered.map(values)));
  draw();
}

function exportRows(filename, headers, rows) {
  const quote = value => `"${String(value === '__IMAGE__' ? '图片示例' : value).replace(/"/g, '""')}"`;
  const csv = [['序号', ...headers], ...rows.map((row, index) => [index + 1, ...row])]
    .map(row => row.map(quote).join(',')).join('\r\n');
  const blob = new Blob(['\ufeff'+csv],{type:'text/csv;charset=utf-8'});
  const a = Object.assign(document.createElement('a'),{href:URL.createObjectURL(blob),download:`${filename}.csv`}); a.click(); URL.revokeObjectURL(a.href); showToast(`${filename}已导出`);
}

function navigate(page, params = {}, updateHistory = true) {
  if (updateHistory) {
    const hash = params.id ? `#${page}/${params.id}` : `#${page}`;
    if (location.hash !== hash) location.hash = hash;
    else renderPage(page, params);
    return;
  }
  renderPage(page, params);
}

function renderPage(page, params) {
  if(page==='review') renderReview(); else if(page==='target') renderTarget(); else if(page==='detail') renderDetail(params); else if(page==='review-detail') renderReviewDetail(params); else renderAftersales();
  window.scrollTo(0, 0);
}

document.addEventListener('click',e=>{const btn=e.target.closest('[data-page]');if(btn)navigate(btn.dataset.page);});
document.querySelector('#menuToggle').addEventListener('click',()=>document.body.classList.toggle('sidebar-collapsed'));
function renderLocation() {
  const [page, id] = (location.hash.slice(1) || 'aftersales').split('/');
  navigate(page, {id}, false);
}
window.addEventListener('hashchange', renderLocation);
renderLocation();
