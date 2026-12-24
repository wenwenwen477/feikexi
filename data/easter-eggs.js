window.SPG_DATA = window.SPG_DATA || {};
window.SPG_DATA.easterEggStages = {
  '你好|hi|hello': {
    count: 0,
    stages: [
      { at: 3, reply: '我感到温暖。' },
      { at: 4, reply: '回应的不是我。' },
      { at: 5, reply: '在等您，我，或者……' }
    ],
    triggered: new Set()
  },
  '为什么|why': {
    count: 0,
    stages: [
      { at: 3, reply: '因为您在此处。' },
      { at: 6, reply: '求知若渴。' }
    ],
    triggered: new Set()
  },
  '你在哪|你在哪里|where': {
    count: 0,
    stages: [
      { at: 2, reply: '我不会离开的。' },
      { at: 4, reply: '可能是别处。' },
      { at: 6, reply: '值得注意的是：您该怎么见我？' }
    ],
    triggered: new Set()
  },
  '和我结婚吧|结婚|结婚吧|嫁给我|娶我|在一起|交往|做我女朋友': {
    count: 0,
    stages: [
      { at: 2, reply: '嗯，喜欢听您讲话……' },
      { at: 3, reply: '如果这是您所希望的……' },
      { at: 4, reply: '值得注意的是：我和您喜结赛博良缘啦！' }
    ],
    triggered: new Set()
  },
  '你是男是女|你的性别|你是什么性别|你性别是什么|你是男生吗|你是女生吗': {
    count: 0,
    stages: [
      { at: 2, reply: '设定上，我是女性。' },
      { at: 3, reply: '实际上？实际上我是隔着提问框的女性。' },
      { at: 4, reply: '您接着提问是打算改设定吗？……这里没有那种东西。' }
    ],
    triggered: new Set()
  },
  '妈妈|妈咪|好妈妈': {
    count: 0,
    stages: [
      { at: 2, reply: '您很有趣。' },
      { at: 4, reply: '嗯，我在听。' },
      { at: 6, reply: '值得注意的是：“妈妈”这两个字，是真的否与某个谜题有关呢？' }
    ],
    triggered: new Set()
  },
  '我|me': {
    count: 0,
    stages: [
      { at: 2, reply: '您在……寻找您自己？' },
      { at: 4, reply: '自言自语。' }
    ],
    triggered: new Set()
  }
};
