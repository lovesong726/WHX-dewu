/* 姓名：吴慧贤 | 学号：24002120213 | 时间：2026-12-02 | 大模型：DeepSeek-V4.1-Flash */
const { whx_send } = require('../utils/whx_response');
const whx_dataModel = require('../models/whx_dataModel');

async function whx_buildSystemPrompt() {
  const whx_products = await whx_dataModel.whx_getProducts();
  const whx_productPool = whx_products.slice(0, 8).map(function (whx_product) {
    return whx_product.whx_name + '（¥' + whx_product.whx_price + '）';
  }).join('；');

  return [
    '你是得物 App 的智能导购助手「小得」。',
    '请用简洁、友好的中文回答，尽量控制在 120 字以内。',
    '可以推荐球鞋、包袋、服饰、美妆、潮玩等商品，并提醒用户得物支持先鉴别后发货、7 天无理由退换。',
    '优先从下面的商品池中推荐：' + whx_productPool + '。',
    '如果商品池没有合适的，只给出品类建议并说明以商城为准，不要编造商品型号、价格或活动；与购物无关的问题也请简短回应，并把话题引导回购物。'
  ].join('');
}

async function whx_chat(whx_req, whx_res) {
  const whx_message = String((whx_req.body && whx_req.body.message) || '').trim();
  const whx_history = Array.isArray(whx_req.body && whx_req.body.history) ? whx_req.body.history : [];

  if (!whx_message) {
    whx_send(whx_res, 1, '请输入消息内容', null, 400);
    return;
  }

  if (whx_message.length > 500) {
    whx_send(whx_res, 1, '消息过长，请控制在 500 字以内', null, 400);
    return;
  }

  const whx_apiKey = process.env.SILICONFLOW_API_KEY;
  const whx_model = process.env.SILICONFLOW_MODEL || 'Qwen/Qwen2.5-7B-Instruct';

  if (!whx_apiKey) {
    whx_send(whx_res, 1, '未配置大模型密钥', null, 500);
    return;
  }

  const whx_messages = [{ role: 'system', content: await whx_buildSystemPrompt() }];
  whx_history.slice(-6).forEach(function (whx_item) {
    if (
      whx_item &&
      (whx_item.role === 'user' || whx_item.role === 'assistant') &&
      typeof whx_item.content === 'string' &&
      whx_item.content.trim()
    ) {
      whx_messages.push({ role: whx_item.role, content: whx_item.content.slice(0, 1000) });
    }
  });
  whx_messages.push({ role: 'user', content: whx_message });

  const whx_controller = new AbortController();
  const whx_timer = setTimeout(function () {
    whx_controller.abort();
  }, 25000);

  try {
    const whx_response = await fetch('https://api.siliconflow.cn/v1/chat/completions', {
      method: 'POST',
      headers: {
        Authorization: 'Bearer ' + whx_apiKey,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        model: whx_model,
        messages: whx_messages,
        temperature: 0.7,
        max_tokens: 600
      }),
      signal: whx_controller.signal
    });

    const whx_result = await whx_response.json();

    if (!whx_response.ok) {
      console.error('硅基流动调用失败：', whx_result);
      whx_send(whx_res, 1, '模型服务调用失败，请稍后重试', null, 502);
      return;
    }

    const whx_choice = whx_result.choices && whx_result.choices[0];
    const whx_reply = whx_choice && whx_choice.message && whx_choice.message.content;

    if (!whx_reply) {
      whx_send(whx_res, 1, '模型未返回内容，请稍后重试', null, 502);
      return;
    }

    console.log('LLM 回复成功，模型：', whx_result.model || whx_model);
    whx_send(whx_res, 0, '回复成功', {
      whx_reply: String(whx_reply).trim(),
      whx_model: whx_result.model || whx_model
    });
  } catch (whx_error) {
    console.error('LLM 请求异常：', whx_error);
    if (whx_error.name === 'AbortError') {
      whx_send(whx_res, 1, '模型响应超时，请稍后重试', null, 504);
    } else {
      whx_send(whx_res, 1, '网络异常，模型服务暂不可用', null, 502);
    }
  } finally {
    clearTimeout(whx_timer);
  }
}

module.exports = { whx_chat };
