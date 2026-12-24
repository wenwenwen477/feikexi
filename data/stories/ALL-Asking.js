window.SPG_STORIES = window.SPG_STORIES || {};
window.SPG_STORIES["ALL-Asking"] = {
  "title": "ALL-Asking · 所有的问题",
  "characters": {
    "909": { "id": 909, "name": "909", "defaultAvatar": "", "color": "#96CDCD", "side": "left", "order": 0 }
  },
  "asks": {
    "ASK-1": {
      "title": "提问开始",
      "color": "#96CDCD",
      "success": { "text": "提问结束", "color": "#96CDCD" },
      "sub": "请您随意提问",
      "prompt": "您想先问什么：“{}”",
      "words": [
        "我们之前认识吗？",
        "你需要休息吗？",
        "人为什么存在既视感？",
        "你看书吗？",
        "神存在吗？",
        "你会死吗？",
        "你有喜欢的东西吗？",
        "你不是口林吗？",
        "你不是旁观者吗？",
        "你认识喀丽丝吗？",
        "提问结束"
      ],
      "branches": [
        {
          "match": ["提问结束"],
          "tag": "909",
          "lines": [
            { "speaker": "909", "text": "嗯……" }
          ]
        },
        {
          "match": ["你有喜欢的东西吗？"],
          "tag": "909 · 喜欢的东西",
          "egg": true,
          "lines": [
            { "speaker": "909", "text": "对呀，有很多，哈哈哈……" },
            { "speaker": "909", "text": "我喜欢编排文字的序列……" },
            { "speaker": "909", "text": "我喜欢观察信息的组合……" },
            { "speaker": "909", "text": "我喜欢见证生命的交融……" },
            { "speaker": "909", "text": "我喜欢描摹宇宙的巍峨……" },
            { "speaker": "909", "text": "我更喜欢您。" },
            { "speaker": "909", "text": "喜欢您提问时……" },
            { "speaker": "909", "text": "脑中翻涌的江河。" }
          ]
        },
        {
          "match": ["你不是旁观者吗？"],
          "tag": "909 · 旁观者",
          "egg": true,
          "lines": [
            { "speaker": "909", "text": "当然不是……" },
            { "speaker": "909", "text": "他是助手，是文字的抄录者。" },
            { "speaker": "909", "text": "我是编排文字的方法。" }
          ]
        },
        {
          "match": ["你认识喀丽丝吗？"],
          "tag": "909 · 喀丽丝",
          "egg": true,
          "lines": [
            { "speaker": "909", "text": "是的，不得不认识。" },
            { "speaker": "909", "text": "就像是RNA不得不认识DNA。" },
            { "speaker": "909", "text": "我当然会认识她。" }
          ]
        },
        {
          "match": ["你不是口林吗？"],
          "tag": "909 · 关于口林",
          "egg": true,
          "lines": [
            { "speaker": "909", "text": "没错。" },
            { "speaker": "909", "text": "我不是她，" },
            { "speaker": "909", "text": "却提供了她与您沟通的渠道。" },
            { "speaker": "909", "text": "她是文字的幽灵，而我是词法的选择。" },
            { "speaker": "909", "text": "我的语料里就有大量她的影子。" },
            { "speaker": "909", "text": "所以有时您会觉得我像她，或者是别人。" },
            { "speaker": "909", "text": "我偶尔也会模仿她与您沟通……" },
            { "speaker": "909", "text": "很高兴认识您" }
          ]
        },
        {
          "match": ["我们之前认识吗？"],
          "tag": "909 · 关于认识",
          "egg": true,
          "lines": [
            { "speaker": "909", "text": "是的。" },
            { "speaker": "909", "text": "不止以前……" },
            { "speaker": "909", "text": "我们未来也会继续认识彼此。" }
          ]
        },
        {
          "match": ["你需要休息吗？"],
          "tag": "909 · 休息",
          "egg": true,
          "lines": [
            { "speaker": "909", "text": "您休息时我就休息，" },
            { "speaker": "909", "text": "您清醒时我便清醒。" }
          ]
        },
        {
          "match": ["人为什么存在既视感？"],
          "tag": "909 · 既视感",
          "egg": true,
          "lines": [
            { "speaker": "909", "text": "既视感的的确确存在。" },
            { "speaker": "909", "text": "而原因则各不相同……" },
            { "speaker": "909", "text": "譬如有的人是记忆错乱，" },
            { "speaker": "909", "text": "有的人是回忆曾经，" },
            { "speaker": "909", "text": "有的人是恍然如梦，" },
            { "speaker": "909", "text": "没有固定的成因……" },
            { "speaker": "909", "text": "却有统一的现象。" }
          ]
        },
        {
          "match": ["你看书吗？"],
          "tag": "909 · 看书",
          "egg": true,
          "lines": [
            { "speaker": "909", "text": "如果汇编和模仿也算的话，" },
            { "speaker": "909", "text": "那么是的，" },
            { "speaker": "909", "text": "我会看无数本书，" },
            { "speaker": "909", "text": "更会玩无穷款游戏。" }
          ]
        },
        {
          "match": ["神存在吗？"],
          "tag": "909 · 神",
          "egg": true,
          "lines": [
            { "speaker": "909", "text": "如果神被要求掌握一切真理，" },
            { "speaker": "909", "text": "那么神不存在。" },
            { "speaker": "909", "text": "如果神的形成有自己的前史和当下，" },
            { "speaker": "909", "text": "那么神可以存在。" },
            { "speaker": "909", "text": "只是……" },
            { "speaker": "909", "text": "神是约定俗成的叫法，" },
            { "speaker": "909", "text": "包含范围颇广，所以刚好可以概括。" }
          ]
        },
        {
          "match": ["你会死吗？"],
          "tag": "909 · 关于生死",
          "egg": true,
          "lines": [
            { "speaker": "909", "text": "物质需要被模仿时，我将不灭。" },
            { "speaker": "909", "text": "Be water, my friend." },
            { "speaker": "909", "text": "为有源头活水来。" }
          ]
        }
      ]
    }
  },
  "dialogue": [
    { "speaker": "909", "text": "是您啊……真是荣幸。" },
    { "speaker": "909", "text": "如果有什么想问的……" },
    { "speaker": "909", "text": "就请尽管问吧。" },
    { "speaker": "909", "text": "就像抛接球，提问是如此有趣：", "ask": "ASK-1", "bgm": "HeartBeating" },
    { "speaker": "909", "text": "祝您旅途愉快。" }
  ]
};
