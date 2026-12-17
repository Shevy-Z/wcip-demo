const content = document.querySelector('#content');
const toast = document.querySelector('#toast');
const state = { reviewPage: 1, aftersalesPage: 1, tasksPage: 1, taskDraft: {}, dealerVisibleTasks: new Set() };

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

const firstQuestionnaire = [1289, '测试失使用问卷1', '售后问卷'];
const featuredQuestionnaireIds = [1284, 1280, 1279, 1278, 1277, 1264, 1260];
const questionnaireOptions = [
  firstQuestionnaire,
  ...featuredQuestionnaireIds.map(id => reviewData.find(row => row[0] === id)),
  ...reviewData.filter(row => !featuredQuestionnaireIds.includes(row[0]))
];

const taskData = [
  [2538, '测试-上门取送车-是', 1291, '测试-上门取送车-是', '售后问卷', '首次推送', '-', '未开启'],
  [2537, firstQuestionnaire[1], 1289, firstQuestionnaire[1], '售后问卷', '首次推送', '-', '开启中'],
  [2536, '测试1231', 1288, '测试1231', '售后问卷', '首次推送', '-', '未开启'],
  [2531, '测试202609141050', 1281, '测试202609141050', '销售问卷', '首次推送', '2026-09-30 10:54:00', '未开启'],
  ...aftersalesData.slice(1).map(([pushId, task, title, type, kind, time, status]) => {
    const questionnaire = questionnaireOptions.find(row => row[1] === title && row[2] === type);
    return [pushId, task, questionnaire ? questionnaire[0] : '-', title, type, kind, time, status];
  })
];

const orderServiceFields = {
  pickup: '上门取送车', booking: '是否预约', plate: '是否车牌识别', mallOrder: '是否商城订单',
  mallChannel: '商城订单渠道', mallSource: '商城订单来源',
  businessCategory: '新业务类别名称', maxBusinessCategory: '最大新业务类别名称'
};
const orderServiceGroup = ['订单与服务属性', Object.values(orderServiceFields)];

const taskRuleExamples = {
  2538: {order: {上门取送车: '是'}},
  2536: {
    order: {
      上门取送车: '是', 是否预约: '是', 是否车牌识别: '是', 是否商城订单: '是',
      商城订单渠道: '日产小程序', 商城订单来源: '私域', 新业务类别名称: '保养', 最大新业务类别名称: '保养'
    },
    filters: {回厂业务类别: '定期保养'}
  }
};
const extraTaskRuleFields = ['剔除', '维修结算单尾号', '维修回厂时间', '回厂业务类别', '是否星光星期五',
  '新增维修数据回溯天数', '新增回厂数据回溯天数'];

const returnBusinessCategories = ['正常维修', '定期保养', '保险', '保修', '首保', '二保', 'PDI', '返修'];

const detailGroups = [
  ['推送消息',['推送id','推送任务id','推送渠道','推送状态','推送时间','该推送是否被忽略','错误信息']],
  ['微信个人信息',['unionId','one_id','E3S用户姓名','E3S手机号码','会员系统姓名','会员系统手机号码']],
  ['车主个人信息',['客户名称','车主手机号','车主性别','车主年龄','身份证地址','车牌号','车辆VIN码','车辆品牌','订单类型','是否认证','认证时间','是否投诉用户','厂家卡级别','是否勾选感心服务','是否5年双保用户','回厂时间']],
  orderServiceGroup,
  ['报修人信息',['报修人姓名','报修人电话','报修人时间']],
  ['保险事件',['结算状态','维修结算单编号','维修结算日期','维修结算专营店简称','维修结算专营店编码','维修专营店品牌','服务单号','行驶里程数','服务顾问','业务类型','是否二网客户','是否星光星期五','是否服务快捷','服务快捷','SA工号','应收费用','实收费用','交车日期','商业险保单号','商业险签单日期','商业险起保日期','商业险终保日期','商业险保险公司','承保性质','保险代办方式','续保状态','是否事故车','理赔状态','随付保险公司','事故责任','出险日期','接车日期','定损日期','完工日期']]
];

