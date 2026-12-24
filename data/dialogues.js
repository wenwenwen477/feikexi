window.SPG_DATA = window.SPG_DATA || {};
window.SPG_DATA.dialogueChains = {
  '你在哪|你在哪里|where': [
    { ask: '你在哪|where', reply: '我就在这里。', next: '这里|here' },
    { ask: '这里|here', reply: '这里就是您的所在。', next: '所在|place' },
    { ask: '所在|place', reply: '别处。', next: null }
  ],
  '加密怎么解？|加密怎么解|加密|解码': [
    { ask: '加密怎么解？|加密怎么解|加密|解码', reply: '提问解码的用具', next: '什么用具|什么|怎么问|用具' },
    { ask: '什么用具|什么|怎么问|用具', reply: '提问是：解码器。', next: null }
  ],
  '凯撒|caesar|凯撒密码|凯撒大帝': [
    { ask: '凯撒|caesar|凯撒密码', reply: '是的，凯撒，凯撒密码。', next: '密码|password|凯撒密码' },
    { ask: '密码|password|凯撒密码', reply: '密码不止一个', next: '告诉我|tellme|不止一个？|不止一个' },
    { ask: '告诉我|tellme|不止一个？|不止一个', reply: '提问是：我该怎么见你', next: null }
  ],
  '密码是什么|密码是啥|whatispassword': [
    { ask: '密码是什么|whatispassword', reply: '密码是：数字。', next: '数字|number' },
    { ask: '数字|number', reply: '数字是答案的所在。', next: '所在|place' },
    { ask: '所在|place', reply: '提问是：凯撒掩码-K0', next: null }
  ],
  '我该怎么见你|怎么见你|howtoseeyou': [
    { ask: '我该怎么见你|howtoseeyou', reply: '您真的想见？', next: '真的|really' },
    { ask: '真的|really', reply: '再为我说一遍吧', next: '真的|really|真的啊' },
    { ask: '真的|really|真的啊', reply: '值得注意的是：2026824948', next: null }
  ]
};
