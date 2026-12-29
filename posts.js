const entries = [
  {
    date: "2026-12-27",
    slug: "looking-back-on-2026",
    zh: {
      title: "2026：在不确定性中寻找方向",
      summary: "不断获得反馈，不断修正方向，不断重新认识自己。"
    },
    en: {
      title: "2026: Finding My Way Through Uncertainty",
      summary: "Learning, adapting, and growing along the way."
    }
  },
  {
    date: "2026-12-20",
    slug: "smartisan-tnt-and-skydive",
    zh: {
      title: "老罗的 TNT，今天的 SkyDive",
      summary: "看完 SkyDive，突然有些怀念当年的锤子科技。"
    },
    en: {
      title: "Smartisan’s TNT, Today’s SkyDive",
      summary: "Watching SkyDive made me miss the old days of Smartisan."
    }
  },
  {
    date: "2026-12-13",
    slug: "my-birthday-this-year",
    zh: {
      title: "今年生日",
      summary: "计划之外的生日，意料之外的收获。"
    },
    en: {
      title: "My Birthday This Year",
      summary: "An unplanned celebration, some unexpected takeaways."
    }
  },
  {
    date: "2026-12-06",
    slug: "less-ego-more-value",
    zh: {
      title: "创业就是一个不断降低 Ego 的过程",
      summary: "保持独立思考，常怀谦逊之心，少一些对自我的执着，多一些为他人创造价值的思考。"
    },
    en: {
      title: "The Entrepreneurial Journey: Less Ego, More Value",
      summary: "Think independently, stay humble, and focus less on proving ourselves and more on creating value for others."
    }
  },
  {
    date: "2026-11-29",
    slug: "cognitive-surrender-and-overengineering",
    zh: {
      title: "认知投降与过度工程化",
      summary: "与 AI 协作，既要警惕认知投降，也要避免过度工程化。有时候，慢就是快。"
    },
    en: {
      title: "Cognitive Surrender and Overengineering",
      summary: "When working with AI, beware of cognitive surrender and overengineering. Sometimes, going slow is the fastest way forward."
    }
  },
  {
    date: "2026-11-22",
    slug: "four-weeks-four-investors",
    zh: {
      title: "四周，四个投资人",
      summary: "一个月的交流，一些过去没想过的问题，一些必要的苦恼，以及逐渐清晰的思路。"
    },
    en: {
      title: "Four Weeks, Four Investors",
      summary: "A month of conversations, questions I had never considered, some necessary discomfort, and a growing sense of clarity."
    }
  },
  {
    date: "2026-11-15",
    slug: "what-we-get-wrong-about-risk",
    zh: {
      title: "我们常常搞错了什么才是真正的风险",
      summary: "我们常常高估不确定性带来的风险，却低估了不去尝试的代价。真正的风险不是失败，而是多年以后回望今天，后悔自己从未真正尝试过。",
      previousHref: "posts/2026-11-22-what-we-get-wrong-about-risk.html"
    },
    en: {
      title: "What We Get Wrong About Risk",
      summary: "We often overestimate the risks of uncertainty and underestimate the cost of not trying. The real risk is not failing, but looking back years later and regretting that we never really tried.",
      previousHref: "posts/2026-11-22-what-we-get-wrong-about-risk-en.html"
    }
  },
  {
    date: "2026-11-12",
    slug: "in-memory-of-jensen",
    zh: {
      title: "缅怀老黄",
      summary: "从 CUDA 到今天的 AI 浪潮，一个人的坚持改变了整个行业。而历史的走向，有时却令人唏嘘。"
    },
    en: {
      title: "In Memory of Jensen",
      summary: "From CUDA to today's AI revolution, one man's persistence changed an entire industry. Yet history sometimes takes a tragic turn."
    }
  },
  {
    date: "2026-11-01",
    slug: "thinking-big-and-bold",
    zh: {
      title: "我发现自己还不够疯狂，想得还不够大",
      summary: "两周，十份申请，一次思维方式的转变，以及一个值得为之奋斗十年的目标。"
    },
    en: {
      title: "I Realized I Haven't Been Thinking Big or Bold Enough",
      summary: "Two weeks, ten applications, a shift in mindset, and a goal worth pursuing for the next decade."
    }
  },
  {
    date: "2026-10-25",
    slug: "computers-were-once-human",
    zh: {
      title: "Computer 曾经是人，Programmer 呢？",
      summary: "从计算员到程序员，熟悉的故事在技术史上反复上演。"
    },
    en: {
      title: "Computers Were Once Human. What About Programmers?",
      summary: "From human computers to programmers, a familiar story repeats itself throughout the history of technology."
    }
  },
  {
    date: "2026-10-18",
    slug: "weekly-thoughts",
    zh: {
      title: "一周感想"
    },
    en: {
      title: "Weekly Thoughts"
    }
  },
  {
    date: "2026-09-27",
    slug: "ten-years-in-germany",
    zh: {
      title: "十年前的今天，我来到了德国。"
    },
    en: {
      title: "Ten years ago today, I came to Germany."
    }
  },
  {
    date: "2026-09-20",
    slug: "understanding-pain",
    zh: {
      title: "一次头痛，让我开始理解疼痛"
    },
    en: {
      title: "A Headache That Helped Me Understand Pain"
    }
  },
  {
    date: "2026-08-02",
    slug: "musk-economist-interview",
    zh: {
      title: "马斯克接受《经济学人》采访",
      summary: "最后半小时可以说精彩至极"
    },
    en: {
      title: "Elon Musk’s Interview with The Economist",
      summary: "The final half hour was absolutely fascinating"
    }
  },
  {
    date: "2026-07-26",
    slug: "how-humans-learn-to-speak",
    zh: {
      title: "一个咿呀学语的孩子，让我重新思考人类与 AI"
    },
    en: {
      title: "What a Babbling Child Made Me Rethink About AI"
    }
  },
  {
    date: "2026-07-19",
    slug: "first-hackathon",
    zh: {
      title: "第一次参加黑客松"
    },
    en: {
      title: "My First Hackathon"
    }
  },
  {
    date: "2026-07-12",
    slug: "china-rocket-recovery",
    zh: {
      title: "中国火箭回收成功",
      summary: "继美国之后，第二个达成这项成就的国家"
    },
    en: {
      title: "China Achieves Successful Rocket Recovery",
      summary: "The Second Country After the United States to Reach This Milestone"
    }
  },
  {
    date: "2026-07-05",
    slug: "company-base",
    zh: {
      title: "我到底该把总部放在哪里？"
    },
    en: {
      title: "Where Should I Base My Company?"
    }
  },
  {
    date: "2026-06-28",
    slug: "phone-call-back-to-2012",
    zh: {
      title: "一通电话，把我带回2012年"
    },
    en: {
      title: "A Phone Call That Took Me Back to 2012"
    }
  },
  {
    date: "2026-06-17",
    slug: "my-phd-is-finally-over",
    zh: {
      title: "博士终于结束了"
    },
    en: {
      title: "My PhD is finally over"
    }
  },
  {
    date: "2026-06-07",
    slug: "a-small-goal",
    zh: {
      title: "一个小目标"
    },
    en: {
      title: "A Small Goal"
    }
  },
  {
    date: "2026-05-31",
    slug: "ai-native-developer-token-baseline",
    zh: {
      title: "每月 60 亿 token：一个 AI 原生开发者的用量基准"
    },
    en: {
      title: "6 Billion Tokens a Month: A Baseline for AI-Native Developers"
    }
  },
  {
    date: "2026-05-24",
    slug: "sound-itself-becomes-music",
    zh: {
      title: "原来声音本身也可以成为音乐"
    },
    en: {
      title: "When Sound Itself Becomes Music"
    }
  },
  {
    date: "2026-05-17",
    slug: "dixieland-jazz-festival",
    zh: {
      title: "迪克西兰爵士节：那些被音乐连接的奇妙瞬间",
      summary: "音乐最迷人的，从来不只是音乐。"
    },
    en: {
      title: "Dixieland Jazz Festival: Those Magical Moments Connected by Music",
      summary: "The most charming thing about music has never been just the music itself."
    }
  },
  {
    date: "2026-05-10",
    slug: "one-year-of-investing",
    zh: {
      title: "投资一周年：在周期与人性中，守望时间的复利"
    },
    en: {
      title: "One Year of Investing: Through Market Cycles and Human Nature, Letting Time Do the Heavy Lifting"
    }
  },
  {
    date: "2026-05-03",
    slug: "reflections-on-listening-to-luo-yonghao-podcast",
    zh: {
      title: "听罗永浩播客的一点感悟",
      summary: "越厉害的人，往往越开放、越包容"
    },
    en: {
      title: "Reflections on Listening to Luo Yonghao’s Podcast",
      summary: "What sets capable people apart is openness"
    }
  },
  {
    date: "2026-04-26",
    slug: "a-dazzling-week",
    zh: {
      title: "眼花缭乱的一周",
      summary: "每天都有顶级模型发布"
    },
    en: {
      title: "A Dazzling Week",
      summary: "There was a top-tier model release every single day"
    }
  },
  {
    date: "2026-04-19",
    slug: "50-minutes-26-seconds",
    zh: {
      title: "50分26秒",
      summary: "一场机器人半马带来的震撼"
    },
    en: {
      title: "50 minutes 26 seconds",
      summary: "The shock of a robot half marathon"
    }
  },
  {
    date: "2026-04-12",
    slug: "love-remains",
    zh: {
      title: "家里的最后一位老人走了，但那些爱却一直都在"
    },
    en: {
      title: "The Last Elder in My Family Is Gone, but the Love Remains"
    }
  },
  {
    date: "2026-04-05",
    slug: "why-alibaba-is-unique-in-ai-era",
    zh: {
      title: "为什么阿里巴巴在 AI 时代是个独特存在",
      summary: "不是初创公司，创始人也已退居幕后，却能在基础模型领域长期保持领先"
    },
    en: {
      title: "Why Alibaba Is a Unique Case in the AI Era",
      summary: "Neither a startup nor founder-led anymore, yet still leading in foundation models"
    }
  },
  {
    date: "2026-03-29",
    slug: "why-chinese-tech-companies-build-dev-teams-in-europe",
    zh: {
      title: "中国的科技公司为什么会在欧洲设立软件开发团队",
      summary: "一个想了好几个月，最近终于想明白的问题"
    },
    en: {
      title: "Why Chinese Tech Companies Have Software Development Teams in Europe",
      summary: "Something I spent months thinking about, and only recently figured out"
    }
  },
  {
    date: "2026-03-22",
    slug: "does-science-have-to-be-explained-first",
    zh: {
      title: "科学一定要先被解释吗？",
      summary: "一个关于“可解释性执念”的方法论问题"
    },
    en: {
      title: "Does Science Have to Be Explained First?",
      summary: "A methodological problem rooted in the obsession with interpretability"
    }
  },
  {
    date: "2026-03-15",
    slug: "ten-years-later-i-finally-begin-writing-music",
    zh: {
      title: "十年之后，我终于开始写音乐",
      summary: "今天，我正式开始学习作曲。"
    },
    en: {
      title: "Ten Years Later, I Finally Begin Writing Music",
      summary: "Today, I officially begin learning composition."
    }
  },
  {
    date: "2026-03-08",
    slug: "talent-structure-ai-era",
    zh: {
      title: "I 型、T 型到 π 型人才：AI 时代的人才结构变化",
      summary: "时代在变化，对人才结构的需求也在不断演进。"
    },
    en: {
      title: "From I- to T- to π-shaped Talent: The Evolution of Talent Structures in the AI Era",
      summary: "Times are changing, and so are the kinds of talent the world needs."
    }
  },
  {
    date: "2026-03-01",
    slug: "what-remains-human",
    zh: {
      title: "当一切都能被 AI 取代后，我们还剩下什么？",
      summary: "当工具越来越强，我们唯一需要面对的，反而只剩下如何成为自己。"
    },
    en: {
      title: "When Everything Can Be Replaced by AI, What Will Be Left of Us?",
      summary: "As tools grow ever more powerful, the only thing we truly need to face is how to become ourselves."
    }
  },
  {
    date: "2026-02-21",
    slug: "weekly-summary",
    zh: {
      title: "一周总结",
      summary: "细分需求永远有机会；执行力比想法稀缺一万倍；LLM 到 Agent 之间还有巨大的系统工程鸿沟。"
    },
    en: {
      title: "Weekly Summary",
      summary: "Niche demand always creates opportunities; execution is far rarer than ideas; and there is still a huge systems-engineering gap between LLMs and agents."
    }
  },
  {
    date: "2026-02-14",
    slug: "founder-nonlinear-capability",
    zh: {
      title: "创始人的非线性能力",
      summary: "以及我为什么选择用创业去锻造它"
    },
    en: {
      title: "The Founder's Nonlinear Capability",
      summary: "And why I choose entrepreneurship to forge it"
    }
  },
  {
    date: "2026-02-07",
    slug: "understanding-uncertainty",
    zh: {
      title: "对于不确定性的理解",
      summary: "对我而言，稳定 ≠ 安全，追求确定性反而会让我失去竞争力和选择权。我坚信，不确定性中蕴藏着巨大的机会，因此我选择主动拥抱它。"
    },
    en: {
      title: "On My Understanding of Uncertainty",
      summary: "To me, stability ≠ security. Pursuing certainty can actually make me lose my competitive edge and limit my options. I strongly believe that uncertainty holds great opportunities, so I choose to embrace it."
    }
  },
  {
    date: "2026-01-31",
    slug: "snow-talk",
    zh: {
      title: "雪中长谈",
      summary: "一次在雪中的长谈，关于德国、世界变化、技术浪潮与个人选择。衣服被雪打湿却浑然不觉。"
    },
    en: {
      title: "A Long Talk in the Snow",
      summary: "A long conversation in the snow about Germany, global change, tech waves, and personal choices. I didn't even notice my clothes were soaked."
    }
  }
];

export const posts = entries.map(({ date, slug, zh, en }) => {
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug ?? "")) {
    throw new Error(`Invalid post slug for ${date}`);
  }
  const base = `posts/${date}-${slug}`;
  return {
    date,
    zh: { ...zh, href: `${base}.html` },
    en: { ...en, href: `${base}-en.html` }
  };
});