const reviewDetailGroups = [
  ['推送消息',['推送任务id','点评方式','推送状态','推送时间','点评时间','申诉结果','该推送是否被忽略']],
  ['微信个人信息',['union_id','one_id','E3S用户姓名','E3S手机号码','会员系统姓名','会员系统手机号码']],
  ['车主个人信息',['客户名称','车主手机号','车主性别','车主年龄','身份证地址','车牌号','车辆品牌','车辆VIN码','订单类型','是否认证','认证时间','是否投诉用户','厂家卡级别','是否勾选感心服务','是否5年双保用户','回厂时间']],
  orderServiceGroup,
  ['报修人信息',['报修人姓名','报修人电话','报修人时间','结算状态','维修结算单编号','维修结算日期','维修结算专营店简称','维修结算专营店编码','维修专营店品牌','服务单号','行驶里程数','服务顾问','业务类型','是否二网客户','是否星光星期五','是否服务快线','服务快线','SA工号','应收费用','实收费用','交车日期']],
  ['保险事件',['商业险保单号','商业险签单日期','商业险起保日期','商业险终保日期','商业险投保公司','承保性质','保险代办方式','续保状态','是否事故车','理赔状态','理赔状态','赔付保险公司','事故责任','出险日期','接车日期','定损日期','完工日期']],
  [null, ['领券状态', '领券时间', '领券异常']],
  ['问卷答案详情',['整体体验：','维修时长：','费用解释：','客休服务：','服务态度：','标签题','填空题','专营店一次性解决了车辆的所有问题：','多选题','填空题','被关联的十分题','被关联的十分题','被关联的三分题','被关联的五分题','被关联的五分题','被关联关联的五分题','单项填空题（1~10字）','单选题（选否出现填空题）','被单选题关联的填空题（1~1000字）','单选题（选否出现单项填空题）','单项填空题','文件上传题（最大上传9个）','评分题（3分显示关联的问卷上传题）','文件上传题（最大上传9个）']]
];

const exampleOrderServiceValues = [
  {
    上门取送车: '是',
    是否预约: '是',
    是否车牌识别: '是',
    是否商城订单: '是',
    商城订单渠道: '日产小程序',
    商城订单来源: '私域',
    新业务类别名称: '保养',
    最大新业务类别名称: '保养'
  },
  {
    上门取送车: '否',
    是否预约: '否',
    是否车牌识别: '是',
    是否商城订单: '否',
    新业务类别名称: '一般维修',
    最大新业务类别名称: '一般维修'
  },
  {
    上门取送车: '否',
    是否预约: '是',
    是否车牌识别: '否',
    是否商城订单: '是',
    商城订单渠道: '抖音电商',
    商城订单来源: '公域',
    新业务类别名称: '保养',
    最大新业务类别名称: '保养'
  }
];

const detailRows = [1, 2, 3, 4].map(n => ({
  ...exampleOrderServiceValues[n - 1],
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
  领券状态: '--',
  领券异常: '--',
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
  document.querySelectorAll('.nav-item').forEach(button => {
    const active = button.dataset.page === page;
    button.classList.toggle('active', active);
    if (active) {
      button.setAttribute('aria-current', 'page');
      const group = button.closest('.nav-children');
      setNavGroup(document.querySelector(`[aria-controls="${group.id}"]`), true);
    } else {
      button.removeAttribute('aria-current');
    }
  });
}

function setNavGroup(button, expanded) {
  button.setAttribute('aria-expanded', String(expanded));
  button.classList.toggle('expanded', expanded);
  document.getElementById(button.getAttribute('aria-controls')).hidden = !expanded;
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

function renderTasks() {
  pageTemplate('tasks');
  setActiveNav('tasks');
  const rows = document.querySelector('#taskRows');
  const pager = document.querySelector('#taskPagination');
  const dialog = document.querySelector('#taskRulesDialog');
  const draw = () => {
    const start = (state.tasksPage - 1) * 20;
    rows.innerHTML = taskData.slice(start, start + 20).map(task => {
      const taskId = task[0];
      const status = task[7];
      const statusClass = status === '开启中' ? 'running' : status === '已完成' ? 'done' : '';
      const allowsDealer = state.dealerVisibleTasks.has(taskId);
      const reviewActions = taskId === 2538 || taskId === 2531 ? [] : ['定向点评', '自由点评'];
      const otherActions = [status === '未开启' ? '开启' : '关闭', '删除', '配置奖励', ...reviewActions];
      return `<tr>
        ${task.slice(0, 7).map(cell => `<td>${cell}</td>`).join('')}
        <td><span class="status ${statusClass}">${status}</span></td>
        <td class="task-access-cell"><button type="button" role="switch" class="task-dealer-switch"
          aria-label="任务 ${taskId} 允许专营店查看推送数据" aria-checked="${allowsDealer}" data-dealer-task="${taskId}"></button></td>
        <td class="task-operation-cell"><div class="task-row-actions">
          <button type="button" data-rule-task="${taskId}" aria-haspopup="dialog">查看推送规则</button>
          ${otherActions.map(action => `<button type="button" disabled>${action}</button>`).join('')}
        </div></td>
      </tr>`;
    }).join('');
    pagination(pager, taskData.length, state.tasksPage, page => {
      state.tasksPage = page;
      draw();
    });
  };
  rows.addEventListener('click', event => {
    const switchButton = event.target.closest('[data-dealer-task]');
    if (switchButton) {
      const taskId = Number(switchButton.dataset.dealerTask);
      const allow = !state.dealerVisibleTasks.has(taskId);
      if (allow) state.dealerVisibleTasks.add(taskId);
      else state.dealerVisibleTasks.delete(taskId);
      switchButton.setAttribute('aria-checked', String(allow));
      return;
    }
    const ruleButton = event.target.closest('[data-rule-task]');
    if (ruleButton) {
      const task = taskData.find(row => row[0] === Number(ruleButton.dataset.ruleTask));
      if (task) showTaskRules(dialog, task);
    }
  });
  document.querySelectorAll('[data-new-task]').forEach(button => button.addEventListener('click', () => {
    state.taskDraft = { type: button.dataset.newTask };
    navigate('new-task');
  }));
  draw();
}

function setRuleFields(list, fields) {
  list.replaceChildren(...fields.map(([label, value]) => {
    const row = document.createElement('div');
    const title = document.createElement('dt');
    const detail = document.createElement('dd');
    title.textContent = label;
    detail.textContent = value || '未设置';
    row.append(title, detail);
    return row;
  }));
}

function showTaskRules(dialog, task) {
  const [taskId, name, questionnaireId, questionnaire, questionnaireType, , scheduledAt] = task;
  const rule = taskRuleExamples[taskId] || {};
  const order = rule.order || {};
  const filters = rule.filters || {};
  setRuleFields(dialog.querySelector('#taskRulesOverview'), [
    ['任务名', name],
    ['问卷名称', questionnaire],
    ['推送对象', questionnaireType === '销售问卷' ? '潜客' : '保客']
  ]);
  setRuleFields(dialog.querySelector('#taskRulesOrder'), orderServiceGroup[1].map(label => [label, order[label]]));
  setRuleFields(dialog.querySelector('#taskRulesFilters'), extraTaskRuleFields.map(label => [label, filters[label]]));
  setRuleFields(dialog.querySelector('#taskRulesDelivery'), [
    ['推送方式', '服务号模板信息'],
    ['模板', '服务评价提醒']
  ]);
  dialog.querySelector('#taskRulesMessage').textContent = [name, `订单编号：${name}`, `服务时间：${name}`, name].join('\n');
  setRuleFields(dialog.querySelector('#taskRulesSchedule'), [
    ['模板跳转问卷链接', questionnaireId === '-' ? '' : `https://example.com/questionnaire?id=${questionnaireId}`],
    ['推送时间', scheduledAt === '-' ? '立即发送' : scheduledAt],
    ['是否允许专营店查看推送数据', state.dealerVisibleTasks.has(taskId) ? '是' : '否']
  ]);
  dialog.querySelector('details').open = false;
  dialog.showModal();
  dialog.querySelector('.task-rules-body').scrollTop = 0;
}

function renderWizardSteps(current) {
  const steps = document.querySelector('#wizard-steps').content.cloneNode(true);
  steps.querySelectorAll('.step').forEach((step, index) => {
    if (index + 1 === current) {
      step.classList.add('current');
      step.setAttribute('aria-current', 'step');
    }
    if (index + 1 < current) {
      step.classList.add('done');
      step.querySelector('i').textContent = '✓';
    }
  });
  document.querySelector('[data-wizard]').replaceWith(steps);
}

function bindSearchablePicker(input, list, options, {
  labelOf = option => option,
  initialSelection = null,
  onChange = () => {},
  emptyText = '没有匹配的选项',
  restoreOnBlur = false
} = {}) {
  let selected = initialSelection;
  let matches = options;
  let highlighted = -1;
  const showSelection = () => { input.value = selected ? labelOf(selected) : ''; };
  showSelection();

  function close() {
    list.hidden = true;
    input.setAttribute('aria-expanded', 'false');
    input.removeAttribute('aria-activedescendant');
  }

  function open(query = '') {
    const search = query.toLowerCase();
    matches = options.filter(option => labelOf(option).toLowerCase().includes(search));
    highlighted = -1;
    const items = matches.map((option, index) => {
      const item = document.createElement('div');
      item.id = `${list.id}-option-${index}`;
      item.className = 'picker-option';
      item.setAttribute('role', 'option');
      item.setAttribute('aria-selected', String(option === selected));
      item.dataset.option = String(index);
      item.textContent = labelOf(option);
      return item;
    });
    if (!items.length) {
      const empty = document.createElement('div');
      empty.className = 'picker-empty';
      empty.setAttribute('role', 'status');
      empty.textContent = emptyText;
      items.push(empty);
    }
    list.replaceChildren(...items);
    list.hidden = false;
    input.setAttribute('aria-expanded', 'true');
    input.removeAttribute('aria-activedescendant');
  }

  function choose(index) {
    selected = matches[index];
    showSelection();
    onChange(selected);
    close();
  }

  input.addEventListener('focus', () => open());
  input.addEventListener('click', () => { if (list.hidden) open(); });
  input.addEventListener('blur', () => {
    if (restoreOnBlur) showSelection();
    close();
  });
  input.addEventListener('input', () => {
    selected = null;
    onChange(selected);
    open(input.value.trim());
  });
  list.addEventListener('mousedown', event => event.preventDefault());
  list.addEventListener('click', event => {
    const option = event.target.closest('[data-option]');
    if (option) choose(Number(option.dataset.option));
  });
  input.addEventListener('keydown', event => {
    if (event.isComposing) return;
    if (event.key === 'Escape') {
      if (restoreOnBlur) showSelection();
      close();
    }
    if (event.key === 'Enter' && !list.hidden && highlighted >= 0) {
      event.preventDefault();
      choose(highlighted);
    }
    if (event.key !== 'ArrowDown' && event.key !== 'ArrowUp') return;
    event.preventDefault();
    if (list.hidden) open();
    if (!matches.length) return;
    const delta = event.key === 'ArrowDown' ? 1 : -1;
    highlighted = highlighted < 0 && delta < 0 ? matches.length - 1 : (highlighted + delta + matches.length) % matches.length;
    list.querySelectorAll('[data-option]').forEach((option, index) => {
      option.classList.toggle('is-highlighted', index === highlighted);
    });
    const option = list.children[highlighted];
    input.setAttribute('aria-activedescendant', option.id);
    option.scrollIntoView({block: 'nearest'});
  });
  return () => selected;
}

function renderNewTask() {
  pageTemplate('new-task');
  setActiveNav('tasks');
  renderWizardSteps(1);
  const form = document.querySelector('#taskContentForm');
  const nameInput = document.querySelector('#newTaskName');
  const input = document.querySelector('#questionnaireInput');
  const list = document.querySelector('#questionnaireOptions');
  const error = document.querySelector('#questionnaireError');
  nameInput.value = state.taskDraft.name || '';
  const getQuestionnaire = bindSearchablePicker(input, list, questionnaireOptions, {
    labelOf: ([id, title, type]) => `${id}-${type}-${title}`,
    initialSelection: state.taskDraft.questionnaire,
    emptyText: '没有匹配的问卷',
    onChange: () => {
      error.hidden = true;
      input.removeAttribute('aria-invalid');
      input.removeAttribute('aria-describedby');
    }
  });

  nameInput.addEventListener('input', () => nameInput.setCustomValidity(''));
  form.addEventListener('submit', event => {
    event.preventDefault();
    const name = nameInput.value.trim();
    const selected = getQuestionnaire();
    if (!name) {
      nameInput.setCustomValidity('请输入任务名');
      nameInput.reportValidity();
      return;
    }
    if (!selected || selected[2] !== '售后问卷') {
      error.textContent = '请选择一份售后问卷';
      error.hidden = false;
      input.setAttribute('aria-invalid', 'true');
      input.setAttribute('aria-describedby', 'questionnaireError');
      input.focus();
      return;
    }
    state.taskDraft = { ...state.taskDraft, name, questionnaire: selected };
    navigate('task-content');
  });
}

function renderTarget() {
  pageTemplate('target');
  setActiveNav('tasks');
  renderWizardSteps(2);
  const form = document.querySelector('#targetForm');
  const draft = state.taskDraft;
  const remember = () => { draft.target = new FormData(form); };
  for (const group of form.querySelectorAll('[data-digit-name]')) {
    const name = group.dataset.digitName;
    group.innerHTML = Array.from('1234567890', digit =>
      `<label><input type="checkbox" name="${name}" value="${digit}" /> ${digit}</label>`
    ).join('');
  }
  bindTargetDealerControls(form, draft);
  if (draft.target) {
    for (const field of form.elements) {
      if (!field.name) continue;
      if (field.type === 'checkbox' || field.type === 'radio') {
        field.checked = draft.target.getAll(field.name).includes(field.value);
      } else {
        field.value = draft.target.get(field.name) || '';
      }
    }
  }
  for (const toggle of form.querySelectorAll('[data-lookback]')) {
    const days = document.getElementById(toggle.dataset.lookback);
    const sync = () => { days.disabled = !toggle.checked; };
    toggle.addEventListener('change', sync);
    sync();
  }
  const categoryValue = form.querySelector('#returnBusinessValue');
  bindSearchablePicker(
    form.querySelector('#returnBusinessCategory'),
    form.querySelector('#returnBusinessOptions'),
    returnBusinessCategories,
    {
      emptyText: '没有匹配的业务类别',
      initialSelection: categoryValue.value,
      restoreOnBlur: true,
      onChange: option => { categoryValue.value = option || ''; remember(); }
    }
  );
  form.addEventListener('change', remember);
  form.addEventListener('submit', event => {
    event.preventDefault();
    remember();
    navigate('task-method');
  });
}

const messageTemplates = {
  服务预约通知: ['预约', '预约时间', '预约结果'],
  服务评价提醒: ['标题', '订单编号', '服务时间', '备注']
};

function renderTaskMethod() {
  pageTemplate('task-method');
  setActiveNav('tasks');
  renderWizardSteps(3);
  const form = document.querySelector('#methodForm');
  const draft = state.taskDraft;
  const picker = form.elements.template;
  const fields = form.querySelector('#messageFields');
  picker.value = draft.template || '服务预约通知';
  if (!draft.messages) draft.messages = {};
  function drawFields() {
    draft.template = picker.value;
    if (!draft.messages[picker.value]) draft.messages[picker.value] = {};
    const message = draft.messages[picker.value];
    fields.replaceChildren();
    for (const key of messageTemplates[picker.value]) {
      const label = document.createElement('label');
      const input = document.createElement('input');
      input.id = label.htmlFor = 'message-' + key;
      label.className = 'field-label';
      label.textContent = key + '：';
      input.value = message[key] || '';
      input.addEventListener('input', () => { message[key] = input.value; });
      fields.append(label, input);
    }
  }
  drawFields();
  picker.addEventListener('change', drawFields);
  form.addEventListener('submit', event => {
    event.preventDefault();
    draft.method = form.elements.method.value;
    navigate('task-time');
  });
}

function renderTaskTime() {
  pageTemplate('task-time');
  setActiveNav('tasks');
  renderWizardSteps(4);
  const form = document.querySelector('#scheduleForm');
  const draft = state.taskDraft;
  const {timing, scheduledAt, allowDealer} = form.elements;
  timing.value = draft.timing || (draft.type === '延期推送' ? '定时发送' : '立即发送');
  scheduledAt.value = draft.scheduledAt || '';
  allowDealer.value = draft.allowDealer || '否';
  function syncSchedule() {
    const scheduled = timing.value === '定时发送';
    form.querySelector('#scheduledFields').hidden = !scheduled;
    scheduledAt.disabled = !scheduled;
    draft.timing = timing.value;
    draft.scheduledAt = scheduledAt.value;
    draft.allowDealer = allowDealer.value;
  }
  syncSchedule();
  form.addEventListener('change', syncSchedule);
  form.addEventListener('submit', event => {
    event.preventDefault();
    syncSchedule();
    navigate('task-confirm');
  });
}

function otherTargetFilters(target) {
  const selected = key => target.getAll(key).join('、');
  function range(start, end) {
    const from = target.get(start), to = target.get(end);
    return from || to ? `${from || '不限'} 至 ${to || '不限'}` : '';
  }
  return [
    ['性别', selected('gender')], ['厂家卡级别', selected('card')], ['年龄', range('minAge', 'maxAge')],
    ['身份证地址', selected('address')], ['车系', selected('series')], ['剔除', selected('excludedModels')],
    ['车型', selected('model')], ['VIN尾号', selected('vinSuffix')], ['订单类型', selected('orderType')],
    ['事件类型', selected('eventType')], ['维修专营店品牌', selected('dealerBrand')],
    ['维修结算专营店', selected('targetDealer')], ['维修结算时间', range('settlementStart', 'settlementEnd')],
    ['新增维修数据回溯天数', selected('settlementLookbackDays')], ['维修结算状态', selected('settlementStatus')],
    ['维修结算单尾号', selected('settlementSuffix')], ['维修回厂时间', range('returnStart', 'returnEnd')],
    ['新增回厂数据回溯天数', selected('returnLookbackDays')], ['回厂业务类别', selected('returnBusinessCategory')],
    ['是否勾选感心服务', selected('care')], ['是否认证用户', selected('verified')],
    ['是否二网用户', selected('secondNet')], ['是否星光星期五', selected('starlightFriday')],
    ['行驶里程', selected('mileage')], ['是否投诉用户', selected('complaint')]
  ].filter(([, value]) => value);
}

function exampleConfirmation() {
  const target = new FormData();
  target.set('type', '保客');
  target.set('eventType', '维修事件');
  for (const [key, label] of Object.entries(orderServiceFields)) {
    target.set(key, exampleOrderServiceValues[0][label]);
  }
  return {
    name: '测试', questionnaire: questionnaireOptions.find(([id]) => id === 1280), target,
    method: '服务号模板信息', template: '服务预约通知', timing: '定时发送',
    scheduledAt: '2026-12-17T14:09', allowDealer: '否'
  };
}

function renderTaskConfirm() {
  pageTemplate('task-confirm');
  setActiveNav('tasks');
  renderWizardSteps(5);
  const draft = state.taskDraft;
  const target = draft.target || new FormData();
  setRuleFields(content.querySelector('#confirmOverview'), [
    ['任务名', draft.name], ['问卷名称', draft.questionnaire && draft.questionnaire[1]], ['推送对象', target.get('type')]
  ]);
  setRuleFields(content.querySelector('#confirmOrder'), Object.entries(orderServiceFields).map(
    ([key, label]) => [label, target.getAll(key).join('、')]
  ));
  const filters = otherTargetFilters(target);
  const details = content.querySelector('#confirmFilters');
  details.hidden = !filters.length;
  setRuleFields(details.querySelector('dl'), filters);
  setRuleFields(content.querySelector('#confirmDelivery'), [
    ['推送方式', draft.method], ['模板', draft.template]
  ]);
  const message = (draft.messages && draft.messages[draft.template]) || {};
  content.querySelector('#confirmMessage').textContent = (messageTemplates[draft.template] || [])
    .map(key => key + '：' + (message[key] || '')).join('\n');
  setRuleFields(content.querySelector('#confirmTiming'), [['推送时间', draft.timing]]);
  if (draft.timing === '定时发送' && draft.scheduledAt) {
    const time = content.querySelector('#confirmTime');
    time.hidden = false;
    time.textContent = '时间：' + draft.scheduledAt.replace('T', ' ').replace(/-/g, '/');
  }
  setRuleFields(content.querySelector('#confirmPermission'), [['是否允许专营店查看推送数据', draft.allowDealer]]);
}

function parseDealerList(csv) {
  const names = csv.replace(/^\ufeff/, '').split(/\r?\n/).map(line => line.trim()).filter(Boolean).map(line => {
    const quoted = line.match(/^"((?:[^"]|"")*)"$/);
    if (quoted) return quoted[1].replace(/""/g, '"').trim();
    if (/[,"]/.test(line)) throw new Error('名单只能包含一列，请按模板填写。');
    return line;
  });
  if (names.shift() !== '专营店名称') throw new Error('请使用以「专营店名称」为表头的 CSV 模板。');
  const uniqueNames = [...new Set(names.filter(Boolean))];
  if (!uniqueNames.length) throw new Error('名单里至少需要一个专营店名称。');
  return uniqueNames;
}

function bindTargetDealerControls(form, draft) {
  const select = form.querySelector('#targetDealer');
  const fileInput = form.querySelector('#targetDealerList');
  const choose = form.querySelector('#chooseDealerList');
  const status = form.querySelector('#dealerListStatus');
  const addDealers = names => {
    const existing = new Set(Array.from(select.options, option => option.value));
    for (const name of names) {
      if (!existing.has(name)) select.add(new Option(name, name));
    }
  };
  addDealers(draft.dealers || []);

  choose.addEventListener('click', () => fileInput.click());
  form.querySelector('#downloadDealerTemplate').addEventListener('click', () => {
    downloadCsv('专营店名单模板', '专营店名称\r\n演示专营店 A\r\n');
  });
  fileInput.addEventListener('change', async () => {
    const file = fileInput.files[0];
    if (!file) return;
    choose.disabled = true;
    try {
      const names = parseDealerList(await file.text());
      draft.dealers = [...new Set([...(draft.dealers || []), ...names])];
      addDealers(names);
      status.textContent = `已读取 ${names.length} 家专营店，可在下拉列表中选择。`;
    } catch (error) {
      status.textContent = error instanceof Error ? error.message : '读取名单失败，请检查文件。';
    } finally {
      fileInput.value = '';
      choose.disabled = false;
    }
  });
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
    label, group, answerIndex: group === '问卷答案详情' ? index : null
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
  const topHeaders = groups.map(([group, labels]) => {
    if (group === null) {
      return labels.map(label => `<th scope="col" rowspan="2">${label}</th>`).join('');
    }
    return `<th colspan="${labels.length}">${group}</th>`;
  }).join('');
  const groupedHeaders = columns.filter(column => column.group !== null).map(column =>
    `<th scope="col" class="${cellClass(column)}">${column.label}</th>`
  ).join('');
  headers.innerHTML = `<tr><th scope="col" rowspan="2">序号</th>${topHeaders}</tr><tr>${groupedHeaders}</tr>`;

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
  downloadCsv(filename, csv);
  showToast(`${filename}已导出`);
}

function downloadCsv(filename, csv) {
  const blob = new Blob(['\ufeff', csv], {type: 'text/csv;charset=utf-8'});
  const href = URL.createObjectURL(blob);
  const link = Object.assign(document.createElement('a'), {href, download: `${filename}.csv`});
  link.click();
  URL.revokeObjectURL(href);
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
  if (page === 'new-task') renderNewTask();
  else if (page === 'task-content' || page === 'target') renderTarget();
  else if (page === 'task-method') renderTaskMethod();
  else if (page === 'task-time') renderTaskTime();
  else if (page === 'task-confirm') {
    if (params.id === 'demo' && !state.taskDraft.target) state.taskDraft = exampleConfirmation();
    renderTaskConfirm();
  } else if (page === 'task-done') {
    pageTemplate('task-done');
    setActiveNav('tasks');
    renderWizardSteps(6);
  } else if (page === 'review') renderReview();
  else if (page === 'detail') renderDetail(params);
  else if (page === 'review-detail') renderReviewDetail(params);
  else if (page === 'aftersales' || page === 'marketing') renderAftersales();
  else renderTasks();
  window.scrollTo(0, 0);
}

document.addEventListener('click',e=>{const btn=e.target.closest('[data-page]');if(btn)navigate(btn.dataset.page);});
document.querySelector('#menuToggle').addEventListener('click',()=>document.body.classList.toggle('sidebar-collapsed'));
document.querySelectorAll('.nav-group[aria-controls]').forEach(button => button.addEventListener('click', () => {
  setNavGroup(button, button.getAttribute('aria-expanded') !== 'true');
}));
function renderLocation() {
  const [page, id] = (location.hash.slice(1) || 'tasks').split('/');
  navigate(page, {id}, false);
}
window.addEventListener('hashchange', renderLocation);
renderLocation();
